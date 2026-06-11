"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { ProfileLink } from "@/lib/dashboard-data";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

type Props = {
  links: ProfileLink[];
  /** rows on a dark panel (host "Mon profil" is steel) */
  tone?: "ink" | "light";
};

export function ProfileLinks({ links, tone = "ink" }: Props) {
  const dark = tone === "light";
  return (
    <ul className="space-y-2.5">
      {links.map((link, i) => (
        <motion.li
          key={link.id}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{ duration: 0.5, ease, delay: i * 0.07 }}
        >
          <a
            href="#"
            className={cn(
              "group flex items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 transition-all hover:-translate-y-0.5",
              dark
                ? "border-white/20 bg-white/10 hover:bg-white/15"
                : "border-line/70 bg-cream/40 hover:border-azure/30 hover:bg-cream/70"
            )}
          >
            <span className="flex items-center gap-3">
              <span
                className={cn(
                  "text-sm font-bold",
                  dark ? "text-cream" : "text-ink"
                )}
              >
                {link.label}
              </span>
              {link.meta && (
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[10px] font-bold",
                    dark
                      ? "bg-white/15 text-cream/85"
                      : "bg-azure/10 text-azure"
                  )}
                >
                  {link.meta}
                </span>
              )}
            </span>
            <span
              className={cn(
                "inline-flex items-center gap-1 text-xs font-bold transition-transform group-hover:translate-x-0.5",
                dark ? "text-azure-soft" : "text-azure"
              )}
            >
              Voir plus
              <ArrowRight size={13} />
            </span>
          </a>
        </motion.li>
      ))}
    </ul>
  );
}
