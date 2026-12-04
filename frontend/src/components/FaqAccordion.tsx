"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "What properties does FRC deal in across Karachi?",
    a: "We operate exclusively in Karachi and handle complete sale, purchase, and rent of plots, apartments, houses, villas, bungalows, commercial shops, and farmhouses — including our primary projects Jannat Tower 1 and Jannat Tower 2 at NTR1.",
  },
  {
    q: "What units are available in Jannat Tower 1 and Jannat Tower 2 at NTR1?",
    a: "Both Jannat Tower 1 and Jannat Tower 2 are located at a prime location in NTR1 (North Town Residency Phase 1), Karachi, offering modern 2 & 3-bedroom apartments alongside ground and mezzanine commercial shops on flexible installment plans.",
  },
  {
    q: "How does FRC verify property documents before a deal?",
    a: "Our team verifies allotment files, leases, SBCA/MDA/KDA/DHA records, and ownership clearances prior to every sale, purchase, or rental agreement so your investment stays 100% secure.",
  },
  {
    q: "Do you offer turnkey house and bungalow construction in Karachi?",
    a: "Yes. From 120 Sq Yds houses in NTR1 to 500 Sq Yds bungalows in DHA Karachi, we provide fixed-BOQ grey structure and turnkey construction with Grade-60 steel and daily site supervision.",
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
