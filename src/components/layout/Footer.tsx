"use client";

import Link from "next/link";
import { ArrowUp, Instagram, Linkedin, Twitter } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Mascot } from "@/components/Mascot";
import { footerColumns } from "@/lib/data";

const socials = [
  { label: "Twitter / X", icon: Twitter, href: "#" },
  { label: "Instagram", icon: Instagram, href: "#" },
  { label: "LinkedIn", icon: Linkedin, href: "#" },
];

export function Footer() {
  return (
    <footer className="bg-cream pt-10">
      <div className="container-px">
        {/* Top row — mascot, tagline, socials, back to top */}
        <div className="flex flex-col items-start justify-between gap-8 rounded-[2rem] border border-line bg-parchment/60 px-6 py-7 sm:px-8 md:flex-row md:items-center">
          <div className="flex items-center gap-5">
            <Mascot size={52} track={false} className="shrink-0" />
            <div>
              <div className="font-display text-xl font-bold text-ink">
                Flex your Workspace&nbsp;!
              </div>
              <p className="mt-1 text-sm text-muted">
                Nouvelles disponibilités chaque semaine —{" "}
                <Link
                  href="/#contact"
                  className="font-semibold text-azure underline-offset-4 transition-colors hover:text-steel hover:underline"
                >
                  inscrivez-vous à la newsletter
                </Link>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white text-navy transition-all duration-300 hover:-translate-y-0.5 hover:border-azure hover:text-azure hover:shadow-soft"
                >
                  <s.icon size={17} />
                </a>
              ))}
            </div>
            <span className="mx-1 hidden h-6 w-px bg-line sm:block" aria-hidden />
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Revenir en haut de la page"
              className="group grid h-10 w-10 place-items-center rounded-full bg-navy text-cream shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-ink"
            >
              <ArrowUp
                size={17}
                className="transition-transform duration-300 group-hover:-translate-y-0.5"
              />
            </button>
          </div>
        </div>

        <div className="mt-12 grid gap-12 border-t border-line pt-12 pb-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="max-w-xs">
            <Logo />
            <p className="mt-5 font-serif text-[15px] leading-relaxed text-muted">
              La plateforme de location flexible d&apos;espaces pour les
              professionnels du soin, du bien-être et du sport.
            </p>
            <p className="mt-8 text-xs text-muted/80">
              © 2026 ProLodges — Tous droits réservés
            </p>
          </div>

          {footerColumns.map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-ink">
                {col.title}
              </h4>
              <ul className="mt-5 space-y-3.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted transition-colors hover:text-azure"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
