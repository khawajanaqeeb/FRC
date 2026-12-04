import type { Metadata } from "next";
import { FALLBACK_PROPERTIES } from "@/data/fallback";
import { fetchProperties } from "@/lib/api";
import { PropertiesExplorer } from "@/components/PropertiesExplorer";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Karachi Properties Catalog",
  description:
    "Sale, purchase, and rent of plots, apartments, houses, villas, bungalows, shops, and farmhouses in Karachi — featuring Jannat Tower 1 & Jannat Tower 2 at NTR1.",
};

export const dynamic = "force-dynamic";

interface PropertiesPageProps {
  searchParams: Promise<{ category?: string; status?: string }>;
}

export default async function PropertiesPage({ searchParams }: PropertiesPageProps) {
  const params = await searchParams;
  const initialProperties = await fetchProperties({
    category: params.category,
    status: params.status,
  }).catch(() => FALLBACK_PROPERTIES);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      <SectionHeading
        eyebrow="Karachi Real Estate"
        title="Sale, Purchase &amp; Rent"
        highlight="Across Karachi"
        description="Explore apartments and commercial shops in Jannat Tower 1 & Jannat Tower 2 (NTR1), along with verified plots, houses, villas, bungalows, and farmhouses across Karachi."
      />

      <PropertiesExplorer
        initialProperties={initialProperties}
        initialCategory={params.category || "All"}
        initialStatus={params.status || "All"}
      />
    </div>
  );
}
