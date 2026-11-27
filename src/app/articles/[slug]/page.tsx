import Link from "next/link";
import { notFound } from "next/navigation";

import {
  formatDate,
  getAllArticles,
  getArticleBySlug,
} from "../../../lib/articles";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  return {
    title: article
      ? `${article.title} · Insolvency Journal`
      : "Maqola topilmadi",
    description: article?.subtitle,
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white text-[#10243B]">
      <header className="border-b border-[#D9D4CA] py-7 text-center">
        <Link href="/articles" className="inline-block no-underline">
          <div className="font-serif text-3xl font-bold tracking-wide sm:text-4xl">
            INSOLVENCY<span className="text-[#B58A4A]">.</span>
          </div>
          <div className="mt-2 text-[9px] tracking-[5px]">
            JOURNAL · UZBEKISTAN
          </div>
        </Link>
      </header>

      <article className="mx-auto max-w-[720px] px-5 py-10 sm:px-8 lg:py-14">
        <p className="mb-5 text-[11px] font-semibold uppercase tracking-[3px] text-[#99743C]">
          {article.category}
        </p>

        <h1 className="break-words font-serif text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
          {article.title}
        </h1>

        {article.subtitle && (
          <p className="mt-5 font-serif text-lg leading-relaxed text-[#10243B]/70 sm:text-xl">
            {article.subtitle}
          </p>
        )}

        <div className="mt-7 border-y border-[#E5E1D8] py-4">
          <p className="text-sm font-semibold">{article.authorName}</p>

          {article.authorPosition && (
            <p className="mt-1 text-xs text-[#10243B]/60">
              {article.authorPosition}
            </p>
          )}

          <p className="mt-2 text-xs text-[#10243B]/50">
            {formatDate(article.publishedAt)} · {article.readingMinutes}{" "}
            daqiqa o‘qish
          </p>
        </div>

        {article.coverUrl && (
          <figure className="my-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={article.coverUrl}
              alt={article.title}
              className="block h-auto w-full"
            />
          </figure>
        )}

        <div
          className="article-body mt-8"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />

        <p className="mt-12 border-t border-[#E5E1D8] pt-6 text-sm">
          <Link href="/articles" className="text-[#99743C]">
            ← Barcha maqolalar
          </Link>
        </p>
      </article>
    </main>
  );
}