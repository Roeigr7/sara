import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import TopicPicker from "@/components/TopicPicker";
import { ClockIcon, MailIcon, PhoneIcon, ServiceIcon, WhatsAppIcon } from "@/components/Icons";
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
  { t: "פונים", d: "בטלפון, בוואטסאפ או בטופס. מספרים בקצרה במה מדובר." },
  { t: "נפגשים", d: "במשרד או בטלפון. עוברים יחד על המצב ועל האפשרויות." },
  { t: "מסדרים", d: "מכינים את המסמכים ומלווים אתכם עד שהכול סגור." },
];

const featured = SERVICES.filter((s) => s.id === "wills" || s.id === "poa");
const others = SERVICES.filter((s) => s.id !== "wills" && s.id !== "poa");

const h2 = "text-[2rem] leading-tight sm:text-[2.6rem]";

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <Header />

      <main id="main">
        {/* Hero: who she is, and an immediate way to reach her about the right topic */}
        <section aria-labelledby="hero-title">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 pt-10 md:pt-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:pb-24">
            <div className="flex flex-col justify-center">
              <h1 id="hero-title" className="text-[2.75rem] leading-[1.08] sm:text-6xl lg:text-[4.4rem]">
                עורכת דין
                <br />
                שרה מיכל אדרי
              </h1>
              <p className="mt-6 max-w-[34rem] text-xl leading-relaxed text-muted sm:text-[1.35rem]">
                צוואות, ייפוי כוח מתמשך, ענייני משפחה ונדל״ן. ליווי אישי וסבלני, עם הסבר ברור בכל שלב.
              </p>
              <div className="mt-9">
                <TopicPicker />
              </div>
            </div>

            <div className="relative">
              <Image
                src="/sara.jpg"
                alt="עורכת הדין שרה מיכל אדרי יושבת ליד שולחן העבודה במשרדה"
                width={1125}
                height={886}
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 1024px) 480px, 92vw"
                className="aspect-[4/3] w-full rounded-[1.75rem] object-cover object-[60%_30%] lg:aspect-[4/5] lg:h-full"
              />
              <div className="absolute bottom-4 start-4 flex items-center gap-2 rounded-full bg-paper/95 px-4 py-2 text-base shadow-sm">
                <span className="size-2.5 rounded-full bg-wa" aria-hidden />
                פגישות במשרד או בטלפון
              </div>
            </div>
          </div>
        </section>

        {/* Practical facts in one quiet row */}
        <section aria-label="פרטים שימושיים" className="border-y border-line">
          <ul className="mx-auto grid max-w-6xl gap-y-4 px-5 py-6 text-lg sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-3">
            <li className="flex items-center gap-3">
              <ClockIcon className="size-6 shrink-0 text-olive" />
              <span>
                א׳–ה׳ <bdi dir="ltr">9:00–18:00</bdi>, ו׳ בתיאום
              </span>
            </li>
            <li className="flex items-center gap-3">
              <PhoneIcon className="size-6 shrink-0 text-olive" />
              <a href={`tel:${PHONE_TEL}`} className="underline-offset-4 hover:underline">
                <span dir="ltr">{PHONE_DISPLAY}</span>
              </a>
            </li>
            <li className="flex items-center gap-3">
              <MailIcon className="size-6 shrink-0 text-olive" />
              <a href={`mailto:${EMAIL}`} dir="ltr" className="truncate underline-offset-4 hover:underline">
                {EMAIL}
              </a>
            </li>
          </ul>
        </section>

        {/* Services: the two most requested lead, the rest follow as a list */}
        <section id="services" aria-labelledby="services-title" className="py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <h2 id="services-title" className={h2}>
              תחומי עיסוק
            </h2>
            <p className="mt-3 max-w-2xl text-lg text-muted">מתכנון מסודר של העתיד ועד ליווי בעסקה או בהליך.</p>

            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {featured.map((s) => (
                <article key={s.id} className="flex flex-col rounded-[1.5rem] bg-sage p-7 sm:p-9">
                  <ServiceIcon id={s.id} className="size-9 text-olive" />
                  <h3 className="mt-5 text-[1.75rem] leading-snug">{s.title}</h3>
                  <p className="mt-3 flex-1 text-lg leading-relaxed text-ink/85">{s.text}</p>
                  <a
                    href={whatsappLink(`שלום עו״ד אדרי, אשמח לייעוץ בנושא ${s.title}.`)}
                    target="_blank"
                    rel="noopener"
                    className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-ink px-5 py-3 font-semibold text-white transition-colors hover:bg-olive"
                  >
                    <WhatsAppIcon className="size-5" />
                    לשאלה על {s.short}
                  </a>
                </article>
              ))}
            </div>

            <ul className="mt-12 grid gap-x-12 md:grid-cols-2">
              {others.map((s) => (
                <li key={s.id} className="flex gap-5 border-t border-line py-7">
                  <ServiceIcon id={s.id} className="mt-1 size-7 shrink-0 text-olive" />
                  <div>
                    <h3 className="text-[1.4rem]">{s.title}</h3>
                    <p className="mt-1.5 text-ink/80">{s.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* About */}
        <section id="about" aria-labelledby="about-title" className="bg-stone py-20 lg:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
            <div>
              <h2 id="about-title" className={h2}>
                ניסיון, יסודיות ויחס חם
              </h2>
              <div className="mt-6 max-w-[38rem] space-y-4 text-lg leading-relaxed text-ink/85">
                <p>
                  עורכת הדין שרה מיכל אדרי בעלת ניסיון של שנים רבות בתחומי המשפט האזרחי והמשפחתי, ומתמחה בטיפול בתיקים
                  מורכבים בגישה אישית ובסבלנות.
                </p>
                <p>
                  היא מאמינה בפתרונות משפטיים יצירתיים, השומרים על האינטרסים של הלקוח ומתחשבים בצרכיו האישיים והמשפחתיים.
                  החלטות משפטיות הן לעיתים גם החלטות רגשיות, ולכן כל לקוח מקבל זמן, הקשבה והסבר מלא.
                </p>
              </div>
              <dl className="mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-2">
                {VALUES.map((v) => (
                  <div key={v.t} className="border-s-2 border-olive ps-4">
                    <dt className="text-xl font-semibold">{v.t}</dt>
                    <dd className="mt-1 text-ink/80">{v.d}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <figure className="self-center rounded-[1.5rem] bg-ink p-8 text-white sm:p-10">
              <Image src="/moz.png" alt="" width={72} height={54} className="h-12 w-auto rounded-md bg-white p-1.5" />
              <blockquote className="mt-6 text-[1.6rem] font-medium leading-snug sm:text-[1.85rem]">
                עושה שלום במרומיו, הוא ברחמיו יעשה שלום עלינו ועל כל עמו ישראל ואמרו אמן
              </blockquote>
              <figcaption className="mt-4 text-white/70">איוב כ״ה</figcaption>
            </figure>
          </div>
        </section>

        {/* Process: a real sequence, so numbers belong here */}
        <section id="process" aria-labelledby="process-title" className="py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <h2 id="process-title" className={h2}>
              איך זה עובד
            </h2>
            <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
              {STEPS.map((s, i) => (
                <li key={s.t}>
                  <div className="flex items-center gap-4">
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-ink text-xl font-semibold text-white">
                      {i + 1}
                    </span>
                    <span className="h-px flex-1 bg-line" aria-hidden />
                  </div>
                  <h3 className="mt-5 text-2xl">{s.t}</h3>
                  <p className="mt-2 text-ink/80">{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" aria-labelledby="faq-title" className="border-t border-line py-20 lg:py-28">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <div>
              <h2 id="faq-title" className={h2}>
                שאלות נפוצות
              </h2>
              <p className="mt-3 text-lg text-muted">לא מצאתם תשובה? אפשר פשוט לשאול.</p>
              <a
                href={whatsappLink("שלום עו״ד אדרי, יש לי שאלה:")}
                target="_blank"
                rel="noopener"
                className="mt-6 inline-flex items-center gap-2.5 rounded-full border-2 border-wa px-6 py-3 text-lg font-semibold text-wa transition-colors hover:bg-wa hover:text-white"
              >
                <WhatsAppIcon />
                שאלו בוואטסאפ
              </a>
            </div>
            <div className="border-b border-line">
              {FAQ.map((f) => (
                <details key={f.q} className="border-t border-line">
                  <summary className="flex items-center justify-between gap-6 py-6 text-xl font-semibold">
                    {f.q}
                    <span className="faq-icon flex size-10 shrink-0 items-center justify-center rounded-full bg-stone text-ink transition-transform" aria-hidden>
                      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </summary>
                  <p className="max-w-[44rem] pb-7 text-lg leading-relaxed text-ink/85">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" aria-labelledby="contact-title" className="bg-ink py-20 text-white lg:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <h2 id="contact-title" className={h2}>
                נשמח לשמוע מכם
              </h2>
              <p className="mt-4 max-w-md text-lg text-white/80">
                השאירו שם וטלפון ונחזור אליכם, או צרו קשר ישירות.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <a href={`tel:${PHONE_TEL}`} className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-white px-6 py-4 text-lg font-semibold text-ink transition-colors hover:bg-sage">
                  <PhoneIcon />
                  <span dir="ltr">{PHONE_DISPLAY}</span>
                </a>
                <a href={whatsappLink()} target="_blank" rel="noopener" className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-wa px-6 py-4 text-lg font-semibold text-white transition-colors hover:bg-[#146b3e]">
                  <WhatsAppIcon />
                  וואטסאפ
                </a>
              </div>
              <dl className="mt-10 space-y-2 text-lg">
                <div className="flex max-w-xs justify-between gap-4"><dt className="text-white/70">א׳–ה׳</dt><dd dir="ltr">9:00–18:00</dd></div>
                <div className="flex max-w-xs justify-between gap-4"><dt className="text-white/70">יום ו׳</dt><dd>בתיאום מראש</dd></div>
                <div className="flex max-w-xs justify-between gap-4"><dt className="text-white/70">שבת</dt><dd>סגור</dd></div>
              </dl>
            </div>

            <div className="rounded-[1.5rem] bg-paper p-6 text-ink sm:p-10">
              <h3 className="text-2xl">השאירו פרטים</h3>
              <p className="mb-7 mt-1 text-muted">נחזור אליכם בהקדם האפשרי.</p>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
