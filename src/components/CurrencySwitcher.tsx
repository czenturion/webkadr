"use client";

import { useSyncExternalStore } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import {
  chooseCurrency,
  currencies,
  currencySymbols,
} from "@/preferences/currency";
import { Check, Dropdown, dropdownItem } from "./Dropdown";
import { ByCurrency } from "./Money";

const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-currency"],
  });

  return () => observer.disconnect();
};

const readCurrency = () => document.documentElement.dataset.currency ?? null;

const serverCurrency = () => null;

export function CurrencySwitcher({
  label,
  names,
}: {
  label: string;
  names: Dictionary["header"]["currencies"];
}) {
  const current = useSyncExternalStore(subscribe, readCurrency, serverCurrency);

  return (
    <Dropdown
      label={label}
      value={
        <span className="inline-block w-3 text-center">
          <ByCurrency render={(currency) => currencySymbols[currency]} />
        </span>
      }
    >
      {currencies.map((currency) => (
        <button
          key={currency}
          type="button"
          aria-pressed={current === currency}
          onClick={() => chooseCurrency(currency)}
          className={dropdownItem}
        >
          {names[currency]}
          <span className="ml-auto w-3 text-center text-muted">
            {currencySymbols[currency]}
          </span>
          <Check />
        </button>
      ))}
    </Dropdown>
  );
}
