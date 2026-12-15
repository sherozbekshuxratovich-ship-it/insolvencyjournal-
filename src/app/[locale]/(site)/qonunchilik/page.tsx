import { getTranslations, setRequestLocale } from "next-intl/server";

import { getAllDocs } from "@/lib/legislation";
import { getAlternates } from "@/lib/seo";

import { LegislationClient } from "./legislation-client";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "LegislationPage" });

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: getAlternates(locale, "/qonunchilik"),
  };
}

export default async function LegislationPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "LegislationPage" });
  const docs = getAllDocs();

  return (
    <div className="mx-auto max-w-[1100px] px-4 py-10 md:px-8">
      <h1 className="font-[family-name:var(--font-serif)] text-3xl font-bold text-[#0b1930] md:text-4xl">
        {t("metaTitle")}
      </h1>
      <p className="mt-2 text-sm text-[#52627a]">{t("metaDescription")}</p>

      <LegislationClient docs={docs} />
    </div>
  );
}