import Image from "next/image";
import Link from "next/link";
import { EMAIL, OFFICE_NAME, PHONE_DISPLAY, PHONE_TEL, SERVICES, whatsappLink } from "@/lib/contact";
import { PhoneIcon, WhatsAppIcon } from "./Icons";

export default function Footer() {
  return (
    <>
      <footer className="border-t border-white/10 bg-ink pb-28 pt-16 text-white/80 lg:pb-12">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <span className="rounded-lg bg-white p-1.5">
                <Image src="/moz.png" alt="" width={40} height={30} className="h-6 w-auto" />
              </span>
              <span className="text-xl font-semibold text-white">{OFFICE_NAME}</span>
            </div>
            <p className="mt-4 text-base leading-relaxed">
              משפט אזרחי, מעמד אישי, צוואות, ייפוי כוח מתמשך ונדל״ן. יחס אישי, מקצועיות ושקיפות.
            </p>
          </div>

          <nav aria-label="תחומי עיסוק">
            <h2 className="text-lg font-semibold text-white">תחומי עיסוק</h2>
            <ul className="mt-3 space-y-1.5 text-base">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link href="/#services" className="hover:text-white">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-lg font-semibold text-white">יצירת קשר</h2>
            <ul className="mt-3 space-y-1.5 text-base">
              <li>
                <a href={`tel:${PHONE_TEL}`} className="hover:text-white">
                  טלפון: <span dir="ltr">{PHONE_DISPLAY}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className="hover:text-white">
                  {EMAIL}
                </a>
              </li>
              <li>
                א׳–ה׳ <bdi dir="ltr">9:00–18:00</bdi>
              </li>
            </ul>
          </div>
        </div>

        <div className="mx-auto mt-12 flex max-w-6xl flex-col gap-3 border-t border-white/15 px-5 pt-6 text-sm sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {OFFICE_NAME}. כל הזכויות שמורות.</p>
          <p className="flex gap-5">
            <Link href="/accessibility" className="underline-offset-4 hover:text-white hover:underline">
              הצהרת נגישות
            </Link>
            <span>המידע באתר אינו מהווה ייעוץ משפטי.</span>
          </p>
        </div>
      </footer>

      {/* Mobile: always-visible call / WhatsApp bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-2 border-t border-line bg-paper/95 p-2.5 backdrop-blur lg:hidden">
        <a href={`tel:${PHONE_TEL}`} className="flex items-center justify-center gap-2 rounded-full bg-ink py-3.5 text-lg font-semibold text-white">
          <PhoneIcon />
          התקשרו
        </a>
        <a href={whatsappLink()} target="_blank" rel="noopener" className="flex items-center justify-center gap-2 rounded-full bg-wa py-3.5 text-lg font-semibold text-white">
          <WhatsAppIcon />
          וואטסאפ
        </a>
      </div>

      {/* Desktop: floating WhatsApp button */}
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener"
        aria-label="שליחת הודעת וואטסאפ"
        className="fixed bottom-6 left-6 z-50 hidden items-center gap-2 rounded-full bg-wa px-5 py-3.5 font-semibold text-white shadow-lg transition-transform hover:-translate-y-0.5 lg:inline-flex"
      >
        <WhatsAppIcon className="size-6" />
        דברו איתנו
      </a>
    </>
  );
}
