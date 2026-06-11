"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, type LucideIcon } from "lucide-react";
import { Counter } from "@/components/ui/Counter";
import { cn } from "@/lib/utils";

type Props = {
  icon: LucideIcon;
  /** numeric value for the animated Counter */
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  /** delta text e.g. "+625€ ce semestre" or "-3% vs juin" */
  delta?: string;
  /** direction of the delta chip */
  trend?: "up" | "down";
  /** secondary muted note shown under the value, e.g. "65 avis" */
  note?: string;
  className?: string;
  index?: number;
};

const ease = [0.16, 1, 0.3, 1] as const;

export function StatCard({
  icon: Icon,
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  label,
  delta,
  trend = "up",
  note,
  className,
  index = 0,
}: Props) {
  const up = trend === "up";
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, ease, delay: index * 0.08 }}
      className={cn(
        "group relative overflow-hidden rounded-3xl bg-white p-5 shadow-soft ring-1 ring-line/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-card",
        className
      )}
    >
      {/* soft glow on hover */}
      <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-azure/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />

      <div className="flex items-start justify-between">
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-azure/10 text-azure ring-1 ring-azure/15">
          <Icon size={20} strokeWidth={2} />
        </span>
        {delta && (
          <span
            className={cn(
              "inline-flex items-center gap-0.5 rounded-full px-2 py-1 text-[11px] font-bold",
              up
                ? "bg-emerald-500/12 text-emerald-600"
                : "bg-red-500/12 text-red-500"
            )}
          >
            {up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
            {delta}
          </span>
        )}
      </div>

      <div className="mt-5 flex items-baseline gap-1.5">
        <span className="font-display text-3xl font-semibold leading-none text-ink sm:text-[2rem]">
          <Counter
            value={value}
            decimals={decimals}
            prefix={prefix}
            suffix={suffix}
          />
        </span>
        {note && (
          <span className="text-xs font-medium text-muted">{note}</span>
        )}
      </div>
      <p className="mt-1.5 text-sm font-medium text-muted">{label}</p>
    </motion.div>
  );
}
