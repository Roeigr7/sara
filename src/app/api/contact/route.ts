import { NextRequest, NextResponse } from "next/server";
import { EMAIL } from "@/lib/contact";

/**
 * Lead intake.
 *
 * Sends the lead by e-mail through Resend when RESEND_API_KEY is set in Vercel
 * (optional: LEADS_TO for the inbox, LEADS_FROM for a verified sender).
 * Without it, it answers { delivered: false } and the browser hands the lead
 * over through WhatsApp instead, so no lead is ever silently dropped.
 */

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }

  const str = (k: string, max: number) => String(body[k] ?? "").trim().slice(0, max);
  const name = str("name", 120);
  const phone = str("phone", 30);
  const topic = str("topic", 80);
  const message = str("message", 3000);

  // Honeypot filled → pretend success, drop it.
  if (str("company", 200)) return NextResponse.json({ delivered: true });

  const digits = phone.replace(/\D/g, "");
  if (name.length < 2 || digits.length < 9 || digits.length > 12) {
    return NextResponse.json({ error: "Missing or invalid fields" }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    return NextResponse.json({ delivered: false });
  }

  const to = process.env.LEADS_TO || EMAIL;
  const from = process.env.LEADS_FROM || "אתר saralaw <onboarding@resend.dev>";
  const html = `
    <div dir="rtl" style="font-family:Arial,sans-serif;font-size:16px">
      <h2>פנייה חדשה מהאתר</h2>
      <p><b>שם:</b> ${esc(name)}</p>
      <p><b>טלפון:</b> <a href="tel:${esc(digits)}">${esc(phone)}</a></p>
      <p><b>נושא:</b> ${esc(topic || "לא צוין")}</p>
      <p><b>הודעה:</b><br>${esc(message || "-").replace(/\n/g, "<br>")}</p>
      <hr><small>${new Date().toLocaleString("he-IL", { timeZone: "Asia/Jerusalem" })}</small>
    </div>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to, subject: `פנייה חדשה מהאתר – ${name}`, html }),
    });
    if (!res.ok) {
      console.error("Resend error", res.status, await res.text());
      return NextResponse.json({ delivered: false });
    }
    return NextResponse.json({ delivered: true });
  } catch (err) {
    console.error("Contact form error:", err);
    return NextResponse.json({ delivered: false });
  }
}
