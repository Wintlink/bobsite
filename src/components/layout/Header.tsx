"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MapPin, Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { AuthButtons } from "@/components/layout/AuthButtons";
import { navLinks } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-line/70 bg-cream/80 backdrop-blur-xl shadow-soft"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="container-px flex h-[72px] items-center justify-between gap-4">
        <Logo />

        <nav className="hidden items-center gap-7 lg:flex">
          <Link
            href="/espaces"
            className="flex items-center gap-1.5 rounded-full bg-azure/10 px-3.5 py-2 text-sm font-bold text-azure transition-all duration-300 hover:-translate-y-0.5 hover:bg-azure hover:text-white"
          >
            <MapPin size={15} />
            Trouver un espace
          </Link>
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="group relative text-sm font-medium text-ink/75 transition-colors hover:text-ink"
            >
              {l.label}
              <span className="absolute -bottom-1.5 left-0 h-[2px] w-0 rounded-full bg-azure transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <AuthButtons />
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white/70 text-ink md:hidden"
          aria-label="Menu"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-line bg-cream/95 backdrop-blur-xl md:hidden"
          >
            <div className="container-px flex flex-col gap-1 py-4">
              <Link
                href="/espaces"
                onClick={() => setOpen(false)}
                className="mb-1 flex items-center gap-2 rounded-xl bg-azure/10 px-3 py-3 text-sm font-bold text-azure"
              >
                <MapPin size={16} />
                Trouver un espace
              </Link>
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-3 text-sm font-medium text-ink/80 hover:bg-white"
                >
                  {l.label}
                </Link>
              ))}
              <AuthButtons variant="mobile" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
