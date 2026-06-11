/* ----------------------------------------------------------------------------
 * ProLodges — dashboard mock data (Host + Pro)
 * Standalone file; does NOT touch src/lib/data.ts
 * ------------------------------------------------------------------------- */

/* ----------------------------- Revenue chart ---------------------------- */
export type RevenueMonth = { month: string; value: number };

/** 12 monthly revenue values for the host RevenueChart. */
export const revenueMonths: RevenueMonth[] = [
  { month: "J", value: 1840 },
  { month: "F", value: 2120 },
  { month: "M", value: 1960 },
  { month: "A", value: 2480 },
  { month: "M", value: 2710 },
  { month: "J", value: 2390 },
  { month: "J", value: 2980 },
  { month: "A", value: 2640 },
  { month: "S", value: 3150 },
  { month: "O", value: 3420 },
  { month: "N", value: 3060 },
  { month: "D", value: 3680 },
];

/* ----------------------------- Calendar --------------------------------- */
export type DayStatus = "free" | "booked" | "blocked";

/** Octobre 2026 starts on a Thursday (index 3, Mon=0). */
export const calendarMonthLabel = "Octobre 2026";
export const calendarWeekDays = ["L", "M", "M", "J", "V", "S", "D"];
export const calendarLeadBlanks = 3; // Mon..Wed before the 1st
export const calendarDaysInMonth = 31;

/** status keyed by day-of-month for the occupancy mini calendar */
export const occupancyStatus: Record<number, DayStatus> = {
  2: "booked",
  3: "booked",
  6: "booked",
  7: "blocked",
  9: "booked",
  10: "booked",
  13: "booked",
  14: "booked",
  16: "blocked",
  17: "booked",
  20: "booked",
  21: "booked",
  23: "booked",
  24: "booked",
  27: "booked",
  28: "booked",
  30: "booked",
};

/** highlighted/selected day for the Pro mini calendar */
export const proSelectedDay = 7;

/* ----------------------------- Pending requests ------------------------- */
export type BookingRequest = {
  id: string;
  name: string;
  role: string;
  avatar: string;
  detail: string;
  tag: string;
};

export const pendingRequests: BookingRequest[] = [
  {
    id: "req-1",
    name: "Sophie M.",
    role: "Coach de vie",
    avatar: "https://i.pravatar.cc/160?img=32",
    detail: "Studio Yoga · Lun. 12 oct · 14h–16h",
    tag: "120€",
  },
  {
    id: "req-2",
    name: "Antoine L.",
    role: "Prof. Yoga",
    avatar: "https://i.pravatar.cc/160?img=14",
    detail: "Studio Yoga · Mer. 14 oct · 9h–12h",
    tag: "105€",
  },
  {
    id: "req-3",
    name: "Marie D.",
    role: "Sophrologue",
    avatar: "https://i.pravatar.cc/160?img=20",
    detail: "Massage Studio · Jeu. 15 oct · 10h–13h",
    tag: "95€",
  },
  {
    id: "req-4",
    name: "Philippe V.",
    role: "Praticien bien-être",
    avatar: "https://i.pravatar.cc/160?img=51",
    detail: "Studio Yoga · Sam. 17 oct · 16h–18h",
    tag: "80€",
  },
];

/* ----------------------------- Upcoming bookings ------------------------ */
export type Booking = {
  id: string;
  day: string;
  month: string;
  name: string;
  role: string;
  detail: string;
  status: "confirmed" | "pending";
};

export const upcomingBookings: Booking[] = [
  {
    id: "bk-1",
    day: "12",
    month: "OCT",
    name: "Sophie M.",
    role: "Coach de vie",
    detail: "Studio Yoga · 14h–16h",
    status: "confirmed",
  },
  {
    id: "bk-2",
    day: "14",
    month: "OCT",
    name: "Antoine L.",
    role: "Prof. Yoga",
    detail: "Studio Yoga · 9h–12h",
    status: "pending",
  },
  {
    id: "bk-3",
    day: "20",
    month: "OCT",
    name: "Marie D.",
    role: "Sophrologue",
    detail: "Massage Studio · 10h–13h",
    status: "confirmed",
  },
];

/* ----------------------------- Messages --------------------------------- */
export type DashboardMessage = {
  id: string;
  name: string;
  role: string;
  avatar: string;
  preview: string;
  time: string;
  unread?: boolean;
};

export const hostMessages: DashboardMessage[] = [
  {
    id: "msg-1",
    name: "Sophie M.",
    role: "Coach de vie",
    avatar: "https://i.pravatar.cc/160?img=32",
    preview: "Bonjour Claire, le studio sera-t-il disponible le 12 ?",
    time: "10h12",
    unread: true,
  },
  {
    id: "msg-2",
    name: "Antoine L.",
    role: "Prof. Yoga",
    avatar: "https://i.pravatar.cc/160?img=14",
    preview: "Merci pour l'accueil, super séance hier soir !",
    time: "Hier",
  },
  {
    id: "msg-3",
    name: "Marie D.",
    role: "Sophrologue",
    avatar: "https://i.pravatar.cc/160?img=20",
    preview: "Est-il possible d'arriver 15 min en avance ?",
    time: "Lun.",
  },
];

export const proMessages: DashboardMessage[] = [
  {
    id: "pmsg-1",
    name: "Claire B.",
    role: "Studio Yoga",
    avatar: "https://i.pravatar.cc/160?img=45",
    preview: "Avec plaisir, le studio est libre le 12 après-midi.",
    time: "10h24",
    unread: true,
  },
  {
    id: "pmsg-2",
    name: "Marc D.",
    role: "Cabinet Coaching",
    avatar: "https://i.pravatar.cc/160?img=12",
    preview: "Le cabinet est équipé d'un coin café, tout est prêt.",
    time: "Hier",
  },
  {
    id: "pmsg-3",
    name: "Anya K.",
    role: "Espace Pilates",
    avatar: "https://i.pravatar.cc/160?img=47",
    preview: "Je vous confirme la réservation de jeudi prochain.",
    time: "Lun.",
  },
];

/* ----------------------------- Recent reviews --------------------------- */
export type DashboardReview = {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  text: string;
  date: string;
};

export const hostReviews: DashboardReview[] = [
  {
    id: "rv-1",
    name: "Sophie M.",
    role: "Coach de vie",
    avatar: "https://i.pravatar.cc/160?img=32",
    rating: 5,
    text: "Studio impeccable et lumineux, parfait pour mes ateliers de coaching. Claire est une hôte adorable et très réactive.",
    date: "Mai 2026",
  },
  {
    id: "rv-2",
    name: "Antoine L.",
    role: "Prof. Yoga",
    avatar: "https://i.pravatar.cc/160?img=14",
    rating: 4,
    text: "Très bel espace, calme et propre. Le parquet est idéal pour la pratique pieds nus.",
    date: "Avril 2026",
  },
];

/* ----------------------------- Profile links ---------------------------- */
export type ProfileLink = {
  id: string;
  label: string;
  meta?: string;
};

export const hostProfileLinks: ProfileLink[] = [
  { id: "pl-1", label: "Informations personnelles", meta: "À jour" },
  { id: "pl-2", label: "Mes espaces", meta: "3 espaces" },
  { id: "pl-3", label: "Documents", meta: "2 en attente" },
];

export const proProfileLinks: ProfileLink[] = [
  { id: "ppl-1", label: "Complétude du profil", meta: "92%" },
  { id: "ppl-2", label: "Recommandations IA", meta: "5 nouvelles" },
  { id: "ppl-3", label: "Documents", meta: "À jour" },
];

/* ----------------------------- Matching score (Pro) --------------------- */
export const proMatchingCriteria = [
  { label: "Activité", value: 98 },
  { label: "Localisation", value: 94 },
  { label: "Budget", value: 96 },
  { label: "Équipements", value: 90 },
  { label: "Disponibilités", value: 88 },
  { label: "Règles", value: 95 },
];
