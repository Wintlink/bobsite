"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Counter } from "@/components/ui/Counter";
import { RatingStars } from "@/components/ui/RatingStars";
import { reviews as allReviews, type Review } from "@/lib/data";
import { profileGallery, type Profile } from "@/lib/profile-data";

const ease = [0.16, 1, 0.3, 1] as const;

/* extend the 4 base reviews to feel like a richer feed */
const reviewFeed: Review[] = [
  ...allReviews,
  {
    name: "Lucie V.",
    role: "Hôte Espace Bien-être",
    avatar: "https://i.pravatar.cc/100?img=47",
    date: "Mars 2026",
    rating: 3,
    text: "Profil sérieux et présentation soignée. Ses créneaux sont réguliers et son respect des règles irréprochable.",
  },
].slice(0, 4);

export function ProfileStatsBand({ profile }: { profile: Profile }) {
  return (
    <section className="relative overflow-hidden bg-navy-deep py-16 sm:py-20">
      {/* ambient */}
      <div className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-steel/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-azure/15 blur-3xl" />

      <div className="container-px relative">
        {/* ---- stat counters ---- */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
        >
          {profile.stats.map((s) => (
            <motion.div
              key={s.label}
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0, transition: { duration: 0.55, ease } },
              }}
              className="rounded-3xl border border-white/10 bg-white/[0.06] px-4 py-5 text-center backdrop-blur transition-colors duration-300 hover:bg-white/10"
            >
              <div className="font-display text-3xl font-semibold text-white sm:text-4xl">
                <Counter
                  value={s.value}
                  decimals={s.decimals ?? 0}
                  suffix={s.suffix ?? ""}
                />
              </div>
              <div className="mt-1 text-xs font-semibold uppercase tracking-wide text-white/60">
                {s.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* ---- gallery + reviews ---- */}
        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-14">
          {/* gallery */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
            className="grid grid-cols-3 gap-3"
          >
            {profileGallery.map((src, i) => (
              <motion.div
                key={src}
                variants={{
                  hidden: { opacity: 0, scale: 0.92 },
                  show: { opacity: 1, scale: 1, transition: { duration: 0.5, ease } },
                }}
                className={`group relative overflow-hidden rounded-2xl ring-1 ring-white/10 ${
                  i === 0 ? "col-span-2 row-span-2 aspect-square" : "aspect-square"
                }`}
              >
                <Image
                  src={src}
                  alt={`Photo ${i + 1} de ${profile.name}`}
                  fill
                  sizes="(max-width: 1024px) 33vw, 220px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </motion.div>
            ))}
          </motion.div>

          {/* reviews */}
          <div>
            <div className="mb-5 flex items-end justify-between gap-4">
              <div className="flex items-baseline gap-2">
                <span className="font-display text-4xl font-semibold text-white">
                  {profile.rating.toFixed(1)}
                </span>
                <span className="text-sm text-white/60">sur {profile.reviews} avis</span>
              </div>
              <RatingStars
                value={profile.rating}
                size={16}
                showValue={false}
                starClassName="text-star"
                className="text-white"
              />
            </div>

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-40px" }}
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
              className="space-y-3"
            >
              {reviewFeed.map((r) => (
                <motion.article
                  key={r.name}
                  variants={{
                    hidden: { opacity: 0, y: 16 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
                  }}
                  className="rounded-2xl border border-white/10 bg-white/[0.05] p-4 backdrop-blur transition-colors duration-300 hover:bg-white/[0.08]"
                >
                  <div className="flex items-start gap-3">
                    <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full ring-2 ring-white/15">
                      <Image src={r.avatar} alt={r.name} fill sizes="40px" className="object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <div className="text-sm font-semibold text-white">{r.name}</div>
                          <div className="text-[11px] text-white/55">
                            {r.role} · {r.date}
                          </div>
                        </div>
                        <RatingStars
                          value={r.rating}
                          size={13}
                          showValue={false}
                          starClassName="text-star"
                          className="text-white shrink-0"
                        />
                      </div>
                      <p className="mt-2 text-[13px] leading-relaxed text-white/75">{r.text}</p>
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>

            <button className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-azure-soft transition-colors hover:text-white">
              Voir tous les avis ({profile.reviews})
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
