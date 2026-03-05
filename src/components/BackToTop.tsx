// src/components/BackToTop.tsx
import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { PREMIUM_CARD } from "../data/quantum";
import { cn } from "../lib/ui";

export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show ? (
        <motion.button
          key="btt"
          initial={{ opacity: 0, y: 8, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.98 }}
          transition={{ duration: 0.2 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className={cn(
            "fixed bottom-24 right-4 z-50 inline-flex items-center gap-2 rounded-2xl px-3 py-2 text-sm font-semibold text-white hover:border-amber-400/45 md:bottom-6 md:right-6",
            PREMIUM_CARD
          )}
          aria-label="Back to top"
          title="Back to top"
        >
          <ArrowUp className="h-4 w-4 text-amber-200/90" />
          Top
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}