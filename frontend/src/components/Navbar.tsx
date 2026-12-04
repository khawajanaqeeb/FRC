"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, PhoneCall, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/properties", label: "Properties" },
  { href: "/construction", label: "Construction" },
  { href: "/projects", label: "Portfolio" },
  { href: "/about", label: "About FRC" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 glass-nav">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          <BrandLogo size="md" />

          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    active
                      ? "bg-[#c8a566]/20 text-[#e8cf94] border border-[#c8a566]/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.15)]"
                      : "text-[#f7f4eb]/85 hover:text-[#e8cf94] hover:bg-white/5 border border-transparent"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+923311374965"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#d8d2c3] hover:text-[#e8cf94] transition-colors px-3 py-2"
            >
              <PhoneCall className="w-4 h-4 text-[#c8a566]" />
              <span>+92 331 1374965</span>
            </a>
            <Link
              href="/contact"
              className="btn-gold px-5 py-2.5 rounded-full text-xs uppercase tracking-wider"
            >
              Book Consultation
            </Link>
          </div>

          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden glass-subtle p-2.5 rounded-xl text-[#f7f4eb] hover:border-[#c8a566]/60"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[#c8a566]/20 bg-[#051324]/95 backdrop-blur-2xl px-4 py-5 space-y-2">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                  active
                    ? "bg-[#c8a566]/20 text-[#e8cf94] border border-[#c8a566]/40"
                    : "text-[#f7f4eb]/85 hover:bg-white/5"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="pt-3 flex flex-col gap-2">
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="btn-gold w-full text-center py-3 rounded-xl text-xs uppercase tracking-wider"
            >
              Book Free Consultation
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
