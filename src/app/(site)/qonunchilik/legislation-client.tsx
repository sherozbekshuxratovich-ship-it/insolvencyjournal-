"use client";

import { useMemo, useState } from "react";
import { Download, ExternalLink, FileText, Search } from "lucide-react";

import type { LegalDoc } from "@/lib/legislation";

const TYPES = [
  "Barchasi",
  "Qonun",
  "Prezident hujjati",
  "VM qarori",
  "Vazirlik hujjati",
  "Agentlik hujjati",
  "Idoraviy hujjat",
];

function formatDocDate(iso: string) {
  const [year, month, day] = iso.split("-");
  return `${day}.${month}.${year}`;
}

export function LegislationClient({ docs }: { docs: LegalDoc[] }) {
  const [type, setType] = useState("Barchasi");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return docs.filter((d) => {
      const typeOk = type === "Barchasi" || d.type === type;
      const textOk = !q || `${d.title} ${d.number}`.toLowerCase().includes(q);
      return typeOk && textOk;
    });
  }, [docs, type, query]);

  return (
    <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
      <aside className="h-fit rounded-2xl border bg-white p-3">
        <p className="px-3 py-2 text-xs font-bold uppercase tracking-widest text-indigo-900">
          Turlari
        </p>
        {TYPES.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setType(t)}
            className={`block w-full rounded-lg px-3 py-2.5 text-left text-sm ${
              type === t
                ? "bg-indigo-50 font-semibold text-indigo-900"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            {t}
          </button>
        ))}
      </aside>

      <div className="space-y-4">
        <div className="flex items-center gap-2 rounded-xl border bg-white px-4 py-3">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Hujjat nomi, raqami yoki kalit so'z bo'yicha qidirish"
            className="w-full bg-transparent text-sm outline-none"
          />
        </div>

        {filtered.length === 0 && (
          <p className="py-10 text-center text-slate-500">Hujjat topilmadi.</p>
        )}

        {filtered.map((d) => (
          <article
            key={d.id}
            className="flex items-center gap-4 rounded-2xl border bg-white p-4"
          >
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="rounded-full bg-indigo-50 px-3 py-1 font-semibold text-indigo-900">
                  {d.type}
                </span>
                <span>{d.number}</span>
                <span>· {formatDocDate(d.date)}</span>
              </div>

              <h2 className="mt-3 font-semibold leading-snug">{d.title}</h2>

              {d.file && (
                <a
                  href={d.file}
                  download
                  className="mt-3 flex items-center justify-between rounded-lg border bg-slate-50 px-3 py-2 text-sm"
                >
                  <span className="flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    <span className="text-xs font-bold uppercase text-slate-500">
                      Asosiy fayl
                    </span>
                    <span className="font-medium text-indigo-900">
                      {d.file.split("/").pop()}
                    </span>
                  </span>
                  <Download className="h-4 w-4" />
                </a>
              )}
            </div>

            <a
              href={d.lexUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden shrink-0 items-center gap-2 rounded-full border px-5 py-2 text-sm font-semibold sm:flex"
            >
              <ExternalLink className="h-4 w-4" />
              Lex.uz
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}