// src/lib/submitContact.ts
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "./firebase";

export type ContactPayload = {
  fullName: string;
  email: string;
  phone?: string;
  organisation?: string;
  location?: string;

  enquiryType: "Website" | "Web App / Dashboard" | "Nextcloud / Server" | "Support" | "Other";
  budget?: "Under R2,000" | "R2,000–R5,000" | "R5,000–R10,000" | "R10,000+" | "Not sure";
  timeline?: "ASAP" | "1–2 weeks" | "2–4 weeks" | "1–2 months" | "Flexible";

  message: string;

  // extras
  preferredContact?: "WhatsApp" | "Call" | "Email";
  bestTimeToReach?: string;

  // spam trap (should remain empty)
  website?: string;
};

const LS_KEY = "quantum_contact_last_submit_ms";

function canSubmitNow(minMs = 45_000) {
  const last = Number(localStorage.getItem(LS_KEY) || "0");
  const now = Date.now();
  return now - last >= minMs;
}

function markSubmitted() {
  localStorage.setItem(LS_KEY, String(Date.now()));
}

export async function submitContact(payload: ContactPayload) {
  // Honeypot: if filled, silently "succeed" (don’t tell bots)
  if (payload.website && payload.website.trim().length > 0) {
    return { ok: true as const, skipped: true as const };
  }

  if (!canSubmitNow()) {
    return {
      ok: false as const,
      error: "Please wait a moment before sending another enquiry.",
    };
  }

  // Basic validation (keep tight)
  if (!payload.fullName.trim()) return { ok: false as const, error: "Please enter your full name." };
  if (!payload.email.trim()) return { ok: false as const, error: "Please enter your email." };
  if (!payload.message.trim()) return { ok: false as const, error: "Please enter a message." };

  // Save to Firestore
  await addDoc(collection(db, "contact_submissions"), {
    ...payload,
    createdAt: serverTimestamp(),
    source: "Quantum",
    userAgent: navigator.userAgent,
    language: navigator.language,
  });

  markSubmitted();
  return { ok: true as const };
}