"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  AtSign,
  CalendarDays,
  Inbox,
  MapPin,
  Users,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type {
  AdminUser,
  Booking,
  ContactMessage,
  NewsletterEntry,
  SpaceRow,
  TabKey,
} from "./adminTypes";
import {
  apiJson,
  BookingStatusBadge,
  EASE,
  EmptyState,
  ErrorState,
  formatDate,
  formatDateTime,
  MODE_LABEL,
  Panel,
  sortByCreatedDesc,
} from "./AdminUi";

type OverviewData = {
  bookings: Booking[];
  users: AdminUser[];
  messages: ContactMessage[];
  newsletter: NewsletterEntry[];
};

function StatCard({
  icon: Icon,
  value,
  label,
  sub,
  tone,
  delay,
  onClick,
}: {
  icon: LucideIcon;
  value: number;
  label: string;
  sub?: string;
  tone: "azure" | "amber" | "steel" | "clay" | "navy";
  delay: number;
  onClick: () => void;
}) {
  const tones: Record<string, string> = {
    azure: "bg-azure/10 text-azure",
    amber: "bg-amber-100 text-amber-600",
    steel: "bg-steel/15 text-steel-dark",
    clay: "bg-sand text-clay",
    navy: "bg-navy/10 text-navy",
  };
  return (
    <motion.button
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: EASE, delay }}
      onClick={onClick}
      aria-label={`${label} — ouvrir l'onglet`}
      className="group card-surface flex flex-col items-start gap-3 p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure/50"
    >
      <span className={cn("grid h-10 w-10 place-items-center rounded-2xl", tones[tone])}>
        <Icon size={18} aria-hidden />
      </span>
      <span>
        <span className="block font-display text-3xl font-bold leading-none text-ink">
          {value}
        </span>
        <span className="mt-1.5 block text-xs font-bold text-ink/80">{label}</span>
        {sub && <span className="mt-0.5 block text-[11px] text-muted">{sub}</span>}
      </span>
      <span className="mt-auto inline-flex items-center gap-1 text-[11px] font-bold text-azure opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
        Ouvrir <ArrowRight size={11} aria-hidden />
      </span>
    </motion.button>
  );
}

export function OverviewTab({
  spaces,
  onNavigate,
  onPendingCount,
  onUnreadCount,
}: {
  spaces: SpaceRow[] | null;
  onNavigate: (tab: TabKey) => void;
  onPendingCount: (n: number) => void;
  onUnreadCount: (n: number) => void;
}) {
  const [data, setData] = useState<OverviewData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setError(null);
    setData(null);
    try {
      const [b, u, c, n] = await Promise.all([
        apiJson<{ bookings: Booking[] }>("/api/bookings"),
        apiJson<{ users: AdminUser[] }>("/api/users"),
        apiJson<{ messages: ContactMessage[] }>("/api/contact"),
        apiJson<{ entries: NewsletterEntry[] }>("/api/newsletter"),
      ]);
      const next: OverviewData = {
        bookings: sortByCreatedDesc(b.bookings ?? []),
        users: u.users ?? [],
        messages: sortByCreatedDesc(c.messages ?? []),
        newsletter: n.entries ?? [],
      };
      setData(next);
      /* garde les badges d'onglets synchronisés */
      onPendingCount(next.bookings.filter((x) => x.status === "pending").length);
      onUnreadCount(next.messages.filter((x) => !x.read).length);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Impossible de charger la vue d'ensemble."
      );
    }
  }, [onPendingCount, onUnreadCount]);

  useEffect(() => {
    load();
  }, [load]);

  if (error) {
    return (
      <div className="card-surface">
        <ErrorState message={error} onRetry={load} />
      </div>
    );
  }

  if (!data) {
    return (
      <div aria-busy="true" aria-label="Chargement…">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="h-36 animate-pulse rounded-3xl bg-ink/[0.05]"
              style={{ animationDelay: `${i * 100}ms` }}
            />
          ))}
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="h-72 animate-pulse rounded-3xl bg-ink/[0.05]" />
          <div className="h-72 animate-pulse rounded-3xl bg-ink/[0.05]" />
        </div>
      </div>
    );
  }

  const pending = data.bookings.filter((b) => b.status === "pending").length;
  const unread = data.messages.filter((m) => !m.read).length;
  const latestBookings = data.bookings.slice(0, 5);
  const latestMessages = data.messages.slice(0, 5);

  return (
    <div>
      {/* ------------ cartes stats / liens rapides ------------ */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
        <StatCard
          icon={MapPin}
          value={spaces?.length ?? 0}
          label="Points sur la carte"
          sub="espaces publiés"
          tone="azure"
          delay={0}
          onClick={() => onNavigate("spaces")}
        />
        <StatCard
          icon={CalendarDays}
          value={pending}
          label="Réservations en attente"
          sub={`sur ${data.bookings.length} au total`}
          tone="amber"
          delay={0.05}
          onClick={() => onNavigate("bookings")}
        />
        <StatCard
          icon={Users}
          value={data.users.length}
          label="Utilisateurs"
          sub="comptes enregistrés"
          tone="steel"
          delay={0.1}
          onClick={() => onNavigate("users")}
        />
        <StatCard
          icon={Inbox}
          value={unread}
          label="Messages non lus"
          sub={`sur ${data.messages.length} reçus`}
          tone="clay"
          delay={0.15}
          onClick={() => onNavigate("messages")}
        />
        <StatCard
          icon={AtSign}
          value={data.newsletter.length}
          label="Inscrits newsletter"
          sub="emails collectés"
          tone="navy"
          delay={0.2}
          onClick={() => onNavigate("newsletter")}
        />
      </div>

      {/* ------------ aperçus ------------ */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE, delay: 0.2 }}
        className="mt-8 grid gap-6 lg:grid-cols-2"
      >
        <Panel
          title="Dernières réservations"
          icon={CalendarDays}
          actions={
            <button
              onClick={() => onNavigate("bookings")}
              className="inline-flex items-center gap-1 text-xs font-bold text-azure hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure/50"
            >
              Tout voir <ArrowRight size={12} aria-hidden />
            </button>
          }
        >
          {latestBookings.length === 0 ? (
            <EmptyState
              icon={CalendarDays}
              title="Aucune réservation"
              hint="Les demandes envoyées depuis les fiches espaces apparaîtront ici."
            />
          ) : (
            <ul className="divide-y divide-line">
              {latestBookings.map((b) => (
                <li key={b.id} className="flex items-center gap-3 px-5 py-3.5 sm:px-6">
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-bold text-ink">{b.spaceName}</div>
                    <div className="mt-0.5 truncate text-xs text-muted">
                      {b.userName} · {MODE_LABEL[b.mode] ?? b.mode} · {formatDate(b.date)}
                    </div>
                  </div>
                  <BookingStatusBadge status={b.status} />
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel
          title="Derniers messages"
          icon={Inbox}
          actions={
            <button
              onClick={() => onNavigate("messages")}
              className="inline-flex items-center gap-1 text-xs font-bold text-azure hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure/50"
            >
              Tout voir <ArrowRight size={12} aria-hidden />
            </button>
          }
        >
          {latestMessages.length === 0 ? (
            <EmptyState
              icon={Inbox}
              title="Aucun message"
              hint="Les messages du formulaire de contact apparaîtront ici."
            />
          ) : (
            <ul className="divide-y divide-line">
              {latestMessages.map((m) => (
                <li key={m.id} className="flex items-center gap-3 px-5 py-3.5 sm:px-6">
                  <span
                    className={cn(
                      "h-2 w-2 shrink-0 rounded-full",
                      m.read ? "bg-line" : "bg-azure"
                    )}
                    aria-hidden
                  />
                  <span className="sr-only">{m.read ? "Message lu" : "Message non lu"}</span>
                  <div className="min-w-0 flex-1">
                    <div
                      className={cn(
                        "truncate text-sm text-ink",
                        m.read ? "font-semibold" : "font-bold"
                      )}
                    >
                      {m.subject}
                    </div>
                    <div className="mt-0.5 truncate text-xs text-muted">
                      {m.name} · {m.email}
                    </div>
                  </div>
                  <span className="shrink-0 text-[11px] text-muted">
                    {formatDateTime(m.createdAt)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </motion.div>
    </div>
  );
}
