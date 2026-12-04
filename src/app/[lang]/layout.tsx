import type { Metadata } from "next";
import { Roboto_Flex } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { getDictionary } from "@/i18n/getDictionary";
import { htmlLang, locales, parseLocale } from "@/i18n/locales";
import { siteUrl } from "@/links";
import { localeCurrency } from "@/preferences/currency";
import { PreferencesScript } from "@/preferences/PreferencesScript";
import "./globals.css";

const robotoFlex = Roboto_Flex({
  variable: "--font-roboto-flex",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  axes: ["wdth"],
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const { meta } = getDictionary(parseLocale(lang));

  return {
    metadataBase: new URL(siteUrl),
    title: meta.title,
    description: meta.description,
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  const locale = parseLocale(lang);
  const { header } = getDictionary(locale);

  return (
    <html
      lang={htmlLang[locale]}
      className={`${robotoFlex.variable} h-full antialiased`}
      data-scroll-behavior="smooth"
      data-currency={localeCurrency[locale]}
      suppressHydrationWarning
    >
      <head>
        <PreferencesScript />
      </head>
      <body className="flex min-h-full flex-col">
        <Header locale={locale} dictionary={header} />
        {children}
        <Footer />
      </body>
    </html>
  );
}
