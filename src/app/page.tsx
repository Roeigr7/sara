import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import { ArrowIcon, CheckIcon, ClockIcon, MailIcon, PhoneIcon, ServiceIcon, WhatsAppIcon } from "@/components/Icons";
import { EMAIL, FAQ, PHONE_DISPLAY, PHONE_TEL, SERVICES, whatsappLink } from "@/lib/contact";
import { siteUrl } from "@/lib/site";

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${siteUrl}/#faq`,
  mainEntity: FAQ.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const VALUES = [
  { t: "מקצועיות", d: "עבודה יסודית ומדויקת בכל מסמך ובכל הליך." },
  { t: "יחס אישי", d: "זמינות, הקשבה ותשומת לב לכל לקוח ולקוחה." },
  { t: "שקיפות", d: "יושר, אמינות והסבר ברור לאורך כל הדרך." },
  { t: "פתרון מותאם", d: "חשיבה יצירתית שמתחשבת בצרכים האישיים והמשפחתיים." },
];

const STEPS = [
  { t: "פונים אלינו", d: "בטלפון, בוואטסאפ או בטופס. מספרים בקצרה במה מדובר." },
  { t: "פגישת היכרות", d: "במשרד או בטלפון. עוברים יחד על המצב ועל האפשרויות." },
  { t: "טיפול וליווי", d: "מכינים את המסמכים ומלווים אתכם עד שהכול מסודר." },
];

const btnPrimary =
  "inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-ink px-7 py-4 text-lg font-bold text-white transition-colors hover:bg-navy";
const btnWa =
  "inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full border-2 border-wa bg-white px-7 py-3.5 text-lg font-bold text-wa transition-colors hover:bg-wa hover:text-white";

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`mb-4 flex items-center gap-3 text-base font-semibold tracking-wide ${light ? "text-brass-soft" : "text-brass"}`}>
      <span className="rule" aria-hidden />
      {children}
    </p>
  );
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <Header />

      <main id="main">
        {/* ── Hero ───────────────────────────────────────── */}
        <section aria-labelledby="hero-title" className="relative overflow-hidden">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-12 md:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-24">
            <div>
              <p className="rise mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-1.5 text-base text-ink-soft">
                <span className="size-2 rounded-full bg-brass" aria-hidden />
                משפט אזרחי · מעמד אישי · צוואות · נדל״ן
              </p>
              <h1 id="hero-title" className="rise-2 font-serif text-[2.6rem] font-bold leading-[1.15] text-ink sm:text-5xl lg:text-[3.6rem]">
                עורכת דין
                <br />
                שרה מיכל אדרי
              </h1>
              <p className="rise-3 mt-6 max-w-xl text-xl leading-relaxed text-ink-soft">
                ליווי משפטי אישי וסבלני בעריכת צוואות, ייפוי כוח מתמשך, דיני משפחה ועסקאות נדל״ן. מסבירה כל צעד בשפה
                פשוטה, כדי שתדעו בדיוק איפה אתם עומדים.
              </p>

              <div className="rise-3 mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={`tel:${PHONE_TEL}`} className={btnPrimary}>
                  <PhoneIcon />
                  התקשרו: <span dir="ltr">{PHONE_DISPLAY}</span>
                </a>
                <a href={whatsappLink()} target="_blank" rel="noopener" className={btnWa}>
                  <WhatsAppIcon />
                  שלחו וואטסאפ
                </a>
              </div>

              <ul className="mt-8 grid gap-2.5 text-ink-soft sm:grid-cols-2">
                {["יחס אישי ודיסקרטי", "הסברים בשפה פשוטה", "פגישות במשרד או בטלפון", "זמינות גם בוואטסאפ"].map((t) => (
                  <li key={t} className="flex items-center gap-2.5">
                    <CheckIcon className="size-5 shrink-0 text-brass" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <figure className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div className="absolute -inset-3 -z-10 hidden sm:block translate-x-4 translate-y-4 rounded-[2rem] border border-brass/40" aria-hidden />
              <Image
                src="/sara.jpg"
                alt="עורכת הדין שרה מיכל אדרי יושבת ליד שולחן העבודה במשרדה"
                width={1125}
                height={886}
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 1024px) 520px, (min-width: 640px) 448px, 92vw"
                className="aspect-[5/4] w-full rounded-[1.75rem] object-cover shadow-[0_30px_60px_-30px_rgba(24,34,47,0.45)]"
              />
              <figcaption className="absolute -bottom-6 start-6 rounded-2xl border border-line bg-paper px-5 py-3 shadow-lg">
                <span className="block font-serif text-lg font-bold">יחס אישי לכל לקוח</span>
                <span className="block text-base text-muted">עורכת הדין מלווה אתכם בעצמה</span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* ── About ──────────────────────────────────────── */}
        <section id="about" aria-labelledby="about-title" className="border-y border-line bg-paper py-20 lg:py-28">
          <div className="mx-auto grid max-w-6xl gap-14 px-5 lg:grid-cols-2 lg:gap-20">
            <div>
              <Eyebrow>אודות</Eyebrow>
              <h2 id="about-title" className="font-serif text-4xl font-bold leading-tight lg:text-[2.75rem]">
                ניסיון, יסודיות
                <br />
                ויחס חם לכל לקוח
              </h2>
              <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-soft">
                <p>
                  עורכת הדין שרה מיכל אדרי בעלת ניסיון של שנים רבות בתחומי המשפט האזרחי והמשפחתי, ומתמחה בטיפול בתיקים
                  מורכבים בגישה אישית ובסבלנות.
                </p>
                <p>
                  היא מאמינה בפתרונות משפטיים יצירתיים, השומרים על האינטרסים של הלקוח ומתחשבים בצרכיו האישיים והמשפחתיים.
                  החלטות משפטיות הן לעיתים גם החלטות רגשיות, ולכן כל לקוח מקבל זמן, הקשבה והסבר מלא.
                </p>
              </div>
              <blockquote className="mt-10 border-s-2 border-brass ps-5">
                <p className="font-serif text-xl leading-relaxed text-ink">
                  ״עושה שלום במרומיו, הוא ברחמיו יעשה שלום עלינו ועל כל עמו ישראל ואמרו אמן״
                </p>
                <footer className="mt-2 text-base text-muted">(איוב כ״ה)</footer>
              </blockquote>
            </div>

            <div>
              <h3 className="sr-only">הערכים שלנו</h3>
              <ul className="grid gap-4 sm:grid-cols-2">
                {VALUES.map((v, i) => (
                  <li key={v.t} className="rounded-2xl border border-line bg-ivory p-6">
                    <span className="font-serif text-3xl font-bold text-brass" aria-hidden>
                      0{i + 1}
                    </span>
                    <p className="mt-2 text-xl font-bold">{v.t}</p>
                    <p className="mt-1 text-ink-soft">{v.d}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ── Services ───────────────────────────────────── */}
        <section id="services" aria-labelledby="services-title" className="py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <div className="max-w-2xl">
              <Eyebrow>תחומי עיסוק</Eyebrow>
              <h2 id="services-title" className="font-serif text-4xl font-bold leading-tight lg:text-[2.75rem]">
                שירותים משפטיים לכל שלב בחיים
              </h2>
              <p className="mt-4 text-lg text-ink-soft">מתכנון מסודר של העתיד ועד ליווי בעסקה או בהליך. בחרו תחום ונדבר.</p>
            </div>

            <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((s) => (
                <li key={s.id} className="group flex flex-col rounded-2xl border border-line bg-paper p-7 transition-shadow hover:shadow-[0_20px_40px_-24px_rgba(24,34,47,0.35)]">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-brass-soft text-brass">
                    <ServiceIcon id={s.id} />
                  </span>
                  <h3 className="mt-5 font-serif text-2xl font-bold">{s.title}</h3>
                  <p className="mt-2 flex-1 text-ink-soft">{s.text}</p>
                  <a
                    href={whatsappLink(`שלום עו״ד אדרי, אשמח לייעוץ בנושא ${s.title}.`)}
                    target="_blank"
                    rel="noopener"
                    className="mt-5 inline-flex items-center gap-2 font-semibold text-brass underline-offset-4 hover:underline"
                  >
                    לייעוץ בנושא {s.short}
                    <ArrowIcon className="size-4 transition-transform group-hover:-translate-x-1" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── CTA band ───────────────────────────────────── */}
        <section aria-labelledby="cta-title" className="bg-ink text-white">
          <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-5 py-16 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 id="cta-title" className="font-serif text-3xl font-bold leading-snug lg:text-4xl">
                רוצים לסדר צוואה או ייפוי כוח מתמשך?
              </h2>
              <p className="mt-3 text-lg text-white/80">שיחה אחת עושה סדר. ספרו לנו במה מדובר ונחזור אליכם בהקדם.</p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a href={`tel:${PHONE_TEL}`} className="inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-7 py-4 text-lg font-bold text-ink transition-colors hover:bg-brass-soft">
                <PhoneIcon />
                <span dir="ltr">{PHONE_DISPLAY}</span>
              </a>
              <a href={whatsappLink()} target="_blank" rel="noopener" className="inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-white/70 px-7 py-3.5 text-lg font-bold text-white transition-colors hover:bg-white/10">
                <WhatsAppIcon />
                וואטסאפ
              </a>
            </div>
          </div>
        </section>

        {/* ── Process ────────────────────────────────────── */}
        <section id="process" aria-labelledby="process-title" className="py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <Eyebrow>איך זה עובד</Eyebrow>
            <h2 id="process-title" className="font-serif text-4xl font-bold leading-tight lg:text-[2.75rem]">
              שלושה צעדים פשוטים
            </h2>
            <ol className="mt-12 grid gap-8 md:grid-cols-3">
              {STEPS.map((s, i) => (
                <li key={s.t} className="relative border-t-2 border-line pt-7">
                  <span className="absolute -top-[2px] start-0 h-[2px] w-16 bg-brass" aria-hidden />
                  <span className="font-serif text-5xl font-bold text-brass">{i + 1}</span>
                  <h3 className="mt-3 text-2xl font-bold">{s.t}</h3>
                  <p className="mt-2 text-ink-soft">{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── FAQ ────────────────────────────────────────── */}
        <section id="faq" aria-labelledby="faq-title" className="border-y border-line bg-paper py-20 lg:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <Eyebrow>שאלות נפוצות</Eyebrow>
              <h2 id="faq-title" className="font-serif text-4xl font-bold leading-tight lg:text-[2.75rem]">
                תשובות לשאלות ששואלים אותנו
              </h2>
              <p className="mt-4 text-lg text-ink-soft">לא מצאתם תשובה? אפשר פשוט לשאול.</p>
              <a href={whatsappLink("שלום עו״ד אדרי, יש לי שאלה:")} target="_blank" rel="noopener" className={`${btnWa} mt-6`}>
                <WhatsAppIcon />
                שאלו בוואטסאפ
              </a>
            </div>
            <div className="divide-y divide-line border-y border-line">
              {FAQ.map((f) => (
                <details key={f.q} className="group py-1">
                  <summary className="flex items-center justify-between gap-6 py-5 text-xl font-bold">
                    {f.q}
                    <span className="faq-icon flex size-9 shrink-0 items-center justify-center rounded-full border border-line text-brass transition-transform" aria-hidden>
                      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </summary>
                  <p className="pb-6 text-lg leading-relaxed text-ink-soft">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── Contact ────────────────────────────────────── */}
        <section id="contact" aria-labelledby="contact-title" className="py-20 lg:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <Eyebrow>צור קשר</Eyebrow>
              <h2 id="contact-title" className="font-serif text-4xl font-bold leading-tight lg:text-[2.75rem]">
                נשמח לשמוע מכם
              </h2>
              <p className="mt-4 text-lg text-ink-soft">
                השאירו פרטים ונחזור אליכם, או צרו קשר ישירות. הפגישות מתקיימות במשרד או בשיחה טלפונית.
              </p>

              <ul className="mt-8 space-y-3">
                <li>
                  <a href={`tel:${PHONE_TEL}`} className="flex items-center gap-4 rounded-2xl border border-line bg-paper p-5 transition-colors hover:border-brass">
                    <span className="flex size-11 items-center justify-center rounded-full bg-ink text-white"><PhoneIcon /></span>
                    <span>
                      <span className="block text-base text-muted">טלפון</span>
                      <span dir="ltr" className="block text-xl font-bold">{PHONE_DISPLAY}</span>
                    </span>
                  </a>
                </li>
                <li>
                  <a href={whatsappLink()} target="_blank" rel="noopener" className="flex items-center gap-4 rounded-2xl border border-line bg-paper p-5 transition-colors hover:border-wa">
                    <span className="flex size-11 items-center justify-center rounded-full bg-wa text-white"><WhatsAppIcon /></span>
                    <span>
                      <span className="block text-base text-muted">וואטסאפ</span>
                      <span className="block text-xl font-bold">שלחו הודעה</span>
                    </span>
                  </a>
                </li>
                <li>
                  <a href={`mailto:${EMAIL}`} className="flex items-center gap-4 rounded-2xl border border-line bg-paper p-5 transition-colors hover:border-brass">
                    <span className="flex size-11 items-center justify-center rounded-full bg-brass-soft text-brass"><MailIcon /></span>
                    <span className="min-w-0">
                      <span className="block text-base text-muted">דוא״ל</span>
                      <span dir="ltr" className="block truncate text-lg font-bold">{EMAIL}</span>
                    </span>
                  </a>
                </li>
              </ul>

              <div className="mt-8 rounded-2xl border border-line p-6">
                <h3 className="flex items-center gap-2 text-xl font-bold">
                  <ClockIcon className="size-5 text-brass" />
                  שעות פעילות
                </h3>
                <dl className="mt-4 space-y-2 text-lg">
                  <div className="flex justify-between gap-4"><dt className="text-ink-soft">א׳ – ה׳</dt><dd className="font-semibold">9:00 – 18:00</dd></div>
                  <div className="flex justify-between gap-4"><dt className="text-ink-soft">יום ו׳</dt><dd className="font-semibold">בתיאום מראש</dd></div>
                  <div className="flex justify-between gap-4"><dt className="text-ink-soft">שבת</dt><dd className="font-semibold">סגור</dd></div>
                </dl>
              </div>
            </div>

            <div className="rounded-[1.75rem] border border-line bg-paper p-6 shadow-[0_30px_60px_-40px_rgba(24,34,47,0.4)] sm:p-10">
              <h3 className="font-serif text-2xl font-bold">השאירו פרטים</h3>
              <p className="mb-7 mt-1 text-ink-soft">רק שם וטלפון, וחוזרים אליכם.</p>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
