"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { PropertyCard } from "@/components/PropertyCard";
import { fetchProperties } from "@/lib/api";
import type { Property } from "@/types/frc";

interface PropertiesExplorerProps {
  initialProperties: Property[];
  initialCategory?: string;
  initialStatus?: string;
}

const CATEGORIES = [
  "All",
  "Apartment",
  "Commercial Shop",
  "Villa",
  "Bungalow",
  "Plot",
  "Farmhouse",
];
const STATUSES = ["All", "Booking Open", "Under Construction", "Ready to Move", "For Sale / Rent", "Possession Ready"];

export function PropertiesExplorer({
  initialProperties,
  initialCategory = "All",
  initialStatus = "All",
}: PropertiesExplorerProps) {
  const [properties, setProperties] = useState<Property[]>(initialProperties);
  const [category, setCategory] = useState(initialCategory);
  const [status, setStatus] = useState(initialStatus);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">("featured");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    const timer = setTimeout(async () => {
      setLoading(true);
      const data = await fetchProperties({ category, status, search });
      if (active) {
        setProperties(data);
        setLoading(false);
      }
    }, 150);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [category, status, search]);

  const sorted = useMemo(() => {
    const copy = [...properties];
    if (sortBy === "price-asc") copy.sort((a, b) => a.price_pkr - b.price_pkr);
    else if (sortBy === "price-desc") copy.sort((a, b) => b.price_pkr - a.price_pkr);
    return copy;
  }, [properties, sortBy]);

  const hasFilters = category !== "All" || status !== "All" || search.trim() !== "";

  function resetFilters() {
    setCategory("All");
    setStatus("All");
    setSearch("");
    setSortBy("featured");
  }

  return (
    <div className="space-y-8">
      {/* Glass Filter Bar */}
      <div className="glass-panel rounded-3xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#c8a566] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Jannat Tower 1, Jannat Tower 2, NTR1, Gold Block, DHA, Farmhouse..."
              aria-label="Search properties"
              className="glass-input w-full pl-11 pr-4 py-3 rounded-2xl text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:w-[380px]">
            <select
              aria-label="Filter by status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="glass-input px-3.5 py-3 rounded-2xl text-xs sm:text-sm"
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s === "All" ? "All Statuses (Sale / Rent)" : s}
                </option>
              ))}
            </select>

            <select
              aria-label="Sort properties"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="glass-input px-3.5 py-3 rounded-2xl text-xs sm:text-sm"
            >
              <option value="featured">Sort: Featured First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#e8cf94] mr-1">
              <SlidersHorizontal className="w-3.5 h-3.5" /> Category:
            </span>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  category === cat
                    ? "bg-[#c8a566] text-[#051324] shadow-md"
                    : "glass-subtle text-[#d8d2c3] hover:text-[#e8cf94]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 text-xs text-[#b9c3cf]">
            <span>
              {loading ? "Updating..." : `${sorted.length} ${sorted.length === 1 ? "property" : "properties"} found`}
            </span>
            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 text-[#e8cf94] hover:underline font-semibold"
              >
                <X className="w-3.5 h-3.5" /> Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results Grid */}
      {sorted.length === 0 ? (
        <div className="glass-panel rounded-3xl p-12 text-center space-y-4">
          <p className="font-[family-name:var(--font-cormorant)] text-3xl font-bold text-[#f7f4eb]">
            No Matching Properties Found
          </p>
          <p className="text-sm text-[#b9c3cf] max-w-md mx-auto">
            Try clearing one of your filters or contact our advisory desk for off-market inventory.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="btn-gold px-6 py-3 rounded-xl text-xs uppercase tracking-wider"
          >
            Show All Properties
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {sorted.map((property) => (
            <PropertyCard key={property.slug} property={property} />
          ))}
        </div>
      )}
    </div>
  );
}
