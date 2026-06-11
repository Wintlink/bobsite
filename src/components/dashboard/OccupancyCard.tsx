"use client";

import { Panel } from "@/components/dashboard/Panel";
import { Counter } from "@/components/ui/Counter";
import {
  calendarDaysInMonth,
  calendarLeadBlanks,
  calendarMonthLabel,
  calendarWeekDays,
  occupancyStatus,
  type DayStatus,
} from "@/lib/dashboard-data";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

const legend: { label: string; status: DayStatus; dot: string }[] = [
  { label: "Réservé", status: "booked", dot: "bg-azure" },
  { label: "Disponible", status: "free", dot: "bg-white/40" },
  { label: "Bloqué", status: "blocked", dot: "bg-clay" },
];

export function OccupancyCard() {
  const cells: (number | null)[] = [
    ...Array.from({ length: calendarLeadBlanks }, () => null),
    ...Array.from({ length: calendarDaysInMonth }, (_, i) => i + 1),
  ];

  return (
    <Panel variant="steel" title="Occupation annuelle" action="Détail" className="h-full">
      <div className="grid gap-6 sm:grid-cols-[auto_1fr] sm:items-center">
        {/* mini calendar */}
        <div className="w-full max-w-[260px]">
          <div className="mb-2 text-center text-xs font-semibold uppercase tracking-wide text-cream/70">
            {calendarMonthLabel}
          </div>
          <div className="grid grid-cols-7 gap-1 text-center">
            {calendarWeekDays.map((d, i) => (
              <span key={i} className="text-[10px] font-bold text-cream/55">
                {d}
              </span>
            ))}
            {cells.map((day, i) => {
              if (day === null)
                return <span key={`b-${i}`} aria-hidden className="aspect-square" />;
              const status: DayStatus = occupancyStatus[day] ?? "free";
              return (
                <motion.span
                  key={day}
                  initial={{ opacity: 0, scale: 0.6 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, ease, delay: 0.008 * i }}
                  className={cn(
                    "grid aspect-square place-items-center rounded-md text-[10px] font-semibold tabular-nums",
                    status === "booked"
                      ? "bg-azure text-white"
                      : status === "blocked"
                      ? "bg-clay/80 text-white"
                      : "bg-white/12 text-cream/80"
                  )}
                >
                  {day}
                </motion.span>
              );
            })}
          </div>
        </div>

        {/* big number + legend */}
        <div>
          <div className="font-display text-6xl font-semibold leading-none text-cream sm:text-7xl">
            <Counter value={75} suffix="%" />
          </div>
          <p className="mt-2 text-sm text-cream/75">Taux d&apos;occupation moyen</p>
          <ul className="mt-5 space-y-2.5">
            {legend.map((l) => (
              <li key={l.label} className="flex items-center gap-2.5 text-sm">
                <span className={cn("h-3 w-3 rounded-[4px]", l.dot)} />
                <span className="font-medium text-cream/85">{l.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Panel>
  );
}
