"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import type { Profile } from "@/lib/profile-data";

const ease = [0.16, 1, 0.3, 1] as const;

export function ProfileNeeds({ profile }: { profile: Profile }) {
  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
      {/* ---- équipements indispensables ---- */}
      <div>
        <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
          Équipements <span className="text-azure">indispensables</span>
        </h2>

        <motion.ul
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          className="mt-6 grid gap-3 sm:grid-cols-2"
        >
          {profile.equipment.map((eq) => (
            <motion.li
              key={eq}
              variants={{
                hidden: { opacity: 0, x: -16 },
                show: { opacity: 1, x: 0, transition: { duration: 0.5, ease } },
              }}
              className="flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3 shadow-soft"
            >
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-azure/12 text-azure">
                <Check size={15} strokeWidth={3} />
              </span>
              <span className="text-sm font-semibold text-ink">{eq}</span>
            </motion.li>
          ))}
        </motion.ul>
      </div>

      {/* ---- centres d'intérêt ---- */}
      <div>
        <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
          Centres <span className="text-azure">d&apos;intérêt</span>
        </h2>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05 } } }}
          className="mt-6 flex flex-wrap gap-2.5"
        >
          {profile.interests.map((tag) => (
            <motion.span
              key={tag}
              variants={{
                hidden: { opacity: 0, scale: 0.85 },
                show: { opacity: 1, scale: 1, transition: { duration: 0.4, ease } },
              }}
              className="cursor-default rounded-full bg-gradient-to-r from-steel to-azure px-4 py-2 text-sm font-semibold text-white shadow-soft transition-transform duration-300 hover:-translate-y-0.5"
            >
              {tag}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
