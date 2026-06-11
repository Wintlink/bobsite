import { Sparkles } from "lucide-react";
import { Counter } from "@/components/ui/Counter";
import { ProgressBar } from "@/components/ui/ProgressBar";

const rows = [
  { label: "Activité", value: 96 },
  { label: "Localisation", value: 88 },
  { label: "Budget", value: 92 },
  { label: "Équipements", value: 80 },
  { label: "Disponibilités", value: 74 },
];

export function MatchScore({ match }: { match: number }) {
  return (
    <div className="rounded-3xl bg-white/95 p-6 shadow-soft ring-1 ring-white/40 sm:p-8">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <div className="font-display text-5xl font-semibold leading-none text-ink">
            <Counter value={match} suffix="%" />
          </div>
          <div className="mt-2 text-sm font-medium text-muted">
            Score de compatibilité <span className="text-ink/60">avec votre profil</span>
          </div>
        </div>
        <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-azure/12 px-3 py-1.5 text-xs font-bold text-azure">
          <Sparkles size={13} />
          Excellent match
        </span>
      </div>

      <div className="space-y-4">
        {rows.map((r, i) => (
          <ProgressBar key={r.label} label={r.label} value={r.value} delay={i * 0.1} />
        ))}
      </div>
    </div>
  );
}
