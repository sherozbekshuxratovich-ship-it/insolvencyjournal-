import type { MetadataRoute } from "next";

import { routing } from "@/i18n/routing";
import { getAllArticles, getArticleLocales } from "@/lib/articles";
import { SITE_URL } from "@/lib/seo";

/** Yangi sahifa qo‘shilganda shu ro‘yxatga ham yoziladi. */
const PAGES = [
  "",
  "/yangiliklar",
  "/articles",
  "/qonunchilik",
  "/sud-amaliyoti",
  "/tahlil",
  "/talim",
  "/talim/test",
  "/biz-haqimizda",
  "/aloqa",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...PAGES.flatMap((path) =>
      routing.locales.map((locale) => ({ url: `${SITE_URL}/${locale}${path}` }))
    ),
    ...getAllArticles().flatMap((article) =>
      getArticleLocales(article).map((locale) => ({
        url: `${SITE_URL}/${locale}/articles/${article.slug}`,
      }))
    ),
  ];
}
