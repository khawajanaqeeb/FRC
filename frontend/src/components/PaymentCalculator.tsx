"use client";

import { useState } from "react";
import { Calculator } from "lucide-react";

interface PaymentCalculatorProps {
  pricePkr: number;
}

function formatPkr(amount: number): string {
  if (amount >= 10_000_000) return `PKR ${(amount / 10_000_000).toFixed(2)} Cr`;
  if (amount >= 100_000) return `PKR ${(amount / 100_000).toFixed(2)} Lac`;
  return `PKR ${Math.round(amount).toLocaleString("en-PK")}`;
}

export function PaymentCalculator({ pricePkr }: PaymentCalculatorProps) {
  const [downPct, setDownPct] = useState(25);
  const [months, setMonths] = useState(36);

  const downAmount = pricePkr * (downPct / 100);
  const balance = pricePkr - downAmount;
  const monthly = balance / months;

  return (
    <div className="glass-card rounded-3xl p-6 space-y-5">
      <div className="flex items-center gap-2.5">
        <Calculator className="w-5 h-5 text-[#c8a566]" />
        <h3 className="font-[family-name:var(--font-cormorant)] text-2xl font-bold text-[#f7f4eb]">
          Installment &amp; Equity Planner
        </h3>
      </div>

      <div className="space-y-4">
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="text-[#b9c3cf]">Down Payment ({downPct}%)</span>
            <span className="font-bold text-[#e8cf94]">{formatPkr(downAmount)}</span>
          </div>
          <input
            type="range"
            min={10}
            max={60}
            step={5}
            value={downPct}
            onChange={(e) => setDownPct(Number(e.target.value))}
            aria-label="Down payment percentage"
            className="w-full accent-[#c8a566]"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="text-[#b9c3cf]">Installment Horizon</span>
            <span className="font-bold text-[#e8cf94]">{months} Months</span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {[12, 24, 36, 48].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMonths(m)}
                className={`py-2 rounded-xl text-xs font-semibold transition-colors ${
                  months === m
                    ? "bg-[#c8a566] text-[#051324]"
                    : "glass-subtle text-[#d8d2c3] hover:text-[#e8cf94]"
                }`}
              >
                {m}m
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="glass-subtle rounded-2xl p-4 flex items-center justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-wider text-[#b9c3cf]">Est. Monthly Outlay</p>
          <p className="font-[family-name:var(--font-cormorant)] text-2xl font-bold gold-text">
            {formatPkr(monthly)} / mo
          </p>
        </div>
        <div className="text-right">
          <p className="text-[11px] uppercase tracking-wider text-[#b9c3cf]">Balance</p>
          <p className="text-sm font-bold text-[#f7f4eb]">{formatPkr(balance)}</p>
        </div>
      </div>
    </div>
  );
}
