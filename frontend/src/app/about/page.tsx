import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Award, Building2, Compass, ShieldCheck, Users } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "About FRC",
  description:
    "Learn about Faizan Real Estate & Construction — our leadership, engineering heritage, PEC credentials, and commitment to transparent property development.",
};

const MILESTONES = [
  { year: "2014", title: "Foundation in Karachi", desc: "Established as a trusted Karachi real estate brokerage and residential contracting practice for plots, houses, and shops." },
  { year: "2018", title: "Turnkey Villas & Bungalows", desc: "Expanded into custom turnkey construction for 120–500 Sq Yds houses, villas, and luxury bungalows across Karachi." },
  { year: "2023", title: "NTR1 Gold Block Presence", desc: "Opened our dedicated Head Office at MRR Roshan Mall & Enclave (Gold Block) serving North Town Residency and Scheme 33." },
  { year: "2026", title: "Jannat Tower 1 & 2 Launch", desc: "Leading residential-cum-commercial development at prime NTR1 with modern apartments and commercial shops." },
];

const LEADERSHIP = [
  {
    name: "Faizan Ahmed",
    role: "Founder & Chief Executive Officer",
    bio: "Leading Karachi real estate sales, rentals, land structuring, and flagship developments including Jannat Tower 1 & 2 at NTR1.",
  },
  {
    name: "Engr. Tariq Javed, PE",
    role: "Director of Structural Engineering",
    bio: "MS Structural Engineering; oversees seismic design, concrete QA testing, and multi-basement shoring operations.",
  },
  {
    name: "Ar. Sanaullah Malik",
    role: "Principal Architect & BIM Lead",
    bio: "Specializes in contemporary warm minimalism, passive daylighting, and luxury hospitality-grade interiors.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-20">
      {/* Brand Heritage & Official Logo Showcase */}
      <section className="glass-panel rounded-[2rem] p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-6">
          <SectionHeading
            eyebrow="Our Heritage"
            title="Engineering Trust Since"
            highlight="2014"
            description="Faizan Real Estate & Construction (FRC) was founded to solve a single industry gap: unifying verified property advisory with accountable, engineer-led construction under one roof."
          />
          <p className="text-sm sm:text-base text-[#d8d2c3] leading-relaxed">
            Too often, buyers navigate unverified property listings separately from unpredictable contractors.
            At FRC, our clients work with a single multidisciplinary partner — from soil analysis and clear-title
            land acquisition to architectural design, grey structure execution, luxury interior fit-out, and
            asset management.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/projects" className="btn-gold px-6 py-3.5 rounded-2xl text-xs uppercase tracking-wider">
              Explore Our Work
            </Link>
            <Link href="/contact" className="btn-glass px-6 py-3.5 rounded-2xl text-xs uppercase tracking-wider">
              Meet Our Team
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="glass-card rounded-3xl p-8 w-full max-w-sm text-center space-y-5">
            <div className="relative h-52 w-52 mx-auto rounded-3xl overflow-hidden bg-[#f6f2e4] p-3 ring-2 ring-[#c8a566]/60 shadow-[0_18px_40px_-10px_rgba(200,165,102,0.5)]">
              <Image
                src="/images/frc-logo.jpeg"
                alt="Faizan Real Estate & Construction Official Crest"
                fill
                className="object-contain p-2"
              />
            </div>
            <div>
              <p className="font-[family-name:var(--font-cormorant)] text-2xl font-bold text-[#f7f4eb]">
                Faizan Real Estate &amp; Construction
              </p>
              <p className="text-xs uppercase tracking-[0.22em] text-[#e8cf94] mt-1">
                Strength &bull; Integrity &bull; Craftsmanship
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            icon: ShieldCheck,
            title: "Legal & Financial Clarity",
            desc: "Every Karachi transaction is supported by verified SBCA, MDA, KDA, or DHA documentation and transparent payment milestones.",
          },
          {
            icon: Compass,
            title: "Architectural Permanence",
            desc: "We design timeless proportions in natural stone, timber, and architectural glass that appreciate in value over decades.",
          },
          {
            icon: Award,
            title: "Zero-Shortcut Engineering",
            desc: "Independent laboratory concrete & steel testing, laser-leveled masonry, and documented MEP pressure checks on every site.",
          },
        ].map((val) => {
          const Icon = val.icon;
          return (
            <div key={val.title} className="glass-card rounded-3xl p-7 space-y-4">
              <div className="h-12 w-12 rounded-2xl bg-[#c8a566]/20 border border-[#c8a566]/45 flex items-center justify-center text-[#e8cf94]">
                <Icon className="w-6 h-6" />
              </div>
              <h2 className="font-[family-name:var(--font-cormorant)] text-2xl font-bold text-[#f7f4eb]">
                {val.title}
              </h2>
              <p className="text-sm text-[#b9c3cf] leading-relaxed">{val.desc}</p>
            </div>
          );
        })}
      </section>

      {/* Timeline */}
      <section className="space-y-10">
        <SectionHeading
          eyebrow="Growth Trajectory"
          title="A Decade of"
          highlight="Milestones"
          align="center"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {MILESTONES.map((m) => (
            <div key={m.year} className="glass-card rounded-3xl p-6 space-y-3">
              <span className="font-[family-name:var(--font-cormorant)] text-4xl font-bold gold-text">
                {m.year}
              </span>
              <h3 className="text-lg font-bold text-[#f7f4eb]">{m.title}</h3>
              <p className="text-sm text-[#b9c3cf] leading-relaxed">{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Leadership */}
      <section className="space-y-10">
        <SectionHeading
          eyebrow="Executive Team"
          title="Multidisciplinary"
          highlight="Leadership"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {LEADERSHIP.map((leader) => (
            <div key={leader.name} className="glass-card rounded-3xl p-7 space-y-4">
              <div className="h-12 w-12 rounded-2xl bg-[#0c2b4a] border border-[#c8a566]/45 flex items-center justify-center text-[#e8cf94]">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-cormorant)] text-2xl font-bold text-[#f7f4eb]">
                  {leader.name}
                </h3>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#e8cf94] mt-0.5">
                  {leader.role}
                </p>
              </div>
              <p className="text-sm text-[#b9c3cf] leading-relaxed">{leader.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Accreditations Strip */}
      <section className="glass-panel rounded-3xl p-6 sm:p-8 flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <Building2 className="w-6 h-6 text-[#c8a566]" />
          <div>
            <p className="text-sm font-bold text-[#f7f4eb]">PEC Registered Constructor &amp; Licensed Real Estate Advisors</p>
            <p className="text-xs text-[#b9c3cf]">Exclusively serving Karachi — Sale, Purchase, Rent &amp; Turnkey Construction</p>
          </div>
        </div>
        <Link href="/contact" className="btn-gold px-6 py-3 rounded-2xl text-xs uppercase tracking-wider">
          Schedule Executive Briefing
        </Link>
      </section>
    </div>
  );
}
