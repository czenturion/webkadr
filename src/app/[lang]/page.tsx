import type { Metadata } from "next";
import { Builder } from "@/components/builder/Builder";
import { Contacts } from "@/components/Contacts";
import { Hero } from "@/components/Hero";
import { Packages } from "@/components/Packages";
import { Services } from "@/components/Services";
import { getDictionary } from "@/i18n/getDictionary";
import { alternateLanguages, localePath, parseLocale } from "@/i18n/locales";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;

  return {
    alternates: {
      canonical: localePath(parseLocale(lang)),
      languages: { ...alternateLanguages, "x-default": "/" },
    },
  };
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  const locale = parseLocale(lang);
  const { hero, mock, services, packages, builder, contacts } =
    getDictionary(locale);

  return (
    <main className="cover-scope flex-1">
      <Hero hero={hero} mock={mock} />
      <Services dictionary={services} />
      <Packages locale={locale} dictionary={packages} />
      <Builder locale={locale} texts={builder} />
      <Contacts locale={locale} dictionary={contacts} />
    </main>
  );
}
