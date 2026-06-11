"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, Check, ChevronDown, Loader2, Send } from "lucide-react";

const EASE = [0.16, 1, 0.3, 1] as const;

const SUBJECTS = [
  "Question générale",
  "Problème de réservation",
  "Devenir Hôte",
  "Presse",
  "Autre",
] as const;

type FieldKey = "name" | "email" | "subject" | "message";
type FieldErrors = Partial<Record<FieldKey, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [apiError, setApiError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  function validate(): FieldErrors {
    const next: FieldErrors = {};
    if (!name.trim()) next.name = "Veuillez indiquer votre nom.";
    if (!email.trim()) next.email = "Veuillez indiquer votre adresse email.";
    else if (!EMAIL_RE.test(email.trim()))
      next.email = "Cette adresse email ne semble pas valide.";
    if (!subject) next.subject = "Veuillez choisir un sujet.";
    if (!message.trim()) next.message = "Veuillez écrire votre message.";
    else if (message.trim().length < 20)
      next.message = "Votre message doit contenir au moins 20 caractères.";
    return next;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setApiError(null);
    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject,
          message: message.trim(),
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) {
        // inclut le message 429 « Trop de messages envoyés… » renvoyé par l'API
        setApiError(data?.error ?? "Une erreur est survenue. Veuillez réessayer.");
        return;
      }
      setSent(true);
    } catch {
      setApiError("Impossible d'envoyer le message. Vérifiez votre connexion.");
    } finally {
      setSending(false);
    }
  }

  function resetForm() {
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
    setErrors({});
    setApiError(null);
    setSent(false);
  }

  const shell = (key: FieldKey) =>
    `field-shell ${errors[key] ? "border-clay/70 bg-clay/5" : ""}`;

  const fieldError = (key: FieldKey) =>
    errors[key] ? (
      <p className="mt-1.5 text-xs font-semibold text-clay">{errors[key]}</p>
    ) : null;

  return (
    <div className="card-surface overflow-hidden p-6 sm:p-8">
      <AnimatePresence mode="wait" initial={false}>
        {sent ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="flex flex-col items-center justify-center px-2 py-14 text-center sm:py-20"
          >
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 18,
                delay: 0.15,
              }}
              className="grid h-16 w-16 place-items-center rounded-full bg-azure text-white shadow-card"
            >
              <Check className="h-8 w-8" strokeWidth={3} />
            </motion.span>
            <motion.h3
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE, delay: 0.3 }}
              className="mt-6 font-display text-2xl font-semibold text-ink"
            >
              Message envoyé&nbsp;!
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE, delay: 0.4 }}
              className="mt-2 max-w-sm text-sm leading-relaxed text-ink/70"
            >
              Merci {name.trim()}. Notre équipe vous répondra sous 24&nbsp;h
              ouvrées à l&rsquo;adresse{" "}
              <span className="font-semibold text-ink">{email.trim()}</span>.
            </motion.p>
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.55 }}
              type="button"
              onClick={resetForm}
              className="btn-ghost mt-8"
            >
              Envoyer un autre message
            </motion.button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            noValidate
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <h2 className="font-display text-xl font-semibold text-ink sm:text-2xl">
              Envoyez-nous un message
            </h2>
            <p className="mt-1.5 text-sm text-muted">
              Tous les champs sont requis. Réponse sous 24&nbsp;h ouvrées.
            </p>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {/* Nom */}
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-navy"
                >
                  Nom
                </label>
                <div className={shell("name")}>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Camille Dupont"
                    className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted/70"
                  />
                </div>
                {fieldError("name")}
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-navy"
                >
                  Email
                </label>
                <div className={shell("email")}>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="vous@exemple.fr"
                    className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted/70"
                  />
                </div>
                {fieldError("email")}
              </div>
            </div>

            {/* Sujet */}
            <div className="mt-5">
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-navy"
              >
                Sujet
              </label>
              <div className={`${shell("subject")} relative`}>
                <select
                  id="contact-subject"
                  name="subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className={`w-full appearance-none bg-transparent pr-8 text-sm outline-none ${
                    subject ? "text-ink" : "text-muted/70"
                  }`}
                >
                  <option value="" disabled>
                    Sélectionnez un sujet
                  </option>
                  {SUBJECTS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              </div>
              {fieldError("subject")}
            </div>

            {/* Message */}
            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-navy"
              >
                Message
              </label>
              <div className={shell("message")}>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Décrivez votre demande : nous reviendrons vers vous avec une réponse précise."
                  className="w-full resize-y bg-transparent text-sm leading-relaxed text-ink outline-none placeholder:text-muted/70"
                />
              </div>
              {fieldError("message")}
            </div>

            {/* Erreur renvoyée par l'API (validation serveur, 429…) */}
            <AnimatePresence>
              {apiError && (
                <motion.p
                  key="api-error"
                  role="alert"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="mt-5 flex items-start gap-2 rounded-xl bg-clay/10 px-4 py-3 text-[13px] font-semibold leading-relaxed text-clay ring-1 ring-clay/25"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  {apiError}
                </motion.p>
              )}
            </AnimatePresence>

            <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs leading-relaxed text-muted">
                Vos données ne servent qu&rsquo;à traiter votre demande,
                conformément à notre politique de confidentialité.
              </p>
              <motion.button
                type="submit"
                disabled={sending}
                whileTap={{ scale: 0.97 }}
                className="btn-primary shrink-0 disabled:pointer-events-none disabled:opacity-70"
              >
                {sending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Envoi en cours…
                  </>
                ) : (
                  <>
                    Envoyer le message
                    <Send className="h-4 w-4" />
                  </>
                )}
              </motion.button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
