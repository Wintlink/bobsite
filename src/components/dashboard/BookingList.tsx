"use client";

import { motion } from "framer-motion";
import type { Booking } from "@/lib/dashboard-data";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

export function BookingList({ bookings }: { bookings: Booking[] }) {
  return (
    <ul className="space-y-2.5">
      {bookings.map((b, i) => (
        <motion.li
          key={b.id}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{ duration: 0.5, ease, delay: i * 0.07 }}
          className="flex items-center gap-3.5 rounded-2xl border border-line/70 bg-cream/40 p-3 transition-colors hover:border-azure/30 hover:bg-cream/70"
        >
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-navy text-cream">
            <span className="font-display text-lg font-semibold leading-none">
              {b.day}
            </span>
            <span className="text-[9px] font-bold uppercase tracking-wide text-cream/70">
              {b.month}
            </span>
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold text-ink">
              {b.name}
              <span className="ml-1.5 text-[11px] font-medium text-muted">
                {b.role}
              </span>
            </p>
            <p className="mt-0.5 truncate text-xs text-muted">{b.detail}</p>
          </div>
          <span
            className={cn(
              "shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold",
              b.status === "confirmed"
                ? "bg-emerald-500/12 text-emerald-600"
                : "bg-star/15 text-star"
            )}
          >
            {b.status === "confirmed" ? "Confirmé" : "En attente"}
          </span>
        </motion.li>
      ))}
    </ul>
  );
}
