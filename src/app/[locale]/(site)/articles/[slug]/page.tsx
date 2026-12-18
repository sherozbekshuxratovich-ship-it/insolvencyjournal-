import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { ArticleRow, MORE_LINK } from "@/components/site/article-row";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import {
  getArticleBySlug,
  getAllArticles,
  getArticleLocales,
  localizeArticle,
} from "@/lib/articles";
import { localizeCategory } from "@/lib/article-types";
import { formatDate } from "@/lib/format";
import { getAlternates } from "@/lib/seo";

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

/** Maqola qaysi bo‘limda ro‘yxatga chiqsa, ortga havola ham o‘sha yerga olib boradi. */
function getSection(category: string) {
  if (category === "Yangiliklar") return { href: "/yangiliklar", key: "news" } as const;
  if (category === "Ekspert tahlili") return { href: "/tahlil", key: "analysis" } as const;
  return { href: "/articles", key: "articles" } as const;
}

export function generateStaticParams() {
  const articles = getAllArticles();

  return routing.locales.flatMap((locale) =>
    articles.map((article) => ({ locale, slug: article.slug }))
  );
}

export async function generateMetadata({ params }: PageProps) {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale, namespace: "ArticlePage" });
  const found = getArticleBySlug(slug);
  const article = found ? localizeArticle(found, locale) : null;

  return {
    title: article
      ? article.title
      : t("notFound"),
    description: article?.subtitle,
    alternates:
      found &&
      getAlternates(locale, `/articles/${slug}`, getArticleLocales(found)),
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "ArticlePage" });
  const found = getArticleBySlug(slug);

  if (!found) {
    notFound();
  }

  const tNav = await getTranslations({ locale, namespace: "Nav" });
  const article = localizeArticle(found, locale);
  const translated = getArticleLocales(found).some((l) => l === locale);
  const textLang = translated ? undefined : "uz";
  const section = getSection(found.category);
  const more = getAllArticles()
    .filter((a) => a.slug !== slug)
    .slice(0, 3)
    .map((a) => localizeArticle(a, locale));

  return (
    <div className="px-4 py-10 md:px-8">
      <article>
        <header className="mx-auto max-w-[720px]">
          <Link href={section.href} className={MORE_LINK}>
            {tNav(section.key)}
          </Link>

          <h1
            lang={textLang}
            className="mt-5 text-pretty font-[family-name:var(--font-serif)] text-[1.75rem] font-bold leading-[1.2] text-[#0b1930] md:text-[2.5rem]"
          >
            {article.title}
          </h1>

          {article.subtitle && (
            <p
              lang={textLang}
              className="mt-4 text-pretty text-lg leading-relaxed text-[#43536b]"
            >
              {article.subtitle}
            </p>
          )}

          <p className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-sm text-[#52627a]">
            {article.authorName && (
              <span className="font-semibold text-[#0b1930]">
                {article.authorName}
              </span>
            )}
            {section.key === "articles" && (
              <span>{localizeCategory(article.category, locale)}</span>
            )}
            <span>{formatDate(article.publishedAt, locale)}</span>
            <span>
              {t("readingTime", { minutes: article.readingMinutes })}
            </span>
          </p>

          {!translated && (
            <p
              role="note"
              className="mt-6 rounded-lg bg-[#fff1e6] px-4 py-3 text-sm text-[#0b1930]"
            >
              {t("uzbekOnly")}
            </p>
          )}
        </header>

        <div className="relative mx-auto mt-8 aspect-video max-w-[1036px] overflow-hidden rounded-2xl">
          <Image
            src={article.coverUrl}
            alt=""
            fill
            priority
            sizes="(min-width: 1100px) 1036px, 100vw"
            className="object-cover"
          />
        </div>

        <div className="mx-auto max-w-[720px] pt-10">
          <div
            className="article-body"
            lang={textLang}
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          {article.authorName && (
            <footer className="mt-12 border-t border-[#d5dde7] pt-6">
              <p className="text-sm text-[#52627a]">{t("author")}</p>
              <p className="mt-1 font-[family-name:var(--font-serif)] text-lg font-bold text-[#0b1930]">
                {article.authorName}
              </p>
              {article.authorPosition && (
                <p className="mt-1 text-pretty text-sm leading-relaxed text-[#43536b]">
                  {article.authorPosition}
                </p>
              )}
            </footer>
          )}
        </div>
      </article>

      {more.length > 0 && (
        <section className="mx-auto mt-16 max-w-[1036px]">
          <h2 className="font-[family-name:var(--font-serif)] text-2xl font-bold text-[#0b1930]">
            {t("more")}
          </h2>
          <ul className="mt-4 divide-y divide-[#d5dde7] border-y border-[#d5dde7]">
            {more.map((item) => (
              <li key={item.slug}>
                <ArticleRow article={item} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
