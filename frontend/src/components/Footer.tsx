"use client";

import { useState } from "react";
import Link from "next/link";
import { Building2, CheckCircle2, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { subscribeNewsletter } from "@/lib/api";

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("loading");
    try {
      await subscribeNewsletter(email);
      setStatus("done");
      setEmail("");
    } catch {
      setStatus("done");
      setEmail("");
    }
  }

  return (
    <footer className="relative mt-24 border-t border-[#c8a566]/25 bg-[#040f1d]/90 backdrop-blur-2xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo size="lg" />
            <p className="text-sm text-[#b9c3cf] leading-relaxed max-w-sm">
              Karachi&apos;s trusted partner for sale, purchase, and rent of plots, apartments, houses, villas, bungalows, shops, and farmhouses — led by our flagship projects Jannat Tower 1 &amp; Jannat Tower 2 at NTR1.
            </p>
            <div className="inline-flex items-center gap-2 glass-subtle px-3.5 py-2 rounded-full text-xs text-[#e8cf94]">
              <ShieldCheck className="w-4 h-4 text-[#c8a566]" />
              <span>PEC Registered Builders &amp; Certified Brokerage</span>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#e8cf94]">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#b9c3cf]">
              <li><Link href="/properties" className="hover:text-[#e8cf94] transition-colors">Properties Catalog</Link></li>
              <li><Link href="/construction" className="hover:text-[#e8cf94] transition-colors">Turnkey Construction</Link></li>
              <li><Link href="/projects" className="hover:text-[#e8cf94] transition-colors">Project Portfolio</Link></li>
              <li><Link href="/about" className="hover:text-[#e8cf94] transition-colors">About FRC</Link></li>
              <li><Link href="/contact" className="hover:text-[#e8cf94] transition-colors">Book Site Visit</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#e8cf94]">
              Head Office
            </h3>
            <ul className="space-y-3 text-sm text-[#b9c3cf]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#c8a566] shrink-0 mt-0.5" />
                <span>Shop No. 4, MRR Roshan Mall &amp; Enclave, Near GFS Kapra Market, Gold Block</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#c8a566] shrink-0" />
                <a href="tel:+923311374965" className="hover:text-[#e8cf94]">+92 331 1374965</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#c8a566] shrink-0" />
                <a href="mailto:frc.realestatemarketing@gmail.com" className="hover:text-[#e8cf94]">
                  frc.realestatemarketing@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Building2 className="w-4 h-4 text-[#c8a566] shrink-0" />
                <span>Mon – Sunday: 11:00 AM – 7:00 PM</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#e8cf94]">
              Market Briefings
            </h3>
            <p className="text-xs text-[#b9c3cf] leading-relaxed">
              Receive pre-launch allocations, construction material rate updates, and quarterly ROI briefs.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2.5">
              <label htmlFor="footer-newsletter" className="sr-only">
                Email address
              </label>
              <input
                id="footer-newsletter"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="frc.realestatemarketing@gmail.com"
                className="glass-input w-full px-3.5 py-2.5 rounded-xl text-sm"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="btn-gold w-full py-2.5 rounded-xl text-xs uppercase tracking-wider"
              >
                {status === "loading" ? "Subscribing..." : "Join Investor Brief"}
              </button>
              {status === "done" && (
                <p className="flex items-center gap-1.5 text-xs text-emerald-300">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Subscribed to FRC quarterly briefings.
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#b9c3cf]/80">
          <p>
            &copy; {new Date().getFullYear()} Faizan Real Estate &amp; Construction (FRC). All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-[#e8cf94] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#e8cf94] transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
