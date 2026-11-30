import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Price } from "@/preferences/currency";

type Texts = Dictionary["builder"];

export type ItemId = keyof Texts["items"];

export type Item = {
  id: ItemId;
  group: keyof Texts["groups"];
  price: Price | null;
  unit?: keyof Texts["units"];
  yearly?: boolean;
  monthly?: Price;
  quantity?: number;
  choice?: "site";
};

export const items: readonly Item[] = [
  {
    id: "landing",
    group: "web",
    price: { rub: 30_000, kzt: 60_000, usd: 400 },
    choice: "site",
  },
  {
    id: "multi",
    group: "web",
    price: { rub: 70_000, kzt: 180_000, usd: 900 },
    choice: "site",
  },
  {
    id: "catalog",
    group: "web",
    price: { rub: 80_000, kzt: 180_000, usd: 1_000 },
    choice: "site",
  },
  {
    id: "hosting",
    group: "web",
    price: { rub: 3_000, kzt: 15_000, usd: 40 },
    unit: "year",
    yearly: true,
  },
  { id: "support", group: "web", price: null, unit: "request" },
  {
    id: "edits",
    group: "web",
    price: { rub: 1_500, kzt: 5_000, usd: 20 },
    unit: "edit",
    quantity: 1,
  },
  {
    id: "automation",
    group: "automation",
    price: { rub: 20_000, kzt: 50_000, usd: 300 },
  },
  {
    id: "assistant",
    group: "automation",
    price: { rub: 50_000, kzt: 90_000, usd: 600 },
    monthly: { rub: 2_500, kzt: 5_000, usd: 30 },
  },
  { id: "custom", group: "automation", price: null, unit: "request" },
  {
    id: "photo",
    group: "content",
    price: { rub: 300, kzt: 1_500, usd: 5 },
    unit: "photo",
    quantity: 5,
  },
  {
    id: "video",
    group: "content",
    price: { rub: 3_000, kzt: 5_000, usd: 40 },
    unit: "clip",
    quantity: 1,
  },
];

export const groups = ["web", "automation", "content"] as const;

export const initialQuantities = Object.fromEntries(
  items.map((item) => [item.id, item.quantity ?? 1]),
) as Record<ItemId, number>;

export const maxQuantity = 99;
