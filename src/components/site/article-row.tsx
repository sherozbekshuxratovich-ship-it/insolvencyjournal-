import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { localizeCategory } from "@/lib/article-types";
import type { Article } from "@/lib/articles";
import { formatDate } from "@/lib/format";

export const MORE_LINK =
  "inline-block py-1 text-sm font-semibold text-[#0b1930] underline decoration-[#ff6b00] decoration-2 underline-offset-4 hover:text-[#c24f00]";

/** Ro‘yxatdagi bitta maqola: kichik rasm, sarlavha va qisqa ma’lumot. */
export function ArticleRow({
  article,
  label,
}: {
  article: Article;
  label?: string;
}) {
  const t = useTranslations("ArticlesPage");
  const locale = useLocale();

  return (
    <Link
      href={`/articles/${article.slug}`}
      className="group grid grid-cols-[112px_1fr] gap-4 py-6 sm:grid-cols-[240px_1fr] sm:gap-8"
    >
      <div className="relative aspect-video self-start overflow-hidden rounded-xl">
        <Image
          src={article.coverUrl}
          alt=""
          fill
          sizes="(min-width: 640px) 240px, 112px"
          className="object-cover"
        />
      </div>
      <div className="sm:self-center">
        <h3 className="text-pretty font-[family-name:var(--font-serif)] text-base font-bold leading-snug text-[#0b1930] group-hover:text-[#c24f00] sm:text-xl">
          {article.title}
        </h3>
        {article.subtitle && (
          <p className="mt-2 line-clamp-2 max-w-[65ch] text-sm leading-relaxed text-[#43536b] max-sm:hidden">
            {article.subtitle}
          </p>
        )}
        <p className="mt-2 flex flex-wrap gap-x-5 text-sm text-[#52627a]">
          <span>{label ?? localizeCategory(article.category, locale)}</span>
          <span>{formatDate(article.publishedAt, locale)}</span>
          <span className="max-sm:hidden">
            {t("readingTime", { minutes: article.readingMinutes })}
          </span>
        </p>
      </div>
    </Link>
  );
}
