"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Briefcase,
  ChevronDown,
  KeyRound,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const EASE = [0.16, 1, 0.3, 1] as const;

/* ------------------------------------------------------------------ */
/* Données                                                             */
/* ------------------------------------------------------------------ */

type FaqEntry = {
  id: string;
  question: string;
  answer: string;
  bullets?: string[];
};

type FaqCategory = {
  id: string;
  label: string;
  description: string;
  icon: LucideIcon;
  entries: FaqEntry[];
};

const CATEGORIES: FaqCategory[] = [
  {
    id: "pros",
    label: "Professionnels",
    description: "Trouver, réserver et exploiter un espace adapté à votre activité.",
    icon: Briefcase,
    entries: [
      {
        id: "pro-matching",
        question: "Comment fonctionne le matching ProLodges ?",
        answer:
          "Notre algorithme croise votre profil professionnel avec les caractéristiques de chaque espace pour vous proposer un score de compatibilité sur 100. Plus le score est élevé, plus l'espace correspond à votre pratique au quotidien. Le matching s'appuie notamment sur :",
        bullets: [
          "Votre activité (massothérapie, ostéopathie, coaching sportif, sophrologie…) et les équipements qu'elle exige.",
          "Votre zone de chalandise et les temps de trajet depuis votre adresse de référence.",
          "Vos créneaux habituels comparés au calendrier de disponibilité de l'espace.",
          "Les avis laissés par des professionnels exerçant le même métier que vous.",
        ],
      },
      {
        id: "pro-heure",
        question: "Puis-je réserver un espace à l'heure ?",
        answer:
          "Oui. ProLodges est pensé pour la flexibilité : vous réservez à l'heure, à la demi-journée, à la journée ou en récurrence hebdomadaire (par exemple tous les mardis de 9h à 13h). Les hôtes appliquent généralement un tarif dégressif dès la demi-journée, et la récurrence vous garantit le même créneau chaque semaine sans avoir à re-réserver.",
      },
      {
        id: "pro-annulation",
        question: "Comment annuler ou modifier une réservation ?",
        answer:
          "Tout se passe depuis votre tableau de bord, rubrique « Mes réservations ». La modification de créneau est gratuite si l'hôte l'accepte. Pour une annulation, les conditions dépendent de la politique choisie par l'hôte, toujours affichée avant le paiement :",
        bullets: [
          "Flexible : remboursement intégral jusqu'à 24 h avant le début du créneau.",
          "Modérée : remboursement intégral jusqu'à 48 h avant, puis 50 %.",
          "Stricte : remboursement intégral jusqu'à 7 jours avant le créneau.",
        ],
      },
      {
        id: "pro-equipements",
        question: "Quels équipements sont garantis dans les espaces ?",
        answer:
          "Chaque annonce comporte une fiche équipements contractuelle, vérifiée lors de la publication : table de massage ou de soin, point d'eau, Wi-Fi, linge, matériel sportif, climatisation… Ce qui figure sur la fiche doit être présent et fonctionnel à votre arrivée. En cas de manquement, signalez-le depuis l'application dans les 24 h : notre équipe intervient auprès de l'hôte et peut déclencher un remboursement partiel ou total.",
      },
    ],
  },
  {
    id: "hotes",
    label: "Hôtes",
    description: "Publier votre espace, gérer vos locations et vos revenus.",
    icon: KeyRound,
    entries: [
      {
        id: "hote-publier",
        question: "Comment publier mon espace sur ProLodges ?",
        answer:
          "La mise en ligne prend une vingtaine de minutes et reste entièrement gratuite :",
        bullets: [
          "Créez votre compte Hôte et décrivez votre espace (surface, usage, équipements, accès).",
          "Ajoutez au moins 5 photos lumineuses — nos hôtes les mieux réservés en publient 10 ou plus.",
          "Définissez vos tarifs, vos disponibilités et votre politique d'annulation.",
          "Notre équipe vérifie l'annonce sous 48 h ouvrées avant sa mise en ligne.",
        ],
      },
      {
        id: "hote-paiement",
        question: "Quand suis-je payé pour mes locations ?",
        answer:
          "Le paiement du professionnel est encaissé à la réservation puis conservé en séquestre. Le versement vers votre compte bancaire est déclenché automatiquement 24 h après le début de la location, une fois le créneau confirmé sans incident. Comptez ensuite 3 à 5 jours ouvrés selon votre banque. Un récapitulatif mensuel de vos revenus est disponible dans votre tableau de bord, prêt pour votre comptabilité.",
      },
      {
        id: "hote-commission",
        question: "Quelle commission ProLodges prélève-t-elle ?",
        answer:
          "ProLodges prélève une commission de service de 12 % TTC sur chaque location, déduite automatiquement avant versement. Elle couvre le paiement sécurisé, la garantie dommages incluse, la visibilité de votre annonce et le support 6 jours sur 7. Il n'y a ni frais d'inscription, ni abonnement, ni engagement de durée : si votre espace n'est pas loué, vous ne payez rien.",
      },
      {
        id: "hote-regles",
        question: "Puis-je fixer mes propres règles et disponibilités ?",
        answer:
          "Absolument. Vous gardez le contrôle total de votre espace : calendrier de disponibilité à la journée ou au créneau, durée minimale de réservation, règlement intérieur (silence, nettoyage, matériel à remettre en place…), et mode de validation. Vous pouvez accepter chaque demande manuellement ou activer la réservation instantanée pour les professionnels au profil vérifié.",
      },
    ],
  },
  {
    id: "paiement",
    label: "Paiement & sécurité",
    description: "Transactions protégées, profils vérifiés et garanties.",
    icon: ShieldCheck,
    entries: [
      {
        id: "sec-paiement",
        question: "Le paiement en ligne est-il sécurisé ?",
        answer:
          "Oui. Les transactions sont traitées par un prestataire de paiement agréé, certifié PCI-DSS, avec authentification forte 3-D Secure. Aucune donnée bancaire n'est stockée sur les serveurs de ProLodges. Les fonds sont conservés en séquestre et ne sont reversés à l'hôte que 24 h après le début de la location : ne payez jamais en dehors de la plateforme, vous perdriez cette protection.",
      },
      {
        id: "sec-assurance",
        question: "Mon assurance professionnelle couvre-t-elle mes séances dans un espace loué ?",
        answer:
          "Dans la grande majorité des cas, oui : les contrats de responsabilité civile professionnelle couvrent l'exercice en dehors du cabinet principal. Vérifiez simplement que votre contrat mentionne l'exercice « itinérant » ou « multi-sites », et signalez votre pratique à votre assureur. Côté hôte, ProLodges inclut une garantie dommages jusqu'à 10 000 € par location, sans surcoût.",
      },
      {
        id: "sec-verification",
        question: "Comment les profils sont-ils vérifiés ?",
        answer:
          "Chaque compte passe par une vérification avant de pouvoir réserver ou louer :",
        bullets: [
          "Pièce d'identité contrôlée pour tous les membres, hôtes comme professionnels.",
          "Justificatif d'activité pour les professionnels : SIRET, diplôme ou numéro d'enregistrement selon le métier.",
          "Vérification des annonces (photos, équipements, conformité) avant mise en ligne.",
          "Le badge « Profil vérifié » s'affiche sur les comptes contrôlés.",
        ],
      },
      {
        id: "sec-litige",
        question: "Que se passe-t-il en cas de litige ou de dommage ?",
        answer:
          "Signalez l'incident depuis l'application dans les 48 h, photos à l'appui. Notre équipe de médiation prend contact avec les deux parties sous 72 h ouvrées et les fonds concernés restent bloqués pendant la résolution. Si un dommage est avéré, la garantie incluse indemnise l'hôte jusqu'à 10 000 € ; si l'espace ne correspondait pas à l'annonce, le professionnel est remboursé partiellement ou totalement.",
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Ligne d'accordéon                                                   */
/* ------------------------------------------------------------------ */

function FaqRow({
  entry,
  open,
  onToggle,
}: {
  entry: FaqEntry;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div className={open ? "bg-azure-pale/15" : "bg-transparent"}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-parchment/40 sm:px-6 sm:py-5"
      >
        <span
          className={`font-display text-[15px] font-semibold leading-snug transition-colors sm:text-base ${
            open ? "text-azure" : "text-ink"
          }`}
        >
          {entry.question}
        </span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.35, ease: EASE }}
          className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-colors ${
            open
              ? "border-azure/40 bg-azure text-white"
              : "border-line bg-white text-navy"
          }`}
        >
          <ChevronDown className="h-4 w-4" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-6 sm:px-6">
              <p className="max-w-2xl text-sm leading-relaxed text-ink/75">
                {entry.answer}
              </p>
              {entry.bullets && (
                <ul className="mt-3 max-w-2xl space-y-2">
                  {entry.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/75"
                    >
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-azure" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Accordéon complet                                                   */
/* ------------------------------------------------------------------ */

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>("pro-matching");

  return (
    <div className="space-y-14">
      {CATEGORIES.map((category, index) => {
        const Icon = category.icon;
        return (
          <Reveal key={category.id} delay={index * 0.05}>
            <div id={category.id} className="scroll-mt-28">
              <div className="mb-5 flex items-center gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-azure-pale/60 text-azure">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-display text-xl font-semibold text-ink sm:text-2xl">
                    {category.label}
                  </h2>
                  <p className="text-sm text-muted">{category.description}</p>
                </div>
              </div>

              <div className="card-surface divide-y divide-line/70 overflow-hidden">
                {category.entries.map((entry) => (
                  <FaqRow
                    key={entry.id}
                    entry={entry}
                    open={openId === entry.id}
                    onToggle={() =>
                      setOpenId(openId === entry.id ? null : entry.id)
                    }
                  />
                ))}
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
