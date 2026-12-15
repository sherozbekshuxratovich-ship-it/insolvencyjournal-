import Link from "next/link";
import { DeleteArticleButton } from "./DeleteArticleButton";
import { LogoutButton } from "./LogoutButton";

import { getAllArticles } from "@/lib/articles";
import { formatDate } from "@/lib/format";

const menu = [
  { icon: "▦", label: "Dashboard", active: true },
  { icon: "▤", label: "Maqolalar" },
  { icon: "▧", label: "Kategoriyalar" },
  { icon: "♙", label: "Mualliflar" },
  { icon: "▣", label: "Media kutubxonasi" },
  { icon: "文", label: "Tarjimalar" },
];

export default function AdminPage() {
  const articles = getAllArticles();

  const draftCount = articles.filter(
    (a) => (a as { status?: string }).status === "draft"
  ).length;
  const publishedCount = articles.length - draftCount;
  const categoryCount = new Set(articles.map((a) => a.category)).size;
  const latest = articles[0];

  const stats = [
    {
      label: "Jami maqolalar",
      value: String(articles.length),
      change: latest ? `Oxirgisi: ${formatDate(latest.publishedAt)}` : "—",
      icon: "▤",
    },
    {
      label: "Nashr qilingan",
      value: String(publishedCount),
      change: "Saytda ko‘rinadi",
      icon: "✓",
    },
    {
      label: "Qoralamalar",
      value: String(draftCount),
      change: "Serverda saqlanganlar",
      icon: "✎",
    },
    {
      label: "Kategoriyalar",
      value: String(categoryCount),
      change: "Ishlatilmoqda",
      icon: "▧",
    },
  ];
  return (
    <main className="min-h-screen bg-[#F5F6F8] text-[#172B45]">
      <div className="flex min-h-screen">
        {/* SIDEBAR */}
        <aside className="hidden w-[255px] shrink-0 flex-col bg-[#10243B] text-white md:flex">
          <div className="border-b border-white/10 px-6 py-7">
            <div className="font-serif text-2xl font-bold">
              INSOLVENCY<span className="text-[#C49A5A]">.</span>
            </div>
            <div className="mt-1 text-[10px] tracking-[4px] text-slate-400">
              JOURNAL ADMIN
            </div>
          </div>

          <div className="px-5 pt-8">
            <div className="mb-4 px-3 text-[10px] font-bold tracking-[2px] text-slate-500">
              ASOSIY MENYU
            </div>

            <nav className="space-y-1">
              {menu.map((item) => (
                <Link
                  href={item.label === "Dashboard" ? "/admin" : "#"}
                  key={item.label}
                  className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm transition ${
                    item.active
                      ? "bg-[#C49A5A] font-bold text-[#10243B]"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span className="text-lg">{item.icon}</span>
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="mb-4 mt-10 px-3 text-[10px] font-bold tracking-[2px] text-slate-500">
              SOZLAMALAR
            </div>

            <Link
              href="#"
              className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-slate-300 hover:bg-white/10"
            >
              <span className="text-lg">⚙</span>
              Umumiy sozlamalar
            </Link>
          </div>

          <div className="mt-auto border-t border-white/10 p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C49A5A] font-bold text-[#10243B]">
                A
              </div>
              <div>
                <div className="text-sm font-bold">Administrator</div>
                <div className="text-xs text-slate-400">Boshqaruvchi</div>
              </div>
            </div>
          </div>
        </aside>

        {/* MAIN */}
        <section className="min-w-0 flex-1">
          {/* TOPBAR */}
          <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white px-5 py-5 md:px-9">
            <div>
              <div className="text-xs text-slate-400">
                INSOLVENCY JOURNAL / ADMIN
              </div>
              <h1 className="mt-1 text-xl font-bold">Dashboard</h1>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/"
                target="_blank"
                className="rounded-lg border border-slate-200 px-4 py-2.5 text-xs font-semibold hover:bg-slate-50"
              >
                ↗ Saytni ko‘rish
              </Link>
              <LogoutButton />
            </div>
          </header>

          {/* CONTENT */}
          <div className="mx-auto max-w-[1450px] p-5 md:p-9">
            {/* WELCOME */}
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold">
                  Xush kelibsiz, Administrator!
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  Insolvency Journal platformasining umumiy holati.
                </p>
              </div>

              <Link
                href="/admin/articles/new"
                className="rounded-lg bg-[#10243B] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#243F5F]"
              >
                + Yangi maqola
              </Link>
            </div>

            {/* STATS */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-slate-200 bg-white p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-500">
                      {stat.label}
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F2EEE6] text-xl text-[#A98248]">
                      {stat.icon}
                    </span>
                  </div>
                  <div className="mt-5 flex items-end justify-between">
                    <div className="text-3xl font-bold">{stat.value}</div>
                    <span className="text-xs font-semibold text-emerald-600">
                      {stat.change}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* MAIN GRID */}
            <div className="mt-8 grid gap-6 xl:grid-cols-[1.6fr_0.8fr]">
              {/* ARTICLES TABLE */}
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-6">
                  <div>
                    <h3 className="font-bold">Maqolalar</h3>
                    <p className="mt-1 text-xs text-slate-400">
                      Platformadagi barcha materiallar
                    </p>
                  </div>

                  <Link
                    href="/articles"
                    className="text-xs font-bold text-[#A98248]"
                  >
                    Barchasi →
                  </Link>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[600px] text-left text-sm">
                    <thead className="bg-slate-50 text-xs text-slate-500">
                      <tr>
                        <th className="px-6 py-4 font-semibold">MAQOLA</th>
                        <th className="px-4 py-4 font-semibold">SANA</th>
                        <th className="px-4 py-4 font-semibold">AMAL</th>
                      </tr>
                    </thead>
                    <tbody>
                      {articles.map((article) => (
                        <tr
                          key={article.slug}
                          className="border-t border-slate-100"
                        >
                          <td className="px-6 py-5">
                            <Link
                              href={`/admin/articles/${article.slug}`}
                              className="max-w-[280px] font-semibold leading-5 hover:text-[#A98248]"
                            >
                              {article.title}
                            </Link>
                            <div className="mt-2 text-xs text-slate-400">
                              {article.category}
                            </div>
                          </td>
                          <td className="whitespace-nowrap px-4 py-5 text-xs text-slate-500">
                            {formatDate(article.publishedAt)}
                          </td>
                          <td className="px-4 py-5">
                            <Link
                              href={`/admin/articles/${article.slug}`}
                              className="rounded-md border border-[#DDD9D0] px-3 py-1.5 text-xs font-semibold hover:bg-[#F8F7F3]"
                            >
                              Tahrirlash
                            </Link>
                            <DeleteArticleButton
                              slug={article.slug}
                              title={article.title}
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* QUICK ACTIONS */}
              <div className="space-y-6">
                <div className="rounded-xl border border-slate-200 bg-white p-6">
                  <h3 className="font-bold">Tezkor amallar</h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Boshqaruv imkoniyatlari
                  </p>

                  <div className="mt-6 space-y-3">
                    {[
                      ["＋", "Maqola yaratish", "/admin/articles/new"],
                      ["▤", "Maqolalarni ko‘rish", "/articles"],
                    ].map(([icon, label, href]) => (
                      <Link
                        href={href}
                        key={label}
                        className="flex items-center justify-between rounded-lg border border-slate-200 p-4 text-sm font-semibold transition hover:border-[#C49A5A] hover:bg-[#FAF8F3]"
                      >
                        <span className="flex items-center gap-3">
                          <span className="text-lg text-[#A98248]">
                            {icon}
                          </span>
                          {label}
                        </span>
                        <span>→</span>
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl bg-[#10243B] p-6 text-white">
                  <div className="text-xs font-bold tracking-[2px] text-[#C49A5A]">
                    INSOLVENCY JOURNAL
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-bold">
                    Bilim. Tahlil. Yechim.
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300">
                    Mustaqil huquqiy va iqtisodiy axborot platformasi.
                  </p>
                  <Link
                    href="/"
                    target="_blank"
                    className="mt-6 inline-block text-xs font-bold text-[#D5B37C]"
                  >
                    OMMAVIY SAYTGA O‘TISH →
                  </Link>
                </div>
              </div>
            </div>

            <footer className="mt-10 border-t border-slate-200 pt-6 text-xs text-slate-400">
              © 2026 Insolvency Journal. Administrator paneli.
            </footer>
          </div>
        </section>
      </div>
    </main>
  );
}