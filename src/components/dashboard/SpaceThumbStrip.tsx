"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import type { Space } from "@/lib/data";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

type Props = {
  spaces: Space[];
  /** show the match badge (Pro) vs a status pill (Host) */
  showMatch?: boolean;
  /** label shown on host thumbnails, e.g. "Actif" */
  statusLabel?: string;
};

export function SpaceThumbStrip({ spaces, showMatch, statusLabel = "Actif" }: Props) {
  return (
    <div className="-mx-5 flex gap-4 overflow-x-auto px-5 pb-2 no-scrollbar sm:mx-0 sm:px-0">
      {spaces.map((s, i) => (
        <motion.div
          key={s.slug}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{ duration: 0.55, ease, delay: i * 0.07 }}
          className="shrink-0"
        >
          <Link
            href={`/espaces/${s.slug}`}
            className="group relative block h-40 w-60 overflow-hidden rounded-3xl shadow-soft ring-1 ring-line/70 transition-transform duration-500 hover:-translate-y-1"
          >
            <Image
              src={s.cover}
              alt={s.name}
              fill
              sizes="240px"
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />

            <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
              <span className="rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-navy backdrop-blur">
                {s.category}
              </span>
              {showMatch ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-navy shadow-soft">
                  <span className="h-1.5 w-1.5 rounded-full bg-azure" />
                  {s.match}%
                </span>
              ) : (
                <span
                  className={cn(
                    "inline-flex items-center gap-1 rounded-full bg-emerald-500/90 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur"
                  )}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  {statusLabel}
                </span>
              )}
            </div>

            <div className="absolute inset-x-0 bottom-0 p-3.5">
              <p className="font-display text-base font-semibold leading-tight text-white">
                {s.name}
              </p>
              <p className="mt-1 flex items-center gap-1 text-[11px] text-white/80">
                <MapPin size={11} className="text-azure-soft" />
                {s.city} · {s.district}
              </p>
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
