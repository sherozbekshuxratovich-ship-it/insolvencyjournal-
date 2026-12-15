import { getTranslations, setRequestLocale } from "next-intl/server";
import { getAlternates } from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "CourtPracticePage" });

  return {
    title: t("title"),
    alternates: getAlternates(locale, "/sud-amaliyoti"),
  };
}

export default async function SudAmaliyotiPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "CourtPracticePage" });

  return (
    <div className="mx-auto max-w-[1100px] px-4 py-10 md:px-8">
      <h1 className="text-3xl font-bold text-[#0b1930]">{t("title")}</h1>
      <p className="mt-2 text-sm text-[#52627a]">{t("subtitle")}</p>

      <div className="mt-8 rounded-2xl border border-[#e5eaf0] bg-white p-10 text-center">
        <p className="text-sm text-[#52627a]">{t("empty")}</p>
      </div>
    </div>
  );
}