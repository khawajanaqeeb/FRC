"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileImage,
  FileText,
  Film,
  MapPin,
  Ruler,
  X,
} from "lucide-react";
import type { ConstructionProject } from "@/types/frc";

interface ProjectsGalleryProps {
  projects: ConstructionProject[];
}

interface LightboxState {
  title: string;
  images: string[];
  index: number;
}

interface VideoModalState {
  title: string;
  videos: string[];
  index: number;
}

function getYouTubeEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtu.be")) {
      const id = parsed.pathname.slice(1);
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
    if (parsed.hostname.includes("youtube.com")) {
      const v = parsed.searchParams.get("v");
      if (v) return `https://www.youtube.com/embed/${v}`;
      if (parsed.pathname.startsWith("/shorts/")) {
        return `https://www.youtube.com/embed/${parsed.pathname.split("/")[2]}`;
      }
    }
  } catch {
    return null;
  }
  return null;
}

export function ProjectsGallery({ projects }: ProjectsGalleryProps) {
  const [statusFilter, setStatusFilter] = useState("All");
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const [videoModal, setVideoModal] = useState<VideoModalState | null>(null);

  const filtered = useMemo(() => {
    if (statusFilter === "All") return projects;
    return projects.filter((p) => p.status === statusFilter);
  }, [projects, statusFilter]);

  useEffect(() => {
    if (!lightbox) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setLightbox(null);
      else if (e.key === "ArrowRight") {
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.images.length } : null,
        );
      } else if (e.key === "ArrowLeft") {
        setLightbox((prev) =>
          prev
            ? { ...prev, index: (prev.index - 1 + prev.images.length) % prev.images.length }
            : null,
        );
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightbox]);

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
          Book a Unit or Commission Build &rarr;
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
        {filtered.map((project) => {
          const pamphlets = project.pamphlets ?? [];
          const hasPamphlets = pamphlets.length > 0;
          const videos = project.videos ?? [];
          const hasVideos = videos.length > 0;

          return (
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

                <div className="space-y-4 pt-3 border-t border-white/10">
                  <div className="space-y-2">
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
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
                    <div className="flex flex-wrap items-center gap-2">
                      {hasPamphlets && (
                        <button
                          type="button"
                          onClick={() =>
                            setLightbox({ title: project.title, images: pamphlets, index: 0 })
                          }
                          className="btn-gold px-4 py-2 rounded-xl text-xs uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <FileImage className="w-3.5 h-3.5" />
                          View Pamphlet{pamphlets.length > 1 ? `s (${pamphlets.length})` : ""}
                        </button>
                      )}
                      {hasVideos && (
                        <button
                          type="button"
                          onClick={() =>
                            setVideoModal({ title: project.title, videos, index: 0 })
                          }
                          className="btn-glass px-4 py-2 rounded-xl text-xs uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <Film className="w-3.5 h-3.5 text-[#c8a566]" />
                          Watch Video{videos.length > 1 ? `s (${videos.length})` : ""}
                        </button>
                      )}
                      {project.brochure_url && (
                        <a
                          href={project.brochure_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-glass px-4 py-2 rounded-xl text-xs uppercase tracking-wider inline-flex items-center gap-1.5"
                        >
                          <FileText className="w-3.5 h-3.5 text-[#c8a566]" />
                          Download Brochure
                        </a>
                      )}
                    </div>

                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#e8cf94] hover:underline ml-auto"
                    >
                      Inquire Now <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Full-Size Uncropped Pamphlet Lightbox Modal */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${lightbox.title} Pamphlet Viewer`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#030b16]/90 backdrop-blur-xl p-4 sm:p-6"
          onClick={() => setLightbox(null)}
        >
          <div
            className="glass-panel rounded-3xl max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden border-[#e8cf94]/40"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/10">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#e8cf94]">
                  Official Project Pamphlet{" "}
                  {lightbox.images.length > 1
                    ? `(${lightbox.index + 1} / ${lightbox.images.length})`
                    : ""}
                </p>
                <h3 className="font-[family-name:var(--font-cormorant)] text-xl sm:text-2xl font-bold text-[#f7f4eb]">
                  {lightbox.title}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={lightbox.images[lightbox.index]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[#c8a566]" />
                  <span className="hidden sm:inline">Open Full</span>
                </a>
                <a
                  href={lightbox.images[lightbox.index]}
                  download
                  className="btn-gold px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Download</span>
                </a>
                <button
                  type="button"
                  aria-label="Close pamphlet viewer"
                  onClick={() => setLightbox(null)}
                  className="glass-subtle p-2 rounded-xl text-[#f7f4eb] hover:border-[#c8a566]/60 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="relative flex-1 min-h-[55vh] max-h-[75vh] bg-[#040e1c] flex items-center justify-center p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={lightbox.images[lightbox.index]}
                alt={`${lightbox.title} Pamphlet ${lightbox.index + 1}`}
                className="max-h-[70vh] w-auto max-w-full object-contain rounded-xl shadow-2xl"
              />

              {lightbox.images.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous pamphlet"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev
                          ? {
                              ...prev,
                              index: (prev.index - 1 + prev.images.length) % prev.images.length,
                            }
                          : null,
                      )
                    }
                    className="glass-nav p-2.5 rounded-full text-[#e8cf94] absolute left-4 top-1/2 -translate-y-1/2 hover:bg-[#c8a566]/30 cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next pamphlet"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev ? { ...prev, index: (prev.index + 1) % prev.images.length } : null,
                      )
                    }
                    className="glass-nav p-2.5 rounded-full text-[#e8cf94] absolute right-4 top-1/2 -translate-y-1/2 hover:bg-[#c8a566]/30 cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Video Player Modal */}
      {videoModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${videoModal.title} Video Player`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#030b16]/90 backdrop-blur-xl p-4 sm:p-6"
          onClick={() => setVideoModal(null)}
        >
          <div
            className="glass-panel rounded-3xl max-w-4xl w-full flex flex-col overflow-hidden border-[#e8cf94]/40"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/10">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#e8cf94]">
                  Project Video{" "}
                  {videoModal.videos.length > 1
                    ? `(${videoModal.index + 1} / ${videoModal.videos.length})`
                    : ""}
                </p>
                <h3 className="font-[family-name:var(--font-cormorant)] text-xl sm:text-2xl font-bold text-[#f7f4eb]">
                  {videoModal.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close video player"
                onClick={() => setVideoModal(null)}
                className="glass-subtle p-2 rounded-xl text-[#f7f4eb] hover:border-[#c8a566]/60 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-black p-3 sm:p-4 flex items-center justify-center">
              {(() => {
                const currentUrl = videoModal.videos[videoModal.index];
                const ytEmbed = getYouTubeEmbedUrl(currentUrl);
                if (ytEmbed) {
                  return (
                    <iframe
                      src={ytEmbed}
                      title={videoModal.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full aspect-video rounded-xl"
                    />
                  );
                }
                return (
                  <video
                    key={currentUrl}
                    src={currentUrl}
                    controls
                    autoPlay
                    playsInline
                    className="w-full max-h-[70vh] rounded-xl"
                  />
                );
              })()}
            </div>
            {videoModal.videos.length > 1 && (
              <div className="flex items-center justify-center gap-3 px-5 py-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() =>
                    setVideoModal((prev) =>
                      prev
                        ? {
                            ...prev,
                            index: (prev.index - 1 + prev.videos.length) % prev.videos.length,
                          }
                        : null,
                    )
                  }
                  className="btn-glass px-4 py-1.5 rounded-xl text-xs cursor-pointer"
                >
                  Previous Video
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setVideoModal((prev) =>
                      prev ? { ...prev, index: (prev.index + 1) % prev.videos.length } : null,
                    )
                  }
                  className="btn-gold px-4 py-1.5 rounded-xl text-xs cursor-pointer"
                >
                  Next Video
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
