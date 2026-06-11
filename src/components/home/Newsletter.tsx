"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BellRing, Check, Loader2, Mail } from "lucide-react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function subscribe(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Inscription impossible.");
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Inscription impossible.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="container-px">
        <div className="relative overflow-hidden rounded-[2.25rem] border border-line bg-gradient-to-br from-parchment to-sand px-6 py-12 sm:px-14 sm:py-14">
          <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-azure/10 blur-3xl" />
          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1.5 text-xs font-bold text-navy shadow-soft">
                <BellRing size={14} className="text-azure" /> Alertes personnalisées
              </span>
              <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
                Nouvelles disponibilités <span className="text-azure">chaque semaine</span>
              </h2>
              <p className="mt-3 text-muted">
                Alertes personnalisées selon votre ville et votre profession.
              </p>
            </div>

            <div className="w-full max-w-md">
              <form
                onSubmit={subscribe}
                className="flex w-full items-center gap-2 rounded-full border border-line bg-white p-1.5 shadow-soft"
              >
                <div className="flex flex-1 items-center gap-2 pl-3">
                  <Mail size={18} className="text-muted" />
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={sent}
                    placeholder="votre@email.com"
                    className="w-full bg-transparent py-2.5 text-sm text-ink outline-none placeholder:text-muted/60"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading || sent}
                  className="btn-primary shrink-0 px-6 disabled:opacity-70"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {sent ? (
                      <motion.span
                        key="ok"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex items-center gap-1.5"
                      >
                        <Check size={16} strokeWidth={3} /> Inscrit !
                      </motion.span>
                    ) : loading ? (
                      <motion.span key="load" className="flex items-center">
                        <Loader2 size={16} className="animate-spin" />
                      </motion.span>
                    ) : (
                      <motion.span key="go" exit={{ opacity: 0 }}>
                        Je m&apos;inscris
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </form>
              <AnimatePresence>
                {error && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-2 overflow-hidden pl-4 text-xs font-medium text-clay"
                  >
                    {error}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
