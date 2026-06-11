import crypto from "crypto";
import { ObjectId, type Collection, type Document } from "mongodb";
import { cookies } from "next/headers";
import { getDb } from "@/lib/mongo";

/**
 * Authentication layer — local-first, dependency-free.
 *
 * - Passwords hashed with Node's built-in scrypt (random salt per user).
 * - Sessions are opaque random tokens stored in Mongo with a TTL index,
 *   carried by an httpOnly cookie (no JWT secrets to leak).
 * - Demo accounts are auto-seeded so a fresh deployment is usable
 *   immediately (same self-healing philosophy as the spaces collection).
 */

export const SESSION_COOKIE = "pl_session";
const SESSION_DAYS = 7;

export type Role = "admin" | "pro" | "hote";

export type SafeUser = {
  id: string;
  email: string;
  name: string;
  role: Role;
  avatar: string;
  createdAt: string;
};

/* ----------------------------- demo accounts ---------------------------- */

export const DEMO_ACCOUNTS = [
  {
    email: "admin@prolodges.fr",
    password: "Admin123!",
    name: "Alex Admin",
    role: "admin" as Role,
    avatar: "https://i.pravatar.cc/160?img=68",
  },
  {
    email: "sophie@prolodges.fr",
    password: "Demo123!",
    name: "Sophie M.",
    role: "pro" as Role,
    avatar: "https://i.pravatar.cc/160?img=32",
  },
  {
    email: "claire@prolodges.fr",
    password: "Demo123!",
    name: "Claire B.",
    role: "hote" as Role,
    avatar: "https://i.pravatar.cc/160?img=45",
  },
];

/* ----------------------------- password hashing ------------------------- */

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, hash] = stored.split(":");
  if (!salt || !hash) return false;
  const candidate = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(hash, "hex");
  return (
    candidate.length === expected.length &&
    crypto.timingSafeEqual(candidate, expected)
  );
}

export function validatePassword(password: string): string | null {
  if (password.length < 8) return "Le mot de passe doit faire au moins 8 caractères.";
  if (!/[a-zA-Z]/.test(password) || !/[0-9]/.test(password))
    return "Le mot de passe doit contenir au moins une lettre et un chiffre.";
  return null;
}

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

/* ----------------------------- collections ------------------------------ */

async function usersCol(): Promise<Collection<Document>> {
  const db = await getDb();
  const col = db.collection("users");
  await col.createIndex({ email: 1 }, { unique: true });
  // auto-seed demo accounts (idempotent, never overwrites)
  const count = await col.estimatedDocumentCount();
  if (count === 0) {
    await col.insertMany(
      DEMO_ACCOUNTS.map((a) => ({
        email: a.email,
        name: a.name,
        role: a.role,
        avatar: a.avatar,
        passwordHash: hashPassword(a.password),
        seeded: true,
        createdAt: new Date(),
      }))
    );
  }
  return col;
}

async function sessionsCol(): Promise<Collection<Document>> {
  const db = await getDb();
  const col = db.collection("sessions");
  await col.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
  await col.createIndex({ token: 1 }, { unique: true });
  return col;
}

function toSafeUser(doc: Document): SafeUser {
  return {
    id: String(doc._id),
    email: doc.email,
    name: doc.name,
    role: doc.role,
    avatar: doc.avatar,
    createdAt:
      doc.createdAt instanceof Date
        ? doc.createdAt.toISOString()
        : String(doc.createdAt ?? ""),
  };
}

/* ----------------------------- user CRUD -------------------------------- */

export async function findUserByEmail(email: string): Promise<Document | null> {
  const col = await usersCol();
  return col.findOne({ email: email.toLowerCase().trim() });
}

export async function createUser(input: {
  email: string;
  name: string;
  password: string;
  role: Role;
}): Promise<SafeUser> {
  const col = await usersCol();
  // deterministic avatar per email so it stays stable across sessions
  const n =
    (crypto.createHash("md5").update(input.email).digest()[0] % 70) + 1;
  const doc = {
    email: input.email.toLowerCase().trim(),
    name: input.name.trim(),
    role: input.role,
    avatar: `https://i.pravatar.cc/160?img=${n}`,
    passwordHash: hashPassword(input.password),
    seeded: false,
    createdAt: new Date(),
  };
  const res = await col.insertOne(doc);
  return toSafeUser({ ...doc, _id: res.insertedId });
}

export async function listUsers(): Promise<(SafeUser & { seeded: boolean })[]> {
  const col = await usersCol();
  const docs = await col.find().sort({ createdAt: 1 }).toArray();
  return docs.map((d) => ({ ...toSafeUser(d), seeded: !!d.seeded }));
}

export async function deleteUser(id: string): Promise<boolean> {
  const col = await usersCol();
  // demo accounts are protected so the demo always stays usable
  const res = await col.deleteOne({ _id: new ObjectId(id), seeded: { $ne: true } });
  if (res.deletedCount === 1) {
    const sessions = await sessionsCol();
    await sessions.deleteMany({ userId: id });
    return true;
  }
  return false;
}

export async function updateUserRole(id: string, role: Role): Promise<boolean> {
  const col = await usersCol();
  const res = await col.updateOne(
    { _id: new ObjectId(id), seeded: { $ne: true } },
    { $set: { role } }
  );
  return res.matchedCount === 1;
}

/* ----------------------------- sessions --------------------------------- */

export async function createSession(userId: string): Promise<{
  token: string;
  expiresAt: Date;
}> {
  const col = await sessionsCol();
  const token = crypto.randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 24 * 3600 * 1000);
  await col.insertOne({ token, userId, expiresAt, createdAt: new Date() });
  return { token, expiresAt };
}

export async function destroySession(token: string): Promise<void> {
  const col = await sessionsCol();
  await col.deleteOne({ token });
}

export async function getUserByToken(token: string): Promise<SafeUser | null> {
  if (!/^[0-9a-f]{64}$/.test(token)) return null;
  const sessions = await sessionsCol();
  const session = await sessions.findOne({ token });
  if (!session || new Date(session.expiresAt) < new Date()) return null;
  const users = await usersCol();
  const user = await users.findOne({ _id: new ObjectId(String(session.userId)) });
  return user ? toSafeUser(user) : null;
}

/** Server-component / route-handler helper. Returns null when logged out or Mongo is down. */
export async function getCurrentUser(): Promise<SafeUser | null> {
  try {
    const store = await cookies();
    const token = store.get(SESSION_COOKIE)?.value;
    if (!token) return null;
    return await getUserByToken(token);
  } catch {
    return null;
  }
}

export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  // local-first project served over http — set COOKIE_SECURE=1 behind HTTPS
  secure: process.env.COOKIE_SECURE === "1",
  path: "/",
  maxAge: SESSION_DAYS * 24 * 3600,
};

/* ----------------------------- rate limiting ---------------------------- */

const attempts = new Map<string, { count: number; resetAt: number }>();

/** Sliding-window limiter (in-memory, per server instance). */
export function rateLimit(key: string, max = 8, windowMs = 60_000): boolean {
  const now = Date.now();
  const entry = attempts.get(key);
  if (!entry || entry.resetAt < now) {
    attempts.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  entry.count += 1;
  return entry.count <= max;
}
