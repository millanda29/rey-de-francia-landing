import { es, type Translations } from "./es";
import { en } from "./en";

export type Locale = "es" | "en";

const dictionaries: Record<Locale, Translations> = {
  es,
  en,
};

export function getTranslations(locale: Locale = "es"): Translations {
  return dictionaries[locale] ?? es;
}

export function getLocalizedPath(locale: Locale): string {
  return locale === "es" ? "/" : "/en/";
}
