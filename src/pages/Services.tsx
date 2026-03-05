// src/pages/Services.tsx
import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { motion, type Variants } from "framer-motion";
import { ArrowRight, Search, SlidersHorizontal, X } from "lucide-react";

import PageHero from "../components/PageHero";
import Section from "../components/Section";
import TiltCard from "../components/TiltCard";
import { BRAND, CONTACT, PREMIUM_CARD, SERVICES } from "../data/quantum";
import { cn } from "../lib/ui";
import Seo from "../components/Seo";
import { SITE } from "../data/site";
import { Helmet } from "react-helmet-async";
import { trackEvent } from "../lib/analytics";

type DeptKey = "web" | "build";

function useQuery() {
  const { search } = useLocation();
  return useMemo(() => new URLSearchParams(search), [search]);
}

/* ===========================
   Animations
=========================== */

const gridWrap: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: "easeOut",
      staggerChildren: 0.04,
    },
  },
};

const gridItem: Variants = {
  hidden: { opacity: 0, y: 10, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.35, ease: "easeOut" },
  },
};

const bundleReveal: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

/* ===========================
   Pricing helpers
=========================== */

const SERVICE_STARTING_FROM: Record<string, number> = {
  // Web
  "Business Websites": 1500,
  "Web Apps & Dashboards": 4500,
  "Hosting, Domains & Email": 500,
  "Maintenance & Support": 400,
  "Security & Privacy Setup": 600,

  // Build
  "PC & Laptop Setup": 600,
  "Networking & Wi-Fi": 650,
  "Servers, NAS & File Sharing": 2500,
  "Device Security Hardening": 450,
  "Office Tech Support": 350,
};

function formatZAR(n: number) {
  const s = Math.round(n).toString();
  return `R${s.replace(/\B(?=(\d{3})+(?!\d))/g, " ")}`;
}

function PricePill({ from }: { from: number }) {
  return (
    <span className="inline-flex items-center rounded-full border border-amber-400/30 bg-white/5 px-2.5 py-1 text-[10px] font-semibold text-amber-200/90">
      From {formatZAR(from)}
    </span>
  );
}

/* ===========================
   Small Components
=========================== */

function DeptSwitch({
  value,
  onChange,
}: {
  value: DeptKey;
  onChange: (v: DeptKey) => void;
}) {
  const tabs: { k: DeptKey; label: string }[] = [
    { k: "web", label: "Quantum Web" },
    { k: "build", label: "Quantum Build" },
  ];

  return (
    <div className={cn("flex flex-wrap gap-2 p-2", PREMIUM_CARD)}>
      {tabs.map((t) => {
        const active = value === t.k;
        return (
          <button
            key={t.k}
            onClick={() => onChange(t.k)}
            className={cn(
              "rounded-2xl px-3 py-2 text-sm border transition",
              active
                ? "border-amber-400/40 bg-white/10 text-white"
                : "border-white/10 bg-black/40 text-white/70 hover:text-white hover:bg-white/5 hover:border-amber-400/30"
            )}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}

function Chips({
  options,
  value,
  onToggle,
  onClear,
}: {
  options: string[];
  value: string[];
  onToggle: (tag: string) => void;
  onClear: () => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((tag) => {
        const active = value.includes(tag);
        return (
          <button
            key={tag}
            onClick={() => onToggle(tag)}
            className={cn(
              "rounded-full border px-3 py-1.5 text-xs transition",
              active
                ? "border-amber-400/40 bg-white/10 text-white"
                : "border-white/10 bg-black/40 text-white/65 hover:text-white hover:bg-white/5 hover:border-amber-400/25"
            )}
          >
            {tag}
          </button>
        );
      })}

      {value.length > 0 && (
        <button
          onClick={onClear}
          className="rounded-full border border-white/10 bg-black/40 px-3 py-1.5 text-xs text-white/65 hover:text-white hover:bg-white/5"
        >
          <X className="h-3 w-3 inline mr-1" />
          Clear
        </button>
      )}
    </div>
  );
}

function ServiceCard({
  dept,
  title,
  desc,
  bullets,
  icon: Icon,
}: {
  dept: DeptKey;
  title: string;
  desc: string;
  bullets: string[];
  icon: any;
}) {
  const from = SERVICE_STARTING_FROM[title];

  return (
    <motion.div variants={gridItem} className="h-full">
      <TiltCard className="h-full">
        <div className="flex justify-between gap-4">
          <div className="flex gap-3">
            <div className="relative grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/5">
              <Icon className="h-5 w-5 text-white" />
              <div
                className={cn(
                  "absolute -inset-2 rounded-3xl blur-xl opacity-0 transition group-hover:opacity-60 bg-gradient-to-r",
                  BRAND.accent
                )}
              />
            </div>

            <div>
              <h3 className="text-base font-semibold text-white">{title}</h3>
              <p className="mt-1 text-sm text-white/70">{desc}</p>
            </div>
          </div>

          <div className="flex flex-col items-end gap-2 shrink-0">
            <span className="text-[10px] px-2 py-1 rounded-full border border-white/10 bg-black/40 text-white/60">
              {dept === "web" ? "Quantum Web" : "Quantum Build"}
            </span>
            {typeof from === "number" ? <PricePill from={from} /> : null}
          </div>
        </div>

        <div className="mt-5 grid gap-2 text-sm text-white/75">
          {bullets.map((b) => (
            <div key={b} className="flex gap-2">
              <span className={cn("mt-2 h-1.5 w-1.5 rounded-full bg-gradient-to-r", BRAND.accent)} />
              <span>{b}</span>
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-between items-center gap-3">
          <span className="text-xs text-white/50">
            Pricing varies by scope • {typeof from === "number" ? `Starts at ${formatZAR(from)}` : "Request a quote"}
          </span>

          <a
            href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(`Quote request - ${title}`)}`}
            className="rounded-2xl bg-white px-4 py-2 text-sm font-bold text-black hover:bg-white/90 flex items-center gap-2"
          >
            Quote
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </TiltCard>
    </motion.div>
  );
}

/* ===========================
   Recommended Bundles
=========================== */

function RecommendedBundles() {
  const bundles = [
    {
      title: "Website + Secure File System",
      desc: "Professional website with self-hosted Nextcloud and secure access control.",
      from: 6500,
      bullets: ["Business website", "Domain + SSL", "Nextcloud deployment", "User roles", "Basic training"],
      highlight: "Perfect for NGOs & offices",
    },
    {
      title: "Dashboard + Excel Upload System",
      desc: "Internal system with structured dashboards and Excel import support.",
      from: 7000,
      bullets: ["Admin dashboard", "Excel import", "Secure storage", "Analytics view", "Role-based access"],
      highlight: "Great for organisations",
    },
    {
      title: "Full Infrastructure Package",
      desc: "Website + server setup + network optimisation.",
      from: 9500,
      bullets: ["Website or App", "On-prem server", "Network setup", "Security hardening", "Ongoing support"],
      highlight: "End-to-end solution",
    },
  ];

  return (
    <Section>
      {/* spacing goes INSIDE because Section doesn't accept className */}
      <div className="mt-20">
        <motion.div variants={bundleReveal} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold text-white">Recommended Bundles</h2>
            <p className="mt-3 text-white/70">Combine services for better value and seamless execution.</p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {bundles.map((b) => (
              <div
                key={b.title}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#0c0c0f] p-6 transition hover:border-amber-400/40"
              >
                <div
                  className={cn(
                    "absolute -inset-10 opacity-0 blur-3xl transition duration-500 group-hover:opacity-20 bg-gradient-to-r",
                    BRAND.accent
                  )}
                />

                <div className="relative z-10">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex rounded-full border border-amber-400/30 bg-white/5 px-3 py-1 text-xs text-amber-300">
                      {b.highlight}
                    </span>
                    <PricePill from={b.from} />
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-white">{b.title}</h3>
                  <p className="mt-2 text-sm text-white/70">{b.desc}</p>

                  <div className="mt-4 grid gap-2 text-sm text-white/75">
                    {b.bullets.map((item) => (
                      <div key={item} className="flex gap-2">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-gradient-to-r from-amber-300 to-yellow-400" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex justify-between items-center gap-3">
                    <span className="text-xs text-white/50">Scope-based pricing • Starting from {formatZAR(b.from)}</span>

                    <a
                      href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(`Bundle enquiry - ${b.title}`)}`}
                      className="rounded-2xl bg-white px-4 py-2 text-sm font-bold text-black hover:bg-white/90 flex items-center gap-2"
                      onClick={() => trackEvent("Bundle Click", { bundle: b.title })}
                    >
                      Enquire
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

/* ===========================
   Main Page
=========================== */

export default function Services() {
  const q = useQuery();
  const presetDept = q.get("dept") as DeptKey | null;

  const [dept, setDept] = useState<DeptKey>("web");
  const [search, setSearch] = useState("");
  const [chips, setChips] = useState<string[]>([]);

  useEffect(() => {
    if (presetDept === "web" || presetDept === "build") setDept(presetDept);
  }, [presetDept]);

  const tagOptions =
    dept === "web"
      ? ["Websites", "Web Apps", "Hosting", "Maintenance", "Security"]
      : ["Devices", "Networking", "Servers", "Security", "Support"];

  const list = useMemo(() => {
    const base = SERVICES.filter((s) => s.dept === dept);
    const s = search.trim().toLowerCase();

    const matchesSearch = (item: (typeof SERVICES)[number]) => {
      if (!s) return true;
      const hay = `${item.title} ${item.desc} ${item.bullets.join(" ")}`.toLowerCase();
      return hay.includes(s);
    };

    // simple tag filter (fast)
    const matchesChips = (item: (typeof SERVICES)[number]) => {
      if (!chips.length) return true;
      const hay = `${item.title} ${item.desc} ${item.bullets.join(" ")}`.toLowerCase();
      return chips.some((c) => hay.includes(c.toLowerCase()));
    };

    return base.filter((it) => matchesSearch(it) && matchesChips(it));
  }, [dept, search, chips]);

  const toggleChip = (tag: string) => {
    setChips((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));
  };

  return (
    <>
      <Helmet>
        <title>Services | Quantum</title>
        <meta
          name="description"
          content="Explore Quantum Web + Quantum Build services: websites, dashboards, Nextcloud, networking, support and secure delivery."
        />
        <link rel="canonical" href={`https://quantum-tec.web.app/services`} />
      </Helmet>
      <Seo
        title="Services — Quantum"
        description="Filter services by department. Web design & development, dashboards, hosting help, Nextcloud/server setups, networking and support."
        url={`${SITE.baseUrl}/services`}
        image={`${SITE.baseUrl}${SITE.ogImage}`}
      />
      <PageHero
        kicker="What we offer"
        title="Services"
        desc="Choose your department and filter what you need. Pricing depends on scope — we show starting points to guide you."
        right={
          <a
            href={`mailto:${CONTACT.email}`}
            className="rounded-3xl bg-white px-6 py-3 text-sm font-extrabold text-black hover:bg-white/90"
          >
            Request a quote
          </a>
        }
      />

      <Section>
        <div className="grid gap-6 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className={cn("p-6", PREMIUM_CARD)}>
              <div className="text-sm font-semibold text-white flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-amber-200/90" />
                Filters
              </div>

              <div className="mt-5">
                <div className="text-xs font-semibold text-white/60">Department</div>
                <div className="mt-2">
                  <DeptSwitch
                    value={dept}
                    onChange={(v) => {
                      setDept(v);
                      setChips([]);
                      setSearch("");
                    }}
                  />
                </div>
              </div>

              <div className="mt-6">
                <div className="text-xs font-semibold text-white/60">Search</div>
                <div className="mt-2 flex items-center gap-2 rounded-2xl border border-white/10 bg-black/40 px-3 py-2">
                  <Search className="h-4 w-4 text-white/60" />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search services..."
                    className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/40"
                  />
                  {search ? (
                    <button
                      onClick={() => setSearch("")}
                      className="rounded-full p-1 text-white/60 hover:text-white hover:bg-white/5"
                      aria-label="Clear search"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  ) : null}
                </div>
              </div>

              <div className="mt-6">
                <div className="text-xs font-semibold text-white/60">Quick tags</div>
                <div className="mt-2">
                  <Chips options={tagOptions} value={chips} onToggle={toggleChip} onClear={() => setChips([])} />
                </div>
              </div>

              <div className="mt-6 text-xs text-white/55">
                Showing <span className="text-white/80 font-semibold">{list.length}</span> services
              </div>
            </div>
          </div>

          <div className="md:col-span-8">
            <motion.div variants={gridWrap} initial="hidden" animate="show" className="grid gap-6 md:grid-cols-12">
              {list.map((s) => {
                const Icon = s.icon;
                const span = s.size === "lg" ? "md:col-span-6" : "md:col-span-4";
                return (
                  <div key={s.title} className={span}>
                    <ServiceCard dept={dept} title={s.title} desc={s.desc} bullets={s.bullets} icon={Icon} />
                  </div>
                );
              })}

              {list.length === 0 ? (
                <div className="md:col-span-12">
                  <div className={cn("p-6 text-sm text-white/70", PREMIUM_CARD)}>
                    No matches. Try clearing filters or searching a different keyword.
                  </div>
                </div>
              ) : null}
            </motion.div>
          </div>
        </div>
      </Section>

      <RecommendedBundles />
    </>
  );
}