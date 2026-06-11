"use client";

import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import { Panel } from "@/components/dashboard/Panel";
import { revenueMonths } from "@/lib/dashboard-data";
import { formatEuro } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

export function RevenueChart() {
  const max = Math.max(...revenueMonths.map((m) => m.value));
  const total = revenueMonths.reduce((s, m) => s + m.value, 0);

  return (
    <Panel
      variant="navy"
      title="Revenu — 12 derniers mois"
      action="Détail"
      className="flex h-full flex-col"
    >
      <div className="mb-4 flex items-end gap-2">
        <span className="font-display text-3xl font-semibold text-cream">
          {formatEuro(total)}
        </span>
        <span className="mb-1 inline-flex items-center gap-1 text-xs font-bold text-emerald-300">
          <TrendingUp size={13} /> +18% sur l&apos;année
        </span>
      </div>

      <div className="relative flex-1">
        {/* gridlines */}
        <div className="absolute inset-0 flex flex-col justify-between">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="h-px w-full bg-white/8" />
          ))}
        </div>

        {/* bars */}
        <div className="relative flex h-44 items-end justify-between gap-1.5 sm:gap-2">
          {revenueMonths.map((m, i) => {
            const h = (m.value / max) * 100;
            const isPeak = m.value === max;
            return (
              <div
                key={i}
                className="group flex h-full flex-1 flex-col items-center justify-end"
              >
                <span className="mb-1.5 text-[10px] font-bold tabular-nums text-cream/0 transition-colors group-hover:text-azure-soft">
                  {(m.value / 1000).toFixed(1)}k
                </span>
                <motion.div
                  className={`w-full max-w-[26px] rounded-t-md ${
                    isPeak
                      ? "bg-gradient-to-t from-azure to-azure-soft"
                      : "bg-gradient-to-t from-steel/70 to-steel-light/90"
                  } transition-colors group-hover:from-azure group-hover:to-azure-soft`}
                  initial={{ height: 0, opacity: 0.4 }}
                  whileInView={{ height: `${h}%`, opacity: 1 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.9,
                    ease,
                    delay: i * 0.06,
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* month labels */}
        <div className="mt-2 flex justify-between gap-1.5 sm:gap-2">
          {revenueMonths.map((m, i) => (
            <span
              key={i}
              className="flex-1 text-center text-[10px] font-semibold uppercase text-cream/45"
            >
              {m.month}
            </span>
          ))}
        </div>
      </div>
    </Panel>
  );
}
