import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { EMAIL, PHONE_DISPLAY, PHONE_TEL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "הצהרת נגישות",
  description: "הצהרת הנגישות של אתר עורכת דין שרה מיכל אדרי: התאמות הנגישות באתר ודרכי פנייה בנושא נגישות.",
  alternates: { canonical: "/accessibility" },
};

export default function AccessibilityPage() {
  return (
    <>
      <Header />
      <main id="main" className="mx-auto max-w-3xl px-5 py-16 lg:py-24">
        <h1 className="font-serif text-4xl font-bold lg:text-5xl">הצהרת נגישות</h1>
        <div className="mt-8 space-y-6 text-lg leading-relaxed text-ink-soft [&_h2]:mt-10 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-ink">
          <p>
            אנו רואים חשיבות רבה במתן שירות שוויוני לכל הפונים, ובכלל זה לאנשים עם מוגבלות ולאנשים מבוגרים. האתר נבנה
            בהתאם לתקן הישראלי ת״י 5568, המבוסס על הנחיות WCAG 2.1 ברמה AA, ככל שניתן.
          </p>

          <h2>התאמות שבוצעו באתר</h2>
          <ul className="list-disc space-y-2 ps-6">
            <li>מבנה כותרות היררכי ותגיות מתאימות לניווט עם קורא מסך.</li>
            <li>אפשרות לניווט מלא באמצעות המקלדת, עם סימון ברור של הרכיב הפעיל.</li>
            <li>קישור ״דלג לתוכן הראשי״ בראש כל עמוד.</li>
            <li>גודל טקסט נוח לקריאה וניגודיות צבעים גבוהה.</li>
            <li>טקסט חלופי לתמונות, ותוויות ברורות לכל שדות הטופס.</li>
            <li>תמיכה בהגדלת טקסט בדפדפן עד 200% ללא אובדן תוכן.</li>
            <li>כיבוד הגדרת ״הפחתת תנועה״ של מערכת ההפעלה.</li>
          </ul>

          <h2>נתקלתם בבעיה?</h2>
          <p>
            אם נתקלתם ברכיב שאינו נגיש או בקושי כלשהו בגלישה באתר, נשמח שתעדכנו אותנו ונפעל לתקן זאת בהקדם. אפשר לפנות
            בטלפון{" "}
            <a href={`tel:${PHONE_TEL}`} className="font-semibold text-ink underline underline-offset-4">
              <span dir="ltr">{PHONE_DISPLAY}</span>
            </a>{" "}
            או בדוא״ל{" "}
            <a href={`mailto:${EMAIL}`} className="font-semibold text-ink underline underline-offset-4">
              {EMAIL}
            </a>
            .
          </p>
          <p className="text-base text-muted">ההצהרה עודכנה בדצמבר 2026.</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
