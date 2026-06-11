import Image from "next/image";
import { Quote, Star } from "lucide-react";
import { testimonials } from "@/lib/data";
import { Counter } from "@/components/ui/Counter";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/Reveal";

const stats = [
  { value: 1200, label: "espaces disponibles" },
  { value: 8400, label: "réservations réalisées" },
  { value: 2300, label: "professionnels actifs" },
];

export function Testimonials() {
  return (
    <section className="bg-cream py-6">
      <div className="container-px">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-navy px-6 py-14 text-cream sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-azure/20 blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-steel/20 blur-3xl" />

          <div className="relative grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            {/* image */}
            <Reveal>
              <div className="relative h-[360px] overflow-hidden rounded-[2rem] ring-1 ring-white/10 sm:h-[420px]">
                <Image
                  src="/images/spaces/testimonial.jpg"
                  alt="Professionnelle satisfaite"
                  fill
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/70 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3 rounded-2xl bg-white/95 p-4 text-ink shadow-card backdrop-blur">
                  <Quote size={26} className="shrink-0 text-azure" />
                  <p className="text-sm font-medium leading-snug">
                    « En 2 minutes, j&apos;avais réservé ma salle pour toute la
                    semaine. »
                  </p>
                </div>
              </div>
            </Reveal>

            {/* content */}
            <div>
              <Reveal>
                <span className="eyebrow text-azure-soft">Ils nous font confiance</span>
                <h2 className="mt-3 font-display text-4xl font-semibold text-cream sm:text-[2.75rem]">
                  Des milliers de pros nous font confiance
                </h2>
              </Reveal>

              <div className="mt-9 grid grid-cols-3 gap-4">
                {stats.map((s, i) => (
                  <Reveal key={s.label} delay={i * 0.1}>
                    <div className="rounded-2xl bg-gradient-to-b from-white/10 via-white/5 to-white/[0.02] p-4 ring-1 ring-white/10 transition-all duration-500 hover:-translate-y-1 hover:ring-azure-soft/40">
                      <div className="font-display text-3xl font-semibold text-cream sm:text-4xl">
                        <Counter value={s.value} />
                      </div>
                      <div className="mt-1 text-[11px] uppercase tracking-wide text-cream/55">
                        {s.label}
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>

              <StaggerGroup className="mt-8 space-y-4">
                {testimonials.slice(0, 2).map((t) => (
                  <StaggerItem key={t.name}>
                    <div className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
                      <div className="flex gap-0.5 text-star">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
                        ))}
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-cream/85">
                        « {t.text} »
                      </p>
                      <p className="mt-3 text-xs font-semibold text-cream/60">
                        {t.name} · {t.role}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
