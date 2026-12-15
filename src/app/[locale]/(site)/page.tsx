import { setRequestLocale } from "next-intl/server";

import { getAllArticles, localizeArticle } from "@/lib/articles";
import { HeroSection } from "@/components/site/hero";
import {
  QuickAccess,
  LatestArticles,
  StatisticsCard,
} from "@/components/site/sections";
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

  return (
    <div className="pb-16">
      <HeroSection articles={articles} />

      <QuickAccess />

      <section className="mx-auto max-w-[1536px] px-4 pb-4 md:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <LatestArticles articles={articles.slice(3, 7)} />
          <StatisticsCard />
        </div>
      </section>
    </div>
  );
}