import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-14 space-y-6">
      <div className="glass-panel rounded-3xl p-8 sm:p-10 space-y-5">
        <h1 className="font-[family-name:var(--font-cormorant)] text-4xl font-bold text-[#f7f4eb]">
          Terms of Service
        </h1>
        <p className="text-sm text-[#b9c3cf] leading-relaxed">
          Property valuations, payment schedules, and construction cost estimates displayed on this website
          are provided for planning and informational guidance. Final pricing, delivery timelines, and
          Bill of Quantities (BOQ) specifications are governed exclusively by executed written agreements,
          verified allotment documents, and approved engineering drawings.
        </p>
        <p className="text-sm text-[#b9c3cf] leading-relaxed">
          All architectural visuals, project renders, and the Faizan Real Estate &amp; Construction (FRC)
          brand emblem remain the intellectual property of Faizan Real Estate &amp; Construction.
        </p>
      </div>
    </div>
  );
}
