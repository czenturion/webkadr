import { type Locale, numberFormat } from "@/i18n/locales";

export const currencies = ["rub", "kzt", "usd"] as const;

export type Currency = (typeof currencies)[number];

export type Price = Record<Currency, number>;

export const localeCurrency: Record<Locale, Currency> = {
  en: "usd",
  ru: "rub",
  kz: "kzt",
};

export const currencySymbols: Record<Currency, string> = {
  rub: "₽",
  kzt: "₸",
  usd: "$",
};

export const symbolFirst = (currency: Currency) => currency === "usd";

export const formatMoney = (
  locale: Locale,
  currency: Currency,
  value: number,
) => {
  const number = numberFormat(locale).format(value);
  const symbol = currencySymbols[currency];

  return symbolFirst(currency) ? `${symbol}${number}` : `${number} ${symbol}`;
};

const currencyStorageKey = "currency";

const isCurrency = (value: unknown): value is Currency =>
  currencies.some((currency) => currency === value);

export const currencyInitScript = `(function(){try{var c=localStorage.getItem("${currencyStorageKey}");if(${JSON.stringify(currencies)}.indexOf(c)>-1)document.documentElement.dataset.currency=c}catch(e){}})()`;

export const applyCurrency = () => {
  try {
    const stored = localStorage.getItem(currencyStorageKey);
    if (isCurrency(stored)) document.documentElement.dataset.currency = stored;
  } catch {
    return;
  }
};

export const chooseCurrency = (currency: Currency) => {
  document.documentElement.dataset.currency = currency;

  try {
    localStorage.setItem(currencyStorageKey, currency);
  } catch {
    return;
  }
};

export const activeCurrency = (fallback: Currency): Currency => {
  const current = document.documentElement.dataset.currency;

  return isCurrency(current) ? current : fallback;
};
