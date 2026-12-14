import { getTranslations, setRequestLocale } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import { getAllArticles, localizeArticle } from "@/lib/articles";
import { formatDate } from "@/lib/format";
import { ANALYTICS_UPDATED, statCards } from "@/lib/analytics-data";

type Props = {
  params: Promise<{ locale: string }>;
};

const CARD_KEYS = ["cases", "rehabilitated", "liquidated"] as const;

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "AnalyticsPage" });

  return {
    title: `${t("title")} · Insolvency Journal`,
  };
}

export default async function AnalyticsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "AnalyticsPage" });

  const analyses = getAllArticles()
    .filter((a) => a.category === "Ekspert tahlili")
    .map((a) => localizeArticle(a, locale));

  return (
    <div className="mx-auto max-w-[1100px] px-4 py-10">
      <h1 className="font-serif text-3xl font-bold">{t("title")}</h1>
      <p className="mt-2 text-sm text-slate-500">
        {t("subtitle", { year: ANALYTICS_UPDATED })}
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {statCards.map((card, i) => (
          <div
            key={CARD_KEYS[i] ?? card.label}
            className="rounded-xl border border-slate-200 bg-white p-6"
          >
            <div className="text-sm text-slate-500">
              {CARD_KEYS[i] ? t(`columns.${CARD_KEYS[i]}`) : card.label}
            </div>
            <div className="mt-3 text-3xl font-bold">{card.value}</div>
            <div className="mt-2 text-xs text-slate-400">
              {t("cardNote.date", { date: "12.12.2026" })}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs text-slate-400">{t("source")}</p>

      <h2 className="mt-12 font-serif text-2xl font-bold">
        {t("expertAnalyses")}
      </h2>
      <div className="mt-4 space-y-3">
        {analyses.length === 0 ? (
          <p className="text-sm text-slate-500">{t("empty")}</p>
        ) : (
          analyses.map((a) => (
            <Link
              key={a.slug}
              href={`/articles/${a.slug}`}
              className="block rounded-xl border border-slate-200 bg-white p-5 hover:border-orange-400"
            >
              <div className="font-semibold">{a.title}</div>
              <div className="mt-1 text-xs text-slate-400">
                {formatDate(a.publishedAt, locale)}
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}