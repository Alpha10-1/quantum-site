import {
  Globe,
  Layout,
  Workflow,
  Server,
  Wrench,
  Shield,
  Blocks,
  Laptop,
  Wifi,
  HardDrive,
  FileLock2,
  Headphones,
} from "lucide-react";

export const BRAND = {
  name: "Quantum",
  tagline: "Build. Launch. Secure. Scale.",
  accent: "from-cyan-300 via-violet-300 to-fuchsia-300",
  gold: "from-amber-300 via-yellow-400 to-amber-500",
  goldSoft: "rgba(251,191,36,0.35)",
};

export const PREMIUM_CARD =
  "rounded-3xl border border-amber-400/25 bg-black/90 shadow-[0_0_0_1px_rgba(255,255,255,0.03),0_20px_60px_rgba(0,0,0,0.55),0_0_35px_rgba(251,191,36,0.10)]";

export const CONTACT = {
  phone: "075 046 6172",
  email: "lubisialpha@gmail.com",
  location: "Pretoria, South Africa",
  github: "https://github.com/Alpha10-1",
  linkedin: "https://www.linkedin.com/",
  whatsapp: "27750466172",
};

export const ASSETS = {
  logo: "/logo.png",
  hero: "/hero.png",
};

export const DEPARTMENTS = [
  {
    key: "build" as const,
    name: "Quantum Build",
    desc: "Hardware, networking, device setup, and on-prem solutions.",
    icon: Blocks,
    highlights: [
      "PC / laptop setup + optimization",
      "Network & Wi-Fi installation",
      "Server & NAS / Nextcloud setup",
      "Cybersecurity & device hardening",
    ],
  },
  {
    key: "web" as const,
    name: "Quantum Web",
    desc: "Web design, development, hosting, and business systems.",
    icon: Globe,
    highlights: [
      "Websites + landing pages",
      "Web apps + dashboards",
      "Domain + hosting setup",
      "Maintenance, SEO basics + analytics",
    ],
  },
];

export const SERVICES = [
  {
    dept: "web" as const,
    title: "Business Websites",
    desc: "Modern, fast websites for NGOs, small businesses, and professionals.",
    icon: Layout,
    bullets: ["Custom UI (mobile-first)", "React / Next.js builds", "Forms + WhatsApp CTAs", "Deploy to Firebase / Vercel"],
    size: "lg" as const,
  },
  {
    dept: "web" as const,
    title: "Web Apps & Dashboards",
    desc: "Internal tools for data entry, tracking, reporting, and insights.",
    icon: Workflow,
    bullets: ["Forms + Excel upload workflows", "Role-based access", "Summaries + drilldowns", "Backups + exports"],
    size: "lg" as const,
  },
  {
    dept: "web" as const,
    title: "Hosting, Domains & Email",
    desc: "Get online with a clean domain and professional email setup.",
    icon: Server,
    bullets: ["Domain guidance", "Custom domain + SSL", "Email routing", "Performance tuning"],
    size: "sm" as const,
  },
  {
    dept: "web" as const,
    title: "Maintenance & Support",
    desc: "Keep your site secure, updated, and running smoothly.",
    icon: Wrench,
    bullets: ["Updates + fixes", "Monitoring", "Backups", "Content changes"],
    size: "sm" as const,
  },
  {
    dept: "web" as const,
    title: "Security & Privacy Setup",
    desc: "Practical security improvements for websites and online systems.",
    icon: Shield,
    bullets: ["Spam protection", "Access control", "MFA guidance", "Backup routines"],
    size: "sm" as const,
  },
  {
    dept: "build" as const,
    title: "PC & Laptop Setup",
    desc: "New device setup, cleanup, and speed optimization.",
    icon: Laptop,
    bullets: ["Windows setup", "Software installs", "Speed boosts", "Data migration"],
    size: "lg" as const,
  },
  {
    dept: "build" as const,
    title: "Networking & Wi-Fi",
    desc: "Reliable internet setup for homes and small offices.",
    icon: Wifi,
    bullets: ["Router setup", "Range improvements", "Guest networks", "Troubleshooting"],
    size: "sm" as const,
  },
  {
    dept: "build" as const,
    title: "Servers, NAS & File Sharing",
    desc: "On-prem storage and secure file sharing (e.g., Nextcloud).",
    icon: HardDrive,
    bullets: ["Old-PC server setup", "Nextcloud users", "Permissions", "Secure remote access"],
    size: "lg" as const,
  },
  {
    dept: "build" as const,
    title: "Device Security Hardening",
    desc: "Reduce risk with sensible security settings and hygiene.",
    icon: FileLock2,
    bullets: ["Passwords + MFA", "Firewall checks", "Backups", "Security basics"],
    size: "sm" as const,
  },
  {
    dept: "build" as const,
    title: "Office Tech Support",
    desc: "On-call help for printers, PCs, networking, and everyday issues.",
    icon: Headphones,
    bullets: ["Printers", "Email issues", "Updates", "User training"],
    size: "sm" as const,
  },
];

export const PROJECTS = [
  {
    title: "My Course Finder",
    desc: "Find courses you qualify for using your South African exam number.",
    href: "https://mycoursefinder.web.app",
    tags: ["React", "Tailwind", "Firebase"],
  },
  {
    title: "My APS Calculator",
    desc: "Calculate APS quickly and explore eligibility pathways.",
    href: "https://myapscalculator.web.app",
    tags: ["React", "Firebase"],
  },
  {
    title: "OneBWest Villa (Coming soon)",
    desc: "Luxury décor, catering and event experiences website.",
    href: "#",
    tags: ["Next.js", "UI"],
  },
];