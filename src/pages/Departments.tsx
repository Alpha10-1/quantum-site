// src/pages/Departments.tsx
import { useMemo, useState } from "react";
import {
  ArrowRight,
  Blocks,
  Globe,
  Mail,
  ShieldCheck,
  ClipboardList,
  Wrench,
  Rocket,
  Lock,
} from "lucide-react";
import { motion } from "framer-motion";

import { BRAND, CONTACT, DEPARTMENTS, PREMIUM_CARD } from "../data/quantum";
import PageHero from "../components/PageHero";
import Section from "../components/Section";
import TiltCard from "../components/TiltCard";
import { cn } from "../lib/ui";

import Seo from "../components/Seo";
import { SITE } from "../data/site";
import { Helmet } from "react-helmet-async";

type DeptKey = "all" | "web" | "build";

const fadeUp = {
  hidden: { opacity: 0, y: 10, filter: "blur(2px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)" },
};

function CompareRowResponsive({
  label,
  note,
  web,
  build,
}: {
  label: string;
  note?: string;
  web: string;
  build: string;
}) {
  return (
    <>
      {/* Mobile: stacked card */}
      <div className="md:hidden rounded-3xl border border-white/10 bg-white/5 p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-sm font-extrabold text-white">{label}</div>
            {note ? <div className="mt-1 text-xs text-white/50">{note}</div> : null}
          </div>
          <div className="h-2 w-2 rounded-full bg-amber-300 opacity-80 mt-2" />
        </div>

        <div className="mt-4 grid gap-3">
          <div className="rounded-2xl border border-white/10 bg-black/40 p-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-white/75">
              <Globe className="h-4 w-4 text-amber-200/90" />
              Quantum Web
            </div>
            <div className="mt-1 text-sm text-white/70">{web}</div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/40 p-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-white/75">
              <Blocks className="h-4 w-4 text-amber-200/90" />
              Quantum Build
            </div>
            <div className="mt-1 text-sm text-white/70">{build}</div>
          </div>
        </div>
      </div>

      {/* Desktop/tablet: 3-column grid row */}
      <div className="hidden md:grid md:grid-cols-12 md:gap-3 md:border-b md:border-white/10 md:py-4">
        <div className="md:col-span-3">
          <div className="text-sm font-semibold text-white/85">{label}</div>
          {note ? <div className="mt-1 text-xs text-white/50">{note}</div> : null}
        </div>
        <div className="md:col-span-4 text-sm text-white/70">{web}</div>
        <div className="md:col-span-5 text-sm text-white/70">{build}</div>
      </div>
    </>
  );
}

function DeptFilter({
  value,
  onChange,
}: {
  value: DeptKey;
  onChange: (v: DeptKey) => void;
}) {
  const tabs: Array<{ k: DeptKey; label: string }> = [
    { k: "all", label: "Show all" },
    { k: "web", label: "Quantum Web" },
    { k: "build", label: "Quantum Build" },
  ];

  return (
    <div className={cn("inline-flex flex-wrap gap-2 p-2", PREMIUM_CARD)}>
      {tabs.map((t) => {
        const on = value === t.k;
        return (
          <button
            key={t.k}
            onClick={() => onChange(t.k)}
            className={cn(
              "rounded-2xl px-3 py-2 text-sm transition border",
              on
                ? "bg-white/10 text-white border-amber-400/30"
                : "border-white/10 text-white/70 hover:text-white hover:bg-white/5 hover:border-amber-400/20"
            )}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}

function ProcessStrip() {
  const steps = [
    {
      icon: ClipboardList,
      title: "1) Scope",
      desc: "Quick call/WhatsApp. We clarify goals, timeline, and budget.",
    },
    {
      icon: Wrench,
      title: "2) Build + Setup",
      desc: "We implement, configure, and test. Fast feedback loops.",
    },
    {
      icon: Lock,
      title: "3) Secure + QA",
      desc: "Hardening, permissions, backups, and final checks.",
    },
    {
      icon: Rocket,
      title: "4) Launch + Handover",
      desc: "Go live, documentation, and support options.",
    },
  ] as const;

  return (
    <div className={cn("p-6", PREMIUM_CARD)}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 text-sm font-semibold text-white">
          <ShieldCheck className="h-4 w-4 text-amber-200/90" />
          Process strip
        </div>
        <div className="text-xs text-white/55">
          Simple, fast, and secure — no drama.
        </div>
      </div>

      <motion.div
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.08 } },
        }}
        initial="hidden"
        animate="show"
        className="mt-5 grid gap-3 md:grid-cols-4"
      >
        {steps.map((s) => {
          const Icon = s.icon;
          return (
            <motion.div
              key={s.title}
              variants={fadeUp}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -3 }}
              className="rounded-3xl border border-amber-400/20 bg-white/5 p-4"
            >
              <div className="flex items-start gap-3">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl border border-white/10 bg-black/40">
                  <Icon className="h-5 w-5 text-amber-200/90" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-extrabold text-white">{s.title}</div>
                  <div className="mt-1 text-sm text-white/70">{s.desc}</div>
                </div>
              </div>

              {/* subtle progress accent */}
              <div className="mt-4 h-[2px] w-full overflow-hidden rounded-full bg-white/5">
                <motion.div
                  initial={{ x: "-60%", opacity: 0.25 }}
                  animate={{ x: "120%", opacity: 0.25 }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
                  className={cn("h-full w-1/2 bg-gradient-to-r", BRAND.accent)}
                />
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}

export default function Departments() {
  const [filter, setFilter] = useState<DeptKey>("all");

  const filtered = useMemo(() => {
    if (filter === "all") return DEPARTMENTS;
    return DEPARTMENTS.filter((d) => d.key === filter);
  }, [filter]);

  return (
    <>
      <Helmet>
        <title>Departments | Quantum</title>
        <meta
          name="description"
          content="Explore Our departments and their respective: websites, dashboards, Nextcloud, networking, support and secure delivery."
        />
        <link rel="canonical" href={`https://quantum-tec.web.app/departments`} />
      </Helmet>
      <Seo
        title="Departments — Quantum"
        description="Explore Quantum Web and Quantum Build. Websites & systems, plus devices, networks, servers and secure file sharing."
        url={`${SITE.baseUrl}/departments`}
        image={`${SITE.baseUrl}${SITE.ogImage}`}
      />
      <PageHero
        kicker="Two focused teams"
        title="Departments"
        desc="Pick a department — or combine both for end-to-end delivery."
        right={
          <a
            href={`mailto:${CONTACT.email}`}
            className="inline-flex items-center justify-center gap-2 rounded-3xl bg-white px-5 py-3 text-sm font-extrabold text-black hover:bg-white/90"
          >
            Email for a quote <Mail className="h-4 w-4" />
          </a>
        }
      />

      {/* Filter + cards */}
      <Section>
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="text-sm font-semibold text-white">Choose a view</div>
            <div className="mt-2 text-sm text-white/70">
              Filter to focus, or show both.
            </div>
          </div>
          <DeptFilter value={filter} onChange={setFilter} />
        </div>

        <motion.div
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
          className="mt-8 grid gap-4 md:grid-cols-2"
        >
          {filtered.map((d) => {
            const Icon = d.icon;
            const isWeb = d.key === "web";
            return (
              <motion.div
                key={d.key}
                variants={fadeUp}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="group"
              >
                <TiltCard className="h-full">
                  <div className="flex items-start gap-4">
                    <div className="relative grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/5">
                      <Icon className="h-6 w-6" />
                      <div
                        className={cn(
                          "pointer-events-none absolute -inset-2 rounded-3xl blur-xl opacity-0 transition-opacity duration-300 group-hover:opacity-60 bg-gradient-to-r",
                          BRAND.accent
                        )}
                      />
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg font-extrabold text-white">{d.name}</h3>
                        <span className="rounded-full border border-white/10 bg-black/40 px-2 py-1 text-[10px] text-white/65">
                          {isWeb ? "Quantum Web" : "Quantum Build"}
                        </span>
                      </div>

                      <p className="mt-1 text-sm text-white/70">{d.desc}</p>

                      <div className="mt-4 grid gap-2">
                        {d.highlights.map((h) => (
                          <div key={h} className="flex items-start gap-2 text-sm text-white/75">
                            <span className={cn("mt-2 h-1.5 w-1.5 rounded-full bg-gradient-to-r", BRAND.accent)} />
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-5 flex flex-wrap gap-2">
                        <a
                          href={`/services?dept=${d.key}`}
                          className={cn(
                            "inline-flex items-center gap-2 rounded-2xl px-3 py-2 text-sm font-semibold text-white hover:border-amber-400/45 transition",
                            PREMIUM_CARD
                          )}
                        >
                          View services <ArrowRight className="h-4 w-4" />
                        </a>
                        <a
                          href={`mailto:${CONTACT.email}`}
                          className="inline-flex items-center gap-2 rounded-2xl bg-white px-3 py-2 text-sm font-extrabold text-black hover:bg-white/90"
                        >
                          Get a quote <Mail className="h-4 w-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </motion.div>
      </Section>

      {/* Process strip */}
      <Section>
        <ProcessStrip />
      </Section>

      {/* Comparison (filled) */}
      <Section>
        <div className="grid gap-4 md:grid-cols-12 md:items-start">
            <div className="md:col-span-5">
            <div className={cn("p-6", PREMIUM_CARD)}>
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-white">
                <ShieldCheck className="h-4 w-4 text-amber-200/90" />
                Quick comparison
                </div>
                <p className="mt-2 text-sm text-white/70">
                Choose one — or combine both for a full delivery pipeline.
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                <span className={cn("inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs text-white/85", PREMIUM_CARD)}>
                    <Globe className="h-4 w-4 text-amber-200/90" /> Web
                </span>
                <span className={cn("inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs text-white/85", PREMIUM_CARD)}>
                    <Blocks className="h-4 w-4 text-amber-200/90" /> Build
                </span>
                <span className={cn("inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs text-white/85", PREMIUM_CARD)}>
                    <span className="h-2 w-2 rounded-full bg-amber-300" /> Secure handover
                </span>
                </div>

                <div className="mt-5 text-xs text-white/55">
                Tip: If you need a website + secure file sharing (Nextcloud), you’ll likely want both.
                </div>
            </div>
            </div>

            <div className="md:col-span-7">
            <div className={cn("p-6", PREMIUM_CARD)}>
                {/* Desktop header */}
                <div className="hidden md:grid md:grid-cols-12 md:gap-3">
                <div className="md:col-span-3 text-xs font-semibold text-white/60">CATEGORY</div>
                <div className="md:col-span-4 text-xs font-semibold text-white/60">QUANTUM WEB</div>
                <div className="md:col-span-5 text-xs font-semibold text-white/60">QUANTUM BUILD</div>
                </div>

                {/* Mobile helper label */}
                <div className="md:hidden text-xs text-white/60">
                Tap/scroll to compare — each category shows Web vs Build.
                </div>

                <div className="mt-4 grid gap-3 md:mt-0 md:gap-0">
                <CompareRowResponsive
                    label="Best for"
                    note="Primary use case"
                    web="NGOs & businesses needing websites, portals, dashboards, forms and reporting."
                    build="Homes/offices needing devices, Wi-Fi, servers/NAS and secure file sharing."
                />
                <CompareRowResponsive
                    label="Deliverables"
                    note="What you receive"
                    web="Website/web app, admin dashboard, hosting + domain + SSL setup."
                    build="PC/laptop setup, network installation, Nextcloud/NAS, user accounts + permissions."
                />
                <CompareRowResponsive
                    label="Typical scope"
                    note="Common requests"
                    web="Landing page → multi-page sites → internal systems (data entry + exports)."
                    build="Router/mesh setup, office device support, server on old PC, remote access."
                />
                <CompareRowResponsive
                    label="Security focus"
                    note="Practical protection"
                    web="Spam control, RBAC roles, secure forms, backups, safe deployments."
                    build="Device hardening, MFA, firewall checks, secure remote access, backup routines."
                />
                <CompareRowResponsive
                    label="Performance"
                    note="Speed & reliability"
                    web="Fast, optimized UI, clean code, caching basics for quick loads."
                    build="Stable networks, fewer dropouts, tuned devices, reliable storage access."
                />
                <CompareRowResponsive
                    label="Maintenance"
                    note="After delivery"
                    web="Updates, content changes, monitoring, analytics, bug fixes."
                    build="Health checks, upgrades, user training, troubleshooting support."
                />
                <CompareRowResponsive
                    label="Timeline"
                    note="Depends on scope"
                    web="Days–weeks (landing pages fast; systems longer)."
                    build="Same day–few days (bigger installs take longer)."
                />
                <CompareRowResponsive
                    label="Nice combo"
                    note="Most popular bundle"
                    web="Website + internal portal + role-based access."
                    build="Nextcloud + permissions + remote access + device setup."
                />
                </div>

                <div className="pt-5 flex flex-wrap gap-2">
                <a
                    href="/services?dept=web"
                    className={cn(
                    "inline-flex items-center gap-2 rounded-2xl px-4 py-2 text-sm font-semibold text-white hover:border-amber-400/45 transition",
                    PREMIUM_CARD
                    )}
                >
                    Web services <ArrowRight className="h-4 w-4" />
                </a>
                <a
                    href="/services?dept=build"
                    className={cn(
                    "inline-flex items-center gap-2 rounded-2xl px-4 py-2 text-sm font-semibold text-white hover:border-amber-400/45 transition",
                    PREMIUM_CARD
                    )}
                >
                    Build services <ArrowRight className="h-4 w-4" />
                </a>
                <a
                    href={`mailto:${CONTACT.email}`}
                    className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2 text-sm font-extrabold text-black hover:bg-white/90"
                >
                    Ask what fits <Mail className="h-4 w-4" />
                </a>
                </div>
            </div>
            </div>
        </div>
    </Section>
    </>
  );
}