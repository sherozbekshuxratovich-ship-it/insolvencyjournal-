import Link from "next/link";

import { formatDate, getAllArticles } from "../../lib/articles";

export const metadata = {
  title: "Maqolalar · Insolvency Journal",
};

export default function ArticlesPage() {
  const articles = getAllArticles();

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

      <div className="mx-auto max-w-[1100px] px-5 py-10 sm:px-8">
        {articles.length === 0 ? (
          <p className="text-sm text-[#10243B]/60">
            Hozircha maqolalar yo‘q.
          </p>
        ) : (
          <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <li key={article.slug}>
                <Link
                  href={`/articles/${article.slug}`}
                  className="group block no-underline"
                >
                  {article.coverUrl && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={article.coverUrl}
                      alt={article.title}
                      className="mb-4 aspect-[16/10] w-full object-cover"
                    />
                  )}

                  <p className="text-[11px] font-semibold uppercase tracking-[3px] text-[#99743C]">
                    {article.category}
                  </p>

                  <h2 className="mt-2 font-serif text-xl font-bold leading-snug group-hover:text-[#99743C]">
                    {article.title}
                  </h2>

                  {article.subtitle && (
                    <p className="mt-2 text-sm text-[#10243B]/70">
                      {article.subtitle}
                    </p>
                  )}

                  <p className="mt-3 text-xs text-[#10243B]/50">
                    {article.authorName} · {formatDate(article.publishedAt)}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}