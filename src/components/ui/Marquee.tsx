"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  children: ReactNode;
  className?: string;
  /** Seconds for one full loop. */
  duration?: number;
};

/**
 * Infinite horizontal marquee. The content is duplicated for a seamless
 * loop (the duplicate is aria-hidden) and the animation pauses on hover.
 */
export function Marquee({ children, className, duration = 38 }: Props) {
  return (
    <div className={cn("marquee-paused relative overflow-hidden mask-fade-x", className)}>
      <div
        className="animate-marquee flex w-max"
        style={{ animationDuration: `${duration}s` }}
      >
        <div className="flex shrink-0 items-center gap-3 pr-3">{children}</div>
        <div className="flex shrink-0 items-center gap-3 pr-3" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
