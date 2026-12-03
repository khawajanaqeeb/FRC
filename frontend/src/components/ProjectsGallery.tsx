"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, Ruler } from "lucide-react";
import type { ConstructionProject } from "@/types/frc";

interface ProjectsGalleryProps {
  projects: ConstructionProject[];
}

export function ProjectsGallery({ projects }: ProjectsGalleryProps) {
  const [statusFilter, setStatusFilter] = useState("All");

  const filtered = useMemo(() => {
    if (statusFilter === "All") return projects;
    return projects.filter((p) => p.status === statusFilter);
  }, [projects, statusFilter]);

  return (
    <div className="space-y-8">
      <div className="glass-panel rounded-2xl p-3 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {["All", "Completed", "Ongoing"].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                statusFilter === st
                  ? "bg-[#c8a566] text-[#051324]"
                  : "glass-subtle text-[#d8d2c3] hover:text-[#e8cf94]"
              }`}
            >
              {st} ({st === "All" ? projects.length : projects.filter((p) => p.status === st).length})
            </button>
          ))}
        </div>
        <Link href="/contact" className="text-xs font-bold text-[#e8cf94] hover:underline px-2">
          Commission a Custom Build &rarr;
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
        {filtered.map((project) => (
          <article key={project.slug} className="glass-card rounded-3xl overflow-hidden flex flex-col">
            <div className="relative h-64 w-full">
              <Image
                src={project.image_url}
                alt={project.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#051324] via-[#051324]/30 to-transparent" />
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                <span className="glass-nav px-3 py-1 rounded-full text-[11px] font-semibold text-[#f7f4eb]">
                  {project.division}
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-[11px] font-bold border backdrop-blur-md ${
                    project.status === "Completed"
                      ? "bg-emerald-500/20 text-emerald-200 border-emerald-400/35"
                      : "bg-amber-500/20 text-[#f3dfb0] border-[#c8a566]/45"
                  }`}
                >
                  {project.status} &bull; {project.progress_percent}%
                </span>
              </div>
              <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-3">
                <div>
                  <h2 className="font-[family-name:var(--font-cormorant)] text-2xl sm:text-3xl font-bold text-[#f7f4eb]">
                    {project.title}
                  </h2>
                  <p className="flex items-center gap-1.5 text-xs text-[#d8d2c3] mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-[#c8a566]" /> {project.location}
                  </p>
                </div>
                <span className="glass-nav px-3 py-1.5 rounded-xl text-xs font-bold text-[#e8cf94] shrink-0">
                  {project.budget_tier}
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-7 space-y-5 flex-1 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-3 text-xs">
                  <div className="glass-subtle rounded-xl p-3">
                    <p className="text-[#b9c3cf] text-[10px] uppercase">Built-Up Area</p>
                    <p className="font-bold text-[#f7f4eb] mt-0.5 flex items-center gap-1">
                      <Ruler className="w-3.5 h-3.5 text-[#c8a566]" /> {project.built_up_area}
                    </p>
                  </div>
                  <div className="glass-subtle rounded-xl p-3">
                    <p className="text-[#b9c3cf] text-[10px] uppercase">Client Type</p>
                    <p className="font-bold text-[#f7f4eb] mt-0.5 truncate">{project.client_type}</p>
                  </div>
                  <div className="glass-subtle rounded-xl p-3">
                    <p className="text-[#b9c3cf] text-[10px] uppercase">Handover</p>
                    <p className="font-bold text-[#e8cf94] mt-0.5">{project.completion_quarter}</p>
                  </div>
                </div>

                <p className="text-sm text-[#d8d2c3] leading-relaxed">{project.summary}</p>

                <ul className="space-y-1.5">
                  {project.highlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2 text-xs text-[#b9c3cf]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#c8a566] shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3 pt-3 border-t border-white/10">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#b9c3cf]">Engineering Progress</span>
                  <span className="font-bold text-[#e8cf94]">{project.progress_percent}%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#b09260] to-[#e8cf94]"
                    style={{ width: `${project.progress_percent}%` }}
                  />
                </div>
                <div className="pt-1 flex justify-end">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#e8cf94] hover:underline"
                  >
                    Request Project Case Study <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
