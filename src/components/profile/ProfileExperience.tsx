"use client";

import { motion } from "framer-motion";
import { Award, Flower2, Briefcase, type LucideIcon } from "lucide-react";
import type { Profile, ProfileExperience as Exp } from "@/lib/profile-data";

const ease = [0.16, 1, 0.3, 1] as const;

const icons: Record<Exp["icon"], LucideIcon> = {
  award: Award,
  flower: Flower2,
  briefcase: Briefcase,
};

export function ProfileExperience({ profile }: { profile: Profile }) {
  return (
    <div>
      <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
        Expériences <span className="text-azure">pro.</span>
      </h2>

      <div className="relative mt-6 space-y-4">
        {/* timeline rail */}
        <span className="pointer-events-none absolute left-[27px] top-4 bottom-4 hidden w-px bg-gradient-to-b from-azure/40 via-line to-transparent sm:block" />

        {profile.experiences.map((exp, i) => {
          const Icon = icons[exp.icon];
          return (
            <motion.article
              key={exp.title}
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease, delay: i * 0.12 }}
              className="group relative flex gap-4 rounded-3xl border border-line bg-white p-4 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card sm:p-5"
            >
              <span className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-steel to-azure text-white shadow-soft ring-4 ring-white transition-transform duration-300 group-hover:scale-105">
                <Icon size={20} />
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h3 className="font-display text-lg font-semibold text-ink">{exp.title}</h3>
                  <span className="rounded-full bg-azure/12 px-2.5 py-0.5 text-[11px] font-bold text-azure tabular-nums">
                    {exp.year}
                  </span>
                </div>
                <div className="mt-0.5 text-xs font-semibold text-muted">{exp.org}</div>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">{exp.description}</p>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
