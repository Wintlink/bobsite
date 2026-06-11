import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { deleteBooking, setBookingStatus } from "@/lib/store";

export const dynamic = "force-dynamic";

const canModerate = (role: string) => role === "admin" || role === "hote";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user || !canModerate(user.role)) {
    return NextResponse.json({ ok: false, error: "Accès refusé." }, { status: 401 });
  }
  const { id } = await params;
  if (!/^[0-9a-f]{24}$/i.test(id)) {
    return NextResponse.json({ ok: false, error: "Identifiant invalide." }, { status: 400 });
  }
  let body: { status?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Corps JSON invalide." }, { status: 400 });
  }
  const status = String(body.status ?? "");
  if (!["pending", "accepted", "refused"].includes(status)) {
    return NextResponse.json({ ok: false, error: "Statut invalide." }, { status: 400 });
  }
  try {
    const done = await setBookingStatus(id, status as "pending" | "accepted" | "refused");
    if (!done) {
      return NextResponse.json({ ok: false, error: "Réservation introuvable." }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Base de données indisponible." }, { status: 503 });
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") {
    return NextResponse.json({ ok: false, error: "Accès refusé." }, { status: 401 });
  }
  const { id } = await params;
  if (!/^[0-9a-f]{24}$/i.test(id)) {
    return NextResponse.json({ ok: false, error: "Identifiant invalide." }, { status: 400 });
  }
  try {
    const done = await deleteBooking(id);
    if (!done) {
      return NextResponse.json({ ok: false, error: "Réservation introuvable." }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Base de données indisponible." }, { status: 503 });
  }
}
