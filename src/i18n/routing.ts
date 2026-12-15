import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["uz", "en", "ru"],
  defaultLocale: "uz",
  // hreflang har sahifaning metadata’sida beriladi (src/lib/seo.ts).
  alternateLinks: false,
});