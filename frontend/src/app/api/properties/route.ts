import { NextRequest, NextResponse } from "next/server";
import { FALLBACK_PROPERTIES } from "@/data/fallback";
import { getSupabaseAnonClient, mapPropertyRow } from "@/lib/supabase";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const category = searchParams.get("category");
  const status = searchParams.get("status");
  const city = searchParams.get("city");
  const featured = searchParams.get("featured");
  const minPrice = searchParams.get("min_price");
  const maxPrice = searchParams.get("max_price");
  const search = searchParams.get("search");

  const supabase = getSupabaseAnonClient();
  if (supabase) {
    let query = supabase
      .from("properties")
      .select("*")
      .order("featured", { ascending: false })
      .order("id", { ascending: true });

    if (category && category !== "All") query = query.eq("category", category);
    if (status && status !== "All") query = query.eq("status", status);
    if (city && city !== "All") query = query.eq("city", city);
    if (featured === "true" || featured === "false") {
      query = query.eq("featured", featured === "true");
    }
    if (minPrice && !Number.isNaN(Number(minPrice))) {
      query = query.gte("price_pkr", Number(minPrice));
    }
    if (maxPrice && !Number.isNaN(Number(maxPrice))) {
      query = query.lte("price_pkr", Number(maxPrice));
    }
    if (search && search.trim()) {
      const term = search.trim().replaceAll(",", " ");
      query = query.or(
        `title.ilike.%${term}%,location.ilike.%${term}%,summary.ilike.%${term}%,city.ilike.%${term}%`,
      );
    }

    const { data, error } = await query;
    if (!error && data) {
      return NextResponse.json(data.map((row) => mapPropertyRow(row as Record<string, unknown>)));
    }
  }

  const filtered = FALLBACK_PROPERTIES.filter((item) => {
    if (category && category !== "All" && item.category !== category) return false;
    if (status && status !== "All" && item.status !== status) return false;
    if (city && city !== "All" && item.city !== city) return false;
    if (featured === "true" && !item.featured) return false;
    if (featured === "false" && item.featured) return false;
    if (minPrice && item.price_pkr < Number(minPrice)) return false;
    if (maxPrice && item.price_pkr > Number(maxPrice)) return false;
    if (search && search.trim()) {
      const q = search.trim().toLowerCase();
      const hay = `${item.title} ${item.location} ${item.city} ${item.summary}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  return NextResponse.json(filtered);
}
