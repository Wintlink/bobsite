"use client";

import { motion } from "framer-motion";
import { MapPin, Navigation } from "lucide-react";

type Props = {
  city: string;
  district: string;
};

export function MiniMap({ city, district }: Props) {
  return (
    <div className="relative overflow-hidden rounded-3xl ring-1 ring-line/70 shadow-soft">
      {/* Stylized map base */}
      <div className="relative h-[320px] w-full bg-[#E9EEF1] sm:h-[380px]">
        {/* parks / water blocks */}
        <div className="absolute left-[8%] top-[14%] h-24 w-40 rounded-2xl bg-[#D6E7CF]" />
        <div className="absolute right-[10%] top-[10%] h-28 w-36 rounded-2xl bg-[#D6E7CF]" />
        <div className="absolute bottom-[8%] left-[18%] h-20 w-56 rounded-2xl bg-[#CFE0EC]" />
        <div className="absolute bottom-[14%] right-[8%] h-24 w-28 rounded-2xl bg-[#D6E7CF]" />

        {/* roads */}
        <svg
          viewBox="0 0 400 380"
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio="none"
          aria-hidden
        >
          <g stroke="#FFFFFF" fill="none" strokeLinecap="round">
            <path d="M-10 120 L 410 90" strokeWidth="10" />
            <path d="M-10 250 L 410 285" strokeWidth="8" />
            <path d="M 120 -10 L 90 390" strokeWidth="9" />
            <path d="M 280 -10 L 320 390" strokeWidth="7" />
            <path d="M 40 40 L 360 340" strokeWidth="5" opacity="0.8" />
          </g>
          <g stroke="#DCE3E7" fill="none" strokeLinecap="round" strokeWidth="3">
            <path d="M-10 180 L 410 175" />
            <path d="M 200 -10 L 210 390" />
          </g>
        </svg>

        {/* soft azure overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-azure/5 via-transparent to-navy/5" />

        {/* radius ring */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="h-40 w-40 rounded-full border-2 border-azure/40 bg-azure/10"
          />
        </div>

        {/* Pin */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full">
          <motion.div
            initial={{ y: -28, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="relative flex flex-col items-center"
          >
            <div className="grid h-11 w-11 place-items-center rounded-full rounded-bl-none rotate-45 bg-[#D8513E] shadow-card ring-2 ring-white">
              <MapPin size={18} className="-rotate-45 text-white" fill="currentColor" strokeWidth={0} />
            </div>
            <span className="mt-2 -translate-y-1 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-navy shadow-soft">
              {district}
            </span>
          </motion.div>
        </div>

        {/* Label card */}
        <div className="absolute left-4 top-4 flex items-center gap-2 rounded-2xl bg-white/90 px-3.5 py-2 shadow-soft backdrop-blur">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-azure/12 text-azure">
            <Navigation size={13} />
          </span>
          <div className="leading-tight">
            <div className="text-[13px] font-bold text-ink">{district}</div>
            <div className="text-[11px] text-muted">{city}</div>
          </div>
        </div>

        {/* attribution-ish chip */}
        <div className="absolute bottom-3 right-3 rounded-full bg-white/85 px-2.5 py-1 text-[10px] font-medium text-muted backdrop-blur">
          Quartier approximatif · adresse exacte après réservation
        </div>
      </div>
    </div>
  );
}
