import type { Metadata } from "next";
import { FALLBACK_PROJECTS } from "@/data/fallback";
import { fetchProjects } from "@/lib/api";
import { ProjectsGallery } from "@/components/ProjectsGallery";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Karachi Projects Portfolio",
  description:
    "Jannat Tower 1 & Jannat Tower 2 at NTR1 plus completed villas, bungalows, commercial arcades, and farmhouses in Karachi by Faizan Real Estate & Construction.",
};

export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  const projects = await fetchProjects().catch(() => FALLBACK_PROJECTS);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      <SectionHeading
        eyebrow="Built Heritage"
        title="Delivered &amp; Active"
        highlight="Developments"
        description="Explore our primary flagship developments — Jannat Tower 1 & Jannat Tower 2 (Apartments & Shops) at prime NTR1 — alongside delivered villas, bungalows, and commercial builds across Karachi."
      />

      <ProjectsGallery projects={projects} />
    </div>
  );
}
