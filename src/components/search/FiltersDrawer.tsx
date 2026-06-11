"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, RotateCcw, X } from "lucide-react";
import {
  activityTypes,
  equipmentFilters,
  availabilityOptions,
} from "@/lib/data";
import { cn } from "@/lib/utils";

/* ------------------------- shared filter contract ------------------------- */
/** Budget horaire maximum — at this value the filter is inactive ("sans limite"). */
export const BUDGET_MAX = 150;
/** Surface minimale — at this value the filter is inactive ("indifférente"). */
export const SURFACE_MIN = 10;
export const SURFACE_MAX = 200;
export const CAPACITY_MAX = 50;

export type SearchFilters = {
  /** Catégories d'activité sélectionnées (vide = toutes). */
  activities: string[];
  /** Budget horaire max en €/h (BUDGET_MAX = sans limite). */
  budget: number;
  /** Surface minimale en m² (SURFACE_MIN = indifférente). */
  surface: number;
  /** Capacité minimale en personnes (1 = indifférente). */
  capacity: number;
};

type Props = {
  open: boolean;
  onClose: () => void;
  values: SearchFilters;
  onChange: (patch: Partial<SearchFilters>) => void;
  onReset: () => void;
  resultCount: number;
};

const ease = [0.16, 1, 0.3, 1] as const;

const durations = ["À l'heure", "À la journée", "Au mois", "Flexible"];
const noiseLevels = ["Calme", "Modéré", "Élevé"];

function Section({
  title,
  demo,
  children,
}: {
  title: string;
  /** Préférence visuelle uniquement — n'influence pas encore les résultats. */
  demo?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="border-t border-line/70 px-6 py-5 first:border-t-0">
      <h3 className="mb-3.5 text-[11px] font-bold uppercase tracking-[0.16em] text-muted">
        {title}
        {demo && (
          <span className="ml-1.5 font-semibold normal-case tracking-normal text-muted/60">
            (démo)
          </span>
        )}
      </h3>
      {children}
    </div>
  );
}

function Radio({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onChange}
      role="radio"
      aria-checked={checked}
      className="flex w-full items-center gap-3 py-1.5 text-left text-sm text-ink/85 transition-colors hover:text-ink"
    >
      <span
        className={cn(
          "grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full border transition-colors",
          checked ? "border-azure" : "border-line"
        )}
      >
        <span
          className={cn(
            "h-2.5 w-2.5 rounded-full bg-azure transition-transform",
            checked ? "scale-100" : "scale-0"
          )}
        />
      </span>
      <span className={cn(checked && "font-semibold text-ink")}>{label}</span>
    </button>
  );
}

/** A styled range slider with an azure fill track. */
function RangeSlider({
  min,
  max,
  step = 1,
  value,
  onChange,
  minLabel,
  maxLabel,
  ariaLabel,
}: {
  min: number;
  max: number;
  step?: number;
  value: number;
  onChange: (v: number) => void;
  minLabel: string;
  maxLabel: string;
  ariaLabel: string;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="relative h-5">
        <div className="absolute top-1/2 h-1.5 w-full -translate-y-1/2 rounded-full bg-line" />
        <div
          className="absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-gradient-to-r from-steel to-azure"
          style={{ width: `${pct}%` }}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="absolute inset-0 h-full w-full cursor-pointer appearance-none bg-transparent
                     focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure/50
                     [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5
                     [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full
                     [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-azure
                     [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-card
                     [&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:hover:scale-110
                     [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:rounded-full
                     [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-azure
                     [&::-moz-range-thumb]:bg-white"
          aria-label={ariaLabel}
        />
      </div>
      <div className="mt-2 flex justify-between text-xs font-semibold text-muted">
        <span>{minLabel}</span>
        <span className="text-azure">{maxLabel}</span>
      </div>
    </div>
  );
}

export function FiltersDrawer({
  open,
  onClose,
  values,
  onChange,
  onReset,
  resultCount,
}: Props) {
  // Préférences purement visuelles (pas encore de données pour filtrer dessus)
  const [duration, setDuration] = useState("À l'heure");
  const [equipment, setEquipment] = useState<string[]>([]);
  const [noise, setNoise] = useState("Calme");
  const [availability, setAvailability] = useState("Semaine");

  const toggleActivity = (value: string) => {
    onChange({
      activities: values.activities.includes(value)
        ? values.activities.filter((v) => v !== value)
        : [...values.activities, value],
    });
  };

  const toggleEquipment = (value: string) => {
    setEquipment((arr) =>
      arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value]
    );
  };

  const handleReset = () => {
    onReset();
    setDuration("À l'heure");
    setEquipment([]);
    setNoise("Calme");
    setAvailability("Semaine");
  };

  // Escape ferme le panneau + verrouillage du scroll en arrière-plan
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* backdrop */}
          <motion.div
            className="fixed inset-0 z-[60] bg-ink/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
          />

          {/* panel */}
          <motion.aside
            className="fixed inset-y-0 right-0 z-[70] flex w-full max-w-[440px] flex-col bg-cream shadow-float"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease }}
            role="dialog"
            aria-modal="true"
            aria-label="Filtres"
          >
            {/* header */}
            <div className="flex items-center justify-between border-b border-line/70 bg-cream/95 px-6 py-5 backdrop-blur">
              <h2 className="font-display text-2xl font-semibold text-ink">Filtres</h2>
              <button
                type="button"
                onClick={onClose}
                className="grid h-9 w-9 place-items-center rounded-full border border-line bg-white text-ink transition-colors hover:bg-navy hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure/50"
                aria-label="Fermer les filtres"
              >
                <X size={18} />
              </button>
            </div>

            {/* scrollable body */}
            <div className="flex-1 overflow-y-auto">
              <Section title="Type d'activité">
                <div className="flex flex-wrap gap-2">
                  {activityTypes.map((a) => {
                    const on = values.activities.includes(a);
                    return (
                      <button
                        key={a}
                        type="button"
                        onClick={() => toggleActivity(a)}
                        aria-pressed={on}
                        className={cn(
                          "rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-all duration-300",
                          on
                            ? "bg-navy text-cream shadow-soft"
                            : "border border-line bg-white text-navy hover:border-azure/60 hover:text-azure"
                        )}
                      >
                        {a}
                      </button>
                    );
                  })}
                </div>
              </Section>

              <Section title="Budget horaire">
                <RangeSlider
                  min={0}
                  max={BUDGET_MAX}
                  step={5}
                  value={values.budget}
                  onChange={(v) => onChange({ budget: v })}
                  minLabel="0€/h"
                  maxLabel={
                    values.budget >= BUDGET_MAX
                      ? "Sans limite"
                      : `${values.budget}€/h max`
                  }
                  ariaLabel="Budget horaire maximum"
                />
              </Section>

              <Section title="Surface minimale">
                <RangeSlider
                  min={SURFACE_MIN}
                  max={SURFACE_MAX}
                  step={5}
                  value={values.surface}
                  onChange={(v) => onChange({ surface: v })}
                  minLabel={`${SURFACE_MIN} m²`}
                  maxLabel={
                    values.surface <= SURFACE_MIN
                      ? "Indifférente"
                      : `${values.surface} m² et +`
                  }
                  ariaLabel="Surface minimale"
                />
              </Section>

              <Section title="Capacité minimum">
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      onChange({ capacity: Math.max(1, values.capacity - 1) })
                    }
                    className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white text-navy transition-colors hover:border-azure hover:text-azure disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure/50"
                    disabled={values.capacity <= 1}
                    aria-label="Réduire la capacité minimum"
                  >
                    <Minus size={16} />
                  </button>
                  <span
                    aria-live="polite"
                    className="min-w-[1.5rem] text-center font-display text-2xl font-semibold tabular-nums text-ink"
                  >
                    {values.capacity}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        capacity: Math.min(CAPACITY_MAX, values.capacity + 1),
                      })
                    }
                    className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white text-navy transition-colors hover:border-azure hover:text-azure disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure/50"
                    disabled={values.capacity >= CAPACITY_MAX}
                    aria-label="Augmenter la capacité minimum"
                  >
                    <Plus size={16} />
                  </button>
                  <span className="text-sm text-muted">
                    {values.capacity <= 1
                      ? "Indifférente"
                      : "personnes et plus"}
                  </span>
                </div>
              </Section>

              <Section title="Durée de location" demo>
                <div className="flex flex-col gap-0.5" role="radiogroup" aria-label="Durée de location">
                  {durations.map((d) => (
                    <Radio
                      key={d}
                      label={d}
                      checked={duration === d}
                      onChange={() => setDuration(d)}
                    />
                  ))}
                </div>
              </Section>

              <Section title="Équipements" demo>
                <div className="flex flex-col gap-1">
                  {equipmentFilters.map((eq) => {
                    const on = equipment.includes(eq.label);
                    return (
                      <button
                        key={eq.label}
                        type="button"
                        onClick={() => toggleEquipment(eq.label)}
                        aria-pressed={on}
                        className="flex items-center justify-between gap-3 py-1 text-left"
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={cn(
                              "grid h-[18px] w-[18px] shrink-0 place-items-center rounded-[6px] border transition-colors",
                              on ? "border-azure bg-azure" : "border-line bg-white"
                            )}
                          >
                            <svg
                              viewBox="0 0 12 12"
                              className={cn(
                                "h-3 w-3 text-white transition-opacity",
                                on ? "opacity-100" : "opacity-0"
                              )}
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.4"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M2.5 6.5 5 9l4.5-5.5" />
                            </svg>
                          </span>
                          <span
                            className={cn(
                              "text-sm text-ink/85",
                              on && "font-semibold text-ink"
                            )}
                          >
                            {eq.label}
                          </span>
                        </span>
                        <span className="text-xs font-semibold tabular-nums text-muted">
                          {eq.count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </Section>

              <Section title="Niveau sonore" demo>
                <div className="grid grid-cols-3 gap-2 rounded-full border border-line bg-white p-1">
                  {noiseLevels.map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setNoise(n)}
                      aria-pressed={noise === n}
                      className={cn(
                        "rounded-full py-2 text-[13px] font-semibold transition-all duration-300",
                        noise === n
                          ? "bg-navy text-cream shadow-soft"
                          : "text-navy/70 hover:text-navy"
                      )}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </Section>

              <Section title="Disponibilité" demo>
                <div className="flex flex-col gap-0.5" role="radiogroup" aria-label="Disponibilité">
                  {availabilityOptions.map((opt) => (
                    <Radio
                      key={opt}
                      label={opt}
                      checked={availability === opt}
                      onChange={() => setAvailability(opt)}
                    />
                  ))}
                </div>
              </Section>
            </div>

            {/* footer */}
            <div className="flex items-center gap-3 border-t border-line/70 bg-cream/95 p-5 backdrop-blur">
              <button
                type="button"
                onClick={handleReset}
                className="btn-ghost shrink-0 px-5 py-3.5"
              >
                <RotateCcw size={15} />
                Réinitialiser
              </button>
              <button
                type="button"
                onClick={onClose}
                className="btn-primary flex-1 py-3.5"
              >
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={resultCount}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease }}
                  >
                    {resultCount === 0
                      ? "Aucun espace trouvé"
                      : resultCount === 1
                        ? "Voir 1 espace"
                        : `Voir les ${resultCount} espaces`}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
