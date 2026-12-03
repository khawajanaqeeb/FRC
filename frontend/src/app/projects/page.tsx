import type { Metadata } from "next";
import { FALLBACK_PROJECTS } from "@/data/fallback";
import { fetchProjects } from "@/lib/api";
import { ProjectsGallery } from "@/components/ProjectsGallery";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Construction Portfolio",
  description:
    "Completed and ongoing luxury villas, medical complexes, and corporate towers engineered by Faizan Real Estate & Construction.",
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
        description="Inspect our live construction milestones, built-up footprints, and delivered architectural landmarks across Islamabad, Rawalpindi, and Lahore."
      />

      <ProjectsGallery projects={projects} />
    </div>
  );
}
