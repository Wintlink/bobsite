"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  AtSign,
  CalendarDays,
  Check,
  Database,
  ExternalLink,
  Inbox,
  LayoutDashboard,
  MapPin,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { AuthButtons } from "@/components/layout/AuthButtons";
import { cn } from "@/lib/utils";
import type { Booking, ContactMessage, DbMode, SpaceRow, TabKey } from "./adminTypes";
import { EASE } from "./AdminUi";
import { OverviewTab } from "./OverviewTab";
import { SpacesTab } from "./SpacesTab";
import { BookingsTab } from "./BookingsTab";
import { UsersTab } from "./UsersTab";
import { MessagesTab } from "./MessagesTab";
import { NewsletterTab } from "./NewsletterTab";

type Toast = { id: number; kind: "ok" | "err"; text: string };

const TABS: { key: TabKey; label: string; icon: LucideIcon }[] = [
  { key: "overview", label: "Vue d'ensemble", icon: LayoutDashboard },
  { key: "spaces", label: "Points", icon: MapPin },
  { key: "bookings", label: "Réservations", icon: CalendarDays },
  { key: "users", label: "Utilisateurs", icon: Users },
  { key: "messages", label: "Messages", icon: Inbox },
  { key: "newsletter", label: "Newsletter", icon: AtSign },
];

export function AdminExperience() {
  const [tab, setTab] = useState<TabKey>("overview");
  const [spaces, setSpaces] = useState<SpaceRow[] | null>(null);
  const [dbMode, setDbMode] = useState<DbMode>("loading");
  const [pendingCount, setPendingCount] = useState(0);
  const [unreadCount, setUnreadCount] = useState(0);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const toastId = useRef(0);
  const tabRefs = useRef<Partial<Record<TabKey, HTMLButtonElement | null>>>({});

  /* ------------------------------- toasts -------------------------------- */
  const notify = useCallback((kind: "ok" | "err", text: string) => {
    const id = ++toastId.current;
    setToasts((t) => [...t.slice(-2), { id, kind, text }]);
    window.setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4200);
  }, []);

  /* --------------------------- données globales --------------------------- */
  const loadSpaces = useCallback(async () => {
    try {
      const res = await fetch("/api/spaces", { cache: "no-store" });
      const json = await res.json();
      setSpaces(json.spaces ?? []);
      setDbMode(json.db === "mongo" ? "mongo" : "fallback");
    } catch {
      setSpaces([]);
      setDbMode("fallback");
    }
  }, []);

  /* badges des onglets (réservations en attente + messages non lus) */
  const loadBadges = useCallback(async () => {
    try {
      const [b, c] = await Promise.all([
        fetch("/api/bookings", { cache: "no-store" }).then((r) => r.json()),
        fetch("/api/contact", { cache: "no-store" }).then((r) => r.json()),
      ]);
      if (b?.ok) {
        setPendingCount(
          ((b.bookings ?? []) as Booking[]).filter((x) => x.status === "pending").length
        );
      }
      if (c?.ok) {
        setUnreadCount(((c.messages ?? []) as ContactMessage[]).filter((x) => !x.read).length);
      }
    } catch {
      /* silencieux — les onglets afficheront leur propre erreur */
    }
  }, []);

  useEffect(() => {
    loadSpaces();
    loadBadges();
  }, [loadSpaces, loadBadges]);

  /* ------------------------ navigation clavier (tabs) --------------------- */
  function onTabKeyDown(e: React.KeyboardEvent) {
    const idx = TABS.findIndex((t) => t.key === tab);
    let next = -1;
    if (e.key === "ArrowRight") next = (idx + 1) % TABS.length;
    else if (e.key === "ArrowLeft") next = (idx - 1 + TABS.length) % TABS.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = TABS.length - 1;
    if (next >= 0) {
      e.preventDefault();
      const key = TABS[next].key;
      setTab(key);
      tabRefs.current[key]?.focus();
    }
  }

  function badgeFor(key: TabKey): { value: number; cls: string } | null {
    if (key === "spaces" && spaces && spaces.length > 0)
      return { value: spaces.length, cls: "bg-azure/10 text-azure" };
    if (key === "bookings" && pendingCount > 0)
      return { value: pendingCount, cls: "bg-amber-100 text-amber-700" };
    if (key === "messages" && unreadCount > 0)
      return { value: unreadCount, cls: "bg-azure/10 text-azure" };
    return null;
  }

  return (
    <div className="min-h-screen bg-cream pb-20">
      {/* ------------------------------ top bar ------------------------------ */}
      <header className="border-b border-line bg-white/80 backdrop-blur-xl">
        <div className="container-px flex h-[68px] items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Logo showTagline={false} />
            <span className="hidden rounded-full bg-navy px-3.5 py-1.5 text-xs font-bold text-cream sm:block">
              Back office
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span
              className={cn(
                "hidden items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold md:flex",
                dbMode === "mongo"
                  ? "bg-emerald-100 text-emerald-700"
                  : dbMode === "fallback"
                  ? "bg-amber-100 text-amber-700"
                  : "bg-line/50 text-muted"
              )}
              role="status"
            >
              <Database size={13} aria-hidden />
              {dbMode === "mongo"
                ? "MongoDB connecté"
                : dbMode === "fallback"
                ? "Mongo hors-ligne (lecture seule)"
                : "Connexion…"}
            </span>
            <Link
              href="/espaces"
              className="btn-ghost hidden px-4 py-2 text-xs sm:inline-flex"
              target="_blank"
            >
              Voir le site <ExternalLink size={13} aria-hidden />
            </Link>
            <AuthButtons />
          </div>
        </div>
      </header>

      {/* ------------------------------ tab bar ------------------------------ */}
      <div className="sticky top-0 z-40 border-b border-line bg-cream/85 backdrop-blur-xl">
        <nav
          className="container-px flex gap-1.5 overflow-x-auto py-3 no-scrollbar"
          role="tablist"
          aria-label="Sections du back office"
          onKeyDown={onTabKeyDown}
        >
          {TABS.map((t) => {
            const active = tab === t.key;
            const badge = badgeFor(t.key);
            const Icon = t.icon;
            return (
              <button
                key={t.key}
                ref={(el) => {
                  tabRefs.current[t.key] = el;
                }}
                role="tab"
                id={`tab-${t.key}`}
                aria-selected={active}
                aria-controls={`panel-${t.key}`}
                tabIndex={active ? 0 : -1}
                onClick={() => setTab(t.key)}
                className={cn(
                  "relative shrink-0 rounded-full px-4 py-2 text-[13px] font-bold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure/50",
                  active ? "text-cream" : "text-muted hover:text-navy"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="admin-tab-pill"
                    className="absolute inset-0 rounded-full bg-navy"
                    transition={{ type: "spring", bounce: 0.18, duration: 0.5 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <Icon size={14} aria-hidden />
                  {t.label}
                  {badge && (
                    <motion.span
                      key={badge.value}
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.25, ease: EASE }}
                      className={cn(
                        "ml-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full px-1 text-[10px] font-bold leading-none",
                        active ? "bg-cream/20 text-cream" : badge.cls
                      )}
                    >
                      {badge.value}
                    </motion.span>
                  )}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* --------------------------- bannière fallback ----------------------- */}
      {dbMode === "fallback" && (
        <div className="container-px mt-5">
          <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
            <AlertTriangle size={18} className="mt-0.5 shrink-0" aria-hidden />
            <p>
              <strong>MongoDB est injoignable.</strong> Le site affiche les données de
              démonstration en lecture seule. Démarrez le service MongoDB local (port 27017)
              puis rechargez : la base se recrée automatiquement.
            </p>
          </div>
        </div>
      )}

      {/* ------------------------------ contenu ------------------------------ */}
      <main className="container-px mt-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            role="tabpanel"
            id={`panel-${tab}`}
            aria-labelledby={`tab-${tab}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: EASE }}
          >
            {tab === "overview" && (
              <OverviewTab
                spaces={spaces}
                onNavigate={setTab}
                onPendingCount={setPendingCount}
                onUnreadCount={setUnreadCount}
              />
            )}
            {tab === "spaces" && (
              <SpacesTab
                spaces={spaces}
                dbMode={dbMode}
                notify={notify}
                setSpaces={setSpaces}
                reload={loadSpaces}
              />
            )}
            {tab === "bookings" && (
              <BookingsTab notify={notify} onPendingCount={setPendingCount} />
            )}
            {tab === "users" && <UsersTab notify={notify} />}
            {tab === "messages" && (
              <MessagesTab notify={notify} onUnreadCount={setUnreadCount} />
            )}
            {tab === "newsletter" && <NewsletterTab notify={notify} />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* ------------------------------- toasts ------------------------------ */}
      <div
        className="pointer-events-none fixed bottom-6 left-1/2 z-[1000] flex w-full max-w-md -translate-x-1/2 flex-col items-center gap-2 px-4"
        aria-live="polite"
      >
        <AnimatePresence initial={false}>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, y: 24, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.95 }}
              transition={{ duration: 0.3, ease: EASE }}
              className={cn(
                "pointer-events-auto flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white shadow-float",
                toast.kind === "ok" ? "bg-navy" : "bg-red-600"
              )}
            >
              {toast.kind === "ok" ? (
                <Check size={16} aria-hidden />
              ) : (
                <AlertTriangle size={16} aria-hidden />
              )}
              {toast.text}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
