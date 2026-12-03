import type { MetadataRoute } from "next";

/** Web app manifest; icons are used by browsers for bookmarks / home screen. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "עורכת דין שרה מיכל אדרי",
    short_name: "עו״ד שרה אדרי",
    description: "שירות משפטי מקצועי: צוואות, ייפוי כוח מתמשך, מעמד אישי, נדל״ן ומשפט אזרחי",
    lang: "he",
    dir: "rtl",
    start_url: "/",
    display: "browser",
    background_color: "#f8f5ef",
    theme_color: "#18222f",
    icons: [
      { src: "/icon-192.png", type: "image/png", sizes: "192x192", purpose: "any" },
      { src: "/icon-512.png", type: "image/png", sizes: "512x512", purpose: "any" },
      { src: "/icon-512.png", type: "image/png", sizes: "512x512", purpose: "maskable" },
    ],
  };
}
