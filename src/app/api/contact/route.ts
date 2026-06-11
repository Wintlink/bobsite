import { NextResponse } from "next/server";
import { getCurrentUser, rateLimit, validateEmail } from "@/lib/auth";
import { createMessage, listMessages } from "@/lib/store";

export const dynamic = "force-dynamic";

/** Admin inbox. */
export async function GET() {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") {
    return NextResponse.json({ ok: false, error: "Accès refusé." }, { status: 401 });
  }
  try {
    const messages = await listMessages();
    return NextResponse.json({ ok: true, messages });
  } catch {
    return NextResponse.json({ ok: false, error: "Base de données indisponible." }, { status: 503 });
  }
}

/** Public contact form. */
export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for") ?? "local";
  if (!rateLimit(`contact:${ip}`, 5, 60_000)) {
    return NextResponse.json(
      { ok: false, error: "Trop de messages envoyés. Réessayez dans une minute." },
      { status: 429 }
    );
  }

  let body: { name?: string; email?: string; subject?: string; message?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Corps JSON invalide." }, { status: 400 });
  }

  const name = String(body.name ?? "").trim().slice(0, 80);
  const email = String(body.email ?? "").trim().toLowerCase();
  const subject = String(body.subject ?? "Question générale").trim().slice(0, 120);
  const message = String(body.message ?? "").trim().slice(0, 2000);

  if (name.length < 2)
    return NextResponse.json({ ok: false, error: "Indiquez votre nom." }, { status: 400 });
  if (!validateEmail(email))
    return NextResponse.json({ ok: false, error: "Adresse email invalide." }, { status: 400 });
  if (message.length < 10)
    return NextResponse.json(
      { ok: false, error: "Votre message est trop court (10 caractères min)." },
      { status: 400 }
    );

  try {
    const saved = await createMessage({ name, email, subject, message });
    return NextResponse.json({ ok: true, message: saved }, { status: 201 });
  } catch {
    return NextResponse.json({ ok: false, error: "Base de données indisponible." }, { status: 503 });
  }
}
