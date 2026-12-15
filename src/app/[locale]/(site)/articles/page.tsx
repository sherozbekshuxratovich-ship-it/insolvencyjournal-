import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import { formatDate } from "@/lib/format";
import { getGeneralArticles, localizeArticle } from "@/lib/articles";
import { localizeCategory } from "@/lib/article-types";
import { getAlternates } from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "ArticlesPage" });

  return {
    title: t("title"),
    alternates: getAlternates(locale, "/articles"),
  };
}

export default async function ArticlesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "ArticlesPage" });
  const articles = getGeneralArticles().map((a) => localizeArticle(a, locale));

  return (
    <div className="mx-auto max-w-5xl px-5 py-12 md:py-16">
      <div className="border-b border-[#d9d4ca] pb-8">
        <div className="text-xs font-semibold tracking-[3px] text-[#99743c]">
          {t("eyebrow")}
        </div>

        <h1 className="mt-3 font-[family-name:var(--font-serif)] text-4xl font-bold text-[#10243b] md:text-5xl">
          {t("title")}
        </h1>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
          {t("description")}
        </p>
      </div>

      {articles.length === 0 ? (
        <p className="mt-10 text-sm text-slate-500">{t("empty")}</p>
      ) : (
        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={`/articles/${article.slug}`}
              className="group flex h-full flex-col border border-[#d9d4ca] bg-white transition hover:border-[#b58a4a] hover:shadow-lg"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={article.coverUrl}
                  alt={article.title}
                  fill
                  className="object-cover transition duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#99743c]">
                  {localizeCategory(article.category, locale)}
                </span>

                <h2 className="mt-3 font-[family-name:var(--font-serif)] text-xl font-bold leading-snug text-[#10243b] transition group-hover:text-[#99743c]">
                  {article.title}
                </h2>

                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-600">
                  {article.subtitle}
                </p>

                <div className="mt-auto space-y-1 pt-6 text-xs text-slate-500">
                  <div className="font-semibold text-[#10243b]">
                    {article.authorName}
                  </div>
                  <div>
                    {formatDate(article.publishedAt, locale)} •{" "}
                    {t("readingTime", { minutes: article.readingMinutes })}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}