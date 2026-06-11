import { NextResponse } from "next/server";
import { getCurrentUser, rateLimit } from "@/lib/auth";
import { createBooking, listBookings } from "@/lib/store";
import { getSpaceBySlug } from "@/lib/spaces-db";

export const dynamic = "force-dynamic";

/** Pros see their own requests; admins and hosts see everything. */
export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: "Connexion requise." }, { status: 401 });
  }
  try {
    const bookings =
      user.role === "admin" || user.role === "hote"
        ? await listBookings()
        : await listBookings({ userId: user.id });
    return NextResponse.json({ ok: true, bookings });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Base de données indisponible." },
      { status: 503 }
    );
  }
}

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json(
      { ok: false, error: "Connectez-vous pour demander une réservation." },
      { status: 401 }
    );
  }
  if (!rateLimit(`booking:${user.id}`, 10, 60_000)) {
    return NextResponse.json(
      { ok: false, error: "Trop de demandes. Réessayez dans une minute." },
      { status: 429 }
    );
  }

  let body: {
    spaceSlug?: string;
    mode?: string;
    date?: string;
    slot?: string;
    message?: string;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Corps JSON invalide." }, { status: 400 });
  }

  const spaceSlug = String(body.spaceSlug ?? "");
  const mode = ["heure", "journee", "mensuel"].includes(String(body.mode))
    ? (String(body.mode) as "heure" | "journee" | "mensuel")
    : "heure";
  const date = String(body.date ?? "").slice(0, 40);
  const slot = String(body.slot ?? "").slice(0, 60);
  const message = String(body.message ?? "").slice(0, 800);

  if (!date.trim()) {
    return NextResponse.json({ ok: false, error: "Choisissez une date." }, { status: 400 });
  }

  try {
    const space = await getSpaceBySlug(spaceSlug);
    if (!space) {
      return NextResponse.json({ ok: false, error: "Espace introuvable." }, { status: 404 });
    }
    const booking = await createBooking({
      spaceSlug: space.slug,
      spaceName: space.name,
      userId: user.id,
      userName: user.name,
      userEmail: user.email,
      mode,
      date,
      slot,
      message,
    });
    return NextResponse.json({ ok: true, booking }, { status: 201 });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Base de données indisponible." },
      { status: 503 }
    );
  }
}
