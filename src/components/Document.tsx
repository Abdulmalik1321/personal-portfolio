import type { Metadata } from "next";
import { contactLinks, content, type Lang } from "@/content";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/newsreader";
import "@fontsource/ibm-plex-sans-arabic/arabic-400.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-600.css";
import "@fontsource/yellowtail/latin-400.css";
import "../../app/globals.css";

const path = { en: "/", ar: "/ar" };
const locale = { en: "en_US", ar: "ar_SA" };

export function metadataFor(lang: Lang): Metadata {
  const { name, headline, description } = content[lang];
  const title = `${name} | ${headline}`;
  const images = [{ url: `${contactLinks.site}/share-${lang}.jpg`, width: 1200, height: 630, alt: title }];
  return {
    metadataBase: new URL(contactLinks.site),
    title,
    description,
    authors: [{ name, url: contactLinks.site }],
    alternates: { canonical: path[lang], languages: { ...path, "x-default": "/" } },
    openGraph: {
      type: "profile", url: path[lang], siteName: name, title, description, images,
      locale: locale[lang], alternateLocale: [lang === "ar" ? locale.en : locale.ar],
    },
    twitter: { card: "summary_large_image", title, description, images },
    formatDetection: { telephone: false },
  };
}

export function Document({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const t = content[lang];
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${contactLinks.site}/#person`,
    name: t.name,
    alternateName: content[lang === "ar" ? "en" : "ar"].name,
    description: t.description,
    jobTitle: t.headline,
    url: contactLinks.site + path[lang],
    email: `mailto:${contactLinks.email}`,
    telephone: contactLinks.phone,
    address: { "@type": "PostalAddress", addressLocality: "Riyadh", addressCountry: "SA" },
    worksFor: [
      { "@type": "GovernmentOrganization", name: t.jobs.momah.org },
      { "@type": "Organization", name: t.jobs.pioneers.org },
    ],
    alumniOf: { "@type": "CollegeOrUniversity", name: "Imam Mohammad Ibn Saud Islamic University" },
    knowsLanguage: ["ar", "en"],
    knowsAbout: t.skills.map(skill => skill.title),
    sameAs: [contactLinks.linkedin, contactLinks.github],
  };

  return (
    <html lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
        {children}
      </body>
    </html>
  );
}
