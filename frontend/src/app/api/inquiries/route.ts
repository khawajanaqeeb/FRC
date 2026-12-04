import { NextRequest, NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase";
import type { InquiryPayload } from "@/types/frc";

const ALLOWED_SERVICES = new Set<InquiryPayload["service_type"]>([
  "Jannat Tower 1 & 2 Booking",
  "Property Sale / Purchase",
  "Property Rent / Lease",
  "Custom Home Construction",
  "Commercial Development",
  "Site Visit Request",
  "Investment Advisory",
]);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  let body: Partial<InquiryPayload>;
  try {
    body = (await request.json()) as Partial<InquiryPayload>;
  } catch {
    return NextResponse.json({ detail: "Invalid JSON payload" }, { status: 400 });
  }

  const fullName = String(body.full_name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const phone = String(body.phone ?? "").trim();
  const message = String(body.message ?? "").trim();
  const serviceType = body.service_type;

  if (fullName.length < 2 || fullName.length > 120) {
    return NextResponse.json({ detail: "Please provide a valid full name." }, { status: 422 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ detail: "Please provide a valid email address." }, { status: 422 });
  }
  if (phone.length < 7 || phone.length > 32) {
    return NextResponse.json({ detail: "Please provide a valid phone number." }, { status: 422 });
  }
  if (!serviceType || !ALLOWED_SERVICES.has(serviceType)) {
    return NextResponse.json({ detail: "Invalid service type selected." }, { status: 422 });
  }
  if (message.length < 10 || message.length > 2000) {
    return NextResponse.json(
      { detail: "Message must be between 10 and 2000 characters." },
      { status: 422 },
    );
  }

  const recordPayload = {
    full_name: fullName,
    email,
    phone,
    service_type: serviceType,
    property_slug: body.property_slug ? String(body.property_slug).slice(0, 120) : null,
    preferred_date: body.preferred_date ? String(body.preferred_date).slice(0, 40) : null,
    budget_range: body.budget_range ? String(body.budget_range).slice(0, 80) : null,
    message,
  };

  const supabase = getSupabaseServerClient();
  if (supabase) {
    const hasServiceRole = Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY);

    if (hasServiceRole) {
      const { data, error } = await supabase
        .from("inquiries")
        .insert(recordPayload)
        .select("*")
        .single();

      if (error) {
        return NextResponse.json({ detail: error.message }, { status: 500 });
      }
      return NextResponse.json(data, { status: 201 });
    }

    // With anon key and write-only RLS, insert without .select()
    const { error } = await supabase.from("inquiries").insert(recordPayload);
    if (error) {
      return NextResponse.json({ detail: error.message }, { status: 500 });
    }
    return NextResponse.json(
      {
        ...recordPayload,
        id: Math.floor(Date.now() % 100_000),
        status: "Received",
        created_at: new Date().toISOString(),
      },
      { status: 201 },
    );
  }

  return NextResponse.json(
    {
      ...recordPayload,
      id: Math.floor(Date.now() % 100_000),
      status: "Received (Configure Supabase Env)",
      created_at: new Date().toISOString(),
    },
    { status: 201 },
  );
}
