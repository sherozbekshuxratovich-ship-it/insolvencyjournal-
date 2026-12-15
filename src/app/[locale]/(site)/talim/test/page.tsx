import { getTranslations, setRequestLocale } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import { getQuestionBank } from "@/lib/savollar";
import { getAlternates } from "@/lib/seo";

import { QuizClient } from "./quiz-client";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "QuizPage" });

  return {
    title: t("title"),
    description: t("subtitle"),
    alternates: getAlternates(locale, "/talim/test"),
  };
}

export default async function QuizPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "QuizPage" });
  const questions = getQuestionBank();

  return (
    <div className="mx-auto max-w-[900px] px-4 py-10 md:px-8">
      <Link
        href="/talim"
        className="text-sm font-medium text-[#52627a] hover:text-[#ff6b00]"
      >
        ← {t("back")}
      </Link>
      <h1 className="mt-4 text-3xl font-bold text-[#0b1930]">{t("title")}</h1>
      <p className="mt-2 text-sm text-[#52627a]">{t("subtitle")}</p>
      {locale !== "uz" && (
        <p className="mt-2 text-sm text-[#52627a]">{t("uzbekOnly")}</p>
      )}

      <QuizClient questions={questions} />
    </div>
  );
}
