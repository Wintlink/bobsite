import type { Metadata } from "next";
import type { ReactNode } from "react";
import { CalendarDays, Check, Lock, Mail, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Politique de Confidentialité · ProLodges",
  description:
    "Comment ProLodges collecte, utilise et protège vos données personnelles : finalités, bases légales, durées de conservation, cookies et droits RGPD.",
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

function CheckLi({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-start gap-2.5">
      <Check className="mt-0.5 h-4 w-4 shrink-0 text-azure" aria-hidden />
      <span>{children}</span>
    </li>
  );
}

function Strong({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-ink">{children}</strong>;
}

const sommaire = [
  { href: "#responsable", label: "Responsable" },
  { href: "#donnees", label: "Données collectées" },
  { href: "#finalites", label: "Finalités" },
  { href: "#conservation", label: "Conservation" },
  { href: "#destinataires", label: "Destinataires" },
  { href: "#cookies", label: "Cookies" },
  { href: "#droits", label: "Vos droits" },
  { href: "#securite", label: "Sécurité" },
  { href: "#cnil", label: "CNIL" },
  { href: "#modifications", label: "Modifications" },
];

/* --------------------------------- Page ---------------------------------- */

export default function ConfidentialitePage() {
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
                <ShieldCheck className="h-4 w-4" aria-hidden />
                Vos données, protégées
              </span>
              <h1 className="font-display text-4xl font-bold leading-[1.05] text-ink sm:text-5xl">
                Politique de <span className="text-azure">Confidentialité</span>
              </h1>
              <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-3.5 py-1.5 text-xs font-semibold text-muted">
                <CalendarDays className="h-3.5 w-3.5 text-azure" aria-hidden />
                Dernière mise à jour : 1er juin 2026
              </p>
              <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ink/75">
                ProLodges accorde une importance essentielle à la protection de votre vie privée.
                Cette politique décrit, conformément au Règlement général sur la protection des
                données (RGPD) et à la loi Informatique et Libertés, les données que nous
                collectons, les raisons pour lesquelles nous les traitons et les droits dont vous
                disposez.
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
          <LegalSection index={1} id="responsable" title="Responsable du traitement">
            <p>
              Le responsable du traitement des données collectées sur la plateforme ProLodges est :
            </p>
            <p>
              <Strong>ProLodges SAS</Strong>, 12 avenue de la Mer, 34000 Montpellier, France —
              immatriculée au RCS de Montpellier sous le numéro 923 456 789.
            </p>
            <p>
              Pour toute question relative à la protection de vos données, vous pouvez nous écrire
              à{" "}
              <a
                href="mailto:privacy@prolodges.fr"
                className="font-semibold text-azure underline-offset-4 hover:underline"
              >
                privacy@prolodges.fr
              </a>{" "}
              ou par courrier à l&apos;adresse du siège social.
            </p>
          </LegalSection>

          <LegalSection index={2} id="donnees" title="Données collectées">
            <p>
              Nous collectons uniquement les données nécessaires au fonctionnement du service :
            </p>
            <ul className="space-y-2.5">
              <DotLi>
                <Strong>Données de compte</Strong> : nom, prénom, adresse e-mail, numéro de
                téléphone, mot de passe (stocké sous forme chiffrée et irréversible).
              </DotLi>
              <DotLi>
                <Strong>Profil professionnel</Strong> : activité exercée, numéro SIRET, diplômes
                ou certifications déclarés, photographie de profil, présentation publique.
              </DotLi>
              <DotLi>
                <Strong>Données de réservation</Strong> : créneaux réservés, historique des
                locations, montants, factures et justificatifs associés.
              </DotLi>
              <DotLi>
                <Strong>Messagerie</Strong> : contenu des échanges entre hôtes et praticiens via
                la messagerie intégrée, horodatage des messages.
              </DotLi>
              <DotLi>
                <Strong>Cookies et mesure d&apos;audience</Strong> : données de navigation, pages
                consultées, type d&apos;appareil et de navigateur, statistiques d&apos;usage
                agrégées.
              </DotLi>
            </ul>
          </LegalSection>

          <LegalSection index={3} id="finalites" title="Finalités et bases légales">
            <p>Chaque traitement repose sur une base légale prévue par le RGPD :</p>
            <ul className="space-y-2.5">
              <DotLi>
                <Strong>Exécution du contrat</Strong> : création et gestion du compte, mise en
                relation hôtes / praticiens, traitement des réservations et des paiements,
                fonctionnement de la messagerie, facturation et support client.
              </DotLi>
              <DotLi>
                <Strong>Intérêt légitime</Strong> : sécurisation de la plateforme, prévention de
                la fraude et des usages abusifs, amélioration continue de nos services,
                statistiques internes anonymisées.
              </DotLi>
              <DotLi>
                <Strong>Consentement</Strong> : envoi de notre lettre d&apos;information, dépôt de
                cookies de mesure d&apos;audience non strictement nécessaires, communications
                marketing. Ce consentement peut être retiré à tout moment.
              </DotLi>
            </ul>
          </LegalSection>

          <LegalSection index={4} id="conservation" title="Durées de conservation">
            <p>
              Vos données sont conservées pour la durée strictement nécessaire aux finalités
              décrites ci-dessus :
            </p>
            <ul className="space-y-2.5">
              <DotLi>
                <Strong>Compte et profil</Strong> : pendant toute la durée d&apos;activité du
                compte, puis archivage limité pendant 3 ans à compter de la clôture ou de la
                dernière activité.
              </DotLi>
              <DotLi>
                <Strong>Documents de facturation</Strong> : 10 ans, conformément aux obligations
                comptables et fiscales en vigueur.
              </DotLi>
              <DotLi>
                <Strong>Messagerie</Strong> : 3 ans après la clôture du compte, à des fins de
                preuve en cas de litige.
              </DotLi>
              <DotLi>
                <Strong>Cookies</Strong> : 13 mois maximum ; les données de mesure d&apos;audience
                sont conservées 25 mois au plus.
              </DotLi>
              <DotLi>
                <Strong>Journaux techniques (logs)</Strong> : 12 mois.
              </DotLi>
            </ul>
            <p>À l&apos;issue de ces durées, les données sont supprimées ou anonymisées.</p>
          </LegalSection>

          <LegalSection index={5} id="destinataires" title="Destinataires des données">
            <p>
              Vos données ne sont jamais vendues. Elles sont transmises uniquement aux
              destinataires suivants, dans la limite de leurs missions :
            </p>
            <ul className="space-y-2.5">
              <DotLi>
                <Strong>Stripe</Strong>, notre prestataire de paiement sécurisé (certifié
                PCI-DSS) : ProLodges ne stocke jamais vos numéros de carte bancaire.
              </DotLi>
              <DotLi>
                <Strong>Notre hébergeur</Strong> : OVHcloud, 2 rue Kellermann, 59100 Roubaix,
                France. Les données sont hébergées au sein de l&apos;Union européenne.
              </DotLi>
              <DotLi>
                <Strong>Nos prestataires techniques</Strong> (envoi d&apos;e-mails
                transactionnels, mesure d&apos;audience), tous liés par des engagements de
                confidentialité conformes à l&apos;article 28 du RGPD.
              </DotLi>
            </ul>
            <p>
              En cas de transfert exceptionnel hors de l&apos;Union européenne, celui-ci est
              encadré par des garanties appropriées (clauses contractuelles types de la Commission
              européenne).
            </p>
          </LegalSection>

          <LegalSection index={6} id="cookies" title="Cookies">
            <p>
              Lors de votre première visite, une bannière vous permet d&apos;accepter, de refuser
              ou de personnaliser le dépôt des cookies non essentiels. Votre choix est conservé 6
              mois et peut être modifié à tout moment via le lien{" "}
              <Strong>« Gérer mes cookies »</Strong> présent en pied de page.
            </p>
            <ul className="space-y-2.5">
              <DotLi>
                <Strong>Cookies strictement nécessaires</Strong> (session, sécurité, panier de
                réservation) : exemptés de consentement, ils ne peuvent pas être désactivés.
              </DotLi>
              <DotLi>
                <Strong>Cookies de mesure d&apos;audience</Strong> : déposés uniquement avec votre
                consentement, ils nous aident à comprendre l&apos;usage de la plateforme.
              </DotLi>
              <DotLi>
                <Strong>Cookies de préférence</Strong> : mémorisation de vos filtres de recherche
                et de vos réglages d&apos;affichage.
              </DotLi>
            </ul>
          </LegalSection>

          <LegalSection index={7} id="droits" title="Vos droits (RGPD)">
            <p>
              Conformément aux articles 15 à 22 du RGPD, vous disposez des droits suivants sur vos
              données personnelles :
            </p>
            <ul className="space-y-2.5">
              <CheckLi>
                <Strong>Droit d&apos;accès</Strong> : obtenir une copie des données que nous
                détenons sur vous.
              </CheckLi>
              <CheckLi>
                <Strong>Droit de rectification</Strong> : corriger des données inexactes ou
                incomplètes.
              </CheckLi>
              <CheckLi>
                <Strong>Droit à l&apos;effacement</Strong> : demander la suppression de vos
                données, dans les limites de nos obligations légales.
              </CheckLi>
              <CheckLi>
                <Strong>Droit à la portabilité</Strong> : recevoir vos données dans un format
                structuré et lisible par machine.
              </CheckLi>
              <CheckLi>
                <Strong>Droit d&apos;opposition</Strong> : vous opposer à un traitement fondé sur
                notre intérêt légitime, ainsi qu&apos;à toute prospection commerciale.
              </CheckLi>
            </ul>
            <p>
              Pour exercer ces droits, écrivez-nous à{" "}
              <a
                href="mailto:privacy@prolodges.fr"
                className="font-semibold text-azure underline-offset-4 hover:underline"
              >
                privacy@prolodges.fr
              </a>
              . Nous vous répondons dans un délai d&apos;un mois ; un justificatif
              d&apos;identité pourra être demandé en cas de doute raisonnable.
            </p>
          </LegalSection>

          <LegalSection index={8} id="securite" title="Sécurité">
            <p>
              Nous mettons en œuvre des mesures techniques et organisationnelles adaptées pour
              protéger vos données :
            </p>
            <ul className="space-y-2.5">
              <DotLi>Chiffrement des échanges (TLS) sur l&apos;ensemble de la plateforme.</DotLi>
              <DotLi>Hachage robuste des mots de passe — jamais stockés en clair.</DotLi>
              <DotLi>
                Contrôle strict des accès internes, limité aux personnes habilitées et tracé.
              </DotLi>
              <DotLi>Sauvegardes régulières et hébergement en France (OVHcloud).</DotLi>
              <DotLi>
                Procédure de notification des violations de données à la CNIL et aux personnes
                concernées, conformément aux articles 33 et 34 du RGPD.
              </DotLi>
            </ul>
          </LegalSection>

          <LegalSection index={9} id="cnil" title="Réclamation auprès de la CNIL">
            <p>
              Si vous estimez, après nous avoir contactés, que vos droits ne sont pas respectés,
              vous pouvez adresser une réclamation à la Commission Nationale de
              l&apos;Informatique et des Libertés (CNIL) : 3 place de Fontenoy, TSA 80715, 75334
              Paris Cedex 07 —{" "}
              <a
                href="https://www.cnil.fr"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-azure underline-offset-4 hover:underline"
              >
                www.cnil.fr
              </a>
              .
            </p>
          </LegalSection>

          <LegalSection index={10} id="modifications" title="Modifications de la politique">
            <p>
              La présente politique peut être amenée à évoluer, notamment pour suivre les
              évolutions légales, réglementaires ou fonctionnelles de la plateforme. La date de
              dernière mise à jour figure en tête de ce document. En cas de modification
              substantielle, vous en serez informé par e-mail ou par une notification visible lors
              de votre prochaine connexion.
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
                    <Lock className="h-5 w-5 text-azure-soft" aria-hidden />
                  </span>
                  <div>
                    <p className="font-display text-lg font-bold">
                      Une question sur vos données ?
                    </p>
                    <p className="mt-1 text-sm text-cream/70">
                      Notre équipe vous répond sous un mois, conformément au RGPD.
                    </p>
                  </div>
                </div>
                <a href="mailto:privacy@prolodges.fr" className="btn-light shrink-0">
                  <Mail className="h-4 w-4" aria-hidden />
                  privacy@prolodges.fr
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
