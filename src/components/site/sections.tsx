import { useLocale, useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { statCards } from "@/lib/analytics-data";
import { formatDate } from "@/lib/format";
import { shortNumber, typographic } from "@/lib/legal-doc-format";
import type { LegalDoc } from "@/lib/legislation";
import {
  SECONDS_PER_QUESTION,
  TEST_SIZE,
  type QuizQuestion,
} from "@/lib/quiz";

import { TryQuestion } from "./try-question";

const HEADING =
  "font-[family-name:var(--font-serif)] text-2xl font-bold text-[#0b1930]";
const MORE =
  "mt-5 inline-block py-1 text-sm font-semibold text-[#0b1930] underline decoration-[#ff6b00] decoration-2 underline-offset-4 hover:text-[#c24f00]";

export function TestSection({
  questions,
  total,
}: {
  questions: QuizQuestion[];
  total: number;
}) {
  const t = useTranslations("Home.test");
  const count = Math.min(TEST_SIZE, total);

  if (questions.length === 0) return null;

  return (
    <section className="bg-[#071d33] text-white">
      <div className="mx-auto grid max-w-[1536px] gap-x-16 gap-y-8 px-4 py-12 md:px-8 md:py-16 lg:grid-cols-[1fr_1.35fr] lg:items-start">
        <div>
          <h2 className="max-w-[16ch] text-balance font-[family-name:var(--font-serif)] text-3xl font-bold leading-tight md:text-[2.5rem]">
            {t("title")}
          </h2>
          <p className="mt-4 max-w-[48ch] leading-relaxed text-[#c5d1de]">
            {t("text", {
              total,
              count,
              minutes: Math.round((count * SECONDS_PER_QUESTION) / 60),
            })}
          </p>
          <Link
            href="/talim/test"
            className="mt-7 inline-block rounded-lg bg-[#ff6b00] px-6 py-3.5 font-semibold text-[#071d33] hover:bg-[#ff8124] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {t("start")}
          </Link>
        </div>

        <TryQuestion questions={questions} />
      </div>
    </section>
  );
}

export function LatestDocs({ docs }: { docs: LegalDoc[] }) {
  const t = useTranslations("Home");
  const locale = useLocale();

  return (
    <div>
      <h2 className={HEADING}>{t("docs")}</h2>
      <ul className="mt-3 divide-y divide-[#d5dde7]">
        {docs.map((doc) => (
          <li key={doc.id}>
            <a
              href={doc.lexUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid gap-x-8 gap-y-1 py-5 sm:grid-cols-[140px_1fr]"
            >
              <div className="flex items-baseline gap-3 sm:block">
                <p className="font-[family-name:var(--font-serif)] text-xl font-bold text-[#0b1930] group-hover:text-[#c24f00]">
                  {shortNumber(doc)}
                </p>
                <p className="text-sm text-[#52627a]">
                  {formatDate(doc.date, locale)}
                </p>
              </div>
              <p
                lang="uz"
                className="max-w-[60ch] text-pretty leading-relaxed text-[#0b1930]"
              >
                {typographic(doc.title)}
              </p>
            </a>
          </li>
        ))}
      </ul>
      <Link href="/qonunchilik" className={MORE}>
        {t("allDocs")}
      </Link>
    </div>
  );
}

export function Statistics() {
  const t = useTranslations("Home");
  const tNav = useTranslations("Nav");
  const tAnalytics = useTranslations("AnalyticsPage");

  return (
    <div>
      <h2 className={HEADING}>{t("mainStats")}</h2>
      <dl className="mt-3 divide-y divide-[#d5dde7]">
        {statCards.map((stat) => (
          <div
            key={stat.key}
            className="flex items-baseline justify-between gap-6 py-5"
          >
            <dt className="text-[#0b1930]">{t(`stats.${stat.key}`)}</dt>
            <dd className="whitespace-nowrap font-[family-name:var(--font-serif)] text-3xl font-bold tabular-nums text-[#0b1930]">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-sm leading-relaxed text-[#52627a]">
        {tAnalytics("source")}
      </p>
      <Link href="/tahlil" className={MORE}>
        {tNav("analysis")}
      </Link>
    </div>
  );
}
