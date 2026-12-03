import type { Metadata, Viewport } from "next";
import { Assistant, Frank_Ruhl_Libre } from "next/font/google";
import "./globals.css";
import { siteUrl } from "@/lib/site";
import { EMAIL, OFFICE_NAME, PHONE_TEL, SERVICES } from "@/lib/contact";

/** Google Search Console — keep this meta tag after verification (do not remove). */
const GOOGLE_SITE_VERIFICATION_DEFAULT =
  "TBEJ7dzmi2oJE8gDcEpX3bFVr166mlpO8XU28fY6EI8";
const fromEnv = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();
// Ignore empty or placeholder values (e.g. if Vercel env was set to the old template)
const googleSiteVerification =
  fromEnv &&
  fromEnv !== "your-google-site-verification-code" &&
  !fromEnv.startsWith("your-google-")
    ? fromEnv
    : GOOGLE_SITE_VERIFICATION_DEFAULT;

const body = Assistant({
  variable: "--font-body",
  subsets: ["hebrew", "latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

const display = Frank_Ruhl_Libre({
  variable: "--font-display",
  subsets: ["hebrew", "latin"],
  weight: ["500", "700"],
  display: "swap",
});

const TITLE = "עורכת דין שרה מיכל אדרי | צוואות, ייפוי כוח מתמשך ומעמד אישי";
const DESCRIPTION =
  "עורכת דין שרה מיכל אדרי: עריכת צוואות, ייפוי כוח מתמשך, מעמד אישי, נדל״ן ומשפט אזרחי. יחס אישי, הסברים ברורים וזמינות. לייעוץ: 050-6466711.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: TITLE,
    template: "%s | עורכת דין שרה מיכל אדרי",
  },
  description: DESCRIPTION,
  applicationName: OFFICE_NAME,
  authors: [{ name: OFFICE_NAME }],
  creator: OFFICE_NAME,
  publisher: OFFICE_NAME,
  formatDetection: { email: false, address: false, telephone: false },
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: siteUrl,
    siteName: OFFICE_NAME,
    locale: "he_IL",
    type: "website",
    images: [{ url: "/sara.jpg", width: 1125, height: 886, alt: "עורכת דין שרה מיכל אדרי במשרדה" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [`${siteUrl}/sara.jpg`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: { google: googleSiteVerification },
  // Tab / SERP icons: `app/icon.png` & `app/apple-icon.png` (same artwork as public/moz.png)
};

export const viewport: Viewport = {
  themeColor: "#18222f",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: OFFICE_NAME,
      inLanguage: "he-IL",
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": ["LegalService", "Attorney"],
      "@id": `${siteUrl}/#organization`,
      name: OFFICE_NAME,
      description: DESCRIPTION,
      url: siteUrl,
      image: `${siteUrl}/sara.jpg`,
      logo: `${siteUrl}/moz.png`,
      telephone: PHONE_TEL,
      email: EMAIL,
      address: { "@type": "PostalAddress", addressCountry: "IL" },
      areaServed: { "@type": "Country", name: "ישראל" },
      knowsLanguage: ["he"],
      priceRange: "$$",
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
          opens: "09:00",
          closes: "18:00",
        },
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: PHONE_TEL,
        contactType: "customer service",
        availableLanguage: ["Hebrew"],
      },
      founder: { "@id": `${siteUrl}/#person` },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "תחומי עיסוק",
        itemListElement: SERVICES.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.title, description: s.text },
        })),
      },
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "שרה מיכל אדרי",
      jobTitle: "עורכת דין",
      image: `${siteUrl}/sara.jpg`,
      worksFor: { "@id": `${siteUrl}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl" className={`${body.variable} ${display.variable}`}>
      <head>
        <meta name="msapplication-TileColor" content="#18222f" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body className="antialiased" suppressHydrationWarning={true}>
        <a href="#main" className="skip-link">
          דלג לתוכן הראשי
        </a>
        {children}
      </body>
    </html>
  );
}
