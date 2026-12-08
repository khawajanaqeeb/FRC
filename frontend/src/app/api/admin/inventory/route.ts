import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthorized } from "@/lib/admin-auth";
import { getSupabaseServerClient } from "@/lib/supabase";
import type {
  InventoryPropertyType,
  InventoryPurpose,
  InventoryTransferType,
} from "@/types/frc";

const ALLOWED_PURPOSES = new Set<InventoryPurpose>(["Sale", "Rent"]);

const ALLOWED_TYPES = new Set<InventoryPropertyType>([
  "Flat",
  "Shop",
  "Plot",
  "Villa",
  "Farm House",
]);

const ALLOWED_TRANSFERS = new Set<InventoryTransferType>([
  "With Transfer",
  "Without Transfer",
]);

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
    .from("inventory")
    .select("*")
    .order("id", { ascending: true });

  if (error) {
    return NextResponse.json({ detail: error.message }, { status: 500 });
  }
  return NextResponse.json(data ?? []);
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
    return NextResponse.json({ detail: "Invalid JSON payload." }, { status: 400 });
  }

  const project = String(body.project ?? "").trim();
  const purpose = (String(body.purpose ?? "Sale").trim() || "Sale") as InventoryPurpose;
  const propertyType = String(body.property_type ?? "") as InventoryPropertyType;
  const transferType = String(body.transfer_type ?? "") as InventoryTransferType;

  if (!project) {
    return NextResponse.json({ detail: "Project name is required." }, { status: 422 });
  }
  if (!ALLOWED_PURPOSES.has(purpose)) {
    return NextResponse.json(
      { detail: "Purpose must be Sale or Rent." },
      { status: 422 },
    );
  }
  if (!ALLOWED_TYPES.has(propertyType)) {
    return NextResponse.json(
      { detail: "Type must be Flat, Shop, Plot, Villa, or Farm House." },
      { status: 422 },
    );
  }
  if (!ALLOWED_TRANSFERS.has(transferType)) {
    return NextResponse.json(
      { detail: "Transfer must be With Transfer or Without Transfer." },
      { status: 422 },
    );
  }

  const payload = {
    project,
    purpose,
    property_type: propertyType,
    floor: String(body.floor ?? "").trim(),
    accommodation: String(body.accommodation ?? "").trim(),
    size: String(body.size ?? "").trim(),
    bottom_price: String(body.bottom_price ?? "").trim(),
    sale_price: String(body.sale_price ?? "").trim(),
    rent_amount: String(body.rent_amount ?? "").trim(),
    transfer_type: transferType,
    development_amount: String(body.development_amount ?? "").trim(),
    contact_person: String(body.contact_person ?? "").trim(),
    updated_at: new Date().toISOString(),
  };

  const existingId = body.id ? Number(body.id) : null;

  if (existingId && Number.isInteger(existingId) && existingId > 0) {
    const { data, error } = await supabase
      .from("inventory")
      .update(payload)
      .eq("id", existingId)
      .select("*")
      .single();

    if (error || !data) {
      return NextResponse.json(
        { detail: error?.message || "Failed to update inventory entry." },
        { status: 500 },
      );
    }
    return NextResponse.json(data, { status: 200 });
  }

  const { data, error } = await supabase
    .from("inventory")
    .insert(payload)
    .select("*")
    .single();

  if (error || !data) {
    return NextResponse.json(
      { detail: error?.message || "Failed to save inventory entry." },
      { status: 500 },
    );
  }
  return NextResponse.json(data, { status: 201 });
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

  const id = Number(request.nextUrl.searchParams.get("id"));
  if (!id || !Number.isInteger(id)) {
    return NextResponse.json({ detail: "Valid numeric id is required." }, { status: 400 });
  }

  const { error } = await supabase.from("inventory").delete().eq("id", id);
  if (error) {
    return NextResponse.json({ detail: error.message }, { status: 500 });
  }
  return NextResponse.json({ deleted: id });
}
