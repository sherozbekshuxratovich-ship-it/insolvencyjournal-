"use client";

import { useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Calendar, ChevronLeft, ChevronRight, Clock } from "lucide-react";

import { Link } from "@/i18n/navigation";
import type { Article } from "@/lib/articles";
import { localizeCategory } from "@/lib/article-types";
import { formatDate } from "@/lib/format";

export function HeroSection({ articles }: { articles: Article[] }) {
  const t = useTranslations("Hero");
  const locale = useLocale();
  const [index, setIndex] = useState(0);
  const slides = articles.slice(0, 3);

  if (slides.length === 0) {
    return (
      <section className="mx-auto max-w-[1536px] px-4 py-10 md:px-8">
        <p className="text-sm text-[#52627a]">{t("empty")}</p>
      </section>
    );
  }

  const article = slides[index % slides.length];

  return (
    <section className="mx-auto max-w-[1536px] px-4 py-8 md:px-8">
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        {/* SLIDER */}
        <div className="relative overflow-hidden rounded-2xl">
          <div className="relative aspect-[16/9] lg:aspect-[2/1]">
            <Image
              src={article.coverUrl}
              alt={article.title}
              fill
              priority
              sizes="(min-width: 1024px) 66vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071d33] via-[#071d33]/70 to-[#071d33]/20" />
          </div>

          <div className="absolute bottom-0 left-0 p-5 md:p-7">
            <span className="inline-block rounded-md bg-[#ff6b00] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
              {localizeCategory(article.category, locale)}
            </span>

            <Link href={`/articles/${article.slug}`}>
              <h1 className="mt-3 max-w-2xl line-clamp-3 font-[family-name:var(--font-serif)] text-xl font-bold leading-tight text-white md:text-2xl lg:text-3xl">
                {article.title}
              </h1>
            </Link>

            <p className="mt-2 hidden max-w-xl line-clamp-2 text-sm text-white/80 md:block">
              {article.subtitle}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-white/70">
              <span className="flex items-center gap-1.5">
                <Calendar size={14} />
                {formatDate(article.publishedAt, locale)}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={14} />
                {t("readingTime", { minutes: article.readingMinutes })}
              </span>
            </div>
          </div>

          {/* Controls */}
          <div className="absolute bottom-6 right-6 flex items-center gap-3">
            <div className="flex gap-2">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === index % slides.length
                      ? "w-6 bg-[#ff6b00]"
                      : "w-2 bg-white/50"
                  }`}
                  aria-label={t("slide", { number: i + 1 })}
                />
              ))}
            </div>

            <button
              onClick={() =>
                setIndex((index - 1 + slides.length) % slides.length)
              }
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur hover:bg-white/30"
              aria-label={t("previous")}
            >
              <ChevronLeft size={18} />
            </button>

            <button
              onClick={() => setIndex((index + 1) % slides.length)}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur hover:bg-white/30"
              aria-label={t("next")}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* LATEST NEWS */}
        <aside className="rounded-2xl border border-[#e5eaf0] bg-white p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-[family-name:var(--font-serif)] text-lg font-bold text-[#0b1930]">
              {t("latest")}
            </h2>
            <Link
              href="/articles"
              className="text-xs font-semibold text-[#ff6b00] hover:underline"
            >
              {t("all")} →
            </Link>
          </div>

          <div className="mt-4 divide-y divide-[#e5eaf0]">
            {articles.slice(0, 3).map((item) => (
              <Link
                key={item.slug}
                href={`/articles/${item.slug}`}
                className="group flex gap-3 py-4"
              >
                <div className="relative h-[85px] w-[140px] shrink-0 overflow-hidden rounded-lg">
                  <Image
                    src={item.coverUrl}
                    alt={item.title}
                    fill
                    sizes="140px"
                    className="object-cover transition group-hover:scale-105"
                  />
                </div>

                <div className="min-w-0">
                  <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-[#0b1930] transition group-hover:text-[#ff6b00]">
                    {item.title}
                  </h3>
                  <div className="mt-2 flex items-center gap-1.5 text-xs text-[#52627a]">
                    <Calendar size={12} />
                    {formatDate(item.publishedAt, locale)}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}