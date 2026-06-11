"use client";

import { motion } from "framer-motion";
import {
  Ruler,
  Clock,
  Wallet,
  Volume2,
  CalendarDays,
  TrainFront,
  type LucideIcon,
} from "lucide-react";
import type { Profile, ProfileCharacteristic } from "@/lib/profile-data";

const ease = [0.16, 1, 0.3, 1] as const;

const icons: Record<ProfileCharacteristic["icon"], LucideIcon> = {
  ruler: Ruler,
  clock: Clock,
  wallet: Wallet,
  volume: Volume2,
  calendar: CalendarDays,
  train: TrainFront,
};

export function ProfileCharacteristics({ profile }: { profile: Profile }) {
  return (
    <div>
      <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
        Caractéristiques
      </h2>

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}
        className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
      >
        {profile.characteristics.map((c) => {
          const Icon = icons[c.icon];
          return (
            <motion.div
              key={c.label}
              variants={{
                hidden: { opacity: 0, y: 18 },
                show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
              }}
              className="group flex flex-col items-center gap-2 rounded-3xl border border-line bg-white px-3 py-5 text-center shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-azure/30 hover:shadow-card"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-azure/10 text-azure transition-colors duration-300 group-hover:bg-azure group-hover:text-white">
                <Icon size={22} />
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-wide text-muted">
                {c.label}
              </span>
              <span className="font-display text-sm font-semibold leading-tight text-ink">
                {c.value}
              </span>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
