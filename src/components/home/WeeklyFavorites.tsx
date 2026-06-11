import { Heart } from "lucide-react";
import { spaces } from "@/lib/data";
import { SpaceCard } from "@/components/SpaceCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/Reveal";

export function WeeklyFavorites() {
  return (
    <section className="bg-sand/60 py-16 sm:py-20">
      <div className="container-px">
        <Reveal>
          <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-clay/15 px-3 py-1 text-xs font-bold uppercase tracking-wide text-clay">
            <Heart size={13} fill="currentColor" /> Sélection
          </span>
          <SectionHeading lead="Coups de cœur" accent="de la semaine" />
        </Reveal>

        <StaggerGroup className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {spaces.slice(3, 6).map((space) => (
            <StaggerItem key={space.slug}>
              <div className="card-hover rounded-3xl">
                <SpaceCard space={space} showMatch />
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
