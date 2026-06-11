"use client";

import Image from "next/image";
import Link from "next/link";
import { createPortal } from "react-dom";
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  Clock,
  Loader2,
  MessageCircle,
  Send,
  ShieldCheck,
  X,
} from "lucide-react";
import type { Host } from "@/lib/data";

const ease = [0.16, 1, 0.3, 1] as const;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function HostCard({ host }: { host: Host }) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // le BookingWidget peut déclencher l'ouverture via un événement global
  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener("prolodges:contact-host", handler);
    return () => window.removeEventListener("prolodges:contact-host", handler);
  }, []);

  function close() {
    setOpen(false);
    triggerRef.current?.focus();
  }

  const stats: { value: string; label: string }[] = [
    { value: String(host.bookings), label: "réservations" },
    { value: `${host.rating.toFixed(1)}/5`, label: "évaluation" },
    { value: `${host.responseRate}%`, label: "taux de réponse" },
  ];

  return (
    <div id="hote" className="scroll-mt-28 rounded-3xl bg-white/95 p-6 shadow-soft ring-1 ring-white/40 sm:p-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        {/* Avatar */}
        <div className="relative shrink-0">
          <div className="relative h-20 w-20 overflow-hidden rounded-2xl ring-2 ring-white shadow-soft">
            <Image
              src={host.avatar}
              alt={host.name}
              fill
              sizes="80px"
              className="object-cover"
            />
          </div>
          <span className="absolute -bottom-1.5 -right-1.5 grid h-7 w-7 place-items-center rounded-full bg-azure text-white ring-2 ring-white">
            <ShieldCheck size={14} />
          </span>
        </div>

        {/* Identity + stats */}
        <div className="min-w-0 flex-1">
          <Link
            href={`/profil/${host.id}`}
            className="font-display text-xl font-semibold text-ink transition-colors hover:text-azure"
          >
            {host.name}
          </Link>
          <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-muted">
            <span>Hôte depuis {host.since}</span>
            <span className="hidden h-1 w-1 rounded-full bg-muted/40 sm:inline-block" />
            <span className="inline-flex items-center gap-1 text-azure">
              <Clock size={12} /> Répond en {host.responseTime}
            </span>
          </div>

          <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-line pt-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <dt className="font-display text-lg font-semibold text-ink tabular-nums">
                  {s.value}
                </dt>
                <dd className="mt-0.5 text-[11px] leading-tight text-muted">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <p className="mt-5 text-[14px] leading-relaxed text-ink/70">{host.bio}</p>

      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className="btn-primary mt-6 w-full sm:w-auto"
      >
        <MessageCircle size={15} />
        Contacter l&apos;hôte
      </button>

      <ContactHostModal host={host} open={open} onClose={close} />
    </div>
  );
}

/* ---------------------------- Modale de contact --------------------------- */

function ContactHostModal({
  host,
  open,
  onClose,
}: {
  host: Host;
  open: boolean;
  onClose: () => void;
}) {
  const [mounted, setMounted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const dialogRef = useRef<HTMLDivElement>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);
  const prefilled = useRef(false);

  useEffect(() => setMounted(true), []);

  // Pré-remplit nom + email depuis la session (une seule fois)
  useEffect(() => {
    if (!open || prefilled.current) return;
    prefilled.current = true;
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && d.user) {
          setName((v) => v || d.user.name);
          setEmail((v) => v || d.user.email);
        }
      })
      .catch(() => {});
  }, [open]);

  // Verrouille le scroll + focus initial
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => firstFieldRef.current?.focus(), 90);
    return () => {
      document.body.style.overflow = prev;
      window.clearTimeout(t);
    };
  }, [open]);

  function handleClose() {
    onClose();
    if (sent) {
      // repart sur un formulaire vierge à la prochaine ouverture
      window.setTimeout(() => {
        setSent(false);
        setMessage("");
        setError(null);
      }, 320);
    }
  }

  // Échap pour fermer + piège à focus raisonnable (Tab cyclique)
  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === "Escape") {
      e.stopPropagation();
      handleClose();
      return;
    }
    if (e.key !== "Tab" || !dialogRef.current) return;
    const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    if (focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    if (name.trim().length < 2) {
      setError("Indiquez votre nom.");
      return;
    }
    if (!EMAIL_RE.test(email.trim())) {
      setError("Cette adresse email ne semble pas valide.");
      return;
    }
    if (message.trim().length < 10) {
      setError("Votre message doit contenir au moins 10 caractères.");
      return;
    }
    setError(null);
    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: `Contact hôte — ${host.name}`,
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
      setError("Impossible d'envoyer le message. Vérifiez votre connexion.");
    } finally {
      setSending(false);
    }
  }

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease }}
          className="fixed inset-0 z-[100] flex items-end justify-center bg-ink/55 p-4 backdrop-blur-sm sm:items-center"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) handleClose();
          }}
          onKeyDown={onKeyDown}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-host-title"
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.4, ease }}
            className="w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-float"
          >
            {/* Header */}
            <div className="flex items-center gap-3 border-b border-line px-6 py-4">
              <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full ring-2 ring-azure-pale">
                <Image src={host.avatar} alt="" fill sizes="44px" className="object-cover" />
              </span>
              <div className="min-w-0 flex-1">
                <h3 id="contact-host-title" className="truncate font-display text-lg font-semibold text-ink">
                  Contacter {host.name}
                </h3>
                <p className="flex items-center gap-1 text-xs text-muted">
                  <Clock size={11} className="text-azure" />
                  Répond en {host.responseTime} en moyenne
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Fermer la fenêtre"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-muted transition-colors hover:border-ink/30 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure/50"
              >
                <X size={16} />
              </button>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              {sent ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4, ease }}
                  className="flex flex-col items-center px-6 py-12 text-center"
                >
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
                    className="grid h-14 w-14 place-items-center rounded-full bg-azure text-white shadow-card"
                  >
                    <Check size={26} strokeWidth={3} />
                  </motion.span>
                  <h4 className="mt-5 font-display text-xl font-semibold text-ink">
                    Message envoyé&nbsp;!
                  </h4>
                  <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-ink/70">
                    {host.name} vous répondra à{" "}
                    <span className="font-semibold text-ink">{email.trim()}</span> — en
                    moyenne sous {host.responseTime}.
                  </p>
                  <button type="button" onClick={handleClose} className="btn-ghost mt-7 px-7">
                    Fermer
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={submit}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease }}
                  className="px-6 py-5"
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="host-contact-name"
                        className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-navy"
                      >
                        Nom
                      </label>
                      <div className="field-shell">
                        <input
                          ref={firstFieldRef}
                          id="host-contact-name"
                          type="text"
                          autoComplete="name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Camille Dupont"
                          className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted/70"
                        />
                      </div>
                    </div>
                    <div>
                      <label
                        htmlFor="host-contact-email"
                        className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-navy"
                      >
                        Email
                      </label>
                      <div className="field-shell">
                        <input
                          id="host-contact-email"
                          type="email"
                          autoComplete="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="vous@exemple.fr"
                          className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted/70"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-4">
                    <label
                      htmlFor="host-contact-message"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-navy"
                    >
                      Message
                    </label>
                    <div className="field-shell">
                      <textarea
                        id="host-contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={`Bonjour ${host.name.split(" ")[0]}, je souhaiterais en savoir plus sur votre espace…`}
                        className="w-full resize-none bg-transparent text-sm leading-relaxed text-ink outline-none placeholder:text-muted/70"
                      />
                    </div>
                  </div>

                  <AnimatePresence>
                    {error && (
                      <motion.p
                        key="error"
                        role="alert"
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.3, ease }}
                        className="mt-3.5 flex items-start gap-2 rounded-xl bg-clay/10 px-3.5 py-2.5 text-xs font-semibold leading-relaxed text-clay ring-1 ring-clay/25"
                      >
                        <AlertCircle size={14} className="mt-0.5 shrink-0" />
                        {error}
                      </motion.p>
                    )}
                  </AnimatePresence>

                  <button
                    type="submit"
                    disabled={sending}
                    className="btn-primary mt-5 w-full disabled:pointer-events-none disabled:opacity-70"
                  >
                    {sending ? (
                      <>
                        <Loader2 size={15} className="animate-spin" />
                        Envoi en cours…
                      </>
                    ) : (
                      <>
                        Envoyer le message
                        <Send size={15} />
                      </>
                    )}
                  </button>

                  <p className="mt-3 text-center text-[11px] leading-relaxed text-muted">
                    Votre message est transmis à l&apos;hôte via la messagerie
                    sécurisée ProLodges.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
