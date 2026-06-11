import { NextResponse } from "next/server";
import {
  createSession,
  createUser,
  findUserByEmail,
  rateLimit,
  SESSION_COOKIE,
  sessionCookieOptions,
  validateEmail,
  validatePassword,
  type Role,
} from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for") ?? "local";
  if (!rateLimit(`register:${ip}`, 10, 60_000)) {
    return NextResponse.json(
      { ok: false, error: "Trop de tentatives. Réessayez dans une minute." },
      { status: 429 }
    );
  }

  let body: { name?: string; email?: string; password?: string; role?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Corps JSON invalide." }, { status: 400 });
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim().toLowerCase();
  const password = String(body.password ?? "");
  const role: Role = body.role === "hote" ? "hote" : "pro"; // admin can't self-register

  if (name.length < 2)
    return NextResponse.json({ ok: false, error: "Indiquez votre nom (2 caractères min)." }, { status: 400 });
  if (!validateEmail(email))
    return NextResponse.json({ ok: false, error: "Adresse email invalide." }, { status: 400 });
  const pwError = validatePassword(password);
  if (pwError) return NextResponse.json({ ok: false, error: pwError }, { status: 400 });

  try {
    const existing = await findUserByEmail(email);
    if (existing) {
      return NextResponse.json(
        { ok: false, error: "Un compte existe déjà avec cet email. Connectez-vous." },
        { status: 409 }
      );
    }
    const user = await createUser({ name, email, password, role });
    const { token, expiresAt } = await createSession(user.id);
    const res = NextResponse.json({ ok: true, user }, { status: 201 });
    res.cookies.set(SESSION_COOKIE, token, { ...sessionCookieOptions, expires: expiresAt });
    return res;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Base de données indisponible. Vérifiez que MongoDB est démarré." },
      { status: 503 }
    );
  }
}
