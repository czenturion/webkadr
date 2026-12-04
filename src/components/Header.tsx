import Link from "next/link";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { localePath, type Locale } from "@/i18n/locales";
import { CurrencySwitcher } from "./CurrencySwitcher";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { container } from "./section";
import { ThemeToggle } from "./ThemeToggle";

export function Header({
  locale,
  dictionary,
}: {
  locale: Locale;
  dictionary: Dictionary["header"];
}) {
  return (
    <header className="border-b border-border">
      <div
        className={`${container} flex h-16 items-center justify-between gap-4`}
      >
        <Link
          href={localePath(locale)}
          className="text-lg font-semibold tracking-tight"
        >
          WebKadr
        </Link>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <LanguageSwitcher current={locale} label={dictionary.language} />
            <span aria-hidden="true" className="h-5 w-px bg-border" />
            <CurrencySwitcher
              label={dictionary.currency}
              names={dictionary.currencies}
            />
          </div>
          <ThemeToggle label={dictionary.theme} />
        </div>
      </div>
    </header>
  );
}
