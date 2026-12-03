import { NextRequest, NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  let body: { email?: string };
  try {
    body = (await request.json()) as { email?: string };
  } catch {
    return NextResponse.json({ detail: "Invalid JSON payload" }, { status: 400 });
  }

  const email = String(body.email ?? "").trim().toLowerCase();
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ detail: "Please provide a valid email address." }, { status: 422 });
  }

  const supabase = getSupabaseServerClient();
  if (supabase) {
    const { error } = await supabase
      .from("newsletter")
      .upsert({ email }, { onConflict: "email", ignoreDuplicates: true });

    if (error) {
      return NextResponse.json({ detail: error.message }, { status: 500 });
    }
  }

  return NextResponse.json({ status: "subscribed", email }, { status: 201 });
}
