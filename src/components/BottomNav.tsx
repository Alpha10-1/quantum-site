import { Building2, Blocks, BadgeCheck, Rocket, Phone } from "lucide-react";
import { cn } from "../lib/ui";

export default function BottomNav({ active, onNav }: { active: string; onNav: (id: string) => void }) {
  const items = [
    { id: "home", label: "Home", icon: Building2 },
    { id: "departments", label: "Dept", icon: Blocks },
    { id: "services", label: "Services", icon: BadgeCheck },
    { id: "work", label: "Work", icon: Rocket },
    { id: "contact", label: "Contact", icon: Phone },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/10 bg-black/70 backdrop-blur md:hidden">
      <div className="grid grid-cols-5 gap-1 px-2 py-2">
        {items.map((it) => {
          const Icon = it.icon;
          const isActive = active === it.id;
          return (
            <button
              key={it.id}
              onClick={() => onNav(it.id)}
              className={cn(
                "flex flex-col items-center justify-center gap-1 rounded-2xl px-2 py-2 text-[11px]",
                isActive ? "bg-white/10 text-white" : "text-white/65 hover:bg-white/5 hover:text-white"
              )}
            >
              <Icon className={cn("h-5 w-5", isActive ? "text-white" : "text-white/70")} />
              <span>{it.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}