import Link from "next/link";
import { Check, UserRound, Building2 } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const cards = [
  {
    kind: "Espace",
    title: "Professionnel",
    icon: UserRound,
    desc: "Trouvez l'espace idéal pour exercer votre métier en toute flexibilité. Réservez à l'heure, au jour ou au mois, sans engagement.",
    features: [
      "Matching IA selon votre activité",
      "Espaces vérifiés & conformes",
      "Réservation instantanée",
      "Paiement sécurisé via Stripe",
    ],
    primary: { label: "Je cherche un espace", href: "/espaces" },
    secondary: { label: "Créer mon profil Pro", href: "/inscription" },
    accent: false,
  },
  {
    kind: "Espace",
    title: "Hôte",
    icon: Building2,
    desc: "Monétisez votre espace professionnel en le mettant en location flexible. Matching automatique avec les pros qualifiés.",
    features: [
      "Validation & mise en ligne rapide",
      "Matching automatique des Pros",
      "Commission transparente (10%)",
      "Gestion intégrée calendrier",
    ],
    primary: { label: "Je publie mon espace", href: "/inscription" },
    secondary: { label: "Simuler mes revenus", href: "/dashboard/hote" },
    accent: true,
  },
];

export function ProOrHost() {
  return (
    <section id="comment" className="py-20 sm:py-28">
      <div className="container-px">
        <Reveal className="text-center">
          <h2 className="font-display text-4xl font-semibold text-ink sm:text-5xl">
            Professionnel <span className="text-muted/70">ou</span> Hôte ?
          </h2>
          <p className="mx-auto mt-4 max-w-lg font-serif text-[17px] text-muted">
            Deux façons de profiter de ProLodges. Choisissez votre parcours, on
            s&apos;occupe du reste.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.1}>
              <div
                className={cn(
                  "group relative flex h-full flex-col overflow-hidden rounded-4xl p-8 sm:p-10",
                  c.accent
                    ? "bg-navy text-cream shadow-card transition-transform duration-500 hover:-translate-y-1"
                    : "card-surface card-hover"
                )}
              >
                {c.accent && (
                  <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-azure/20 blur-3xl transition-transform duration-700 group-hover:scale-125" />
                )}

                <div
                  className={cn(
                    "icon-pop grid h-14 w-14 place-items-center rounded-2xl",
                    c.accent ? "bg-white/10 text-cream" : "bg-azure/12 text-azure"
                  )}
                >
                  <c.icon size={26} />
                </div>

                <div className="mt-6">
                  <span
                    className={cn(
                      "block font-display text-lg",
                      c.accent ? "text-cream/60" : "text-muted"
                    )}
                  >
                    {c.kind}
                  </span>
                  <span
                    className={cn(
                      "block font-display text-4xl font-semibold leading-none",
                      c.accent ? "text-cream" : "text-ink"
                    )}
                  >
                    {c.title}
                  </span>
                </div>

                <p
                  className={cn(
                    "mt-5 max-w-md text-[15px] leading-relaxed",
                    c.accent ? "text-cream/75" : "text-muted"
                  )}
                >
                  {c.desc}
                </p>

                <ul className="mt-7 space-y-3.5">
                  {c.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm">
                      <span
                        className={cn(
                          "grid h-5 w-5 shrink-0 place-items-center rounded-full",
                          c.accent ? "bg-azure text-white" : "bg-azure/15 text-azure"
                        )}
                      >
                        <Check size={12} strokeWidth={3} />
                      </span>
                      <span className={c.accent ? "text-cream/90" : "text-ink/80"}>
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-9 flex flex-wrap gap-3 pt-2">
                  <Link
                    href={c.primary.href}
                    className={c.accent ? "btn-light" : "btn-primary"}
                  >
                    {c.primary.label}
                  </Link>
                  <Link
                    href={c.secondary.href}
                    className={cn(
                      "btn",
                      c.accent
                        ? "border border-cream/30 px-6 py-3 text-cream hover:bg-cream hover:text-navy"
                        : "btn-ghost"
                    )}
                  >
                    {c.secondary.label}
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
