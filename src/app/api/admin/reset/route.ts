import { NextResponse } from "next/server";
import { resetDemo } from "@/lib/spaces-db";
import { getCurrentUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

/** Drops every point and reseeds the demo data. */
export async function POST() {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") {
    return NextResponse.json(
      { ok: false, error: "Accès réservé aux administrateurs." },
      { status: 401 }
    );
  }
  try {
    const count = await resetDemo();
    return NextResponse.json({ ok: true, count });
  } catch {
    return NextResponse.json(
      { ok: false, error: "MongoDB indisponible — réinitialisation impossible." },
      { status: 503 }
    );
  }
}
