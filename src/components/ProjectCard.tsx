import { ExternalLink, ArrowRight } from "lucide-react";
import TiltCard from "./TiltCard";
import { cn } from "../lib/ui";

export default function ProjectCard({ title, desc, href, tags }: { title: string; desc: string; href: string; tags: string[] }) {
  const isComing = href === "#";
  return (
    <div className="group">
      <TiltCard className="h-full">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-base font-semibold text-white">{title}</h3>
            <p className="mt-1 text-sm text-white/70">{desc}</p>
          </div>
          <a
            href={href}
            target={isComing ? undefined : "_blank"}
            rel={isComing ? undefined : "noreferrer"}
            className={cn(
              "inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold text-white",
              isComing ? "pointer-events-none opacity-50" : "hover:bg-white/10"
            )}
          >
            <span>{isComing ? "Soon" : "Open"}</span>
            {isComing ? <ArrowRight className="h-4 w-4" /> : <ExternalLink className="h-4 w-4" />}
          </a>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((t) => (
            <span key={t} className="rounded-full border border-white/10 bg-black/40 px-2.5 py-1 text-[11px] text-white/70">
              {t}
            </span>
          ))}
        </div>
      </TiltCard>
    </div>
  );
}