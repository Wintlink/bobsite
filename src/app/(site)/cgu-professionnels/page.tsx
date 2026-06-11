import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { Check, FileText, Scale, CalendarClock, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "CGU Professionnels · ProLodges",
  description:
    "Conditions Générales d'Utilisation applicables aux Professionnels réservant un espace sur ProLodges : abonnements, paiement, annulation, obligations et responsabilité.",
};

/* ---------------------------------------------------------------- */
/* Helpers (colocated, self-contained)                               */
/* ---------------------------------------------------------------- */

function Article({
  index,
  title,
  children,
}: {
  index: number;
  title: string;
  children: ReactNode;
}) {
  return (
    <Reveal>
      <article id={`article-${index}`} className="card-surface p-6 sm:p-8">
        <div className="flex items-start gap-4 sm:gap-5">
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-azure-pale/60 font-display text-sm font-bold text-azure">
            {index}
          </span>
          <div className="min-w-0">
            <h2 className="font-display text-xl font-semibold leading-snug text-ink sm:text-2xl">
              {title}
            </h2>
            <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-ink/75">
              {children}
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function Li({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-start gap-2.5">
      <Check className="mt-1 h-4 w-4 shrink-0 text-azure" strokeWidth={2.5} />
      <span>{children}</span>
    </li>
  );
}

function PlanCard({
  name,
  price,
  commission,
  highlight,
}: {
  name: string;
  price: string;
  commission: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl border p-4 text-center ${
        highlight
          ? "border-azure/40 bg-azure-pale/30"
          : "border-line bg-parchment/50"
      }`}
    >
      <p className="font-display text-sm font-bold text-navy">{name}</p>
      <p className="mt-1 font-display text-2xl font-bold text-ink">{price}</p>
      <p className="text-xs text-muted">par mois</p>
      <p className="mt-2 inline-block rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-navy ring-1 ring-line">
        Commission : {commission}
      </p>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* Page                                                              */
/* ---------------------------------------------------------------- */

export default function CguProfessionnelsPage() {
  return (
    <div className="pt-[110px]">
      {/* Hero band ------------------------------------------------- */}
      <section className="bg-navy-deep text-cream">
        <div className="container-px py-14 sm:py-20">
          <Reveal>
            <div className="max-w-3xl">
              <span className="eyebrow text-azure-soft">Cadre juridique</span>
              <h1 className="mt-3 font-display text-4xl font-bold leading-[1.05] sm:text-5xl">
                Conditions Générales d&rsquo;Utilisation —{" "}
                <span className="text-azure-soft">Professionnels</span>
              </h1>
              <p className="mt-5 max-w-2xl text-cream/70">
                Les présentes conditions encadrent l&rsquo;utilisation de la
                plateforme ProLodges par les praticiens, coachs et thérapeutes
                qui réservent un espace professionnel.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-cream/90">
                  <CalendarClock className="h-3.5 w-3.5 text-azure-soft" />
                  Dernière mise à jour : 1er juin 2026
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-cream/90">
                  <FileText className="h-3.5 w-3.5 text-azure-soft" />
                  11 articles
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-cream/90">
                  <Scale className="h-3.5 w-3.5 text-azure-soft" />
                  Droit français
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Articles --------------------------------------------------- */}
      <section className="container-px py-14 sm:py-20">
        <div className="mx-auto max-w-3xl space-y-6">
          <Article index={1} title="Objet">
            <p>
              Les présentes Conditions Générales d&rsquo;Utilisation (les «
              CGU ») ont pour objet de définir les conditions dans lesquelles
              les professionnels du bien-être, du soin et du sport (les «
              Professionnels ») accèdent à la plateforme ProLodges et
              réservent des espaces de travail flexibles proposés par des
              hôtes indépendants (les « Hôtes »).
            </p>
            <p>
              La plateforme est éditée par ProLodges SAS, 12 avenue de la Mer,
              34000 Montpellier, France — RCS Montpellier 923 456 789 (« la
              Société »). ProLodges agit en qualité d&rsquo;intermédiaire de
              mise en relation et n&rsquo;est partie à aucun contrat de mise à
              disposition d&rsquo;espace conclu entre un Professionnel et un
              Hôte.
            </p>
            <p>
              Toute réservation effectuée sur la plateforme emporte
              acceptation pleine et entière des présentes CGU.
            </p>
          </Article>

          <Article index={2} title="Inscription et compte">
            <p>
              L&rsquo;inscription est réservée aux personnes physiques
              majeures exerçant une activité professionnelle et aux personnes
              morales régulièrement immatriculées. Lors de la création du
              compte, le Professionnel s&rsquo;engage à fournir des
              informations exactes, complètes et à jour, notamment :
            </p>
            <ul className="space-y-2">
              <Li>son identité ou sa dénomination sociale et son numéro SIREN/SIRET ;</Li>
              <Li>sa discipline et, le cas échéant, ses diplômes ou numéro ADELI/RPPS ;</Li>
              <Li>une adresse e-mail valide et un moyen de paiement à son nom.</Li>
            </ul>
            <p>
              Le compte est strictement personnel. Le Professionnel est seul
              responsable de la confidentialité de ses identifiants et de
              toute activité réalisée depuis son compte. Toute utilisation
              frauduleuse doit être signalée sans délai à{" "}
              <a
                href="mailto:contact@prolodges.fr"
                className="font-semibold text-azure underline-offset-2 hover:underline"
              >
                contact@prolodges.fr
              </a>
              .
            </p>
          </Article>

          <Article index={3} title="Réservation d’un espace">
            <p>
              Le Professionnel sélectionne un espace, un créneau et, le cas
              échéant, des équipements complémentaires. La réservation devient
              ferme à la double condition de la confirmation par l&rsquo;Hôte
              (ou réservation instantanée lorsque l&rsquo;option est activée)
              et de l&rsquo;encaissement du paiement.
            </p>
            <p>
              Un récapitulatif détaillant l&rsquo;espace, le créneau, le prix
              total, la commission éventuelle et les conditions
              d&rsquo;annulation est adressé par e-mail au Professionnel
              immédiatement après confirmation. Ce récapitulatif vaut preuve
              de la réservation.
            </p>
            <p>
              Les espaces sont réservés à un usage strictement professionnel,
              conforme à la description publiée par l&rsquo;Hôte (capacité
              d&rsquo;accueil, activités autorisées, horaires).
            </p>
          </Article>

          <Article index={4} title="Tarifs des abonnements">
            <p>
              L&rsquo;accès à la plateforme est proposé selon trois formules
              d&rsquo;abonnement mensuel, sans engagement de durée :
            </p>
            <div className="grid gap-3 sm:grid-cols-3">
              <PlanCard name="Découverte" price="0 €" commission="10 %" />
              <PlanCard name="Premium" price="49 €" commission="0 %" highlight />
              <PlanCard name="Expert" price="99 €" commission="0 %" />
            </div>
            <p>
              La commission indiquée s&rsquo;applique au montant TTC de chaque
              réservation. Elle est de 10 % pour l&rsquo;offre Découverte et
              de 0 % pour les offres Premium et Expert. Les prix
              s&rsquo;entendent toutes taxes comprises ; toute évolution
              tarifaire sera notifiée au moins trente (30) jours avant son
              entrée en vigueur et n&rsquo;affectera pas les réservations déjà
              confirmées.
            </p>
            <p>
              L&rsquo;abonnement est résiliable à tout moment depuis
              l&rsquo;espace personnel ; la résiliation prend effet à la fin
              de la période mensuelle en cours.
            </p>
          </Article>

          <Article index={5} title="Paiement sécurisé">
            <p>
              Les paiements sont traités par notre prestataire de services de
              paiement Stripe Payments Europe Ltd, agréé en qualité
              d&rsquo;établissement de monnaie électronique. ProLodges ne
              stocke aucune donnée de carte bancaire sur ses serveurs.
            </p>
            <ul className="space-y-2">
              <Li>
                Le montant total est débité au moment de la confirmation de la
                réservation ;
              </Li>
              <Li>
                les transactions sont chiffrées (TLS) et soumises à
                l&rsquo;authentification forte (3-D Secure) conformément à la
                directive DSP2 ;
              </Li>
              <Li>
                une facture est mise à disposition dans l&rsquo;espace
                personnel du Professionnel pour chaque réservation et chaque
                échéance d&rsquo;abonnement.
              </Li>
            </ul>
          </Article>

          <Article index={6} title="Annulation et remboursement">
            <p>
              Le Professionnel peut annuler une réservation depuis son espace
              personnel selon le barème suivant :
            </p>
            <ul className="space-y-2">
              <Li>
                <strong className="font-semibold text-ink">
                  Annulation gratuite
                </strong>{" "}
                jusqu&rsquo;à 24 heures avant le début du créneau :
                remboursement intégral ;
              </Li>
              <Li>
                <strong className="font-semibold text-ink">
                  Annulation à moins de 24 heures
                </strong>{" "}
                du début du créneau : retenue de 50 % du montant de la
                réservation ;
              </Li>
              <Li>
                <strong className="font-semibold text-ink">
                  Non-présentation
                </strong>{" "}
                (« no-show ») : retenue de 100 % du montant, aucun
                remboursement n&rsquo;étant dû.
              </Li>
            </ul>
            <p>
              Les remboursements sont effectués sur le moyen de paiement
              utilisé lors de la réservation, dans un délai maximum de dix
              (10) jours ouvrés. En cas d&rsquo;annulation imputable à
              l&rsquo;Hôte, le Professionnel est intégralement remboursé, quel
              que soit le délai.
            </p>
          </Article>

          <Article index={7} title="Obligations du Professionnel">
            <p>
              Pendant toute la durée d&rsquo;utilisation de la plateforme, le
              Professionnel s&rsquo;engage à :
            </p>
            <ul className="space-y-2">
              <Li>
                détenir une assurance responsabilité civile professionnelle
                (RC pro) en cours de validité couvrant son activité, et en
                justifier sur demande de ProLodges ou de l&rsquo;Hôte ;
              </Li>
              <Li>
                exercer uniquement les activités déclarées lors de la
                réservation et disposer des qualifications légalement requises ;
              </Li>
              <Li>
                respecter le règlement intérieur de l&rsquo;espace, les
                horaires réservés, la capacité maximale ainsi que les
                consignes d&rsquo;hygiène et de sécurité communiquées par
                l&rsquo;Hôte ;
              </Li>
              <Li>
                restituer l&rsquo;espace dans son état initial et signaler
                immédiatement toute dégradation ou anomalie ;
              </Li>
              <Li>
                ne pas contourner la plateforme en concluant directement avec
                un Hôte rencontré via ProLodges une prestation identique afin
                d&rsquo;éviter la commission.
              </Li>
            </ul>
          </Article>

          <Article index={8} title="Score de matching et avis">
            <p>
              ProLodges propose un score de matching indicatif, calculé
              automatiquement à partir des critères renseignés par le
              Professionnel (discipline, équipements recherchés, zone
              géographique, budget) et des caractéristiques des espaces. Ce
              score constitue une aide à la décision et ne garantit en aucun
              cas l&rsquo;adéquation de l&rsquo;espace aux besoins du
              Professionnel.
            </p>
            <p>
              À l&rsquo;issue de chaque réservation honorée, le Professionnel
              peut publier un avis et une note sur l&rsquo;espace. Les avis
              doivent être sincères, fondés sur une expérience réelle et
              exempts de propos injurieux, diffamatoires ou discriminatoires.
              ProLodges se réserve le droit de retirer tout avis contraire aux
              présentes CGU ou à la loi, conformément à sa charte de
              modération.
            </p>
          </Article>

          <Article index={9} title="Responsabilité">
            <p>
              ProLodges met en œuvre tous les moyens raisonnables pour assurer
              la disponibilité et la sécurité de la plateforme, sans pouvoir
              garantir une accessibilité continue. La Société ne saurait être
              tenue responsable :
            </p>
            <ul className="space-y-2">
              <Li>
                de l&rsquo;inexactitude des informations publiées par les
                Hôtes, dont ces derniers demeurent seuls responsables ;
              </Li>
              <Li>
                des dommages corporels, matériels ou immatériels survenus au
                sein des espaces, qui relèvent de la relation contractuelle
                entre le Professionnel et l&rsquo;Hôte ;
              </Li>
              <Li>
                des interruptions de service imputables à la maintenance, à un
                cas de force majeure ou au fait d&rsquo;un tiers.
              </Li>
            </ul>
            <p>
              En tout état de cause, la responsabilité de ProLodges, si elle
              était retenue, serait limitée au montant des sommes
              effectivement perçues par la Société au titre des douze (12)
              derniers mois précédant le fait générateur.
            </p>
          </Article>

          <Article index={10} title="Résiliation">
            <p>
              Le Professionnel peut clôturer son compte à tout moment depuis
              son espace personnel ou par demande écrite à{" "}
              <a
                href="mailto:contact@prolodges.fr"
                className="font-semibold text-azure underline-offset-2 hover:underline"
              >
                contact@prolodges.fr
              </a>
              . La clôture prend effet après exécution des réservations en
              cours et apurement des sommes dues.
            </p>
            <p>
              ProLodges peut suspendre ou résilier, après mise en demeure
              restée sans effet pendant huit (8) jours — ou immédiatement en
              cas de manquement grave (fraude, fausses déclarations, mise en
              danger d&rsquo;autrui, contournement répété de la plateforme) —
              le compte d&rsquo;un Professionnel ne respectant pas les
              présentes CGU. Les sommes correspondant à des réservations non
              exécutées du fait de la résiliation sont remboursées.
            </p>
          </Article>

          <Article index={11} title="Droit applicable et juridiction compétente">
            <p>
              Les présentes CGU sont régies par le droit français. En cas de
              litige, les parties s&rsquo;efforceront de trouver une solution
              amiable ; le Professionnel consommateur peut recourir
              gratuitement à un médiateur de la consommation.
            </p>
            <p>
              À défaut d&rsquo;accord amiable, tout litige relatif à la
              validité, l&rsquo;interprétation ou l&rsquo;exécution des
              présentes CGU sera soumis aux tribunaux compétents de
              Montpellier, sous réserve des règles d&rsquo;ordre public
              applicables aux consommateurs.
            </p>
            <p className="text-sm text-muted">
              Contact : ProLodges SAS, 12 avenue de la Mer, 34000 Montpellier,
              France — contact@prolodges.fr — +33 4 67 00 00 00.
            </p>
          </Article>

          {/* Cross link ------------------------------------------- */}
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-4 rounded-3xl bg-sand p-6 ring-1 ring-line/70 sm:flex-row sm:items-center sm:p-8">
              <div>
                <p className="font-display text-lg font-semibold text-ink">
                  Vous proposez un espace à la location ?
                </p>
                <p className="mt-1 text-sm text-ink/70">
                  Consultez les conditions applicables aux Hôtes de la
                  plateforme.
                </p>
              </div>
              <Link href="/cgu-hotes" className="btn-primary shrink-0">
                CGU Hôtes
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>

        <p className="mt-16 select-none text-center text-[9px] text-ink/15">Site créé par Bobinus, premier roi des neuils.</p>
      </section>
    </div>
  );
}
