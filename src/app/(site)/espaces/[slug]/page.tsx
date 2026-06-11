import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Check,
  X,
  ChevronRight,
  Info,
  ListChecks,
  Receipt,
  AlertTriangle,
  CalendarDays,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import {
  hosts,
  reviews as allReviews,
  equipmentDetail,
  activities,
  charges,
  penalties,
  rules,
} from "@/lib/data";
import { getSpaceBySlug } from "@/lib/spaces-db";
import { RatingStars } from "@/components/ui/RatingStars";
import { Reveal } from "@/components/ui/Reveal";
import { Gallery } from "@/components/listing/Gallery";
import { BookingWidget } from "@/components/listing/BookingWidget";
import { HostCard } from "@/components/listing/HostCard";
import { MatchScore } from "@/components/listing/MatchScore";
import { Reviews } from "@/components/listing/Reviews";
import { MiniMap } from "@/components/listing/MiniMap";
import { Calendar } from "@/components/listing/Calendar";
import { Characteristics } from "@/components/listing/Characteristics";

// Live data: spaces can be added/removed from the back office at any time
export const dynamic = "force-dynamic";

const ABOUT = [
  "Studio lumineux de 60 m², idéalement situé dans le cœur du Port Marianne. L'espace bénéficie d'une lumière naturelle exceptionnelle grâce à ses trois grandes baies vitrées donnant sur une cour intérieure calme et arborée.",
  "Le sol en parquet massif chêne clair est parfait pour les pratiques pieds nus. Les murs sont habillés de deux façades de miroirs sur toute leur hauteur, et la sono intégrée Bluetooth diffuse une ambiance feutrée.",
  "La température est régulée par un système de climatisation réversible silencieux. La porte d'entrée est sécurisée par un digicode personnalisé 24h avant la réservation. L'accès PMR est possible via l'ascenseur de l'immeuble.",
];

function SectionLabel({
  icon: Icon,
  lead,
  accent,
}: {
  icon: typeof Info;
  lead: string;
  accent?: string;
}) {
  return (
    <h2 className="flex items-center gap-2.5 font-display text-2xl font-semibold text-ink sm:text-3xl">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-azure/10 text-azure">
        <Icon size={18} />
      </span>
      <span>
        {lead} {accent && <span className="text-azure">{accent}</span>}
      </span>
    </h2>
  );
}

export default async function SpaceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const space = await getSpaceBySlug(slug);
  if (!space) notFound();

  const host = hosts[space.hostId];

  return (
    <div className="bg-cream pt-[72px]">
      {/* Breadcrumb */}
      <div className="container-px pt-6">
        <nav className="flex items-center gap-1.5 text-[13px] text-muted">
          <Link href="/" className="transition-colors hover:text-ink">
            Accueil
          </Link>
          <ChevronRight size={13} className="text-muted/50" />
          <Link href="/espaces" className="transition-colors hover:text-ink">
            Espaces
          </Link>
          <ChevronRight size={13} className="text-muted/50" />
          <span className="font-semibold text-ink">{space.name}</span>
        </nav>
      </div>

      {/* Gallery */}
      <section className="container-px pt-5">
        <Gallery images={space.gallery} alt={space.name} match={space.match} />
      </section>

      {/* Title row */}
      <section className="container-px pt-7">
        <Reveal>
          <span className="eyebrow">{space.category}</span>
          <div className="mt-2 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
                {space.name}
              </h1>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted">
                <RatingStars
                  value={space.rating}
                  reviews={space.reviews}
                  starClassName="text-star"
                  className="text-ink"
                />
                <span className="hidden h-1 w-1 rounded-full bg-muted/40 sm:inline-block" />
                <span>
                  {space.city} · {space.district}
                </span>
                <span className="hidden h-1 w-1 rounded-full bg-muted/40 sm:inline-block" />
                <span>
                  Hôte{" "}
                  <Link
                    href={`/profil/${host.id}`}
                    className="font-semibold text-ink transition-colors hover:text-azure"
                  >
                    {host.name}
                  </Link>
                </span>
              </div>
            </div>

            {/* price tiers */}
            <div className="flex items-center gap-4 rounded-2xl border border-line bg-white px-5 py-3 shadow-soft">
              {(
                [
                  [space.price.hour, "heure"],
                  [space.price.day, "journée"],
                  [space.price.month, "mois"],
                ] as [number, string][]
              ).map(([v, unit], i) => (
                <div key={unit} className="flex items-center gap-4">
                  <div className="leading-none">
                    <span className="font-display text-xl font-semibold text-ink tabular-nums">
                      {v}€
                    </span>{" "}
                    <span className="text-[12px] text-muted">{unit}</span>
                  </div>
                  {i < 2 && <span className="h-7 w-px bg-line" />}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Two-column main area */}
      <section className="container-px py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-12">
          {/* LEFT — content */}
          <div className="min-w-0 space-y-14">
            {/* Host */}
            <Reveal>
              <div className="rounded-[1.9rem] bg-gradient-to-br from-steel to-steel-dark p-6 sm:p-8">
                <h2 className="mb-5 font-display text-2xl font-semibold text-white sm:text-3xl">
                  Votre hôte
                </h2>
                <HostCard host={host} />
              </div>
            </Reveal>

            {/* About */}
            <Reveal>
              <SectionLabel icon={Info} lead="À propos de" accent="cet espace" />
              <div className="mt-5 space-y-4 font-serif text-[15px] leading-relaxed text-ink/75">
                {ABOUT.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </Reveal>

            {/* Characteristics */}
            <Reveal>
              <SectionLabel icon={Sparkles} lead="Caractéristiques" />
              <div className="mt-6">
                <Characteristics />
              </div>
            </Reveal>

            {/* Equipment */}
            <Reveal>
              <SectionLabel icon={ListChecks} lead="Équipements" />
              <div className="mt-6 grid gap-x-10 gap-y-3 sm:grid-cols-2">
                <ul className="space-y-3">
                  {equipmentDetail.included.map((e) => (
                    <li key={e} className="flex items-start gap-3 text-[14px] text-ink/80">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-azure/12 text-azure">
                        <Check size={13} strokeWidth={3} />
                      </span>
                      {e}
                    </li>
                  ))}
                </ul>
                <ul className="space-y-3">
                  {equipmentDetail.excluded.map((e) => (
                    <li key={e} className="flex items-start gap-3 text-[14px] text-muted line-through decoration-muted/40">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-ink/5 text-muted no-underline">
                        <X size={13} strokeWidth={3} />
                      </span>
                      {e}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* Activities */}
            <Reveal>
              <SectionLabel icon={Sparkles} lead="Activités" accent="autorisées · interdites" />
              <div className="mt-6 space-y-5">
                <div>
                  <div className="mb-2.5 text-[12px] font-bold uppercase tracking-[0.14em] text-azure">
                    Autorisées
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activities.allowed.map((a) => (
                      <span
                        key={a}
                        className="inline-flex items-center gap-1.5 rounded-full bg-azure/10 px-3.5 py-1.5 text-[13px] font-semibold text-steel-dark ring-1 ring-azure/20"
                      >
                        <Check size={13} strokeWidth={3} className="text-azure" />
                        {a}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="mb-2.5 text-[12px] font-bold uppercase tracking-[0.14em] text-muted">
                    Interdites
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activities.forbidden.map((a) => (
                      <span
                        key={a}
                        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3.5 py-1.5 text-[13px] font-semibold text-muted line-through decoration-muted/40"
                      >
                        <X size={13} strokeWidth={3} className="no-underline" />
                        {a}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Charges + Penalties */}
            <div className="grid gap-10 sm:grid-cols-2">
              <Reveal>
                <SectionLabel icon={Receipt} lead="Charges incluses" />
                <dl className="mt-6 divide-y divide-line rounded-2xl border border-line bg-white px-5 shadow-soft">
                  {charges.map((c) => (
                    <div key={c.label} className="flex items-center justify-between gap-4 py-3.5">
                      <dt className="text-[13px] text-ink/75">{c.label}</dt>
                      <dd
                        className={
                          c.value === "Inclus"
                            ? "shrink-0 text-[13px] font-semibold text-azure"
                            : "shrink-0 text-[13px] font-semibold text-clay"
                        }
                      >
                        {c.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Reveal>

              <Reveal delay={0.05}>
                <SectionLabel icon={AlertTriangle} lead="Pénalités &amp; dépassements" />
                <dl className="mt-6 divide-y divide-line rounded-2xl border border-line bg-white px-5 shadow-soft">
                  {penalties.map((p) => (
                    <div key={p.label} className="flex items-center justify-between gap-4 py-3.5">
                      <dt className="text-[13px] text-ink/75">{p.label}</dt>
                      <dd className="shrink-0 text-[13px] font-bold text-ink tabular-nums">
                        {p.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>

            {/* Availability */}
            <Reveal>
              <SectionLabel icon={CalendarDays} lead="Disponibilités" />
              <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,420px)_1fr] lg:items-start">
                <Calendar />
                <div className="rounded-3xl bg-gradient-to-br from-navy-soft to-navy-deep p-6 text-cream sm:p-7">
                  <h3 className="font-display text-xl font-semibold text-white">
                    Réservez en toute sérénité
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-cream/70">
                    Sélectionnez un créneau dans le calendrier pour vérifier la disponibilité en
                    temps réel. La demande est gratuite et sans engagement.
                  </p>
                  <ul className="mt-5 space-y-3 text-[14px]">
                    {[
                      "Confirmation de l'hôte sous 2h",
                      "Annulation gratuite jusqu'à 24h",
                      "Paiement 100% sécurisé",
                    ].map((t) => (
                      <li key={t} className="flex items-center gap-2.5 text-cream/85">
                        <span className="grid h-5 w-5 place-items-center rounded-full bg-azure/25 text-azure-soft">
                          <Check size={12} strokeWidth={3} />
                        </span>
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>

            {/* Reviews */}
            <Reveal>
              <div id="avis">
                <Reviews rating={space.rating} total={space.reviews} reviews={allReviews} />
              </div>
            </Reveal>

            {/* Rules */}
            <Reveal>
              <SectionLabel icon={ShieldCheck} lead="Règles &amp; conditions" />
              <ul className="mt-6 grid gap-x-10 gap-y-3.5 sm:grid-cols-2">
                {rules.map((r) => (
                  <li key={r} className="flex items-start gap-3 text-[14px] text-ink/75">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-azure/12 text-azure">
                      <Check size={13} strokeWidth={3} />
                    </span>
                    {r}
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Mini map */}
            <Reveal>
              <SectionLabel icon={Info} lead="Localisation" accent="du quartier" />
              <div className="mt-6">
                <MiniMap city={space.city} district={space.district} />
              </div>
            </Reveal>
          </div>

          {/* RIGHT — sticky sidebar */}
          <aside className="lg:relative">
            <div className="space-y-5 lg:sticky lg:top-[88px]">
              <BookingWidget slug={space.slug} name={space.name} price={space.price} />
              <MatchScore match={space.match} />
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
