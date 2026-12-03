import { computeLocalEstimate, FALLBACK_PROJECTS, FALLBACK_PROPERTIES } from "@/data/fallback";
import { getSupabaseAnonClient, mapProjectRow, mapPropertyRow } from "@/lib/supabase";
import type {
  ConstructionProject,
  EstimateRequest,
  EstimateResponse,
  InquiryPayload,
  InquiryRecord,
  Property,
} from "@/types/frc";

/**
 * Optional external Python FastAPI URL (e.g. http://127.0.0.1:8000).
 * When unset (standard Vercel + Supabase deployment), Server Components query
 * Supabase directly and Client Components call Next.js Route Handlers at /api/*.
 */
const EXTERNAL_API_BASE = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "") || "";

function filterFallbackProperties(
  filters?: {
    category?: string;
    status?: string;
    city?: string;
    featured?: boolean;
    search?: string;
  },
): Property[] {
  return FALLBACK_PROPERTIES.filter((item) => {
    if (filters?.category && filters.category !== "All" && item.category !== filters.category) return false;
    if (filters?.status && filters.status !== "All" && item.status !== filters.status) return false;
    if (filters?.city && filters.city !== "All" && item.city !== filters.city) return false;
    if (filters?.featured !== undefined && item.featured !== filters.featured) return false;
    if (filters?.search) {
      const q = filters.search.toLowerCase();
      const hay = `${item.title} ${item.location} ${item.city} ${item.summary}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export async function fetchProperties(filters?: {
  category?: string;
  status?: string;
  city?: string;
  featured?: boolean;
  search?: string;
}): Promise<Property[]> {
  const params = new URLSearchParams();
  if (filters?.category && filters.category !== "All") params.set("category", filters.category);
  if (filters?.status && filters.status !== "All") params.set("status", filters.status);
  if (filters?.city && filters.city !== "All") params.set("city", filters.city);
  if (filters?.featured !== undefined) params.set("featured", String(filters.featured));
  if (filters?.search) params.set("search", filters.search);
  const qs = params.toString();

  // 1. Explicit external Python FastAPI backend
  if (EXTERNAL_API_BASE) {
    try {
      const res = await fetch(`${EXTERNAL_API_BASE}/api/properties${qs ? `?${qs}` : ""}`, {
        cache: "no-store",
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return (await res.json()) as Property[];
    } catch {
      return filterFallbackProperties(filters);
    }
  }

  // 2. Server-side Next.js rendering -> query Supabase directly
  if (typeof window === "undefined") {
    const supabase = getSupabaseAnonClient();
    if (supabase) {
      let query = supabase
        .from("properties")
        .select("*")
        .order("featured", { ascending: false })
        .order("id", { ascending: true });

      if (filters?.category && filters.category !== "All") {
        query = query.eq("category", filters.category);
      }
      if (filters?.status && filters.status !== "All") {
        query = query.eq("status", filters.status);
      }
      if (filters?.city && filters.city !== "All") {
        query = query.eq("city", filters.city);
      }
      if (filters?.featured !== undefined) {
        query = query.eq("featured", filters.featured);
      }
      if (filters?.search?.trim()) {
        const term = filters.search.trim().replaceAll(",", " ");
        query = query.or(
          `title.ilike.%${term}%,location.ilike.%${term}%,summary.ilike.%${term}%,city.ilike.%${term}%`,
        );
      }

      const { data, error } = await query;
      if (!error && data) {
        return data.map((row) => mapPropertyRow(row as Record<string, unknown>));
      }
    }
    return filterFallbackProperties(filters);
  }

  // 3. Browser client -> call Vercel Next.js API route
  try {
    const res = await fetch(`/api/properties${qs ? `?${qs}` : ""}`, { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()) as Property[];
  } catch {
    return filterFallbackProperties(filters);
  }
}

export async function fetchPropertyBySlug(slug: string): Promise<Property | null> {
  if (EXTERNAL_API_BASE) {
    try {
      const res = await fetch(`${EXTERNAL_API_BASE}/api/properties/${encodeURIComponent(slug)}`, {
        cache: "no-store",
      });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return (await res.json()) as Property;
    } catch {
      return FALLBACK_PROPERTIES.find((p) => p.slug === slug) ?? null;
    }
  }

  if (typeof window === "undefined") {
    const supabase = getSupabaseAnonClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("properties")
        .select("*")
        .eq("slug", slug)
        .maybeSingle();
      if (!error) {
        return data ? mapPropertyRow(data as Record<string, unknown>) : null;
      }
    }
    return FALLBACK_PROPERTIES.find((p) => p.slug === slug) ?? null;
  }

  try {
    const res = await fetch(`/api/properties/${encodeURIComponent(slug)}`, { cache: "no-store" });
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()) as Property;
  } catch {
    return FALLBACK_PROPERTIES.find((p) => p.slug === slug) ?? null;
  }
}

export async function fetchProjects(filters?: {
  status?: string;
  division?: string;
}): Promise<ConstructionProject[]> {
  const params = new URLSearchParams();
  if (filters?.status && filters.status !== "All") params.set("status", filters.status);
  if (filters?.division && filters.division !== "All") params.set("division", filters.division);
  const qs = params.toString();

  const filterFallback = () =>
    FALLBACK_PROJECTS.filter((p) => {
      if (filters?.status && filters.status !== "All" && p.status !== filters.status) return false;
      if (filters?.division && filters.division !== "All" && p.division !== filters.division) return false;
      return true;
    });

  if (EXTERNAL_API_BASE) {
    try {
      const res = await fetch(`${EXTERNAL_API_BASE}/api/projects${qs ? `?${qs}` : ""}`, {
        cache: "no-store",
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return (await res.json()) as ConstructionProject[];
    } catch {
      return filterFallback();
    }
  }

  if (typeof window === "undefined") {
    const supabase = getSupabaseAnonClient();
    if (supabase) {
      let query = supabase.from("projects").select("*").order("id", { ascending: true });
      if (filters?.status && filters.status !== "All") query = query.eq("status", filters.status);
      if (filters?.division && filters.division !== "All") query = query.eq("division", filters.division);
      const { data, error } = await query;
      if (!error && data) {
        return data.map((row) => mapProjectRow(row as Record<string, unknown>));
      }
    }
    return filterFallback();
  }

  try {
    const res = await fetch(`/api/projects${qs ? `?${qs}` : ""}`, { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()) as ConstructionProject[];
  } catch {
    return filterFallback();
  }
}

export async function requestConstructionEstimate(
  payload: EstimateRequest,
): Promise<{ data: EstimateResponse; source: "api" | "client-fallback" }> {
  const endpoint = EXTERNAL_API_BASE ? `${EXTERNAL_API_BASE}/api/estimate` : "/api/estimate";
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return { data: (await res.json()) as EstimateResponse, source: "api" };
  } catch {
    return { data: computeLocalEstimate(payload), source: "client-fallback" };
  }
}

export async function submitInquiry(
  payload: InquiryPayload,
): Promise<{ record: InquiryRecord; source: "api" | "offline-ack" }> {
  const endpoint = EXTERNAL_API_BASE ? `${EXTERNAL_API_BASE}/api/inquiries` : "/api/inquiries";
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const errBody = await res.json().catch(() => ({}));
      throw new Error(errBody?.detail || `Submission failed (${res.status})`);
    }
    return { record: (await res.json()) as InquiryRecord, source: "api" };
  } catch (error) {
    if (error instanceof TypeError) {
      return {
        record: {
          ...payload,
          id: Date.now(),
          status: "Queued Locally",
          created_at: new Date().toISOString(),
        },
        source: "offline-ack",
      };
    }
    throw error;
  }
}

export async function subscribeNewsletter(email: string): Promise<{ status: string; email: string }> {
  const endpoint = EXTERNAL_API_BASE ? `${EXTERNAL_API_BASE}/api/newsletter` : "/api/newsletter";
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });
  if (!res.ok) throw new Error("Unable to subscribe right now.");
  return (await res.json()) as { status: string; email: string };
}
