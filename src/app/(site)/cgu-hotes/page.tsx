import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { Check, FileText, Scale, CalendarClock, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "CGU Hôtes · ProLodges",
  description:
    "Conditions Générales d'Utilisation applicables aux Hôtes publiant un espace sur ProLodges : publication, commission, reversements Stripe Connect, obligations et résiliation.",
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

function CommissionCard({
  plan,
  rate,
  note,
  highlight,
}: {
  plan: string;
  rate: string;
  note: string;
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
      <p className="font-display text-sm font-bold text-navy">{plan}</p>
      <p className="mt-1 font-display text-2xl font-bold text-ink">{rate}</p>
      <p className="text-xs text-muted">{note}</p>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* Page                                                              */
/* ---------------------------------------------------------------- */

export default function CguHotesPage() {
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
                <span className="text-azure-soft">Hôtes</span>
              </h1>
              <p className="mt-5 max-w-2xl text-cream/70">
                Les présentes conditions encadrent la publication et la
                location d&rsquo;espaces professionnels sur la plateforme
                ProLodges par les propriétaires et gestionnaires de lieux.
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
              CGU ») définissent les conditions dans lesquelles toute personne
              physique ou morale disposant d&rsquo;un espace adapté aux
              activités de bien-être, de soin ou de sport (l&rsquo;« Hôte »)
              le publie sur la plateforme ProLodges et le met à disposition de
              professionnels inscrits (les « Professionnels »).
            </p>
            <p>
              La plateforme est éditée par ProLodges SAS, 12 avenue de la Mer,
              34000 Montpellier, France — RCS Montpellier 923 456 789 (« la
              Société »). ProLodges agit en qualité d&rsquo;intermédiaire de
              mise en relation : le contrat de mise à disposition de
              l&rsquo;espace est conclu directement entre l&rsquo;Hôte et le
              Professionnel.
            </p>
            <p>
              La publication d&rsquo;une annonce emporte acceptation pleine et
              entière des présentes CGU.
            </p>
          </Article>

          <Article index={2} title="Publication d’un espace">
            <p>
              L&rsquo;Hôte rédige son annonce sous sa seule responsabilité. Il
              s&rsquo;engage à fournir des informations exactes, complètes et
              maintenues à jour, notamment :
            </p>
            <ul className="space-y-2">
              <Li>
                la description fidèle de l&rsquo;espace : superficie, capacité
                d&rsquo;accueil, équipements, accessibilité PMR, conditions
                d&rsquo;accès ;
              </Li>
              <Li>
                des photographies conformes à l&rsquo;état réel et actuel des
                lieux, libres de droits et exemptes de retouches trompeuses ;
              </Li>
              <Li>
                les tarifs horaires ou journaliers, les éventuels frais
                annexes (ménage, consommables) et le règlement intérieur
                applicable ;
              </Li>
              <Li>
                les activités autorisées et, le cas échéant, les restrictions
                particulières (nuisances sonores, matériel lourd, etc.).
              </Li>
            </ul>
            <p>
              L&rsquo;Hôte garantit détenir tous les droits et autorisations
              nécessaires à la mise à disposition de l&rsquo;espace (titre de
              propriété, bail autorisant la sous-location ou le prêt à usage,
              autorisation de copropriété le cas échéant).
            </p>
          </Article>

          <Article index={3} title="Validation et mise en ligne">
            <p>
              Chaque annonce fait l&rsquo;objet d&rsquo;une revue par les
              équipes ProLodges avant sa première mise en ligne :
              vérification de la cohérence des informations, de la qualité des
              photographies et de la conformité de l&rsquo;espace aux
              catégories de la plateforme. Cette revue intervient en règle
              générale sous deux (2) jours ouvrés.
            </p>
            <p>
              ProLodges peut refuser ou suspendre la publication de toute
              annonce incomplète, trompeuse, contraire à la loi ou aux
              présentes CGU, sans que ce contrôle ne constitue une
              quelconque garantie quant à la conformité réglementaire de
              l&rsquo;espace, laquelle demeure de la responsabilité exclusive
              de l&rsquo;Hôte. Toute modification substantielle de
              l&rsquo;annonce peut donner lieu à une nouvelle revue.
            </p>
          </Article>

          <Article index={4} title="Commission de la plateforme">
            <p>
              En contrepartie du service d&rsquo;intermédiation, ProLodges
              perçoit une commission calculée sur le montant TTC de chaque
              réservation confirmée. Le taux dépend de la formule
              d&rsquo;abonnement souscrite par le Professionnel qui réserve :
            </p>
            <div className="grid gap-3 sm:grid-cols-3">
              <CommissionCard
                plan="Découverte"
                rate="10 %"
                note="prélevée sur la réservation"
              />
              <CommissionCard
                plan="Premium"
                rate="0 %"
                note="aucune commission"
                highlight
              />
              <CommissionCard
                plan="Expert"
                rate="0 %"
                note="aucune commission"
              />
            </div>
            <p>
              La commission est déduite automatiquement du montant reversé à
              l&rsquo;Hôte. Un relevé mensuel détaillant les réservations, les
              commissions prélevées et les montants nets est mis à disposition
              dans l&rsquo;espace Hôte.
            </p>
          </Article>

          <Article index={5} title="Reversement des paiements">
            <p>
              Les encaissements et reversements sont opérés par Stripe
              Payments Europe Ltd via le service Stripe Connect.
              L&rsquo;ouverture d&rsquo;un compte Stripe Connect et la
              validation des éléments d&rsquo;identification (KYC) sont des
              conditions préalables à tout reversement.
            </p>
            <ul className="space-y-2">
              <Li>
                le montant net (prix de la réservation diminué de
                l&rsquo;éventuelle commission) est reversé sur le compte
                bancaire de l&rsquo;Hôte sous sept (7) jours suivant la
                réalisation du créneau réservé ;
              </Li>
              <Li>
                en cas de litige déclaré dans ce délai, le reversement est
                suspendu jusqu&rsquo;à sa résolution ;
              </Li>
              <Li>
                l&rsquo;Hôte demeure seul responsable de ses obligations
                fiscales et sociales (déclaration des revenus perçus, TVA le
                cas échéant). ProLodges procède aux déclarations imposées aux
                plateformes par la réglementation en vigueur (DAC7).
              </Li>
            </ul>
          </Article>

          <Article index={6} title="Calendrier et disponibilités">
            <p>
              L&rsquo;Hôte tient à jour le calendrier de disponibilités de son
              espace depuis son tableau de bord. Toute plage affichée comme
              disponible est réputée réservable ; l&rsquo;Hôte s&rsquo;engage
              à honorer les réservations confirmées sur ces plages.
            </p>
            <p>
              L&rsquo;Hôte peut activer la réservation instantanée ou choisir
              de valider manuellement chaque demande, dans un délai maximal de
              vingt-quatre (24) heures. Passé ce délai, la demande expire et
              le Professionnel est intégralement remboursé. Des
              synchronisations de calendriers externes (iCal) sont proposées à
              titre de commodité, sans garantie d&rsquo;absence de conflit de
              réservation.
            </p>
          </Article>

          <Article index={7} title="Obligations de l’Hôte">
            <p>L&rsquo;Hôte s&rsquo;engage pendant toute la durée de publication à :</p>
            <ul className="space-y-2">
              <Li>
                maintenir l&rsquo;espace conforme à son annonce ainsi
                qu&rsquo;aux normes applicables, notamment en matière
                d&rsquo;hygiène, d&rsquo;accessibilité et de réglementation
                des établissements recevant du public (ERP) lorsque celle-ci
                s&rsquo;applique ;
              </Li>
              <Li>
                garantir la sécurité des lieux : installations électriques
                vérifiées, extincteurs en cours de validité, issues dégagées,
                affichage des consignes ;
              </Li>
              <Li>
                souscrire et maintenir une assurance multirisque propriétaire
                ou exploitant couvrant la mise à disposition de l&rsquo;espace
                à des tiers, et en justifier sur demande ;
              </Li>
              <Li>
                fournir un accès effectif à l&rsquo;espace aux horaires
                réservés (remise de clés, code ou présence sur place) ;
              </Li>
              <Li>
                ne pas solliciter de paiement en dehors de la plateforme pour
                une réservation issue de ProLodges.
              </Li>
            </ul>
          </Article>

          <Article index={8} title="Annulations par l’Hôte">
            <p>
              L&rsquo;annulation d&rsquo;une réservation confirmée par
              l&rsquo;Hôte doit rester exceptionnelle. Elle entraîne le
              remboursement intégral et immédiat du Professionnel ainsi que
              l&rsquo;application des pénalités suivantes :
            </p>
            <ul className="space-y-2">
              <Li>
                annulation plus de 7 jours avant le créneau : avertissement et
                mention visible sur la fiche de l&rsquo;espace ;
              </Li>
              <Li>
                annulation entre 7 jours et 24 heures avant le créneau :
                frais forfaitaires de 25 € déduits des prochains reversements ;
              </Li>
              <Li>
                annulation à moins de 24 heures ou absence d&rsquo;accès à
                l&rsquo;espace : frais forfaitaires de 50 € et baisse de
                visibilité temporaire de l&rsquo;annonce dans les résultats de
                recherche.
              </Li>
            </ul>
            <p>
              Trois annulations imputables à l&rsquo;Hôte sur une période de
              douze (12) mois peuvent entraîner la suspension de
              l&rsquo;annonce dans les conditions de l&rsquo;article 10. Les
              annulations justifiées par un cas de force majeure dûment
              documenté ne donnent lieu à aucune pénalité.
            </p>
          </Article>

          <Article index={9} title="Avis et notation">
            <p>
              À l&rsquo;issue de chaque réservation honorée, le Professionnel
              peut noter l&rsquo;espace et publier un avis. La note moyenne et
              les avis sont affichés publiquement sur la fiche de
              l&rsquo;espace et participent à son classement dans les
              résultats de recherche.
            </p>
            <p>
              L&rsquo;Hôte dispose d&rsquo;un droit de réponse public sur
              chaque avis. Il s&rsquo;interdit de solliciter des avis de
              complaisance, de proposer une contrepartie en échange d&rsquo;un
              avis ou de publier des avis sur ses propres espaces. ProLodges
              modère les avis conformément à sa charte : seuls les avis issus
              d&rsquo;une réservation effective sont publiés, et tout contenu
              illicite ou injurieux est retiré.
            </p>
          </Article>

          <Article index={10} title="Suspension et résiliation">
            <p>
              L&rsquo;Hôte peut retirer une annonce ou clôturer son compte à
              tout moment depuis son tableau de bord, sous réserve
              d&rsquo;honorer les réservations déjà confirmées ou de les
              annuler dans les conditions de l&rsquo;article 8.
            </p>
            <p>
              ProLodges peut suspendre une annonce ou un compte, après mise en
              demeure restée sans effet pendant huit (8) jours — ou
              immédiatement en cas de manquement grave (informations
              mensongères, espace dangereux, fraude aux paiements, demandes de
              règlement hors plateforme) — lorsque l&rsquo;Hôte ne respecte
              pas les présentes CGU. Les sommes correspondant à des créneaux
              déjà réalisés restent dues à l&rsquo;Hôte ; les réservations
              futures sont annulées et remboursées aux Professionnels.
            </p>
          </Article>

          <Article index={11} title="Droit applicable et juridiction compétente">
            <p>
              Les présentes CGU sont régies par le droit français. En cas de
              différend, les parties rechercheront prioritairement une
              solution amiable ; l&rsquo;Hôte non professionnel peut recourir
              gratuitement à un médiateur de la consommation.
            </p>
            <p>
              À défaut d&rsquo;accord amiable, tout litige relatif à la
              validité, l&rsquo;interprétation ou l&rsquo;exécution des
              présentes CGU sera porté devant les tribunaux compétents de
              Montpellier, sous réserve des règles d&rsquo;ordre public
              protectrices des non-professionnels.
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
                  Vous réservez des espaces pour votre activité ?
                </p>
                <p className="mt-1 text-sm text-ink/70">
                  Consultez les conditions applicables aux Professionnels de
                  la plateforme.
                </p>
              </div>
              <Link href="/cgu-professionnels" className="btn-primary shrink-0">
                CGU Professionnels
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
