"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  Clock,
  Euro,
  MessageSquareText,
  Star,
} from "lucide-react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { StatCard } from "@/components/dashboard/StatCard";
import { Panel } from "@/components/dashboard/Panel";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { OccupancyCard } from "@/components/dashboard/OccupancyCard";
import { RequestList, type Decision } from "@/components/dashboard/RequestList";
import { BookingList } from "@/components/dashboard/BookingList";
import { MessageList } from "@/components/dashboard/MessageList";
import { ReviewList } from "@/components/dashboard/ReviewList";
import { ProfileLinks } from "@/components/dashboard/ProfileLinks";
import { SpaceThumbStrip } from "@/components/dashboard/SpaceThumbStrip";
import {
  MODE_LABELS,
  formatBookingDate,
  type ApiBooking,
} from "@/components/dashboard/bookings";
import { Reveal } from "@/components/ui/Reveal";
import { Counter } from "@/components/ui/Counter";
import { Logo } from "@/components/ui/Logo";
import { hosts, spaces } from "@/lib/data";
import {
  hostMessages,
  hostProfileLinks,
  hostReviews,
  type Booking as UpcomingBooking,
} from "@/lib/dashboard-data";

const ease = [0.16, 1, 0.3, 1] as const;

const host = hosts.claire;
// Claire's spaces (by hostId)
const claireSpaces = spaces.filter((s) => s.hostId === "claire");

export default function HostDashboardPage() {
  // ------- réservations réelles (GET /api/bookings) ----------------------
  const [bookings, setBookings] = useState<ApiBooking[] | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/bookings")
      .then((r) => r.json())
      .then((d) => {
        if (active) setBookings(d?.ok ? (d.bookings as ApiBooking[]) : []);
      })
      .catch(() => {
        if (active) setBookings([]);
      });
    return () => {
      active = false;
    };
  }, []);

  // toast d'erreur auto-effacé
  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 4500);
    return () => window.clearTimeout(t);
  }, [toast]);

  const pending = useMemo(
    () => (bookings ?? []).filter((b) => b.status === "pending"),
    [bookings]
  );

  // Demandes acceptées, les plus proches en premier
  const upcoming = useMemo<UpcomingBooking[]>(
    () =>
      (bookings ?? [])
        .filter((b) => b.status === "accepted")
        .sort((a, b) => a.date.localeCompare(b.date))
        .map((b) => {
          const when = formatBookingDate(b.date);
          return {
            id: b.id,
            day: when.day,
            month: when.month,
            name: b.userName,
            role: MODE_LABELS[b.mode],
            detail: `${b.spaceName}${b.slot ? ` · ${b.slot}` : ""}`,
            status: "confirmed" as const,
          };
        }),
    [bookings]
  );

  /** Accepte/refuse une demande : PATCH puis retrait animé de la liste. */
  const decide = useCallback(async (id: string, decision: Decision) => {
    try {
      const res = await fetch(`/api/bookings/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: decision }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) {
        setToast(data?.error ?? "Impossible de mettre à jour la demande.");
        return false;
      }
      // laisse le badge « Acceptée / Refusée » visible avant le retrait animé
      window.setTimeout(() => {
        setBookings((prev) =>
          prev ? prev.map((b) => (b.id === id ? { ...b, status: decision } : b)) : prev
        );
      }, 900);
      return true;
    } catch {
      setToast("Connexion impossible. Veuillez réessayer.");
      return false;
    }
  }, []);

  return (
    <DashboardShell
      role="Espace Hôte"
      name={host.name}
      subtitle="Port Marianne · Montpellier"
      avatar={host.avatar}
    >
      {/* Space thumbnails */}
      <section className="mb-8">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-ink">
            Mes espaces
          </h2>
          <Link
            href="/espaces"
            className="text-xs font-bold text-azure transition-colors hover:text-azure/80"
          >
            Gérer →
          </Link>
        </div>
        <SpaceThumbStrip spaces={claireSpaces} statusLabel="Actif" />
      </section>

      {/* Stat cards */}
      <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          index={0}
          icon={Euro}
          value={3420}
          suffix="€"
          label="Revenus ce mois"
          delta="+625€ ce semestre"
          trend="up"
        />
        <StatCard
          index={1}
          icon={CalendarDays}
          value={75}
          suffix="%"
          label="Taux d'occupation"
          delta="-3% vs juin"
          trend="down"
        />
        <StatCard
          index={2}
          icon={CheckCircle2}
          value={12}
          label="Réservations"
          delta="+4 ce mois"
          trend="up"
        />
        <StatCard
          index={3}
          icon={Star}
          value={4.9}
          decimals={1}
          note="65 avis"
          label="Note moyenne"
          delta="+0.2"
          trend="up"
        />
      </section>

      {/* Revenue + Occupancy */}
      <section className="mb-8 grid gap-5 lg:grid-cols-2">
        <Reveal>
          <RevenueChart />
        </Reveal>
        <Reveal delay={0.08}>
          <OccupancyCard />
        </Reveal>
      </section>

      {/* Requests + Bookings (données réelles) */}
      <section className="mb-8 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <Panel
            title="Demandes en attente"
            badge={bookings ? `(${pending.length})` : undefined}
          >
            <RequestList
              requests={pending}
              loading={bookings === null}
              onDecide={decide}
            />
          </Panel>
        </Reveal>
        <Reveal delay={0.08}>
          <Panel title="Prochaines réservations">
            {bookings === null ? (
              <div className="space-y-2.5" aria-hidden>
                {[0, 1].map((i) => (
                  <div key={i} className="h-[72px] animate-pulse rounded-2xl bg-parchment/70" />
                ))}
              </div>
            ) : upcoming.length > 0 ? (
              <BookingList bookings={upcoming} />
            ) : (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-azure/10 text-azure">
                  <CalendarDays size={22} />
                </span>
                <p className="mt-3 text-sm font-bold text-ink">
                  Aucune réservation à venir
                </p>
                <p className="mt-1 max-w-[240px] text-xs leading-relaxed text-muted">
                  Les demandes que vous acceptez s&apos;affichent ici
                  automatiquement.
                </p>
              </div>
            )}
          </Panel>
        </Reveal>
      </section>

      {/* Messages + Reviews */}
      <section className="mb-8 grid gap-5 lg:grid-cols-2">
        <Reveal>
          <Panel title="Messages récents" action="Tout voir">
            <MessageList messages={hostMessages} />
          </Panel>
        </Reveal>
        <Reveal delay={0.08}>
          <Panel title="Derniers avis" action="Tout voir">
            <ReviewList reviews={hostReviews} />
          </Panel>
        </Reveal>
      </section>

      {/* Profile + response stats */}
      <section className="mb-2 grid gap-5 lg:grid-cols-[1.2fr_1fr]">
        <Reveal>
          <Panel variant="steel" title="Mon profil">
            <ProfileLinks links={hostProfileLinks} tone="light" />
          </Panel>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="grid h-full grid-cols-1 gap-5 sm:grid-cols-2">
            <Panel className="flex flex-col justify-center">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-azure/10 text-azure ring-1 ring-azure/15">
                <MessageSquareText size={20} />
              </span>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-muted">
                Taux de réponse
              </p>
              <p className="font-display text-4xl font-semibold text-ink">
                <Counter value={98} suffix="%" />
              </p>
              <p className="mt-1 text-sm font-bold text-emerald-600">Excellent</p>
            </Panel>

            <Panel className="flex flex-col justify-center">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-azure/10 text-azure ring-1 ring-azure/15">
                <Clock size={20} />
              </span>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-muted">
                Délai de réponse
              </p>
              <p className="font-display text-4xl font-semibold text-ink">
                &lt; 2h
              </p>
              <p className="mt-1 text-sm font-medium text-muted">Moyen sur 30j</p>
            </Panel>
          </div>
        </Reveal>
      </section>

      {/* Change offer link */}
      <div className="mb-12 flex justify-end">
        <Link
          href="/#offres"
          className="group inline-flex items-center gap-1 text-sm font-bold text-azure transition-colors hover:text-azure/80"
        >
          Changer d&apos;offre
          <span className="transition-transform group-hover:translate-x-0.5">→</span>
        </Link>
      </div>

      <DashboardFooter />

      {/* Toast d'erreur API */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key="toast"
            role="status"
            initial={{ opacity: 0, y: 16, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 8, x: "-50%" }}
            transition={{ duration: 0.3, ease }}
            className="fixed bottom-6 left-1/2 z-[80] flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-cream shadow-float"
          >
            <AlertCircle size={15} className="shrink-0 text-clay" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </DashboardShell>
  );
}

function DashboardFooter() {
  return (
    <footer className="-mx-5 border-t border-line bg-cream px-5 pt-10 sm:-mx-8 sm:px-8">
      <div className="grid gap-8 pb-10 md:grid-cols-[1.6fr_1fr]">
        <div className="max-w-xs">
          <Logo />
          <p className="mt-5 font-serif text-[15px] leading-relaxed text-muted">
            La plateforme de location flexible d&apos;espaces pour les
            professionnels du soin, du bien-être et du sport.
          </p>
          <p className="mt-8 text-xs text-muted/80">
            © 2026 ProLodges — Tous droits réservés
          </p>
        </div>
      </div>
    </footer>
  );
}
