"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  LogIn,
  Mail,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";
import { Mascot } from "@/components/Mascot";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

const DEMO = [
  {
    label: "Admin",
    desc: "Back office complet",
    email: "admin@prolodges.fr",
    password: "Admin123!",
    icon: ShieldCheck,
    accent: true,
  },
  {
    label: "Utilisateur",
    desc: "Professionnelle (Sophie)",
    email: "sophie@prolodges.fr",
    password: "Demo123!",
    icon: UserRound,
    accent: false,
  },
];

const inputCls =
  "w-full rounded-xl border border-line bg-white px-3.5 py-3 pl-11 text-sm text-ink outline-none transition-all placeholder:text-muted/50 focus:border-azure/60 focus:ring-2 focus:ring-azure/15";

function destinationFor(role: string, next: string | null): string {
  if (next && next.startsWith("/")) return next;
  if (role === "admin") return "/admin";
  if (role === "hote") return "/dashboard/hote";
  return "/dashboard/pro";
}

function LoginForm() {
  const router = useRouter();
  const search = useSearchParams();
  const next = search.get("next");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit(creds?: { email: string; password: string }) {
    const payload = creds ?? { email, password };
    if (!payload.email || !payload.password) {
      setError("Renseignez votre email et votre mot de passe.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Connexion impossible.");
      router.push(destinationFor(json.user.role, next));
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Connexion impossible.");
      setLoading(false);
    }
  }

  return (
    <div className="card-surface relative overflow-hidden p-7 sm:p-9">
      <h1 className="font-display text-3xl font-bold text-ink">Connexion</h1>
      <p className="mt-1.5 text-sm text-muted">
        Ravi de vous revoir ! Accédez à votre espace.
      </p>

      {/* demo accounts */}
      <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
        {DEMO.map((d) => (
          <button
            key={d.email}
            type="button"
            disabled={loading}
            onClick={() => {
              setEmail(d.email);
              setPassword(d.password);
              submit({ email: d.email, password: d.password });
            }}
            className={cn(
              "group flex items-center gap-3 rounded-2xl border p-3.5 text-left transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card",
              d.accent
                ? "border-azure/30 bg-azure/5 hover:border-azure/60"
                : "border-line bg-parchment/50 hover:border-steel/50"
            )}
          >
            <span
              className={cn(
                "grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-transform group-hover:scale-105",
                d.accent ? "bg-azure text-white" : "bg-steel/15 text-steel-dark"
              )}
            >
              <d.icon size={18} />
            </span>
            <span className="min-w-0">
              <span className="flex items-center gap-1.5 text-sm font-bold text-ink">
                Démo {d.label}
                <Sparkles size={12} className="text-azure" />
              </span>
              <span className="block truncate text-xs text-muted">{d.desc}</span>
            </span>
          </button>
        ))}
      </div>

      <div className="my-6 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.18em] text-muted/60">
        <span className="h-px flex-1 bg-line" />
        ou avec votre compte
        <span className="h-px flex-1 bg-line" />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
        className="space-y-4"
        noValidate
      >
        <label className="block">
          <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.12em] text-muted">
            Email
          </span>
          <span className="relative block">
            <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted/60" />
            <input
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="vous@exemple.fr"
              className={inputCls}
            />
          </span>
        </label>

        <label className="block">
          <span className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.12em] text-muted">
            Mot de passe
          </span>
          <span className="relative block">
            <KeyRound size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted/60" />
            <input
              type={showPw ? "text" : "password"}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className={cn(inputCls, "pr-11")}
            />
            <button
              type="button"
              onClick={() => setShowPw((s) => !s)}
              aria-label={showPw ? "Masquer le mot de passe" : "Afficher le mot de passe"}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted/60 transition-colors hover:text-ink"
            >
              {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </span>
        </label>

        <AnimatePresence>
          {error && (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="flex items-center gap-2 overflow-hidden rounded-xl bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-700"
            >
              <AlertTriangle size={15} className="shrink-0" />
              {error}
            </motion.p>
          )}
        </AnimatePresence>

        <button type="submit" disabled={loading} className="btn-primary w-full py-3.5 disabled:opacity-60">
          {loading ? <Loader2 size={17} className="animate-spin" /> : <LogIn size={17} />}
          Se connecter
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        Pas encore de compte ?{" "}
        <Link
          href={next ? `/inscription?next=${encodeURIComponent(next)}` : "/inscription"}
          className="font-bold text-azure hover:underline"
        >
          Créer un compte
        </Link>
      </p>
    </div>
  );
}

export function LoginExperience() {
  return (
    <div className="relative overflow-hidden pt-[104px] pb-20">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 top-20 h-[420px] w-[420px] rounded-full bg-azure/10 blur-3xl" />
        <div className="absolute right-0 bottom-0 h-[360px] w-[360px] rounded-full bg-steel/10 blur-3xl" />
      </div>

      <div className="container-px grid items-center gap-12 lg:grid-cols-2">
        {/* brand panel */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease }}
          className="hidden lg:block"
        >
          <div className="relative overflow-hidden rounded-[2.5rem] bg-navy p-12 text-cream">
            <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-azure/20 blur-3xl" />
            <Mascot size={150} track={false} />
            <h2 className="mt-8 font-display text-4xl font-bold leading-tight">
              Votre espace pro
              <br />
              <span className="text-azure-soft">vous attend.</span>
            </h2>
            <p className="mt-4 max-w-sm text-cream/70">
              Retrouvez vos réservations, votre score de matching et vos messages
              en un clic.
            </p>
            <ul className="mt-8 space-y-3 text-sm text-cream/85">
              {[
                "Session sécurisée (cookie httpOnly)",
                "Mots de passe chiffrés (scrypt)",
                "Déconnexion sur tous vos appareils",
              ].map((t) => (
                <li key={t} className="flex items-center gap-2.5">
                  <ShieldCheck size={16} className="shrink-0 text-azure-soft" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* form */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.1 }}
          className="mx-auto w-full max-w-md"
        >
          <Suspense fallback={null}>
            <LoginForm />
          </Suspense>
        </motion.div>
      </div>
    </div>
  );
}
