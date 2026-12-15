import Image from "next/image";
import { Clock } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import {
  getArticlesByCategory,
  localizeArticle,
} from "@/lib/articles";
import { localizeCategory } from "@/lib/article-types";
import { formatDate } from "@/lib/format";
import { getAlternates } from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "NewsPage" });

  return {
    title: t("title"),
    alternates: getAlternates(locale, "/yangiliklar"),
  };
}

export default async function NewsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "NewsPage" });
  const news = getArticlesByCategory("Yangiliklar").map((a) =>
    localizeArticle(a, locale)
  );
  const [featured, ...rest] = news;

  return (
    <div className="mx-auto max-w-[1536px] px-4 py-10 md:px-8">
      <h1 className="font-[family-name:var(--font-serif)] text-3xl font-bold text-[#0b1930]">
        {t("title")}
      </h1>
      <p className="mt-2 text-sm text-[#52627a]">{t("subtitle")}</p>

      {!featured ? (
        <div className="mt-10 rounded-2xl border border-[#e5eaf0] bg-[#f8fafc] p-10 text-center text-sm text-[#52627a]">
          {t("empty")}
        </div>
      ) : (
        <>
          <Link
            href={`/articles/${featured.slug}`}
            className="group mt-8 grid overflow-hidden rounded-2xl border border-[#e5eaf0] bg-white md:grid-cols-2"
          >
            <div className="relative h-64 md:h-full md:min-h-[320px]">
              <Image
                src={featured.coverUrl}
                alt={featured.title}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover transition group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col justify-center p-6 md:p-10">
              <span className="text-xs font-bold uppercase text-[#ff6b00]">
  {localizeCategory(featured.category, locale)}
</span>
              <h2 className="mt-3 font-[family-name:var(--font-serif)] text-2xl font-bold leading-snug text-[#0b1930] group-hover:text-[#ff6b00]">
                {featured.title}
              </h2>
              {featured.subtitle && (
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#52627a]">
                  {featured.subtitle}
                </p>
              )}
              <div className="mt-4 flex items-center gap-4 text-xs text-[#52627a]">
                <span>{formatDate(featured.publishedAt, locale)}</span>
                <span className="flex items-center gap-1">
                  <Clock size={12} />
                  {t("minutes", { minutes: featured.readingMinutes })}
                </span>
              </div>
            </div>
          </Link>

          {rest.length > 0 && (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {rest.map((a) => (
                <Link
                  key={a.slug}
                  href={`/articles/${a.slug}`}
                  className="group overflow-hidden rounded-2xl border border-[#e5eaf0] bg-white transition hover:shadow-md"
                >
                  <div className="relative h-48">
                    <Image
                      src={a.coverUrl}
                      alt={a.title}
                      fill
                      sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="line-clamp-2 text-base font-semibold leading-snug text-[#0b1930] group-hover:text-[#ff6b00]">
                      {a.title}
                    </h3>
                    <div className="mt-3 flex items-center gap-4 text-xs text-[#52627a]">
                      <span>{formatDate(a.publishedAt, locale)}</span>
                      <span className="flex items-center gap-1">
                        <Clock size={12} />
                        {t("minutes", { minutes: a.readingMinutes })}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}