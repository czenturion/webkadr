import type { MetadataRoute } from "next";
import { alternateLanguages, localePath, locales } from "@/i18n/locales";
import { siteUrl } from "@/links";

export const dynamic = "force-static";

const absolute = (path: string) => `${siteUrl}${path}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    Object.entries(alternateLanguages).map(([lang, path]) => [
      lang,
      absolute(path),
    ]),
  );

  return locales.map((locale) => ({
    url: absolute(localePath(locale)),
    alternates: { languages },
  }));
}
