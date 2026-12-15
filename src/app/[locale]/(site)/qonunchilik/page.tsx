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

  const docs = getAllDocs();

  return (
    <div className="container mx-auto px-4 py-10">
      <LegislationClient docs={docs} />
    </div>
  );
}