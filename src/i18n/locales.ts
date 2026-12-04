import { notFound } from "next/navigation";

export const locales = ["en", "ru", "kz"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const htmlLang: Record<Locale, string> = {
  en: "en",
  ru: "ru",
  kz: "kk",
};

export const localePath = (locale: Locale) => `/${locale}/`;

export const alternateLanguages = Object.fromEntries(
  locales.map((locale) => [htmlLang[locale], localePath(locale)]),
);

const numberFormats: Record<Locale, Intl.NumberFormat> = {
  en: new Intl.NumberFormat("en-US"),
  ru: new Intl.NumberFormat("ru-RU"),
  kz: new Intl.NumberFormat("ru-RU"),
};

export const numberFormat = (locale: Locale) => numberFormats[locale];

export const localeNames: Record<Locale, string> = {
  en: "English",
  ru: "Русский",
  kz: "Қазақша",
};

const hasLocale = (value: string): value is Locale =>
  locales.some((locale) => locale === value);

export const parseLocale = (value: string): Locale => {
  if (!hasLocale(value)) notFound();

  return value;
};
