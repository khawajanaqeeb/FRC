import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Bath, BedDouble, CarFront, MapPin, Maximize2 } from "lucide-react";
import type { Property } from "@/types/frc";

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  const statusTone =
    property.status === "Ready to Move" || property.status === "Possession Ready"
      ? "bg-emerald-500/20 text-emerald-200 border-emerald-400/35"
      : property.status === "Under Construction"
        ? "bg-amber-500/20 text-[#f3dfb0] border-[#c8a566]/45"
        : "bg-sky-500/20 text-sky-200 border-sky-400/35";

  return (
    <article className="glass-card rounded-3xl overflow-hidden flex flex-col h-full group">
      <Link href={`/properties/${property.slug}`} className="relative h-60 w-full overflow-hidden block">
        <Image
          src={property.image_url}
          alt={property.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#051324] via-[#051324]/25 to-transparent" />

        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
          <span className="glass-nav px-3 py-1 rounded-full text-[11px] font-semibold text-[#f7f4eb] border border-white/15">
            {property.category}
          </span>
          <span className={`px-3 py-1 rounded-full text-[11px] font-semibold border backdrop-blur-md ${statusTone}`}>
            {property.status}
          </span>
        </div>

        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#e8cf94] font-semibold">
              {property.city}
            </p>
            <p className="text-xl font-bold text-[#f7f4eb] tracking-tight">
              {property.price_display}
            </p>
          </div>
          <span className="glass-subtle w-9 h-9 rounded-full flex items-center justify-center text-[#e8cf94] group-hover:bg-[#c8a566] group-hover:text-[#051324] transition-colors">
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>
      </Link>

      <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
        <div className="space-y-2.5">
          <Link href={`/properties/${property.slug}`}>
            <h3 className="font-[family-name:var(--font-cormorant)] text-2xl font-bold text-[#f7f4eb] group-hover:text-[#e8cf94] transition-colors leading-snug">
              {property.title}
            </h3>
          </Link>
          <p className="flex items-center gap-1.5 text-xs text-[#b9c3cf]">
            <MapPin className="w-3.5 h-3.5 text-[#c8a566] shrink-0" />
            <span className="truncate">{property.location}</span>
          </p>
          <p className="text-sm text-[#d8d2c3]/85 leading-relaxed line-clamp-2">
            {property.summary}
          </p>
        </div>

        <div className="pt-4 border-t border-white/10 grid grid-cols-3 gap-2 text-xs text-[#d8d2c3]">
          <div className="glass-subtle rounded-xl px-2.5 py-2 flex items-center gap-1.5">
            <Maximize2 className="w-3.5 h-3.5 text-[#c8a566] shrink-0" />
            <span className="truncate font-medium">
              {property.area_size} {property.area_unit}
            </span>
          </div>
          {property.bedrooms > 0 ? (
            <div className="glass-subtle rounded-xl px-2.5 py-2 flex items-center gap-1.5">
              <BedDouble className="w-3.5 h-3.5 text-[#c8a566] shrink-0" />
              <span className="font-medium">{property.bedrooms} Beds</span>
            </div>
          ) : (
            <div className="glass-subtle rounded-xl px-2.5 py-2 flex items-center gap-1.5">
              <CarFront className="w-3.5 h-3.5 text-[#c8a566] shrink-0" />
              <span className="font-medium">
                {property.parking > 0 ? `${property.parking} Bays` : "Corner"}
              </span>
            </div>
          )}
          <div className="glass-subtle rounded-xl px-2.5 py-2 flex items-center gap-1.5">
            <Bath className="w-3.5 h-3.5 text-[#c8a566] shrink-0" />
            <span className="font-medium">
              {property.bathrooms > 0 ? `${property.bathrooms} Baths` : "Verified"}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
