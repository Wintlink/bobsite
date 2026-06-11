"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, MessageCircle, Clock, BadgeCheck, CalendarCheck } from "lucide-react";
import { RatingStars } from "@/components/ui/RatingStars";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Counter } from "@/components/ui/Counter";
import type { Profile } from "@/lib/profile-data";

const ease = [0.16, 1, 0.3, 1] as const;

export function ProfileHeaderCard({ profile, avatar }: { profile: Profile; avatar: string }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease }}
      className="relative overflow-hidden rounded-4xl bg-gradient-to-br from-steel-light via-steel to-steel-dark p-1.5 shadow-card ring-1 ring-white/10"
    >
      {/* ambient glow */}
      <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-white/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-navy/20 blur-3xl" />

      <div className="relative grid gap-6 rounded-[1.9rem] p-6 sm:p-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        {/* ---- left: identity ---- */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease, delay: 0.1 }}
            className="relative shrink-0"
          >
            <div className="relative h-24 w-24 overflow-hidden rounded-3xl ring-4 ring-white/40 shadow-float sm:h-28 sm:w-28">
              <Image
                src={avatar}
                alt={profile.name}
                fill
                sizes="112px"
                className="object-cover"
                priority
              />
            </div>
            <span className="absolute -bottom-2 -right-2 grid h-9 w-9 place-items-center rounded-full bg-azure text-white shadow-soft ring-4 ring-steel">
              <BadgeCheck size={17} />
            </span>
          </motion.div>

          <div className="min-w-0">
            <h1 className="font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">
              {profile.name}
            </h1>
            <p className="mt-1.5 text-sm font-medium text-white/90">{profile.role}</p>

            <div className="mt-3 flex items-center gap-1.5 text-sm text-white/80">
              <MapPin size={14} className="text-white" />
              {profile.location}
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-white/85">
              <span className="inline-flex items-center gap-1.5">
                <CalendarCheck size={14} className="text-white/70" />
                {profile.memberSince}
              </span>
              <span className="h-1 w-1 rounded-full bg-white/40" />
              <span className="inline-flex items-center gap-1.5">
                <span className="font-bold text-white">{profile.bookings}</span> réservations
              </span>
            </div>

            <div className="mt-3">
              <RatingStars
                value={profile.rating}
                reviews={profile.reviews}
                starClassName="text-star"
                className="text-white"
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button className="btn bg-navy text-cream px-6 py-3 shadow-soft transition-all duration-300 hover:bg-ink hover:-translate-y-0.5 hover:shadow-card">
                <MessageCircle size={16} />
                Contacter l'hôte
              </button>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur">
                <Clock size={13} />
                Répond en {profile.responseTime}
              </span>
            </div>
          </div>
        </div>

        {/* ---- right: compatibility score ---- */}
        <div className="rounded-3xl bg-white/95 p-5 shadow-float ring-1 ring-white/40 backdrop-blur sm:p-6">
          <div className="mb-4 flex items-start justify-between">
            <div>
              <div className="font-display text-4xl font-semibold leading-none text-ink sm:text-5xl">
                <Counter value={profile.compatibility} suffix="%" />
              </div>
              <div className="mt-1.5 text-xs font-semibold uppercase tracking-wide text-muted">
                Score de compatibilité
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-azure/12 px-3 py-1.5 text-[11px] font-bold text-azure">
              <span className="h-1.5 w-1.5 rounded-full bg-azure" />
              Excellent
            </span>
          </div>

          <div className="space-y-3">
            {profile.compatibilityRows.map((c, i) => (
              <ProgressBar key={c.label} label={c.label} value={c.value} delay={0.15 + i * 0.1} />
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
