import Link from "next/link";
import { Check, Sparkles } from "lucide-react";
import { plans } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function Pricing() {
  return (
    <section id="offres" className="bg-navy py-20 text-cream sm:py-28">
      <div className="container-px">
        <Reveal className="text-center">
          <span className="eyebrow text-azure-soft">Tarifs transparents</span>
          <h2 className="mt-3 font-display text-4xl font-semibold text-cream sm:text-5xl">
            Nos <span className="text-azure-soft">offres</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-cream/70">
            Sans engagement. Changez ou résiliez à tout moment.
          </p>
        </Reveal>

        <div className="mx-auto mt-14 grid max-w-5xl items-center gap-6 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.1}>
              <div
                className={cn(
                  "relative flex h-full flex-col rounded-4xl p-8",
                  plan.highlight
                    ? "glow-premium bg-navy-deep text-cream ring-1 ring-white/10 transition-transform duration-500 hover:-translate-y-1 lg:-my-4 lg:py-12"
                    : "card-hover bg-cream text-ink"
                )}
              >
                {plan.highlight && (
                  <span className="absolute -top-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-azure px-4 py-1.5 text-xs font-bold text-white shadow-soft">
                    <Sparkles size={13} /> Le plus populaire
                  </span>
                )}

                <h3
                  className={cn(
                    "font-display text-sm font-semibold uppercase tracking-wide",
                    plan.highlight ? "text-cream/60" : "text-muted"
                  )}
                >
                  Offre
                </h3>
                <div
                  className={cn(
                    "font-display text-3xl font-semibold",
                    plan.highlight ? "text-cream" : "text-ink"
                  )}
                >
                  {plan.name}
                </div>

                <div className="mt-6 flex items-end gap-1">
                  <span className="font-display text-5xl font-semibold">{plan.price}€</span>
                  <span className={cn("mb-2 text-sm", plan.highlight ? "text-cream/60" : "text-muted")}>
                    /mois
                  </span>
                </div>
                <div
                  className={cn(
                    "mt-1 text-xs font-semibold",
                    plan.highlight ? "text-azure-soft" : "text-azure"
                  )}
                >
                  {plan.commission}
                </div>

                <ul className="mt-7 flex-1 space-y-3.5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <span
                        className={cn(
                          "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full",
                          plan.highlight ? "bg-azure text-white" : "bg-azure/15 text-azure"
                        )}
                      >
                        <Check size={12} strokeWidth={3} />
                      </span>
                      <span className={plan.highlight ? "text-cream/85" : "text-ink/80"}>
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/inscription"
                  className={cn(
                    "mt-8 w-full",
                    plan.highlight ? "btn-light" : "btn-primary"
                  )}
                >
                  {plan.cta}
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
