/* ----------------------------------------------------------------------------
 * ProLodges — extra mock data for the public professional profile page
 * (route /profil/[id]). Keyed by host id; "sophie" is the default.
 * NOTE: do NOT edit src/lib/data.ts — this file complements it.
 * ------------------------------------------------------------------------- */

export type ProfileExperience = {
  title: string;
  year: string;
  org: string;
  description: string;
  icon: "award" | "flower" | "briefcase";
};

export type ProfileCharacteristic = {
  label: string;
  value: string;
  icon:
    | "ruler"
    | "clock"
    | "wallet"
    | "volume"
    | "calendar"
    | "train";
};

export type ProfileStat = {
  value: number;
  decimals?: number;
  suffix?: string;
  label: string;
};

export type CompatibilityRow = { label: string; value: number };

export type Profile = {
  id: string;
  name: string;
  role: string;
  location: string;
  status: string;
  memberSince: string;
  bookings: number;
  rating: number;
  reviews: number;
  responseTime: string;
  /** position on the abstract location strip, % of viewbox */
  pin: { x: number; y: number };
  area: string;
  compatibility: number;
  description: string[];
  compatibilityRows: CompatibilityRow[];
  experiences: ProfileExperience[];
  characteristics: ProfileCharacteristic[];
  equipment: string[];
  interests: string[];
  stats: ProfileStat[];
};

const sophie: Profile = {
  id: "sophie",
  name: "Sophie M.",
  role: "Coach de vie & certifiée ICF · Sophrologue",
  location: "Montpellier · Auto-entrepreneur",
  status: "Auto-entrepreneur",
  memberSince: "Membre depuis Jan. 2024",
  bookings: 42,
  rating: 4.9,
  reviews: 87,
  responseTime: "< 2h",
  pin: { x: 64, y: 52 },
  area: "Port Marianne · Montpellier",
  compatibility: 95,
  description: [
    "Coach de vie certifiée ICF et sophrologue, j'accompagne depuis 5 ans les entrepreneurs, cadres et particuliers dans leurs transitions professionnelles et personnelles. Ma méthode combine psychologie positive, sophrologie et coaching stratégique.",
    "Je cherche un espace calme, lumineux et professionnel pour recevoir mes clients dans les meilleures conditions. La confidentialité de l'ambiance sont primordiales pour mon activité.",
    "J'exerce principalement à Montpellier et sa métropole, idéalement proche des transports. Je suis flexible sur les créneaux et privilégie les espaces qui respirent la sérénité.",
  ],
  compatibilityRows: [
    { label: "Activité", value: 98 },
    { label: "Localisation", value: 92 },
    { label: "Budget", value: 95 },
    { label: "Équipements", value: 90 },
    { label: "Disponibilités", value: 96 },
    { label: "Règles", value: 93 },
  ],
  experiences: [
    {
      title: "Coach de vie certifié",
      year: "2020",
      org: "Certification ICF · Paris",
      description:
        "Accompagnement individuel et collectif sur les transitions de carrière, la confiance en soi et la gestion du stress.",
      icon: "award",
    },
    {
      title: "Sophrologue certifiée",
      year: "2021",
      org: "Institut de Sophrologie · Lyon",
      description:
        "Animation d'ateliers de relaxation, de respiration et de gestion des émotions pour particuliers et entreprises.",
      icon: "flower",
    },
    {
      title: "Responsable RH",
      year: "2015",
      org: "Groupe industriel · Montpellier",
      description:
        "10 ans de management d'équipes, recrutement et accompagnement du changement avant ma reconversion.",
      icon: "briefcase",
    },
  ],
  characteristics: [
    { label: "Surface", value: "15 – 45 m²", icon: "ruler" },
    { label: "Durée", value: "Jour / journée", icon: "clock" },
    { label: "Budget", value: "20 – 80 €", icon: "wallet" },
    { label: "Sonorisation", value: "Sono", icon: "volume" },
    { label: "Disponibilité", value: "5 – 6h / semaine", icon: "calendar" },
    { label: "Transport", value: "Métro", icon: "train" },
  ],
  equipment: [
    "Accès PMR",
    "Insonorisation",
    "Wi-Fi fibre 500 Mbps",
    "Lumière naturelle",
    "Chauffage",
  ],
  interests: [
    "Yoga",
    "Méditation",
    "Bien-être",
    "Nature",
    "Art-thérapie",
    "Écriture",
    "Musicothérapie",
    "Voyages",
    "Culture",
  ],
  stats: [
    { value: 600, suffix: "+", label: "Séances" },
    { value: 80, label: "Clients actifs" },
    { value: 5, suffix: " ans", label: "Expérience" },
    { value: 4.9, decimals: 1, suffix: "/5", label: "Note moyenne" },
    { value: 98, suffix: "%", label: "Satisfaction" },
  ],
};

const claire: Profile = {
  ...sophie,
  id: "claire",
  name: "Claire B.",
  role: "Professeure de Yoga & praticienne bien-être",
  location: "Bordeaux · Auto-entrepreneur",
  memberSince: "Membre depuis Jan. 2024",
  bookings: 42,
  rating: 4.9,
  reviews: 87,
  area: "Chartrons · Bordeaux",
  description: [
    "Professeure de yoga reconvertie, j'accompagne depuis 6 ans des pratiquants de tous niveaux dans une approche douce et bienveillante du corps et du souffle.",
    "Je recherche un studio lumineux, au parquet impeccable, pour mes cours collectifs et mes ateliers du week-end. L'acoustique et la lumière naturelle sont essentielles.",
    "J'exerce principalement à Bordeaux et privilégie les espaces accessibles en transports, propices au calme et à la concentration.",
  ],
  interests: [
    "Yoga",
    "Méditation",
    "Pilates",
    "Nature",
    "Respiration",
    "Voyages",
    "Cuisine saine",
    "Lecture",
    "Culture",
  ],
};

const marc: Profile = {
  ...sophie,
  id: "marc",
  name: "Marc D.",
  role: "Coach professionnel & praticien du soin",
  location: "Montpellier · Auto-entrepreneur",
  memberSince: "Membre depuis Mars 2023",
  bookings: 67,
  rating: 4.6,
  reviews: 62,
  area: "Antigone · Montpellier",
  compatibility: 90,
  description: [
    "Ancien kinésithérapeute reconverti dans le coaching professionnel, j'accompagne cadres et dirigeants dans leur développement et leur équilibre.",
    "Je recherche un cabinet lumineux et confidentiel, idéalement en centre-ville, pour recevoir mes clients en toute sérénité.",
    "Basé à Montpellier, je suis flexible sur les créneaux et attaché à des espaces sobres et professionnels.",
  ],
  interests: [
    "Coaching",
    "Sport",
    "Bien-être",
    "Nature",
    "Lecture",
    "Randonnée",
    "Musique",
    "Voyages",
    "Culture",
  ],
};

export const profiles: Record<string, Profile> = { sophie, claire, marc };

export function getProfile(id: string): Profile {
  return profiles[id] ?? profiles.sophie;
}

export const profileIds = Object.keys(profiles);

/** Local gallery photos for the dark stats band (files exist in /public). */
export const profileGallery = [
  "/images/profile/p-1.jpg",
  "/images/profile/p-2.jpg",
  "/images/profile/p-3.jpg",
  "/images/profile/p-4.jpg",
  "/images/profile/p-5.jpg",
  "/images/profile/p-6.jpg",
];
