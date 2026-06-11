"use client";

import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  calendarDaysInMonth,
  calendarLeadBlanks,
  calendarMonthLabel,
  calendarWeekDays,
  occupancyStatus,
  type DayStatus,
} from "@/lib/dashboard-data";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

const statusDot: Record<DayStatus, string> = {
  free: "",
  booked: "bg-azure",
  blocked: "bg-clay",
};

type Props = {
  /** show colored booking/blocked cells (host) vs plain (pro) */
  showStatus?: boolean;
  /** a single highlighted day */
  selectedDay?: number;
  /** smaller cells variant */
  compact?: boolean;
  className?: string;
};

export function MiniCalendar({
  showStatus = false,
  selectedDay,
  compact = false,
  className,
}: Props) {
  const cells: (number | null)[] = [
    ...Array.from({ length: calendarLeadBlanks }, () => null),
    ...Array.from({ length: calendarDaysInMonth }, (_, i) => i + 1),
  ];

  return (
    <div className={cn("w-full", className)}>
      <div className="mb-4 flex items-center justify-between">
        <button
          type="button"
          className="grid h-8 w-8 place-items-center rounded-full border border-line text-muted transition-colors hover:border-azure/50 hover:text-azure"
          aria-label="Mois précédent"
        >
          <ChevronLeft size={16} />
        </button>
        <span className="font-display text-base font-semibold text-ink">
          {calendarMonthLabel}
        </span>
        <button
          type="button"
          className="grid h-8 w-8 place-items-center rounded-full border border-line text-muted transition-colors hover:border-azure/50 hover:text-azure"
          aria-label="Mois suivant"
        >
          <ChevronRight size={16} />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center">
        {calendarWeekDays.map((d, i) => (
          <span
            key={i}
            className="pb-1.5 text-[11px] font-bold uppercase text-muted/70"
          >
            {d}
          </span>
        ))}

        {cells.map((day, i) => {
          if (day === null)
            return <span key={`b-${i}`} aria-hidden className="aspect-square" />;
          const status: DayStatus = showStatus
            ? occupancyStatus[day] ?? "free"
            : "free";
          const isSelected = selectedDay === day;
          return (
            <motion.button
              key={day}
              type="button"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.3,
                ease,
                delay: 0.01 * i,
              }}
              className={cn(
                "relative grid aspect-square place-items-center rounded-xl text-[13px] font-semibold tabular-nums transition-colors",
                compact ? "min-h-0" : "min-h-[34px]",
                isSelected
                  ? "bg-azure text-white shadow-soft"
                  : status === "booked" && showStatus
                  ? "bg-azure/12 text-azure"
                  : status === "blocked" && showStatus
                  ? "bg-clay/15 text-clay"
                  : "text-ink/80 hover:bg-azure/8 hover:text-azure"
              )}
            >
              {day}
              {showStatus && !isSelected && status !== "free" && (
                <span
                  className={cn(
                    "absolute bottom-1 h-1 w-1 rounded-full",
                    statusDot[status]
                  )}
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
