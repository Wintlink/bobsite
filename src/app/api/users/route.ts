import { NextResponse } from "next/server";
import { getCurrentUser, listUsers } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") {
    return NextResponse.json({ ok: false, error: "Accès refusé." }, { status: 401 });
  }
  try {
    const users = await listUsers();
    return NextResponse.json({ ok: true, users });
  } catch {
    return NextResponse.json({ ok: false, error: "Base de données indisponible." }, { status: 503 });
  }
}
