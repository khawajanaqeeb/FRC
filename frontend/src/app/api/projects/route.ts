import { NextRequest, NextResponse } from "next/server";
import { FALLBACK_PROJECTS } from "@/data/fallback";
import { getSupabaseAnonClient, mapProjectRow } from "@/lib/supabase";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const status = searchParams.get("status");
  const division = searchParams.get("division");

  const supabase = getSupabaseAnonClient();
  if (supabase) {
    let query = supabase.from("projects").select("*").order("id", { ascending: true });
    if (status && status !== "All") query = query.eq("status", status);
    if (division && division !== "All") query = query.eq("division", division);

    const { data, error } = await query;
    if (!error && data) {
      return NextResponse.json(data.map((row) => mapProjectRow(row as Record<string, unknown>)));
    }
  }

  const filtered = FALLBACK_PROJECTS.filter((p) => {
    if (status && status !== "All" && p.status !== status) return false;
    if (division && division !== "All" && p.division !== division) return false;
    return true;
  });

  return NextResponse.json(filtered);
}
