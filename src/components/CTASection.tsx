import { Mail, Phone, ArrowRight } from "lucide-react";

type Props = {
  title?: string;
  subtitle?: string;
  email: string;
  phone: string;
  className?: string;
  cardClassName: string; // pass your PREMIUM_CARD string
};

export default function CTASection({
  title = "Ready to start?",
  subtitle = "Tell us what you need — we’ll reply with a clear scope and a quote.",
  email,
  phone,
  className,
  cardClassName,
}: Props) {
  const telHref = `tel:${phone.replace(/\s+/g, "")}`;

  return (
    <div className={className}>
      <div className={`${cardClassName} p-6 md:p-8`}>
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-xl font-extrabold text-white md:text-2xl">{title}</h3>
            <p className="mt-2 max-w-2xl text-sm text-white/70 md:text-base">{subtitle}</p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={`mailto:${email}?subject=${encodeURIComponent("Quote request - Quantum")}`}
              className="inline-flex items-center justify-center gap-2 rounded-3xl bg-white px-5 py-3 text-sm font-extrabold text-black hover:bg-white/90"
            >
              <Mail className="h-4 w-4" />
              Email us
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href={telHref}
              className="inline-flex items-center justify-center gap-2 rounded-3xl border border-amber-400/30 bg-black/70 px-5 py-3 text-sm font-semibold text-white hover:border-amber-400/45 hover:bg-black/80"
            >
              <Phone className="h-4 w-4" />
              Call / WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}