// src/components/TiltCard.tsx
import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useMedia, usePrefersReducedMotion, cn } from "../lib/ui";
import { BRAND } from "../data/quantum";

export default function TiltCard({ className, children }: { className?: string; children: React.ReactNode }) {
  const isFinePointer = useMedia("(hover:hover) and (pointer:fine)");
  const reduceMotion = usePrefersReducedMotion();
  const enableTilt = isFinePointer && !reduceMotion;

  const ref = useRef<HTMLDivElement | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const [hovered, setHovered] = useState(false);

  const rx = useTransform(my, [-0.5, 0.5], [10, -10]);
  const ry = useTransform(mx, [-0.5, 0.5], [-12, 12]);
  const srx = useSpring(rx, { stiffness: 220, damping: 22 });
  const sry = useSpring(ry, { stiffness: 220, damping: 22 });

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    mx.set(px - 0.5);
    my.set(py - 0.5);
  };

  const onLeave = () => {
    mx.set(0);
    my.set(0);
    setHovered(false);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={enableTilt ? onMove : undefined}
      onMouseEnter={enableTilt ? () => setHovered(true) : undefined}
      onMouseLeave={enableTilt ? onLeave : undefined}
      style={enableTilt ? { rotateX: srx, rotateY: sry, transformStyle: "preserve-3d" } : undefined}
      animate={
        enableTilt
          ? { scale: hovered ? 1.02 : 1, boxShadow: hovered ? "0 15px 40px -15px rgba(251,191,36,0.22)" : "0 0 0 rgba(0,0,0,0)" }
          : { scale: 1 }
      }
      transition={{ type: "spring", stiffness: 180, damping: 20 }}
      className={cn(
        "relative rounded-3xl border p-6",
        hovered ? "border-amber-400/55" : "border-amber-400/25",
        "bg-black/70 shadow-[0_0_0_1px_rgba(255,255,255,0.02),0_20px_60px_rgba(0,0,0,0.55)]",
        enableTilt ? "will-change-transform" : "",
        className
      )}
    >
      <motion.div
        initial={{ opacity: 0.08 }}
        animate={{ opacity: hovered ? 0.22 : 0.08 }}
        transition={{ duration: 0.25 }}
        className={cn("pointer-events-none absolute -inset-1 rounded-3xl blur-2xl", "bg-gradient-to-br", BRAND.gold)}
      />

      <div
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-[0.20]"
        style={{
          background:
            "radial-gradient(700px circle at 30% 20%, rgba(255,255,255,0.10), rgba(0,0,0,0) 55%), radial-gradient(650px circle at 80% 70%, rgba(251,191,36,0.18), rgba(0,0,0,0) 60%)",
        }}
      />

      <div
        className="pointer-events-none absolute inset-0 rounded-3xl"
        style={{
          boxShadow: hovered ? "inset 0 0 0 1px rgba(251,191,36,0.7)" : "inset 0 0 0 1px rgba(255,255,255,0.05)",
        }}
      />

      <div style={enableTilt ? { transform: "translateZ(18px)" } : undefined} className="relative">
        {children}
      </div>
    </motion.div>
  );
}