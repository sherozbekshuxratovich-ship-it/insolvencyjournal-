import { Suspense } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Search } from "lucide-react";

import { ArticleRow, MORE_LINK } from "@/components/site/article-row";
import { Link } from "@/i18n/navigation";
import { localizeCategory } from "@/lib/article-types";
import {
  getGeneralArticles,
  localizeArticle,
  searchArticles,
} from "@/lib/articles";
import { formatDate } from "@/lib/format";
import { getAlternates } from "@/lib/seo";

type SearchParams = Promise<{ q?: string | string[] }>;

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: SearchParams;
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "ArticlesPage" });

  return {
    title: t("title"),
    alternates: getAlternates(locale, "/articles"),
  };
}

export default async function ArticlesPage({ params, searchParams }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "ArticlesPage" });

  return (
    <div className="mx-auto max-w-[1100px] px-4 py-10 md:px-8">
      <h1 className="font-[family-name:var(--font-serif)] text-3xl font-bold text-[#0b1930] md:text-4xl">
        {t("title")}
      </h1>
      <p className="mt-2 max-w-[75ch] text-pretty text-sm leading-relaxed text-[#52627a]">
        {t("description")}
      </p>

      <Suspense fallback={<ArticleList query="" />}>
        <RequestedList searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function RequestedList({ searchParams }: { searchParams: SearchParams }) {
  const { q = "" } = await searchParams;

  return <ArticleList query={String(q).trim()} />;
}

function ArticleList({ query }: { query: string }) {
  const t = useTranslations("ArticlesPage");
  const locale = useLocale();

  if (query) {
    const found = searchArticles(query, locale);

    return (
      <>
        <SearchForm query={query} />
        <h2 className="mt-8 text-pretty break-words font-[family-name:var(--font-serif)] text-2xl font-bold text-[#0b1930]">
          {t("results", { query })}
        </h2>
        <p className="mt-2 text-sm text-[#52627a]">
          {found.length > 0
            ? t("found", { count: found.length })
            : t("notFound")}
        </p>
        {found.length > 0 && (
          <ul className="mt-6 divide-y divide-[#d5dde7] border-y border-[#d5dde7]">
            {found.map((article) => (
              <li key={article.slug}>
                <ArticleRow article={article} />
              </li>
            ))}
          </ul>
        )}
        <Link href="/articles" className={`mt-6 ${MORE_LINK}`}>
          {t("all")}
        </Link>
      </>
    );
  }

  const [lead, ...rest] = getGeneralArticles().map((a) =>
    localizeArticle(a, locale)
  );

  if (!lead) {
    return <p className="mt-10 text-sm text-[#52627a]">{t("empty")}</p>;
  }

  return (
    <>
      <SearchForm query="" />

      <Link
        href={`/articles/${lead.slug}`}
        className="group mt-8 grid gap-x-10 gap-y-5 md:grid-cols-[3fr_2fr] md:items-center"
      >
        <div className="relative aspect-video overflow-hidden rounded-2xl">
          <Image
            src={lead.coverUrl}
            alt=""
            fill
            priority
            sizes="(min-width: 1100px) 620px, (min-width: 768px) 60vw, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          <h2 className="text-pretty font-[family-name:var(--font-serif)] text-2xl font-bold leading-tight text-[#0b1930] group-hover:text-[#c24f00] lg:text-[1.75rem]">
            {lead.title}
          </h2>
          {lead.subtitle && (
            <p className="mt-3 line-clamp-4 max-w-[65ch] leading-relaxed text-[#43536b]">
              {lead.subtitle}
            </p>
          )}
          <p className="mt-4 flex flex-wrap gap-x-5 text-sm text-[#52627a]">
            <span>{localizeCategory(lead.category, locale)}</span>
            <span>{formatDate(lead.publishedAt, locale)}</span>
            <span>{t("readingTime", { minutes: lead.readingMinutes })}</span>
          </p>
        </div>
      </Link>

      {rest.length > 0 && (
        <ul className="mt-10 divide-y divide-[#d5dde7] border-y border-[#d5dde7]">
          {rest.map((article) => (
            <li key={article.slug}>
              <ArticleRow article={article} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function SearchForm({ query }: { query: string }) {
  const t = useTranslations("ArticlesPage");
  const locale = useLocale();

  return (
    <form
      action={`/${locale}/articles`}
      role="search"
      className="mt-6 flex max-w-md items-center gap-2 rounded-lg border border-[#d5dde7] bg-white pl-3 focus-within:border-[#ff6b00]"
    >
      <input
        key={query}
        type="search"
        name="q"
        required
        maxLength={100}
        defaultValue={query}
        aria-label={t("searchPlaceholder")}
        placeholder={t("searchPlaceholder")}
        className="min-w-0 flex-1 bg-transparent py-2.5 text-sm text-[#0b1930] outline-none placeholder:text-[#52627a]"
      />
      <button
        type="submit"
        aria-label={t("search")}
        className="rounded-r-lg px-3.5 py-3 text-[#0b1930] hover:text-[#c24f00] focus-visible:outline-2 focus-visible:outline-[#ff6b00]"
      >
        <Search size={18} aria-hidden />
      </button>
    </form>
  );
}
