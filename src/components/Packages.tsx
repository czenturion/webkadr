import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/i18n/locales";
import type { Price } from "@/preferences/currency";
import {
  actionPrimary,
  actionSecondary,
  actionText,
  card,
  cardBase,
  cardFeatured,
  cardTitle,
} from "./card";
import { PriceTag } from "./Money";
import { container, sectionLead, sectionTitle } from "./section";

const plans = [
  { id: "site", price: { rub: 30_000, kzt: 60_000, usd: 400 } },
  { id: "start", price: { rub: 33_000, kzt: 75_000, usd: 450 } },
  { id: "business", price: { rub: 85_000, kzt: 200_000, usd: 1_100 } },
] as const satisfies readonly { id: string; price: Price }[];

const featured = "business";

const planCard = `${card} row-span-5`;

function List({ items }: { items: readonly string[] }) {
  return (
    <ul className="border-b border-border">
      {items.map((item) => (
        <li key={item} className="border-t border-border py-3">
          {item}
        </li>
      ))}
    </ul>
  );
}

function Group({ label, items }: { label: string; items: readonly string[] }) {
  return (
    <div className="grid content-start gap-2">
      <p className="text-sm font-medium text-muted">{label}</p>
      <List items={items} />
    </div>
  );
}

export function Packages({
  locale,
  dictionary,
}: {
  locale: Locale;
  dictionary: Dictionary["packages"];
}) {
  const { builder } = dictionary;

  return (
    <section
      id="packages"
      aria-labelledby="packages-title"
      className="relative z-10 bg-background pt-24 pb-36"
    >
      <div className={container}>
        <h2 id="packages-title" className={sectionTitle}>
          {dictionary.title}
        </h2>
        <p className={sectionLead}>{dictionary.lead}</p>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {plans.map(({ id, price }) => {
            const plan = dictionary.plans[id];
            const nameId = `package-${id}`;
            const isFeatured = id === featured;

            return (
              <article
                key={id}
                aria-labelledby={nameId}
                className={`${planCard} ${isFeatured ? cardFeatured : cardBase}`}
              >
                <h3 id={nameId} className={cardTitle}>
                  {plan.name}
                </h3>
                <div className="grid gap-2">
                  <PriceTag
                    locale={locale}
                    price={price}
                    size="text-[clamp(2.5rem,2.6vw+1.5rem,4rem)]"
                  />
                  <p className="text-muted">{plan.term}</p>
                </div>
                <Group label={dictionary.siteLabel} items={plan.site} />
                {"content" in plan && (
                  <Group label={dictionary.contentLabel} items={plan.content} />
                )}
                <a
                  href="#contacts"
                  aria-describedby={nameId}
                  className={`${isFeatured ? actionPrimary : actionSecondary} row-start-5`}
                >
                  <span className={actionText}>{dictionary.choose}</span>
                </a>
              </article>
            );
          })}

          <article
            aria-labelledby="package-builder"
            className={`${planCard} ${cardBase}`}
          >
            <h3 id="package-builder" className={cardTitle}>
              {builder.name}
            </h3>
            <p className="max-w-[34ch] text-lead text-foreground-2">
              {builder.text}
            </p>
            <div className="row-span-2">
              <List items={builder.items} />
            </div>
            <a
              href="#builder"
              aria-describedby="package-builder"
              className={`${actionSecondary} row-start-5`}
            >
              <span className={actionText}>{builder.cta}</span>
            </a>
          </article>
        </div>

        <p className="mt-16 text-lead text-pretty text-foreground-2">
          {dictionary.pilot}
        </p>
      </div>
    </section>
  );
}
