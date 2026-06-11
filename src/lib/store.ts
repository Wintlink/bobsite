import { ObjectId, type Collection, type Document } from "mongodb";
import { getDb } from "@/lib/mongo";

/**
 * Lightweight persistence for the product features:
 * bookings, contact messages and newsletter signups.
 * Same philosophy as spaces-db: collections create themselves on demand.
 */

/* ------------------------------- bookings ------------------------------- */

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

async function bookingsCol(): Promise<Collection<Document>> {
  const db = await getDb();
  const col = db.collection("bookings");
  await col.createIndex({ createdAt: -1 });
  return col;
}

function toBooking(d: Document): Booking {
  return {
    id: String(d._id),
    spaceSlug: d.spaceSlug,
    spaceName: d.spaceName,
    userId: d.userId,
    userName: d.userName,
    userEmail: d.userEmail,
    mode: d.mode,
    date: d.date,
    slot: d.slot,
    message: d.message ?? "",
    status: d.status,
    createdAt: d.createdAt instanceof Date ? d.createdAt.toISOString() : String(d.createdAt),
  };
}

export async function createBooking(input: Omit<Booking, "id" | "status" | "createdAt">): Promise<Booking> {
  const col = await bookingsCol();
  const doc = { ...input, status: "pending" as BookingStatus, createdAt: new Date() };
  const res = await col.insertOne(doc);
  return toBooking({ ...doc, _id: res.insertedId });
}

export async function listBookings(filter?: { userId?: string }): Promise<Booking[]> {
  const col = await bookingsCol();
  const query = filter?.userId ? { userId: filter.userId } : {};
  const docs = await col.find(query).sort({ createdAt: -1 }).toArray();
  return docs.map(toBooking);
}

export async function setBookingStatus(id: string, status: BookingStatus): Promise<boolean> {
  const col = await bookingsCol();
  const res = await col.updateOne({ _id: new ObjectId(id) }, { $set: { status } });
  return res.matchedCount === 1;
}

export async function deleteBooking(id: string): Promise<boolean> {
  const col = await bookingsCol();
  const res = await col.deleteOne({ _id: new ObjectId(id) });
  return res.deletedCount === 1;
}

/* --------------------------- contact messages --------------------------- */

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  read: boolean;
  createdAt: string;
};

async function messagesCol(): Promise<Collection<Document>> {
  const db = await getDb();
  const col = db.collection("messages");
  await col.createIndex({ createdAt: -1 });
  return col;
}

function toMessage(d: Document): ContactMessage {
  return {
    id: String(d._id),
    name: d.name,
    email: d.email,
    subject: d.subject,
    message: d.message,
    read: !!d.read,
    createdAt: d.createdAt instanceof Date ? d.createdAt.toISOString() : String(d.createdAt),
  };
}

export async function createMessage(input: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<ContactMessage> {
  const col = await messagesCol();
  const doc = { ...input, read: false, createdAt: new Date() };
  const res = await col.insertOne(doc);
  return toMessage({ ...doc, _id: res.insertedId });
}

export async function listMessages(): Promise<ContactMessage[]> {
  const col = await messagesCol();
  const docs = await col.find().sort({ createdAt: -1 }).toArray();
  return docs.map(toMessage);
}

export async function setMessageRead(id: string, read: boolean): Promise<boolean> {
  const col = await messagesCol();
  const res = await col.updateOne({ _id: new ObjectId(id) }, { $set: { read } });
  return res.matchedCount === 1;
}

export async function deleteMessage(id: string): Promise<boolean> {
  const col = await messagesCol();
  const res = await col.deleteOne({ _id: new ObjectId(id) });
  return res.deletedCount === 1;
}

/* ------------------------------ newsletter ------------------------------ */

export type NewsletterEntry = { id: string; email: string; createdAt: string };

async function newsletterCol(): Promise<Collection<Document>> {
  const db = await getDb();
  const col = db.collection("newsletter");
  await col.createIndex({ email: 1 }, { unique: true });
  return col;
}

export async function subscribeNewsletter(email: string): Promise<{ created: boolean }> {
  const col = await newsletterCol();
  try {
    await col.insertOne({ email: email.toLowerCase().trim(), createdAt: new Date() });
    return { created: true };
  } catch {
    return { created: false }; // already subscribed (unique index)
  }
}

export async function listNewsletter(): Promise<NewsletterEntry[]> {
  const col = await newsletterCol();
  const docs = await col.find().sort({ createdAt: -1 }).toArray();
  return docs.map((d) => ({
    id: String(d._id),
    email: d.email,
    createdAt: d.createdAt instanceof Date ? d.createdAt.toISOString() : String(d.createdAt),
  }));
}
