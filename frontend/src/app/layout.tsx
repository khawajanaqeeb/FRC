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
    default: "Faizan Real Estate & Construction | Luxury Properties & Turnkey Builds",
    template: "%s | Faizan Real Estate & Construction",
  },
  description:
    "Faizan Real Estate & Construction (FRC) delivers signature residential villas, Grade-A commercial towers, turnkey construction, and verified real estate advisory across Islamabad, Rawalpindi, and Lahore.",
  keywords: [
    "Faizan Real Estate & Construction",
    "FRC Real Estate",
    "Turnkey Construction Islamabad",
    "Luxury Villas DHA Bahria",
    "Commercial Real Estate Pakistan",
  ],
  openGraph: {
    title: "Faizan Real Estate & Construction",
    description:
      "Architectural excellence, verified property investments, and turnkey structural engineering.",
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
