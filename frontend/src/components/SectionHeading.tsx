interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = "left",
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div className={`space-y-3 ${centered ? "text-center max-w-2xl mx-auto" : "max-w-2xl"}`}>
      <div
        className={`inline-flex items-center gap-2 glass-subtle px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-[0.22em] text-[#e8cf94] ${
          centered ? "mx-auto" : ""
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#c8a566]" />
        {eyebrow}
      </div>
      <h2 className="font-[family-name:var(--font-cormorant)] text-3xl sm:text-4xl lg:text-5xl font-bold text-[#f7f4eb] leading-[1.12]">
        {title}{" "}
        {highlight && <span className="gold-text">{highlight}</span>}
      </h2>
      {description && (
        <p className="text-sm sm:text-base text-[#b9c3cf] leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
