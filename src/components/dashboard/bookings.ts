/* ----------------------------------------------------------------------------
 * Types & helpers côté client pour les réservations réelles (GET /api/bookings)
 * ------------------------------------------------------------------------- */

export type BookingStatus = "pending" | "accepted" | "refused";
export type BookingMode = "heure" | "journee" | "mensuel";

export type ApiBooking = {
  id: string;
  spaceSlug: string;
  spaceName: string;
  userId: string;
  userName: string;
  userEmail: string;
  mode: BookingMode;
  date: string;
  slot: string;
  message: string;
  status: BookingStatus;
  createdAt: string;
};

export const MODE_LABELS: Record<BookingMode, string> = {
  heure: "À l'heure",
  journee: "Journée",
  mensuel: "Mensuel",
};

export const STATUS_LABELS: Record<BookingStatus, string> = {
  pending: "En attente",
  accepted: "Acceptée",
  refused: "Refusée",
};

export const STATUS_STYLES: Record<BookingStatus, string> = {
  pending: "bg-star/15 text-star",
  accepted: "bg-emerald-500/12 text-emerald-600",
  refused: "bg-red-500/12 text-red-500",
};

/** "2026-10-12" → { day: "12", month: "OCT", full: "lundi 12 octobre" } */
export function formatBookingDate(iso: string): {
  day: string;
  month: string;
  full: string;
} {
  const d = new Date(`${iso.slice(0, 10)}T00:00:00`);
  if (Number.isNaN(d.getTime())) return { day: "—", month: "", full: iso };
  return {
    day: String(d.getDate()),
    month: d
      .toLocaleDateString("fr-FR", { month: "short" })
      .replace(".", "")
      .toUpperCase()
      .slice(0, 4),
    full: d.toLocaleDateString("fr-FR", {
      weekday: "long",
      day: "numeric",
      month: "long",
    }),
  };
}

/** "Sophie Martin" → "SM" (avatar de repli pour les demandes réelles) */
export function initialsOf(name: string): string {
  return (
    name
      .split(/\s+/)
      .map((part) => part[0])
      .filter(Boolean)
      .slice(0, 2)
      .join("")
      .toUpperCase() || "?"
  );
}
