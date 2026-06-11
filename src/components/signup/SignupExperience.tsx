"use client";

import { useId, useMemo, useState, type ComponentType } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  Building2,
  Check,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  MapPin,
  Quote,
  Shield,
  Sparkles,
  Star,
  User,
  UserRound,
} from "lucide-react";
import { Mascot } from "@/components/Mascot";
import { Counter } from "@/components/ui/Counter";
import { activityTypes } from "@/lib/data";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

type Role = "pro" | "host";

type Reassurance = {
  icon: ComponentType<{ size?: number; className?: string }>;
  title: string;
  desc: string;
};

const reassurances: Reassurance[] = [
  {
    icon: BadgeCheck,
    title: "Inscription gratuite",
    desc: "Créez votre profil en 2 minutes, sans carte bancaire.",
  },
  {
    icon: Shield,
    title: "Sans engagement",
    desc: "Réservez ou publiez à votre rythme, résiliez quand vous voulez.",
  },
  {
    icon: Sparkles,
    title: "Matching IA",
    desc: "Notre algorithme vous connecte aux espaces les plus pertinents.",
  },
  {
    icon: Lock,
    title: "Paiement sécurisé",
    desc: "Transactions protégées et chiffrées via Stripe.",
  },
];

const hostSpaceTypes = [
  "Studio Yoga & Pilates",
  "Cabinet de soin",
  "Salle de coaching",
  "Institut beauté",
  "Salle de sport",
  "Espace polyvalent",
];

const proStats: { value: number; suffix?: string; decimals?: number; label: string }[] = [
  { value: 2300, suffix: "+", label: "pros actifs" },
  { value: 1200, suffix: "+", label: "espaces vérifiés" },
  { value: 4.9, decimals: 1, label: "note moyenne" },
];

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

/* -------------------------------------------------------------------------- */
/* Field shells                                                               */
/* -------------------------------------------------------------------------- */

type FieldProps = {
  id: string;
  label: string;
  icon: ComponentType<{ size?: number; className?: string }>;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (v: string) => void;
  error?: string | null;
  autoComplete?: string;
  trailing?: React.ReactNode;
};

function TextField({
  id,
  label,
  icon: Icon,
  type = "text",
  placeholder,
  value,
  onChange,
  error,
  autoComplete,
  trailing,
}: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-semibold text-ink/70">
        {label}
      </label>
      <div
        className={cn(
          "field-shell flex items-center gap-2.5",
          error && "border-clay/60 bg-clay/5 focus-within:border-clay/60"
        )}
      >
        <Icon size={16} className={cn("shrink-0", error ? "text-clay" : "text-muted")} />
        <input
          id={id}
          type={type}
          value={value}
          autoComplete={autoComplete}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-transparent text-sm text-ink placeholder:text-muted/60 focus:outline-none"
        />
        {trailing}
      </div>
      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease }}
            className="mt-1.5 flex items-center gap-1 text-[11px] font-medium text-clay"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

function SelectField({
  id,
  label,
  icon: Icon,
  value,
  onChange,
  options,
  placeholder,
}: {
  id: string;
  label: string;
  icon: ComponentType<{ size?: number; className?: string }>;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  placeholder: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-semibold text-ink/70">
        {label}
      </label>
      <div className="field-shell flex items-center gap-2.5">
        <Icon size={16} className="shrink-0 text-muted" />
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cn(
            "w-full appearance-none bg-transparent text-sm focus:outline-none",
            value ? "text-ink" : "text-muted/60"
          )}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((o) => (
            <option key={o} value={o} className="text-ink">
              {o}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Left branded panel                                                         */
/* -------------------------------------------------------------------------- */

function BrandPanel({ role }: { role: Role }) {
  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-navy text-cream lg:rounded-[2.25rem]">
      {/* decorative glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-azure/25 blur-3xl" />
        <div className="absolute -bottom-28 right-0 h-80 w-80 rounded-full bg-steel/25 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_15%,rgba(127,176,214,0.18),transparent_55%)]" />
        <div className="absolute inset-0 bg-grain opacity-[0.05] mix-blend-overlay" />
      </div>

      <div className="relative flex h-full flex-col p-8 sm:p-10">
        <div className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/10 backdrop-blur">
            <Sparkles size={16} className="text-azure-soft" />
          </span>
          <span className="font-display text-xl font-semibold tracking-tight">ProLodges</span>
        </div>

        <div className="relative mt-2 flex justify-center lg:mt-0">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.15 }}
            className="hidden lg:block"
          >
            <Mascot size={150} track={false} />
          </motion.div>
        </div>

        <div className="mt-6 lg:mt-2">
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.1 }}
            className="font-display text-3xl font-semibold leading-[1.05] sm:text-4xl"
          >
            Rejoignez{" "}
            <span className="bg-gradient-to-r from-azure-soft via-azure-pale to-azure-soft bg-[length:200%_auto] bg-clip-text text-transparent animate-gradient-pan">
              ProLodges
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.2 }}
            className="mt-3 max-w-sm text-sm leading-relaxed text-cream/70"
          >
            {role === "pro"
              ? "Trouvez l'espace pro qui vous ressemble et lancez votre activité, sans bail ni frais fixes."
              : "Monétisez votre espace en quelques clics et connectez-vous aux pros qualifiés près de chez vous."}
          </motion.p>
        </div>

        {/* reassurance bullets */}
        <ul className="mt-7 space-y-3.5">
          {reassurances.map((r, i) => (
            <motion.li
              key={r.title}
              initial={{ opacity: 0, x: -14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, ease, delay: 0.3 + i * 0.08 }}
              className="flex items-start gap-3"
            >
              <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-white/10 text-azure-soft ring-1 ring-white/10">
                <r.icon size={15} />
              </span>
              <span>
                <span className="block text-sm font-semibold text-cream">{r.title}</span>
                <span className="block text-[12px] leading-snug text-cream/55">{r.desc}</span>
              </span>
            </motion.li>
          ))}
        </ul>

        {/* testimonial */}
        <motion.figure
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.65 }}
          className="mt-auto rounded-2xl bg-white/[0.07] p-5 ring-1 ring-white/10 backdrop-blur"
        >
          <Quote size={20} className="text-azure-soft/70" />
          <blockquote className="mt-2 text-[13px] leading-relaxed text-cream/85">
            « En une semaine, j&apos;avais réservé mon premier studio et accueilli mes
            premières clientes. ProLodges a tout changé pour mon activité. »
          </blockquote>
          <figcaption className="mt-4 flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://i.pravatar.cc/80?img=32"
              alt="Sophie M."
              className="h-9 w-9 rounded-full object-cover ring-2 ring-white/20"
            />
            <span className="leading-tight">
              <span className="block text-sm font-semibold text-cream">Sophie M.</span>
              <span className="block text-[11px] text-cream/55">Coach de vie · Paris</span>
            </span>
            <span className="ml-auto flex items-center gap-1 text-xs font-bold text-cream">
              <Star size={13} className="text-star" fill="currentColor" /> 4.9
            </span>
          </figcaption>
        </motion.figure>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Role toggle                                                                */
/* -------------------------------------------------------------------------- */

function RoleToggle({ role, onChange }: { role: Role; onChange: (r: Role) => void }) {
  const items: { id: Role; label: string; icon: ComponentType<{ size?: number; className?: string }> }[] =
    [
      { id: "pro", label: "Je suis un Pro", icon: UserRound },
      { id: "host", label: "Je suis un Hôte", icon: Building2 },
    ];
  return (
    <div className="relative grid grid-cols-2 gap-1 rounded-full bg-parchment/80 p-1 ring-1 ring-line">
      {items.map((it) => {
        const active = role === it.id;
        return (
          <button
            key={it.id}
            type="button"
            onClick={() => onChange(it.id)}
            className={cn(
              "relative z-10 flex items-center justify-center gap-2 rounded-full py-2.5 text-sm font-semibold transition-colors",
              active ? "text-cream" : "text-ink/60 hover:text-ink"
            )}
          >
            {active && (
              <motion.span
                layoutId="role-pill"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                className="absolute inset-0 -z-10 rounded-full bg-navy shadow-soft"
              />
            )}
            <it.icon size={16} />
            {it.label}
          </button>
        );
      })}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Success state                                                              */
/* -------------------------------------------------------------------------- */

function SuccessCard({ name, role }: { name: string; role: Role }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, ease }}
      className="flex flex-col items-center px-6 py-12 text-center sm:px-10"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
        className="relative grid h-20 w-20 place-items-center rounded-full bg-azure/12 text-azure"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-azure/10" />
        <motion.span
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 16, delay: 0.25 }}
        >
          <Check size={36} strokeWidth={3} />
        </motion.span>
      </motion.div>

      <h2 className="mt-6 font-display text-3xl font-semibold text-ink">
        Bienvenue{name ? `, ${name.split(" ")[0]}` : ""} !
      </h2>
      <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
        Votre compte {role === "pro" ? "professionnel" : "hôte"} ProLodges est créé
        et votre session est ouverte. Configurons maintenant votre profil.
      </p>

      <div className="mt-8 flex w-full max-w-xs flex-col gap-2.5">
        <Link
          href={role === "pro" ? "/dashboard/pro" : "/dashboard/hote"}
          className="btn-accent w-full py-3"
        >
          Accéder à mon espace
          <ArrowRight size={16} />
        </Link>
        <Link href="/espaces" className="btn-ghost w-full py-3">
          Explorer les espaces
        </Link>
      </div>

      <div className="mt-8 flex items-center gap-2 text-[11px] font-medium text-muted">
        <span className="h-1.5 w-1.5 rounded-full bg-azure" />
        Étape 1 sur 3 · Compte créé
      </div>
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/* Main                                                                       */
/* -------------------------------------------------------------------------- */

export function SignupExperience() {
  const uid = useId();
  const router = useRouter();
  const search = useSearchParams();
  const [role, setRole] = useState<Role>("pro");
  const [submitted, setSubmitted] = useState(false);
  const [showPwd, setShowPwd] = useState(false);
  const [touched, setTouched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    city: "",
    metier: "",
  });

  const set = (key: keyof typeof form) => (v: string) =>
    setForm((f) => ({ ...f, [key]: v }));

  const errors = useMemo(() => {
    const e: Partial<Record<keyof typeof form, string>> = {};
    if (!form.name.trim()) e.name = "Indiquez votre nom complet.";
    if (!form.email.trim()) e.email = "L'email est requis.";
    else if (!isValidEmail(form.email)) e.email = "Cet email ne semble pas valide.";
    if (form.password.length < 8) e.password = "Au moins 8 caractères.";
    else if (!/[a-zA-Z]/.test(form.password) || !/[0-9]/.test(form.password))
      e.password = "Ajoutez au moins une lettre et un chiffre.";
    if (!form.city.trim()) e.city = "Indiquez votre ville.";
    if (!form.metier) e.metier = "Sélectionnez une option.";
    return e;
  }, [form]);

  const pwdStrength = useMemo(() => {
    let score = 0;
    if (form.password.length >= 8) score++;
    if (/[A-Z]/.test(form.password)) score++;
    if (/\d/.test(form.password)) score++;
    if (/[^A-Za-z0-9]/.test(form.password)) score++;
    return score;
  }, [form.password]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    setServerError(null);
    if (Object.keys(errors).length > 0) return;
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password,
          role: role === "host" ? "hote" : "pro",
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Inscription impossible.");
      setSubmitted(true);
      router.refresh(); // refresh server components so the session is picked up
    } catch (err) {
      setServerError(
        err instanceof Error ? err.message : "Inscription impossible. Réessayez."
      );
    } finally {
      setLoading(false);
    }
  };

  const nextParam = search.get("next");

  return (
    <section className="relative overflow-hidden pb-20 pt-28 sm:pt-32 lg:pb-28">
      {/* page background decoration */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 top-0 h-[460px] w-[460px] rounded-full bg-azure/10 blur-3xl" />
        <div className="absolute right-0 top-60 h-[380px] w-[380px] rounded-full bg-steel/10 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_0%,rgba(61,132,186,0.06),transparent_55%)]" />
      </div>

      <div className="container-px">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="mx-auto mb-8 max-w-md text-center lg:hidden"
        >
          <span className="eyebrow">Créer un compte</span>
          <h1 className="mt-2 font-display text-3xl font-semibold text-ink">
            Rejoignez ProLodges
          </h1>
        </motion.div>

        <div className="mx-auto grid max-w-5xl items-stretch gap-6 lg:grid-cols-[0.92fr_1.08fr] lg:gap-8">
          {/* LEFT — branded panel */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease }}
          >
            <BrandPanel role={role} />
          </motion.div>

          {/* RIGHT — form card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.05 }}
            className="card-surface relative overflow-hidden p-6 sm:p-8 lg:p-9"
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <SuccessCard key="success" name={form.name} role={role} />
              ) : (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35, ease }}
                >
                  <div className="mb-5 hidden items-center justify-between lg:flex">
                    <div>
                      <span className="eyebrow">Inscription · gratuite</span>
                      <h1 className="mt-1.5 font-display text-2xl font-semibold text-ink">
                        Créer mon compte
                      </h1>
                    </div>
                    <span className="rounded-full bg-azure/10 px-3 py-1 text-[11px] font-bold text-azure">
                      2 min
                    </span>
                  </div>

                  <RoleToggle role={role} onChange={setRole} />

                  <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                    <TextField
                      id={`${uid}-name`}
                      label="Nom complet"
                      icon={User}
                      placeholder="Camille Durand"
                      value={form.name}
                      onChange={set("name")}
                      autoComplete="name"
                      error={touched ? errors.name : null}
                    />

                    <TextField
                      id={`${uid}-email`}
                      label="Email professionnel"
                      icon={Mail}
                      type="email"
                      placeholder="vous@exemple.fr"
                      value={form.email}
                      onChange={set("email")}
                      autoComplete="email"
                      error={touched ? errors.email : null}
                    />

                    <div>
                      <TextField
                        id={`${uid}-pwd`}
                        label="Mot de passe"
                        icon={Lock}
                        type={showPwd ? "text" : "password"}
                        placeholder="8 caractères minimum"
                        value={form.password}
                        onChange={set("password")}
                        autoComplete="new-password"
                        error={touched ? errors.password : null}
                        trailing={
                          <button
                            type="button"
                            onClick={() => setShowPwd((s) => !s)}
                            className="shrink-0 text-muted transition-colors hover:text-ink"
                            aria-label={showPwd ? "Masquer" : "Afficher"}
                          >
                            {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                          </button>
                        }
                      />
                      {/* strength meter */}
                      <AnimatePresence>
                        {form.password.length > 0 && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25, ease }}
                            className="mt-2 flex items-center gap-1.5"
                          >
                            {[0, 1, 2, 3].map((i) => (
                              <span
                                key={i}
                                className={cn(
                                  "h-1 flex-1 rounded-full transition-colors duration-300",
                                  i < pwdStrength
                                    ? pwdStrength <= 1
                                      ? "bg-clay"
                                      : pwdStrength === 2
                                        ? "bg-star"
                                        : "bg-azure"
                                    : "bg-ink/10"
                                )}
                              />
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <TextField
                        id={`${uid}-city`}
                        label="Ville"
                        icon={MapPin}
                        placeholder="Montpellier"
                        value={form.city}
                        onChange={set("city")}
                        autoComplete="address-level2"
                        error={touched ? errors.city : null}
                      />
                      <SelectField
                        id={`${uid}-metier`}
                        label={role === "pro" ? "Profession" : "Type d'espace"}
                        icon={role === "pro" ? UserRound : Building2}
                        value={form.metier}
                        onChange={set("metier")}
                        options={role === "pro" ? activityTypes : hostSpaceTypes}
                        placeholder={role === "pro" ? "Votre métier" : "Votre espace"}
                      />
                    </div>
                    {touched && errors.metier && (
                      <p className="-mt-2 text-[11px] font-medium text-clay">{errors.metier}</p>
                    )}

                    <AnimatePresence>
                      {serverError && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="flex items-center gap-2 overflow-hidden rounded-xl bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-700"
                        >
                          <AlertTriangle size={15} className="shrink-0" />
                          {serverError}
                        </motion.p>
                      )}
                    </AnimatePresence>

                    <motion.button
                      type="submit"
                      disabled={loading}
                      whileHover={{ y: -2 }}
                      whileTap={{ y: 0, scale: 0.99 }}
                      className="btn-accent group w-full py-3.5 text-[15px] disabled:opacity-60"
                    >
                      {loading ? (
                        <Loader2 size={17} className="animate-spin" />
                      ) : (
                        <>
                          Créer mon compte
                          <ArrowRight
                            size={17}
                            className="transition-transform duration-300 group-hover:translate-x-0.5"
                          />
                        </>
                      )}
                    </motion.button>

                    <p className="text-center text-[11px] leading-relaxed text-muted">
                      En créant un compte, vous acceptez nos{" "}
                      <Link
                        href={role === "host" ? "/cgu-hotes" : "/cgu-professionnels"}
                        className="font-semibold text-ink/70 underline decoration-line hover:text-azure"
                      >
                        CGU
                      </Link>{" "}
                      et notre{" "}
                      <Link
                        href="/confidentialite"
                        className="font-semibold text-ink/70 underline decoration-line hover:text-azure"
                      >
                        politique de confidentialité
                      </Link>
                      .
                    </p>
                  </form>

                  {/* divider */}
                  <div className="my-5 flex items-center gap-3">
                    <span className="h-px flex-1 bg-line" />
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                      ou
                    </span>
                    <span className="h-px flex-1 bg-line" />
                  </div>

                  {/* social */}
                  <div className="grid grid-cols-2 gap-3">
                    <SocialButton provider="google" />
                    <SocialButton provider="apple" />
                  </div>

                  <p className="mt-6 text-center text-sm text-muted">
                    Déjà inscrit ?{" "}
                    <Link
                      href={
                        nextParam
                          ? `/connexion?next=${encodeURIComponent(nextParam)}`
                          : "/connexion"
                      }
                      className="font-semibold text-azure underline-offset-2 hover:underline"
                    >
                      Se connecter
                    </Link>
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* trust strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.4 }}
          className="mx-auto mt-10 flex max-w-5xl flex-wrap items-center justify-center gap-x-10 gap-y-4 rounded-2xl border border-line bg-white/50 px-6 py-5 backdrop-blur"
        >
          {proStats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-display text-2xl font-semibold text-ink">
                <Counter value={s.value} decimals={s.decimals ?? 0} suffix={s.suffix ?? ""} />
              </div>
              <div className="text-[11px] font-medium uppercase tracking-wide text-muted">
                {s.label}
              </div>
            </div>
          ))}
          <div className="flex items-center gap-2 text-xs font-medium text-muted">
            <Lock size={14} className="text-azure" />
            Données chiffrées · RGPD
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Social button                                                              */
/* -------------------------------------------------------------------------- */

function SocialButton({ provider }: { provider: "google" | "apple" }) {
  const label = provider === "google" ? "Google" : "Apple";
  const [hint, setHint] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        setHint(true);
        window.setTimeout(() => setHint(false), 2400);
      }}
      title="Bientôt disponible"
      className="group relative inline-flex items-center justify-center gap-2 rounded-full border border-line bg-white px-4 py-3 text-sm font-semibold text-ink shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-navy/30 hover:shadow-card"
    >
      {provider === "google" ? <GoogleIcon /> : <AppleIcon />}
      {hint ? <span className="text-[11px] text-muted">Bientôt !</span> : label}
    </button>
  );
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" width={17} height={17} aria-hidden className="shrink-0">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1Z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84Z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.06l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38Z"
      />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" width={17} height={17} aria-hidden className="shrink-0 fill-ink">
      <path d="M17.05 12.54c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.71-3.18-1.73-1.35-.14-2.64.79-3.32.79-.69 0-1.74-.77-2.86-.75-1.47.02-2.83.86-3.59 2.17-1.53 2.66-.39 6.6 1.1 8.76.73 1.06 1.6 2.25 2.73 2.2 1.1-.04 1.51-.71 2.84-.71 1.32 0 1.69.71 2.85.69 1.18-.02 1.92-1.08 2.64-2.14.83-1.23 1.18-2.42 1.2-2.48-.03-.01-2.3-.88-2.32-3.5ZM14.88 5.9c.6-.73 1.01-1.74.9-2.75-.87.04-1.92.58-2.55 1.31-.56.64-1.05 1.67-.92 2.65.97.08 1.96-.49 2.57-1.21Z" />
    </svg>
  );
}
