import {
  Scale,
  Gavel,
  FileText,
  BarChart3,
  Globe,
  PenLine,
} from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { getAlternates } from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string }>;
};

const DIRECTIONS = [
  { key: "legislation", icon: FileText },
  { key: "courtPractice", icon: Gavel },
  { key: "trustees", icon: Scale },
  { key: "economics", icon: BarChart3 },
  { key: "international", icon: Globe },
  { key: "articles", icon: PenLine },
] as const;

const PRINCIPLES = [
  "objectivity",
  "reliability",
  "professionalism",
  "openness",
  "relevance",
] as const;

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "AboutPage" });

  return {
    title: t("title"),
    alternates: getAlternates(locale, "/biz-haqimizda"),
  };
}

export default async function BizHaqimizdaPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "AboutPage" });

  return (
    <div className="mx-auto max-w-[1000px] px-4 py-10 md:px-8">
      <header>
        <h1 className="text-3xl font-bold text-[#0b1930]">{t("title")}</h1>
        <p className="mt-3 text-xl font-semibold text-[#0b1930]">
          {t("headline")}
        </p>
        <p className="mt-2 text-sm font-medium text-[#ff6b00]">
          {t("tagline")}
        </p>
      </header>

      <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#52627a]">
        <p>{t("intro1")}</p>
        <p>{t("intro2")}</p>
        <p>{t("intro3")}</p>
      </div>

      <section className="mt-10 rounded-2xl border border-[#e5eaf0] bg-white p-6">
        <h2 className="text-xl font-bold text-[#0b1930]">{t("goalTitle")}</h2>
        <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#52627a]">
          <p>{t("goal1")}</p>
          <p>{t("goal2")}</p>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-[#0b1930]">
          {t("directionsTitle")}
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {DIRECTIONS.map(({ key, icon: Icon }) => (
            <div
              key={key}
              className="rounded-2xl border border-[#e5eaf0] bg-white p-6"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#fff1e6] text-[#ff6b00]">
                <Icon size={20} />
              </span>
              <h3 className="mt-3 text-base font-bold text-[#0b1930]">
                {t(`directions.${key}.title`)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52627a]">
                {t(`directions.${key}.text`)}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 rounded-2xl bg-[#071d33] p-6 text-white">
        <h2 className="text-xl font-bold">{t("missionTitle")}</h2>
        <p className="mt-3 text-sm leading-relaxed text-white/80">
          {t("mission1")}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-white/80">
          {t("mission2")}
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-[#0b1930]">
          {t("principlesTitle")}
        </h2>
        <ul className="mt-4 space-y-3">
          {PRINCIPLES.map((key) => (
            <li
              key={key}
              className="rounded-xl border border-[#e5eaf0] bg-white px-5 py-4 text-sm text-[#52627a]"
            >
              <span className="font-semibold text-[#0b1930]">
                {t(`principles.${key}.title`)}
              </span>{" "}
              — {t(`principles.${key}.text`)}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10 rounded-2xl border border-[#e5eaf0] bg-white p-6">
        <h2 className="text-xl font-bold text-[#0b1930]">{t("joinTitle")}</h2>
        <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#52627a]">
          <p>{t("join1")}</p>
          <p>{t("join2")}</p>
        </div>
        <p className="mt-4 text-sm font-semibold text-[#0b1930]">
          {t("joinClosing")}
        </p>
      </section>
    </div>
  );
}