import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import TiltCard from "./TiltCard";
import { BRAND, CONTACT, SERVICES } from "../data/quantum";
import { cn } from "../lib/ui";

const reveal = {
  hidden: { opacity: 0, y: 12 },
  show: (d: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, delay: d, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function ServiceBento({ dept }: { dept: "web" | "build" }) {
  const list = SERVICES.filter((s) => s.dept === dept);

  return (
    <div className="grid gap-4 md:grid-cols-12">
      {list.map((s, i) => {
        const Icon = s.icon;
        const span = s.size === "lg" ? "md:col-span-6" : "md:col-span-4";

        return (
          <motion.div
            key={s.title}
            variants={reveal as any}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            custom={Math.min(i * 0.03, 0.18)}
            className={cn("group", span)}
          >
            <TiltCard className="h-full">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="relative grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/5">
                    <Icon className="h-5 w-5 text-white" />
                    <div
                      className={cn(
                        "pointer-events-none absolute -inset-2 rounded-3xl blur-xl opacity-0 transition-opacity duration-300 group-hover:opacity-60",
                        "bg-gradient-to-r",
                        BRAND.accent
                      )}
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-semibold text-white">{s.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-white/70">{s.desc}</p>
                  </div>
                </div>
                <span className="rounded-full border border-white/10 bg-black/40 px-2 py-1 text-[10px] text-white/65">
                  {dept === "web" ? "Quantum Web" : "Quantum Build"}
                </span>
              </div>

              <div className="mt-5 grid gap-2 text-sm text-white/75">
                {s.bullets.map((b) => (
                  <div key={b} className="flex items-start gap-2">
                    <span className={cn("mt-2 h-1.5 w-1.5 rounded-full bg-gradient-to-r", BRAND.accent)} />
                    <span>{b}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-between">
                <div className="text-xs text-white/55">Avg. delivery: depends on scope</div>
                <motion.a
                  whileHover={{ x: 3 }}
                  href={`mailto:${CONTACT.email}?subject=Quote%20request%20-%20${encodeURIComponent(s.title)}`}
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold text-white hover:bg-white/10"
                >
                  Quote
                  <ArrowRight className="h-4 w-4" />
                </motion.a>
              </div>
            </TiltCard>
          </motion.div>
        );
      })}
    </div>
  );
}