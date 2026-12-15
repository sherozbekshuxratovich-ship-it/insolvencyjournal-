import { Suspense } from "react";
import { FileText, ExternalLink, Download } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import { getTalimItems, formatTalimDate } from "@/lib/talim";
import { getAllArticles, localizeArticle } from "@/lib/articles";
import { getAlternates } from "@/lib/seo";

type SearchParams = Promise<{ type?: string }>;

type PageProps = {
  params: Promise<{ locale: string }>;
  searchParams: SearchParams;
};

const TABS = [
  { key: "all", label: "all" },
  { key: "E'lon", label: "announcements" },
  { key: "Qo'llanma", label: "guides" },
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

  return (
    <div className="mx-auto max-w-[1100px] px-4 py-10 md:px-8">
      <h1 className="text-3xl font-bold text-[#0b1930]">{t("title")}</h1>
      <p className="mt-2 text-sm text-[#52627a]">{t("subtitle")}</p>

      <section className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#071d33] p-6 text-white">
        <div className="max-w-xl">
          <h2 className="text-lg font-bold">{tQuiz("title")}</h2>
          <p className="mt-1 text-sm text-white/70">{tQuiz("cardText")}</p>
        </div>
        <Link
          href="/talim/test"
          className="rounded-lg bg-[#ff6b00] px-5 py-3 text-sm font-semibold text-white hover:bg-[#e55f00]"
        >
          {tQuiz("cardAction")}
        </Link>
      </section>

      <Suspense
        fallback={
          <p className="mt-8 text-sm text-[#52627a]">{t("loading")}</p>
        }
      >
        <TalimList locale={locale} searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function TalimList({
  locale,
  searchParams,
}: {
  locale: string;
  searchParams: SearchParams;
}) {
  const { type = "all" } = await searchParams;
  const t = await getTranslations({ locale, namespace: "EducationPage" });

  const norm = (s: string) =>
    s.replace(/[’‘`ʻʼ]/g, "'").toLowerCase().trim();

  const fromArticles = getAllArticles()
    .filter((a) => norm(a.category) === norm("Ta'lim"))
    .map((a) => localizeArticle(a, locale))
    .map((a) => ({
      id: `article-${a.slug}`,
      type: "E'lon" as const,
      title: a.title,
      date: a.publishedAt,
      description: a.subtitle,
      file: "",
      link: "",
      href: `/articles/${a.slug}`,
    }));

  const all = [
    ...getTalimItems().map((i) => ({ ...i, href: "" })),
    ...fromArticles,
  ].sort((a, b) => b.date.localeCompare(a.date));

  const items = type === "all" ? all : all.filter((i) => i.type === type);

  const typeLabel = (value: string) => {
    if (value === "E'lon") return t("types.announcement");
    if (value === "Qo'llanma") return t("types.guide");
    return value;
  };

  return (
    <>
      <div className="mt-6 flex gap-2">
        {TABS.map((tab) => (
          <Link
            key={tab.key}
            href={
              tab.key === "all"
                ? "/talim"
                : `/talim?type=${encodeURIComponent(tab.key)}`
            }
            className={`rounded-lg px-4 py-2 text-sm font-medium ${
              type === tab.key
                ? "bg-[#ff6b00] text-white"
                : "border border-[#e5eaf0] text-[#0b1930] hover:bg-[#f8fafc]"
            }`}
          >
            {t(`tabs.${tab.label}`)}
          </Link>
        ))}
      </div>

      <div className="mt-8 space-y-4">
        {items.length === 0 && (
          <p className="text-sm text-[#52627a]">{t("empty")}</p>
        )}

        {items.map((item) => (
          <article
            key={item.id}
            className="rounded-2xl border border-[#e5eaf0] bg-white p-6"
          >
            <div className="flex items-center gap-3 text-xs text-[#52627a]">
              <span className="rounded-full bg-[#eef2ff] px-3 py-1 font-semibold text-[#1e2a78]">
                {typeLabel(item.type)}
              </span>
              <span>{formatTalimDate(item.date)}</span>
            </div>

            <h2 className="mt-3 text-lg font-bold text-[#0b1930]">
              {item.title}
            </h2>
            <p className="mt-2 text-sm text-[#52627a]">{item.description}</p>

            <div className="mt-4 flex flex-wrap gap-3">
              {item.href && (
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#ff6b00] px-4 py-2 text-sm font-medium text-white"
                >
                  {t("read")}
                </Link>
              )}
              {item.file && (
                <a
                  href={item.file}
                  download
                  className="inline-flex items-center gap-2 rounded-lg border border-[#e5eaf0] px-4 py-2 text-sm hover:bg-[#f8fafc]"
                >
                  <FileText size={16} />
                  {t("download")}
                  <Download size={14} />
                </a>
              )}
              {item.link && (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#e5eaf0] px-4 py-2 text-sm hover:bg-[#f8fafc]"
                >
                  <ExternalLink size={16} />
                  {t("link")}
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}