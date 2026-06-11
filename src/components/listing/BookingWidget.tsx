"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  CalendarDays,
  Check,
  ChevronDown,
  Clock,
  Loader2,
  LogIn,
  MessageCircle,
  MessageSquarePlus,
  ShieldCheck,
} from "lucide-react";
import type { PriceTier } from "@/lib/data";
import { cn } from "@/lib/utils";

type Tier = "hour" | "day" | "month";

type SessionUser = {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar: string;
};

const tabs: { key: Tier; label: string; unit: string; mode: "heure" | "journee" | "mensuel" }[] = [
  { key: "hour", label: "Heure", unit: "heure", mode: "heure" },
  { key: "day", label: "Journée", unit: "jour", mode: "journee" },
  { key: "month", label: "Mensuel", unit: "mois", mode: "mensuel" },
];

const SLOTS = [
  "Matin 8h–12h",
  "Après-midi 12h–18h",
  "Soir 18h–22h",
  "Journée complète",
] as const;

const ease = [0.16, 1, 0.3, 1] as const;

export function BookingWidget({
  slug,
  name,
  price,
}: {
  slug: string;
  name: string;
  price: PriceTier;
}) {
  const [tier, setTier] = useState<Tier>("hour");
  // undefined = session en cours de chargement, null = visiteur
  const [user, setUser] = useState<SessionUser | null | undefined>(undefined);

  const [date, setDate] = useState("");
  const [slot, setSlot] = useState<string>(SLOTS[0]);
  const [message, setMessage] = useState("");
  const [showMessage, setShowMessage] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const active = tabs.find((t) => t.key === tier)!;
  const value = price[tier];

  const today = useMemo(() => {
    const d = new Date();
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    return d.toISOString().slice(0, 10);
  }, []);

  useEffect(() => {
    let on = true;
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (on) setUser(d?.ok && d.user ? (d.user as SessionUser) : null);
      })
      .catch(() => {
        if (on) setUser(null);
      });
    return () => {
      on = false;
    };
  }, []);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    if (!date) {
      setError("Choisissez une date pour votre réservation.");
      return;
    }
    setError(null);
    setSending(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          spaceSlug: slug,
          mode: active.mode,
          date,
          slot,
          message: message.trim(),
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) {
        setError(data?.error ?? "Une erreur est survenue. Veuillez réessayer.");
        return;
      }
      setSent(true);
    } catch {
      setError("Impossible d'envoyer la demande. Vérifiez votre connexion.");
    } finally {
      setSending(false);
    }
  }

  function reset() {
    setSent(false);
    setDate("");
    setMessage("");
    setShowMessage(false);
    setError(null);
  }

  /** Fait défiler jusqu'à la carte hôte et ouvre la modale de contact. */
  function contactHost() {
    document.getElementById("hote")?.scrollIntoView({ behavior: "smooth", block: "center" });
    window.dispatchEvent(new CustomEvent("prolodges:contact-host"));
  }

  const stateKey = sent
    ? "success"
    : user === undefined
      ? "loading"
      : user
        ? "form"
        : "guest";

  return (
    <div
      className="overflow-hidden rounded-3xl bg-gradient-to-b from-navy-soft to-navy-deep p-6 shadow-float ring-1 ring-white/10 sm:p-7"
      aria-label={`Réserver ${name}`}
    >
      {/* Price */}
      <div className="flex items-end gap-1.5">
        <motion.span
          key={tier}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease }}
          className="font-display text-5xl font-semibold text-white tabular-nums"
        >
          {value}€
        </motion.span>
        <span className="mb-1.5 text-sm font-medium text-cream/60">/{active.unit}</span>
      </div>

      {/* Segmented toggle */}
      <div className="mt-5 grid grid-cols-3 rounded-full bg-white/10 p-1" role="tablist" aria-label="Mode de réservation">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={tier === t.key}
            onClick={() => setTier(t.key)}
            className={cn(
              "relative rounded-full py-2 text-xs font-semibold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure-soft/70",
              tier === t.key ? "text-navy" : "text-cream/70 hover:text-white"
            )}
          >
            {tier === t.key && (
              <motion.span
                layoutId="booking-tier"
                className="absolute inset-0 -z-0 rounded-full bg-white shadow-soft"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <span className="relative z-10">{t.label}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {stateKey === "loading" && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease }}
            className="mt-5 space-y-2.5"
            aria-hidden
          >
            <div className="h-[62px] animate-pulse rounded-2xl bg-white/[0.07]" />
            <div className="h-[62px] animate-pulse rounded-2xl bg-white/[0.07]" />
            <div className="h-12 animate-pulse rounded-full bg-white/[0.12]" />
          </motion.div>
        )}

        {/* ---------------- Visiteur : invitation à se connecter ----------- */}
        {stateKey === "guest" && (
          <motion.div
            key="guest"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease }}
          >
            <div className="mt-5 rounded-2xl border border-white/12 bg-white/[0.06] px-4 py-3.5 text-[13px] leading-relaxed text-cream/75">
              Connectez-vous pour envoyer une demande de réservation à l&apos;hôte
              en quelques secondes.
            </div>

            <Link
              href={`/connexion?next=${encodeURIComponent(`/espaces/${slug}`)}`}
              className="btn-light mt-4 w-full py-3.5 text-[15px]"
            >
              <LogIn size={16} />
              Se connecter pour réserver
            </Link>

            <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[11px] font-medium text-cream/65">
              <ShieldCheck size={13} className="text-azure-soft" />
              Gratuit · sans engagement
            </p>
          </motion.div>
        )}

        {/* ---------------- Connecté : formulaire de réservation ----------- */}
        {stateKey === "form" && (
          <motion.form
            key="form"
            onSubmit={submit}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease }}
          >
            <div className="mt-5 space-y-2.5">
              {/* Date */}
              <label className="block rounded-2xl border border-white/12 bg-white/[0.06] px-3.5 py-2.5 transition-colors focus-within:border-azure-soft/70 hover:border-white/25">
                <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-azure-soft">
                  <CalendarDays size={12} />
                  Date
                </span>
                <input
                  type="date"
                  required
                  min={today}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  aria-label="Date de réservation"
                  className="mt-1 w-full bg-transparent text-sm font-semibold text-white outline-none [color-scheme:dark]"
                />
              </label>

              {/* Créneau */}
              <label className="relative block rounded-2xl border border-white/12 bg-white/[0.06] px-3.5 py-2.5 transition-colors focus-within:border-azure-soft/70 hover:border-white/25">
                <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-azure-soft">
                  <Clock size={12} />
                  Créneau
                </span>
                <select
                  value={slot}
                  onChange={(e) => setSlot(e.target.value)}
                  aria-label="Créneau horaire"
                  className="mt-1 w-full appearance-none bg-transparent pr-7 text-sm font-semibold text-white outline-none"
                >
                  {SLOTS.map((s) => (
                    <option key={s} value={s} className="text-ink">
                      {s}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={14}
                  className="pointer-events-none absolute bottom-3.5 right-3.5 text-cream/50"
                />
              </label>

              {/* Message optionnel (repliable) */}
              <AnimatePresence initial={false} mode="wait">
                {!showMessage ? (
                  <motion.button
                    key="add-message"
                    type="button"
                    onClick={() => setShowMessage(true)}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2, ease }}
                    className="flex w-full items-center justify-center gap-1.5 rounded-2xl border border-dashed border-white/20 py-2.5 text-xs font-semibold text-cream/70 transition-colors hover:border-white/40 hover:text-white"
                  >
                    <MessageSquarePlus size={14} />
                    Ajouter un message
                  </motion.button>
                ) : (
                  <motion.div
                    key="message-field"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.35, ease }}
                    className="overflow-hidden"
                  >
                    <label className="block rounded-2xl border border-white/12 bg-white/[0.06] px-3.5 py-2.5 transition-colors focus-within:border-azure-soft/70">
                      <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-azure-soft">
                        <MessageSquarePlus size={12} />
                        Message pour l&apos;hôte
                      </span>
                      <textarea
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        autoFocus
                        placeholder="Présentez votre activité, vos besoins…"
                        className="mt-1 w-full resize-none bg-transparent text-sm font-medium text-white outline-none placeholder:text-white/35"
                      />
                    </label>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Erreur API */}
            <AnimatePresence>
              {error && (
                <motion.p
                  key="error"
                  role="alert"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3, ease }}
                  className="mt-3 flex items-start gap-2 rounded-xl bg-red-500/15 px-3.5 py-2.5 text-xs font-semibold leading-relaxed text-red-200 ring-1 ring-red-400/30"
                >
                  <AlertCircle size={14} className="mt-0.5 shrink-0" />
                  {error}
                </motion.p>
              )}
            </AnimatePresence>

            <button
              type="submit"
              disabled={sending}
              className="btn-light mt-5 w-full py-3.5 text-[15px] disabled:pointer-events-none disabled:opacity-70"
            >
              {sending ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Envoi en cours…
                </>
              ) : (
                "Demander une réservation"
              )}
            </button>

            <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[11px] font-medium text-cream/65">
              <ShieldCheck size={13} className="text-azure-soft" />
              Réservation gratuite · Paiement sécurisé
            </p>
          </motion.form>
        )}

        {/* ---------------- Succès ----------------------------------------- */}
        {stateKey === "success" && (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease }}
            className="mt-6 flex flex-col items-center text-center"
          >
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
              className="grid h-14 w-14 place-items-center rounded-full bg-azure text-white shadow-glow"
            >
              <Check size={26} strokeWidth={3} />
            </motion.span>
            <h3 className="mt-4 font-display text-xl font-semibold text-white">
              Demande envoyée&nbsp;!
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-cream/70">
              L&apos;hôte de <span className="font-semibold text-white">{name}</span>{" "}
              vous répond sous 2h en moyenne.
            </p>
            <Link href="/dashboard/pro" className="btn-light mt-5 w-full py-3">
              Suivre mes demandes
              <ArrowRight size={15} />
            </Link>
            <button
              type="button"
              onClick={reset}
              className="mt-3.5 text-xs font-semibold text-cream/60 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              Faire une autre demande
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Contacter l'hôte (raccourci vers la carte hôte + modale) */}
      {stateKey !== "success" && (
        <button
          type="button"
          onClick={contactHost}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-white/25 py-3 text-sm font-semibold text-cream transition-all duration-300 hover:border-white/60 hover:bg-white/5"
        >
          <MessageCircle size={15} />
          Contacter l&apos;hôte d&apos;abord
        </button>
      )}
    </div>
  );
}
