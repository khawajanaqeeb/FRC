import { NextRequest, NextResponse } from "next/server";
import { computeLocalEstimate } from "@/data/fallback";
import type { EstimateRequest } from "@/types/frc";

const ALLOWED_TIERS = new Set<EstimateRequest["package_tier"]>([
  "grey_structure",
  "turnkey_standard",
  "turnkey_luxury",
  "commercial_shell",
]);
const ALLOWED_FLOORS = new Set<EstimateRequest["floors"]>([
  "1",
  "2",
  "3",
  "basement_plus_2",
]);
const ALLOWED_CITIES = new Set<EstimateRequest["city"]>([
  "Karachi — NTR1 / Scheme 33",
  "Karachi — DHA / Clifton",
  "Karachi — Bahria / M-9",
]);

export async function POST(request: NextRequest) {
  let body: Partial<EstimateRequest>;
  try {
    body = (await request.json()) as Partial<EstimateRequest>;
  } catch {
    return NextResponse.json({ detail: "Invalid JSON payload" }, { status: 400 });
  }

  const areaSqft = Number(body.area_sqft);
  if (!Number.isFinite(areaSqft) || areaSqft <= 200 || areaSqft > 200_000) {
    return NextResponse.json(
      { detail: "area_sqft must be between 201 and 200,000" },
      { status: 422 },
    );
  }
  if (!body.package_tier || !ALLOWED_TIERS.has(body.package_tier)) {
    return NextResponse.json({ detail: "Invalid package_tier" }, { status: 422 });
  }

  const floors: EstimateRequest["floors"] =
    body.floors && ALLOWED_FLOORS.has(body.floors) ? body.floors : "2";
  const city: EstimateRequest["city"] =
    body.city && ALLOWED_CITIES.has(body.city)
      ? body.city
      : "Karachi — NTR1 / Scheme 33";

  const estimate = computeLocalEstimate({
    area_sqft: areaSqft,
    package_tier: body.package_tier,
    floors,
    city,
    include_basement: Boolean(body.include_basement),
  });

  return NextResponse.json(estimate);
}
