import { NextResponse } from "next/server";
import { getCurrentUser, rateLimit, validateEmail } from "@/lib/auth";
import { listNewsletter, subscribeNewsletter } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") {
    return NextResponse.json({ ok: false, error: "Accès refusé." }, { status: 401 });
  }
  try {
    const entries = await listNewsletter();
    return NextResponse.json({ ok: true, entries });
  } catch {
    return NextResponse.json({ ok: false, error: "Base de données indisponible." }, { status: 503 });
  }
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for") ?? "local";
  if (!rateLimit(`newsletter:${ip}`, 6, 60_000)) {
    return NextResponse.json(
      { ok: false, error: "Trop de tentatives. Réessayez dans une minute." },
      { status: 429 }
    );
  }
  let body: { email?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Corps JSON invalide." }, { status: 400 });
  }
  const email = String(body.email ?? "").trim().toLowerCase();
  if (!validateEmail(email)) {
    return NextResponse.json({ ok: false, error: "Adresse email invalide." }, { status: 400 });
  }
  try {
    const { created } = await subscribeNewsletter(email);
    return NextResponse.json({ ok: true, created });
  } catch {
    return NextResponse.json({ ok: false, error: "Base de données indisponible." }, { status: 503 });
  }
}
