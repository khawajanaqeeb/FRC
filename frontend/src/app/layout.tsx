import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Faizan Real Estate & Construction | Karachi Properties, Jannat Tower 1 & 2",
    template: "%s | Faizan Real Estate & Construction",
  },
  description:
    "Faizan Real Estate & Construction (FRC) — Karachi's trusted real estate & construction partner for sale, purchase, and rent of plots, apartments, houses, villas, bungalows, shops, and farmhouses, featuring Jannat Tower 1 & Jannat Tower 2 at NTR1.",
  keywords: [
    "Faizan Real Estate & Construction",
    "FRC Karachi",
    "Jannat Tower 1 NTR1",
    "Jannat Tower 2 NTR1",
    "North Town Residency Phase 1 Apartments Shops",
    "Karachi Real Estate Sale Purchase Rent",
  ],
  openGraph: {
    title: "Faizan Real Estate & Construction — Karachi",
    description:
      "Primary projects: Jannat Tower 1 & Jannat Tower 2 (Apartments & Shops) at prime NTR1, Karachi, plus full sale, purchase & rent services.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${cormorant.variable}`}>
      <body className="min-h-screen flex flex-col antialiased selection:bg-[#c8a566] selection:text-[#051324]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 btn-gold px-4 py-2 rounded-lg text-sm"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1 pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
