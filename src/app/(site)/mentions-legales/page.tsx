import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { CalendarDays, Mail, Phone, Scale, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Mentions Légales · ProLodges",
  description:
    "Mentions légales de ProLodges : éditeur du site, directrice de la publication, hébergeur, propriété intellectuelle, médiation de la consommation et crédits.",
};

/* ----------------------------- Helpers locaux ----------------------------- */

function LegalSection({
  index,
  id,
  title,
  children,
}: {
  index: number;
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <Reveal>
      <section id={id} className="card-surface scroll-mt-[100px] p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <span
            aria-hidden
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-azure-pale/60 font-display text-sm font-bold text-azure"
          >
            {String(index).padStart(2, "0")}
          </span>
          <h2 className="pt-1 font-display text-xl font-bold leading-snug text-ink sm:text-2xl">
            {title}
          </h2>
        </div>
        <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-ink/75 sm:pl-[52px]">
          {children}
        </div>
      </section>
    </Reveal>
  );
}

function DotLi({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-start gap-2.5">
      <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-azure" aria-hidden />
      <span>{children}</span>
    </li>
  );
}

function Strong({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-ink">{children}</strong>;
}

const sommaire = [
  { href: "#editeur", label: "Éditeur" },
  { href: "#publication", label: "Publication" },
  { href: "#hebergeur", label: "Hébergeur" },
  { href: "#contact", label: "Contact" },
  { href: "#propriete", label: "Propriété intellectuelle" },
  { href: "#donnees", label: "Données personnelles" },
  { href: "#mediation", label: "Médiation" },
  { href: "#credits", label: "Crédits" },
];

/* --------------------------------- Page ---------------------------------- */

export default function MentionsLegalesPage() {
  return (
    <div>
      {/* Bandeau d'en-tête */}
      <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-sand via-cream to-cream pb-12 pt-[120px] sm:pb-16 sm:pt-[136px]">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-azure-pale/50 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-28 top-32 h-64 w-64 rounded-full bg-parchment blur-3xl"
        />
        <div className="container-px relative">
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <span className="eyebrow mb-4 inline-flex items-center gap-2">
                <Scale className="h-4 w-4" aria-hidden />
                Informations juridiques
              </span>
              <h1 className="font-display text-4xl font-bold leading-[1.05] text-ink sm:text-5xl">
                Mentions <span className="text-azure">Légales</span>
              </h1>
              <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-3.5 py-1.5 text-xs font-semibold text-muted">
                <CalendarDays className="h-3.5 w-3.5 text-azure" aria-hidden />
                Dernière mise à jour : 1er juin 2026
              </p>
              <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ink/75">
                Conformément à la loi n° 2004-575 du 21 juin 2004 pour la confiance dans
                l&apos;économie numérique (LCEN), vous trouverez ci-dessous les informations
                relatives à l&apos;éditeur et à l&apos;hébergeur du site prolodges.fr.
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <nav aria-label="Sommaire" className="mt-7 flex flex-wrap gap-2">
                {sommaire.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="chip-line transition-colors hover:border-azure/50 hover:text-azure"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Corps du document */}
      <section className="container-px py-12 sm:py-16">
        <div className="mx-auto max-w-3xl space-y-6">
          <LegalSection index={1} id="editeur" title="Éditeur du site">
            <p>
              Le site prolodges.fr est édité par <Strong>ProLodges SAS</Strong>, société par
              actions simplifiée au capital social de 10 000 €.
            </p>
            <ul className="space-y-2.5">
              <DotLi>
                <Strong>Siège social</Strong> : 12 avenue de la Mer, 34000 Montpellier, France.
              </DotLi>
              <DotLi>
                <Strong>Immatriculation</Strong> : RCS Montpellier 923 456 789.
              </DotLi>
              <DotLi>
                <Strong>N° de TVA intracommunautaire</Strong> : FR 76 923456789.
              </DotLi>
            </ul>
          </LegalSection>

          <LegalSection index={2} id="publication" title="Directrice de la publication">
            <p>
              La directrice de la publication est <Strong>Camille Laurent</Strong>, en sa qualité
              de présidente de ProLodges SAS. Elle peut être contactée à l&apos;adresse{" "}
              <a
                href="mailto:contact@prolodges.fr"
                className="font-semibold text-azure underline-offset-4 hover:underline"
              >
                contact@prolodges.fr
              </a>
              .
            </p>
          </LegalSection>

          <LegalSection index={3} id="hebergeur" title="Hébergeur">
            <p>Le site est hébergé par :</p>
            <p>
              <Strong>OVHcloud</Strong>, 2 rue Kellermann, 59100 Roubaix, France —{" "}
              <a
                href="https://www.ovhcloud.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-azure underline-offset-4 hover:underline"
              >
                www.ovhcloud.com
              </a>
              . Les serveurs hébergeant les données du site sont situés en France.
            </p>
          </LegalSection>

          <LegalSection index={4} id="contact" title="Contact">
            <p>Pour toute question relative au site ou à nos services :</p>
            <ul className="space-y-2.5">
              <DotLi>
                Par e-mail :{" "}
                <a
                  href="mailto:contact@prolodges.fr"
                  className="font-semibold text-azure underline-offset-4 hover:underline"
                >
                  contact@prolodges.fr
                </a>
              </DotLi>
              <DotLi>
                Par téléphone :{" "}
                <a
                  href="tel:+33467000000"
                  className="font-semibold text-azure underline-offset-4 hover:underline"
                >
                  +33 4 67 00 00 00
                </a>{" "}
                (du lundi au vendredi, de 9h à 18h).
              </DotLi>
              <DotLi>
                Par courrier : ProLodges SAS, 12 avenue de la Mer, 34000 Montpellier, France.
              </DotLi>
            </ul>
          </LegalSection>

          <LegalSection index={5} id="propriete" title="Propriété intellectuelle">
            <p>
              L&apos;ensemble des éléments composant le site prolodges.fr — notamment la marque
              ProLodges, les logos, la mascotte, la charte graphique, les textes, les
              illustrations, les photographies, les vidéos, la structure et le code source — est
              protégé par le droit de la propriété intellectuelle et demeure la propriété
              exclusive de ProLodges SAS ou de ses partenaires.
            </p>
            <p>
              Toute reproduction, représentation, modification, adaptation ou exploitation, totale
              ou partielle, de ces éléments, par quelque procédé que ce soit et sur quelque
              support que ce soit, est interdite sans l&apos;autorisation écrite et préalable de
              ProLodges SAS. Toute utilisation non autorisée est susceptible de constituer une
              contrefaçon au sens des articles L.335-2 et suivants du Code de la propriété
              intellectuelle.
            </p>
          </LegalSection>

          <LegalSection index={6} id="donnees" title="Données personnelles">
            <p>
              Les modalités de collecte et de traitement de vos données personnelles, ainsi que
              les droits dont vous disposez (accès, rectification, effacement, portabilité,
              opposition), sont détaillés dans notre{" "}
              <Link
                href="/confidentialite"
                className="font-semibold text-azure underline-offset-4 hover:underline"
              >
                Politique de Confidentialité
              </Link>
              .
            </p>
            <p>
              Pour toute demande relative à vos données, vous pouvez contacter notre équipe à
              l&apos;adresse{" "}
              <a
                href="mailto:privacy@prolodges.fr"
                className="font-semibold text-azure underline-offset-4 hover:underline"
              >
                privacy@prolodges.fr
              </a>
              .
            </p>
          </LegalSection>

          <LegalSection index={7} id="mediation" title="Médiation de la consommation">
            <p>
              Conformément aux articles L.612-1 et suivants du Code de la consommation, tout
              consommateur a le droit de recourir gratuitement à un médiateur de la consommation
              en vue de la résolution amiable d&apos;un litige l&apos;opposant à ProLodges SAS,
              après avoir préalablement adressé une réclamation écrite à nos services restée sans
              réponse satisfaisante.
            </p>
            <ul className="space-y-2.5">
              <DotLi>
                <Strong>Médiateur compétent</Strong> : CM2C — Centre de Médiation de la
                Consommation de Conciliateurs de Justice, 14 rue Saint-Jean, 75017 Paris —{" "}
                <a
                  href="https://www.cm2c.net"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-azure underline-offset-4 hover:underline"
                >
                  www.cm2c.net
                </a>
                .
              </DotLi>
              <DotLi>
                <Strong>Plateforme européenne de règlement en ligne des litiges (RLL)</Strong> :
                la Commission européenne met à disposition une plateforme accessible à
                l&apos;adresse{" "}
                <a
                  href="https://ec.europa.eu/consumers/odr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-azure underline-offset-4 hover:underline"
                >
                  ec.europa.eu/consumers/odr
                </a>
                .
              </DotLi>
            </ul>
          </LegalSection>

          <LegalSection index={8} id="credits" title="Crédits photos">
            <p>
              Les photographies d&apos;illustration du site proviennent de la banque
              d&apos;images{" "}
              <a
                href="https://unsplash.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-azure underline-offset-4 hover:underline"
              >
                Unsplash
              </a>{" "}
              et sont utilisées conformément à sa licence. Les photographies des espaces publiés
              sur la plateforme sont fournies par leurs hôtes, qui en garantissent les droits
              d&apos;utilisation.
            </p>
          </LegalSection>

          {/* Carte contact */}
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-navy-deep p-7 text-cream shadow-card sm:p-9">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-azure/20 blur-3xl"
              />
              <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/10">
                    <ShieldCheck className="h-5 w-5 text-azure-soft" aria-hidden />
                  </span>
                  <div>
                    <p className="font-display text-lg font-bold">Besoin d&apos;une précision ?</p>
                    <p className="mt-1 text-sm text-cream/70">
                      Notre équipe est disponible du lundi au vendredi, de 9h à 18h.
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 flex-wrap gap-3">
                  <a href="mailto:contact@prolodges.fr" className="btn-light">
                    <Mail className="h-4 w-4" aria-hidden />
                    contact@prolodges.fr
                  </a>
                  <a href="tel:+33467000000" className="btn-accent">
                    <Phone className="h-4 w-4" aria-hidden />
                    +33 4 67 00 00 00
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
