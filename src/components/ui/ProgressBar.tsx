"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Props = {
  label: string;
  value: number;
  delay?: number;
  tone?: "ink" | "light";
};

export function ProgressBar({ label, value, delay = 0, tone = "ink" }: Props) {
  return (
    <div className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1.5">
      <span
        className={cn(
          "text-sm font-medium",
          tone === "light" ? "text-cream/85" : "text-ink/75"
        )}
      >
        {label}
      </span>
      <span
        className={cn(
          "text-xs font-bold tabular-nums",
          tone === "light" ? "text-azure-soft" : "text-azure"
        )}
      >
        {value}%
      </span>
      <div
        className={cn(
          "col-span-2 h-2 overflow-hidden rounded-full",
          tone === "light" ? "bg-white/15" : "bg-ink/10"
        )}
      >
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-steel to-azure"
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay }}
        />
      </div>
    </div>
  );
}
