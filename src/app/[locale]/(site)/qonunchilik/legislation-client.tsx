"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Download, ExternalLink, Search } from "lucide-react";

import { formatDate } from "@/lib/format";
import type { LegalDoc } from "@/lib/legislation";

/** Filtr tanlanmaganda sahifa tepasida alohida ko‘rsatiladigan qonun. */
const MAIN_LAW_ID = "orq-763";

/** Yuridik kuchi bo‘yicha tartiblangan. Hujjati yo‘q turlar ko‘rsatilmaydi. */
const TYPES = [
  { value: "Qonun", key: "law" },
  { value: "Prezident hujjati", key: "presidential" },
  { value: "VM qarori", key: "cabinet" },
  { value: "Vazirlik hujjati", key: "ministry" },
  { value: "Agentlik hujjati", key: "agency" },
  { value: "Idoraviy hujjat", key: "departmental" },
] as const;

/** To‘g‘ri apostroflarni imlo belgilariga almashtiradi. */
const typographic = (text: string) =>
  text.replace(/([og])'/gi, "$1‘").replace(/'/g, "’");

const shortNumber = (doc: LegalDoc) =>
  typographic(doc.number.replace(/-son$/, ""));

/** Qidiruvda apostrof va chiziqchalar farqi hisobga olinmaydi. */
const searchable = (text: string) =>
  text.toLowerCase().replace(/['‘’ʻʼ`-]/g, "");

export function LegislationClient({ docs }: { docs: LegalDoc[] }) {
  const t = useTranslations("LegislationPage");
  const locale = useLocale();
  const [type, setType] = useState("");
  const [query, setQuery] = useState("");

  const words = searchable(query).split(/\s+/).filter(Boolean);
  const isFiltered = type !== "" || words.length > 0;
  const mainLaw = isFiltered
    ? undefined
    : docs.find((doc) => doc.id === MAIN_LAW_ID);

  const visible = docs.filter((doc) => {
    const text = searchable(`${doc.number} ${doc.title}`);

    return (
      doc !== mainLaw &&
      (!type || doc.type === type) &&
      words.every((word) => text.includes(word))
    );
  });

  const tabs = [
    { value: "", label: t("types.all"), count: docs.length },
    ...TYPES.map((item) => ({
      value: item.value,
      label: t(`types.${item.key}`),
      count: docs.filter((doc) => doc.type === item.value).length,
    })).filter((item) => item.count > 0),
  ];

  return (
    <>
      <div className="mt-8 flex flex-col gap-4 border-b border-[#d5dde7] md:flex-row md:items-end md:justify-between">
        <div className="order-2 flex flex-wrap gap-x-6 md:order-1">
          {tabs.map((tab) => (
            <button
              key={tab.value}
              type="button"
              aria-pressed={type === tab.value}
              onClick={() => setType(tab.value)}
              className={`-mb-px border-b-2 py-3 text-sm ${
                type === tab.value
                  ? "border-[#ff6b00] font-semibold text-[#0b1930]"
                  : "border-transparent text-[#52627a] hover:text-[#0b1930]"
              }`}
            >
              {tab.label}{" "}
              <span className="tabular-nums text-[#52627a]">{tab.count}</span>
            </button>
          ))}
        </div>

        <label className="order-1 flex items-center gap-2 rounded-lg border border-[#d5dde7] bg-white px-3 py-2.5 focus-within:border-[#ff6b00] md:order-2 md:mb-3 md:w-72">
          <Search size={16} className="shrink-0 text-[#52627a]" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label={t("searchPlaceholder")}
            placeholder={t("searchPlaceholder")}
            className="w-full bg-transparent text-sm text-[#0b1930] outline-none placeholder:text-[#52627a]"
          />
        </label>
      </div>

      {mainLaw && (
        <section className="mt-8 grid gap-6 rounded-2xl bg-[#071d33] p-6 text-white md:grid-cols-[1fr_auto] md:items-end md:p-10">
          <div>
            <p className="text-sm text-white/70">{t("mainLaw")}</p>
            <h2
              lang="uz"
              className="mt-3 max-w-2xl font-[family-name:var(--font-serif)] text-2xl font-bold leading-snug md:text-4xl md:leading-tight"
            >
              {typographic(mainLaw.title)}
            </h2>
            <p className="mt-4 text-sm text-white/70">
              {shortNumber(mainLaw)}, {formatDate(mainLaw.date, locale)}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 md:flex-col">
            <a
              href={mainLaw.lexUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#ff6b00] px-5 py-3 text-sm font-semibold text-white hover:bg-[#e55f00]"
            >
              <ExternalLink size={16} /> {t("readOnLex")}
            </a>
            {mainLaw.file && (
              <a
                href={mainLaw.file}
                download
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                <Download size={16} /> {t("downloadPdf")}
              </a>
            )}
          </div>
        </section>
      )}

      {visible.length === 0 && !mainLaw && (
        <p className="py-16 text-center text-sm text-[#52627a]">
          {t("notFound")}
        </p>
      )}

      {TYPES.map((item) => {
        const group = visible.filter((doc) => doc.type === item.value);
        if (group.length === 0) return null;

        return (
          <section key={item.value} className="mt-12">
            <h2 className="font-[family-name:var(--font-serif)] text-xl font-bold text-[#0b1930]">
              {t(`types.${item.key}`)}
            </h2>

            <ul className="mt-4 divide-y divide-[#d5dde7] border-y border-[#d5dde7]">
              {group.map((doc) => (
                <li
                  key={doc.id}
                  className="grid gap-x-8 gap-y-3 py-6 md:grid-cols-[170px_1fr_auto]"
                >
                  <div className="flex items-baseline gap-3 md:block">
                    <p className="whitespace-nowrap font-[family-name:var(--font-serif)] text-2xl font-bold text-[#0b1930]">
                      {shortNumber(doc)}
                    </p>
                    <p className="text-sm text-[#52627a] md:mt-1">
                      {formatDate(doc.date, locale)}
                    </p>
                  </div>

                  <h3
                    lang="uz"
                    className="max-w-[60ch] leading-relaxed text-[#0b1930] md:pt-1"
                  >
                    {typographic(doc.title)}
                  </h3>

                  <div className="flex gap-5 text-sm font-semibold text-[#0b1930] md:flex-col md:gap-2 md:pt-1">
                    <a
                      href={doc.lexUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${t("readOnLex")}: ${shortNumber(doc)}`}
                      className="inline-flex items-center gap-2 hover:text-[#ff6b00]"
                    >
                      <ExternalLink size={16} className="text-[#ff6b00]" />
                      {t("readOnLex")}
                    </a>
                    {doc.file && (
                      <a
                        href={doc.file}
                        download
                        aria-label={`${t("downloadPdf")}: ${shortNumber(doc)}`}
                        className="inline-flex items-center gap-2 hover:text-[#ff6b00]"
                      >
                        <Download size={16} className="text-[#ff6b00]" />
                        {t("downloadPdf")}
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </>
  );
}
