import Image from "next/image";
import Link from "next/link";
import { Bookmark, MapPin } from "lucide-react";
import type { Space } from "@/lib/data";
import { RatingStars } from "@/components/ui/RatingStars";
import { cn } from "@/lib/utils";

type Props = {
  space: Space;
  showMatch?: boolean;
  priority?: boolean;
  className?: string;
};

function PriceRow({ space }: { space: Space }) {
  const items: [number, string][] = [
    [space.price.hour, "heure"],
    [space.price.day, "journée"],
    [space.price.month, "mois"],
  ];
  return (
    <div className="flex items-center gap-2.5 text-[11px] text-white/85">
      {items.map(([v, unit], i) => (
        <span key={unit} className="flex items-center gap-2.5">
          <span>
            <span className="font-bold text-white tabular-nums">{v}€</span>{" "}
            <span className="opacity-70">{unit}</span>
          </span>
          {i < items.length - 1 && <span className="text-white/30">·</span>}
        </span>
      ))}
    </div>
  );
}

export function SpaceCard({ space, showMatch, priority, className }: Props) {
  return (
    <Link
      href={`/espaces/${space.slug}`}
      className={cn(
        "group relative block h-[390px] overflow-hidden rounded-3xl shadow-card ring-1 ring-ink/5",
        "transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5",
        className
      )}
    >
      <Image
        src={space.cover}
        alt={space.name}
        fill
        sizes="(max-width: 768px) 100vw, 380px"
        priority={priority}
        className="object-cover transition-transform duration-[1.1s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]"
      />
      {/* gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-ink/5" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      {/* top row */}
      <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4">
        <span className="rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-navy backdrop-blur">
          {space.category}
        </span>
        {showMatch ? (
          <span className="flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-navy shadow-soft">
            <span className="h-1.5 w-1.5 rounded-full bg-azure" />
            {space.match}% match
          </span>
        ) : (
          <span className="grid h-9 w-9 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition-colors hover:bg-white hover:text-navy">
            <Bookmark size={16} />
          </span>
        )}
      </div>

      {/* content */}
      <div className="absolute inset-x-0 bottom-0 p-5">
        <h3 className="font-display text-2xl font-semibold leading-tight text-white">
          {space.name}
        </h3>

        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {space.tags.map((t) => (
            <span
              key={t}
              className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-sm ring-1 ring-white/20"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-3 flex items-center gap-1.5 text-xs text-white/80">
          <MapPin size={13} className="text-azure-soft" />
          {space.city} · {space.district}
        </div>

        <div className="mt-1.5">
          <RatingStars value={space.rating} reviews={space.reviews} starClassName="text-star" className="text-white" />
        </div>

        <div className="mt-3 border-t border-white/15 pt-3">
          <PriceRow space={space} />
        </div>
      </div>
    </Link>
  );
}
