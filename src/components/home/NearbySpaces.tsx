import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { spaces } from "@/lib/data";
import { SpaceCard } from "@/components/SpaceCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/Reveal";

export function NearbySpaces() {
  return (
    <section className="py-16 sm:py-20">
      <div className="container-px">
        <Reveal className="flex items-end justify-between gap-6">
          <SectionHeading
            eyebrow="À deux pas de chez vous"
            lead="Espaces disponibles"
            accent="près de vous"
          />
          <Link
            href="/espaces"
            className="group hidden shrink-0 items-center gap-2 text-sm font-semibold text-navy hover:text-azure sm:flex"
          >
            Voir tout
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <StaggerGroup className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {spaces.slice(0, 3).map((space, i) => (
            <StaggerItem key={space.slug}>
              <div className="card-hover rounded-3xl">
                <SpaceCard space={space} priority={i === 0} />
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
