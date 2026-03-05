import { MessageCircle } from "lucide-react";
import { CONTACT } from "../data/quantum";
import { cn } from "../lib/ui";
import { trackEvent } from "../lib/analytics";

function buildWaLink(text: string) {
  const t = encodeURIComponent(text);
  return `https://wa.me/${CONTACT.whatsapp}?text=${t}`;
}

export default function WhatsAppFloat({
  message = "Hi Quantum 👋 I’d like a quote. Here’s what I need:",
}: {
  message?: string;
}) {
  const href = buildWaLink(message);

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={cn(
        "fixed bottom-[88px] right-4 z-50 md:bottom-6 md:right-6",
        "inline-flex items-center gap-2 rounded-3xl px-4 py-3 text-sm font-extrabold",
        "bg-white text-black hover:bg-white/90",
        "shadow-[0_12px_30px_rgba(0,0,0,0.55)]"
      )}
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
      onClick={() => trackEvent("WhatsApp Click", { where: "Floating" })}
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}