"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarCheck,
  CalendarDays,
  CalendarX2,
  Check,
  Clock3,
  Mail,
  Trash2,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Booking, BookingStatus, Notify } from "./adminTypes";
import {
  apiJson,
  BookingStatusBadge,
  EASE,
  EmptyState,
  ErrorState,
  formatDate,
  MODE_LABEL,
  Panel,
  SkeletonRows,
  sortByCreatedDesc,
} from "./AdminUi";

type Filter = "all" | BookingStatus;

const FILTERS: { key: Filter; label: string }[] = [
  { key: "all", label: "Toutes" },
  { key: "pending", label: "En attente" },
  { key: "accepted", label: "Acceptées" },
  { key: "refused", label: "Refusées" },
];

export function BookingsTab({
  notify,
  onPendingCount,
}: {
  notify: Notify;
  onPendingCount: (n: number) => void;
}) {
  const [items, setItems] = useState<Booking[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<Filter>("all");

  const load = useCallback(async () => {
    setError(null);
    setItems(null);
    try {
      const json = await apiJson<{ ok: boolean; bookings: Booking[] }>("/api/bookings");
      setItems(sortByCreatedDesc(json.bookings ?? []));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Impossible de charger les réservations.");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  /* synchronise le badge de l'onglet */
  useEffect(() => {
    if (items) onPendingCount(items.filter((b) => b.status === "pending").length);
  }, [items, onPendingCount]);

  const counts = useMemo(() => {
    const base = { all: items?.length ?? 0, pending: 0, accepted: 0, refused: 0 };
    for (const b of items ?? []) base[b.status] += 1;
    return base;
  }, [items]);

  const visible = useMemo(
    () => (items ?? []).filter((b) => filter === "all" || b.status === filter),
    [items, filter]
  );

  async function setStatus(booking: Booking, status: BookingStatus) {
    const prev = items;
    /* optimiste */
    setItems((list) => (list ? list.map((b) => (b.id === booking.id ? { ...b, status } : b)) : list));
    try {
      await apiJson(`/api/bookings/${booking.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      notify(
        "ok",
        status === "accepted"
          ? `Réservation de ${booking.userName} acceptée.`
          : `Réservation de ${booking.userName} refusée.`
      );
    } catch (err) {
      setItems(prev ?? null);
      notify("err", err instanceof Error ? err.message : "Échec de la mise à jour.");
    }
  }

  async function remove(booking: Booking) {
    if (!window.confirm(`Supprimer la réservation de ${booking.userName} ?`)) return;
    try {
      await apiJson(`/api/bookings/${booking.id}`, { method: "DELETE" });
      setItems((list) => (list ? list.filter((b) => b.id !== booking.id) : list));
      notify("ok", "Réservation supprimée.");
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Échec de la suppression.");
    }
  }

  return (
    <Panel
      title="Réservations"
      icon={CalendarDays}
      description={
        items
          ? `${counts.all} demande${counts.all > 1 ? "s" : ""} · ${counts.pending} en attente`
          : "Toutes les demandes de réservation des professionnels."
      }
    >
      {/* filtres */}
      <div
        className="flex gap-2 overflow-x-auto border-b border-line px-5 py-3 no-scrollbar sm:px-6"
        role="group"
        aria-label="Filtrer par statut"
      >
        {FILTERS.map((f) => {
          const active = filter === f.key;
          return (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              aria-pressed={active}
              className={cn(
                "shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure/50",
                active
                  ? "border-navy bg-navy text-cream"
                  : "border-line bg-white text-muted hover:border-navy/40 hover:text-navy"
              )}
            >
              {f.label}
              <span className={cn("ml-1.5", active ? "text-cream/70" : "text-muted/60")}>
                {counts[f.key]}
              </span>
            </button>
          );
        })}
      </div>

      {error ? (
        <ErrorState message={error} onRetry={load} />
      ) : items === null ? (
        <SkeletonRows count={4} height={92} />
      ) : visible.length === 0 ? (
        <EmptyState
          icon={filter === "refused" ? CalendarX2 : CalendarCheck}
          title={
            filter === "all"
              ? "Aucune réservation pour le moment"
              : "Aucune réservation dans ce filtre"
          }
          hint="Les demandes envoyées depuis les fiches espaces apparaîtront ici."
        />
      ) : (
        <ul className="divide-y divide-line">
          <AnimatePresence initial={false}>
            {visible.map((b) => (
              <motion.li
                key={b.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="gap-4 px-5 py-4 sm:grid sm:grid-cols-[1fr_auto] sm:items-center sm:px-6"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-[15px] font-bold text-ink">
                      {b.spaceName}
                    </span>
                    <BookingStatusBadge status={b.status} />
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
                    <span className="font-semibold text-ink/80">{b.userName}</span>
                    <a
                      href={`mailto:${b.userEmail}`}
                      className="inline-flex items-center gap-1 hover:text-azure hover:underline"
                    >
                      <Mail size={11} aria-hidden />
                      {b.userEmail}
                    </a>
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs">
                    <span className="chip-line">
                      <Clock3 size={11} aria-hidden />
                      {MODE_LABEL[b.mode] ?? b.mode}
                    </span>
                    <span className="chip-line">{formatDate(b.date)}</span>
                    {b.slot && <span className="chip-line">{b.slot}</span>}
                  </div>
                  {b.message && (
                    <p className="mt-2 line-clamp-2 max-w-xl text-xs italic text-muted">
                      « {b.message} »
                    </p>
                  )}
                </div>

                <div className="mt-3 flex items-center gap-2 sm:mt-0 sm:justify-end">
                  <button
                    onClick={() => setStatus(b, "accepted")}
                    disabled={b.status === "accepted"}
                    className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:translate-y-0"
                  >
                    <Check size={13} aria-hidden />
                    Accepter
                  </button>
                  <button
                    onClick={() => setStatus(b, "refused")}
                    disabled={b.status === "refused"}
                    className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-white px-3.5 py-2 text-xs font-bold text-red-600 transition-all hover:-translate-y-0.5 hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:translate-y-0"
                  >
                    <X size={13} aria-hidden />
                    Refuser
                  </button>
                  <button
                    onClick={() => remove(b)}
                    aria-label={`Supprimer la réservation de ${b.userName}`}
                    title="Supprimer"
                    className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}
    </Panel>
  );
}
