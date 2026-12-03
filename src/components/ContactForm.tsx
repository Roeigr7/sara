"use client";

import { useState } from "react";
import { SERVICES, whatsappLink } from "@/lib/contact";
import { CheckIcon } from "./Icons";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full rounded-xl border border-line bg-white px-4 py-3.5 text-lg text-ink placeholder:text-muted/70 transition-colors focus:border-brass focus:outline-none focus:ring-2 focus:ring-brass/30 aria-[invalid=true]:border-red-700";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      name: String(fd.get("name") || "").trim(),
      phone: String(fd.get("phone") || "").trim(),
      topic: String(fd.get("topic") || "").trim(),
      message: String(fd.get("message") || "").trim(),
      company: String(fd.get("company") || ""), // honeypot
    };

    const errs: Record<string, string> = {};
    if (data.name.length < 2) errs.name = "נא למלא שם";
    const digits = data.phone.replace(/\D/g, "");
    if (digits.length < 9 || digits.length > 12) errs.phone = "נא למלא מספר טלפון תקין";
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(Object.keys(errs)[0])?.focus();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error();
      if (json.delivered) {
        setStatus("sent");
        return;
      }
      // No mail service configured: hand the lead over through WhatsApp so it is never lost.
      const text = `שלום עו״ד אדרי, שמי ${data.name}.\nטלפון: ${data.phone}${
        data.topic ? `\nנושא: ${data.topic}` : ""
      }${data.message ? `\n${data.message}` : ""}`;
      window.location.href = whatsappLink(text);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="rounded-2xl border border-line bg-paper p-8 text-center">
        <span className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-brass-soft text-brass">
          <CheckIcon className="size-7" />
        </span>
        <p className="font-serif text-2xl font-bold">תודה, הפרטים התקבלו</p>
        <p className="mt-2 text-ink-soft">נחזור אליכם בהקדם האפשרי.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5" aria-describedby="form-note">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block font-semibold">
            שם מלא <span aria-hidden className="text-brass">*</span>
          </label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            required
            aria-required="true"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-err" : undefined}
            className={field}
          />
          {errors.name && (
            <p id="name-err" className="mt-1 text-base text-red-700">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block font-semibold">
            טלפון <span aria-hidden className="text-brass">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            dir="ltr"
            required
            aria-required="true"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-err" : undefined}
            className={`${field} text-right`}
          />
          {errors.phone && (
            <p id="phone-err" className="mt-1 text-base text-red-700">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="topic" className="mb-1.5 block font-semibold">
          במה אפשר לעזור?
        </label>
        <select id="topic" name="topic" className={field} defaultValue="">
          <option value="">בחרו נושא (לא חובה)</option>
          {SERVICES.map((s) => (
            <option key={s.id} value={s.title}>
              {s.title}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block font-semibold">
          כמה מילים על הפנייה <span className="font-normal text-muted">(לא חובה)</span>
        </label>
        <textarea id="message" name="message" rows={3} className={`${field} resize-y`} />
      </div>

      {/* Honeypot: hidden from people and screen readers, bots fill it */}
      <div aria-hidden className="hidden">
        <label htmlFor="company">חברה</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-full bg-ink px-8 py-4 text-lg font-bold text-white transition-colors hover:bg-navy disabled:opacity-70"
      >
        {status === "sending" ? "שולח…" : "שלחו ואחזור אליכם"}
      </button>

      <p id="form-note" className="text-center text-base text-muted">
        הפרטים נשמרים בסודיות ומשמשים רק לחזרה אליכם.
      </p>
      {status === "error" && (
        <p role="alert" className="text-center text-base text-red-700">
          משהו השתבש בשליחה. אפשר להתקשר או לשלוח וואטסאפ ונחזור אליכם.
        </p>
      )}
    </form>
  );
}
