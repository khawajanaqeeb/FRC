"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  Download,
  Loader2,
  Pencil,
  Plus,
  Printer,
  RefreshCw,
  Save,
  Search,
  Table2,
  Trash2,
  X,
} from "lucide-react";
import type {
  InventoryItem,
  InventoryPropertyType,
  InventoryPurpose,
  InventoryTransferType,
} from "@/types/frc";

interface InventoryManagerProps {
  passcode: string;
  projectSuggestions: string[];
}

interface InventoryDraft {
  id: number | null;
  project: string;
  purpose: InventoryPurpose;
  property_type: InventoryPropertyType;
  floor: string;
  accommodation: string;
  size: string;
  bottom_price: string;
  sale_price: string;
  rent_amount: string;
  transfer_type: InventoryTransferType;
  development_amount: string;
  contact_person: string;
}

const PURPOSES: InventoryPurpose[] = ["Sale", "Rent"];

const PROPERTY_TYPES: InventoryPropertyType[] = [
  "Flat",
  "Shop",
  "Plot",
  "Villa",
  "Farm House",
];

const TRANSFER_TYPES: InventoryTransferType[] = [
  "With Transfer",
  "Without Transfer",
];

const EMPTY_DRAFT: InventoryDraft = {
  id: null,
  project: "",
  purpose: "Sale",
  property_type: "Flat",
  floor: "",
  accommodation: "",
  size: "",
  bottom_price: "",
  sale_price: "",
  rent_amount: "",
  transfer_type: "With Transfer",
  development_amount: "",
  contact_person: "",
};

function csvCell(value: string | number): string {
  const str = String(value ?? "");
  if (/[",\n\r]/.test(str)) {
    return `"${str.replaceAll('"', '""')}"`;
  }
  return str;
}

export function InventoryManager({
  passcode,
  projectSuggestions,
}: InventoryManagerProps) {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [draft, setDraft] = useState<InventoryDraft>(EMPTY_DRAFT);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const [search, setSearch] = useState("");
  const [purposeFilter, setPurposeFilter] = useState<string>("All");
  const [typeFilter, setTypeFilter] = useState<string>("All");
  const [transferFilter, setTransferFilter] = useState<string>("All");

  const fetchInventory = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/inventory", {
        headers: { "x-admin-password": passcode },
      });
      const body = await res.json();
      if (!res.ok) {
        setFeedback({
          type: "err",
          text:
            body.detail ||
            "Could not load inventory. Make sure supabase/inventory_migration.sql has been run.",
        });
        return;
      }
      setItems(body as InventoryItem[]);
    } catch {
      setFeedback({ type: "err", text: "Network error while loading inventory." });
    } finally {
      setLoading(false);
    }
  }, [passcode]);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch("/api/admin/inventory", {
          headers: { "x-admin-password": passcode },
        });
        const body = await res.json();
        if (!active) return;
        if (!res.ok) {
          setFeedback({
            type: "err",
            text:
              body.detail ||
              "Could not load inventory. Make sure supabase/inventory_migration.sql has been run.",
          });
        } else {
          setItems(body as InventoryItem[]);
        }
      } catch {
        if (active) {
          setFeedback({ type: "err", text: "Network error while loading inventory." });
        }
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [passcode]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((row) => {
      if (purposeFilter !== "All" && (row.purpose || "Sale") !== purposeFilter) return false;
      if (typeFilter !== "All" && row.property_type !== typeFilter) return false;
      if (transferFilter !== "All" && row.transfer_type !== transferFilter) return false;
      if (q) {
        const hay = [
          row.project,
          row.purpose,
          row.property_type,
          row.floor,
          row.accommodation,
          row.size,
          row.bottom_price,
          row.sale_price,
          row.rent_amount,
          row.transfer_type,
          row.development_amount,
          row.contact_person,
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [items, search, purposeFilter, typeFilter, transferFilter]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/admin/inventory", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-password": passcode,
        },
        body: JSON.stringify(draft),
      });
      const body = await res.json();
      if (!res.ok) {
        throw new Error(body.detail || "Failed to save inventory entry.");
      }
      const saved = body as InventoryItem;
      if (draft.id) {
        setItems((prev) => prev.map((it) => (it.id === saved.id ? saved : it)));
        setFeedback({
          type: "ok",
          text: `Updated "${saved.project}" (${saved.property_type}) in Supabase.`,
        });
      } else {
        setItems((prev) => [...prev, saved]);
        setFeedback({
          type: "ok",
          text: `Added "${saved.project}" (${saved.property_type}) to Supabase inventory.`,
        });
      }
      setDraft(EMPTY_DRAFT);
    } catch (err) {
      setFeedback({
        type: "err",
        text: err instanceof Error ? err.message : "Save failed.",
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(item: InventoryItem) {
    if (!window.confirm(`Delete "${item.project} — ${item.property_type}" from inventory?`)) {
      return;
    }
    setFeedback(null);
    const res = await fetch(`/api/admin/inventory?id=${item.id}`, {
      method: "DELETE",
      headers: { "x-admin-password": passcode },
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      setFeedback({ type: "err", text: body.detail || "Delete failed." });
      return;
    }
    setItems((prev) => prev.filter((it) => it.id !== item.id));
    if (draft.id === item.id) setDraft(EMPTY_DRAFT);
    setFeedback({ type: "ok", text: `Deleted entry #${item.id} from Supabase.` });
  }

  function handleExportCsv() {
    const headers = [
      "S.No",
      "Project",
      "Purpose",
      "Type",
      "Floor",
      "Accommodation",
      "Size",
      "Bottom",
      "Sale Price",
      "Rent",
      "Transfer",
      "Development Amount",
      "Contact Person",
    ];
    const rows = filtered.map((row, idx) => [
      idx + 1,
      row.project,
      row.purpose || "Sale",
      row.property_type,
      row.floor,
      row.accommodation,
      row.size,
      row.bottom_price,
      row.sale_price,
      row.rent_amount || "",
      row.transfer_type,
      row.development_amount,
      row.contact_person,
    ]);
    const csv = [
      headers.map(csvCell).join(","),
      ...rows.map((r) => r.map(csvCell).join(",")),
    ].join("\r\n");

    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `FRC-Inventory-Sheet-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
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

      {/* Entry Form */}
      <form onSubmit={handleSave} className="glass-panel rounded-3xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#e8cf94]">
              {draft.id ? `Editing Entry #${draft.id}` : "New Inventory Entry"}
            </p>
            <h2 className="font-[family-name:var(--font-cormorant)] text-2xl sm:text-3xl font-bold text-[#f7f4eb]">
              Enter Real Estate Inventory Details
            </h2>
          </div>
          {draft.id && (
            <button
              type="button"
              onClick={() => setDraft(EMPTY_DRAFT)}
              className="btn-glass px-3.5 py-2 rounded-xl text-xs inline-flex items-center gap-1.5 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" /> Cancel Edit
            </button>
          )}
        </div>

        <datalist id="frc-project-suggestions">
          {projectSuggestions.map((name) => (
            <option key={name} value={name} />
          ))}
        </datalist>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="space-y-1.5 sm:col-span-2">
            <label htmlFor="inv-project" className="text-xs font-semibold text-[#e8cf94] block">
              Project *
            </label>
            <input
              id="inv-project"
              type="text"
              required
              list="frc-project-suggestions"
              value={draft.project}
              onChange={(e) => setDraft({ ...draft, project: e.target.value })}
              placeholder="Select or type project name"
              className="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="inv-purpose" className="text-xs font-semibold text-[#e8cf94] block">
              Purpose *
            </label>
            <select
              id="inv-purpose"
              value={draft.purpose}
              onChange={(e) =>
                setDraft({ ...draft, purpose: e.target.value as InventoryPurpose })
              }
              className="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm"
            >
              {PURPOSES.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="inv-type" className="text-xs font-semibold text-[#e8cf94] block">
              Type *
            </label>
            <select
              id="inv-type"
              value={draft.property_type}
              onChange={(e) =>
                setDraft({ ...draft, property_type: e.target.value as InventoryPropertyType })
              }
              className="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm"
            >
              {PROPERTY_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="inv-floor" className="text-xs font-semibold text-[#e8cf94] block">
              Floor
            </label>
            <input
              id="inv-floor"
              type="text"
              value={draft.floor}
              onChange={(e) => setDraft({ ...draft, floor: e.target.value })}
              placeholder="e.g. Ground, 1st, 2nd"
              className="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="inv-accom" className="text-xs font-semibold text-[#e8cf94] block">
              Accommodation
            </label>
            <input
              id="inv-accom"
              type="text"
              value={draft.accommodation}
              onChange={(e) => setDraft({ ...draft, accommodation: e.target.value })}
              placeholder="e.g. 2 Bed DD, Shop"
              className="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="inv-size" className="text-xs font-semibold text-[#e8cf94] block">
              Size
            </label>
            <input
              id="inv-size"
              type="text"
              value={draft.size}
              onChange={(e) => setDraft({ ...draft, size: e.target.value })}
              placeholder="e.g. 750 Sq Ft / 120 Yds"
              className="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="inv-bottom" className="text-xs font-semibold text-[#e8cf94] block">
              Bottom
            </label>
            <input
              id="inv-bottom"
              type="text"
              value={draft.bottom_price}
              onChange={(e) => setDraft({ ...draft, bottom_price: e.target.value })}
              placeholder="e.g. Rs. 35,00,000"
              className="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="inv-sale" className="text-xs font-semibold text-[#e8cf94] block">
              Sale Price
            </label>
            <input
              id="inv-sale"
              type="text"
              value={draft.sale_price}
              onChange={(e) => setDraft({ ...draft, sale_price: e.target.value })}
              placeholder="e.g. Rs. 38,00,000"
              className="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="inv-rent" className="text-xs font-semibold text-[#e8cf94] block">
              Rent Amount
            </label>
            <input
              id="inv-rent"
              type="text"
              value={draft.rent_amount}
              onChange={(e) => setDraft({ ...draft, rent_amount: e.target.value })}
              placeholder="e.g. Rs. 35,000 / mo"
              className="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="inv-transfer" className="text-xs font-semibold text-[#e8cf94] block">
              Transfer *
            </label>
            <select
              id="inv-transfer"
              value={draft.transfer_type}
              onChange={(e) =>
                setDraft({ ...draft, transfer_type: e.target.value as InventoryTransferType })
              }
              className="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm"
            >
              {TRANSFER_TYPES.map((tr) => (
                <option key={tr} value={tr}>
                  {tr}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="inv-dev" className="text-xs font-semibold text-[#e8cf94] block">
              Development Amount
            </label>
            <input
              id="inv-dev"
              type="text"
              value={draft.development_amount}
              onChange={(e) => setDraft({ ...draft, development_amount: e.target.value })}
              placeholder="e.g. Rs. 2,50,000 / Nil"
              className="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm"
            />
          </div>

          <div className="space-y-1.5 sm:col-span-2 lg:col-span-3">
            <label htmlFor="inv-contact" className="text-xs font-semibold text-[#e8cf94] block">
              Contact Person
            </label>
            <input
              id="inv-contact"
              type="text"
              value={draft.contact_person}
              onChange={(e) => setDraft({ ...draft, contact_person: e.target.value })}
              placeholder="e.g. Ali Khan — 0300-1234567"
              className="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm"
            />
          </div>

          <div className="sm:col-span-2 lg:col-span-2 flex items-end">
            <button
              type="submit"
              disabled={saving}
              className="btn-gold w-full py-2.5 px-5 rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {saving ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : draft.id ? (
                <Save className="w-4 h-4" />
              ) : (
                <Plus className="w-4 h-4" />
              )}
              {saving
                ? "Saving to Supabase..."
                : draft.id
                  ? "Update Entry in Supabase"
                  : "Save Entry to Supabase"}
            </button>
          </div>
        </div>
      </form>

      {/* Detailed Inventory Sheet */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Table2 className="w-5 h-5 text-[#c8a566]" />
            <div>
              <h2 className="font-[family-name:var(--font-cormorant)] text-2xl sm:text-3xl font-bold text-[#f7f4eb]">
                Detailed Inventory Sheet ({filtered.length})
              </h2>
              <p className="text-xs text-[#b9c3cf]">
                Live synced with your Supabase <code className="text-[#e8cf94]">inventory</code> table
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={fetchInventory}
              className="btn-glass px-3.5 py-2 rounded-xl text-xs inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-[#c8a566] ${loading ? "animate-spin" : ""}`} />
              Refresh
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="btn-glass px-3.5 py-2 rounded-xl text-xs inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-[#c8a566]" />
              Print Sheet
            </button>
            <button
              type="button"
              onClick={handleExportCsv}
              disabled={filtered.length === 0}
              className="btn-gold px-4 py-2 rounded-xl text-xs uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              <Download className="w-3.5 h-3.5" />
              Export Excel / CSV
            </button>
          </div>
        </div>

        {/* Sheet Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          <div className="relative sm:col-span-5">
            <Search className="w-4 h-4 text-[#c8a566] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search project, floor, size, price, rent, contact..."
              className="glass-input w-full pl-10 pr-3.5 py-2.5 rounded-xl text-xs sm:text-sm"
            />
          </div>
          <select
            value={purposeFilter}
            onChange={(e) => setPurposeFilter(e.target.value)}
            aria-label="Filter by purpose"
            className="glass-input sm:col-span-2 px-3 py-2.5 rounded-xl text-xs sm:text-sm"
          >
            <option value="All">Sale &amp; Rent</option>
            {PURPOSES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            aria-label="Filter by type"
            className="glass-input sm:col-span-2 px-3 py-2.5 rounded-xl text-xs sm:text-sm"
          >
            <option value="All">All Types</option>
            {PROPERTY_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <select
            value={transferFilter}
            onChange={(e) => setTransferFilter(e.target.value)}
            aria-label="Filter by transfer"
            className="glass-input sm:col-span-3 px-3 py-2.5 rounded-xl text-xs sm:text-sm"
          >
            <option value="All">All Transfer Types</option>
            {TRANSFER_TYPES.map((tr) => (
              <option key={tr} value={tr}>
                {tr}
              </option>
            ))}
          </select>
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-2xl border border-white/15">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#0c2b4a]/80 text-[#e8cf94] text-[11px] uppercase tracking-wider border-b border-[#c8a566]/30">
                <th className="py-3 px-3 font-bold">S.No</th>
                <th className="py-3 px-3 font-bold">Project</th>
                <th className="py-3 px-3 font-bold">Purpose</th>
                <th className="py-3 px-3 font-bold">Type</th>
                <th className="py-3 px-3 font-bold">Floor</th>
                <th className="py-3 px-3 font-bold">Accommodation</th>
                <th className="py-3 px-3 font-bold">Size</th>
                <th className="py-3 px-3 font-bold">Bottom</th>
                <th className="py-3 px-3 font-bold">Sale Price</th>
                <th className="py-3 px-3 font-bold">Rent</th>
                <th className="py-3 px-3 font-bold">Transfer</th>
                <th className="py-3 px-3 font-bold">Dev. Amount</th>
                <th className="py-3 px-3 font-bold">Contact Person</th>
                <th className="py-3 px-3 font-bold text-right print:hidden">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {loading ? (
                <tr>
                  <td colSpan={14} className="py-10 text-center text-[#b9c3cf]">
                    <Loader2 className="w-5 h-5 animate-spin inline mr-2 text-[#c8a566]" />
                    Loading inventory sheet from Supabase...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={14} className="py-10 text-center text-[#b9c3cf]">
                    No inventory entries yet. Fill out the form above and click{" "}
                    <strong className="text-[#e8cf94]">Save Entry to Supabase</strong>.
                  </td>
                </tr>
              ) : (
                filtered.map((row, idx) => (
                  <tr
                    key={row.id}
                    className="hover:bg-white/5 transition-colors text-[#f7f4eb]"
                  >
                    <td className="py-3 px-3 font-mono text-[#e8cf94] font-semibold">
                      {idx + 1}
                    </td>
                    <td className="py-3 px-3 font-semibold whitespace-nowrap">{row.project}</td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-semibold border ${
                          (row.purpose || "Sale") === "Rent"
                            ? "bg-sky-500/20 text-sky-200 border-sky-400/35"
                            : "bg-emerald-500/15 text-emerald-200 border-emerald-400/35"
                        }`}
                      >
                        {row.purpose || "Sale"}
                      </span>
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      <span className="glass-subtle px-2.5 py-1 rounded-full text-[11px] font-semibold text-[#e8cf94]">
                        {row.property_type}
                      </span>
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap text-[#d8d2c3]">
                      {row.floor || "—"}
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap text-[#d8d2c3]">
                      {row.accommodation || "—"}
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap text-[#d8d2c3]">
                      {row.size || "—"}
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap font-medium text-[#d8d2c3]">
                      {row.bottom_price || "—"}
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap font-bold text-emerald-300">
                      {row.sale_price || "—"}
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap font-bold text-sky-300">
                      {row.rent_amount || "—"}
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-semibold border ${
                          row.transfer_type === "With Transfer"
                            ? "bg-emerald-500/15 text-emerald-200 border-emerald-400/35"
                            : "bg-amber-500/15 text-[#f3dfb0] border-[#c8a566]/40"
                        }`}
                      >
                        {row.transfer_type}
                      </span>
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap text-[#d8d2c3]">
                      {row.development_amount || "—"}
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap text-[#d8d2c3]">
                      {row.contact_person || "—"}
                    </td>
                    <td className="py-3 px-3 text-right whitespace-nowrap print:hidden">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          title="Edit entry"
                          onClick={() => {
                            setDraft({
                              id: row.id,
                              project: row.project,
                              purpose: row.purpose || "Sale",
                              property_type: row.property_type,
                              floor: row.floor,
                              accommodation: row.accommodation,
                              size: row.size,
                              bottom_price: row.bottom_price,
                              sale_price: row.sale_price,
                              rent_amount: row.rent_amount || "",
                              transfer_type: row.transfer_type,
                              development_amount: row.development_amount,
                              contact_person: row.contact_person,
                            });
                            window.scrollTo({ top: 0, behavior: "smooth" });
                          }}
                          className="glass-subtle p-1.5 rounded-lg text-[#e8cf94] hover:border-[#c8a566] cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          title="Delete entry"
                          onClick={() => handleDelete(row)}
                          className="glass-subtle p-1.5 rounded-lg text-rose-300 hover:border-rose-400 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
