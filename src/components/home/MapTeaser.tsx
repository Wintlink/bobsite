"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { spaces as staticSpaces, type Space } from "@/lib/data";

const MapPreview = dynamic(() => import("@/components/search/LeafletMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-azure-pale/30">
      <span className="flex items-center gap-2 text-sm font-semibold text-steel">
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-steel/30 border-t-steel" />
        Chargement de la carte…
      </span>
    </div>
  ),
});

export function MapTeaser() {
  const [spaces, setSpaces] = useState<Space[]>(staticSpaces);

  // Live data from the back office (falls back to the seed list)
  useEffect(() => {
    fetch("/api/spaces")
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (json?.spaces?.length) setSpaces(json.spaces);
      })
      .catch(() => {});
  }, []);

  return (
    <section className="py-16 sm:py-20">
      <div className="container-px">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Carte interactive"
            lead="Explorez les espaces"
            accent="près de chez vous"
          />
          <Link href="/espaces" className="btn-primary hidden sm:inline-flex">
            <MapPin size={16} />
            Ouvrir la carte
          </Link>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative mt-10 h-[440px] overflow-hidden rounded-[2rem] ring-1 ring-line shadow-card sm:h-[500px]">
            <MapPreview interactive={false} spaces={spaces} />

            {/* bottom CTA overlay */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink/30 to-transparent" />
            <div className="pointer-events-auto absolute bottom-5 left-5 right-5 flex flex-col items-start justify-between gap-4 rounded-3xl bg-white/90 p-5 shadow-card backdrop-blur-xl sm:flex-row sm:items-center">
              <div>
                <div className="font-display text-xl font-bold text-ink">
                  {spaces.length} espaces disponibles à la réservation
                </div>
                <p className="mt-0.5 text-sm text-muted">
                  Filtrez par activité, budget, équipements et disponibilité.
                </p>
              </div>
              <Link href="/espaces" className="btn-accent group shrink-0">
                Explorer la carte
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
