import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building,
  CheckCircle2,
  Compass,
  HardHat,
  KeyRound,
  Landmark,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { FALLBACK_PROJECTS, FALLBACK_PROPERTIES } from "@/data/fallback";
import { fetchProjects, fetchProperties } from "@/lib/api";
import { PropertyCard } from "@/components/PropertyCard";
import { SectionHeading } from "@/components/SectionHeading";
import { ConstructionEstimator } from "@/components/ConstructionEstimator";

export const dynamic = "force-dynamic";

const STATS = [
  { value: "42+", label: "Completed Developments", detail: "Residential & Commercial" },
  { value: "1.8M+", label: "Sq Ft Built & Delivered", detail: "Zero structural defects" },
  { value: "PKR 14B+", label: "Verified Asset Volume", detail: "Across Twin Cities & Lahore" },
  { value: "99.2%", label: "On-Schedule Handover", detail: "PEC-certified supervision" },
];

const DIVISIONS = [
  {
    icon: KeyRound,
    title: "Luxury Brokerage & Acquisition",
    desc: "Direct-title villas, CDA/DHA residential plots, and high-yield commercial suites vetted through 28-point legal due diligence.",
    href: "/properties",
    cta: "Explore Listings",
  },
  {
    icon: HardHat,
    title: "Turnkey Construction & Contracting",
    desc: "End-to-end grey structure and designer turnkey builds featuring Grade-60 steel, daily civil engineer logs, and fixed BOQ pricing.",
    href: "/construction",
    cta: "Calculate Build Cost",
  },
  {
    icon: Compass,
    title: "Architecture & 3D BIM Studio",
    desc: "Climate-responsive elevations, structural seismic modeling, bespoke interior joinery, and smart KNX automation engineering.",
    href: "/projects",
    cta: "View Portfolio",
  },
  {
    icon: Landmark,
    title: "Commercial & Joint Ventures",
    desc: "Feasibility structuring, multi-story commercial towers, and managed rental desks tailored for institutional and overseas investors.",
    href: "/contact",
    cta: "Partner With FRC",
  },
];

const PILLARS = [
  {
    title: "100% Title & NOC Transparency",
    desc: "Every property undergoes independent CDA, RDA, DHA, or Bahria Town record verification before listing.",
  },
  {
    title: "10-Year Structural Warranty",
    desc: "Concrete cube-crushing tests, termite barriers, and third-party steel certifications back every FRC structure.",
  },
  {
    title: "Locked Bill of Quantities",
    desc: "Milestone-linked contracts protect clients from hidden material markups and surprise change orders.",
  },
  {
    title: "Weekly Drone & Site Reports",
    desc: "Local and overseas clients receive timestamped engineering checklists and HD progress walkthroughs.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "Faizan Real Estate & Construction delivered our 1-Kanal DHA Phase 2 residence two weeks ahead of schedule. Their transparency on steel tonnage and stone sourcing was unmatched.",
    author: "Brig. (R) Kamran Siddiqui",
    role: "Custom Turnkey Client, Islamabad",
  },
  {
    quote:
      "As an overseas investor in Dubai, I needed a firm I could trust blindly for both acquisition and rental yield. FRC handled CDA transfer and corporate leasing seamlessly.",
    author: "Dr. Ayesha & Tariq Khan",
    role: "Meridian Corporate Tower Investors",
  },
  {
    quote:
      "Their glass-curtain commercial build in Blue Area passed every structural and fire-safety audit on the very first inspection. Truly institutional-grade engineering.",
    author: "Salman Raza",
    role: "Director, Al-Noor Holdings",
  },
];

export default async function HomePage() {
  const [featuredProps, projects] = await Promise.all([
    fetchProperties({ featured: true }).catch(() => FALLBACK_PROPERTIES.filter((p) => p.featured)),
    fetchProjects().catch(() => FALLBACK_PROJECTS),
  ]);

  const showcaseProps = featuredProps.slice(0, 6);
  const showcaseProjects = projects.slice(0, 3);

  return (
    <div className="relative overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative min-h-[88vh] flex items-center py-16 sm:py-24 architectural-grid">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/images/hero-villa.png"
            alt="Signature luxury villa built by Faizan Real Estate and Construction"
            fill
            priority
            className="object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#051324] via-[#051324]/88 to-[#051324]/65" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#051324] via-transparent to-[#051324]/60" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-7">
              <div className="inline-flex items-center gap-2.5 glass-panel px-4 py-2 rounded-full text-xs font-semibold text-[#e8cf94]">
                <Sparkles className="w-4 h-4 text-[#c8a566]" />
                <span>Islamabad &bull; Rawalpindi &bull; Lahore</span>
              </div>

              <h1 className="font-[family-name:var(--font-cormorant)] text-4xl sm:text-6xl lg:text-7xl font-bold text-[#f7f4eb] leading-[1.06] tracking-tight">
                Crafting Iconic{" "}
                <span className="gold-text">Residences</span> &amp; Enduring{" "}
                <span className="gold-text">Structures</span>
              </h1>

              <p className="text-base sm:text-lg text-[#d8d2c3] leading-relaxed max-w-2xl">
                <strong className="text-[#f7f4eb]">Faizan Real Estate &amp; Construction (FRC)</strong>{" "}
                unites verified luxury property advisory with PEC-certified architectural construction —
                turning prime land into generational landmarks.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  href="/properties"
                  className="btn-gold px-7 py-4 rounded-2xl text-xs sm:text-sm uppercase tracking-wider inline-flex items-center gap-2"
                >
                  Explore Verified Properties
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/construction"
                  className="btn-glass px-7 py-4 rounded-2xl text-xs sm:text-sm uppercase tracking-wider inline-flex items-center gap-2"
                >
                  Estimate Build Cost
                </Link>
              </div>

              {/* Glass Quick Finder Strip */}
              <form
                action="/properties"
                method="GET"
                className="glass-panel rounded-3xl p-3 sm:p-4 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center max-w-2xl"
              >
                <div className="sm:col-span-4">
                  <label htmlFor="hero-city" className="sr-only">City</label>
                  <select
                    id="hero-city"
                    name="city"
                    className="glass-input w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm"
                  >
                    <option value="All">All Cities</option>
                    <option value="Islamabad">Islamabad</option>
                    <option value="Rawalpindi">Rawalpindi</option>
                    <option value="Lahore">Lahore</option>
                  </select>
                </div>
                <div className="sm:col-span-5">
                  <label htmlFor="hero-category" className="sr-only">Category</label>
                  <select
                    id="hero-category"
                    name="category"
                    className="glass-input w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm"
                  >
                    <option value="All">All Property Types</option>
                    <option value="Residential Villa">Residential Villas</option>
                    <option value="Luxury Apartment">Luxury Apartments</option>
                    <option value="Commercial Plaza">Commercial Plazas</option>
                    <option value="Prime Plot">Prime Plots</option>
                  </select>
                </div>
                <div className="sm:col-span-3">
                  <button
                    type="submit"
                    className="btn-gold w-full py-2.5 px-4 rounded-xl text-xs uppercase tracking-wider"
                  >
                    Find Asset
                  </button>
                </div>
              </form>
            </div>

            {/* Right Glass Showcase Card featuring official FRC Logo */}
            <div className="lg:col-span-5">
              <div className="glass-panel rounded-[2rem] p-5 sm:p-6 space-y-5 relative">
                <div className="relative h-64 sm:h-72 w-full rounded-2xl overflow-hidden border border-[#c8a566]/30">
                  <Image
                    src="/images/hero-villa.png"
                    alt="FRC Sovereign Villa Twilight Showcase"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#051324] via-transparent to-transparent" />

                  <div className="absolute top-3.5 left-3.5 flex items-center gap-2.5 bg-[#f6f2e4]/95 px-3 py-1.5 rounded-xl shadow-lg ring-1 ring-[#c8a566]/50">
                    <div className="relative h-8 w-8">
                      <Image
                        src="/images/frc-logo.jpeg"
                        alt="FRC Seal"
                        fill
                        className="object-contain"
                      />
                    </div>
                    <div className="text-[#0c2b4a] leading-tight">
                      <p className="text-[11px] font-extrabold tracking-wide">FRC CERTIFIED</p>
                      <p className="text-[9px] font-semibold text-[#8b6c39]">10-YR WARRANTY</p>
                    </div>
                  </div>

                  <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[#e8cf94] font-bold">
                        Flagship Listing
                      </span>
                      <p className="font-[family-name:var(--font-cormorant)] text-2xl font-bold text-[#f7f4eb]">
                        FRC Sovereign Villa
                      </p>
                    </div>
                    <span className="glass-nav px-3 py-1.5 rounded-xl text-xs font-bold text-[#e8cf94]">
                      PKR 12.50 Cr
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="glass-subtle rounded-2xl p-3">
                    <p className="text-lg font-bold text-[#e8cf94]">1 Kanal</p>
                    <p className="text-[11px] text-[#b9c3cf]">DHA Phase 2</p>
                  </div>
                  <div className="glass-subtle rounded-2xl p-3">
                    <p className="text-lg font-bold text-[#e8cf94]">4,850</p>
                    <p className="text-[11px] text-[#b9c3cf]">Covered Sq Ft</p>
                  </div>
                  <div className="glass-subtle rounded-2xl p-3">
                    <p className="text-lg font-bold text-[#e8cf94]">5 Beds</p>
                    <p className="text-[11px] text-[#b9c3cf]">Smart KNX</p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <div className="flex items-center gap-2 text-xs text-[#d8d2c3]">
                    <ShieldCheck className="w-4 h-4 text-[#c8a566]" />
                    <span>DHA Completion Certified</span>
                  </div>
                  <Link
                    href="/properties/frc-sovereign-villa-dha-2"
                    className="text-xs font-bold text-[#e8cf94] hover:underline inline-flex items-center gap-1"
                  >
                    Inspect Villa <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* METRICS STRIP */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-6 relative z-10">
        <div className="glass-panel rounded-3xl p-6 sm:p-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((stat) => (
            <div key={stat.label} className="space-y-1 border-l border-[#c8a566]/30 pl-4 first:border-l-0 first:pl-0">
              <p className="font-[family-name:var(--font-cormorant)] text-3xl sm:text-4xl font-bold gold-text">
                {stat.value}
              </p>
              <p className="text-sm font-semibold text-[#f7f4eb]">{stat.label}</p>
              <p className="text-xs text-[#b9c3cf]">{stat.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED PROPERTIES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Curated Portfolio"
            title="Signature"
            highlight="Properties"
            description="Hand-picked residences, commercial suites, and prime plots vetted by FRC's legal and engineering teams."
          />
          <Link
            href="/properties"
            className="btn-glass px-6 py-3 rounded-full text-xs uppercase tracking-wider inline-flex items-center gap-2 self-start md:self-auto shrink-0"
          >
            View All Properties
            <ArrowRight className="w-4 h-4 text-[#c8a566]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {showcaseProps.map((property) => (
            <PropertyCard key={property.slug} property={property} />
          ))}
        </div>
      </section>

      {/* FOUR DIVISIONS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        <SectionHeading
          eyebrow="Integrated Expertise"
          title="Four Pillars Under"
          highlight="One Roof"
          description="From land acquisition and architectural BIM design to turnkey construction and corporate asset management."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {DIVISIONS.map((div) => {
            const Icon = div.icon;
            return (
              <div key={div.title} className="glass-card rounded-3xl p-6 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="h-12 w-12 rounded-2xl bg-[#c8a566]/20 border border-[#c8a566]/45 flex items-center justify-center text-[#e8cf94]">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-[family-name:var(--font-cormorant)] text-2xl font-bold text-[#f7f4eb]">
                    {div.title}
                  </h3>
                  <p className="text-sm text-[#b9c3cf] leading-relaxed">{div.desc}</p>
                </div>
                <Link
                  href={div.href}
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#e8cf94] hover:gap-3 transition-all"
                >
                  {div.cta} <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* LIVE ESTIMATOR PREVIEW */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 space-y-10">
        <SectionHeading
          eyebrow="Transparent Engineering"
          title="Plan Your Build With"
          highlight="Precision"
          description="Estimate grey structure or luxury turnkey costs instantly using current regional engineering rates."
        />
        <ConstructionEstimator />
      </section>

      {/* ONGOING & COMPLETED DEVELOPMENTS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Engineering Track Record"
            title="Active & Delivered"
            highlight="Landmarks"
            description="Explore turnkey villas, corporate plazas, and institutional complexes engineered by FRC."
          />
          <Link
            href="/projects"
            className="btn-glass px-6 py-3 rounded-full text-xs uppercase tracking-wider inline-flex items-center gap-2 self-start md:self-auto shrink-0"
          >
            Full Construction Portfolio
            <ArrowRight className="w-4 h-4 text-[#c8a566]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {showcaseProjects.map((project) => (
            <div key={project.slug} className="glass-card rounded-3xl overflow-hidden flex flex-col">
              <div className="relative h-52 w-full">
                <Image
                  src={project.image_url}
                  alt={project.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#051324] via-[#051324]/25 to-transparent" />
                <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
                  <span className="glass-nav px-3 py-1 rounded-full text-[11px] font-semibold text-[#f7f4eb]">
                    {project.division}
                  </span>
                  <span className="glass-nav px-3 py-1 rounded-full text-[11px] font-bold text-[#e8cf94]">
                    {project.progress_percent}% Complete
                  </span>
                </div>
              </div>
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="font-[family-name:var(--font-cormorant)] text-2xl font-bold text-[#f7f4eb]">
                    {project.title}
                  </h3>
                  <p className="text-xs text-[#e8cf94] font-medium">
                    {project.location} &bull; {project.built_up_area}
                  </p>
                  <p className="text-sm text-[#b9c3cf] leading-relaxed">{project.summary}</p>
                </div>
                <div className="space-y-2 pt-3 border-t border-white/10">
                  <div className="flex justify-between text-xs text-[#d8d2c3]">
                    <span>Status: {project.status}</span>
                    <span>Target: {project.completion_quarter}</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#b09260] to-[#e8cf94]"
                      style={{ width: `${project.progress_percent}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE FRC */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="glass-panel rounded-[2rem] p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 glass-subtle px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-[0.2em] text-[#e8cf94]">
              <Award className="w-4 h-4 text-[#c8a566]" />
              The FRC Guarantee
            </div>
            <h2 className="font-[family-name:var(--font-cormorant)] text-3xl sm:text-4xl font-bold text-[#f7f4eb] leading-tight">
              Why Discerning Families &amp; Investors Choose{" "}
              <span className="gold-text">FRC</span>
            </h2>
            <p className="text-sm text-[#b9c3cf] leading-relaxed">
              Real estate and construction require ironclad accountability. Every FRC engagement is governed by
              documented engineering specifications and legal title guarantees.
            </p>
            <div className="relative h-56 rounded-2xl overflow-hidden border border-[#c8a566]/30">
              <Image
                src="/images/construction-site.png"
                alt="FRC Engineering Supervision"
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {PILLARS.map((pillar) => (
              <div key={pillar.title} className="glass-subtle rounded-2xl p-5 space-y-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#c8a566]" />
                <h3 className="text-base font-bold text-[#f7f4eb]">{pillar.title}</h3>
                <p className="text-xs sm:text-sm text-[#b9c3cf] leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        <SectionHeading
          eyebrow="Client Voices"
          title="Trusted by"
          highlight="Homeowners & Institutions"
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <blockquote key={item.author} className="glass-card rounded-3xl p-7 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex gap-1 text-[#e8cf94]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#c8a566] text-[#c8a566]" />
                  ))}
                </div>
                <p className="text-sm text-[#f7f4eb]/90 leading-relaxed italic">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <footer className="pt-4 border-t border-white/10">
                <p className="text-sm font-bold text-[#e8cf94]">{item.author}</p>
                <p className="text-xs text-[#b9c3cf]">{item.role}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* FINAL CTA BANNER */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 pb-8">
        <div className="glass-panel rounded-[2rem] p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 border-[#e8cf94]/35">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#e8cf94]">
              <Building className="w-4 h-4 text-[#c8a566]" />
              Ready to Build or Invest?
            </div>
            <h2 className="font-[family-name:var(--font-cormorant)] text-3xl sm:text-4xl font-bold text-[#f7f4eb]">
              Schedule a Private Consultation With Our Senior Engineers &amp; Advisors
            </h2>
            <p className="text-sm text-[#b9c3cf]">
              Book a guided property tour, request a custom villa floorplan, or review commercial investment yields.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link href="/contact" className="btn-gold px-7 py-4 rounded-2xl text-xs uppercase tracking-wider">
              Book Site Visit
            </Link>
            <Link href="/properties" className="btn-glass px-7 py-4 rounded-2xl text-xs uppercase tracking-wider">
              Browse Listings
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
