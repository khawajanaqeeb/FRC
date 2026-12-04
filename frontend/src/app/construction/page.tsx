import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Building2,
  CheckCircle2,
  Compass,
  FileSpreadsheet,
  HardHat,
  Layers,
  ShieldAlert,
  Wrench,
} from "lucide-react";
import { ConstructionEstimator } from "@/components/ConstructionEstimator";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Turnkey Construction Services",
  description:
    "Explore Faizan Real Estate & Construction's grey structure, luxury turnkey home builds, commercial plazas, and live cost estimator.",
};

const SERVICES = [
  {
    icon: HardHat,
    title: "A+ Grey Structure Contracting",
    desc: "Geotechnical soil testing, raft/strip foundations, Grade-60 deformed rebar, Bestway/Maple Leaf OPC cement, and seismic Zone 2B compliance.",
    specs: ["Cube-strength lab tested concrete", "Anti-termite soil barrier", "Full MEP & HVAC concealed rough-in"],
  },
  {
    icon: Layers,
    title: "Luxury Turnkey Residences",
    desc: "Single-contract execution from concept architecture through Italian marble dry-cladding, custom walnut cabinetry, and smart-home handover.",
    specs: ["Fixed BOQ material schedule", "Dedicated resident civil engineer", "10-year structural warranty"],
  },
  {
    icon: Building2,
    title: "Commercial Plazas & High-Rises",
    desc: "Post-tensioned multi-story basements, unitized low-E glass curtain walls, elevator core integration, and NFPA fire-safety compliance.",
    specs: ["Multi-basement shoring & dewatering", "Chilled-water VRF HVAC integration", "Fast-track critical-path scheduling"],
  },
  {
    icon: Compass,
    title: "Architecture, 3D BIM & Interiors",
    desc: "SBCA/MDA/DHA Karachi submission drawings, 3D photorealistic walkthroughs, clash-free MEP coordination, and bespoke interior fit-outs.",
    specs: ["Authority NOC drawing packages", "Solar orientation & thermal modeling", "Custom kitchen & wardrobe joinery"],
  },
];

const PHASES = [
  { step: "01", title: "Site Survey & Soil Analysis", detail: "Topographical survey, borehole geotechnical report, and SBCA/MDA/DHA Karachi bylaw study." },
  { step: "02", title: "Architectural & Structural BIM", detail: "3D visualizations, seismic structural design, and authority approval submissions." },
  { step: "03", title: "Locked BOQ & Milestone Contract", detail: "Transparent brand-by-brand material schedule and stage-linked payment plan." },
  { step: "04", title: "Sub-Structure & RCC Frame", detail: "Excavation, termite proofing, waterproofing, steel inspection, and concrete pours." },
  { step: "05", title: "MEP, Glazing & Fine Finishes", detail: "Pressure-tested plumbing, concealed wiring, marble, woodwork, and smart automation." },
  { step: "06", title: "48-Point Snag Audit & Handover", detail: "Joint commissioning walkthrough, as-built drawings, and 10-year warranty certificate." },
];

const MATERIAL_STANDARDS = [
  { category: "Structural Steel", standard: "Amreli / Mughal Grade-60 Deformed Rebar (Batch Tested)" },
  { category: "Cement & Concrete", standard: "Lucky / Power OPC Cement with Ready-Mix 3000–4500 PSI" },
  { category: "Electrical & Cabling", standard: "Pakistan Cables / Fast Cables Fire-Retardant + Schneider Breakers" },
  { category: "Plumbing & Drainage", standard: "Dadex / Turkplast PPRC & uPVC Pressure-Tested Lines" },
  { category: "Sanitary & Brassware", standard: "Grohe / Porta / Kohler Concealed Cistern Systems" },
  { category: "Glazing & Thermal", standard: "Double-Glazed Tempered Low-E Aluminum Windows" },
];

export default function ConstructionPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-20">
      {/* Hero Banner */}
      <section className="glass-panel rounded-[2rem] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 p-8 sm:p-12 space-y-6 flex flex-col justify-center">
          <div className="inline-flex items-center gap-2 glass-subtle px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-[0.2em] text-[#e8cf94] w-fit">
            <Wrench className="w-3.5 h-3.5 text-[#c8a566]" />
            PEC-Aligned Engineering Division
          </div>
          <h1 className="font-[family-name:var(--font-cormorant)] text-4xl sm:text-5xl lg:text-6xl font-bold text-[#f7f4eb] leading-[1.08]">
            Turnkey Construction Built on{" "}
            <span className="gold-text">Structural Truth</span>
          </h1>
          <p className="text-sm sm:text-base text-[#d8d2c3] leading-relaxed">
            Whether commissioning a 120 Sq Yds designer house in NTR1, a 500 Sq Yds bungalow in DHA Karachi, or a
            multi-story apartment &amp; commercial tower, Faizan Real Estate &amp; Construction delivers fixed-price
            transparency and documented engineering rigor.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a href="#estimator" className="btn-gold px-6 py-3.5 rounded-2xl text-xs uppercase tracking-wider">
              Launch Cost Estimator
            </a>
            <Link href="/contact" className="btn-glass px-6 py-3.5 rounded-2xl text-xs uppercase tracking-wider">
              Request Site Inspection
            </Link>
          </div>
        </div>
        <div className="lg:col-span-5 relative min-h-[280px]">
          <Image
            src="/images/construction-site.png"
            alt="FRC Active Commercial Construction Site"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#051324] via-transparent to-transparent lg:bg-gradient-to-r" />
        </div>
      </section>

      {/* Core Construction Services */}
      <section className="space-y-10">
        <SectionHeading
          eyebrow="Capabilities"
          title="Comprehensive Building"
          highlight="Divisions"
          description="Specialized engineering teams dedicated to residential luxury, commercial towers, and interior execution."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES.map((svc) => {
            const Icon = svc.icon;
            return (
              <div key={svc.title} className="glass-card rounded-3xl p-7 space-y-5">
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-2xl bg-[#c8a566]/20 border border-[#c8a566]/45 flex items-center justify-center text-[#e8cf94] shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <h2 className="font-[family-name:var(--font-cormorant)] text-2xl font-bold text-[#f7f4eb]">
                      {svc.title}
                    </h2>
                    <p className="text-sm text-[#b9c3cf] leading-relaxed">{svc.desc}</p>
                  </div>
                </div>
                <ul className="space-y-2 pt-3 border-t border-white/10">
                  {svc.specs.map((spec) => (
                    <li key={spec} className="flex items-center gap-2 text-xs text-[#f7f4eb]/90">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#c8a566] shrink-0" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive Estimator */}
      <section id="estimator" className="scroll-mt-24 space-y-8">
        <SectionHeading
          eyebrow="Instant Budget Modeling"
          title="Interactive Build"
          highlight="Estimator"
          description="Adjust covered area, structural levels, city index, and finish package to preview a live itemized BOQ estimate."
        />
        <ConstructionEstimator />
      </section>

      {/* 6-Phase Delivery Process */}
      <section className="space-y-10">
        <SectionHeading
          eyebrow="Methodology"
          title="6-Stage Quality"
          highlight="Workflow"
          align="center"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PHASES.map((phase) => (
            <div key={phase.step} className="glass-card rounded-3xl p-6 space-y-3">
              <span className="font-[family-name:var(--font-cormorant)] text-4xl font-bold gold-text">
                {phase.step}
              </span>
              <h3 className="text-lg font-bold text-[#f7f4eb]">{phase.title}</h3>
              <p className="text-sm text-[#b9c3cf] leading-relaxed">{phase.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Material Specifications */}
      <section className="glass-panel rounded-[2rem] p-8 sm:p-10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e8cf94]">
              Zero-Compromise Material Charter
            </p>
            <h2 className="font-[family-name:var(--font-cormorant)] text-3xl font-bold text-[#f7f4eb] mt-1">
              Standardized Approved Vendors
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 glass-subtle px-4 py-2 rounded-full text-xs text-[#d8d2c3]">
            <ShieldAlert className="w-4 h-4 text-[#c8a566]" />
            <span>Invoices &amp; lab test slips shared with client</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {MATERIAL_STANDARDS.map((item) => (
            <div key={item.category} className="glass-subtle rounded-2xl p-4 space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#e8cf94] flex items-center gap-1.5">
                <FileSpreadsheet className="w-3.5 h-3.5 text-[#c8a566]" />
                {item.category}
              </p>
              <p className="text-sm text-[#f7f4eb]">{item.standard}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
