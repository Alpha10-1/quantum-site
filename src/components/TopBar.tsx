
import { Cpu, Mail } from "lucide-react";
import { ASSETS, BRAND, CONTACT } from "../data/quantum";
import { cn } from "../lib/ui";
import { trackEvent } from "../lib/analytics";

export default function TopBar({ onNav }: { onNav: (id: string) => void }) {
  return (
    <div className="sticky top-0 z-40 border-b border-white/10 bg-black/55 backdrop-blur">
      <div className="flex w-full items-center justify-between gap-3 px-4 py-3 md:px-8">
        <button onClick={() => onNav("home")} className="flex items-center gap-3">
          <div className="relative grid h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-white/5">
            <Cpu className="h-5 w-5 text-white" />
            <div className={cn("absolute -inset-2 rounded-3xl blur-xl opacity-50 bg-gradient-to-r", BRAND.accent)} />
          </div>
          <div className="leading-tight text-left">
            <div className="text-sm font-semibold text-white">{BRAND.name}</div>
            <div className="text-xs text-white/60">Tech services • South Africa</div>
          </div>
        </button>

        <div className="flex items-center gap-2">
          <nav className="hidden items-center gap-1 md:flex">
            {[
              ["Home", "home"],
              ["Departments", "departments"],
              ["Services", "services"],
              ["Work", "work"],
              ["Contact", "contact"],
            ].map(([label, id]) => (
              <button
                key={id}
                onClick={() => onNav(id)}
                className="rounded-2xl px-3 py-2 text-sm text-white/80 hover:bg-white/5 hover:text-white"
              >
                {label}
              </button>
            ))}
            <a
              href={`mailto:${CONTACT.email}`}
              className="ml-2 inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold text-white hover:bg-white/10"
              onClick={() => trackEvent("Quote Click", { where: "TopBar" })}
            >
              <Mail className="h-4 w-4" />
              Get a quote
            </a>
          </nav>

          {/* Top-right logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onNav("home");
            }}
            className="group relative grid h-11 w-11 place-items-center overflow-hidden rounded-2xl border border-amber-400/30 bg-black/60 shadow-[0_0_20px_rgba(251,191,36,0.10)] md:h-12 md:w-12"
            aria-label="Quantum"
            title="Quantum"
          >
            <img src={ASSETS.logo} alt="Quantum logo" className="h-full w-full object-contain p-1 scale-[1.18]" />
            <span
              className={cn(
                "pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-20 bg-gradient-to-br",
                BRAND.gold
              )}
            />
          </a>

          <a
            href={`mailto:${CONTACT.email}`}
            className="md:hidden inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold text-white hover:bg-white/10"
            onClick={() => trackEvent("Quote Click", { where: "TopBar" })}
          >
            <Mail className="h-4 w-4" />
            Quote
          </a>
        </div>
      </div>
    </div>
  );
}