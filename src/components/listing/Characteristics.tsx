import {
  Ruler,
  Users,
  Wind,
  Scan,
  Volume2,
  Car,
  Lightbulb,
  DoorOpen,
  type LucideIcon,
} from "lucide-react";
import { detailCharacteristics } from "@/lib/data";
import { StaggerGroup, StaggerItem } from "@/components/ui/Reveal";

const ICONS: Record<string, LucideIcon> = {
  ruler: Ruler,
  users: Users,
  wind: Wind,
  scan: Scan,
  volume: Volume2,
  car: Car,
  lightbulb: Lightbulb,
  door: DoorOpen,
};

export function Characteristics() {
  return (
    <StaggerGroup className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {detailCharacteristics.map((c) => {
        const Icon = ICONS[c.icon] ?? Scan;
        return (
          <StaggerItem
            key={c.label}
            className="group flex flex-col items-center gap-2.5 rounded-2xl border border-line bg-white px-3 py-5 text-center shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-azure/40 hover:shadow-card"
          >
            <span className="grid h-12 w-12 place-items-center rounded-full bg-azure/10 text-azure transition-colors duration-300 group-hover:bg-azure group-hover:text-white">
              <Icon size={20} />
            </span>
            <span className="text-[13px] font-semibold text-ink">{c.label}</span>
          </StaggerItem>
        );
      })}
    </StaggerGroup>
  );
}
