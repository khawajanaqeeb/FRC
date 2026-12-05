import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthorized } from "@/lib/admin-auth";
import { getSupabaseServerClient, mapProjectRow } from "@/lib/supabase";

export async function GET(request: NextRequest) {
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
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .order("id", { ascending: true });

  if (error) {
    return NextResponse.json({ detail: error.message }, { status: 500 });
  }
  return NextResponse.json(
    (data ?? []).map((row) => mapProjectRow(row as Record<string, unknown>)),
  );
}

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

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ detail: "Invalid JSON body." }, { status: 400 });
  }

  const title = String(body.title ?? "").trim();
  const rawSlug = String(body.slug ?? "").trim();
  const slug =
    rawSlug ||
    title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

  if (!title || !slug) {
    return NextResponse.json(
      { detail: "Project title is required." },
      { status: 422 },
    );
  }

  const record = {
    slug,
    title,
    division: String(body.division ?? "Mixed-Use Residential & Commercial").trim(),
    status: String(body.status ?? "Ongoing").trim(),
    progress_percent: Math.min(100, Math.max(0, Number(body.progress_percent ?? 50))),
    client_type: String(body.client_type ?? "FRC Featured Project").trim(),
    location: String(body.location ?? "Karachi").trim(),
    built_up_area: String(body.built_up_area ?? "Apartments & Shops").trim(),
    completion_quarter: String(body.completion_quarter ?? "Booking Open").trim(),
    budget_tier: String(body.budget_tier ?? "Call for Rates").trim(),
    summary: String(body.summary ?? "").trim(),
    highlights: Array.isArray(body.highlights)
      ? body.highlights.map((h) => String(h).trim()).filter(Boolean)
      : [],
    image_url: String(body.image_url ?? "/images/property-commercial.png").trim(),
    brochure_url: body.brochure_url ? String(body.brochure_url).trim() : null,
    pamphlets: Array.isArray(body.pamphlets)
      ? body.pamphlets.map((u) => String(u).trim()).filter(Boolean)
      : [],
    videos: Array.isArray(body.videos)
      ? body.videos.map((u) => String(u).trim()).filter(Boolean)
      : [],
  };

  let { data, error } = await supabase
    .from("projects")
    .upsert(record, { onConflict: "slug" })
    .select("*")
    .single();

  // Graceful fallback if 'videos' column hasn't been added via SQL yet
  if (error && error.message.toLowerCase().includes("videos")) {
    const { videos: _omit, ...withoutVideos } = record;
    void _omit;
    const retry = await supabase
      .from("projects")
      .upsert(withoutVideos, { onConflict: "slug" })
      .select("*")
      .single();
    data = retry.data;
    error = retry.error;
  }

  if (error || !data) {
    return NextResponse.json(
      { detail: error?.message || "Failed to save project." },
      { status: 500 },
    );
  }

  return NextResponse.json(mapProjectRow(data as Record<string, unknown>), { status: 201 });
}

export async function DELETE(request: NextRequest) {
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

  const slug = request.nextUrl.searchParams.get("slug")?.trim();
  if (!slug) {
    return NextResponse.json({ detail: "Missing slug query parameter." }, { status: 400 });
  }

  const { error } = await supabase.from("projects").delete().eq("slug", slug);
  if (error) {
    return NextResponse.json({ detail: error.message }, { status: 500 });
  }
  return NextResponse.json({ deleted: slug });
}
