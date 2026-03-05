// src/pages/Contact.tsx
import { useMemo, useState, type FormEvent, type ReactNode } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertTriangle } from "lucide-react";

import PageHero from "../components/PageHero";
import Section from "../components/Section";
import { BRAND, CONTACT, PREMIUM_CARD } from "../data/quantum";
import { cn } from "../lib/ui";
import Seo from "../components/Seo";
import { SITE } from "../data/site";
import { trackEvent } from "../lib/analytics";
import { Helmet } from "react-helmet-async";

// ✅ Replace with your real Formspree endpoint
const FORMSPREE_ENDPOINT = "https://formspree.io/f/xwpvbkyl";

type EnquiryType = "Website" | "Web App / Dashboard" | "Nextcloud / Server" | "Support" | "Other";
type Budget = "Under R2,000" | "R2,000–R5,000" | "R5,000–R10,000" | "R10,000+" | "Not sure";
type Timeline = "ASAP" | "1–2 weeks" | "2–4 weeks" | "1–2 months" | "Flexible";
type PreferredContact = "WhatsApp" | "Call" | "Email";

type ContactPayload = {
  fullName: string;
  email: string;
  phone?: string;
  organisation?: string;
  location?: string;
  enquiryType: EnquiryType;
  budget?: Budget;
  timeline?: Timeline;
  preferredContact?: PreferredContact;
  bestTimeToReach?: string;
  message: string;
  website?: string; // honeypot
};

const ENQUIRY_TYPES: EnquiryType[] = ["Website", "Web App / Dashboard", "Nextcloud / Server", "Support", "Other"];
const BUDGETS: Budget[] = ["Under R2,000", "R2,000–R5,000", "R5,000–R10,000", "R10,000+", "Not sure"];
const TIMELINES: Timeline[] = ["ASAP", "1–2 weeks", "2–4 weeks", "1–2 months", "Flexible"];

export default function Contact() {
  const telHref = useMemo(() => `tel:${CONTACT.phone.split(" ").join("")}`, []);

  const [form, setForm] = useState<ContactPayload>({
    fullName: "",
    email: "",
    phone: "",
    organisation: "",
    location: CONTACT.location,
    enquiryType: "Website",
    budget: "Not sure",
    timeline: "Flexible",
    preferredContact: "WhatsApp",
    bestTimeToReach: "",
    message: "",
    website: "", // honeypot
  });

  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState<string>("");

  const update = <K extends keyof ContactPayload>(key: K, value: ContactPayload[K]) => {
    setForm((p) => ({ ...p, [key]: value }));
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError("");

    // ✅ Honeypot check (bots fill it)
    if (form.website && form.website.trim().length > 0) {
      setStatus("sent");
      setForm((p) => ({ ...p, message: "", website: "" }));
      return;
    }

    // Basic validation (HTML required already handles most)
    if (!form.fullName.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("error");
      setError("Please fill in your full name, email, and message.");
      return;
    }

    // ✅ Use FormData for Formspree (avoids CORS/preflight issues vs JSON)
    const fd = new FormData();

    // Standard-ish fields
    fd.append("name", form.fullName);
    fd.append("email", form.email);
    fd.append("_replyto", form.email);

    // Custom fields
    fd.append("fullName", form.fullName);
    fd.append("phone", form.phone || "");
    fd.append("organisation", form.organisation || "");
    fd.append("location", form.location || "");
    fd.append("enquiryType", form.enquiryType);
    fd.append("budget", form.budget || "");
    fd.append("timeline", form.timeline || "");
    fd.append("preferredContact", form.preferredContact || "");
    fd.append("bestTimeToReach", form.bestTimeToReach || "");
    fd.append("message", form.message);

    // Subject line in your email
    fd.append("_subject", `Quantum Enquiry — ${form.enquiryType} — ${form.fullName}`);

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          // Accept is fine (safe header). Do NOT set Content-Type with FormData.
          Accept: "application/json",
        },
        body: fd,
      });

      if (!res.ok) {
        let msg = "Something went wrong sending your message. Please try again.";
        try {
          const data = await res.json();
          if (data?.errors?.length) {
            msg = data.errors.map((x: { message?: string }) => x.message).filter(Boolean).join(" ");
          }
        } catch {
          // ignore
        }
        setStatus("error");
        setError(msg);
        return;
      }

      setStatus("sent");
      setForm((p) => ({
        ...p,
        message: "",
        website: "",
      }));
    } catch {
      setStatus("error");
      setError("Network error. Please check your connection and try again.");
    }
  }

  return (
    <>
      <Helmet>
        <title>Contact | Quantum</title>
        <meta
          name="description"
          content="Contact us for more about our services: quotes, deadlines, and more."
        />
        <link rel="canonical" href={`https://quantum-tec.web.app/contact`} />
      </Helmet>
      <Seo
        title="Contact — Quantum"
        description="Send an enquiry to Quantum. Clear scope, fast turnaround, secure handover."
        url={`${SITE.baseUrl}/contact`}
        image={`${SITE.baseUrl}${SITE.ogImage}`}
      />
      <PageHero
        kicker="Let’s build something"
        title="Contact Quantum"
        desc="Send an enquiry and we’ll get back to you. Clear scope, fast turnaround, secure handover."
        right={
          <a
            href={`mailto:${CONTACT.email}`}
            className="inline-flex items-center justify-center gap-2 rounded-3xl bg-white px-5 py-3 text-sm font-extrabold text-black hover:bg-white/90"
          >
            Email directly <Mail className="h-4 w-4" />
          </a>
        }
      />

      <Section>
        <div className="grid gap-4 md:grid-cols-12">
          {/* Left: details + trust */}
          <div className="md:col-span-4">
            <div className={cn("p-6", PREMIUM_CARD)}>
              <div className="text-sm font-semibold text-white">Fast contact</div>

              <div className="mt-4 space-y-4 text-sm text-white/75">
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 text-amber-200/90" />
                  <div>
                    <div className="text-white/60">Phone</div>
                    <a className="font-semibold text-white hover:underline" href={telHref}>
                      {CONTACT.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 text-amber-200/90" />
                  <div>
                    <div className="text-white/60">Email</div>
                    <a className="font-semibold text-white hover:underline" href={`mailto:${CONTACT.email}`}>
                      {CONTACT.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 text-amber-200/90" />
                  <div>
                    <div className="text-white/60">Location</div>
                    <div className="font-semibold text-white">{CONTACT.location}</div>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-3xl border border-white/10 bg-black/40 p-4">
                <div className="text-xs font-semibold text-white/70">What happens next</div>
                <div className="mt-2 grid gap-2 text-sm text-white/70">
                  {[
                    "We confirm your requirements (WhatsApp/call/email).",
                    "We propose a scope + starting price estimate.",
                    "We build, test, and hand over securely.",
                  ].map((t) => (
                    <div key={t} className="flex items-start gap-2">
                      <span className={cn("mt-2 h-1.5 w-1.5 rounded-full bg-gradient-to-r", BRAND.accent)} />
                      <span>{t}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div className="md:col-span-8">
            <div className={cn("p-6", PREMIUM_CARD)}>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold text-white">Send an enquiry</div>
                  <div className="mt-1 text-sm text-white/60">Fill in as much as you can — it helps us quote accurately.</div>
                </div>

                {status === "sent" ? (
                  <div className="inline-flex items-center gap-2 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 px-3 py-2 text-sm text-emerald-200">
                    <CheckCircle2 className="h-4 w-4" />
                    Sent
                  </div>
                ) : null}

                {status === "error" ? (
                  <div className="inline-flex items-center gap-2 rounded-2xl border border-red-400/30 bg-red-400/10 px-3 py-2 text-sm text-red-200">
                    <AlertTriangle className="h-4 w-4" />
                    Error
                  </div>
                ) : null}
              </div>

              {status === "error" && error ? (
                <div className="mt-4 rounded-2xl border border-red-400/20 bg-red-400/10 p-3 text-sm text-red-100">{error}</div>
              ) : null}

              <form onSubmit={onSubmit} className="mt-6 grid gap-4">
                {/* Honeypot (hidden) */}
                <div className="hidden">
                  <label className="text-xs text-white/60">Website</label>
                  <input
                    value={form.website || ""}
                    onChange={(e) => update("website", e.target.value)}
                    className="w-full rounded-2xl border border-white/10 bg-black/40 px-3 py-2 text-sm"
                    autoComplete="off"
                    tabIndex={-1}
                  />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <Field label="Full name *">
                    <input
                      value={form.fullName}
                      onChange={(e) => update("fullName", e.target.value)}
                      className={inputCls}
                      placeholder="Your name"
                      required
                    />
                  </Field>

                  <Field label="Email *">
                    <input
                      value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                      className={inputCls}
                      placeholder="you@email.com"
                      type="email"
                      required
                    />
                  </Field>

                  <Field label="Phone (optional)">
                    <input
                      value={form.phone || ""}
                      onChange={(e) => update("phone", e.target.value)}
                      className={inputCls}
                      placeholder="WhatsApp / Call number"
                    />
                  </Field>

                  <Field label="Organisation (optional)">
                    <input
                      value={form.organisation || ""}
                      onChange={(e) => update("organisation", e.target.value)}
                      className={inputCls}
                      placeholder="Company / NGO"
                    />
                  </Field>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  <Field label="Enquiry type">
                    <select value={form.enquiryType} onChange={(e) => update("enquiryType", e.target.value as EnquiryType)} className={inputCls}>
                      {ENQUIRY_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field label="Budget">
                    <select value={form.budget || "Not sure"} onChange={(e) => update("budget", e.target.value as Budget)} className={inputCls}>
                      {BUDGETS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field label="Timeline">
                    <select value={form.timeline || "Flexible"} onChange={(e) => update("timeline", e.target.value as Timeline)} className={inputCls}>
                      {TIMELINES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <Field label="Preferred contact">
                    <select
                      value={form.preferredContact || "WhatsApp"}
                      onChange={(e) => update("preferredContact", e.target.value as PreferredContact)}
                      className={inputCls}
                    >
                      <option value="WhatsApp">WhatsApp</option>
                      <option value="Call">Call</option>
                      <option value="Email">Email</option>
                    </select>
                  </Field>

                  <Field label="Best time to reach you (optional)">
                    <input
                      value={form.bestTimeToReach || ""}
                      onChange={(e) => update("bestTimeToReach", e.target.value)}
                      className={inputCls}
                      placeholder="e.g., After 5pm"
                    />
                  </Field>
                </div>

                <Field label="Message *">
                  <textarea
                    value={form.message}
                    onChange={(e) => update("message", e.target.value)}
                    className={cn(inputCls, "min-h-[140px] resize-y")}
                    placeholder="Tell us what you need, any links, and what success looks like."
                    required
                  />
                </Field>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="text-xs text-white/55">By sending this, you agree we can contact you about your enquiry.</div>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className={cn(
                      "inline-flex items-center justify-center gap-2 rounded-3xl bg-white px-5 py-3 text-sm font-extrabold text-black hover:bg-white/90",
                      status === "sending" ? "opacity-70 cursor-not-allowed" : ""
                    )}
                    onClick={() => trackEvent("Form Submitted", { enquiryType: form.enquiryType })}
                  >
                    {status === "sending" ? "Sending..." : "Send enquiry"}
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="grid gap-2">
      <span className="text-xs font-semibold text-white/60">{label}</span>
      {children}
    </label>
  );
}

const inputCls =
  "w-full rounded-2xl border border-white/10 bg-black/40 px-3 py-2 text-sm text-white outline-none placeholder:text-white/40 focus:border-amber-400/30";