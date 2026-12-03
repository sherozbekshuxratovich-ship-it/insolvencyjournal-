import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getArticleBySlug, getAllArticles } from "@/lib/articles";
import { formatDate } from "@/lib/format";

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
    <article className="bg-white">
      {/* ARTICLE HEADER */}
      <header className="border-b border-[#d9d4ca] bg-[#10243b] text-white">
        <div className="mx-auto max-w-4xl px-5 py-14 md:py-20">
          <Link
            href="/articles"
            className="text-xs font-semibold tracking-[3px] text-[#c49a5a] hover:underline"
          >
            ← MAQOLALAR
          </Link>

          <span className="mt-6 block text-[11px] font-bold uppercase tracking-wider text-[#c49a5a]">
            {article.category}
          </span>

          <h1 className="mt-4 max-w-3xl font-[family-name:var(--font-serif)] text-3xl font-bold leading-tight md:text-5xl">
            {article.title}
          </h1>

          {article.subtitle && (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
              {article.subtitle}
            </p>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-3 text-xs text-white/60">
            <span className="font-semibold text-white">
              {article.authorName}
            </span>
            <span>•</span>
            <span>{formatDate(article.publishedAt)}</span>
            <span>•</span>
            <span>{article.readingMinutes} daqiqa o‘qish</span>
          </div>
        </div>
      </header>

      {/* COVER */}
      <div className="mx-auto max-w-4xl px-5 pt-10">
        <div className="relative aspect-[16/9] overflow-hidden border border-[#d9d4ca]">
          <Image
            src={article.coverUrl}
            alt={article.title}
            fill
            priority
            className="object-cover"
          />
        </div>
      </div>

      {/* CONTENT */}
      <div className="mx-auto max-w-3xl px-5 py-12">
        <div
          className="article-body"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />

        <div className="mt-12 border-t border-[#d9d4ca] pt-6">
          <div className="text-xs font-semibold tracking-[3px] text-[#99743c]">
            MUALLIF
          </div>

          <div className="mt-4 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#10243b] font-bold text-white">
              {article.authorName.charAt(0)}
            </div>

            <div>
              <div className="font-semibold text-[#10243b]">
                {article.authorName}
              </div>
              <div className="text-xs text-slate-500">
                {article.authorPosition}
              </div>
            </div>
          </div>
        </div>

        <Link
          href="/articles"
          className="mt-10 inline-block text-sm font-semibold text-[#99743c] hover:underline"
        >
          ← Barcha maqolalar
        </Link>
      </div>
    </article>
  );
}