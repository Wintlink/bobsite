/* ----------------------------------------------------------------------------
 * ProLodges — mock domain data (faithful to the Figma "Prolodge" design)
 * ------------------------------------------------------------------------- */

export type PriceTier = { hour: number; day: number; month: number };

export type Space = {
  slug: string;
  name: string;
  category: string;
  city: string;
  district: string;
  cover: string;
  gallery: string[];
  surface: number;
  capacity: number;
  tags: string[];
  rating: number;
  reviews: number;
  price: PriceTier;
  match: number;
  hostId: string;
  /** position on the stylized France map, in % of the viewbox */
  map: { x: number; y: number };
  /** real-world coordinates for the Leaflet map */
  coords: { lat: number; lng: number };
};

export type Host = {
  id: string;
  name: string;
  role: string;
  avatar: string;
  since: string;
  responseTime: string;
  responseRate: number;
  bookings: number;
  rating: number;
  bio: string;
};

export const hosts: Record<string, Host> = {
  claire: {
    id: "claire",
    name: "Claire B.",
    role: "Hôte · Studio Yoga",
    avatar: "https://i.pravatar.cc/160?img=45",
    since: "janvier 2024",
    responseTime: "< 2h",
    responseRate: 98,
    bookings: 42,
    rating: 4.9,
    bio: "Professeure de yoga reconvertie propriétaire, je mets à disposition un studio que j'ai entièrement aménagé pour les pratiques du bien-être. Je suis disponible pour répondre à toutes vos questions.",
  },
  marc: {
    id: "marc",
    name: "Marc D.",
    role: "Hôte · Cabinet Coaching",
    avatar: "https://i.pravatar.cc/160?img=12",
    since: "mars 2023",
    responseTime: "< 3h",
    responseRate: 95,
    bookings: 67,
    rating: 4.6,
    bio: "Ancien kinésithérapeute, je loue mon cabinet lumineux en plein cœur d'Antigone aux praticiens du soin et du coaching.",
  },
  sophie: {
    id: "sophie",
    name: "Sophie M.",
    role: "Coach de vie · Sophrologue",
    avatar: "https://i.pravatar.cc/160?img=32",
    since: "janvier 2024",
    responseTime: "< 2h",
    responseRate: 98,
    bookings: 42,
    rating: 4.9,
    bio: "Coach de vie certifiée ICF et sophrologue, j'accompagne depuis 5 ans les entrepreneurs, cadres et particuliers dans leurs transitions professionnelles.",
  },
};

export const spaces: Space[] = [
  {
    slug: "studio-yoga-lumineux",
    name: "Studio Yoga Lumineux",
    category: "Yoga & Pilates",
    city: "Montpellier",
    district: "Port Marianne",
    cover: "/images/spaces/yoga-1.jpg",
    gallery: [
      "/images/spaces/yoga-1.jpg",
      "/images/spaces/yoga-2.jpg",
      "/images/spaces/yoga-3.jpg",
      "/images/spaces/yoga-4.jpg",
      "/images/spaces/yoga-5.jpg",
    ],
    surface: 60,
    capacity: 8,
    tags: ["60m²", "8 pers", "wifi"],
    rating: 4.9,
    reviews: 87,
    price: { hour: 35, day: 120, month: 1500 },
    match: 95,
    hostId: "claire",
    map: { x: 52, y: 82 },
    coords: { lat: 43.602, lng: 3.907 },
  },
  {
    slug: "cabinet-coaching",
    name: "Cabinet Coaching",
    category: "Coaching",
    city: "Montpellier",
    district: "Antigone",
    cover: "/images/spaces/coaching.jpg",
    gallery: ["/images/spaces/coaching.jpg"],
    surface: 40,
    capacity: 4,
    tags: ["40m²", "4 pers", "sono"],
    rating: 4.5,
    reviews: 62,
    price: { hour: 25, day: 110, month: 1400 },
    match: 82,
    hostId: "marc",
    map: { x: 53, y: 81 },
    coords: { lat: 43.608, lng: 3.892 },
  },
  {
    slug: "massage-studio",
    name: "Massage Studio",
    category: "Massage & Ostéo",
    city: "Pérols",
    district: "Étang de l'Île",
    cover: "/images/spaces/massage.jpg",
    gallery: ["/images/spaces/massage.jpg"],
    surface: 25,
    capacity: 2,
    tags: ["25m²", "table", "douche"],
    rating: 4.2,
    reviews: 53,
    price: { hour: 30, day: 115, month: 1250 },
    match: 76,
    hostId: "claire",
    map: { x: 54, y: 83 },
    coords: { lat: 43.565, lng: 3.952 },
  },
  {
    slug: "institut-beaute",
    name: "Institut Beauté",
    category: "Esthétique",
    city: "Nîmes",
    district: "Arènes",
    cover: "/images/spaces/beaute.jpg",
    gallery: ["/images/spaces/beaute.jpg"],
    surface: 40,
    capacity: 3,
    tags: ["40m²", "3 pers", "miroir"],
    rating: 4.5,
    reviews: 90,
    price: { hour: 25, day: 70, month: 900 },
    match: 95,
    hostId: "marc",
    map: { x: 57, y: 80 },
    coords: { lat: 43.835, lng: 4.356 },
  },
  {
    slug: "salle-coaching",
    name: "Salle Coaching",
    category: "Sport & Fitness",
    city: "Marseille",
    district: "Vieux Port",
    cover: "/images/spaces/salle.jpg",
    gallery: ["/images/spaces/salle.jpg"],
    surface: 38,
    capacity: 4,
    tags: ["38m²", "4 pers", "sono"],
    rating: 4.3,
    reviews: 85,
    price: { hour: 50, day: 160, month: 1900 },
    match: 90,
    hostId: "marc",
    map: { x: 62, y: 80 },
    coords: { lat: 43.295, lng: 5.374 },
  },
  {
    slug: "cabinet-psychologue",
    name: "Cabinet Psychologue",
    category: "Psychologie",
    city: "Lyon",
    district: "Part-Dieu",
    cover: "/images/spaces/psy.jpg",
    gallery: ["/images/spaces/psy.jpg"],
    surface: 32,
    capacity: 2,
    tags: ["32m²", "insono", "conf"],
    rating: 4.8,
    reviews: 70,
    price: { hour: 45, day: 155, month: 2000 },
    match: 88,
    hostId: "sophie",
    map: { x: 60, y: 64 },
    coords: { lat: 45.760, lng: 4.859 },
  },
];

export const spacesBySlug = Object.fromEntries(spaces.map((s) => [s.slug, s]));

/* ----------------------------- Reviews ---------------------------------- */
export type Review = {
  name: string;
  role: string;
  avatar: string;
  date: string;
  rating: number;
  text: string;
};

export const reviews: Review[] = [
  {
    name: "Sophia M.",
    role: "Coach de vie",
    avatar: "https://i.pravatar.cc/100?img=31",
    date: "Mai 2026",
    rating: 5,
    text: "Studio sublime et lumineux, parfaitement équipé pour mes ateliers. Claire est une hôte adorable et très réactive. Je recommande vivement, à très bientôt !",
  },
  {
    name: "Antoine L.",
    role: "Professeur de Yoga",
    avatar: "https://i.pravatar.cc/100?img=14",
    date: "Avril 2026",
    rating: 4,
    text: "Très bel espace, propre et calme. Le parquet est parfait pour la pratique pieds nus. Quelques travaux dans la rue mais rien de bloquant.",
  },
  {
    name: "Marie D.",
    role: "Sophrologue",
    avatar: "https://i.pravatar.cc/100?img=20",
    date: "Avril 2026",
    rating: 5,
    text: "Mes clientes adorent l'ambiance. L'emplacement à Port Marianne est idéal, accessible en tram et parking facile.",
  },
  {
    name: "Philippe V.",
    role: "Praticien bien-être",
    avatar: "https://i.pravatar.cc/100?img=51",
    date: "Mars 2026",
    rating: 5,
    text: "Réservation simplissime et paiement sécurisé. L'espace correspond exactement aux photos. Je reviendrai chaque semaine.",
  },
];

/* ----------------------------- Testimonials (home) ---------------------- */
export const testimonials = [
  {
    stat: "1200",
    label: "espaces disponibles",
    text: "ProLodges m'a permis de lancer mon activité de coaching sans aucun frais fixe. Je réserve ma salle chaque semaine en 2 minutes.",
    name: "Sophie M.",
    role: "Coach de vie, Paris",
  },
  {
    stat: "8400",
    label: "réservations réalisées",
    text: "J'ai enfin une salle de yoga à la hauteur. Elle est toujours impeccable et l'emplacement attire de nouveaux élèves.",
    name: "Claire B.",
    role: "Hôte, Bordeaux",
  },
  {
    stat: "2300",
    label: "professionnels actifs",
    text: "J'ai mis ma salle inutilisée en location et elle me rapporte aujourd'hui un vrai revenu complémentaire chaque mois.",
    name: "Antoine L.",
    role: "Masseur bien-être, Lyon",
  },
];

/* ----------------------------- Pricing ---------------------------------- */
export type Plan = {
  name: string;
  price: number;
  commission: string;
  highlight?: boolean;
  cta: string;
  features: string[];
};

export const plans: Plan[] = [
  {
    name: "Découverte",
    price: 0,
    commission: "10% de commission",
    cta: "Commencer gratuitement",
    features: [
      "Accès aux espaces disponibles",
      "Profil professionnel complet",
      "Messagerie Pro · Hôte",
      "Support email",
    ],
  },
  {
    name: "Premium",
    price: 49,
    commission: "0% de commission",
    highlight: true,
    cta: "Passer Premium",
    features: [
      "Tout Découverte inclus",
      "Mise en avant dans les résultats",
      "Certification Profil Vérifié",
      "Boost matching +20%",
      "Support prioritaire",
    ],
  },
  {
    name: "Expert",
    price: 99,
    commission: "0% de commission",
    cta: "Passer Expert",
    features: [
      "Tout Premium inclus",
      "Commission à 0%",
      "Assurance RC Pro incluse",
      "Boost matching maximum",
      "Account manager dédié",
    ],
  },
];

/* ----------------------------- Matching --------------------------------- */
export const matchingCriteria = [
  { label: "Compatibilité activité", value: 96 },
  { label: "Localisation", value: 88 },
  { label: "Budget", value: 92 },
  { label: "Équipements", value: 80 },
  { label: "Disponibilité", value: 74 },
  { label: "Règles internes", value: 85 },
];

/* ----------------------------- Filters ---------------------------------- */
export const activityTypes = [
  "Yoga & Pilates",
  "Massage & Ostéo",
  "Coaching",
  "Consultation",
  "Esthétique",
  "Sophrologie",
  "Reiki & Énergie",
  "Sport & Fitness",
  "Psychologie",
];

export const equipmentFilters = [
  { label: "Wi-Fi haut débit", count: 142 },
  { label: "Douche / vestiaire", count: 87 },
  { label: "Table de massage", count: 54 },
  { label: "Point d'eau / évier", count: 98 },
  { label: "Sonorisation", count: 43 },
  { label: "Insonorisation", count: 45 },
  { label: "Climatisation", count: 38 },
  { label: "Accès PMR", count: 28 },
  { label: "Parking", count: 50 },
];

export const availabilityOptions = [
  "Semaine",
  "Week-end",
  "Matin (8h–12h)",
  "Après-midi (12h–18h)",
  "Soir (18h–22h)",
];

/* ----------------------------- Listing detail --------------------------- */
export const detailCharacteristics = [
  { label: "60 m²", icon: "ruler" },
  { label: "8 pers.", icon: "users" },
  { label: "Climatisé", icon: "wind" },
  { label: "Miroirs", icon: "scan" },
  { label: "Sono", icon: "volume" },
  { label: "Parking", icon: "car" },
  { label: "LED", icon: "lightbulb" },
  { label: "Vestiaire", icon: "door" },
];

export const equipmentDetail = {
  included: [
    "Miroirs muraux (2 façades)",
    "Sono intégrée + Bluetooth",
    "Wi-Fi fibre 500 Mbps",
    "Climatisation silencieuse",
    "Coin cuisine (bouilloire, frigo)",
    "Écran + Apple TV (sur demande)",
  ],
  excluded: ["Table de massage", "Accès PMR (ascenseur)", "Parking privé"],
};

export const activities = {
  allowed: ["Yoga", "Pilates", "Méditation", "Danse douce", "Sophrologie", "Coaching"],
  forbidden: ["Chaussures", "Percussions", "Animaux"],
};

export const charges = [
  { label: "Eau (eau courante)", value: "Inclus" },
  { label: "Électricité (usage standard)", value: "Inclus" },
  { label: "Chauffage / Climatisation", value: "Inclus" },
  { label: "Wi-Fi fibre", value: "Inclus" },
  { label: "Ménage entre chaque réservation", value: "Inclus" },
  { label: "Consommation excessive", value: "Surplus facturé" },
];

export const penalties = [
  { label: "Annulation tardive (moins de 30 min)", value: "30 €" },
  { label: "Annulation moins de 24h", value: "50% facturé" },
  { label: "Pas de présentation", value: "100% facturé" },
  { label: "Ménage non effectué (si requis)", value: "30 € forfait" },
];

export const rules = [
  "Accès possible de 8h à 22h, du lundi au samedi",
  "Musique autorisée jusqu'à 75 dB · pas de percussion",
  "Chaussures interdites sur le parquet · prévoir des chaussettes antidérapantes",
  "Espace non-fumeur · interdiction totale dans tout le bâtiment",
  "Animaux non admis",
  "Pas de repas chauds dans le studio · coin cuisine disponible",
  "Photos autorisées pour usage professionnel personnel",
  "Durée minimale : 1 heure · annulation gratuite jusqu'à 24h",
];

/* ----------------------------- Navigation ------------------------------- */
export const navLinks = [
  { label: "Comment ça marche ?", href: "/#comment" },
  { label: "Tarifs", href: "/#offres" },
  { label: "Matching", href: "/#matching" },
  { label: "Contact", href: "/#contact" },
];

export const footerColumns = [
  {
    title: "Plateforme",
    links: [
      { label: "Trouver un espace", href: "/espaces" },
      { label: "Publier un espace", href: "/inscription" },
      { label: "Nos tarifs", href: "/#offres" },
      { label: "Comment ça marche", href: "/#comment" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "CGU Professionnels", href: "/cgu-professionnels" },
      { label: "CGU Hôtes", href: "/cgu-hotes" },
      { label: "Confidentialité", href: "/confidentialite" },
      { label: "Mentions légales", href: "/mentions-legales" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "FAQ", href: "/faq" },
      { label: "Nous contacter", href: "/contact" },
      { label: "Carrières", href: "/carrieres" },
    ],
  },
];
