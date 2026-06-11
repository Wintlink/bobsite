import Link from "next/link";
import { Brain } from "lucide-react";
import { matchingCriteria } from "@/lib/data";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";

export function Matching() {
  return (
    <section id="matching" className="relative overflow-hidden py-20 sm:py-28">
      <div className="pointer-events-none absolute right-0 top-1/2 -z-10 h-[400px] w-[400px] -translate-y-1/2 rounded-full bg-azure/8 blur-3xl" />

      <div className="container-px grid items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <span className="eyebrow mb-4 inline-flex items-center gap-2">
            <Brain size={15} /> Algorithme propriétaire
          </span>
          <h2 className="font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
            Le Matching Intelligent
            <br />
            au cœur de <span className="text-azure">ProLodges</span>
          </h2>
          <p className="mt-6 max-w-md font-serif text-[16px] leading-relaxed text-muted">
            Notre algorithme analyse 6 critères pour vous proposer uniquement les
            espaces réellement compatibles avec votre activité, vos besoins et
            votre budget.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/espaces" className="btn-primary">
              Tester le matching
            </Link>
            <Link href="#comment" className="btn-ghost">
              En savoir plus
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="card-surface relative p-7 sm:p-9">
            <div className="mb-7 flex items-end justify-between">
              <div>
                <div className="text-sm font-semibold text-muted">
                  Score de compatibilité
                </div>
                <div className="font-display text-5xl font-semibold text-ink">
                  <Counter value={94} suffix="%" />
                </div>
              </div>
              <span className="flex items-center gap-1.5 rounded-full bg-azure/12 px-3 py-1.5 text-xs font-bold text-azure">
                Excellent match
              </span>
            </div>

            <div className="space-y-5">
              {matchingCriteria.map((c, i) => (
                <ProgressBar key={c.label} label={c.label} value={c.value} delay={i * 0.12} />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
