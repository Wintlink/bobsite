"use client";

import { Sparkles } from "lucide-react";
import { Panel } from "@/components/dashboard/Panel";
import { Counter } from "@/components/ui/Counter";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { proMatchingCriteria } from "@/lib/dashboard-data";

export function MatchingScore() {
  return (
    <Panel variant="steel" title="Mon score de matching" action="Voir mon matching" className="h-full">
      <div className="grid gap-7 sm:grid-cols-[auto_1fr] sm:items-center">
        {/* big score */}
        <div className="text-center sm:text-left">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold text-cream">
            <Sparkles size={12} /> Excellent match
          </span>
          <div className="mt-3 font-display text-7xl font-semibold leading-none text-cream">
            <Counter value={95} suffix="%" />
          </div>
          <p className="mt-2 text-sm text-cream/75">
            Compatibilité moyenne avec
            <br className="hidden sm:block" /> vos espaces favoris
          </p>
        </div>

        {/* progress rows */}
        <div className="space-y-4">
          {proMatchingCriteria.map((c, i) => (
            <ProgressBar
              key={c.label}
              label={c.label}
              value={c.value}
              delay={i * 0.1}
              tone="light"
            />
          ))}
        </div>
      </div>
    </Panel>
  );
}
