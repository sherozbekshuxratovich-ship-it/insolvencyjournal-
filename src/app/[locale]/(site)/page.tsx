import { setRequestLocale } from "next-intl/server";

import { getAllArticles, localizeArticle } from "@/lib/articles";
import { HeroSection } from "@/components/site/hero";
import {
  LatestDocs,
  Statistics,
  TestSection,
} from "@/components/site/sections";
import { getAllDocs } from "@/lib/legislation";
import { pickSampleQuestions } from "@/lib/quiz";
import { getQuestionBank } from "@/lib/savollar";
import { getAlternates } from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;

  return { alternates: getAlternates(locale, "") };
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const articles = getAllArticles().map((a) => localizeArticle(a, locale));

  const bank = getQuestionBank();

  return (
    <>
      <HeroSection lead={articles[0]} latest={articles.slice(1, 5)} />

      <TestSection questions={pickSampleQuestions(bank)} total={bank.length} />

      <section className="mx-auto grid max-w-[1536px] gap-x-16 gap-y-14 px-4 py-12 md:px-8 md:py-16 lg:grid-cols-[1.7fr_1fr]">
        <LatestDocs docs={getAllDocs().slice(0, 4)} />
        <Statistics />
      </section>
    </>
  );
}
