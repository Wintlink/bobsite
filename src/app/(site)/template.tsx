"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { ScrollTop } from "@/components/ui/ScrollTop";

/**
 * Remounts on every route change (App Router template), giving each page
 * a subtle fade + rise entrance. No exit animation by design.
 */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
      <ScrollTop />
    </>
  );
}
