
import { useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useMedia, usePrefersReducedMotion } from "../lib/ui";

function useMouseSpotlight(enabled: boolean) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 160, damping: 22 });
  const sy = useSpring(y, { stiffness: 160, damping: 22 });

  useEffect(() => {
    if (!enabled) return;
    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [enabled, x, y]);

  return { sx, sy };
}

export default function AmbientTechBG() {
  const isFinePointer = useMedia("(hover:hover) and (pointer:fine)");
  const reduceMotion = usePrefersReducedMotion();
  const enable = isFinePointer && !reduceMotion;

  const { sx, sy } = useMouseSpotlight(enable);
  const gx = useTransform(sx, (v) => `${v}px`);
  const gy = useTransform(sy, (v) => `${v}px`);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {enable ? (
        <motion.div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(750px circle at var(--mx) var(--my), rgba(251,191,36,0.06), rgba(0,0,0,0) 60%)",
            // @ts-ignore
            "--mx": gx,
            // @ts-ignore
            "--my": gy,
          }}
        />
      ) : null}

      <div className="absolute -top-24 left-1/2 h-80 w-[54rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-amber-300/10 via-yellow-400/5 to-transparent blur-3xl" />
      <div className="absolute top-[38rem] left-[-8rem] h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="absolute bottom-[-10rem] right-[-10rem] h-[30rem] w-[30rem] rounded-full bg-violet-400/10 blur-3xl" />

      <div
        className="absolute inset-0 opacity-[0.25]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          backgroundPosition: "-12px -12px",
          maskImage: "radial-gradient(closest-side at 50% 35%, black 0%, rgba(0,0,0,0) 72%)",
          WebkitMaskImage: "radial-gradient(closest-side at 50% 35%, black 0%, rgba(0,0,0,0) 72%)",
        }}
      />

      {/* keep static (cheap) */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: "linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "100% 12px",
        }}
      />

      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "url(data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.7' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)' opacity='.45'/%3E%3C/svg%3E)",
        }}
      />
    </div>
  );
}