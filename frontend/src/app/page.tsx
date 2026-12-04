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
  { value: "2 Flagships", label: "Jannat Tower 1 & 2", detail: "Prime Location, NTR1 Karachi" },
  { value: "All Types", label: "Sale, Purchase & Rent", detail: "Plots, Flats, Houses, Villas & Shops" },
  { value: "100%", label: "Karachi Market Focus", detail: "NTR1, Scheme 33, DHA & M-9" },
  { value: "99.2%", label: "On-Schedule Delivery", detail: "SBCA & PEC-aligned supervision" },
];

const DIVISIONS = [
  {
    icon: Landmark,
    title: "Jannat Tower 1 & 2 (NTR1)",
    desc: "Our primary flagship residential & commercial towers at the prime location of NTR1, Karachi — offering modern apartments and high-footfall shops.",
    href: "/projects",
    cta: "Explore Flagship Towers",
  },
  {
    icon: KeyRound,
    title: "Sale, Purchase & Rent",
    desc: "Complete Karachi brokerage for plots, apartments, houses, villas, bungalows, commercial shops, and farmhouses with verified documentation.",
    href: "/properties",
    cta: "Browse Karachi Listings",
  },
  {
    icon: HardHat,
    title: "Turnkey Construction",
    desc: "Grey structure and turnkey construction for 120–500 Sq Yds houses, bungalows, commercial plazas, and towers with fixed BOQ pricing.",
    href: "/construction",
    cta: "Calculate Build Cost",
  },
  {
    icon: Compass,
    title: "Design & Investment Advisory",
    desc: "Architectural planning, rental yield guidance, and secure file verification for Karachi families and overseas investors.",
    href: "/contact",
    cta: "Speak With FRC",
  },
];

const PILLARS = [
  {
    title: "100% Title & NOC Transparency",
    desc: "Every Karachi property undergoes thorough SBCA, MDA, KDA, or DHA record verification before listing or booking.",
  },
  {
    title: "10-Year Structural Warranty",
    desc: "Concrete cube-crushing tests, termite barriers, and Grade-60 steel certifications back every FRC structure.",
  },
  {
    title: "Locked Bill of Quantities",
    desc: "Milestone-linked contracts protect clients from hidden material markups and surprise change orders.",
  },
  {
    title: "End-to-End Sale, Purchase & Rent",
    desc: "From booking a shop in Jannat Tower 1 & 2 to renting a bungalow or buying a farmhouse, one trusted desk handles it all.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "Booked a 3-bed apartment and a ground-floor shop in Jannat Tower 1 at NTR1. Faizan Real Estate & Construction guided us transparently on every milestone and document.",
    author: "Muhammad Kamran Siddiqui",
    role: "Jannat Tower 1 Investor, Karachi",
  },
  {
    quote:
      "We worked with FRC for both purchasing our Gold Block plot in NTR1 and renting out our family bungalow in Karachi. Fast, honest, and completely reliable.",
    author: "Tariq & Ayesha Khan",
    role: "Karachi Homeowners & Investors",
  },
  {
    quote:
      "Their construction quality on Jannat Tower 2 and our turnkey villa in NTR1 reflects real engineering discipline — clean materials and timely site progress.",
    author: "Salman Raza",
    role: "Commercial Shop Owner, NTR1 Karachi",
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
                <span>Karachi Exclusive &bull; Primary Projects: Jannat Tower 1 &amp; 2 (NTR1)</span>
              </div>

              <h1 className="font-[family-name:var(--font-cormorant)] text-4xl sm:text-6xl lg:text-7xl font-bold text-[#f7f4eb] leading-[1.06] tracking-tight">
                Karachi&apos;s Trusted{" "}
                <span className="gold-text">Real Estate</span> &amp;{" "}
                <span className="gold-text">Construction</span> Partner
              </h1>

              <p className="text-base sm:text-lg text-[#d8d2c3] leading-relaxed max-w-2xl">
                <strong className="text-[#f7f4eb]">Faizan Real Estate &amp; Construction (FRC)</strong>{" "}
                deals exclusively in Karachi across sale, purchase, and rent of plots, apartments, houses,
                villas, bungalows, shops, and farmhouses — led by our flagship developments{" "}
                <strong className="text-[#e8cf94]">Jannat Tower 1 &amp; Jannat Tower 2</strong> at NTR1.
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
                  <label htmlFor="hero-status" className="sr-only">Listing Type</label>
                  <select
                    id="hero-status"
                    name="status"
                    className="glass-input w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm"
                  >
                    <option value="All">Karachi — All Deals</option>
                    <option value="Booking Open">Booking Open (NTR1)</option>
                    <option value="Ready to Move">Ready to Move</option>
                    <option value="For Sale / Rent">For Sale / Rent</option>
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
                    <option value="Apartment">Apartments</option>
                    <option value="Commercial Shop">Commercial Shops</option>
                    <option value="Villa">Houses &amp; Villas</option>
                    <option value="Bungalow">Bungalows</option>
                    <option value="Plot">Plots</option>
                    <option value="Farmhouse">Farmhouses</option>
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
                    src="/images/property-commercial.png"
                    alt="Jannat Tower 1 & 2 Prime NTR1 Karachi"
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
                      <p className="text-[11px] font-extrabold tracking-wide">PRIMARY PROJECT</p>
                      <p className="text-[9px] font-semibold text-[#8b6c39]">NTR1 KARACHI</p>
                    </div>
                  </div>

                  <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[#e8cf94] font-bold">
                        Apartments &amp; Shops
                      </span>
                      <p className="font-[family-name:var(--font-cormorant)] text-2xl font-bold text-[#f7f4eb]">
                        Jannat Tower 1 &amp; 2
                      </p>
                    </div>
                    <span className="glass-nav px-3 py-1.5 rounded-xl text-xs font-bold text-[#e8cf94]">
                      Booking Open
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="glass-subtle rounded-2xl p-3">
                    <p className="text-lg font-bold text-[#e8cf94]">NTR1</p>
                    <p className="text-[11px] text-[#b9c3cf]">Prime Location</p>
                  </div>
                  <div className="glass-subtle rounded-2xl p-3">
                    <p className="text-lg font-bold text-[#e8cf94]">2 &amp; 3 Bed</p>
                    <p className="text-[11px] text-[#b9c3cf]">Apartments</p>
                  </div>
                  <div className="glass-subtle rounded-2xl p-3">
                    <p className="text-lg font-bold text-[#e8cf94]">Shops</p>
                    <p className="text-[11px] text-[#b9c3cf]">Ground &amp; Mezz</p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <div className="flex items-center gap-2 text-xs text-[#d8d2c3]">
                    <ShieldCheck className="w-4 h-4 text-[#c8a566]" />
                    <span>SBCA &amp; MDA Approved</span>
                  </div>
                  <Link
                    href="/properties/jannat-tower-1-apartments-ntr1"
                    className="text-xs font-bold text-[#e8cf94] hover:underline inline-flex items-center gap-1"
                  >
                    Inspect Jannat Tower <ArrowRight className="w-3.5 h-3.5" />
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
