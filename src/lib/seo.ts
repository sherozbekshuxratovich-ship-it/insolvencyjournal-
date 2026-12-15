import type { Metadata } from "next";

import { routing } from "@/i18n/routing";

type Locale = (typeof routing.locales)[number];

export const SITE_URL = "https://insolvencyjournal.uz";

/**
 * Qidiruv tizimlari uchun asosiy manzil va til variantlari. `path` tilsiz
 * yoziladi ("/articles"), bosh sahifa uchun bo‘sh. `locales` — matni haqiqatda
 * mavjud tillar; qolgan tillardagi sahifa o‘zbekcha manzilga ishora qiladi.
 */
export function getAlternates(
  locale: string,
  path: string,
  locales: readonly Locale[] = routing.locales
): NonNullable<Metadata["alternates"]> {
  const url = (l: Locale) => `${SITE_URL}/${l}${path}`;

  return {
    canonical: url(locales.find((l) => l === locale) ?? routing.defaultLocale),
    languages: {
      ...Object.fromEntries(locales.map((l) => [l, url(l)])),
      "x-default": url(routing.defaultLocale),
    },
  };
}
