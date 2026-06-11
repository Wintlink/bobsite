"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Expand, X, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  images: string[];
  alt: string;
  match: number;
  className?: string;
};

const ease = [0.16, 1, 0.3, 1] as const;

export function Gallery({ images, alt, match, className }: Props) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const hero = images[0];
  const rest = images.slice(1, 5);
  const single = images.length === 1;

  const show = (i: number) => {
    setIndex(i);
    setOpen(true);
  };
  const next = () => setIndex((i) => (i + 1) % images.length);
  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);

  return (
    <div className={className}>
      <div
        className={cn(
          "grid gap-3 sm:gap-4",
          single ? "grid-cols-1" : "lg:grid-cols-[1.55fr_1fr]"
        )}
      >
        {/* Hero photo */}
        <motion.button
          type="button"
          onClick={() => show(0)}
          initial={{ opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease }}
          className={cn(
            "group relative block overflow-hidden rounded-3xl ring-1 ring-ink/5 shadow-card",
            single ? "aspect-[16/10]" : "aspect-[4/3] lg:aspect-auto"
          )}
        >
          <Image
            src={hero}
            alt={alt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 760px"
            className="object-cover transition-transform duration-[1.1s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

          {/* match pill */}
          <span className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-navy shadow-soft">
            <span className="h-1.5 w-1.5 rounded-full bg-azure" />
            {match}% match
          </span>

          {/* expand hint */}
          <span className="absolute bottom-4 right-4 grid h-10 w-10 translate-y-2 place-items-center rounded-full bg-white/90 text-navy opacity-0 shadow-soft backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <Expand size={16} />
          </span>
        </motion.button>

        {/* 2x2 grid of remaining */}
        {!single && (
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {rest.map((src, i) => (
              <motion.button
                type="button"
                key={src + i}
                onClick={() => show(i + 1)}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease, delay: 0.08 + i * 0.07 }}
                className="group relative block aspect-square overflow-hidden rounded-2xl ring-1 ring-ink/5 sm:rounded-3xl"
              >
                <Image
                  src={src}
                  alt={`${alt} — vue ${i + 2}`}
                  fill
                  sizes="(max-width: 1024px) 50vw, 240px"
                  className="object-cover transition-transform duration-[1.1s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08]"
                />
                <div className="absolute inset-0 bg-ink/0 transition-colors duration-300 group-hover:bg-ink/10" />
                {i === rest.length - 1 && images.length > 5 && (
                  <span className="absolute inset-0 grid place-items-center bg-ink/45 text-sm font-bold text-white backdrop-blur-sm">
                    +{images.length - 5} photos
                  </span>
                )}
              </motion.button>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-md sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setOpen(false)}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition-colors hover:bg-white/20"
              aria-label="Fermer"
            >
              <X size={20} />
            </button>

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    prev();
                  }}
                  className="absolute left-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition-colors hover:bg-white/20 sm:left-8"
                  aria-label="Précédent"
                >
                  <ChevronLeft size={22} />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    next();
                  }}
                  className="absolute right-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition-colors hover:bg-white/20 sm:right-8"
                  aria-label="Suivant"
                >
                  <ChevronRight size={22} />
                </button>
              </>
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                className="relative h-[78vh] w-full max-w-5xl overflow-hidden rounded-3xl"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, ease }}
                onClick={(e) => e.stopPropagation()}
              >
                <Image
                  src={images[index]}
                  alt={`${alt} — vue ${index + 1}`}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </motion.div>
            </AnimatePresence>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur">
              {index + 1} / {images.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
