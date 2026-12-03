import type { Metadata } from "next";
import { FALLBACK_PROPERTIES } from "@/data/fallback";
import { fetchProperties } from "@/lib/api";
import { PropertiesExplorer } from "@/components/PropertiesExplorer";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Properties Catalog",
  description:
    "Browse verified luxury villas, smart apartments, commercial plazas, and prime plots from Faizan Real Estate & Construction.",
};

export const dynamic = "force-dynamic";

interface PropertiesPageProps {
  searchParams: Promise<{ category?: string; city?: string }>;
}

export default async function PropertiesPage({ searchParams }: PropertiesPageProps) {
  const params = await searchParams;
  const initialProperties = await fetchProperties({
    category: params.category,
    city: params.city,
  }).catch(() => FALLBACK_PROPERTIES);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      <SectionHeading
        eyebrow="Verified Inventory"
        title="Curated Real Estate"
        highlight="Opportunities"
        description="Every residential villa, commercial floor, and land parcel offered by Faizan Real Estate & Construction carries transparent title verification and milestone clarity."
      />

      <PropertiesExplorer
        initialProperties={initialProperties}
        initialCategory={params.category || "All"}
        initialCity={params.city || "All"}
      />
    </div>
  );
}
