"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect } from "react";
import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  /** width in px of the pin */
  size?: number;
  track?: boolean;
};

export function Mascot({ className, size = 300, track = true }: Props) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 110, damping: 16 });
  const sy = useSpring(my, { stiffness: 110, damping: 16 });

  const rotate = useTransform(sx, [-1, 1], [-9, 9]);
  const pupilX = useTransform(sx, [-1, 1], [-7, 7]);
  const pupilY = useTransform(sy, [-1, 1], [-6, 8]);

  useEffect(() => {
    if (!track) return;
    const onMove = (e: PointerEvent) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1);
      my.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [mx, my, track]);

  return (
    <div className={cn("relative inline-block", className)} style={{ width: size }}>
      {/* ground shadow */}
      <div
        className="absolute left-1/2 bottom-1 h-6 w-2/3 -translate-x-1/2 rounded-[50%] bg-ink/25 blur-xl animate-floaty"
        style={{ animationDelay: "-0.4s" }}
        aria-hidden
      />

      <motion.div style={{ rotate }} className="relative">
        <div className="animate-floaty">
          <svg
            viewBox="0 0 220 286"
            width={size}
            height={size * (286 / 220)}
            fill="none"
            className="drop-shadow-[0_30px_45px_rgba(33,48,62,0.45)]"
            role="img"
            aria-label="Mascotte ProLodges"
          >
            <defs>
              <linearGradient id="pinGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#33485C" />
                <stop offset="1" stopColor="#233240" />
              </linearGradient>
            </defs>

            {/* teardrop body */}
            <path
              d="M110 278 C 58 206, 16 156, 16 102 a 94 94 0 1 1 188 0 C 204 156, 162 206, 110 278 Z"
              fill="url(#pinGrad)"
            />
            {/* soft top highlight */}
            <ellipse cx="80" cy="64" rx="40" ry="26" fill="#FFFFFF" opacity="0.06" />

            {/* eyes (blink together) */}
            <g
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
              className="animate-blink"
            >
              <rect x="62" y="74" width="28" height="54" rx="14" fill="#FBF7EF" transform="rotate(-8 76 101)" />
              <rect x="128" y="74" width="28" height="54" rx="14" fill="#FBF7EF" transform="rotate(8 142 101)" />
              <motion.g style={{ x: pupilX, y: pupilY }}>
                <circle cx="78" cy="108" r="8" fill="#21303E" />
                <circle cx="140" cy="108" r="8" fill="#21303E" />
              </motion.g>
            </g>
          </svg>
        </div>
      </motion.div>
    </div>
  );
}
