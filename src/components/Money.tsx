import type { ReactNode } from "react";
import { type Locale, numberFormat } from "@/i18n/locales";
import {
  type Currency,
  currencies,
  currencySymbols,
  type Price,
  symbolFirst,
} from "@/preferences/currency";

export function ByCurrency({
  render,
}: {
  render: (currency: Currency) => ReactNode;
}) {
  return currencies.map((currency) => (
    <span key={currency} data-price={currency}>
      {render(currency)}
    </span>
  ));
}

export function PriceTag({
  locale,
  price,
  size,
}: {
  locale: Locale;
  price: Price;
  size: string;
}) {
  return currencies.map((currency) => {
    const number = (
      <span
        key="number"
        className={`${size} leading-[0.95] font-light tracking-[-0.03em] whitespace-nowrap font-stretch-expanded`}
      >
        {numberFormat(locale).format(price[currency])}
      </span>
    );
    const symbol = (
      <span key="symbol" className="text-[1.5625rem] text-foreground-2">
        {currencySymbols[currency]}
      </span>
    );

    return (
      <p
        key={currency}
        data-price={currency}
        className="flex flex-wrap items-baseline gap-2 tabular-nums"
      >
        {symbolFirst(currency) ? [symbol, number] : [number, symbol]}
      </p>
    );
  });
}
