export const LOCALES = ["es", "en", "fr", "de", "pt", "it"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "es";

export type LocalizedText = Record<Locale, string>;

export interface LocaleMeta {
  code: Locale;
  shortLabel: string;
  nativeName: string;
  flag: string;
}

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  es: { code: "es", shortLabel: "ES", nativeName: "Español", flag: "🇲🇽" },
  en: { code: "en", shortLabel: "EN", nativeName: "English", flag: "🇺🇸" },
  fr: { code: "fr", shortLabel: "FR", nativeName: "Français", flag: "🇫🇷" },
  de: { code: "de", shortLabel: "DE", nativeName: "Deutsch", flag: "🇩🇪" },
  pt: { code: "pt", shortLabel: "PT", nativeName: "Português", flag: "🇧🇷" },
  it: { code: "it", shortLabel: "IT", nativeName: "Italiano", flag: "🇮🇹" },
};

export function isValidLocale(value: string | null | undefined): value is Locale {
  if (!value) return false;
  return (LOCALES as readonly string[]).includes(value.toLowerCase());
}

export function detectBrowserLocale(): Locale {
  if (typeof navigator === "undefined") return DEFAULT_LOCALE;
  const languages = navigator.languages?.length
    ? navigator.languages
    : [navigator.language];

  for (const lang of languages) {
    const base = lang?.split("-")[0]?.toLowerCase();
    if (isValidLocale(base)) return base;
  }
  return DEFAULT_LOCALE;
}
