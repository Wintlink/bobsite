"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { RatingStars } from "@/components/ui/RatingStars";
import type { DashboardReview } from "@/lib/dashboard-data";

const ease = [0.16, 1, 0.3, 1] as const;

export function ReviewList({ reviews }: { reviews: DashboardReview[] }) {
  return (
    <ul className="space-y-3.5">
      {reviews.map((r, i) => (
        <motion.li
          key={r.id}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{ duration: 0.55, ease, delay: i * 0.08 }}
          className="rounded-2xl border border-line/70 bg-cream/40 p-4"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="relative h-9 w-9 overflow-hidden rounded-full ring-2 ring-white">
                <Image src={r.avatar} alt={r.name} fill sizes="36px" className="object-cover" />
              </span>
              <div className="leading-tight">
                <p className="text-sm font-bold text-ink">{r.name}</p>
                <p className="text-[11px] font-medium text-muted">{r.role}</p>
              </div>
            </div>
            <div className="text-right">
              <RatingStars
                value={r.rating}
                size={13}
                showValue={false}
                className="justify-end text-star"
              />
              <p className="mt-0.5 text-[11px] text-muted">{r.date}</p>
            </div>
          </div>
          <p className="mt-3 font-serif text-sm leading-relaxed text-ink/75">
            {r.text}
          </p>
        </motion.li>
      ))}
    </ul>
  );
}
