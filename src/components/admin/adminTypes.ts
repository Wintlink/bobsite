import type { Space } from "@/lib/data";

/* ----------------------------------------------------------------------------
 * Types partagés du back office
 * ------------------------------------------------------------------------- */

export type SpaceRow = Space & { id: string };

export type BookingStatus = "pending" | "accepted" | "refused";

export type Booking = {
  id: string;
  spaceSlug: string;
  spaceName: string;
  userId: string;
  userName: string;
  userEmail: string;
  mode: "heure" | "journee" | "mensuel";
  date: string;
  slot: string;
  message: string;
  status: BookingStatus;
  createdAt: string;
};

export type AdminUser = {
  id: string;
  email: string;
  name: string;
  role: "pro" | "hote" | "admin";
  avatar: string;
  createdAt: string;
  seeded: boolean;
};

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  read: boolean;
  createdAt: string;
};

export type NewsletterEntry = {
  id: string;
  email: string;
  createdAt: string;
};

export type DbMode = "mongo" | "fallback" | "loading";

export type Notify = (kind: "ok" | "err", text: string) => void;

export type TabKey =
  | "overview"
  | "spaces"
  | "bookings"
  | "users"
  | "messages"
  | "newsletter";
