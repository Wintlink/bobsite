import { NextResponse } from "next/server";
import { deleteSpace, updateSpace, type NewSpaceInput } from "@/lib/spaces-db";
import { getCurrentUser } from "@/lib/auth";
import { activityTypes } from "@/lib/data";

export const dynamic = "force-dynamic";

function unauthorized() {
  return NextResponse.json(
    { ok: false, error: "Accès réservé aux administrateurs." },
    { status: 401 }
  );
}

function invalidId() {
  return NextResponse.json(
    { ok: false, error: "Identifiant invalide." },
    { status: 400 }
  );
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") return unauthorized();

  const { id } = await params;
  if (!/^[0-9a-f]{24}$/i.test(id)) return invalidId();

  try {
    const deleted = await deleteSpace(id);
    if (!deleted) {
      return NextResponse.json(
        { ok: false, error: "Point introuvable." },
        { status: 404 }
      );
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "MongoDB indisponible — suppression impossible." },
      { status: 503 }
    );
  }
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") return unauthorized();

  const { id } = await params;
  if (!/^[0-9a-f]{24}$/i.test(id)) return invalidId();

  let body: Partial<NewSpaceInput>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Corps JSON invalide." }, { status: 400 });
  }

  if (body.category != null && !activityTypes.includes(String(body.category))) {
    return NextResponse.json({ ok: false, error: "Catégorie inconnue." }, { status: 400 });
  }
  for (const k of ["lat", "lng", "surface", "capacity", "priceHour", "priceDay", "priceMonth"] as const) {
    if (body[k] != null && !Number.isFinite(Number(body[k]))) {
      return NextResponse.json({ ok: false, error: `Champ ${k} invalide.` }, { status: 400 });
    }
  }

  try {
    const space = await updateSpace(id, body);
    if (!space) {
      return NextResponse.json({ ok: false, error: "Point introuvable." }, { status: 404 });
    }
    return NextResponse.json({ ok: true, space });
  } catch {
    return NextResponse.json(
      { ok: false, error: "MongoDB indisponible — modification impossible." },
      { status: 503 }
    );
  }
}
