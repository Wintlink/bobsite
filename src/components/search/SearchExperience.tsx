"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpDown,
  Bell,
  BellRing,
  Briefcase,
  Calendar,
  Check,
  ChevronDown,
  LayoutGrid,
  Mail,
  MapPin,
  Map as MapIcon,
  SearchX,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { activityTypes, type Space } from "@/lib/data";
import { SpaceCard } from "@/components/SpaceCard";
import { RatingStars } from "@/components/ui/RatingStars";
import { cn } from "@/lib/utils";
import {
  FiltersDrawer,
  BUDGET_MAX,
  SURFACE_MIN,
  SURFACE_MAX,
  CAPACITY_MAX,
  type SearchFilters,
} from "@/components/search/FiltersDrawer";

const MapView = dynamic(() => import("@/components/search/LeafletMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-azure-pale/30">
      <span className="flex items-center gap-2 text-sm font-semibold text-steel">
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-steel/30 border-t-steel" />
        Chargement de la carte…
      </span>
    </div>
  ),
});

const ease = [0.16, 1, 0.3, 1] as const;

type View = "map" | "list";
type MenuKey = "profession" | "ville" | "quand" | "tri";
type SortKey = "pertinence" | "prix-asc" | "prix-desc" | "note";

const sortOptions: { key: SortKey; label: string }[] = [
  { key: "pertinence", label: "Pertinence" },
  { key: "prix-asc", label: "Prix croissant" },
  { key: "prix-desc", label: "Prix décroissant" },
  { key: "note", label: "Note" },
];

const sortLabels: Record<SortKey, string> = {
  pertinence: "pertinence",
  "prix-asc": "prix croissant",
  "prix-desc": "prix décroissant",
  note: "note",
};

export type InitialSearchParams = {
  profession?: string;
  ville?: string;
  quand?: string;
  budget?: string;
  surface?: string;
  capacite?: string;
  tri?: string;
};

/* --------------------------------- helpers -------------------------------- */
const normalize = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

/** Lenient match: "yoga" → "Yoga & Pilates", "sophrologue" → "Sophrologie". */
function resolveOption(term: string, options: string[]): string | null {
  const t = normalize(term);
  if (!t) return null;
  return (
    options.find((o) => normalize(o) === t) ??
    options.find((o) => normalize(o).includes(t) || t.includes(normalize(o))) ??
    options.find((o) => normalize(o).slice(0, 5) === t.slice(0, 5)) ??
    null
  );
}

function clampInt(
  raw: string | undefined,
  min: number,
  max: number,
  fallback: number
): number {
  if (!raw) return fallback;
  const n = Number(raw);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, Math.round(n)));
}

function formatDateFr(iso: string): string {
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("fr-FR", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

/* ----------------------------- Dropdown popover ---------------------------- */
function Dropdown({
  open,
  onToggle,
  onClose,
  buttonClassName,
  buttonAriaLabel,
  buttonContent,
  panelClassName,
  children,
}: {
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
  buttonClassName: string;
  buttonAriaLabel?: string;
  buttonContent: React.ReactNode;
  panelClassName?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={buttonAriaLabel}
        className={buttonClassName}
      >
        {buttonContent}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            transition={{ duration: 0.22, ease }}
            className={cn(
              "absolute left-0 top-[calc(100%+10px)] z-50 min-w-[230px] origin-top rounded-2xl border border-line/80 bg-white p-1.5 shadow-card",
              panelClassName
            )}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MenuItem({
  label,
  selected,
  onClick,
}: {
  label: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={cn(
        "flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2 text-left text-sm transition-colors",
        selected
          ? "bg-azure-pale/40 font-semibold text-ink"
          : "text-navy/80 hover:bg-parchment/70 hover:text-ink"
      )}
    >
      {label}
      {selected && <Check size={14} className="shrink-0 text-azure" />}
    </button>
  );
}

/* ----------------------------- Compact result card ------------------------- */
function ResultCard({
  space,
  active,
  onHover,
}: {
  space: Space;
  active: boolean;
  onHover: (slug: string | null) => void;
}) {
  return (
    <Link
      href={`/espaces/${space.slug}`}
      onMouseEnter={() => onHover(space.slug)}
      onMouseLeave={() => onHover(null)}
      className={cn(
        "group flex gap-4 rounded-3xl bg-white p-3 ring-1 transition-all duration-300",
        active
          ? "shadow-card ring-azure/50"
          : "shadow-soft ring-line/70 hover:-translate-y-0.5 hover:shadow-card hover:ring-azure/30"
      )}
    >
      <div className="relative h-[116px] w-[132px] shrink-0 overflow-hidden rounded-2xl">
        <Image
          src={space.cover}
          alt={space.name}
          fill
          sizes="132px"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
        />
        <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-navy backdrop-blur">
          {space.category}
        </span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col py-0.5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="truncate font-display text-lg font-semibold leading-tight text-ink">
            {space.name}
          </h3>
          <span className="flex shrink-0 items-center gap-1 rounded-full bg-azure-pale/60 px-2 py-1 text-[11px] font-bold text-azure">
            <span className="h-1.5 w-1.5 rounded-full bg-azure" />
            {space.match}%
          </span>
        </div>

        <div className="mt-1 flex items-center gap-1 text-xs text-muted">
          <MapPin size={12} className="text-steel" />
          {space.city} · {space.district}
        </div>

        <div className="mt-1.5">
          <RatingStars
            value={space.rating}
            reviews={space.reviews}
            size={12}
            className="text-ink"
          />
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-x-2.5 gap-y-1 pt-2 text-[11px] text-muted">
          {([
            [space.price.hour, "heure"],
            [space.price.day, "journée"],
            [space.price.month, "mois"],
          ] as [number, string][]).map(([v, unit], i) => (
            <span key={unit} className="flex items-center gap-2.5">
              <span>
                <span className="font-bold tabular-nums text-ink">{v}€</span>{" "}
                {unit}
              </span>
              {i < 2 && <span className="text-line">·</span>}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}

/* -------------------------------- Empty state ------------------------------ */
function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease }}
      className="card-surface flex flex-col items-center gap-3 px-8 py-14 text-center"
    >
      <span className="grid h-14 w-14 place-items-center rounded-full bg-azure-pale/50 text-azure">
        <SearchX size={26} />
      </span>
      <h3 className="font-display text-xl font-semibold text-ink">
        Aucun espace ne correspond
      </h3>
      <p className="max-w-sm text-sm leading-relaxed text-muted">
        Essayez d&apos;élargir vos critères&nbsp;: retirez un filtre, changez de
        ville ou augmentez votre budget pour découvrir plus d&apos;espaces.
      </p>
      <button type="button" onClick={onReset} className="btn-accent mt-2 px-5 py-2.5">
        Réinitialiser les filtres
      </button>
    </motion.div>
  );
}

/* ------------------------------- Alert modal ------------------------------- */
function AlertModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [email, setEmail] = useState("");
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Reset the modal each time it opens
  useEffect(() => {
    if (open) {
      setDone(false);
      setError(null);
      setSending(false);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError(null);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) {
        setError(data?.error ?? "Une erreur est survenue. Réessayez.");
        setSending(false);
        return;
      }
      setDone(true);
    } catch {
      setError("Impossible de contacter le serveur. Réessayez.");
      setSending(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="alert-backdrop"
            className="fixed inset-0 z-[80] bg-ink/45 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          />
          <motion.div
            key="alert-modal"
            className="fixed inset-0 z-[90] grid place-items-center overflow-y-auto px-5 py-8"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="alert-title"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.35, ease }}
              className="card-surface relative w-full max-w-md p-7"
            >
              <button
                type="button"
                onClick={onClose}
                className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-line bg-white text-ink transition-colors hover:bg-navy hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure/50"
                aria-label="Fermer"
              >
                <X size={16} />
              </button>

              <AnimatePresence mode="wait" initial={false}>
                {done ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3, ease }}
                    className="flex flex-col items-center py-3 text-center"
                  >
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{
                        type: "spring",
                        stiffness: 320,
                        damping: 18,
                        delay: 0.05,
                      }}
                      className="grid h-14 w-14 place-items-center rounded-full bg-azure text-white shadow-glow"
                    >
                      <BellRing size={24} />
                    </motion.span>
                    <h2
                      id="alert-title"
                      className="mt-4 font-display text-2xl font-bold text-ink"
                    >
                      Alerte créée&nbsp;!
                    </h2>
                    <p className="mt-1.5 text-sm text-muted">
                      Vous serez notifié des nouveaux espaces.
                    </p>
                    <button
                      type="button"
                      onClick={onClose}
                      className="btn-primary mt-5 px-7 py-2.5"
                    >
                      Fermer
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25, ease }}
                  >
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-azure-pale/50 text-azure">
                      <Bell size={22} />
                    </span>
                    <h2
                      id="alert-title"
                      className="mt-4 font-display text-2xl font-bold text-ink"
                    >
                      Créer une alerte
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      Recevez un email dès qu&apos;un nouvel espace correspondant
                      à votre recherche est publié.
                    </p>

                    <form onSubmit={submit} className="mt-5">
                      <label className="field-shell flex items-center gap-3">
                        <Mail size={16} className="shrink-0 text-steel" />
                        <span className="sr-only">Votre adresse email</span>
                        <input
                          type="email"
                          required
                          autoFocus
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="vous@exemple.fr"
                          className="w-full bg-transparent text-sm font-medium text-ink outline-none placeholder:text-muted/60"
                        />
                      </label>

                      <AnimatePresence>
                        {error && (
                          <motion.p
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            role="alert"
                            className="mt-2.5 text-[13px] font-semibold text-clay"
                          >
                            {error}
                          </motion.p>
                        )}
                      </AnimatePresence>

                      <button
                        type="submit"
                        disabled={sending}
                        className="btn-accent mt-4 w-full py-3 disabled:pointer-events-none disabled:opacity-60"
                      >
                        {sending ? "Création en cours…" : "Créer mon alerte"}
                      </button>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

/* ----------------------------- Main experience ----------------------------- */
export function SearchExperience({
  spaces,
  initialParams,
}: {
  spaces: Space[];
  initialParams?: InitialSearchParams;
}) {
  const router = useRouter();
  const pathname = usePathname();

  /* ------------------------------ UI state ------------------------------ */
  const [view, setView] = useState<View>("map");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [alertOpen, setAlertOpen] = useState(false);
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);

  const cities = useMemo(
    () =>
      Array.from(new Set(spaces.map((s) => s.city))).sort((a, b) =>
        a.localeCompare(b, "fr")
      ),
    [spaces]
  );

  /* ---------------------- filters, seeded from the URL ------------------- */
  const [categories, setCategories] = useState<string[]>(() => {
    const raw = initialParams?.profession ?? "";
    if (!raw) return [];
    const resolved = raw
      .split(",")
      .map((part) => resolveOption(part, activityTypes))
      .filter((c): c is string => c !== null);
    return Array.from(new Set(resolved));
  });
  const [city, setCity] = useState<string | null>(() =>
    resolveOption(
      initialParams?.ville ?? "",
      Array.from(new Set(spaces.map((s) => s.city)))
    )
  );
  const [date, setDate] = useState<string>(() =>
    /^\d{4}-\d{2}-\d{2}$/.test(initialParams?.quand ?? "")
      ? (initialParams!.quand as string)
      : ""
  );
  const [budget, setBudget] = useState<number>(() =>
    clampInt(initialParams?.budget, 0, BUDGET_MAX, BUDGET_MAX)
  );
  const [minSurface, setMinSurface] = useState<number>(() =>
    clampInt(initialParams?.surface, SURFACE_MIN, SURFACE_MAX, SURFACE_MIN)
  );
  const [minCapacity, setMinCapacity] = useState<number>(() =>
    clampInt(initialParams?.capacite, 1, CAPACITY_MAX, 1)
  );
  const [sort, setSort] = useState<SortKey>(() =>
    sortOptions.some((o) => o.key === initialParams?.tri)
      ? (initialParams!.tri as SortKey)
      : "pertinence"
  );

  const closeMenu = useCallback(() => setOpenMenu(null), []);
  const toggleMenu = (key: MenuKey) =>
    setOpenMenu((cur) => (cur === key ? null : key));

  /* ------------------------------ filtering ------------------------------ */
  const filtered = useMemo(() => {
    const list = spaces.filter(
      (s) =>
        (categories.length === 0 || categories.includes(s.category)) &&
        (!city || s.city === city) &&
        (budget >= BUDGET_MAX || s.price.hour <= budget) &&
        s.surface >= minSurface &&
        s.capacity >= minCapacity
    );
    const sorted = [...list];
    switch (sort) {
      case "prix-asc":
        sorted.sort((a, b) => a.price.hour - b.price.hour);
        break;
      case "prix-desc":
        sorted.sort((a, b) => b.price.hour - a.price.hour);
        break;
      case "note":
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      default:
        sorted.sort((a, b) => b.match - a.match);
    }
    return sorted;
  }, [spaces, categories, city, budget, minSurface, minCapacity, sort]);

  /* ------------------------ URL sync (shareable) ------------------------- */
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const t = setTimeout(() => {
      const p = new URLSearchParams();
      if (categories.length) p.set("profession", categories.join(","));
      if (city) p.set("ville", city);
      if (date) p.set("quand", date);
      if (budget < BUDGET_MAX) p.set("budget", String(budget));
      if (minSurface > SURFACE_MIN) p.set("surface", String(minSurface));
      if (minCapacity > 1) p.set("capacite", String(minCapacity));
      if (sort !== "pertinence") p.set("tri", sort);
      const qs = p.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    }, 300);
    return () => clearTimeout(t);
  }, [categories, city, date, budget, minSurface, minCapacity, sort, pathname, router]);

  /* ------------------------------ chips row ------------------------------ */
  const resetAll = useCallback(() => {
    setCategories([]);
    setCity(null);
    setDate("");
    setBudget(BUDGET_MAX);
    setMinSurface(SURFACE_MIN);
    setMinCapacity(1);
  }, []);

  const chips = useMemo(
    () => [
      ...categories.map((c) => ({
        key: `cat-${c}`,
        label: c,
        remove: () =>
          setCategories((prev) => prev.filter((x) => x !== c)),
      })),
      ...(city
        ? [{ key: "city", label: city, remove: () => setCity(null) }]
        : []),
      ...(date
        ? [{ key: "date", label: formatDateFr(date), remove: () => setDate("") }]
        : []),
      ...(budget < BUDGET_MAX
        ? [
            {
              key: "budget",
              label: `≤ ${budget}€/h`,
              remove: () => setBudget(BUDGET_MAX),
            },
          ]
        : []),
      ...(minSurface > SURFACE_MIN
        ? [
            {
              key: "surface",
              label: `≥ ${minSurface} m²`,
              remove: () => setMinSurface(SURFACE_MIN),
            },
          ]
        : []),
      ...(minCapacity > 1
        ? [
            {
              key: "capacity",
              label: `≥ ${minCapacity} pers.`,
              remove: () => setMinCapacity(1),
            },
          ]
        : []),
    ],
    [categories, city, date, budget, minSurface, minCapacity]
  );

  const drawerValues: SearchFilters = {
    activities: categories,
    budget,
    surface: minSurface,
    capacity: minCapacity,
  };

  const handleDrawerChange = useCallback((patch: Partial<SearchFilters>) => {
    if (patch.activities !== undefined) setCategories(patch.activities);
    if (patch.budget !== undefined) setBudget(patch.budget);
    if (patch.surface !== undefined) setMinSurface(patch.surface);
    if (patch.capacity !== undefined) setMinCapacity(patch.capacity);
  }, []);

  /* ------------------------------ pill labels ----------------------------- */
  const professionLabel =
    categories.length === 0
      ? "Profession"
      : categories.length === 1
        ? categories[0]
        : `${categories.length} activités`;
  const villeLabel = city ?? "Ville";
  const quandLabel = date ? formatDateFr(date) : "Quand";

  const pillClass = (active: boolean, open: boolean) =>
    cn(
      "group flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium shadow-soft backdrop-blur transition-all duration-300",
      active
        ? "border-azure/60 bg-azure/10 text-navy"
        : "border-line bg-white/80 text-navy/70 hover:border-azure/50 hover:text-navy",
      open && "border-azure/60 ring-2 ring-azure/20"
    );

  const pillContent = (
    Icon: typeof Briefcase,
    label: string,
    open: boolean,
    active: boolean
  ) => (
    <>
      <Icon size={15} className={cn("shrink-0", active ? "text-azure" : "text-steel")} />
      <span className="max-w-[170px] truncate">{label}</span>
      <ChevronDown
        size={14}
        className={cn(
          "shrink-0 text-muted transition-transform duration-300",
          open && "rotate-180"
        )}
      />
    </>
  );

  const sortLabel = sortLabels[sort];

  return (
    <section className="pb-20">
      {/* ---------------- sticky filter bar ---------------- */}
      <div className="sticky top-[72px] z-40 border-b border-line/70 bg-cream/85 backdrop-blur-xl">
        <div className="container-px py-3.5">
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Profession */}
            <Dropdown
              open={openMenu === "profession"}
              onToggle={() => toggleMenu("profession")}
              onClose={closeMenu}
              buttonAriaLabel="Filtrer par profession"
              buttonClassName={pillClass(
                categories.length > 0,
                openMenu === "profession"
              )}
              buttonContent={pillContent(
                Briefcase,
                professionLabel,
                openMenu === "profession",
                categories.length > 0
              )}
              panelClassName="max-h-[340px] overflow-y-auto"
            >
              <MenuItem
                label="Toutes les activités"
                selected={categories.length === 0}
                onClick={() => {
                  setCategories([]);
                  closeMenu();
                }}
              />
              {activityTypes.map((a) => (
                <MenuItem
                  key={a}
                  label={a}
                  selected={categories.length === 1 && categories[0] === a}
                  onClick={() => {
                    setCategories([a]);
                    closeMenu();
                  }}
                />
              ))}
            </Dropdown>

            {/* Ville */}
            <Dropdown
              open={openMenu === "ville"}
              onToggle={() => toggleMenu("ville")}
              onClose={closeMenu}
              buttonAriaLabel="Filtrer par ville"
              buttonClassName={pillClass(!!city, openMenu === "ville")}
              buttonContent={pillContent(
                MapPin,
                villeLabel,
                openMenu === "ville",
                !!city
              )}
              panelClassName="max-h-[340px] overflow-y-auto"
            >
              <MenuItem
                label="Toutes les villes"
                selected={!city}
                onClick={() => {
                  setCity(null);
                  closeMenu();
                }}
              />
              {cities.map((c) => (
                <MenuItem
                  key={c}
                  label={c}
                  selected={city === c}
                  onClick={() => {
                    setCity(c);
                    closeMenu();
                  }}
                />
              ))}
            </Dropdown>

            {/* Quand */}
            <Dropdown
              open={openMenu === "quand"}
              onToggle={() => toggleMenu("quand")}
              onClose={closeMenu}
              buttonAriaLabel="Choisir une date"
              buttonClassName={pillClass(!!date, openMenu === "quand")}
              buttonContent={pillContent(
                Calendar,
                quandLabel,
                openMenu === "quand",
                !!date
              )}
              panelClassName="w-[260px] p-3.5"
            >
              <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
                Date souhaitée
              </span>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="field-shell w-full text-sm font-medium text-ink outline-none [color-scheme:light]"
                aria-label="Date souhaitée"
              />
              {date && (
                <button
                  type="button"
                  onClick={() => setDate("")}
                  className="mt-2.5 text-xs font-semibold text-muted transition-colors hover:text-azure"
                >
                  Effacer la date
                </button>
              )}
              <p className="mt-2.5 text-[11px] leading-relaxed text-muted/80">
                Indicatif — les disponibilités précises sont affichées sur
                chaque fiche.
              </p>
            </Dropdown>

            {/* Tri */}
            <Dropdown
              open={openMenu === "tri"}
              onToggle={() => toggleMenu("tri")}
              onClose={closeMenu}
              buttonAriaLabel="Trier les résultats"
              buttonClassName={cn(
                "relative grid h-10 w-10 place-items-center rounded-full border bg-white/80 shadow-soft backdrop-blur transition-colors",
                sort !== "pertinence"
                  ? "border-azure/60 text-azure"
                  : "border-line text-navy hover:border-azure/50 hover:text-azure",
                openMenu === "tri" && "ring-2 ring-azure/20"
              )}
              buttonContent={
                <>
                  <ArrowUpDown size={16} />
                  {sort !== "pertinence" && (
                    <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-cream bg-azure" />
                  )}
                </>
              }
              panelClassName="min-w-[210px]"
            >
              {sortOptions.map((o) => (
                <MenuItem
                  key={o.key}
                  label={o.label}
                  selected={sort === o.key}
                  onClick={() => {
                    setSort(o.key);
                    closeMenu();
                  }}
                />
              ))}
            </Dropdown>

            <button
              type="button"
              onClick={() => setAlertOpen(true)}
              className="btn-ghost px-5 py-2.5"
            >
              <Bell size={15} />
              Créer une alerte
            </button>

            {/* right cluster */}
            <div className="ml-auto flex items-center gap-2.5">
              {/* Carte / Liste segmented toggle */}
              <div className="relative flex items-center gap-1 rounded-full border border-line bg-white/80 p-1 shadow-soft backdrop-blur">
                {(
                  [
                    ["map", "Carte", MapIcon],
                    ["list", "Liste", LayoutGrid],
                  ] as [View, string, typeof MapIcon][]
                ).map(([v, label, Icon]) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setView(v)}
                    aria-pressed={view === v}
                    className={cn(
                      "relative z-10 flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-colors duration-300",
                      view === v ? "text-cream" : "text-navy/65 hover:text-navy"
                    )}
                  >
                    {view === v && (
                      <motion.span
                        layoutId="viewToggle"
                        className="absolute inset-0 -z-10 rounded-full bg-navy shadow-soft"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <Icon size={14} />
                    {label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setFiltersOpen(true)}
                className="flex items-center gap-2 rounded-full bg-navy px-4 py-2.5 text-sm font-semibold text-cream shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-ink hover:shadow-card"
              >
                <SlidersHorizontal size={15} />
                Filtres
                <AnimatePresence>
                  {chips.length > 0 && (
                    <motion.span
                      key="badge"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ duration: 0.2, ease }}
                      className="grid h-5 min-w-[20px] place-items-center rounded-full bg-azure px-1 text-[11px] font-bold tabular-nums text-white"
                    >
                      {chips.length}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ---------------- result count + active filters ---------------- */}
      <div className="container-px pt-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="eyebrow mb-1.5 inline-block">Résultats</span>
            <h1 className="font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
              <motion.span
                key={filtered.length}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease }}
                className="inline-block tabular-nums"
              >
                {filtered.length}
              </motion.span>{" "}
              {filtered.length > 1 ? "espaces" : "espace"}{" "}
              <span className="text-azure">
                {filtered.length > 1 ? "disponibles" : "disponible"}
              </span>
            </h1>
          </div>
          <p className="text-sm text-muted">
            Triés par {sortLabel} · matching personnalisé
          </p>
        </div>

        {/* active filter chips */}
        <AnimatePresence>
          {chips.length > 0 && (
            <motion.div
              key="chips-row"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease }}
              className="mt-4 flex flex-wrap items-center gap-2"
            >
              <AnimatePresence mode="popLayout" initial={false}>
                {chips.map((chip) => (
                  <motion.span
                    layout
                    key={chip.key}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    transition={{ duration: 0.2, ease }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-azure/30 bg-azure/10 py-1 pl-3 pr-1.5 text-[12.5px] font-semibold text-navy"
                  >
                    {chip.label}
                    <button
                      type="button"
                      onClick={chip.remove}
                      aria-label={`Retirer le filtre ${chip.label}`}
                      className="grid h-5 w-5 place-items-center rounded-full text-azure transition-colors hover:bg-azure hover:text-white"
                    >
                      <X size={12} />
                    </button>
                  </motion.span>
                ))}
              </AnimatePresence>
              <button
                type="button"
                onClick={resetAll}
                className="ml-1 text-xs font-semibold text-muted underline-offset-2 transition-colors hover:text-azure hover:underline"
              >
                Tout effacer
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ---------------- views ---------------- */}
      <div className="container-px pt-6">
        <AnimatePresence mode="wait">
          {view === "map" ? (
            <motion.div
              key="map"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4, ease }}
              className="grid gap-6 lg:grid-cols-[1.5fr_1fr]"
            >
              {/* MAP — dominant, real Leaflet tiles */}
              <div className="isolate relative order-1 h-[58vh] min-h-[440px] overflow-hidden rounded-3xl ring-1 ring-line/70 shadow-card lg:sticky lg:top-[150px] lg:h-[calc(100vh-172px)]">
                <MapView
                  spaces={filtered}
                  activeSlug={activeSlug}
                  onHover={setActiveSlug}
                  onSelect={(slug) => setActiveSlug(slug)}
                />
                <div className="pointer-events-none absolute right-4 top-4 z-[500] flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-bold text-navy shadow-soft backdrop-blur">
                  <MapPin size={13} className="text-azure" />
                  {filtered.length}{" "}
                  {filtered.length > 1 ? "espaces" : "espace"} sur la carte
                </div>
              </div>

              {/* results column */}
              <div className="order-2 flex flex-col gap-3.5">
                {filtered.length === 0 ? (
                  <EmptyState onReset={resetAll} />
                ) : (
                  <AnimatePresence mode="popLayout" initial={false}>
                    {filtered.map((space) => (
                      <motion.div
                        layout
                        key={space.slug}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.97 }}
                        transition={{ duration: 0.35, ease }}
                      >
                        <ResultCard
                          space={space}
                          active={activeSlug === space.slug}
                          onHover={setActiveSlug}
                        />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="list"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4, ease }}
            >
              {filtered.length === 0 ? (
                <EmptyState onReset={resetAll} />
              ) : (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  <AnimatePresence mode="popLayout" initial={false}>
                    {filtered.map((space, i) => (
                      <motion.div
                        layout
                        key={space.slug}
                        initial={{ opacity: 0, y: 22 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.4, ease }}
                      >
                        <SpaceCard space={space} showMatch priority={i === 0} />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <FiltersDrawer
        open={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        values={drawerValues}
        onChange={handleDrawerChange}
        onReset={resetAll}
        resultCount={filtered.length}
      />

      <AlertModal open={alertOpen} onClose={() => setAlertOpen(false)} />
    </section>
  );
}
