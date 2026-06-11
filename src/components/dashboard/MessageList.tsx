"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { DashboardMessage } from "@/lib/dashboard-data";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

export function MessageList({ messages }: { messages: DashboardMessage[] }) {
  return (
    <ul className="space-y-1">
      {messages.map((m, i) => (
        <motion.li
          key={m.id}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{ duration: 0.5, ease, delay: i * 0.07 }}
        >
          <button
            type="button"
            className="flex w-full items-center gap-3 rounded-2xl p-2.5 text-left transition-colors hover:bg-cream/70"
          >
            <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full ring-2 ring-white">
              <Image src={m.avatar} alt={m.name} fill sizes="44px" className="object-cover" />
              {m.unread && (
                <span className="absolute right-0 top-0 h-3 w-3 rounded-full bg-azure ring-2 ring-white" />
              )}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p
                  className={cn(
                    "truncate text-sm",
                    m.unread ? "font-bold text-ink" : "font-semibold text-ink/90"
                  )}
                >
                  {m.name}
                  <span className="ml-1.5 text-[11px] font-medium text-muted">
                    {m.role}
                  </span>
                </p>
                <span className="shrink-0 text-[11px] font-medium text-muted">
                  {m.time}
                </span>
              </div>
              <p
                className={cn(
                  "mt-0.5 truncate text-xs",
                  m.unread ? "text-ink/70" : "text-muted"
                )}
              >
                {m.preview}
              </p>
            </div>
          </button>
        </motion.li>
      ))}
    </ul>
  );
}
