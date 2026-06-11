import { NextResponse } from "next/server";
import { deleteUser, getCurrentUser, updateUserRole, type Role } from "@/lib/auth";

export const dynamic = "force-dynamic";

async function requireAdmin() {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") {
    return { guard: NextResponse.json({ ok: false, error: "Accès refusé." }, { status: 401 }), user: null };
  }
  return { guard: null, user };
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { guard } = await requireAdmin();
  if (guard) return guard;
  const { id } = await params;
  if (!/^[0-9a-f]{24}$/i.test(id)) {
    return NextResponse.json({ ok: false, error: "Identifiant invalide." }, { status: 400 });
  }
  let body: { role?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Corps JSON invalide." }, { status: 400 });
  }
  if (!["pro", "hote", "admin"].includes(String(body.role))) {
    return NextResponse.json({ ok: false, error: "Rôle invalide." }, { status: 400 });
  }
  try {
    const done = await updateUserRole(id, body.role as Role);
    if (!done) {
      return NextResponse.json(
        { ok: false, error: "Utilisateur introuvable ou compte de démo protégé." },
        { status: 404 }
      );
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
  const { guard, user } = await requireAdmin();
  if (guard) return guard;
  const { id } = await params;
  if (!/^[0-9a-f]{24}$/i.test(id)) {
    return NextResponse.json({ ok: false, error: "Identifiant invalide." }, { status: 400 });
  }
  if (user && user.id === id) {
    return NextResponse.json(
      { ok: false, error: "Impossible de supprimer votre propre compte." },
      { status: 400 }
    );
  }
  try {
    const done = await deleteUser(id);
    if (!done) {
      return NextResponse.json(
        { ok: false, error: "Utilisateur introuvable ou compte de démo protégé." },
        { status: 404 }
      );
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Base de données indisponible." }, { status: 503 });
  }
}
