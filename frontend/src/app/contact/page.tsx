import type { Metadata } from "next";
import { Building2, Clock, Mail, MapPin, Phone } from "lucide-react";
import { InquiryForm } from "@/components/InquiryForm";
import { SectionHeading } from "@/components/SectionHeading";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Contact & Consultation",
  description:
    "Schedule a private site visit, request a construction BOQ quote, or consult with Faizan Real Estate & Construction.",
};

const OFFICES = [
  {
    city: "Islamabad HQ",
    address: "Suite 402, Meridian Plaza, Jinnah Avenue, Blue Area, Islamabad",
    phone: "+92 51 844 2900",
    hours: "Mon – Sat, 9:30 AM – 7:00 PM",
  },
  {
    city: "Rawalpindi / Bahria Office",
    address: "Plaza 18, Civic Center, Bahria Town Phase 4, Rawalpindi",
    phone: "+92 51 573 4180",
    hours: "Mon – Sat, 10:00 AM – 7:00 PM",
  },
  {
    city: "Lahore Regional Desk",
    address: "2nd Floor, Commercial Hub, Sector Z, DHA Phase 3, Lahore",
    phone: "+92 42 357 88910",
    hours: "Mon – Sat, 10:00 AM – 6:30 PM",
  },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      <SectionHeading
        eyebrow="Private Advisory"
        title="Speak With an FRC"
        highlight="Specialist"
        description="Whether buying a signature residence, vetting a commercial floor, or commissioning a turnkey construction project, submit your details below for a same-day response."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="font-[family-name:var(--font-cormorant)] text-3xl font-bold text-[#f7f4eb]">
              Book a Consultation or Site Visit
            </h2>
            <p className="text-xs sm:text-sm text-[#b9c3cf] mt-1">
              Submissions are logged directly into our client advisory system with a reference ID.
            </p>
          </div>
          <InquiryForm />
        </div>

        <div className="lg:col-span-5 space-y-5">
          {OFFICES.map((office) => (
            <div key={office.city} className="glass-card rounded-3xl p-6 space-y-3">
              <div className="flex items-center gap-2.5">
                <Building2 className="w-5 h-5 text-[#c8a566]" />
                <h3 className="font-[family-name:var(--font-cormorant)] text-2xl font-bold text-[#f7f4eb]">
                  {office.city}
                </h3>
              </div>
              <p className="flex items-start gap-2.5 text-sm text-[#d8d2c3]">
                <MapPin className="w-4 h-4 text-[#c8a566] shrink-0 mt-0.5" />
                <span>{office.address}</span>
              </p>
              <p className="flex items-center gap-2.5 text-sm text-[#d8d2c3]">
                <Phone className="w-4 h-4 text-[#c8a566] shrink-0" />
                <span>{office.phone}</span>
              </p>
              <p className="flex items-center gap-2.5 text-xs text-[#b9c3cf]">
                <Clock className="w-4 h-4 text-[#c8a566] shrink-0" />
                <span>{office.hours}</span>
              </p>
            </div>
          ))}

          <div className="glass-subtle rounded-3xl p-6 flex items-center gap-3">
            <Mail className="w-5 h-5 text-[#c8a566] shrink-0" />
            <div>
              <p className="text-xs uppercase tracking-wider text-[#e8cf94] font-bold">Direct Advisory Email</p>
              <a
                href="mailto:advisory@faizanrealestate.com"
                className="text-sm font-semibold text-[#f7f4eb] hover:text-[#e8cf94]"
              >
                advisory@faizanrealestate.com
              </a>
            </div>
          </div>
        </div>
      </div>

      <section className="space-y-8 pt-4">
        <SectionHeading
          eyebrow="Common Questions"
          title="Advisory &amp; Engineering"
          highlight="FAQs"
        />
        <FaqAccordion />
      </section>
    </div>
  );
}
