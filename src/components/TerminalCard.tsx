
import { motion } from "framer-motion";
import { Activity, ClipboardList, Code2, Github, Linkedin, Lock, Terminal } from "lucide-react";
import { BRAND, CONTACT } from "../data/quantum";


export default function TerminalCard() {
  const lines = [
    { left: "quantum@client", right: "~", cmd: "scope --define" },
    { left: "quantum@build", right: "~/systems", cmd: "deploy --secure" },
    { left: "quantum@web", right: "~/sites", cmd: "ship --fast" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-[2rem] border border-white/10 bg-gradient-to-b from-white/10 to-white/5 p-1"
    >
      <div className="rounded-[1.75rem] bg-black/80 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <Terminal className="h-4 w-4" />
            Quantum Console
          </div>
          <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-white/70">{BRAND.tagline}</div>
        </div>

        <div className="mt-4 rounded-3xl border border-white/10 bg-black/40 p-4">
          <div className="flex items-center justify-between text-xs text-white/55">
            <span>status: online</span>
            <span className="inline-flex items-center gap-2">
              <Activity className="h-3.5 w-3.5" />
              secure pipeline
            </span>
          </div>

          <div className="mt-4 space-y-3 font-mono text-[12px]">
            {lines.map((l, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.12 + idx * 0.12, duration: 0.3 }}
                className="flex flex-wrap items-center gap-2"
              >
                <span className="text-cyan-300">{l.left}</span>
                <span className="text-white/60">{l.right}</span>
                <span className="text-violet-300">$</span>
                <span className="text-white">{l.cmd}</span>
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="text-white/70"
                >
                  █
                </motion.span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-5 grid gap-3">
          {[
            { icon: ClipboardList, title: "1) Understand your needs", desc: "Short call or WhatsApp. Clear scope." },
            { icon: Code2, title: "2) Build + test", desc: "Fast iterations. Quality checks." },
            { icon: Lock, title: "3) Launch securely", desc: "Handover + best-practice setup." },
          ].map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.title} className="rounded-3xl border border-amber-400/20 bg-white/5 p-4">
                <div className="flex items-start gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-black/40">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{step.title}</div>
                    <div className="mt-1 text-sm text-white/70">{step.desc}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          <a
            href={CONTACT.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white hover:bg-white/10"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>
          <a
            href={CONTACT.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white hover:bg-white/10"
          >
            <Linkedin className="h-4 w-4" />
            LinkedIn
          </a>
        </div>
      </div>
    </motion.div>
  );
}