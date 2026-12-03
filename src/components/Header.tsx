"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/contact";
import { PhoneIcon } from "./Icons";

const NAV = [
  { href: "/#about", label: "אודות" },
  { href: "/#services", label: "תחומי עיסוק" },
  { href: "/#process", label: "איך זה עובד" },
  { href: "/#faq", label: "שאלות נפוצות" },
  { href: "/#contact", label: "צור קשר" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ivory/90 backdrop-blur supports-[backdrop-filter]:bg-ivory/80">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-5">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/moz.png" alt="" width={44} height={33} className="h-8 w-auto" />
          <span className="leading-tight">
            <span className="block font-serif text-lg font-bold text-ink">שרה מיכל אדרי</span>
            <span className="block text-sm text-muted">עורכת דין</span>
          </span>
        </Link>

        <nav aria-label="ניווט ראשי" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-[1.02rem] text-ink-soft">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="py-2 transition-colors hover:text-brass">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${PHONE_TEL}`}
            className="hidden items-center gap-2 rounded-full bg-ink px-5 py-2.5 font-semibold text-white transition-colors hover:bg-navy sm:inline-flex"
          >
            <PhoneIcon className="size-4" />
            <span dir="ltr">{PHONE_DISPLAY}</span>
          </a>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border border-line text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "סגירת תפריט" : "פתיחת תפריט"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="ניווט ראשי" className="border-t border-line bg-paper lg:hidden">
          <ul className="mx-auto max-w-6xl px-5 py-3">
            {NAV.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-line/70 py-3.5 text-lg text-ink last:border-0"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
