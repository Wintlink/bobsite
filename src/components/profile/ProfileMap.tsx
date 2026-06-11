"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import type { Profile } from "@/lib/profile-data";

const ease = [0.16, 1, 0.3, 1] as const;

export function ProfileMap({ profile }: { profile: Profile }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease }}
      className="relative h-56 overflow-hidden rounded-3xl shadow-card ring-1 ring-line sm:h-64"
    >
      {/* abstract map base */}
      <div className="absolute inset-0 bg-gradient-to-br from-azure-pale via-sand to-parchment" />

      {/* stylized streets / blocks */}
      <svg
        viewBox="0 0 1000 300"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden
      >
        <defs>
          <pattern id="grid" width="56" height="56" patternUnits="userSpaceOnUse">
            <path d="M56 0H0V56" fill="none" stroke="#5C8AA8" strokeOpacity="0.14" strokeWidth="1.5" />
          </pattern>
        </defs>
        <rect width="1000" height="300" fill="url(#grid)" />
        {/* river */}
        <path
          d="M-20 70 C 200 130, 360 30, 560 120 S 880 220, 1040 150"
          fill="none"
          stroke="#7FB0D6"
          strokeOpacity="0.55"
          strokeWidth="18"
          strokeLinecap="round"
        />
        {/* main avenues */}
        <line x1="0" y1="210" x2="1000" y2="190" stroke="#C98B6B" strokeOpacity="0.4" strokeWidth="8" />
        <line x1="640" y1="0" x2="700" y2="300" stroke="#C98B6B" strokeOpacity="0.35" strokeWidth="6" />
        {/* park */}
        <rect x="120" y="170" width="150" height="90" rx="18" fill="#5C8AA8" opacity="0.16" />
        <rect x="800" y="40" width="130" height="80" rx="16" fill="#5C8AA8" opacity="0.16" />
      </svg>

      {/* soft vignette */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/20 via-transparent to-transparent" />

      {/* the pin */}
      <div
        className="absolute -translate-x-1/2 -translate-y-full"
        style={{ left: `${profile.pin.x}%`, top: `${profile.pin.y}%` }}
      >
        {/* pulse */}
        <span className="absolute left-1/2 top-full h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-azure/40">
          <span className="absolute inset-0 animate-ping rounded-full bg-azure/40" />
        </span>
        <div className="animate-pin-drop drop-shadow-[0_10px_14px_rgba(33,48,62,0.45)]">
          <MapPin size={42} className="fill-azure text-white" strokeWidth={1.5} />
        </div>
      </div>

      {/* label */}
      <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-sm font-semibold text-navy shadow-soft backdrop-blur">
        <MapPin size={15} className="text-azure" />
        {profile.area}
      </div>
    </motion.div>
  );
}
