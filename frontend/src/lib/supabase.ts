import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { ConstructionProject, PaymentMilestone, Property } from "@/types/frc";

function normalizeSupabaseUrl(rawUrl?: string): string | null {
  if (!rawUrl) return null;
  try {
    const parsed = new URL(rawUrl.trim());
    return `${parsed.protocol}//${parsed.host}`;
  } catch {
    return rawUrl.trim().replace(/\/rest\/v1\/?$/i, "").replace(/\/+$/, "") || null;
  }
}

export function isSupabaseConfigured(): boolean {
  return Boolean(
    normalizeSupabaseUrl(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
}

export function getSupabaseAnonClient(): SupabaseClient | null {
  const url = normalizeSupabaseUrl(process.env.NEXT_PUBLIC_SUPABASE_URL);
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (!url || !anonKey) return null;

  return createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

/**
 * Server-only Supabase client. Uses SUPABASE_SERVICE_ROLE_KEY when provided
 * (e.g., on Vercel server functions for reading/writing inquiries), otherwise
 * falls back to NEXT_PUBLIC_SUPABASE_ANON_KEY.
 */
export function getSupabaseServerClient(): SupabaseClient | null {
  const url = normalizeSupabaseUrl(process.env.NEXT_PUBLIC_SUPABASE_URL);
  const key = (
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  )?.trim();
  if (!url || !key) return null;

  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export function mapPropertyRow(row: Record<string, unknown>): Property {
  return {
    id: Number(row.id),
    slug: String(row.slug),
    title: String(row.title),
    category: String(row.category),
    status: String(row.status),
    price_pkr: Number(row.price_pkr),
    price_display: String(row.price_display),
    area_size: Number(row.area_size),
    area_unit: String(row.area_unit),
    covered_sqft: Number(row.covered_sqft),
    bedrooms: Number(row.bedrooms ?? 0),
    bathrooms: Number(row.bathrooms ?? 0),
    parking: Number(row.parking ?? 0),
    city: String(row.city),
    location: String(row.location),
    summary: String(row.summary),
    description: String(row.description),
    features: Array.isArray(row.features) ? (row.features as string[]) : [],
    amenities: Array.isArray(row.amenities) ? (row.amenities as string[]) : [],
    payment_plan: Array.isArray(row.payment_plan)
      ? (row.payment_plan as PaymentMilestone[])
      : [],
    image_url: String(row.image_url),
    gallery: Array.isArray(row.gallery) ? (row.gallery as string[]) : [],
    featured: Boolean(row.featured),
    year_built: String(row.year_built),
    approval_status: String(row.approval_status),
  };
}

export function mapProjectRow(row: Record<string, unknown>): ConstructionProject {
  return {
    id: Number(row.id),
    slug: String(row.slug),
    title: String(row.title),
    division: String(row.division),
    status: String(row.status),
    progress_percent: Number(row.progress_percent),
    client_type: String(row.client_type),
    location: String(row.location),
    built_up_area: String(row.built_up_area),
    completion_quarter: String(row.completion_quarter),
    budget_tier: String(row.budget_tier),
    summary: String(row.summary),
    highlights: Array.isArray(row.highlights) ? (row.highlights as string[]) : [],
    image_url: String(row.image_url),
    brochure_url: row.brochure_url ? String(row.brochure_url) : null,
    pamphlets: Array.isArray(row.pamphlets) ? (row.pamphlets as string[]) : [],
    videos: Array.isArray(row.videos) ? (row.videos as string[]) : [],
  };
}
