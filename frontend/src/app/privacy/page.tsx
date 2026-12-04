import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-14 space-y-6">
      <div className="glass-panel rounded-3xl p-8 sm:p-10 space-y-5">
        <h1 className="font-[family-name:var(--font-cormorant)] text-4xl font-bold text-[#f7f4eb]">
          Privacy Policy
        </h1>
        <p className="text-sm text-[#b9c3cf] leading-relaxed">
          Faizan Real Estate &amp; Construction (FRC) respects your privacy. Personal details submitted via our
          consultation, site-visit, and investor briefing forms—including name, phone number, email address,
          and project preferences—are used strictly to prepare requested property dossiers, BOQ estimates,
          and advisory appointments.
        </p>
        <p className="text-sm text-[#b9c3cf] leading-relaxed">
          We never sell or lease client contact records to third-party brokers or marketing lists. To request
          removal or modification of an inquiry record, write to{" "}
          <span className="text-[#e8cf94]">frc.realestatemarketing@gmail.com</span>.
        </p>
      </div>
    </div>
  );
}
