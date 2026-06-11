"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { CalendarDays, RotateCcw, Search } from "lucide-react";
import { Panel } from "@/components/dashboard/Panel";
import { cn } from "@/lib/utils";
import {
  MODE_LABELS,
  STATUS_LABELS,
  STATUS_STYLES,
  formatBookingDate,
  type ApiBooking,
} from "./bookings";

const ease = [0.16, 1, 0.3, 1] as const;

/** Panneau « Mes demandes de réservation » du dashboard Pro (données réelles). */
export function MyRequests() {
  const [bookings, setBookings] = useState<ApiBooking[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(() => {
    setError(null);
    setBookings(null);
    fetch("/api/bookings")
      .then((r) => r.json().then((d) => ({ httpOk: r.ok, d })))
      .then(({ httpOk, d }) => {
        if (httpOk && d?.ok) {
          setBookings(d.bookings as ApiBooking[]);
        } else {
          setBookings([]);
          setError(d?.error ?? "Impossible de charger vos demandes.");
        }
      })
      .catch(() => {
        setBookings([]);
        setError("Impossible de charger vos demandes. Vérifiez votre connexion.");
      });
  }, []);

  useEffect(load, [load]);

  return (
    <Panel
      title="Mes demandes de réservation"
      badge={bookings && bookings.length > 0 ? `(${bookings.length})` : undefined}
    >
      {bookings === null ? (
        <div className="space-y-2.5" aria-hidden>
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-[68px] animate-pulse rounded-2xl bg-parchment/70" />
          ))}
        </div>
      ) : error ? (
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <p className="max-w-xs text-sm font-semibold leading-relaxed text-clay">{error}</p>
          <button type="button" onClick={load} className="btn-ghost mt-5 px-5 py-2 text-xs">
            <RotateCcw size={13} />
            Réessayer
          </button>
        </div>
      ) : bookings.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-azure/10 text-azure">
            <CalendarDays size={22} />
          </span>
          <p className="mt-3 text-sm font-bold text-ink">Aucune demande pour l&apos;instant</p>
          <p className="mt-1 max-w-[300px] text-xs leading-relaxed text-muted">
            Trouvez l&apos;espace idéal pour votre activité et envoyez votre
            première demande de réservation.
          </p>
          <Link href="/espaces" className="btn-accent mt-5 px-5 py-2.5 text-xs">
            <Search size={14} />
            Trouver un espace
          </Link>
        </div>
      ) : (
        <ul className="space-y-2.5">
          {bookings.map((b, i) => {
            const when = formatBookingDate(b.date);
            return (
              <motion.li
                key={b.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease, delay: i * 0.05 }}
                className="flex items-center gap-3.5 rounded-2xl border border-line/70 bg-cream/40 p-3 transition-colors hover:border-azure/30 hover:bg-cream/70"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-navy text-cream">
                  <span className="font-display text-lg font-semibold leading-none">
                    {when.day}
                  </span>
                  <span className="text-[9px] font-bold uppercase tracking-wide text-cream/70">
                    {when.month}
                  </span>
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-ink">
                    {b.spaceName}
                    <span className="ml-1.5 text-[11px] font-medium text-muted">
                      {MODE_LABELS[b.mode]}
                    </span>
                  </p>
                  <p className="mt-0.5 truncate text-xs text-muted">
                    {when.full}
                    {b.slot ? ` · ${b.slot}` : ""}
                  </p>
                </div>
                <span
                  className={cn(
                    "shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold",
                    STATUS_STYLES[b.status]
                  )}
                >
                  {STATUS_LABELS[b.status]}
                </span>
              </motion.li>
            );
          })}
        </ul>
      )}
    </Panel>
  );
}
