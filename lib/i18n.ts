import data from "@/content/data.json";
import strings from "@/content/strings.json";

export const LOCALES = ["en", "fr", "ar"] as const;
export type Locale = (typeof LOCALES)[number];

export const isLocale = (v: string): v is Locale => (LOCALES as readonly string[]).includes(v);

export type Content = (typeof data)["en"];
export type Service = Content["svc"][number];
export type Idea = Content["ideas"][number];

export const getContent = (l: Locale): Content => data[l];

const S = strings as Record<"fr" | "ar", Record<string, string>>;

/** Short UI labels that only exist in the Next.js version (mobile menu etc.). */
const EXTRA: Record<Locale, Record<string, string>> = {
  en: { menu: "Menu", close: "Close menu", swipe: "Swipe to see more", slide: "Service" },
  fr: { menu: "Menu", close: "Fermer le menu", swipe: "Glissez pour voir la suite", slide: "Service" },
  ar: { menu: "القائمة", close: "إغلاق القائمة", swipe: "اسحب لرؤية المزيد", slide: "خدمة" },
};

export type T = ((en: string) => string) & { x: (key: keyof (typeof EXTRA)["en"]) => string };

/** Translator: English source text in, localized text out (falls back to English). */
export function getT(l: Locale): T {
  const dict = l === "en" ? undefined : S[l];
  const t = ((en: string) => {
    if (!dict) return en;
    const v = dict[en];
    if (v === undefined && process.env.I18N_REPORT) console.warn(`[i18n:${l}] missing: ${en}`);
    return v ?? en;
  }) as T;
  t.x = (key) => EXTRA[l][key];
  return t;
}

export const LANG_LABEL: Record<Locale, string> = { en: "EN", fr: "FR", ar: "ع" };
export const LANG_NAME: Record<Locale, string> = { en: "English", fr: "Français", ar: "العربية" };
export const OG_LOCALE: Record<Locale, string> = { en: "en_US", fr: "fr_MA", ar: "ar_MA" };
