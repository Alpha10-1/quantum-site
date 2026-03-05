// src/pages/Work.tsx
import { useMemo } from "react";
import { motion, type Variants } from "framer-motion";
import {
  ArrowRight,
  ExternalLink,
  Github,
  Mail,
  Rocket,
  ShieldCheck,
  Timer,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

import PageHero from "../components/PageHero";
import Section from "../components/Section";
import TiltCard from "../components/TiltCard";
import { BRAND, CONTACT, PREMIUM_CARD, PROJECTS } from "../data/quantum";
import { cn } from "../lib/ui";
import Seo from "../components/Seo";
import { SITE } from "../data/site";
import { Helmet } from "react-helmet-async";

/* ===========================
   Animations (lightweight)
=========================== */

const wrap: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut", staggerChildren: 0.05 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 10, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.35, ease: "easeOut" } },
};

/* ===========================
   Small UI
=========================== */

function Metric({
  icon: Icon,
  label,
  value,
}: {
  icon: any;
  label: string;
  value: string;
}) {
  return (
    <div className={cn("p-4", PREMIUM_CARD)}>
      <div className="flex items-center gap-2 text-xs text-white/60">
        <Icon className="h-4 w-4 text-amber-200/90" />
        <span>{label}</span>
      </div>
      <div className="mt-2 text-xl font-extrabold text-white">{value}</div>
    </div>
  );
}

function ProjectCard({
  title,
  desc,
  href,
  tags,
  outcome,
}: {
  title: string;
  desc: string;
  href: string;
  tags: string[];
  outcome?: string;
}) {
  const isComing = href === "#";

  return (
    <motion.div variants={item} className="h-full">
      <TiltCard className="h-full">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="text-base font-semibold text-white">{title}</h3>
            <p className="mt-1 text-sm text-white/70">{desc}</p>
          </div>

          <a
            href={href}
            target={isComing ? undefined : "_blank"}
            rel={isComing ? undefined : "noreferrer"}
            className={cn(
              "shrink-0 inline-flex items-center gap-2 rounded-2xl border px-3 py-2 text-sm font-semibold transition",
              isComing
                ? "border-white/10 bg-black/40 text-white/50 pointer-events-none"
                : "border-white/10 bg-white/5 text-white hover:bg-white/10 hover:border-amber-400/25"
            )}
          >
            {isComing ? "Soon" : "Open"}
            {isComing ? <ArrowRight className="h-4 w-4" /> : <ExternalLink className="h-4 w-4" />}
          </a>
        </div>

        {outcome ? (
          <div className="mt-4 rounded-2xl border border-amber-400/20 bg-white/5 p-3">
            <div className="flex items-start gap-2 text-sm text-white/80">
              <CheckCircle2 className="mt-0.5 h-4 w-4 text-amber-200/90" />
              <span>{outcome}</span>
            </div>
          </div>
        ) : null}

        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-white/10 bg-black/40 px-2.5 py-1 text-[11px] text-white/70"
            >
              {t}
            </span>
          ))}
        </div>
      </TiltCard>
    </motion.div>
  );
}

function CaseStudyStrip() {
  const bullets = [
    { title: "Fast scope", desc: "We define deliverables clearly and avoid surprises." },
    { title: "Build + test", desc: "Iterate quickly with quality checks and feedback loops." },
    { title: "Secure handover", desc: "Access control, backups, and best-practice setup." },
  ];

  return (
    <div className={cn("p-6", PREMIUM_CARD)}>
      <div className="flex items-center gap-2 text-sm font-semibold text-white">
        <Sparkles className="h-4 w-4 text-amber-200/90" />
        How projects usually run
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {bullets.map((b) => (
          <div key={b.title} className="rounded-3xl border border-white/10 bg-black/40 p-4">
            <div className="text-sm font-semibold text-white">{b.title}</div>
            <div className="mt-1 text-sm text-white/70">{b.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Work() {
  const metrics = useMemo(
    () => [
      { icon: Rocket, label: "Delivery style", value: "Fast + clean" },
      { icon: ShieldCheck, label: "Default", value: "Secure handover" },
      { icon: Timer, label: "Typical kickoff", value: "Same week" },
    ],
    []
  );

  // Add a couple of “case study outcomes” for conversion
  const projects = useMemo(() => {
    const mapOutcome: Record<string, string> = {
      "My Course Finder": "Deployed as a public tool to help students check eligibility faster.",
      "My APS Calculator": "Simple UX for frequent use — quick calculations and clear results.",
    };

    return PROJECTS.map((p) => ({
      ...p,
      outcome: mapOutcome[p.title] ?? undefined,
    }));
  }, []);

  return (
    <>
      <Helmet>
        <title>Work | Quantum</title>
        <meta
          name="description"
          content="Explore Quantum Web + Quantum Build live projects: websites, dashboards, etc."
        />
        <link rel="canonical" href={`https://quantum-tec.web.app/work`} />
      </Helmet>
      <Seo
        title="Work — Quantum"
        description="Recent projects and examples of Quantum work — websites, web apps and systems."
        url={`${SITE.baseUrl}/work`}
        image={`${SITE.baseUrl}${SITE.ogImage}`}
      />
      <PageHero
        kicker="Proof of work"
        title="Work"
        desc="A few projects and the kind of outcomes we deliver. We can add screenshots + full case studies next."
        right={
          <a
            href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Project enquiry - Quantum")}`}
            className="inline-flex items-center justify-center gap-2 rounded-3xl bg-white px-5 py-3 text-sm font-extrabold text-black hover:bg-white/90"
          >
            Start a project <Mail className="h-4 w-4" />
          </a>
        }
      />

      <Section>
        <motion.div variants={wrap} initial="hidden" animate="show" className="grid gap-4 md:grid-cols-12">
          <div className="md:col-span-12">
            <div className="grid gap-3 sm:grid-cols-3">
              {metrics.map((m) => (
                <Metric key={m.label} icon={m.icon} label={m.label} value={m.value} />
              ))}
            </div>
          </div>

          <div className="md:col-span-12">
            <CaseStudyStrip />
          </div>

          <div className="md:col-span-12">
            <div className="mb-4 flex items-center gap-2">
              <div className={cn("h-2.5 w-2.5 rounded-full bg-gradient-to-r", BRAND.accent)} />
              <h2 className="text-lg font-extrabold text-white">Recent projects</h2>
              <span className="text-sm text-white/50">({projects.length})</span>
            </div>

            <motion.div variants={wrap} initial="hidden" animate="show" className="grid gap-4 md:grid-cols-3">
              {projects.map((p) => (
                <ProjectCard
                  key={p.title}
                  title={p.title}
                  desc={p.desc}
                  href={p.href}
                  tags={p.tags}
                  outcome={(p as any).outcome}
                />
              ))}
            </motion.div>
          </div>

          {/* CTA strip */}
          <div className="md:col-span-12">
            <div className={cn("relative overflow-hidden p-6", PREMIUM_CARD)}>
              <div
                className={cn(
                  "pointer-events-none absolute -inset-10 opacity-20 blur-3xl bg-gradient-to-r",
                  BRAND.accent
                )}
              />
              <div className="relative z-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="text-sm font-semibold text-white">Want a case study for your business?</div>
                  <div className="mt-1 text-sm text-white/70">
                    We can add screenshots, testimonials, and a proper portfolio section anytime.
                  </div>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <a
                    href={CONTACT.github}
                    target="_blank"
                    rel="noreferrer"
                    className={cn(
                      "inline-flex items-center justify-center gap-2 rounded-3xl px-5 py-3 text-sm font-semibold text-white hover:border-amber-400/45 transition",
                      PREMIUM_CARD
                    )}
                  >
                    View GitHub <Github className="h-4 w-4" />
                  </a>

                  <a
                    href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Quote request - Quantum work page")}`}
                    className="inline-flex items-center justify-center gap-2 rounded-3xl bg-white px-5 py-3 text-sm font-extrabold text-black hover:bg-white/90"
                  >
                    Get a quote <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </Section>
    </>
  );
}