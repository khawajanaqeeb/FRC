"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ExternalLink,
  FileImage,
  FileText,
  Film,
  Loader2,
  Lock,
  Plus,
  Save,
  Table2,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { InventoryManager } from "@/components/InventoryManager";
import type { ConstructionProject } from "@/types/frc";

interface DraftProject {
  slug: string;
  title: string;
  division: string;
  status: string;
  progress_percent: number;
  client_type: string;
  location: string;
  built_up_area: string;
  completion_quarter: string;
  budget_tier: string;
  summary: string;
  highlightsText: string;
  image_url: string;
  brochure_url: string;
  pamphlets: string[];
  videos: string[];
}

const EMPTY_DRAFT: DraftProject = {
  slug: "",
  title: "",
  division: "Apartments & Commercial Shops",
  status: "Ongoing",
  progress_percent: 60,
  client_type: "FRC Featured Project",
  location: "Karachi",
  built_up_area: "",
  completion_quarter: "Booking Open",
  budget_tier: "Call for Rates",
  summary: "",
  highlightsText: "",
  image_url: "/images/property-commercial.png",
  brochure_url: "",
  pamphlets: [],
  videos: [],
};

function toDraft(p: ConstructionProject): DraftProject {
  return {
    slug: p.slug,
    title: p.title,
    division: p.division,
    status: p.status,
    progress_percent: p.progress_percent,
    client_type: p.client_type,
    location: p.location,
    built_up_area: p.built_up_area,
    completion_quarter: p.completion_quarter,
    budget_tier: p.budget_tier,
    summary: p.summary,
    highlightsText: (p.highlights ?? []).join("\n"),
    image_url: p.image_url,
    brochure_url: p.brochure_url ?? "",
    pamphlets: p.pamphlets ?? [],
    videos: p.videos ?? [],
  };
}

export function AdminPortal() {
  const [passcode, setPasscode] = useState("");
  const [authed, setAuthed] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [loadingList, setLoadingList] = useState(false);

  const [projects, setProjects] = useState<ConstructionProject[]>([]);
  const [activeTab, setActiveTab] = useState<"projects" | "inventory">("projects");
  const [draft, setDraft] = useState<DraftProject>(EMPTY_DRAFT);
  const [videoUrlInput, setVideoUrlInput] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  async function loadProjects(code: string) {
    setLoadingList(true);
    setAuthError(null);
    try {
      const res = await fetch("/api/admin/projects", {
        headers: { "x-admin-password": code },
      });
      if (res.status === 401) {
        setAuthError("Incorrect admin passcode.");
        setAuthed(false);
        return;
      }
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        setAuthError(body.detail || "Unable to connect to Supabase.");
        return;
      }
      const list = (await res.json()) as ConstructionProject[];
      setProjects(list);
      setAuthed(true);
      if (list.length > 0 && !draft.slug) {
        setDraft(toDraft(list[0]));
      }
    } finally {
      setLoadingList(false);
    }
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (!passcode.trim()) return;
    await loadProjects(passcode.trim());
  }

  /**
   * Uploads any image, PDF, or large MP4 video directly to Supabase Storage
   * using a signed upload URL so Vercel's 4.5MB body limit never blocks videos!
   */
  async function uploadToStorage(file: File, folder: string): Promise<string> {
    const signRes = await fetch("/api/admin/upload", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-admin-password": passcode,
      },
      body: JSON.stringify({ folder, filename: file.name }),
    });
    if (!signRes.ok) {
      const err = await signRes.json().catch(() => ({}));
      throw new Error(err.detail || "Failed to initialize upload.");
    }
    const { signedUrl, publicUrl } = (await signRes.json()) as {
      signedUrl: string;
      publicUrl: string;
    };

    const putRes = await fetch(signedUrl, {
      method: "PUT",
      headers: { "Content-Type": file.type || "application/octet-stream" },
      body: file,
    });
    if (!putRes.ok) {
      throw new Error(`Storage upload failed (${putRes.status}). Check project-media bucket.`);
    }
    return publicUrl;
  }

  async function handleFileUpload(
    files: FileList | null,
    target: "cover" | "pamphlet" | "brochure" | "video",
  ) {
    if (!files || files.length === 0) return;
    setUploading(target);
    setFeedback(null);
    const folder = draft.slug || draft.title || "general";
    try {
      const uploadedUrls: string[] = [];
      for (const file of Array.from(files)) {
        const url = await uploadToStorage(file, folder);
        uploadedUrls.push(url);
      }
      if (target === "cover") {
        setDraft((prev) => ({ ...prev, image_url: uploadedUrls[0] }));
      } else if (target === "brochure") {
        setDraft((prev) => ({ ...prev, brochure_url: uploadedUrls[0] }));
      } else if (target === "pamphlet") {
        setDraft((prev) => ({ ...prev, pamphlets: [...prev.pamphlets, ...uploadedUrls] }));
      } else if (target === "video") {
        setDraft((prev) => ({ ...prev, videos: [...prev.videos, ...uploadedUrls] }));
      }
      setFeedback({
        type: "ok",
        text: `Uploaded ${uploadedUrls.length} file(s). Click "Save Project" to publish live.`,
      });
    } catch (err) {
      setFeedback({
        type: "err",
        text: err instanceof Error ? err.message : "Upload failed.",
      });
    } finally {
      setUploading(null);
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/admin/projects", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-password": passcode,
        },
        body: JSON.stringify({
          slug: draft.slug,
          title: draft.title,
          division: draft.division,
          status: draft.status,
          progress_percent: Number(draft.progress_percent),
          client_type: draft.client_type,
          location: draft.location,
          built_up_area: draft.built_up_area,
          completion_quarter: draft.completion_quarter,
          budget_tier: draft.budget_tier,
          summary: draft.summary,
          highlights: draft.highlightsText
            .split("\n")
            .map((line) => line.trim())
            .filter(Boolean),
          image_url: draft.image_url,
          brochure_url: draft.brochure_url || null,
          pamphlets: draft.pamphlets,
          videos: draft.videos,
        }),
      });
      const body = await res.json();
      if (!res.ok) {
        throw new Error(body.detail || "Failed to save project.");
      }
      const saved = body as ConstructionProject;
      setDraft(toDraft(saved));
      await loadProjects(passcode);
      setFeedback({
        type: "ok",
        text: `"${saved.title}" saved to Supabase and is live on /projects!`,
      });
    } catch (err) {
      setFeedback({
        type: "err",
        text: err instanceof Error ? err.message : "Save failed.",
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(slug: string, title: string) {
    if (!window.confirm(`Delete "${title}" permanently from Supabase?`)) return;
    setFeedback(null);
    const res = await fetch(`/api/admin/projects?slug=${encodeURIComponent(slug)}`, {
      method: "DELETE",
      headers: { "x-admin-password": passcode },
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      setFeedback({ type: "err", text: err.detail || "Delete failed." });
      return;
    }
    const nextList = projects.filter((p) => p.slug !== slug);
    setProjects(nextList);
    setDraft(nextList.length > 0 ? toDraft(nextList[0]) : EMPTY_DRAFT);
    setFeedback({ type: "ok", text: `Deleted "${title}" from Supabase.` });
  }

  if (!authed) {
    return (
      <div className="max-w-md mx-auto py-16">
        <form onSubmit={handleLogin} className="glass-panel rounded-3xl p-8 space-y-5">
          <div className="h-12 w-12 rounded-2xl bg-[#c8a566]/20 border border-[#c8a566]/45 flex items-center justify-center text-[#e8cf94]">
            <Lock className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-[family-name:var(--font-cormorant)] text-3xl font-bold text-[#f7f4eb]">
              FRC Project Manager
            </h1>
            <p className="text-xs text-[#b9c3cf] mt-1">
              Upload project text, cover photos, pamphlets, PDF brochures, and videos directly to Supabase.
            </p>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="admin-pass" className="text-xs font-semibold text-[#e8cf94] block">
              Admin Passcode
            </label>
            <input
              id="admin-pass"
              type="password"
              required
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="Enter ADMIN_PASSWORD"
              className="glass-input w-full px-4 py-3 rounded-xl text-sm"
            />
          </div>
          {authError && (
            <p className="text-xs text-rose-300 bg-rose-500/15 border border-rose-400/30 rounded-xl px-3.5 py-2.5">
              {authError}
            </p>
          )}
          <button
            type="submit"
            disabled={loadingList}
            className="btn-gold w-full py-3 rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
          >
            {loadingList ? <Loader2 className="w-4 h-4 animate-spin" /> : "Unlock Dashboard"}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="glass-panel rounded-3xl p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#e8cf94]">
            Live Supabase Admin Dashboard
          </p>
          <h1 className="font-[family-name:var(--font-cormorant)] text-3xl sm:text-4xl font-bold text-[#f7f4eb]">
            {activeTab === "projects"
              ? "Manage Projects, Photos, Pamphlets & Videos"
              : "Real Estate Inventory Register & Sheet"}
          </h1>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => setActiveTab("projects")}
            className={`px-4 py-2.5 rounded-xl text-xs uppercase tracking-wider font-bold inline-flex items-center gap-1.5 cursor-pointer ${
              activeTab === "projects" ? "btn-gold" : "btn-glass"
            }`}
          >
            <FileImage className="w-3.5 h-3.5" /> Projects &amp; Media
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("inventory")}
            className={`px-4 py-2.5 rounded-xl text-xs uppercase tracking-wider font-bold inline-flex items-center gap-1.5 cursor-pointer ${
              activeTab === "inventory" ? "btn-gold" : "btn-glass"
            }`}
          >
            <Table2 className="w-3.5 h-3.5" /> Inventory Sheet
          </button>
          {activeTab === "projects" && (
            <button
              type="button"
              onClick={() => {
                setDraft(EMPTY_DRAFT);
                setFeedback(null);
              }}
              className="btn-glass px-4 py-2.5 rounded-xl text-xs uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4 text-[#c8a566]" /> New Project
            </button>
          )}
          <Link
            href="/projects"
            target="_blank"
            className="btn-glass px-4 py-2.5 rounded-xl text-xs uppercase tracking-wider inline-flex items-center gap-1.5"
          >
            View Live Site <ExternalLink className="w-3.5 h-3.5 text-[#c8a566]" />
          </Link>
        </div>
      </div>

      {activeTab === "inventory" ? (
        <InventoryManager
          passcode={passcode}
          projectSuggestions={projects.map((p) => p.title)}
        />
      ) : (
        <>

      {feedback && (
        <div
          className={`rounded-2xl px-4 py-3 text-sm flex items-center gap-2 border ${
            feedback.type === "ok"
              ? "bg-emerald-500/15 border-emerald-400/40 text-emerald-200"
              : "bg-rose-500/15 border-rose-400/40 text-rose-200"
          }`}
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{feedback.text}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Sidebar Project List */}
        <aside className="lg:col-span-4 glass-panel rounded-3xl p-4 space-y-2 max-h-[78vh] overflow-y-auto">
          <p className="text-xs font-bold uppercase tracking-wider text-[#e8cf94] px-2 py-1">
            Active Projects ({projects.length})
          </p>
          {projects.map((p) => {
            const active = draft.slug === p.slug;
            return (
              <button
                key={p.slug}
                type="button"
                onClick={() => {
                  setDraft(toDraft(p));
                  setFeedback(null);
                }}
                className={`w-full text-left p-3.5 rounded-2xl border transition-all cursor-pointer ${
                  active
                    ? "bg-[#c8a566]/20 border-[#e8cf94]"
                    : "glass-subtle hover:border-[#c8a566]/45"
                }`}
              >
                <p className="text-sm font-bold text-[#f7f4eb]">{p.title}</p>
                <p className="text-[11px] text-[#b9c3cf] mt-0.5 truncate">
                  {p.location} &bull; {(p.pamphlets ?? []).length} pamphlets &bull;{" "}
                  {(p.videos ?? []).length} videos
                </p>
              </button>
            );
          })}
        </aside>

        {/* Main Editor Form */}
        <form onSubmit={handleSave} className="lg:col-span-8 glass-panel rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
            <h2 className="font-[family-name:var(--font-cormorant)] text-2xl sm:text-3xl font-bold text-[#f7f4eb]">
              {draft.slug ? `Editing: ${draft.title}` : "Add New Project"}
            </h2>
            {draft.slug && (
              <button
                type="button"
                onClick={() => handleDelete(draft.slug, draft.title)}
                className="text-xs text-rose-300 hover:text-rose-200 inline-flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" /> Delete
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#e8cf94] block">Project Title *</label>
              <input
                type="text"
                required
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                placeholder="e.g. Mega Mall & Residency 3"
                className="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#e8cf94] block">
                URL Slug (auto-generated if blank)
              </label>
              <input
                type="text"
                value={draft.slug}
                onChange={(e) => setDraft({ ...draft, slug: e.target.value })}
                placeholder="mega-mall-residency-3"
                className="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm font-mono"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#e8cf94] block">Location</label>
              <input
                type="text"
                value={draft.location}
                onChange={(e) => setDraft({ ...draft, location: e.target.value })}
                placeholder="Karachi"
                className="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#e8cf94] block">Category / Division</label>
              <input
                type="text"
                value={draft.division}
                onChange={(e) => setDraft({ ...draft, division: e.target.value })}
                placeholder="Apartments & Commercial Shops"
                className="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#e8cf94] block">Sizes / Units</label>
              <input
                type="text"
                value={draft.built_up_area}
                onChange={(e) => setDraft({ ...draft, built_up_area: e.target.value })}
                placeholder="50–100 Sq Ft Shops | 2 Bed Flats"
                className="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#e8cf94] block">Price / Badge Tag</label>
              <input
                type="text"
                value={draft.budget_tier}
                onChange={(e) => setDraft({ ...draft, budget_tier: e.target.value })}
                placeholder="From Rs. 30 Lac"
                className="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#e8cf94] block">Status</label>
              <select
                value={draft.status}
                onChange={(e) => setDraft({ ...draft, status: e.target.value })}
                className="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm"
              >
                <option value="Ongoing">Ongoing</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#e8cf94] block">
                Progress ({draft.progress_percent}%)
              </label>
              <input
                type="range"
                min={0}
                max={100}
                value={draft.progress_percent}
                onChange={(e) => setDraft({ ...draft, progress_percent: Number(e.target.value) })}
                className="w-full accent-[#c8a566] mt-2"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#e8cf94] block">Project Description / Summary</label>
            <textarea
              rows={3}
              required
              value={draft.summary}
              onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
              className="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#e8cf94] block">
              Key Highlights &amp; Pricing (one bullet point per line)
            </label>
            <textarea
              rows={4}
              value={draft.highlightsText}
              onChange={(e) => setDraft({ ...draft, highlightsText: e.target.value })}
              placeholder={"1 Bed Lounge — Rs. 30,00,000\n2 Bed Lounge — Rs. 38,00,000"}
              className="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm"
            />
          </div>

          {/* Media Uploads Section */}
          <div className="space-y-5 pt-4 border-t border-white/10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e8cf94]">
              Media Uploads (Saved directly to Supabase Storage)
            </p>

            {/* 1. Cover Photo */}
            <div className="glass-subtle rounded-2xl p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#f7f4eb] flex items-center gap-1.5">
                  <FileImage className="w-4 h-4 text-[#c8a566]" /> Cover Image
                </span>
                <label className="btn-glass px-3 py-1.5 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1.5 cursor-pointer">
                  <Upload className="w-3.5 h-3.5 text-[#c8a566]" />
                  {uploading === "cover" ? "Uploading..." : "Upload Cover"}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleFileUpload(e.target.files, "cover")}
                  />
                </label>
              </div>
              <input
                type="text"
                value={draft.image_url}
                onChange={(e) => setDraft({ ...draft, image_url: e.target.value })}
                className="glass-input w-full px-3 py-2 rounded-lg text-xs"
              />
            </div>

            {/* 2. Pamphlets (Multiple Pictures) */}
            <div className="glass-subtle rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#f7f4eb] flex items-center gap-1.5">
                  <FileImage className="w-4 h-4 text-[#c8a566]" /> Pamphlets &amp; Photos ({draft.pamphlets.length})
                </span>
                <label className="btn-gold px-3 py-1.5 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1.5 cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  {uploading === "pamphlet" ? "Uploading..." : "Upload Pictures"}
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={(e) => handleFileUpload(e.target.files, "pamphlet")}
                  />
                </label>
              </div>
              {draft.pamphlets.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {draft.pamphlets.map((url, idx) => (
                    <div key={`${url}-${idx}`} className="relative group rounded-xl overflow-hidden border border-white/15 h-24 bg-[#040e1c]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={url} alt={`Pamphlet ${idx + 1}`} className="h-full w-full object-cover" />
                      <button
                        type="button"
                        onClick={() =>
                          setDraft((prev) => ({
                            ...prev,
                            pamphlets: prev.pamphlets.filter((_, i) => i !== idx),
                          }))
                        }
                        className="absolute top-1 right-1 bg-black/75 text-white p-1 rounded-full cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* 3. Videos (MP4 Upload or YouTube URL) */}
            <div className="glass-subtle rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#f7f4eb] flex items-center gap-1.5">
                  <Film className="w-4 h-4 text-[#c8a566]" /> Project Videos ({draft.videos.length})
                </span>
                <label className="btn-glass px-3 py-1.5 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1.5 cursor-pointer">
                  <Upload className="w-3.5 h-3.5 text-[#c8a566]" />
                  {uploading === "video" ? "Uploading Video..." : "Upload Video (MP4)"}
                  <input
                    type="file"
                    accept="video/mp4,video/webm,video/quicktime"
                    className="hidden"
                    onChange={(e) => handleFileUpload(e.target.files, "video")}
                  />
                </label>
              </div>
              <div className="flex gap-2">
                <input
                  type="url"
                  value={videoUrlInput}
                  onChange={(e) => setVideoUrlInput(e.target.value)}
                  placeholder="Or paste YouTube / MP4 video URL..."
                  className="glass-input flex-1 px-3 py-2 rounded-lg text-xs"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!videoUrlInput.trim()) return;
                    setDraft((prev) => ({
                      ...prev,
                      videos: [...prev.videos, videoUrlInput.trim()],
                    }));
                    setVideoUrlInput("");
                  }}
                  className="btn-glass px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer"
                >
                  Add Link
                </button>
              </div>
              {draft.videos.length > 0 && (
                <ul className="space-y-1.5">
                  {draft.videos.map((vUrl, idx) => (
                    <li key={`${vUrl}-${idx}`} className="flex items-center justify-between gap-2 text-xs text-[#d8d2c3] bg-black/25 px-3 py-2 rounded-lg">
                      <span className="truncate">{vUrl}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setDraft((prev) => ({
                            ...prev,
                            videos: prev.videos.filter((_, i) => i !== idx),
                          }))
                        }
                        className="text-rose-300 hover:text-rose-200 shrink-0 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* 4. PDF Brochure */}
            <div className="glass-subtle rounded-2xl p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#f7f4eb] flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-[#c8a566]" /> PDF Brochure (Optional)
                </span>
                <label className="btn-glass px-3 py-1.5 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1.5 cursor-pointer">
                  <Upload className="w-3.5 h-3.5 text-[#c8a566]" />
                  {uploading === "brochure" ? "Uploading..." : "Upload PDF"}
                  <input
                    type="file"
                    accept="application/pdf"
                    className="hidden"
                    onChange={(e) => handleFileUpload(e.target.files, "brochure")}
                  />
                </label>
              </div>
              <input
                type="text"
                value={draft.brochure_url}
                onChange={(e) => setDraft({ ...draft, brochure_url: e.target.value })}
                placeholder="https://...brochure.pdf"
                className="glass-input w-full px-3 py-2 rounded-lg text-xs"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={saving || Boolean(uploading)}
            className="btn-gold w-full py-3.5 rounded-2xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            {saving ? "Saving to Supabase..." : "Save Project Live"}
          </button>
        </form>
      </div>
        </>
      )}
    </div>
  );
}
