import { NextResponse } from "next/server";
import {
  createSession,
  findUserByEmail,
  rateLimit,
  SESSION_COOKIE,
  sessionCookieOptions,
  verifyPassword,
} from "@/lib/auth";

export const dynamic = "force-dynamic";

const GENERIC_ERROR = "Identifiants invalides.";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for") ?? "local";

  let body: { email?: string; password?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Corps JSON invalide." }, { status: 400 });
  }

  const email = String(body.email ?? "").trim().toLowerCase();
  const password = String(body.password ?? "");

  // throttle by IP and by target account (no user enumeration in the message)
  if (!rateLimit(`login:${ip}`, 8, 60_000) || !rateLimit(`login:${email}`, 8, 60_000)) {
    return NextResponse.json(
      { ok: false, error: "Trop de tentatives. Réessayez dans une minute." },
      { status: 429 }
    );
  }

  if (!email || !password) {
    return NextResponse.json({ ok: false, error: GENERIC_ERROR }, { status: 401 });
  }

  try {
    const user = await findUserByEmail(email);
    if (!user || !verifyPassword(password, String(user.passwordHash ?? ""))) {
      return NextResponse.json({ ok: false, error: GENERIC_ERROR }, { status: 401 });
    }
    const { token, expiresAt } = await createSession(String(user._id));
    const res = NextResponse.json({
      ok: true,
      user: {
        id: String(user._id),
        email: user.email,
        name: user.name,
        role: user.role,
        avatar: user.avatar,
      },
    });
    res.cookies.set(SESSION_COOKIE, token, { ...sessionCookieOptions, expires: expiresAt });
    return res;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Base de données indisponible. Vérifiez que MongoDB est démarré." },
      { status: 503 }
    );
  }
}
