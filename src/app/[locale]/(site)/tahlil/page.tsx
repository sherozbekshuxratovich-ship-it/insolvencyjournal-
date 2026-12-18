import { getTranslations, setRequestLocale } from "next-intl/server";

import { ArticleRow, MORE_LINK } from "@/components/site/article-row";
import { Link } from "@/i18n/navigation";
import { statCards } from "@/lib/analytics-data";
import {
  getArticlesByCategory,
  getGeneralArticles,
  localizeArticle,
} from "@/lib/articles";
import { getAlternates } from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "AnalyticsPage" });

  return {
    title: t("title"),
    alternates: getAlternates(locale, "/tahlil"),
  };
}

/** "7 283" → 7283 */
const toNumber = (value: string) => Number(value.replace(/\D/g, ""));

export default async function AnalyticsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "AnalyticsPage" });

  const analyses = getArticlesByCategory("Ekspert tahlili");
  // Ekspert tahlili hali bo‘lmasa, o‘rniga so‘nggi maqolalar ko‘rsatiladi
  const articles = (
    analyses.length > 0 ? analyses : getGeneralArticles().slice(0, 3)
  ).map((a) => localizeArticle(a, locale));

  const max = Math.max(...statCards.map((stat) => toNumber(stat.value)));

  return (
    <div className="mx-auto max-w-[1100px] px-4 py-10 md:px-8">
      <h1 className="font-[family-name:var(--font-serif)] text-3xl font-bold text-[#0b1930] md:text-4xl">
        {t("title")}
      </h1>
      <p className="mt-2 text-sm text-[#52627a]">{t("subtitle")}</p>

      <dl className="mt-10 space-y-9">
        {statCards.map((stat) => (
          <div key={stat.key}>
            <div className="flex items-baseline justify-between gap-6">
              <dt className="text-[#0b1930] md:text-lg">
                {t(`columns.${stat.key}`)}
              </dt>
              <dd className="whitespace-nowrap font-[family-name:var(--font-serif)] text-4xl font-bold tabular-nums text-[#0b1930] md:text-5xl">
                {stat.value}
              </dd>
            </div>
            <div aria-hidden className="mt-3 h-4 bg-[#eef2f6]">
              <div
                className="h-full rounded-r bg-[#ff6b00]"
                style={{ width: `${(toNumber(stat.value) / max) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </dl>
      <p className="mt-6 text-pretty text-sm leading-relaxed text-[#52627a]">
        {t("source")}
      </p>

      {articles.length > 0 && (
        <section className="mt-14">
          <h2 className="font-[family-name:var(--font-serif)] text-2xl font-bold text-[#0b1930]">
            {analyses.length > 0 ? t("expertAnalyses") : t("latestArticles")}
          </h2>
          <ul className="mt-4 divide-y divide-[#d5dde7] border-y border-[#d5dde7]">
            {articles.map((article) => (
              <li key={article.slug}>
                <ArticleRow article={article} />
              </li>
            ))}
          </ul>
          {analyses.length === 0 && (
            <Link href="/articles" className={`mt-5 ${MORE_LINK}`}>
              {t("allArticles")}
            </Link>
          )}
        </section>
      )}
    </div>
  );
}
