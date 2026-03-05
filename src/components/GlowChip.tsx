// src/components/GlowChip.tsx
import React from "react";
import { motion } from "framer-motion";
import { PREMIUM_CARD } from "../data/quantum";
import { cn } from "../lib/ui";

export default function GlowChip({ icon: Icon, text }: { icon: React.ComponentType<any>; text: string }) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      className={cn(
        "group inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs text-white/85 transition",
        PREMIUM_CARD,
        "hover:border-amber-400/45"
      )}
    >
      <Icon className="h-4 w-4 text-amber-200/90 transition group-hover:text-amber-200" />
      <span className="transition group-hover:text-white">{text}</span>
      <span className="ml-1 h-2 w-2 rounded-full bg-amber-300 opacity-70 group-hover:opacity-100" />
    </motion.div>
  );
}