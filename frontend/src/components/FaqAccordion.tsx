"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "How does FRC verify property titles before listing?",
    a: "Our legal desk conducts physical record verification at CDA, RDA, DHA, or Bahria Town transfer offices, checks NDC/allotment clearances, and confirms zero litigation encumbrances prior to onboarding.",
  },
  {
    q: "Can overseas clients build a custom home with FRC remotely?",
    a: "Yes. Over 40% of our custom turnkey villas are built for overseas clients. Contracts specify exact material brands, and our resident engineers share weekly drone progress, lab cube reports, and live video walkthroughs.",
  },
  {
    q: "Are construction prices locked once the BOQ is signed?",
    a: "Yes. Once architectural drawings and soil reports are finalized, we issue a fixed-rate milestone Bill of Quantities (BOQ) protecting you against mid-project surprises.",
  },
  {
    q: "What warranty covers FRC-built homes and commercial plazas?",
    a: "Every turnkey structure carries a 10-year structural integrity warranty alongside a 12-month defect liability period covering MEP, waterproofing, and finishing hardware.",
  },
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.q} className="glass-card rounded-2xl overflow-hidden">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full px-6 py-4 text-left flex items-center justify-between gap-4"
            >
              <span className="text-sm sm:text-base font-bold text-[#f7f4eb]">{item.q}</span>
              <ChevronDown
                className={`w-4 h-4 text-[#c8a566] shrink-0 transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-6 pb-5 text-sm text-[#b9c3cf] leading-relaxed border-t border-white/10 pt-3">
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
