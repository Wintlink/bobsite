import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, LifeBuoy } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { FaqAccordion } from "./_components";

export const metadata: Metadata = {
  title: "Questions fréquentes · ProLodges",
  description:
    "Toutes les réponses sur ProLodges : matching, réservation à l'heure, annulation, publication d'espace, commission, paiements sécurisés et garanties.",
};

export default function FaqPage() {
  return (
    <div className="pt-[110px] pb-24">
      {/* ----------------------------- Hero ----------------------------- */}
      <section className="container-px pt-10 pb-12 sm:pt-14 sm:pb-16">
        <Reveal>
          <div className="max-w-2xl">
            <span className="eyebrow mb-3 inline-block">Centre d&rsquo;aide</span>
            <h1 className="font-display text-4xl font-bold leading-[1.05] text-ink sm:text-5xl">
              Questions <span className="text-azure">fréquentes</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-ink/75 sm:text-lg">
              Matching, réservation, paiement, garanties&hellip; retrouvez ici les
              réponses aux questions que se posent le plus souvent les
              professionnels et les hôtes de la communauté ProLodges.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="chip-line">Professionnels</span>
              <span className="chip-line">Hôtes</span>
              <span className="chip-line">Paiement &amp; sécurité</span>
            </div>
          </div>
        </Reveal>
      </section>

      {/* -------------------------- Accordéon --------------------------- */}
      <section className="container-px">
        <FaqAccordion />
      </section>

      {/* ----------------------------- CTA ------------------------------ */}
      <section className="container-px mt-20">
        <Reveal>
          <div className="card-surface relative overflow-hidden px-6 py-12 text-center sm:px-12 sm:py-16">
            {/* halos décoratifs */}
            <div
              aria-hidden
              className="pointer-events-none absolute -left-20 -top-24 h-64 w-64 rounded-full bg-azure-pale/50 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-28 -right-16 h-72 w-72 rounded-full bg-sand blur-3xl"
            />

            <div className="relative mx-auto max-w-xl">
              <span className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-azure-pale/60 text-azure">
                <LifeBuoy className="h-6 w-6" />
              </span>
              <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                Vous n&rsquo;avez pas trouvé votre réponse&nbsp;?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink/70 sm:text-base">
                Notre équipe basée à Montpellier vous répond sous 24&nbsp;h
                ouvrées, du lundi au vendredi de 9&nbsp;h à 18&nbsp;h.
              </p>
              <Link href="/contact" className="btn-primary mt-7">
                Contacter l&rsquo;équipe
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
