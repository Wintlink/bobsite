import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  Gem,
  HeartHandshake,
  Mail,
  MapPin,
  SlidersHorizontal,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Carrières · ProLodges",
  description:
    "Rejoignez l'équipe ProLodges à Montpellier : postes ouverts en tech, produit, marketing et opérations. Télétravail flexible, BSPCE et une mission qui a du sens.",
};

/* ------------------------------------------------------------------ */
/* Données                                                             */
/* ------------------------------------------------------------------ */

type Value = {
  icon: LucideIcon;
  title: string;
  text: string;
};

const VALUES: Value[] = [
  {
    icon: HeartHandshake,
    title: "Confiance",
    text: "Pas de micro-management : des objectifs clairs, de l'autonomie, et la transparence par défaut — sur la stratégie comme sur les chiffres.",
  },
  {
    icon: SlidersHorizontal,
    title: "Flexibilité",
    text: "Nous construisons un produit qui rend les espaces flexibles ; nous appliquons la même logique à nos horaires, nos outils et nos façons de travailler.",
  },
  {
    icon: Gem,
    title: "Excellence produit",
    text: "Le détail compte. Nous préférons livrer moins, mais livrer juste : chaque écran, chaque e-mail, chaque parcours est pensé pour nos praticiens.",
  },
  {
    icon: Users,
    title: "Esprit d'équipe",
    text: "On gagne ensemble. Les victoires se célèbrent en équipe, les erreurs se débriefent sans blâme, et l'entraide passe avant les ego.",
  },
];

const BENEFITS: string[] = [
  "Télétravail 3 jours / semaine",
  "BSPCE pour toutes et tous",
  "Mutuelle Alan prise en charge à 100 %",
  "Budget formation de 1 500 € / an",
  "MacBook + setup complet (écran, siège ergonomique)",
  "Locaux lumineux à Port Marianne, Montpellier",
  "Team building trimestriel (mer ou Cévennes)",
  "Congés illimités encadrés, avec un minimum garanti",
];

type Job = {
  title: string;
  contract: string;
  location: string;
  team: string;
  text: string;
};

const JOBS: Job[] = [
  {
    title: "Développeur·se Full-Stack TypeScript",
    contract: "CDI",
    location: "Montpellier / Remote",
    team: "Tech",
    text: "Next.js, Node et PostgreSQL au quotidien : vous faites évoluer la plateforme de réservation, du moteur de recherche à la facturation.",
  },
  {
    title: "Product Designer",
    contract: "CDI",
    location: "Montpellier / Remote",
    team: "Produit",
    text: "Vous concevez des parcours simples pour des praticiens pressés : recherche, réservation, gestion de planning — du discovery au design system.",
  },
  {
    title: "Growth Marketing Manager",
    contract: "CDI",
    location: "Montpellier / Remote",
    team: "Marketing",
    text: "Acquisition praticiens et propriétaires : SEO, partenariats avec les réseaux professionnels, campagnes locales dans nos villes d'ouverture.",
  },
  {
    title: "Customer Success Manager",
    contract: "CDI",
    location: "Montpellier",
    team: "Opérations",
    text: "Vous accompagnez nos hôtes et nos praticiens au quotidien : onboarding, qualité des annonces, résolution des litiges avec le sourire.",
  },
  {
    title: "Data Analyst",
    contract: "Alternance",
    location: "Montpellier",
    team: "Data",
    text: "Vous structurez nos données d'usage (occupation, conversion, rétention) et construisez les tableaux de bord qui guident nos décisions.",
  },
];

const PHOTOS = [
  "/images/profile/p-1.jpg",
  "/images/profile/p-2.jpg",
  "/images/profile/p-3.jpg",
  "/images/profile/p-4.jpg",
  "/images/profile/p-5.jpg",
  "/images/profile/p-6.jpg",
];

/* ------------------------------------------------------------------ */
/* Helpers locaux                                                      */
/* ------------------------------------------------------------------ */

function applyHref(jobTitle: string) {
  return `mailto:jobs@prolodges.fr?subject=${encodeURIComponent(
    `Candidature — ${jobTitle}`
  )}`;
}

function ValueCard({ value }: { value: Value }) {
  const Icon = value.icon;
  return (
    <div className="card-surface flex h-full flex-col gap-4 p-6 transition-transform duration-300 hover:-translate-y-1">
      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-azure-pale/60 text-azure">
        <Icon className="h-5 w-5" strokeWidth={2} />
      </span>
      <div>
        <h3 className="font-display text-lg font-semibold text-ink">
          {value.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink/75">{value.text}</p>
      </div>
    </div>
  );
}

function JobCard({ job }: { job: Job }) {
  return (
    <article className="card-surface flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
      <div className="min-w-0">
        <h3 className="font-display text-lg font-semibold text-ink">
          {job.title}
        </h3>
        <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-ink/70">
          {job.text}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <span className="chip-line">{job.contract}</span>
          <span className="chip-line">
            <MapPin className="h-3 w-3" />
            {job.location}
          </span>
          <span className="chip-line">Équipe {job.team}</span>
        </div>
      </div>
      <a
        href={applyHref(job.title)}
        className="btn-accent shrink-0 self-start sm:self-center"
        aria-label={`Postuler au poste ${job.title}`}
      >
        Postuler
        <ArrowRight className="h-4 w-4" />
      </a>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function CarrieresPage() {
  return (
    <div className="pt-[110px]">
      {/* ----------------------------- Hero ----------------------------- */}
      <section className="container-px pb-14 pt-10 sm:pt-16">
        <Reveal className="max-w-3xl">
          <span className="eyebrow mb-4 inline-block">On recrute</span>
          <h1 className="font-display text-4xl font-bold leading-[1.04] text-ink sm:text-6xl">
            Rejoignez l&apos;aventure{" "}
            <span className="text-azure">ProLodges</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink/75 sm:text-lg">
            Nous construisons la première marketplace française d&apos;espaces
            professionnels flexibles pour les métiers du bien-être, du soin et
            du sport. Une équipe soudée basée à Montpellier, du télétravail
            flexible, et un produit utilisé chaque jour par des praticiens
            partout en France.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#postes" className="btn-primary">
              Voir les postes ouverts
              <ArrowDown className="h-4 w-4" />
            </a>
            <a
              href={applyHref("Candidature spontanée")}
              className="btn-ghost"
            >
              <Mail className="h-4 w-4" />
              Candidature spontanée
            </a>
          </div>
        </Reveal>

        {/* Bandeau photos équipe */}
        <StaggerGroup className="mt-14 grid grid-cols-3 gap-3 sm:grid-cols-6 sm:gap-4">
          {PHOTOS.map((src, i) => (
            <StaggerItem
              key={src}
              className={i % 2 === 1 ? "sm:translate-y-5" : undefined}
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl ring-1 ring-line/70 shadow-soft">
                <Image
                  src={src}
                  alt={`Membre de l'équipe ProLodges ${i + 1}`}
                  fill
                  sizes="(max-width: 640px) 33vw, 200px"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* -------------------------- Nos valeurs -------------------------- */}
      <section className="bg-sand/60 py-16 sm:py-20">
        <div className="container-px">
          <Reveal>
            <SectionHeading
              eyebrow="Notre culture"
              lead="Nos"
              accent="valeurs"
              size="md"
            />
            <p className="mt-4 max-w-2xl text-ink/70">
              Quatre principes simples qui guident nos décisions produit, nos
              recrutements et notre quotidien d&apos;équipe.
            </p>
          </Reveal>
          <StaggerGroup className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((value) => (
              <StaggerItem key={value.title} className="h-full">
                <ValueCard value={value} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* --------------------------- Avantages --------------------------- */}
      <section className="container-px py-16 sm:py-20">
        <Reveal>
          <SectionHeading
            eyebrow="Ce qu'on vous offre"
            lead="Des avantages"
            accent="concrets"
            size="md"
          />
          <p className="mt-4 max-w-2xl text-ink/70">
            Au-delà du salaire, nous investissons dans votre équilibre, votre
            montée en compétences et votre confort de travail.
          </p>
        </Reveal>
        <StaggerGroup className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((benefit) => (
            <StaggerItem key={benefit} className="h-full">
              <div className="flex h-full items-start gap-3 rounded-2xl border border-line bg-white px-4 py-4 shadow-soft">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-azure" />
                <span className="text-sm font-semibold leading-snug text-ink/85">
                  {benefit}
                </span>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* ------------------------- Postes ouverts ------------------------ */}
      <section id="postes" className="scroll-mt-[110px] bg-parchment/70 py-16 sm:py-20">
        <div className="container-px">
          <Reveal>
            <SectionHeading
              eyebrow="Postes ouverts"
              lead="5 opportunités"
              accent="à saisir"
              size="md"
            />
            <p className="mt-4 max-w-2xl text-ink/70">
              Toutes nos offres incluent un processus court (3 étapes, réponse
              sous 7 jours) et un échange transparent sur la rémunération dès
              le premier appel.
            </p>
          </Reveal>
          <StaggerGroup className="mt-10 flex flex-col gap-4">
            {JOBS.map((job) => (
              <StaggerItem key={job.title}>
                <JobCard job={job} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ----------------------- Bande finale navy ----------------------- */}
      <section className="container-px py-16 sm:py-20">
        <Reveal>
          <div className="relative overflow-hidden rounded-4xl bg-navy-deep px-6 py-14 text-center shadow-float sm:px-12 sm:py-16">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-azure/20 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-steel/20 blur-3xl"
            />
            <div className="relative mx-auto max-w-2xl">
              <span className="eyebrow text-azure-soft">
                Candidature spontanée
              </span>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-cream sm:text-4xl">
                Pas de poste qui vous correspond&nbsp;?
              </h2>
              <p className="mt-4 text-cream/75">
                Nous sommes toujours curieux de rencontrer des personnes qui
                partagent nos valeurs. Envoyez-nous votre CV et quelques lignes
                sur ce que vous aimeriez construire chez ProLodges — nous
                répondons à toutes les candidatures.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={applyHref("Candidature spontanée")}
                  className="btn-accent"
                >
                  <Mail className="h-4 w-4" />
                  Envoyer une candidature spontanée
                </a>
                <a href="mailto:jobs@prolodges.fr" className="btn-light">
                  jobs@prolodges.fr
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
