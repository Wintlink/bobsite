"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, LayoutDashboard, LogOut, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

type User = {
  id: string;
  name: string;
  email: string;
  role: "admin" | "pro" | "hote";
  avatar: string;
};

function dashboardFor(role: User["role"]) {
  if (role === "admin") return { href: "/admin", label: "Back office" };
  if (role === "hote") return { href: "/dashboard/hote", label: "Mon espace Hôte" };
  return { href: "/dashboard/pro", label: "Mon espace Pro" };
}

export function AuthButtons({ variant = "desktop" }: { variant?: "desktop" | "mobile" }) {
  const [user, setUser] = useState<User | null | undefined>(undefined); // undefined = loading
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/auth/me", { cache: "no-store" })
      .then((r) => r.json())
      .then((j) => {
        if (!cancelled) setUser(j.user ?? null);
      })
      .catch(() => {
        if (!cancelled) setUser(null);
      });
    return () => {
      cancelled = true;
    };
  }, [pathname]);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
    setUser(null);
    setOpen(false);
    router.push("/");
    router.refresh();
  }

  /* loading skeleton */
  if (user === undefined) {
    return (
      <div className={cn("flex items-center gap-2.5", variant === "mobile" && "w-full")}>
        <span className="h-10 w-24 animate-pulse rounded-full bg-ink/5" />
        <span className="h-10 w-10 animate-pulse rounded-full bg-ink/5" />
      </div>
    );
  }

  /* logged out */
  if (!user) {
    return variant === "mobile" ? (
      <div className="mt-2 flex gap-2.5">
        <Link href="/connexion" className="btn-ghost flex-1 py-2.5">
          Se connecter
        </Link>
        <Link href="/inscription" className="btn-primary flex-1 py-2.5">
          S'inscrire
        </Link>
      </div>
    ) : (
      <div className="flex items-center gap-2.5">
        <Link href="/connexion" className="btn-ghost px-5 py-2.5">
          Se connecter
        </Link>
        <Link href="/inscription" className="btn-primary px-5 py-2.5">
          S'inscrire
        </Link>
      </div>
    );
  }

  /* logged in */
  const dash = dashboardFor(user.role);

  if (variant === "mobile") {
    return (
      <div className="mt-2 space-y-1.5">
        <div className="flex items-center gap-3 rounded-xl bg-white px-3 py-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={user.avatar} alt="" className="h-9 w-9 rounded-full object-cover" />
          <div className="min-w-0 leading-tight">
            <div className="truncate text-sm font-bold text-ink">{user.name}</div>
            <div className="truncate text-xs text-muted">{user.email}</div>
          </div>
        </div>
        <Link
          href={dash.href}
          className="flex items-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold text-ink/80 hover:bg-white"
        >
          {user.role === "admin" ? <ShieldCheck size={16} /> : <LayoutDashboard size={16} />}
          {dash.label}
        </Link>
        <button
          onClick={logout}
          className="flex w-full items-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold text-red-600 hover:bg-red-50"
        >
          <LogOut size={16} />
          Se déconnecter
        </button>
      </div>
    );
  }

  return (
    <div ref={menuRef} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2.5 rounded-full border border-line bg-white/80 py-1.5 pl-2 pr-3 shadow-soft backdrop-blur transition-all duration-300 hover:border-azure/40 hover:shadow-card"
        aria-haspopup="menu"
        aria-expanded={open}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={user.avatar} alt="" className="h-8 w-8 rounded-full object-cover" />
        <span className="hidden max-w-[120px] truncate text-sm font-bold text-ink lg:block">
          {user.name.split(" ")[0]}
        </span>
        {user.role === "admin" && (
          <span className="hidden rounded-full bg-azure/10 px-2 py-0.5 text-[10px] font-bold text-azure lg:block">
            Admin
          </span>
        )}
        <ChevronDown
          size={14}
          className={cn("text-muted transition-transform duration-300", open && "rotate-180")}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className="absolute right-0 top-[calc(100%+8px)] w-60 overflow-hidden rounded-2xl border border-line bg-white shadow-card"
            role="menu"
          >
            <div className="border-b border-line bg-parchment/40 px-4 py-3">
              <div className="truncate text-sm font-bold text-ink">{user.name}</div>
              <div className="truncate text-xs text-muted">{user.email}</div>
            </div>
            <div className="p-1.5">
              <Link
                href={dash.href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-ink/85 transition-colors hover:bg-parchment/60"
                role="menuitem"
              >
                {user.role === "admin" ? (
                  <ShieldCheck size={16} className="text-azure" />
                ) : (
                  <LayoutDashboard size={16} className="text-azure" />
                )}
                {dash.label}
              </Link>
              <button
                onClick={logout}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50"
                role="menuitem"
              >
                <LogOut size={16} />
                Se déconnecter
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
