"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import type { BookingStatus } from "./adminTypes";

/* ----------------------------------------------------------------------------
 * Primitives UI partagées du back office
 * ------------------------------------------------------------------------- */

export const EASE = [0.16, 1, 0.3, 1] as const;

export const inputCls =
  "w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition-colors placeholder:text-muted/50 focus:border-azure/60 focus-visible:ring-2 focus-visible:ring-azure/30";

/** fetch JSON + propage le message d'erreur français renvoyé par l'API */
export async function apiJson<T>(input: string, init?: RequestInit): Promise<T> {
  const res = await fetch(input, { cache: "no-store", ...init });
  const json = (await res.json().catch(() => ({}))) as T & { error?: string };
  if (!res.ok) throw new Error(json.error ?? "Une erreur est survenue.");
  return json;
}

export function formatDate(value?: string) {
  if (!value) return "—";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" });
}

export function formatDateTime(value?: string) {
  if (!value) return "—";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function sortByCreatedDesc<T extends { createdAt?: string }>(items: T[]) {
  return [...items].sort(
    (a, b) => new Date(b.createdAt ?? 0).getTime() - new Date(a.createdAt ?? 0).getTime()
  );
}

export const MODE_LABEL: Record<string, string> = {
  heure: "À l'heure",
  journee: "Journée",
  mensuel: "Mensuel",
};

/* ------------------------------- Champs forms ------------------------------ */

export function Field({
  label,
  children,
  className,
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.12em] text-muted">
        {label}
      </span>
      {children}
    </label>
  );
}

/* --------------------------------- Panneaux -------------------------------- */

export function Panel({
  title,
  icon: Icon,
  description,
  actions,
  children,
  className,
}: {
  title?: string;
  icon?: LucideIcon;
  description?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("card-surface overflow-hidden", className)}>
      {(title || actions) && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-parchment/50 px-5 py-4 sm:px-6">
          <div>
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-ink sm:text-lg">
              {Icon && <Icon size={17} className="text-azure" aria-hidden />}
              {title}
            </h2>
            {description && <p className="mt-0.5 text-xs text-muted">{description}</p>}
          </div>
          {actions && <div className="flex items-center gap-2">{actions}</div>}
        </div>
      )}
      {children}
    </section>
  );
}

/* ----------------------------- États de chargement ------------------------- */

export function SkeletonRows({ count = 4, height = 64 }: { count?: number; height?: number }) {
  return (
    <div className="space-y-3 p-5 sm:p-6" aria-busy="true" aria-label="Chargement…">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="animate-pulse rounded-2xl bg-ink/[0.05]"
          style={{ height, animationDelay: `${i * 120}ms` }}
        />
      ))}
    </div>
  );
}

export function EmptyState({
  icon: Icon,
  title,
  hint,
}: {
  icon: LucideIcon;
  title: string;
  hint?: string;
}) {
  return (
    <div className="flex flex-col items-center gap-2 px-6 py-14 text-center">
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-azure/10 text-azure">
        <Icon size={22} aria-hidden />
      </span>
      <p className="font-display text-sm font-bold text-ink">{title}</p>
      {hint && <p className="max-w-xs text-xs text-muted">{hint}</p>}
    </div>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="flex flex-col items-center gap-3 px-6 py-12 text-center">
      <p className="text-sm font-semibold text-red-600">{message}</p>
      <button onClick={onRetry} className="btn-ghost px-4 py-2 text-xs">
        Réessayer
      </button>
    </div>
  );
}

/* ---------------------------------- Badges --------------------------------- */

const STATUS_META: Record<BookingStatus, { label: string; cls: string }> = {
  pending: { label: "En attente", cls: "bg-amber-100 text-amber-700" },
  accepted: { label: "Acceptée", cls: "bg-emerald-100 text-emerald-700" },
  refused: { label: "Refusée", cls: "bg-red-100 text-red-600" },
};

export function BookingStatusBadge({ status }: { status: BookingStatus }) {
  const meta = STATUS_META[status] ?? STATUS_META.pending;
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={status}
        initial={{ opacity: 0, scale: 0.75 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.75 }}
        transition={{ duration: 0.2, ease: EASE }}
        className={cn(
          "inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-bold",
          meta.cls
        )}
      >
        {meta.label}
      </motion.span>
    </AnimatePresence>
  );
}

const ROLE_META: Record<string, { label: string; cls: string }> = {
  admin: { label: "Admin", cls: "bg-azure/15 text-azure" },
  pro: { label: "Pro", cls: "bg-steel/15 text-steel-dark" },
  hote: { label: "Hôte", cls: "bg-sand text-clay" },
};

export function RoleBadge({ role }: { role: string }) {
  const meta = ROLE_META[role] ?? ROLE_META.pro;
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-bold",
        meta.cls
      )}
    >
      {meta.label}
    </span>
  );
}
