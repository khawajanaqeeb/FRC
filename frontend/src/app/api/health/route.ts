import { NextResponse } from "next/server";
import { getSupabaseAnonClient, isSupabaseConfigured } from "@/lib/supabase";

export async function GET() {
  const configured = isSupabaseConfigured();
  if (!configured) {
    return NextResponse.json({
      status: "ok",
      company: "Faizan Real Estate & Construction",
      backend: "fallback",
      supabase_configured: false,
    });
  }

  const supabase = getSupabaseAnonClient();
  const { error } = await supabase!.from("properties").select("id").limit(1);

  return NextResponse.json({
    status: error ? "degraded" : "ok",
    company: "Faizan Real Estate & Construction",
    backend: error ? "fallback" : "supabase",
    supabase_configured: true,
    ...(error ? { detail: error.message } : {}),
  });
}
