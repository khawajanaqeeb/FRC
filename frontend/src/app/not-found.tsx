import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center">
      <div className="glass-panel rounded-3xl p-10 space-y-5">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#e8cf94]">404 &bull; Asset Not Found</p>
        <h1 className="font-[family-name:var(--font-cormorant)] text-4xl sm:text-5xl font-bold text-[#f7f4eb]">
          This Property or Page Could Not Be Located
        </h1>
        <p className="text-sm text-[#b9c3cf] max-w-md mx-auto">
          The listing may have been acquired or moved. Explore our active properties or speak with our advisory desk.
        </p>
        <div className="flex justify-center gap-3 pt-2">
          <Link href="/" className="btn-gold px-6 py-3 rounded-xl text-xs uppercase tracking-wider">
            Return Home
          </Link>
          <Link href="/properties" className="btn-glass px-6 py-3 rounded-xl text-xs uppercase tracking-wider">
            Browse Properties
          </Link>
        </div>
      </div>
    </div>
  );
}
