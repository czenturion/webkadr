import type { Locale } from "@/i18n/locales";
import type { Currency } from "@/preferences/currency";

export const siteUrl = "https://webkadr.com";

export const channelName = "webkadrcom";
export const botName = "webkadr_zayavki_bot";

export const channelLink = `https://t.me/${channelName}`;
export const chatLink = `${channelLink}?direct`;
const botLink = `https://t.me/${botName}`;
export const botStartLink = (locale: Locale, currency: Currency) =>
  `${botLink}?start=${locale}_${currency}`;
