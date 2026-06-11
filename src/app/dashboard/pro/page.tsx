"use client";

import Link from "next/link";
import { CalendarCheck2, Clock, Euro, Sparkles } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { StatCard } from "@/components/dashboard/StatCard";
import { Panel } from "@/components/dashboard/Panel";
import { MatchingScore } from "@/components/dashboard/MatchingScore";
import { MiniCalendar } from "@/components/dashboard/MiniCalendar";
import { MessageList } from "@/components/dashboard/MessageList";
import { MyRequests } from "@/components/dashboard/MyRequests";
import { ProfileLinks } from "@/components/dashboard/ProfileLinks";
import { SpaceThumbStrip } from "@/components/dashboard/SpaceThumbStrip";
import { Reveal } from "@/components/ui/Reveal";
import { Logo } from "@/components/ui/Logo";
import { hosts, spaces } from "@/lib/data";
import { proMessages, proProfileLinks, proSelectedDay } from "@/lib/dashboard-data";

const pro = hosts.sophie;
// best-matching spaces for the pro, highest match first
const recommended = [...spaces].sort((a, b) => b.match - a.match).slice(0, 4);

export default function ProDashboardPage() {
  return (
    <DashboardShell
      role="Espace Pro"
      name={pro.name}
      subtitle="Coach de vie"
      avatar={pro.avatar}
    >
      {/* Recommended spaces with match badges */}
      <section className="mb-8">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-ink">
            Espaces recommandés pour vous
          </h2>
          <Link
            href="/espaces"
            className="text-xs font-bold text-azure transition-colors hover:text-azure/80"
          >
            Voir tout →
          </Link>
        </div>
        <SpaceThumbStrip spaces={recommended} showMatch />
      </section>

      {/* Stat cards */}
      <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          index={0}
          icon={Sparkles}
          value={95}
          suffix="%"
          label="Score de matching"
          delta="+8% ce mois"
          trend="up"
        />
        <StatCard
          index={1}
          icon={CalendarCheck2}
          value={3}
          label="Réservations actives"
          delta="+1 cette semaine"
          trend="up"
        />
        <StatCard
          index={2}
          icon={Clock}
          value={24}
          suffix="h"
          label="Temps loué ce mois"
          delta="+6h"
          trend="up"
        />
        <StatCard
          index={3}
          icon={Euro}
          value={840}
          suffix="€"
          label="Dépensé ce mois"
          delta="+120€"
          trend="up"
        />
      </section>

      {/* Mes demandes de réservation (données réelles) */}
      <section className="mb-8">
        <Reveal>
          <MyRequests />
        </Reveal>
      </section>

      {/* Matching score + calendar */}
      <section className="mb-8 grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <Reveal>
          <MatchingScore />
        </Reveal>
        <Reveal delay={0.08}>
          <Panel className="h-full">
            <MiniCalendar showStatus selectedDay={proSelectedDay} />
            <div className="mt-4 flex items-center justify-center gap-5 border-t border-line pt-4 text-[11px] font-semibold text-muted">
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-azure" /> Réservé
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-clay" /> Bloqué
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full border border-line bg-white" />{" "}
                Libre
              </span>
            </div>
          </Panel>
        </Reveal>
      </section>

      {/* Messages + Profile */}
      <section className="mb-12 grid gap-5 lg:grid-cols-2">
        <Reveal>
          <Panel title="Messages récents" action="Tout voir">
            <MessageList messages={proMessages} />
          </Panel>
        </Reveal>
        <Reveal delay={0.08}>
          <Panel variant="navy" title="Mon profil">
            <ProfileLinks links={proProfileLinks} tone="light" />
            <Link
              href="/#offres"
              className="group mt-5 inline-flex items-center gap-1 text-sm font-bold text-azure-soft transition-colors hover:text-white"
            >
              Changer d&apos;offre
              <span className="transition-transform group-hover:translate-x-0.5">
                →
              </span>
            </Link>
          </Panel>
        </Reveal>
      </section>

      <DashboardFooter />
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
