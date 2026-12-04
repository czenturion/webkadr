import type { Metadata } from "next";
import Link from "next/link";
import { buttonPrimary } from "@/components/button";
import { container, sectionLead, sectionTitle } from "@/components/section";
import { getDictionary } from "@/i18n/getDictionary";
import { localePath, parseLocale } from "@/i18n/locales";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/404">): Promise<Metadata> {
  const { lang } = await params;
  const { notFound } = getDictionary(parseLocale(lang));

  return {
    title: `${notFound.title} — WebKadr`,
    robots: { index: false, follow: true },
  };
}

export default async function NotFound({ params }: PageProps<"/[lang]/404">) {
  const { lang } = await params;
  const locale = parseLocale(lang);
  const { notFound } = getDictionary(locale);

  return (
    <main className={`${container} flex-1 py-32`}>
      <p className="text-lead text-muted">404</p>
      <h1 className={`${sectionTitle} mt-4`}>{notFound.title}</h1>
      <p className={sectionLead}>{notFound.text}</p>
      <Link href={localePath(locale)} className={`${buttonPrimary} mt-10`}>
        {notFound.action}
      </Link>
    </main>
  );
}
