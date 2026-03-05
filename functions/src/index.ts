import * as functions from "firebase-functions/v2";
import * as admin from "firebase-admin";
import nodemailer from "nodemailer";

admin.initializeApp();

const TO_EMAIL = process.env.TO_EMAIL || "lubisialpha@gmail.com";
const FROM_EMAIL = process.env.FROM_EMAIL || "Quantum <no-reply@Quantum>";
const SMTP_HOST = process.env.SMTP_HOST || "";
const SMTP_PORT = Number(process.env.SMTP_PORT || "587");
const SMTP_USER = process.env.SMTP_USER || "";
const SMTP_PASS = process.env.SMTP_PASS || "";

function requireEnv(name: string, value: string) {
  if (!value) throw new Error(`Missing env: ${name}`);
}

export const onContactSubmission = functions.firestore.onDocumentCreated(
  "contact_submissions/{docId}",
  async (event) => {
    const data = event.data?.data() as any;
    if (!data) return;

    // Basic server-side spam guard (honeypot)
    if (data.website && String(data.website).trim().length > 0) return;

    requireEnv("SMTP_HOST", SMTP_HOST);
    requireEnv("SMTP_USER", SMTP_USER);
    requireEnv("SMTP_PASS", SMTP_PASS);

    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: SMTP_PORT,
      secure: SMTP_PORT === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });

    const subject = `New Quantum enquiry: ${data.enquiryType || "Contact"}`;
    const text = [
      `Name: ${data.fullName || ""}`,
      `Email: ${data.email || ""}`,
      `Phone: ${data.phone || ""}`,
      `Organisation: ${data.organisation || ""}`,
      `Location: ${data.location || ""}`,
      `Type: ${data.enquiryType || ""}`,
      `Budget: ${data.budget || ""}`,
      `Timeline: ${data.timeline || ""}`,
      `Preferred: ${data.preferredContact || ""}`,
      `Best time: ${data.bestTimeToReach || ""}`,
      "",
      `Message:`,
      `${data.message || ""}`,
      "",
      `Doc ID: ${event.params.docId}`,
    ].join("\n");

    await transporter.sendMail({
      from: FROM_EMAIL,
      to: TO_EMAIL,
      subject,
      text,
      replyTo: data.email || undefined,
    });
  }
);