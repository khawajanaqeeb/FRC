import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Bath,
  BedDouble,
  CarFront,
  CheckCircle2,
  MapPin,
  Maximize2,
  ShieldCheck,
} from "lucide-react";
import { fetchPropertyBySlug } from "@/lib/api";
import { InquiryForm } from "@/components/InquiryForm";
import { PaymentCalculator } from "@/components/PaymentCalculator";

export const dynamic = "force-dynamic";

interface PropertyDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PropertyDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const property = await fetchPropertyBySlug(slug);
  if (!property) return { title: "Property Not Found" };
  return {
    title: property.title,
    description: property.summary,
  };
}

export default async function PropertyDetailPage({ params }: PropertyDetailProps) {
  const { slug } = await params;
  const property = await fetchPropertyBySlug(slug);
  if (!property) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/properties"
          className="inline-flex items-center gap-2 glass-subtle px-4 py-2 rounded-full text-xs font-semibold text-[#e8cf94] hover:border-[#c8a566]/50"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to All Properties
        </Link>
        <div className="inline-flex items-center gap-2 glass-subtle px-4 py-2 rounded-full text-xs text-emerald-300">
          <ShieldCheck className="w-4 h-4" />
          <span>{property.approval_status}</span>
        </div>
      </div>

      {/* Hero Gallery */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-8 relative h-80 sm:h-[460px] rounded-3xl overflow-hidden border border-[#c8a566]/30">
          <Image
            src={property.image_url}
            alt={property.title}
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#051324]/90 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1">
              <span className="glass-nav px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider text-[#e8cf94]">
                {property.category} &bull; {property.status}
              </span>
              <h1 className="font-[family-name:var(--font-cormorant)] text-3xl sm:text-5xl font-bold text-[#f7f4eb] pt-2">
                {property.title}
              </h1>
              <p className="flex items-center gap-1.5 text-sm text-[#d8d2c3]">
                <MapPin className="w-4 h-4 text-[#c8a566]" /> {property.location}
              </p>
            </div>
            <div className="glass-panel px-5 py-3 rounded-2xl">
              <p className="text-[10px] uppercase tracking-widest text-[#e8cf94]">Asking Valuation</p>
              <p className="font-[family-name:var(--font-cormorant)] text-3xl font-bold gold-text">
                {property.price_display}
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-5">
          {property.gallery.slice(1, 3).map((img, idx) => (
            <div
              key={`${img}-${idx}`}
              className="relative h-40 lg:h-[220px] rounded-3xl overflow-hidden border border-[#c8a566]/25"
            >
              <Image
                src={img}
                alt={`${property.title} view ${idx + 2}`}
                fill
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Main Detail & Sticky Inquiry */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-8">
          {/* Quick Specs */}
          <div className="glass-panel rounded-3xl p-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="space-y-1">
              <p className="text-xs text-[#b9c3cf] flex items-center gap-1.5">
                <Maximize2 className="w-3.5 h-3.5 text-[#c8a566]" /> Plot / Unit
              </p>
              <p className="text-lg font-bold text-[#f7f4eb]">
                {property.area_size} {property.area_unit}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-[#b9c3cf]">Covered Area</p>
              <p className="text-lg font-bold text-[#f7f4eb]">
                {property.covered_sqft.toLocaleString()} sq ft
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-[#b9c3cf] flex items-center gap-1.5">
                <BedDouble className="w-3.5 h-3.5 text-[#c8a566]" /> Bedrooms
              </p>
              <p className="text-lg font-bold text-[#f7f4eb]">
                {property.bedrooms > 0 ? property.bedrooms : "Commercial"}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-[#b9c3cf] flex items-center gap-1.5">
                {property.bathrooms > 0 ? (
                  <Bath className="w-3.5 h-3.5 text-[#c8a566]" />
                ) : (
                  <CarFront className="w-3.5 h-3.5 text-[#c8a566]" />
                )}
                Baths / Parking
              </p>
              <p className="text-lg font-bold text-[#f7f4eb]">
                {property.bathrooms} / {property.parking} Bays
              </p>
            </div>
          </div>

          <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-4">
            <h2 className="font-[family-name:var(--font-cormorant)] text-3xl font-bold text-[#f7f4eb]">
              Architectural &amp; Investment Overview
            </h2>
            <p className="text-sm sm:text-base text-[#d8d2c3] leading-relaxed">
              {property.description}
            </p>
          </div>

          <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-5">
            <h2 className="font-[family-name:var(--font-cormorant)] text-3xl font-bold text-[#f7f4eb]">
              Key Specifications &amp; Features
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {property.features.map((feat) => (
                <div key={feat} className="glass-subtle rounded-2xl p-3.5 flex items-start gap-2.5 text-sm text-[#f7f4eb]">
                  <CheckCircle2 className="w-4 h-4 text-[#c8a566] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-white/10">
              <p className="text-xs font-bold uppercase tracking-widest text-[#e8cf94] mb-3">
                Community &amp; Utility Amenities
              </p>
              <div className="flex flex-wrap gap-2">
                {property.amenities.map((am) => (
                  <span key={am} className="glass-subtle px-3.5 py-1.5 rounded-full text-xs text-[#d8d2c3]">
                    {am}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-5">
            <h2 className="font-[family-name:var(--font-cormorant)] text-3xl font-bold text-[#f7f4eb]">
              Milestone Payment Schedule
            </h2>
            <div className="space-y-3">
              {property.payment_plan.map((row) => (
                <div
                  key={row.stage}
                  className="glass-subtle rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-sm font-bold text-[#f7f4eb]">{row.stage}</p>
                    <p className="text-xs text-[#b9c3cf]">{row.percentage}% of total consideration</p>
                  </div>
                  <span className="text-base font-bold text-[#e8cf94]">{row.amount_display}</span>
                </div>
              ))}
            </div>
          </div>

          <PaymentCalculator pricePkr={property.price_pkr} />
        </div>

        <aside className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
          <div className="glass-panel rounded-3xl p-6 sm:p-7 space-y-5 border-[#e8cf94]/35">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#e8cf94]">
                Private Advisory Desk
              </p>
              <h3 className="font-[family-name:var(--font-cormorant)] text-3xl font-bold text-[#f7f4eb] mt-1">
                Book Viewing or Request Dossier
              </h3>
              <p className="text-xs text-[#b9c3cf] mt-1">
                Receive floorplans, SBCA/MDA/DHA verification papers, and guided tour availability.
              </p>
            </div>
            <InquiryForm
              defaultService="Site Visit Request"
              propertySlug={property.slug}
              propertyTitle={property.title}
              compact
            />
          </div>
        </aside>
      </div>
    </div>
  );
}
