import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { LOCALES, OG_LOCALE, getContent, isLocale, type Locale } from "@/lib/i18n";
import { mono, poppins, tajawal } from "@/lib/fonts";
import { Providers } from "@/components/Providers";
import { SITE_URL } from "@/lib/site";
import "../globals.css";

export const dynamicParams = false;
export const generateStaticParams = () => LOCALES.map((lang) => ({ lang }));

export const viewport: Viewport = { themeColor: "#f4f3ee", width: "device-width", initialScale: 1 };

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const m = getContent(lang).meta;
  return {
    metadataBase: new URL(SITE_URL),
    title: m.title,
    description: m.desc,
    robots: { index: true, follow: true },
    alternates: {
      canonical: `/${lang}/`,
      languages: { en: "/en/", fr: "/fr/", ar: "/ar/", "x-default": "/en/" },
    },
    openGraph: { type: "website", siteName: "Fast Bridge Digital", title: m.title, description: m.desc, locale: OG_LOCALE[lang], url: `/${lang}/` },
    twitter: { card: "summary_large_image" },
  };
}

function jsonLd(l: Locale) {
  const c = getContent(l);
  const org = {
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#org`,
    url: `${SITE_URL}/${l}/`,
    name: "Fast Bridge Digital",
    slogan: c.slogan,
    description: c.meta.desc,
    inLanguage: l,
    email: "ismailbouaichi10@gmail.com",
    telephone: "+212631192323",
    address: { "@type": "PostalAddress", streetAddress: "Unite Sup 3 NR C.M.N", addressLocality: "Marrakech", addressRegion: "Marrakech-Safi", addressCountry: "MA" },
    areaServed: { "@type": "Country", name: "Morocco" },
    availableLanguage: ["en", "fr", "ar"],
    sameAs: ["https://www.facebook.com/profile.php?id=61590135013133"],
    knowsAbout: ["Custom web application development", "Mobile app development", "Flutter", "React Native", "Laravel", "Next.js", "Odoo ERP integration", "Business process automation", "SEO"],
    employee: c.people.map((p) => ({ "@type": "Person", name: p.n, jobTitle: p.r, sameAs: p.u })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Software services",
      itemListElement: c.ldServices.map((n) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: n } })),
    },
  };
  const faq = {
    "@type": "FAQPage",
    inLanguage: l,
    mainEntity: c.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
  return JSON.stringify({ "@context": "https://schema.org", "@graph": [org, faq] }).replace(/</g, "\\u003c");
}

export default async function LangLayout({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className={`${poppins.variable} ${tajawal.variable} ${mono.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(lang) }} />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
