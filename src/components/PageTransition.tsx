// src/components/PageTransition.tsx
import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import { usePrefersReducedMotion } from "../lib/ui";

/**
 * Smooth page transitions WITHOUT sluggish scrolling:
 * - very small opacity/translate (cheap)
 * - no blur filters
 * - scroll to top on route change
 */
export default function PageTransition({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const reduceMotion = usePrefersReducedMotion();

  useEffect(() => {
    // instant to keep it snappy (no smooth here)
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [location.pathname]);

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        exit={reduceMotion ? undefined : { opacity: 0, y: 8 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}