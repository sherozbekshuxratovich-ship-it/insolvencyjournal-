import { Suspense } from "react";
import Link from "next/link";
import { FileText, ExternalLink, Download } from "lucide-react";
import { getTalimItems, formatTalimDate } from "@/lib/talim";
import { getAllArticles } from "@/lib/articles";

const TABS = [
  { key: "all", label: "Barchasi" },
  { key: "E'lon", label: "E’lonlar" },
  { key: "Qo'llanma", label: "Qo‘llanmalar" },
];

export const metadata = { title: "Ta’lim | Insolvency Journal" };

export default function TalimPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  return (
    <div className="mx-auto max-w-[1100px] px-4 py-10 md:px-8">
      <h1 className="text-3xl font-bold text-[#0b1930]">Ta’lim</h1>
      <p className="mt-2 text-sm text-[#52627a]">
        Sud boshqaruvchiligiga nomzodlar uchun e’lonlar va qo‘llanmalar.
      </p>

      <Suspense
        fallback={<p className="mt-8 text-sm text-[#52627a]">Yuklanmoqda...</p>}
      >
        <TalimList searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function TalimList({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const { type = "all" } = await searchParams;

  const norm = (s: string) =>
    s.replace(/[’‘`ʻʼ]/g, "'").toLowerCase().trim();

  const fromArticles = getAllArticles()
    .filter((a) => norm(a.category) === norm("Ta'lim"))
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

  return (
    <>
      <div className="mt-6 flex gap-2">
        {TABS.map((t) => (
          <Link
            key={t.key}
            href={
              t.key === "all"
                ? "/talim"
                : `/talim?type=${encodeURIComponent(t.key)}`
            }
            className={`rounded-lg px-4 py-2 text-sm font-medium ${
              type === t.key
                ? "bg-[#ff6b00] text-white"
                : "border border-[#e5eaf0] text-[#0b1930] hover:bg-[#f8fafc]"
            }`}
          >
            {t.label}
          </Link>
        ))}
      </div>

      <div className="mt-8 space-y-4">
        {items.length === 0 && (
          <p className="text-sm text-[#52627a]">Hozircha ma’lumot yo‘q.</p>
        )}

        {items.map((item) => (
          <article
            key={item.id}
            className="rounded-2xl border border-[#e5eaf0] bg-white p-6"
          >
            <div className="flex items-center gap-3 text-xs text-[#52627a]">
              <span className="rounded-full bg-[#eef2ff] px-3 py-1 font-semibold text-[#1e2a78]">
                {item.type}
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
                  O‘qish
                </Link>
              )}
              {item.file && (
                <a
                  href={item.file}
                  download
                  className="inline-flex items-center gap-2 rounded-lg border border-[#e5eaf0] px-4 py-2 text-sm hover:bg-[#f8fafc]"
                >
                  <FileText size={16} />
                  Yuklab olish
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
                  Havola
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}