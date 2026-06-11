import { NextResponse } from "next/server";
import {
  createSpace,
  getSpacesStatus,
  type NewSpaceInput,
} from "@/lib/spaces-db";
import { activityTypes } from "@/lib/data";
import { getCurrentUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const { db, spaces } = await getSpacesStatus();
  return NextResponse.json({ ok: true, db, spaces });
}

function bad(message: string, status = 400) {
  return NextResponse.json({ ok: false, error: message }, { status });
}

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") {
    return NextResponse.json(
      { ok: false, error: "Accès réservé aux administrateurs." },
      { status: 401 }
    );
  }

  let body: Partial<NewSpaceInput>;
  try {
    body = await req.json();
  } catch {
    return bad("Corps JSON invalide.");
  }

  const name = String(body.name ?? "").trim();
  const category = String(body.category ?? "").trim();
  const city = String(body.city ?? "").trim();
  const district = String(body.district ?? "").trim();
  const lat = Number(body.lat);
  const lng = Number(body.lng);
  const surface = Number(body.surface);
  const capacity = Number(body.capacity);
  const priceHour = Number(body.priceHour);
  const priceDay = Number(body.priceDay);
  const priceMonth = Number(body.priceMonth);

  if (name.length < 2) return bad("Le nom est requis (2 caractères min).");
  if (!activityTypes.includes(category))
    return bad("Catégorie inconnue.");
  if (!city) return bad("La ville est requise.");
  if (!Number.isFinite(lat) || lat < 41 || lat > 51.5)
    return bad("Latitude invalide (France métropolitaine).");
  if (!Number.isFinite(lng) || lng < -5.5 || lng > 10)
    return bad("Longitude invalide (France métropolitaine).");
  if (!Number.isFinite(surface) || surface <= 0) return bad("Surface invalide.");
  if (!Number.isFinite(capacity) || capacity <= 0) return bad("Capacité invalide.");
  if (![priceHour, priceDay, priceMonth].every((v) => Number.isFinite(v) && v >= 0))
    return bad("Tarifs invalides.");

  try {
    const space = await createSpace({
      name,
      category,
      city,
      district,
      lat,
      lng,
      surface,
      capacity,
      priceHour,
      priceDay,
      priceMonth,
      cover: body.cover ? String(body.cover) : undefined,
    });
    return NextResponse.json({ ok: true, space }, { status: 201 });
  } catch {
    return bad(
      "MongoDB indisponible — impossible d'enregistrer le point. Vérifiez que le service MongoDB local est démarré.",
      503
    );
  }
}
