import { ObjectId, type Collection, type Document } from "mongodb";
import { getDb } from "@/lib/mongo";
import { spaces as seedSpaces, type Space } from "@/lib/data";

/**
 * Spaces persistence layer.
 *
 * Self-healing by design: on every read/write we make sure the collection
 * exists and is seeded with the demo spaces. Deploy the project on a fresh
 * machine with a local MongoDB and the database recreates itself on first
 * request — no migration step needed.
 *
 * When MongoDB is unreachable, reads fall back to the static seed list so
 * the public site keeps working; writes report a clear error instead.
 */

export type SpaceWithId = Space & { id: string };

export type NewSpaceInput = {
  name: string;
  category: string;
  city: string;
  district: string;
  lat: number;
  lng: number;
  surface: number;
  capacity: number;
  priceHour: number;
  priceDay: number;
  priceMonth: number;
  cover?: string;
};

const COLLECTION = "spaces";

const coverByCategory: Record<string, string> = {
  "Yoga & Pilates": "/images/spaces/yoga-2.jpg",
  "Massage & Ostéo": "/images/spaces/massage.jpg",
  Coaching: "/images/spaces/coaching.jpg",
  Consultation: "/images/spaces/psy.jpg",
  Esthétique: "/images/spaces/beaute.jpg",
  Sophrologie: "/images/spaces/yoga-3.jpg",
  "Reiki & Énergie": "/images/spaces/yoga-4.jpg",
  "Sport & Fitness": "/images/spaces/salle.jpg",
  Psychologie: "/images/spaces/psy.jpg",
};

function slugify(name: string): string {
  const stripped = Array.from(name.normalize("NFD"))
    .filter((ch) => {
      const code = ch.codePointAt(0) ?? 0;
      return code < 0x0300 || code > 0x036f; // drop combining accents
    })
    .join("");
  return stripped
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

async function collection(): Promise<Collection<Document>> {
  const db = await getDb();
  return db.collection(COLLECTION);
}

/** Seed the collection with the demo spaces when empty (idempotent). */
async function ensureSeeded(col: Collection<Document>): Promise<void> {
  await col.createIndex({ slug: 1 }, { unique: true });
  const count = await col.estimatedDocumentCount();
  if (count === 0) {
    await col.insertMany(
      seedSpaces.map((s) => ({ ...s, seeded: true, createdAt: new Date() }))
    );
  }
}

function toSpace(doc: Document): SpaceWithId {
  const { _id, seeded: _seeded, createdAt: _createdAt, ...rest } = doc;
  return { ...(rest as Space), id: String(_id) };
}

export async function getSpacesStatus(): Promise<{
  db: "mongo" | "fallback";
  spaces: SpaceWithId[];
}> {
  try {
    const col = await collection();
    await ensureSeeded(col);
    const docs = await col.find().sort({ createdAt: 1, _id: 1 }).toArray();
    return { db: "mongo", spaces: docs.map(toSpace) };
  } catch {
    return {
      db: "fallback",
      spaces: seedSpaces.map((s) => ({ ...s, id: s.slug })),
    };
  }
}

export async function getAllSpaces(): Promise<SpaceWithId[]> {
  return (await getSpacesStatus()).spaces;
}

export async function getSpaceBySlug(slug: string): Promise<SpaceWithId | null> {
  try {
    const col = await collection();
    await ensureSeeded(col);
    const doc = await col.findOne({ slug });
    return doc ? toSpace(doc) : null;
  } catch {
    const s = seedSpaces.find((x) => x.slug === slug);
    return s ? { ...s, id: s.slug } : null;
  }
}

export async function createSpace(input: NewSpaceInput): Promise<SpaceWithId> {
  const col = await collection();
  await ensureSeeded(col);

  // unique slug (append a counter when the name already exists)
  const base = slugify(input.name) || "espace";
  let slug = base;
  for (let i = 2; await col.findOne({ slug }, { projection: { _id: 1 } }); i++) {
    slug = `${base}-${i}`;
  }

  const cover =
    input.cover?.trim() ||
    coverByCategory[input.category] ||
    "/images/spaces/coaching.jpg";

  const doc: Space & { seeded: boolean; createdAt: Date } = {
    slug,
    name: input.name.trim(),
    category: input.category,
    city: input.city.trim(),
    district: input.district.trim(),
    cover,
    gallery: [cover],
    surface: input.surface,
    capacity: input.capacity,
    tags: [`${input.surface}m²`, `${input.capacity} pers`],
    rating: 4.5,
    reviews: 0,
    price: { hour: input.priceHour, day: input.priceDay, month: input.priceMonth },
    match: 85,
    hostId: "claire",
    map: { x: 50, y: 50 },
    coords: { lat: input.lat, lng: input.lng },
    seeded: false,
    createdAt: new Date(),
  };

  const res = await col.insertOne(doc);
  return { ...doc, id: String(res.insertedId) };
}

export async function updateSpace(
  id: string,
  patch: Partial<NewSpaceInput>
): Promise<SpaceWithId | null> {
  const col = await collection();
  const set: Record<string, unknown> = {};
  if (patch.name != null) set.name = String(patch.name).trim();
  if (patch.category != null) set.category = patch.category;
  if (patch.city != null) set.city = String(patch.city).trim();
  if (patch.district != null) set.district = String(patch.district).trim();
  if (patch.lat != null && patch.lng != null)
    set.coords = { lat: patch.lat, lng: patch.lng };
  if (patch.surface != null) set.surface = patch.surface;
  if (patch.capacity != null) set.capacity = patch.capacity;
  if (patch.surface != null || patch.capacity != null) {
    // keep the meta chips in sync
    const doc = await col.findOne({ _id: new ObjectId(id) });
    if (doc) {
      const surface = patch.surface ?? doc.surface;
      const capacity = patch.capacity ?? doc.capacity;
      set.tags = [`${surface}m²`, `${capacity} pers`];
    }
  }
  if (patch.priceHour != null || patch.priceDay != null || patch.priceMonth != null) {
    const doc = await col.findOne({ _id: new ObjectId(id) });
    if (!doc) return null;
    set.price = {
      hour: patch.priceHour ?? doc.price.hour,
      day: patch.priceDay ?? doc.price.day,
      month: patch.priceMonth ?? doc.price.month,
    };
  }
  if (patch.cover) {
    set.cover = patch.cover;
    set.gallery = [patch.cover];
  }
  if (Object.keys(set).length === 0) {
    const doc = await col.findOne({ _id: new ObjectId(id) });
    return doc ? toSpace(doc) : null;
  }
  const res = await col.findOneAndUpdate(
    { _id: new ObjectId(id) },
    { $set: set },
    { returnDocument: "after" }
  );
  return res ? toSpace(res) : null;
}

export async function deleteSpace(id: string): Promise<boolean> {
  const col = await collection();
  const res = await col.deleteOne({ _id: new ObjectId(id) });
  return res.deletedCount === 1;
}

/** Drop everything and reseed the demo data. */
export async function resetDemo(): Promise<number> {
  const col = await collection();
  await col.deleteMany({});
  await ensureSeeded(col);
  return col.estimatedDocumentCount();
}
