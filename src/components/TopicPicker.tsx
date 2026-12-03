"use client";

import { useState } from "react";
import { PHONE_DISPLAY, PHONE_TEL, whatsappLink } from "@/lib/contact";
import { PhoneIcon, WhatsAppIcon } from "./Icons";

const TOPICS = [
  "צוואה",
  "ייפוי כוח מתמשך",
  "גירושין ומשפחה",
  "קנייה או מכירה של דירה",
  "תביעה או חוזה",
  "משהו אחר",
];

export default function TopicPicker() {
  const [topic, setTopic] = useState<string | null>(null);

  const waText =
    topic && topic !== "משהו אחר"
      ? `שלום עו״ד אדרי, אשמח לייעוץ בנושא ${topic}.`
      : "שלום עו״ד אדרי, אשמח לקבל ייעוץ ראשוני.";

  return (
    <div className="rounded-[1.5rem] bg-stone p-5 sm:p-7">
      <fieldset>
        <legend className="mb-4 text-xl font-semibold">במה אפשר לעזור לכם?</legend>
        <div className="flex flex-wrap gap-2.5">
          {TOPICS.map((t) => (
            <label key={t} className="cursor-pointer">
              <input
                type="radio"
                name="hero-topic"
                value={t}
                checked={topic === t}
                onChange={() => setTopic(t)}
                className="peer sr-only"
              />
              <span className="inline-block rounded-full border border-line bg-paper px-4 py-2.5 text-[1.05rem] transition-colors hover:border-olive peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-olive">
                {t}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <a
          href={whatsappLink(waText)}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-wa px-6 py-4 text-lg font-semibold text-white transition-colors hover:bg-[#146b3e]"
        >
          <WhatsAppIcon />
          {topic && topic !== "משהו אחר" ? "שלחו וואטסאפ על הנושא" : "שלחו וואטסאפ"}
        </a>
        <a
          href={`tel:${PHONE_TEL}`}
          className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-ink px-6 py-4 text-lg font-semibold text-white transition-colors hover:bg-olive"
        >
          <PhoneIcon />
          <span dir="ltr">{PHONE_DISPLAY}</span>
        </a>
      </div>
      <p className="mt-3 text-base text-muted">
        {topic ? "ההודעה בוואטסאפ תיפתח עם הנושא שבחרתם." : "בחרו נושא, וההודעה תיפתח מוכנה לשליחה."}
      </p>
    </div>
  );
}
