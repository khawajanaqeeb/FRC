import Image from "next/image";
import Link from "next/link";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  showSubtitle?: boolean;
}

export function BrandLogo({ size = "md", showSubtitle = true }: BrandLogoProps) {
  const dimensions =
    size === "sm"
      ? "h-11 w-11"
      : size === "lg"
        ? "h-16 w-16"
        : "h-12 w-12";

  return (
    <Link href="/" className="group inline-flex items-center gap-3 focus:outline-none">
      <div
        className={`relative ${dimensions} shrink-0 overflow-hidden rounded-xl bg-[#f6f2e4] p-0.5 ring-1 ring-[#c8a566]/60 shadow-[0_8px_22px_-8px_rgba(200,165,102,0.55)] transition-transform duration-300 group-hover:scale-105`}
      >
        <Image
          src="/images/frc-logo.jpeg"
          alt="Faizan Real Estate & Construction Official Logo"
          fill
          sizes="64px"
          className="object-contain p-0.5"
          priority
        />
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-[family-name:var(--font-cormorant)] text-lg sm:text-xl font-bold tracking-wide text-[#f7f4eb] group-hover:text-[#e8cf94] transition-colors">
          FAIZAN
        </span>
        {showSubtitle && (
          <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c8a566] mt-0.5">
            Real Estate &amp; Construction
          </span>
        )}
      </div>
    </Link>
  );
}
