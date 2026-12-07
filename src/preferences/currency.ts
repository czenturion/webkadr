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
const currencyParam = "currency";

const isCurrency = (value: unknown): value is Currency =>
  currencies.some((currency) => currency === value);

export const currencyInitScript = `(function(){try{var l=${JSON.stringify(currencies)},p=new URLSearchParams(location.search).get("${currencyParam}"),c=l.indexOf(p)>-1?p:localStorage.getItem("${currencyStorageKey}");if(l.indexOf(c)>-1)document.documentElement.dataset.currency=c;if(c===p)localStorage.setItem("${currencyStorageKey}",p)}catch(e){}})()`;

export const applyCurrency = () => {
  const url = new URL(location.href);
  const fromUrl = url.searchParams.get(currencyParam);

  if (isCurrency(fromUrl)) {
    chooseCurrency(fromUrl);
    url.searchParams.delete(currencyParam);
    history.replaceState(history.state, "", url);
    return;
  }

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
