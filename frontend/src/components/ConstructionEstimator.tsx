"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Calculator, CalendarClock, CheckCircle2, Layers, Sparkles } from "lucide-react";
import { requestConstructionEstimate } from "@/lib/api";
import type { EstimateRequest, EstimateResponse } from "@/types/frc";
import { computeLocalEstimate } from "@/data/fallback";

const PACKAGE_OPTIONS: {
  id: EstimateRequest["package_tier"];
  title: string;
  subtitle: string;
}[] = [
  { id: "grey_structure", title: "A+ Grey Structure", subtitle: "RCC frame, Grade-60 steel, MEP rough-in" },
  { id: "turnkey_standard", title: "Signature Turnkey", subtitle: "Complete living-ready modern finish" },
  { id: "turnkey_luxury", title: "Bespoke Luxury", subtitle: "Imported stone, KNX smart home & solar" },
  { id: "commercial_shell", title: "Commercial Core & Shell", subtitle: "Multi-story plaza & curtain wall" },
];

export function ConstructionEstimator() {
  const [areaSqft, setAreaSqft] = useState<number>(2200);
  const [packageTier, setPackageTier] =
    useState<EstimateRequest["package_tier"]>("turnkey_standard");
  const [floors, setFloors] = useState<EstimateRequest["floors"]>("2");
  const [city, setCity] = useState<EstimateRequest["city"]>("Karachi — NTR1 / Scheme 33");
  const [includeBasement, setIncludeBasement] = useState<boolean>(false);
  const [estimate, setEstimate] = useState<EstimateResponse>(() =>
    computeLocalEstimate({
      area_sqft: 2200,
      package_tier: "turnkey_standard",
      floors: "2",
      city: "Karachi — NTR1 / Scheme 33",
      include_basement: false,
    }),
  );
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    const timer = setTimeout(async () => {
      setLoading(true);
      const { data } = await requestConstructionEstimate({
        area_sqft: Math.max(400, Math.min(200000, areaSqft || 400)),
        package_tier: packageTier,
        floors,
        city,
        include_basement: includeBasement,
      });
      if (active) {
        setEstimate(data);
        setLoading(false);
      }
    }, 180);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [areaSqft, packageTier, floors, city, includeBasement]);

  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-7 space-y-6">
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-2xl bg-[#c8a566]/20 border border-[#c8a566]/45 flex items-center justify-center text-[#e8cf94]">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-[family-name:var(--font-cormorant)] text-2xl sm:text-3xl font-bold text-[#f7f4eb]">
              Live Construction Cost Estimator
            </h3>
            <p className="text-xs sm:text-sm text-[#b9c3cf]">
              Powered by FRC&apos;s live BOQ &amp; city material pricing engine
            </p>
          </div>
        </div>

        <div className="space-y-2.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#e8cf94] block">
            1. Select Build Specification
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {PACKAGE_OPTIONS.map((pkg) => {
              const selected = packageTier === pkg.id;
              return (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => setPackageTier(pkg.id)}
                  className={`text-left p-4 rounded-2xl border transition-all ${
                    selected
                      ? "bg-[#c8a566]/20 border-[#e8cf94] shadow-[0_0_24px_-8px_rgba(200,165,102,0.45)]"
                      : "glass-subtle hover:border-[#c8a566]/40"
                  }`}
                >
                  <p className="text-sm font-bold text-[#f7f4eb]">{pkg.title}</p>
                  <p className="text-xs text-[#b9c3cf] mt-1">{pkg.subtitle}</p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="est-area" className="font-semibold uppercase tracking-wider text-[#e8cf94]">
                2. Covered Area (Sq Ft)
              </label>
              <span className="text-[#f7f4eb] font-bold">{areaSqft.toLocaleString()} sq ft</span>
            </div>
            <input
              id="est-area"
              type="range"
              min={1200}
              max={15000}
              step={100}
              value={areaSqft}
              onChange={(e) => setAreaSqft(Number(e.target.value))}
              className="w-full accent-[#c8a566] cursor-pointer"
            />
            <div className="flex gap-2 pt-1 flex-wrap">
              {[
                { label: "120 Sq Yds (2,200)", val: 2200 },
                { label: "240 Sq Yds (3,800)", val: 3800 },
                { label: "500 Sq Yds (5,800)", val: 5800 },
              ].map((preset) => (
                <button
                  key={preset.val}
                  type="button"
                  onClick={() => setAreaSqft(preset.val)}
                  className="glass-subtle px-2.5 py-1 rounded-lg text-[11px] text-[#d8d2c3] hover:text-[#e8cf94] hover:border-[#c8a566]/50"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="est-city" className="text-xs font-semibold uppercase tracking-wider text-[#e8cf94] block">
                3. Karachi Zone
              </label>
              <select
                id="est-city"
                value={city}
                onChange={(e) => setCity(e.target.value as EstimateRequest["city"])}
                className="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm"
              >
                <option value="Karachi — NTR1 / Scheme 33">Karachi — NTR1 / Scheme 33</option>
                <option value="Karachi — DHA / Clifton">Karachi — DHA / Clifton</option>
                <option value="Karachi — Bahria / M-9">Karachi — Bahria / M-9</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="est-floors" className="text-xs font-semibold uppercase tracking-wider text-[#e8cf94] block">
                4. Structural Levels
              </label>
              <select
                id="est-floors"
                value={floors}
                onChange={(e) => setFloors(e.target.value as EstimateRequest["floors"])}
                className="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm"
              >
                <option value="1">Ground Floor Only</option>
                <option value="2">Ground + First Floor</option>
                <option value="3">Ground + 2 Upper Floors</option>
                <option value="basement_plus_2">Basement + Ground + First</option>
              </select>
            </div>
          </div>
        </div>

        <label className="inline-flex items-center gap-3 cursor-pointer glass-subtle px-4 py-3 rounded-2xl">
          <input
            type="checkbox"
            checked={includeBasement}
            onChange={(e) => setIncludeBasement(e.target.checked)}
            className="h-4 w-4 accent-[#c8a566] rounded"
          />
          <span className="text-xs sm:text-sm text-[#f7f4eb]">
            Include reinforced waterproof basement / lower ground lounge (+28% structural volume)
          </span>
        </label>
      </div>

      <div className="lg:col-span-5 glass-card rounded-3xl p-6 space-y-5 border-[#e8cf94]/35">
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#e8cf94] font-bold">
              Estimated Project Budget
            </p>
            <p className="font-[family-name:var(--font-cormorant)] text-4xl font-bold gold-text mt-1">
              {loading ? "Calculating..." : estimate.total_display}
            </p>
            <p className="text-xs text-[#b9c3cf] mt-1">
              Rate: PKR {estimate.rate_per_sqft_pkr.toLocaleString()} / sq ft &bull; Effective{" "}
              {estimate.effective_covered_sqft.toLocaleString()} sq ft
            </p>
          </div>
          <div className="glass-subtle px-3 py-2 rounded-2xl text-center shrink-0">
            <CalendarClock className="w-4 h-4 text-[#c8a566] mx-auto mb-1" />
            <p className="text-xs font-bold text-[#f7f4eb]">{estimate.estimated_months} Mos</p>
            <p className="text-[10px] text-[#b9c3cf]">Timeline</p>
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#d8d2c3] flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-[#c8a566]" />
            Cost Allocation Breakdown
          </p>
          {estimate.breakdown.map((item) => (
            <div key={item.label} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#f7f4eb]/90">{item.label}</span>
                <span className="font-semibold text-[#e8cf94] shrink-0 ml-2">
                  {item.amount_display} ({item.percentage}%)
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#b09260] to-[#e8cf94]"
                  style={{ width: `${item.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <ul className="space-y-1.5 pt-2 border-t border-white/10">
          {estimate.notes.map((note) => (
            <li key={note} className="flex items-start gap-2 text-[11px] text-[#b9c3cf]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#c8a566] shrink-0 mt-0.5" />
              <span>{note}</span>
            </li>
          ))}
        </ul>

        <Link
          href="/contact"
          className="btn-gold w-full py-3.5 rounded-2xl text-xs uppercase tracking-wider flex items-center justify-center gap-2"
        >
          <Sparkles className="w-4 h-4" />
          Request Itemized Engineer BOQ
        </Link>
      </div>
    </div>
  );
}
