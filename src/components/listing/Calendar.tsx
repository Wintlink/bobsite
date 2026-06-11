"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const WEEKDAYS = ["L", "M", "M", "J", "V", "S", "D"];

// October 2026: 1 Oct = Thursday. Monday-first grid leading blanks = 3.
const DAYS_IN_MONTH = 31;
const LEADING_BLANKS = 3;

// Some illustrative states for the month
const DISABLED = new Set([4, 5, 11, 12, 18, 19, 25, 26]); // weekends
const BUSY = new Set([2, 9, 14, 21, 28]);

const ease = [0.16, 1, 0.3, 1] as const;

export function Calendar() {
  const [selected, setSelected] = useState<number | null>(7);

  const cells = useMemo(() => {
    const arr: (number | null)[] = Array(LEADING_BLANKS).fill(null);
    for (let d = 1; d <= DAYS_IN_MONTH; d++) arr.push(d);
    return arr;
  }, []);

  return (
    <div className="rounded-3xl bg-white p-5 shadow-soft ring-1 ring-line/70 sm:p-6">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <button
          type="button"
          className="grid h-9 w-9 place-items-center rounded-full border border-line text-ink/70 transition-colors hover:border-azure/50 hover:text-azure"
          aria-label="Mois précédent"
        >
          <ChevronLeft size={16} />
        </button>
        <div className="font-display text-lg font-semibold text-ink">Octobre 2026</div>
        <button
          type="button"
          className="grid h-9 w-9 place-items-center rounded-full border border-line text-ink/70 transition-colors hover:border-azure/50 hover:text-azure"
          aria-label="Mois suivant"
        >
          <ChevronRight size={16} />
        </button>
      </div>

      {/* Weekday header */}
      <div className="mb-2 grid grid-cols-7 gap-1 text-center">
        {WEEKDAYS.map((d, i) => (
          <span key={i} className="text-[11px] font-bold uppercase tracking-wide text-muted">
            {d}
          </span>
        ))}
      </div>

      {/* Day grid */}
      <div className="grid grid-cols-7 gap-1">
        {cells.map((day, i) => {
          if (day === null) return <span key={`b-${i}`} />;
          const isDisabled = DISABLED.has(day);
          const isBusy = BUSY.has(day);
          const isSelected = selected === day;

          return (
            <button
              key={day}
              type="button"
              disabled={isDisabled}
              onClick={() => setSelected(day)}
              className={cn(
                "relative grid aspect-square place-items-center rounded-xl text-sm font-semibold tabular-nums transition-all duration-200",
                isDisabled && "cursor-not-allowed text-ink/25 line-through decoration-ink/20",
                !isDisabled && !isSelected && "text-ink/80 hover:bg-azure/10 hover:text-azure",
                isSelected && "text-white"
              )}
            >
              {isSelected && (
                <motion.span
                  layoutId="cal-selected"
                  className="absolute inset-0 rounded-xl bg-azure shadow-soft"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <span className="relative z-10">{day}</span>
              {isBusy && !isSelected && !isDisabled && (
                <span className="absolute bottom-1 h-1 w-1 rounded-full bg-clay" />
              )}
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-4 text-[11px] font-medium text-muted">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-azure" /> Sélectionné
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-clay" /> Partiellement réservé
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-ink/15" /> Indisponible
        </span>
      </div>

      <motion.button
        type="button"
        whileTap={{ scale: 0.98 }}
        className="btn-accent mt-5 w-full"
      >
        Sélectionner
      </motion.button>
    </div>
  );
}
