import type { Metadata } from "next";
import {
  Clock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { ContactForm } from "./_components";

export const metadata: Metadata = {
  title: "Nous contacter · ProLodges",
  description:
    "Une question, un problème de réservation ou un espace à proposer ? Contactez l'équipe ProLodges à Montpellier : réponse sous 24 h ouvrées.",
};

type ContactCard = {
  icon: LucideIcon;
  label: string;
  value: string;
  detail: string;
  href?: string;
  tone: "azure" | "steel";
};

const CONTACT_CARDS: ContactCard[] = [
  {
    icon: Mail,
    label: "Email",
    value: "contact@prolodges.fr",
    detail: "Réponse sous 24 h ouvrées",
    href: "mailto:contact@prolodges.fr",
    tone: "azure",
  },
  {
    icon: Phone,
    label: "Téléphone",
    value: "+33 4 67 00 00 00",
    detail: "Appel non surtaxé",
    href: "tel:+33467000000",
    tone: "steel",
  },
  {
    icon: MapPin,
    label: "Adresse",
    value: "12 avenue de la Mer",
    detail: "34000 Montpellier, France",
    tone: "azure",
  },
  {
    icon: Clock,
    label: "Horaires",
    value: "Lun – Ven · 9 h – 18 h",
    detail: "Hors jours fériés",
    tone: "steel",
  },
];

function InfoCard({ card }: { card: ContactCard }) {
  const Icon = card.icon;
  const chipClasses =
    card.tone === "azure"
      ? "bg-azure-pale/60 text-azure"
      : "bg-steel/15 text-steel-dark";

  const inner = (
    <div className="card-surface flex h-full items-start gap-4 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card">
      <span
        className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${chipClasses}`}
      >
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
          {card.label}
        </p>
        <p className="mt-1 break-words font-display text-[15px] font-semibold text-ink">
          {card.value}
        </p>
        <p className="mt-0.5 text-xs text-muted">{card.detail}</p>
      </div>
    </div>
  );

  return card.href ? (
    <a href={card.href} className="block focus-visible:outline-none">
      {inner}
    </a>
  ) : (
    inner
  );
}

export default function ContactPage() {
  return (
    <div className="pt-[110px] pb-24">
      {/* ----------------------------- Hero ----------------------------- */}
      <section className="container-px pt-10 pb-12 sm:pt-14 sm:pb-16">
        <Reveal>
          <div className="max-w-2xl">
            <span className="eyebrow mb-3 inline-block">Contact</span>
            <h1 className="font-display text-4xl font-bold leading-[1.05] text-ink sm:text-5xl">
              Nous <span className="text-azure">contacter</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-ink/75 sm:text-lg">
              Une question sur une réservation, un espace à proposer ou une
              demande presse&nbsp;? Notre équipe basée à Montpellier est à votre
              écoute et vous répond sous 24&nbsp;h ouvrées.
            </p>
          </div>
        </Reveal>
      </section>

      {/* --------------------- Deux colonnes ---------------------------- */}
      <section className="container-px">
        <div className="grid items-start gap-10 lg:grid-cols-[5fr_7fr] lg:gap-14">
          {/* Colonne gauche : coordonnées */}
          <div>
            <StaggerGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {CONTACT_CARDS.map((card) => (
                <StaggerItem key={card.label}>
                  <InfoCard card={card} />
                </StaggerItem>
              ))}
            </StaggerGroup>

            <Reveal delay={0.2} className="mt-6">
              <div className="flex items-start gap-4 rounded-3xl bg-azure-pale/40 p-5 ring-1 ring-azure-pale">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white text-azure shadow-soft">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <p className="text-sm leading-relaxed text-ink/75">
                  <span className="font-semibold text-ink">
                    Vous êtes entre de bonnes mains.
                  </span>{" "}
                  Chaque demande est lue par un membre de l&rsquo;équipe — pas
                  de robot. Pour un incident en cours de réservation,
                  privilégiez le téléphone&nbsp;: c&rsquo;est le canal le plus
                  rapide.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Colonne droite : formulaire */}
          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
