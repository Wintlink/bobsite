import Image from "next/image";
import { ArrowRight, Star } from "lucide-react";
import type { Review } from "@/lib/data";
import { RatingStars } from "@/components/ui/RatingStars";
import { StaggerGroup, StaggerItem } from "@/components/ui/Reveal";

type Props = {
  rating: number;
  total: number;
  reviews: Review[];
};

export function Reviews({ rating, total, reviews }: Props) {
  return (
    <div>
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="flex items-center gap-2.5 font-display text-2xl font-semibold text-ink sm:text-3xl">
          <Star size={22} className="text-star" fill="currentColor" strokeWidth={0} />
          <span className="tabular-nums">{rating.toFixed(1)}</span>
          <span className="text-muted/50">·</span>
          <span className="text-ink/80">{total} avis</span>
        </h3>
        <a
          href="#avis"
          className="group inline-flex items-center gap-1.5 text-sm font-semibold text-azure transition-colors hover:text-steel-dark"
        >
          Voir tous les avis ({total})
          <ArrowRight
            size={15}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </a>
      </div>

      {/* Cards */}
      <StaggerGroup className="mt-6 grid gap-4 sm:grid-cols-2">
        {reviews.map((r) => (
          <StaggerItem
            key={r.name}
            className="card-surface flex flex-col p-5 transition-shadow duration-300 hover:shadow-card"
          >
            <div className="flex items-center gap-3">
              <div className="relative h-11 w-11 overflow-hidden rounded-full ring-1 ring-line">
                <Image src={r.avatar} alt={r.name} fill sizes="44px" className="object-cover" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate font-semibold text-ink">{r.name}</div>
                <div className="truncate text-[12px] text-muted">{r.role}</div>
              </div>
              <div className="shrink-0 text-right text-[11px] font-medium text-muted">{r.date}</div>
            </div>

            <div className="mt-3">
              <RatingStars value={r.rating} size={13} showValue={false} />
            </div>

            <p className="mt-3 text-[14px] leading-relaxed text-ink/70">{r.text}</p>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </div>
  );
}
