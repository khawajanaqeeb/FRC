import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthorized } from "@/lib/admin-auth";
import { getSupabaseServerClient } from "@/lib/supabase";

const BUCKET = "project-media";

function sanitizeSegment(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

/**
 * Supports two modes:
 * 1. JSON { action: "signed-url", folder, filename } -> returns a Supabase signed upload URL
 *    so browsers can upload large videos/images directly to Supabase Storage (bypassing Vercel 4.5MB limit).
 * 2. multipart/form-data { file, folder } -> direct server upload for small files.
 */
export async function POST(request: NextRequest) {
  if (!isAdminAuthorized(request)) {
    return NextResponse.json({ detail: "Invalid admin passcode." }, { status: 401 });
  }
  const supabase = getSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json(
      { detail: "Supabase is not configured in environment variables." },
      { status: 500 },
    );
  }

  const contentType = request.headers.get("content-type") || "";

  if (contentType.includes("application/json")) {
    const body = (await request.json()) as { folder?: string; filename?: string };
    const folder = sanitizeSegment(body.folder || "general") || "general";
    const filename = sanitizeSegment(body.filename || "upload.bin") || "upload.bin";
    const path = `${folder}/${Date.now()}-${filename}`;

    const { data, error } = await supabase.storage
      .from(BUCKET)
      .createSignedUploadUrl(path);

    if (error || !data) {
      return NextResponse.json(
        { detail: error?.message || "Failed to create signed upload URL." },
        { status: 500 },
      );
    }

    const { data: pub } = supabase.storage.from(BUCKET).getPublicUrl(path);
    return NextResponse.json({
      signedUrl: data.signedUrl,
      token: data.token,
      path,
      publicUrl: pub.publicUrl,
    });
  }

  const formData = await request.formData();
  const file = formData.get("file");
  const folder = sanitizeSegment(String(formData.get("folder") || "general")) || "general";

  if (!(file instanceof File)) {
    return NextResponse.json({ detail: "No file uploaded." }, { status: 400 });
  }

  const filename = sanitizeSegment(file.name || "media") || "media";
  const path = `${folder}/${Date.now()}-${filename}`;
  const buffer = Buffer.from(await file.arrayBuffer());

  const { error } = await supabase.storage.from(BUCKET).upload(path, buffer, {
    contentType: file.type || "application/octet-stream",
    upsert: true,
  });

  if (error) {
    return NextResponse.json({ detail: error.message }, { status: 500 });
  }

  const { data: pub } = supabase.storage.from(BUCKET).getPublicUrl(path);
  return NextResponse.json({ publicUrl: pub.publicUrl, path }, { status: 201 });
}
