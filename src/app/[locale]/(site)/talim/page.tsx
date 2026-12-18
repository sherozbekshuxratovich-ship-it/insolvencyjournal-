import { Suspense } from "react";
import { Download, ExternalLink } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { ArticleRow } from "@/components/site/article-row";
import { TryQuestion } from "@/components/site/try-question";
import { Link } from "@/i18n/navigation";
import { getArticlesByCategory, localizeArticle } from "@/lib/articles";
import { formatDate } from "@/lib/format";
import {
  pickSampleQuestions,
  SECONDS_PER_QUESTION,
  TEST_SIZE,
} from "@/lib/quiz";
import { getQuestionBank } from "@/lib/savollar";
import { getAlternates } from "@/lib/seo";
import { getTalimItems, type TalimItem } from "@/lib/talim";

type SearchParams = Promise<{ type?: string | string[] }>;

type PageProps = {
  params: Promise<{ locale: string }>;
  searchParams: SearchParams;
};

const TABS = [
  { value: "E'lon", key: "announcements" },
  { value: "Qo'llanma", key: "guides" },
] as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "EducationPage" });

  return {
    title: t("title"),
    alternates: getAlternates(locale, "/talim"),
  };
}

export default async function TalimPage({ params, searchParams }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "EducationPage" });
  const tQuiz = await getTranslations({ locale, namespace: "QuizPage" });

  const bank = getQuestionBank();
  const count = Math.min(TEST_SIZE, bank.length);

  return (
    <div className="mx-auto max-w-[1100px] px-4 py-10 md:px-8">
      <h1 className="font-[family-name:var(--font-serif)] text-3xl font-bold text-[#0b1930] md:text-4xl">
        {t("title")}
      </h1>
      <p className="mt-2 text-sm text-[#52627a]">{t("subtitle")}</p>

      <section className="mt-8 grid gap-x-12 gap-y-8 rounded-2xl bg-[#071d33] p-5 text-white sm:p-8 lg:grid-cols-[1fr_1.35fr] lg:items-start lg:p-10">
        <div>
          <h2 className="text-balance font-[family-name:var(--font-serif)] text-3xl font-bold leading-tight md:text-4xl">
            {tQuiz("title")}
          </h2>
          <p className="mt-4 max-w-[48ch] text-pretty leading-relaxed text-[#c5d1de]">
            {t("testText", {
              total: bank.length,
              count,
              minutes: Math.round((count * SECONDS_PER_QUESTION) / 60),
            })}
          </p>
          <Link
            href="/talim/test"
            className="mt-7 inline-block rounded-lg bg-[#ff6b00] px-6 py-3.5 font-semibold text-[#071d33] hover:bg-[#ff8124] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {tQuiz("cardAction")}
          </Link>
        </div>

        <TryQuestion questions={pickSampleQuestions(bank)} />
      </section>

      <section className="mt-14">
        <h2 className="font-[family-name:var(--font-serif)] text-2xl font-bold text-[#0b1930]">
          {t("materials")}
        </h2>
        <Suspense fallback={<Materials type="" />}>
          <RequestedMaterials searchParams={searchParams} />
        </Suspense>
      </section>
    </div>
  );
}

async function RequestedMaterials({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { type = "" } = await searchParams;

  return <Materials type={String(type)} />;
}

function Materials({ type }: { type: string }) {
  const t = useTranslations("EducationPage");
  const locale = useLocale();

  const all = [
    ...getTalimItems().map((item) => ({
      key: item.id,
      type: item.type,
      date: item.date,
      row: <MaterialRow item={item} />,
    })),
    ...getArticlesByCategory("Ta’lim").map((article) => ({
      key: `article-${article.slug}`,
      type: "E'lon" as const,
      date: article.publishedAt,
      row: (
        <ArticleRow
          article={localizeArticle(article, locale)}
          label={t("types.announcement")}
        />
      ),
    })),
  ].sort((a, b) => b.date.localeCompare(a.date));

  // Bo‘sh turlar ko‘rsatilmaydi; bitta tur bo‘lsa, tanlashga hojat yo‘q
  const tabs = TABS.filter((tab) => all.some((i) => i.type === tab.value));
  const active = tabs.find((tab) => tab.value === type)?.value ?? "";
  const items = active ? all.filter((item) => item.type === active) : all;

  if (all.length === 0) {
    return <p className="mt-4 text-sm text-[#52627a]">{t("empty")}</p>;
  }

  return (
    <>
      {tabs.length > 1 && (
        <div className="mt-2 flex flex-wrap gap-x-6">
          {[{ value: "", key: "all" } as const, ...tabs].map((tab) => (
            <Link
              key={tab.key}
              href={
                tab.value
                  ? `/talim?type=${encodeURIComponent(tab.value)}`
                  : "/talim"
              }
              scroll={false}
              aria-current={active === tab.value ? "true" : undefined}
              className={`border-b-2 py-3 text-sm ${
                active === tab.value
                  ? "border-[#ff6b00] font-semibold text-[#0b1930]"
                  : "border-transparent text-[#52627a] hover:text-[#0b1930]"
              }`}
            >
              {t(`tabs.${tab.key}`)}
            </Link>
          ))}
        </div>
      )}

      <ul className="mt-4 divide-y divide-[#d5dde7] border-y border-[#d5dde7]">
        {items.map((item) => (
          <li key={item.key}>{item.row}</li>
        ))}
      </ul>
    </>
  );
}

function MaterialRow({ item }: { item: TalimItem }) {
  const t = useTranslations("EducationPage");
  const locale = useLocale();
  const action =
    "inline-flex items-center gap-2 text-sm font-semibold text-[#0b1930] hover:text-[#c24f00]";

  return (
    <div className="py-6">
      <h3 className="text-pretty font-[family-name:var(--font-serif)] text-base font-bold leading-snug text-[#0b1930] sm:text-xl">
        {item.title}
      </h3>
      <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-[#43536b]">
        {item.description}
      </p>
      <p className="mt-2 flex flex-wrap gap-x-5 text-sm text-[#52627a]">
        <span>
          {t(item.type === "E'lon" ? "types.announcement" : "types.guide")}
        </span>
        <span>{formatDate(item.date, locale)}</span>
      </p>
      {(item.file || item.link) && (
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
          {item.file && (
            <a href={item.file} download className={action}>
              <Download size={16} className="text-[#ff6b00]" aria-hidden />
              {t("download")}
            </a>
          )}
          {item.link && (
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className={action}
            >
              <ExternalLink size={16} className="text-[#ff6b00]" aria-hidden />
              {t("link")}
            </a>
          )}
        </div>
      )}
    </div>
  );
}
