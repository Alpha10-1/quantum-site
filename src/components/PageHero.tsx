// src/components/PageHero.tsx
import React from "react";
import { motion } from "framer-motion";
import { BRAND, PREMIUM_CARD, ASSETS } from "../data/quantum";
import { cn, usePrefersReducedMotion } from "../lib/ui";

export default function PageHero({
  kicker,
  title,
  desc,
  right,
}: {
  kicker?: string;
  title: string;
  desc?: string;
  right?: React.ReactNode;
}) {
  const reduceMotion = usePrefersReducedMotion();

  return (
    <section className="relative isolate overflow-hidden">
      {/* background */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url("${ASSETS.hero}")`,
            filter: "contrast(1.06) saturate(1.05) brightness(0.55)",
            transform: "scale(1.02)",
          }}
        />
        <div className="absolute inset-0 bg-black/75" />
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            background:
              "radial-gradient(900px circle at 30% 15%, rgba(255,255,255,0.08), rgba(0,0,0,0) 55%), radial-gradient(700px circle at 70% 70%, rgba(251,191,36,0.14), rgba(0,0,0,0) 60%)",
          }}
        />
        <div className="absolute inset-0 opacity-[0.10] bg-gradient-to-br from-amber-300 via-yellow-400 to-amber-500" />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: "linear-gradient(to bottom, rgba(255,255,255,0.10) 1px, transparent 1px)",
            backgroundSize: "100% 14px",
          }}
        />
      </div>

      <div className="relative z-10 w-full px-4 py-10 md:px-8 md:py-12">
        <div className="mx-auto w-full max-w-[1400px]">
          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              {kicker ? (
                <div className={cn("inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs text-white/80", PREMIUM_CARD)}>
                  <span className={cn("h-2 w-2 rounded-full bg-gradient-to-r", BRAND.accent)} />
                  <span>{kicker}</span>
                </div>
              ) : null}

              <motion.h1
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="mt-4 text-3xl font-extrabold tracking-tight text-white md:text-4xl"
              >
                {title}
              </motion.h1>

              {desc ? <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/70 md:text-base">{desc}</p> : null}
            </div>

            <div className="md:col-span-4">{right}</div>
          </div>
        </div>
      </div>
    </section>
  );
}