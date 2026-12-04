"use client";

import Link from "next/link";
import {
  htmlLang,
  localeNames,
  localePath,
  locales,
  type Locale,
} from "@/i18n/locales";
import { Check, Dropdown, dropdownItem } from "./Dropdown";

export function LanguageSwitcher({
  current,
  label,
}: {
  current: Locale;
  label: string;
}) {
  return (
    <nav aria-label={label}>
      <Dropdown
        label={label}
        value={
          <span className="inline-block w-5 text-center uppercase">
            {current}
          </span>
        }
      >
        <ul>
          {locales.map((locale) => (
            <li key={locale}>
              <Link
                href={localePath(locale)}
                hrefLang={htmlLang[locale]}
                lang={htmlLang[locale]}
                aria-current={locale === current ? "page" : undefined}
                className={dropdownItem}
              >
                {localeNames[locale]}
                <span className="ml-auto text-xs text-muted uppercase">
                  {locale}
                </span>
                <Check />
              </Link>
            </li>
          ))}
        </ul>
      </Dropdown>
    </nav>
  );
}
