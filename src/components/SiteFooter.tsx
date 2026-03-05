import { Mail, Phone, MapPin, Github, Linkedin } from "lucide-react";

type Props = {
  brandName: string;
  tagline: string;
  email: string;
  phone: string;
  location: string;
  github: string;
  linkedin: string;
  cardClassName: string;
};

export default function SiteFooter({
  brandName,
  tagline,
  email,
  phone,
  location,
  github,
  linkedin,
  cardClassName,
}: Props) {
  const telHref = `tel:${phone.replace(/\s+/g, "")}`;

  return (
    <footer className="w-full px-4 pb-24 pt-10 md:px-8 md:pb-10">
      <div className="mx-auto w-full max-w-[1400px]">
        <div className={`${cardClassName} p-6 md:p-8`}>
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="text-lg font-extrabold text-white">{brandName}</div>
              <div className="mt-1 text-sm text-white/70">{tagline}</div>
              <div className="mt-4 text-xs text-white/50">
                © {new Date().getFullYear()} {brandName}. All rights reserved.
              </div>
            </div>

            <div className="md:col-span-4">
              <div className="text-sm font-semibold text-white">Contact</div>
              <div className="mt-3 space-y-3 text-sm text-white/75">
                <a className="flex items-start gap-3 hover:underline" href={`mailto:${email}`}>
                  <Mail className="mt-0.5 h-4 w-4 text-amber-200/90" />
                  <span>{email}</span>
                </a>
                <a className="flex items-start gap-3 hover:underline" href={telHref}>
                  <Phone className="mt-0.5 h-4 w-4 text-amber-200/90" />
                  <span>{phone}</span>
                </a>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 text-amber-200/90" />
                  <span>{location}</span>
                </div>
              </div>
            </div>

            <div className="md:col-span-3">
              <div className="text-sm font-semibold text-white">Links</div>
              <div className="mt-3 flex flex-wrap gap-2">
                <a
                  href={github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-black/70 px-3 py-2 text-sm text-white hover:border-amber-400/45"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-black/70 px-3 py-2 text-sm text-white hover:border-amber-400/45"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
              </div>

              <div className="mt-4 text-xs text-white/55">
                For testimonials, case studies or general enquiries.
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}