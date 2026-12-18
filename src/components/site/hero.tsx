import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import type { Article } from "@/lib/articles";
import { localizeCategory } from "@/lib/article-types";
import { formatDate } from "@/lib/format";

/** Eng yangi maqola katta, undan keyingilari yonida. Hech biri takrorlanmaydi. */
export function HeroSection({
  lead,
  latest,
}: {
  lead: Article | undefined;
  latest: Article[];
}) {
  const t = useTranslations("Home");
  const locale = useLocale();

  if (!lead) {
    return (
      <section className="mx-auto max-w-[1536px] px-4 py-10 md:px-8">
        <p className="text-sm text-[#52627a]">{t("empty")}</p>
      </section>
    );
  }

  return (
    <section className="mx-auto grid max-w-[1536px] gap-x-12 gap-y-10 px-4 py-8 md:px-8 md:py-10 lg:grid-cols-[1.7fr_1fr]">
      <Link href={`/articles/${lead.slug}`} className="group block">
        <div className="relative aspect-video overflow-hidden rounded-2xl">
          <Image
            src={lead.coverUrl}
            alt=""
            fill
            priority
            sizes="(min-width: 1536px) 900px, (min-width: 1024px) 62vw, 100vw"
            className="object-cover"
          />
        </div>
        <h1 className="mt-6 max-w-[34ch] text-balance font-[family-name:var(--font-serif)] text-[1.75rem] font-bold leading-[1.15] text-[#0b1930] group-hover:text-[#c24f00] md:text-[2.75rem]">
          {lead.title}
        </h1>
        {lead.subtitle && (
          <p className="mt-3 line-clamp-3 max-w-[65ch] text-base leading-relaxed text-[#43536b]">
            {lead.subtitle}
          </p>
        )}
        <p className="mt-3 flex flex-wrap gap-x-5 text-sm text-[#52627a]">
          <span>{localizeCategory(lead.category, locale)}</span>
          <span>{formatDate(lead.publishedAt, locale)}</span>
          <span>{t("readingTime", { minutes: lead.readingMinutes })}</span>
        </p>
      </Link>

      {latest.length > 0 && (
        <div>
          <h2 className="font-[family-name:var(--font-serif)] text-xl font-bold text-[#0b1930]">
            {t("latest")}
          </h2>
          <ul className="mt-2 divide-y divide-[#d5dde7]">
            {latest.map((article) => (
              <li key={article.slug}>
                <Link
                  href={`/articles/${article.slug}`}
                  className="group grid grid-cols-[1fr_112px] items-start gap-5 py-5 sm:grid-cols-[1fr_144px]"
                >
                  <div>
                    <h3 className="line-clamp-3 text-pretty font-semibold leading-snug text-[#0b1930] group-hover:text-[#c24f00]">
                      {article.title}
                    </h3>
                    <p className="mt-2 flex flex-wrap gap-x-4 text-sm text-[#52627a]">
                      <span>{localizeCategory(article.category, locale)}</span>
                      <span>{formatDate(article.publishedAt, locale)}</span>
                    </p>
                  </div>
                  <div className="relative aspect-video overflow-hidden rounded-lg">
                    <Image
                      src={article.coverUrl}
                      alt=""
                      fill
                      sizes="144px"
                      className="object-cover"
                    />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/articles"
            className="mt-3 inline-block py-1 text-sm font-semibold text-[#0b1930] underline decoration-[#ff6b00] decoration-2 underline-offset-4 hover:text-[#c24f00]"
          >
            {t("allArticles")}
          </Link>
        </div>
      )}
    </section>
  );
}
