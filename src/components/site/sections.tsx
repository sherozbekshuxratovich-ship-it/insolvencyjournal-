import Image from "next/image";
import { homeStats, homeStatsCaption } from "@/lib/analytics-data";
import Link from "next/link";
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
import type { Article } from "@/lib/articles";
import { formatDate } from "@/lib/format";

const QUICK_ACCESS = [
  { icon: BookOpen, title: "Qonunchilik", desc: "120+ hujjat", href: "#" },
  { icon: Gavel, title: "Sud amaliyoti", desc: "85+ ish", href: "#" },
  {
    icon: BarChart3,
    title: "Tahlil va statistika",
    desc: "Ma’lumotlar va tahlil",
    href: "/tahlil",
  },
  { icon: GraduationCap, title: "Ta’lim", desc: "Kurslar va materiallar", href: "#" },
  { icon: FileText, title: "Maqolalar", desc: "Ekspert fikri", href: "/articles" },
  { icon: FolderOpen, title: "Resurslar", desc: "Shablonlar va qo‘llanmalar", href: "#" },
];

export function QuickAccess() {
  return (
    <section className="mx-auto max-w-[1536px] px-4 py-8 md:px-8">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
        {QUICK_ACCESS.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.title}
              href={item.href}
              className="group rounded-xl border border-[#e5eaf0] bg-[#f8fafc] p-5 transition hover:border-[#ff6b00]/40 hover:shadow-md"
            >
              <Icon
                size={28}
                className="text-[#ff6b00] transition group-hover:scale-110"
              />
              <h3 className="mt-3 text-sm font-bold text-[#0b1930]">
                {item.title}
              </h3>
              <p className="mt-1 text-xs text-[#52627a]">{item.desc}</p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export function LatestArticles({ articles }: { articles: Article[] }) {
  return (
    <div className="rounded-2xl border border-[#e5eaf0] bg-white p-6">
      <div className="flex items-center justify-between">
        <h2 className="font-[family-name:var(--font-serif)] text-xl font-bold text-[#0b1930]">
          So‘nggi maqolalar
        </h2>
        <Link
          href="/articles"
          className="text-xs font-semibold text-[#ff6b00] hover:underline"
        >
          Barchasi →
        </Link>
      </div>

      <div className="mt-5 divide-y divide-[#e5eaf0]">
        {articles.length === 0 ? (
          <p className="py-4 text-sm text-[#52627a]">
            Hozircha maqolalar yo‘q.
          </p>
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
                  <span>{formatDate(article.publishedAt)}</span>
                  <span className="flex items-center gap-1">
                    <Eye size={12} />
                    {article.readingMinutes} daqiqa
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
  const stats = homeStats.map((s) => ({
    ...s,
    icon: ICONS[s.key],
  }));

  return (
    <div className="rounded-2xl bg-[#071d33] p-6 text-white">
      <h2 className="font-[family-name:var(--font-serif)] text-xl font-bold">
        Asosiy statistika
      </h2>
      <p className="mt-1 text-xs text-white/60">{homeStatsCaption}</p>

      <div className="mt-6 space-y-5">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-white/10 text-[#ff6b00]">
                <Icon size={22} />
              </span>
              <div>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="text-xs text-white/60">{stat.label}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}