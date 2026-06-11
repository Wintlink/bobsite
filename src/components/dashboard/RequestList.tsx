"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Inbox, X } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  MODE_LABELS,
  formatBookingDate,
  initialsOf,
  type ApiBooking,
} from "./bookings";

const ease = [0.16, 1, 0.3, 1] as const;

export type Decision = "accepted" | "refused";

type RowProps = {
  booking: ApiBooking;
  index: number;
  /** PATCH /api/bookings/:id côté parent — renvoie false si l'API échoue. */
  onDecide: (id: string, decision: Decision) => Promise<boolean>;
};

function Row({ booking, index, onDecide }: RowProps) {
  const [state, setState] = useState<"idle" | Decision>("idle");
  const when = formatBookingDate(booking.date);

  async function decide(decision: Decision) {
    if (state !== "idle") return;
    setState(decision); // optimiste : annulé si l'API échoue
    const ok = await onDecide(booking.id, decision);
    if (!ok) setState("idle");
  }

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: 32, transition: { duration: 0.3, ease } }}
      transition={{ duration: 0.45, ease, delay: index * 0.05 }}
      className="flex items-center gap-3 rounded-2xl border border-line/70 bg-cream/40 p-3 transition-colors hover:border-azure/30 hover:bg-cream/70"
    >
      <span
        aria-hidden
        className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-navy text-[13px] font-bold text-cream ring-2 ring-white"
      >
        {initialsOf(booking.userName)}
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <p className="truncate text-sm font-bold text-ink">{booking.userName}</p>
          <span className="shrink-0 rounded-full bg-azure/10 px-2 py-0.5 text-[10px] font-bold text-azure">
            {MODE_LABELS[booking.mode]}
          </span>
        </div>
        <p className="mt-0.5 truncate text-xs text-muted">
          {booking.spaceName} · {when.full}
          {booking.slot ? ` · ${booking.slot}` : ""}
        </p>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {state === "idle" ? (
          <motion.div
            key="actions"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex shrink-0 items-center gap-1.5"
          >
            <button
              type="button"
              onClick={() => decide("accepted")}
              className="inline-flex items-center gap-1 rounded-full bg-azure px-3 py-1.5 text-xs font-bold text-white shadow-soft transition-all hover:-translate-y-0.5 hover:bg-azure/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure/50"
            >
              <Check size={13} /> <span className="hidden sm:inline">Accepter</span>
            </button>
            <button
              type="button"
              onClick={() => decide("refused")}
              className="grid h-8 w-8 place-items-center rounded-full border border-line text-muted transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300"
              aria-label={`Refuser la demande de ${booking.userName}`}
            >
              <X size={14} />
            </button>
          </motion.div>
        ) : (
          <motion.span
            key="result"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            className={cn(
              "shrink-0 rounded-full px-3 py-1.5 text-xs font-bold",
              state === "accepted"
                ? "bg-emerald-500/12 text-emerald-600"
                : "bg-red-500/12 text-red-500"
            )}
          >
            {state === "accepted" ? "Acceptée" : "Refusée"}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.li>
  );
}

type Props = {
  /** Demandes en attente (réelles, depuis GET /api/bookings). */
  requests: ApiBooking[];
  /** Squelette pendant le chargement initial. */
  loading?: boolean;
  onDecide: (id: string, decision: Decision) => Promise<boolean>;
};

export function RequestList({ requests, loading = false, onDecide }: Props) {
  if (loading) {
    return (
      <div className="space-y-2.5" aria-hidden>
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-[68px] animate-pulse rounded-2xl bg-parchment/70" />
        ))}
      </div>
    );
  }

  if (requests.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-10 text-center">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-azure/10 text-azure">
          <Inbox size={22} />
        </span>
        <p className="mt-3 text-sm font-bold text-ink">Aucune demande pour l&apos;instant</p>
        <p className="mt-1 max-w-[280px] text-xs leading-relaxed text-muted">
          Les demandes de réservation envoyées par les professionnels
          apparaîtront ici.
        </p>
      </div>
    );
  }

  return (
    <ul className="space-y-2.5">
      <AnimatePresence initial={false}>
        {requests.map((booking, i) => (
          <Row key={booking.id} booking={booking} index={i} onDecide={onDecide} />
        ))}
      </AnimatePresence>
    </ul>
  );
}
