"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Mascot } from "@/components/Mascot";
import { SearchBar } from "@/components/SearchBar";
import { Typewriter } from "@/components/ui/Typewriter";
import { Marquee } from "@/components/ui/Marquee";
import { activityTypes } from "@/lib/data";

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  // Soft parallax on the decorative blobs as the page scrolls
  const { scrollY } = useScroll();
  const blobLeftY = useTransform(scrollY, [0, 700], [0, 120]);
  const blobRightY = useTransform(scrollY, [0, 700], [0, -90]);

  return (
    <section className="relative overflow-hidden pt-32 sm:pt-36">
      {/* decorative background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          style={{ y: blobLeftY }}
          className="absolute -left-32 top-10 h-[420px] w-[420px] rounded-full bg-azure/10 blur-3xl"
        />
        <motion.div
          style={{ y: blobRightY }}
          className="absolute right-0 top-40 h-[360px] w-[360px] rounded-full bg-steel/10 blur-3xl"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_0%,rgba(61,132,186,0.06),transparent_55%)]" />
      </div>

      <div className="container-px grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Left */}
        <div>
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-4 py-1.5 text-xs font-semibold text-navy shadow-soft backdrop-blur"
          >
            <Sparkles size={14} className="text-azure" />
            Matching IA · 1200 espaces vérifiés
          </motion.span>

          <h1 className="mt-6 font-display text-[clamp(2.8rem,7vw,5.2rem)] font-semibold leading-[0.98] text-ink">
            <motion.span
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease, delay: 0.05 }}
              className="block"
            >
              L&apos;espace pro qui
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease, delay: 0.15 }}
              className="block text-azure"
            >
              <Typewriter words={["vous ressemble", "vous inspire", "vous fait vibrer", "vous booste"]} />
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.25 }}
            className="mt-6 max-w-md font-serif text-[17px] leading-relaxed text-muted"
          >
            Trouvez et réservez un espace professionnel adapté à votre activité.
            À l&apos;heure, à la journée, au mois. Sans engagement, sans bail.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.35 }}
            className="mt-8"
          >
            <SearchBar />
          </motion.div>

          {/* Mascot — mobile only, under the text */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease, delay: 0.45 }}
            className="mt-10 flex justify-center sm:hidden"
          >
            <Mascot size={150} />
          </motion.div>
        </div>

        {/* Right — mascot */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease, delay: 0.2 }}
          className="relative mx-auto hidden h-[460px] w-full max-w-md items-center justify-center sm:flex"
        >
          <Mascot size={300} />

          {/* floating chips */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6, ease }}
            className="absolute right-2 top-10 flex items-center gap-2 rounded-2xl bg-white px-4 py-3 shadow-card"
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-azure/15 text-azure">
              <Sparkles size={16} />
            </span>
            <div className="leading-tight">
              <div className="text-sm font-bold text-ink">95% match</div>
              <div className="text-[11px] text-muted">Studio Yoga</div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Category marquee strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, ease, delay: 0.55 }}
        className="mt-12 border-y border-line/80 bg-white/50 py-3.5 backdrop-blur-sm sm:mt-16 lg:mt-12"
      >
        <Marquee duration={42}>
          {activityTypes.map((activity) => (
            <span
              key={activity}
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-line bg-white px-4 py-1.5 text-xs font-semibold text-navy shadow-soft"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-azure/70" aria-hidden />
              {activity}
            </span>
          ))}
        </Marquee>
      </motion.div>
    </section>
  );
}
