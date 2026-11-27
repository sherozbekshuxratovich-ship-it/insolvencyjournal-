"use client";

import { useEffect, useState } from "react";
import DOMPurify from "dompurify";

import type { ArticleMeta } from "../../lib/article-types";

interface RecommendedArticle {
  id: string;
  title: string;
  category: string;
  href: string;
}

interface PreviewProps {
  meta: ArticleMeta;
  html: string;
  readingMinutes: number;
  recommended?: RecommendedArticle[];
}

function formatDate(value: string): string {
  if (!value) {
    return "Sana belgilanmagan";
  }

  const date = new Date(`${value}T12:00:00`);

  if (Number.isNaN(date.getTime())) {
    return "Sana noto‘g‘ri";
  }

  return new Intl.DateTimeFormat("uz-UZ", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

function Advertisement({ tall = false }: { tall?: boolean }) {
  return (
    <div
      className={[
        "flex items-center justify-center",
        "border border-dashed border-[#D9D4CA]",
        "bg-[#F8F7F3] text-center",
        tall ? "min-h-96" : "min-h-60",
      ].join(" ")}
    >
      <div>
        <p className="text-[10px] uppercase tracking-[3px] text-[#8C8C8C]">
          Reklama uchun joy
        </p>

        <p className="mt-2 text-xs text-[#A5A5A5]">
          INSOLVENCY JOURNAL
        </p>
      </div>
    </div>
  );
}

export function Preview({
  meta,
  html,
  readingMinutes,
  recommended = [],
}: PreviewProps) {
  const [safeHtml, setSafeHtml] = useState("");

  useEffect(() => {
       const clean = DOMPurify.sanitize(html, {
      USE_PROFILES: { html: true },
      FORBID_TAGS: ["style", "form", "input", "button"],
      ALLOWED_URI_REGEXP:
        /^(?:(?:https?|mailto|tel|blob):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i,
    });

    setSafeHtml(clean);
  }, [html]);

  const validRecommendations = recommended.filter((article) => {
    return (
      article.href.startsWith("/") &&
      !article.href.startsWith("//")
    );
  });

  return (
    <div className="journal-preview bg-white text-[#10243B]">
      <div className="border-b border-[#E5E1D8] bg-[#F8F7F3] px-4 py-2 text-center text-xs text-[#10243B]/60">
        Oldindan ko‘rish — bu maqola hali avtomatik nashr etilmaydi
      </div>

      <header className="border-b border-[#D9D4CA]">
        <div className="mx-auto max-w-[1100px] px-4 py-7 text-center">
          <a
            href="/"
            className="inline-block text-[#10243B] no-underline"
          >
            <div className="font-serif text-3xl font-bold tracking-wide sm:text-4xl">
              INSOLVENCY
              <span className="text-[#B58A4A]">.</span>
            </div>

            <div className="mt-2 text-[9px] tracking-[5px]">
              JOURNAL · UZBEKISTAN
            </div>
          </a>
        </div>

        <nav
          aria-label="Oldindan ko‘rish navigatsiyasi"
          className="flex flex-wrap justify-center gap-6 border-t border-[#EEEDE9] px-4 py-3 text-xs"
        >
          <a href="#preview-article" className="hover:text-[#B58A4A]">
            Maqola
          </a>

          <a href="#preview-author" className="hover:text-[#B58A4A]">
            Muallif
          </a>

          <a
            href="#preview-recommended"
            className="hover:text-[#B58A4A]"
          >
            Tavsiya etiladi
          </a>
        </nav>
      </header>

      <div className="mx-auto grid max-w-[1100px] gap-10 px-5 py-10 sm:px-8 lg:grid-cols-[minmax(0,680px)_minmax(0,280px)] lg:gap-12 lg:py-14">
        <article
          id="preview-article"
          className="min-w-0 scroll-mt-24"
        >
          <p className="mb-5 text-[11px] font-semibold uppercase tracking-[3px] text-[#99743C]">
            {meta.category}
          </p>

          <h1 className="break-words font-serif text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            {meta.title.trim() || "Maqola sarlavhasi"}
          </h1>

          {meta.subtitle.trim() && (
            <p className="mt-5 font-serif text-lg leading-relaxed text-[#10243B]/70 sm:text-xl">
              {meta.subtitle}
            </p>
          )}

          <div
            id="preview-author"
            className="mt-7 scroll-mt-24 border-y border-[#E5E1D8] py-4"
          >
            <p className="text-sm font-semibold">
              {meta.authorName.trim() || "Muallif ko‘rsatilmagan"}
            </p>

            {meta.authorPosition.trim() && (
              <p className="mt-1 text-xs text-[#10243B]/60">
                {meta.authorPosition}
              </p>
            )}

            <p className="mt-2 text-xs text-[#10243B]/50">
              {formatDate(meta.publishedAt)}
              {" · "}
              {readingMinutes} daqiqa o‘qish
            </p>
          </div>

          {meta.coverUrl && (
            <figure className="my-8">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={meta.coverUrl}
                alt={meta.title || "Maqola muqovasi"}
                className="block h-auto w-full"
              />
            </figure>
          )}

          <div
            className="article-body mt-8"
            dangerouslySetInnerHTML={{ __html: safeHtml }}
          />
        </article>

        <aside className="min-w-0 space-y-8">
          <section
            id="preview-recommended"
            className="scroll-mt-24"
          >
            <h2 className="border-b-2 border-[#10243B] pb-3 text-xs font-semibold uppercase tracking-[2px]">
              Tavsiya etiladi
            </h2>

            {validRecommendations.length > 0 ? (
              <ul>
                {validRecommendations.map((article) => (
                  <li
                    key={article.id}
                    className="border-b border-[#E5E1D8] py-4"
                  >
                    <p className="mb-2 text-[10px] uppercase tracking-wider text-[#99743C]">
                      {article.category}
                    </p>

                    <a
                      href={article.href}
                      className="font-serif text-base leading-snug hover:text-[#99743C]"
                    >
                      {article.title}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="py-4 text-sm leading-relaxed text-[#10243B]/50">
                Haqiqiy maqolalar ro‘yxati ulangach, tavsiyalar shu
                yerda ko‘rinadi.
              </p>
            )}
          </section>

          <Advertisement />

          <div className="hidden lg:block">
            <Advertisement tall />
          </div>
        </aside>
      </div>

      <footer className="border-t border-[#D9D4CA] px-4 py-6 text-center">
        <p className="text-[10px] tracking-[3px] text-[#10243B]/50">
          INSOLVENCY JOURNAL · UZBEKISTAN
        </p>
      </footer>
    </div>
  );
}