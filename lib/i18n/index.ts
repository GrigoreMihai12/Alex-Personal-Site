import type { Locale } from "./types";
import { ro } from "./ro";
import { en } from "./en";

export const locales = { ro, en } as const;

export function getLocaleContent(locale: Locale) {
  return locales[locale];
}

export type { Locale, LocaleContent, ServiceIcon } from "./types";
