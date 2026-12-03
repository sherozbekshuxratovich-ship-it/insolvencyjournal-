import Link from "next/link";

import { getAllArticles } from "@/lib/articles";
import { formatDate } from "@/lib/format";
import {
  ANALYTICS_UPDATED,
  analyticsSource,
  statCards,
  yearRows,
} from "@/lib/analytics-data";

export default function AnalyticsPage() {
  const analyses = getAllArticles().filter(
    (a) => a.category === "Ekspert tahlili"
  );

  return (
    <div className="mx-auto max-w-[1100px] px-4 py-10">
      <h1 className="font-serif text-3xl font-bold">Tahlil va statistika</h1>
      <p className="mt-2 text-sm text-slate-500">
        To‘lovga qobiliyatsizlik sohasidagi ma’lumotlar va tahlillar,{" "}
        {ANALYTICS_UPDATED}-yil.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {statCards.map((card) => (
          <div
            key={card.label}
            className="rounded-xl border border-slate-200 bg-white p-6"
          >
            <div className="text-sm text-slate-500">{card.label}</div>
            <div className="mt-3 text-3xl font-bold">{card.value}</div>
            <div className="mt-2 text-xs text-slate-400">{card.note}</div>
          </div>
        ))}
      </div>

      <div className="mt-8 overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full min-w-[500px] text-left text-sm">
          <thead className="bg-slate-50 text-xs text-slate-500">
            <tr>
              <th className="px-6 py-4">YIL</th>
              <th className="px-4 py-4">JARAYONDAGI ISHLAR</th>
              <th className="px-4 py-4">SOG‘LOMLASHTIRILGAN</th>
              <th className="px-4 py-4">TUGATILGAN</th>
            </tr>
          </thead>
          <tbody>
            {yearRows.map((row) => (
              <tr key={row.year} className="border-t border-slate-100">
                <td className="px-6 py-4 font-semibold">{row.year}</td>
                <td className="px-4 py-4">{row.cases}</td>
                <td className="px-4 py-4">{row.rehabilitated}</td>
                <td className="px-4 py-4">{row.liquidated}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-slate-400">{analyticsSource}</p>

      <h2 className="mt-12 font-serif text-2xl font-bold">Ekspert tahlillari</h2>
      <div className="mt-4 space-y-3">
        {analyses.length === 0 ? (
          <p className="text-sm text-slate-500">
            Hozircha tahliliy maqolalar yo‘q. Admin panelda “Ekspert tahlili”
            kategoriyasida maqola yarating.
          </p>
        ) : (
          analyses.map((a) => (
            <Link
              key={a.slug}
              href={`/articles/${a.slug}`}
              className="block rounded-xl border border-slate-200 bg-white p-5 hover:border-orange-400"
            >
              <div className="font-semibold">{a.title}</div>
              <div className="mt-1 text-xs text-slate-400">
                {formatDate(a.publishedAt)}
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}