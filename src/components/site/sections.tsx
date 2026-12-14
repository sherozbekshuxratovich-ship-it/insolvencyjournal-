import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import {
  BookOpen,
  Gavel,
  BarChart3,
  GraduationCap,
  FileText,
  FolderOpen,
  Landmark,
  RefreshCw,
  Handshake,
  Eye,
  User,
} from "lucide-react";

import { Link } from "@/i18n/navigation";
import { ANALYTICS_UPDATED, homeStats } from "@/lib/analytics-data";
import type { Article } from "@/lib/articles";
import { formatDate } from "@/lib/format";

const QUICK_ACCESS = [
  { icon: BookOpen, key: "legislation", href: "#" },
  { icon: Gavel, key: "courtPractice", href: "#" },
  { icon: BarChart3, key: "analysis", href: "/tahlil" },
  { icon: GraduationCap, key: "education", href: "#" },
  { icon: FileText, key: "articles", href: "/articles" },
  { icon: FolderOpen, key: "resources", href: "#" },
] as const;

export function QuickAccess() {
  const t = useTranslations("Home.quick");

  return (
    <section className="mx-auto max-w-[1536px] px-4 py-8 md:px-8">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
        {QUICK_ACCESS.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.key}
              href={item.href}
              className="group rounded-xl border border-[#e5eaf0] bg-[#f8fafc] p-5 transition hover:border-[#ff6b00]/40 hover:shadow-md"
            >
              <Icon
                size={28}
                className="text-[#ff6b00] transition group-hover:scale-110"
              />
              <h3 className="mt-3 text-sm font-bold text-[#0b1930]">
                {t(`${item.key}.title`)}
              </h3>
              <p className="mt-1 text-xs text-[#52627a]">
                {t(`${item.key}.desc`)}
              </p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export function LatestArticles({ articles }: { articles: Article[] }) {
  const t = useTranslations("Home");
  const locale = useLocale();

  return (
    <div className="rounded-2xl border border-[#e5eaf0] bg-white p-6">
      <div className="flex items-center justify-between">
        <h2 className="font-[family-name:var(--font-serif)] text-xl font-bold text-[#0b1930]">
          {t("latestArticles")}
        </h2>
        <Link
          href="/articles"
          className="text-xs font-semibold text-[#ff6b00] hover:underline"
        >
          {t("all")} →
        </Link>
      </div>

      <div className="mt-5 divide-y divide-[#e5eaf0]">
        {articles.length === 0 ? (
          <p className="py-4 text-sm text-[#52627a]">{t("noArticles")}</p>
        ) : (
          articles.map((article) => (
            <Link
              key={article.slug}
              href={`/articles/${article.slug}`}
              className="group flex gap-4 py-4"
            >
              <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-lg">
                <Image
                  src={article.coverUrl}
                  alt={article.title}
                  fill
                  className="object-cover transition group-hover:scale-105"
                />
              </div>

              <div className="min-w-0">
                <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-[#0b1930] transition group-hover:text-[#ff6b00]">
                  {article.title}
                </h3>
                <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-[#52627a]">
                  <span className="flex items-center gap-1">
                    <User size={12} />
                    {article.authorName}
                  </span>
                  <span>{formatDate(article.publishedAt, locale)}</span>
                  <span className="flex items-center gap-1">
                    <Eye size={12} />
                    {t("minutes", { minutes: article.readingMinutes })}
                  </span>
                </div>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}

const ICONS = {
  bankruptcy: Landmark,
  restructuring: RefreshCw,
  investor: Handshake,
} as const;

export function StatisticsCard() {
  const t = useTranslations("Home");

  const stats = homeStats.map((s) => ({
    ...s,
    icon: ICONS[s.key],
  }));

  return (
    <div className="rounded-2xl bg-[#071d33] p-6 text-white">
      <h2 className="font-[family-name:var(--font-serif)] text-xl font-bold">
        {t("mainStats")}
      </h2>
      <p className="mt-1 text-xs text-white/60">
        {t("statsCaption", { year: ANALYTICS_UPDATED })}
      </p>

      <div className="mt-6 space-y-5">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.key} className="flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-white/10 text-[#ff6b00]">
                <Icon size={22} />
              </span>
              <div>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="text-xs text-white/60">
                  {t(`stats.${stat.key}`)}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}