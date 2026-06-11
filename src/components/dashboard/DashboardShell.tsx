"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bell, ChevronDown, Loader2, LogOut } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";

type Props = {
  role: string;
  /** Identité de repli (démo) si la session n'est pas encore chargée. */
  name: string;
  subtitle: string;
  avatar: string;
  children: React.ReactNode;
};

type SessionUser = {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar: string;
};

const ease = [0.16, 1, 0.3, 1] as const;

export function DashboardShell({ role, name, subtitle, avatar, children }: Props) {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  // identité réelle de la session — les props restent un repli gracieux
  useEffect(() => {
    let on = true;
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (on && d?.ok && d.user) setUser(d.user as SessionUser);
      })
      .catch(() => {});
    return () => {
      on = false;
    };
  }, []);

  const displayName = user?.name ?? name;
  const displayAvatar = user?.avatar ?? avatar;
  const displaySubtitle = user?.email ?? subtitle;

  async function handleLogout() {
    if (loggingOut) return;
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      // même en cas d'échec réseau on renvoie vers l'accueil
    }
    window.location.assign("/");
  }

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease }}
        className="sticky top-0 z-50 border-b border-line/70 bg-cream/80 backdrop-blur-xl"
      >
        <div className="container-px flex h-[68px] items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Logo showTagline={false} />
            <span className="hidden items-center gap-1.5 rounded-full bg-azure/12 px-3 py-1.5 text-xs font-bold text-azure sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-azure" />
              {role}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              className="relative grid h-10 w-10 place-items-center rounded-full border border-line bg-white/70 text-ink transition-colors hover:border-azure/50 hover:text-azure"
              aria-label="Notifications"
            >
              <Bell size={17} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-clay ring-2 ring-cream" />
            </button>

            {/* Profil + menu Déconnexion */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") setMenuOpen(false);
                }}
                aria-haspopup="menu"
                aria-expanded={menuOpen}
                aria-label={`Menu du compte de ${displayName}`}
                className="flex items-center gap-3 rounded-full border border-line bg-white/70 py-1.5 pl-1.5 pr-3 transition-colors hover:border-azure/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure/50"
              >
                <span className="relative h-9 w-9 overflow-hidden rounded-full ring-2 ring-white">
                  <Image
                    src={displayAvatar}
                    alt={displayName}
                    fill
                    sizes="36px"
                    className="object-cover"
                  />
                </span>
                <span className="hidden text-left leading-tight sm:block">
                  <span className="block text-sm font-bold text-ink">{displayName}</span>
                  <span className="block max-w-[160px] truncate text-[11px] font-medium text-muted">
                    {displaySubtitle}
                  </span>
                </span>
                <ChevronDown
                  size={15}
                  className={cn(
                    "hidden text-muted transition-transform duration-300 sm:block",
                    menuOpen && "rotate-180"
                  )}
                />
              </button>

              <AnimatePresence>
                {menuOpen && (
                  <>
                    {/* clic à l'extérieur = fermeture */}
                    <button
                      type="button"
                      aria-label="Fermer le menu"
                      tabIndex={-1}
                      onClick={() => setMenuOpen(false)}
                      className="fixed inset-0 z-40 cursor-default"
                    />
                    <motion.div
                      key="account-menu"
                      role="menu"
                      initial={{ opacity: 0, y: 8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.97 }}
                      transition={{ duration: 0.25, ease }}
                      className="absolute right-0 z-50 mt-2 w-56 overflow-hidden rounded-2xl border border-line bg-white p-1.5 shadow-card"
                    >
                      <div className="px-3 py-2.5">
                        <p className="truncate text-sm font-bold text-ink">{displayName}</p>
                        <p className="truncate text-[11px] text-muted">{displaySubtitle}</p>
                      </div>
                      <div className="mx-1.5 h-px bg-line" />
                      <button
                        type="button"
                        role="menuitem"
                        onClick={handleLogout}
                        disabled={loggingOut}
                        className="mt-1 flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-red-500 transition-colors hover:bg-red-50 disabled:opacity-70"
                      >
                        {loggingOut ? (
                          <Loader2 size={15} className="animate-spin" />
                        ) : (
                          <LogOut size={15} />
                        )}
                        {loggingOut ? "Déconnexion…" : "Déconnexion"}
                      </button>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </motion.header>

      <main className="container-px py-8 sm:py-10">
        {/* Greeting */}
        <motion.div
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease, delay: 0.08 }}
          className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <span className="eyebrow mb-2 inline-block">{role}</span>
            <h1 className="font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
              Bonjour {displayName.split(" ")[0]}{" "}
              <span className="text-azure">👋</span>
            </h1>
            <p className="mt-1.5 text-[15px] text-muted">{displaySubtitle}</p>
          </div>
          <Link
            href="/espaces"
            className="btn-accent self-start px-5 py-2.5 sm:self-auto"
          >
            Explorer les espaces
          </Link>
        </motion.div>

        {children}
      </main>
    </>
  );
}
