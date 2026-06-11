import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { deleteMessage, setMessageRead } from "@/lib/store";

export const dynamic = "force-dynamic";

async function requireAdmin() {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") {
    return NextResponse.json({ ok: false, error: "Accès refusé." }, { status: 401 });
  }
  return null;
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const guard = await requireAdmin();
  if (guard) return guard;
  const { id } = await params;
  if (!/^[0-9a-f]{24}$/i.test(id)) {
    return NextResponse.json({ ok: false, error: "Identifiant invalide." }, { status: 400 });
  }
  let body: { read?: boolean };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Corps JSON invalide." }, { status: 400 });
  }
  try {
    const done = await setMessageRead(id, body.read !== false);
    if (!done) {
      return NextResponse.json({ ok: false, error: "Message introuvable." }, { status: 404 });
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
  const guard = await requireAdmin();
  if (guard) return guard;
  const { id } = await params;
  if (!/^[0-9a-f]{24}$/i.test(id)) {
    return NextResponse.json({ ok: false, error: "Identifiant invalide." }, { status: 400 });
  }
  try {
    const done = await deleteMessage(id);
    if (!done) {
      return NextResponse.json({ ok: false, error: "Message introuvable." }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Base de données indisponible." }, { status: 503 });
  }
}
