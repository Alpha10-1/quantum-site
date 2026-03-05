import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, Globe, HardDrive, Shield, Users, Layers, Zap } from "lucide-react";

import AmbientTechBG from "../components/AmbientTechBG";
import BottomNav from "../components/BottomNav";
import BackToTop from "../components/BackToTop";
import TerminalCard from "../components/TerminalCard";
import CTASection from "../components/CTASection";
import FAQAccordion, { type FAQItem } from "../components/FAQAccordion";
import SiteFooter from "../components/SiteFooter";
import Seo from "../components/Seo";
import { Helmet } from "react-helmet-async";
import { SITE } from "../data/site";

// If you already have these exported from a shared file, import them instead.
const BRAND = {
  name: "Quantum",
  tagline: "Build. Launch. Secure. Scale.",
  accent: "from-cyan-300 via-violet-300 to-fuchsia-300",
};

const PREMIUM_CARD =
  "rounded-3xl border border-amber-400/25 bg-black/90 shadow-[0_0_0_1px_rgba(255,255,255,0.03),0_20px_60px_rgba(0,0,0,0.55),0_0_35px_rgba(251,191,36,0.10)]";

const CONTACT = {
  phone: "064 609 1828",
  email: "lubisialpha@gmail.com",
  location: "Pretoria, South Africa",
  github: "https://github.com/Alpha10-1",
  linkedin: "https://www.linkedin.com/",
};

const ASSETS = {
  hero: "/hero.png",
};

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function useMedia(query: string) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const m = window.matchMedia(query);
    const onChange = () => setMatches(m.matches);
    onChange();
    m.addEventListener?.("change", onChange);
    return () => m.removeEventListener?.("change", onChange);
  }, [query]);
  return matches;
}

export default function Home() {
  const isDesktop = useMedia("(min-width: 768px)");
  const [active, setActive] = useState("home");

  // Lightweight SEO (no extra deps)
  useEffect(() => {
    document.title = "Quantum — Build. Launch. Secure. Scale.";
  }, []);

  const stats = useMemo(
    () => [
      { label: "Departments", value: "2", icon: Layers },
      { label: "Services", value: "10", icon: Zap },
      { label: "Approach", value: "Secure", icon: Shield },
    ],
    []
  );

  const faqs: FAQItem[] = useMemo(
    () => [
      {
        q: "How do we start?",
        a: "Send an email or WhatsApp with what you need. We’ll ask 3–5 quick questions, then reply with a clear scope and quote.",
      },
      {
        q: "Do you help with domains and hosting?",
        a: "Yes. We can guide you on domains, SSL, email routing, and deployment to Firebase/Vercel depending on your setup.",
      },
      {
        q: "How long does a website or system take?",
        a: "It depends on scope. Small websites can be quick. Systems and dashboards vary based on features, data flow, and permissions.",
      },
      {
        q: "Can you secure Nextcloud and remote access?",
        a: "Yes. We focus on sensible hardening: permissions, strong auth, backups, and secure remote access options.",
      },
      {
        q: "Do you offer ongoing support?",
        a: "Yes. Maintenance and support can include updates, backups, monitoring, and small improvements over time.",
      },
    ],
    []
  );

  // Router navigation happens via BottomNav/TopBar in your Layout.
  // Here we only scroll to top on load and keep active = home.
  useEffect(() => {
    setActive("home");
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  return (
    <div className="min-h-screen w-screen overflow-x-hidden bg-black text-white">
      <AmbientTechBG />

      <Helmet>
        <title>Home | Quantum</title>
        <meta
          name="description"
          content="Explore Quantum Web + Quantum Build services: websites, dashboards, Nextcloud, networking, support and secure delivery."
        />
        <link rel="canonical" href={`https://quantum-tec.web.app/home`} />
      </Helmet>

      <Seo
        title="Quantum — Build. Launch. Secure. Scale."
        description="Websites, dashboards, device setup, networking and secure file sharing (Nextcloud) — built fast with secure handover."
        url={`${SITE.baseUrl}/`}
        image={`${SITE.baseUrl}${SITE.ogImage}`}
      />


      {/* MINI-HERO (Home Header) */}
      <section className="relative isolate overflow-hidden">
        {/* Background layers */}
        <div className="pointer-events-none absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url("${ASSETS.hero}")`,
              transform: "scale(1.03)",
            }}
          />
          <div className="absolute inset-0 bg-black/70" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(1200px circle at 50% 30%, rgba(255,255,255,0.06), rgba(0,0,0,0) 55%), radial-gradient(900px circle at 70% 70%, rgba(251,191,36,0.12), rgba(0,0,0,0) 60%)",
            }}
          />
          <div className="absolute inset-0 opacity-[0.14] bg-gradient-to-br from-amber-300 via-yellow-400 to-amber-500" />
          <div
            className="absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage: "linear-gradient(to bottom, rgba(255,255,255,0.10) 1px, transparent 1px)",
              backgroundSize: "100% 12px",
            }}
          />
        </div>

        <div className="relative z-10 w-full px-4 py-12 md:px-8 md:py-16">
          <div className="mx-auto w-full max-w-[1400px]">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="grid gap-10 md:grid-cols-12 md:items-center"
            >
              <div className="md:col-span-7">
                {/* Breadcrumb-ish chip */}
                <div className={cn("inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs text-white/80", PREMIUM_CARD)}>
                  <span className={cn("h-2 w-2 rounded-full bg-gradient-to-r", BRAND.accent)} />
                  <span>Home • Premium tech services</span>
                </div>

                <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
                  {BRAND.name} helps you{" "}
                  <span className={cn("bg-gradient-to-r bg-clip-text text-transparent", BRAND.accent)}>build & ship</span>{" "}
                  with confidence.
                </h1>

                <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
                  Websites, internal systems, device setup, networking, and secure file sharing — built with clarity, speed, and security in mind.
                </p>

                {/* Quick capability chips (no heavy motion) */}
                <div className="mt-7 flex flex-wrap gap-2">
                  <div className={cn("inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs text-white/85", PREMIUM_CARD)}>
                    <Globe className="h-4 w-4 text-amber-200/90" /> Websites + apps
                  </div>
                  <div className={cn("inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs text-white/85", PREMIUM_CARD)}>
                    <HardDrive className="h-4 w-4 text-amber-200/90" /> Servers + Nextcloud
                  </div>
                  <div className={cn("inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs text-white/85", PREMIUM_CARD)}>
                    <Shield className="h-4 w-4 text-amber-200/90" /> Security hardening
                  </div>
                  <div className={cn("inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs text-white/85", PREMIUM_CARD)}>
                    <Users className="h-4 w-4 text-amber-200/90" /> Support + training
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Quote request - Quantum")}`}
                    className="relative inline-flex items-center justify-center gap-2 rounded-3xl bg-white px-5 py-3 text-sm font-extrabold text-black hover:bg-white/90"
                  >
                    <span className={cn("absolute -inset-1 -z-10 rounded-3xl blur-xl opacity-70 bg-gradient-to-r", BRAND.accent)} />
                    Request a quote
                    <ArrowRight className="h-4 w-4" />
                  </a>

                  {/* Next page link */}
                  <a
                    href="/departments"
                    className={cn(
                      "inline-flex items-center justify-center gap-2 rounded-3xl px-5 py-3 text-sm font-semibold text-white/90 transition hover:text-white hover:border-amber-400/45",
                      PREMIUM_CARD
                    )}
                  >
                    Explore departments
                    <BadgeCheck className="h-4 w-4" />
                  </a>
                </div>

                {/* Stats cards */}
                <div className="mt-10 grid grid-cols-3 gap-3">
                  {stats.map((s) => {
                    const Icon = s.icon;
                    return (
                      <div key={s.label} className={cn("relative overflow-hidden p-4 hover:border-amber-400/40 transition", PREMIUM_CARD)}>
                        <div className="relative z-10 flex items-center gap-2 text-xs text-white/65">
                          <Icon className="h-4 w-4 text-amber-200/90" />
                          <span>{s.label}</span>
                        </div>
                        <div className="relative z-10 mt-2 text-xl font-extrabold text-white">{s.value}</div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="md:col-span-5">
                <TerminalCard />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* HOME ADDITIONS */}
      <main className="w-full px-4 py-12 md:px-8">
        <div className="mx-auto w-full max-w-[1400px] space-y-6">
          <CTASection
            email={CONTACT.email}
            phone={CONTACT.phone}
            cardClassName={PREMIUM_CARD}
          />

          <FAQAccordion items={faqs} cardClassName={PREMIUM_CARD} />

          {/* Next page block */}
          <div className={cn(PREMIUM_CARD, "p-6 md:p-8")}>
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="text-sm font-semibold text-white">Next</div>
                <div className="mt-1 text-xl font-extrabold text-white">Departments</div>
                <div className="mt-2 text-sm text-white/70">
                  Choose Quantum Web, Quantum Build — or combine both end-to-end.
                </div>
              </div>
              <a
                href="/departments"
                className="inline-flex items-center justify-center gap-2 rounded-3xl bg-white px-5 py-3 text-sm font-extrabold text-black hover:bg-white/90"
              >
                Go to Departments
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter
        brandName={BRAND.name}
        tagline={BRAND.tagline}
        email={CONTACT.email}
        phone={CONTACT.phone}
        location={CONTACT.location}
        github={CONTACT.github}
        linkedin={CONTACT.linkedin}
        cardClassName={PREMIUM_CARD}
      />

      <BackToTop />

      <div className="h-20 md:hidden" />
      {!isDesktop ? <BottomNav active={active} onNav={(id) => setActive(id)} /> : null}
    </div>
  );
}