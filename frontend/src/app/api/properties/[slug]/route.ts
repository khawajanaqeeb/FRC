import { NextRequest, NextResponse } from "next/server";
import { FALLBACK_PROPERTIES } from "@/data/fallback";
import { getSupabaseAnonClient, mapPropertyRow } from "@/lib/supabase";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ slug: string }> },
) {
  const { slug } = await context.params;
  const supabase = getSupabaseAnonClient();

  if (supabase) {
    const { data, error } = await supabase
      .from("properties")
      .select("*")
      .eq("slug", slug)
      .maybeSingle();

    if (!error && data) {
      return NextResponse.json(mapPropertyRow(data as Record<string, unknown>));
    }
    if (!error && !data) {
      return NextResponse.json({ detail: "Property not found" }, { status: 404 });
    }
  }

  const fallback = FALLBACK_PROPERTIES.find((p) => p.slug === slug);
  if (!fallback) {
    return NextResponse.json({ detail: "Property not found" }, { status: 404 });
  }
  return NextResponse.json(fallback);
}
