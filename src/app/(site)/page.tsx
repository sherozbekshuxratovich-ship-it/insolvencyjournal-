import Image from "next/image";
import Link from "next/link";
import { formatDate, getAllArticles } from "@/lib/articles";

export default function HomePage() {
  const articles = getAllArticles().slice(0, 6);
  const featured = articles[0];
  const rest = articles.slice(1, 4);

  return (
    <div>
      {/* HERO */}
      <section className="border-b border-[#d9d4ca] bg-[#10243b] text-white">
        <div className="mx-auto max-w-5xl px-5 py-16 md:py-24">
          <div className="text-xs font-semibold tracking-[3px] text-[#c49a5a]">
            INSOLVENCY JOURNAL
          </div>

          <h1 className="mt-6 max-w-3xl font-[family-name:var(--font-serif)] text-4xl font-bold leading-tight md:text-6xl">
            To‘lovga qobiliyatsizlik va bankrotlik bo‘yicha mustaqil tahlil
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
            Qonunchilik, sud amaliyoti, korxonalarni moliyaviy
            sog‘lomlashtirish va moliyaviy inqirozlarni boshqarish
            masalalarida amaliy maqolalar va ekspert tahlillar.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/articles"
              className="rounded-md bg-[#c49a5a] px-6 py-3 text-sm font-bold text-[#10243b] transition hover:bg-[#d5b37c]"
            >
              Maqolalarni ko‘rish
            </Link>

            <Link
              href="/articles"
              className="rounded-md border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:border-[#c49a5a] hover:text-[#c49a5a]"
            >
              So‘nggi tahlillar
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED ARTICLE */}
      {featured && (
        <section className="border-b border-[#d9d4ca] bg-white">
          <div className="mx-auto max-w-5xl px-5 py-14">
            <div className="text-xs font-semibold tracking-[3px] text-[#99743c]">
              ASOSIY MATERIAL
            </div>

            <Link
              href={`/articles/${featured.slug}`}
              className="group mt-6 grid gap-8 md:grid-cols-[1.1fr_1fr]"
            >
              <div className="relative aspect-[16/9] overflow-hidden border border-[#d9d4ca]">
                <Image
                  src={featured.coverUrl}
                  alt={featured.title}
                  fill
                  className="object-cover transition duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-col justify-center">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#99743c]">
                  {featured.category}
                </span>

                <h2 className="mt-4 font-[family-name:var(--font-serif)] text-3xl font-bold leading-tight text-[#10243b] transition group-hover:text-[#99743c] md:text-4xl">
                  {featured.title}
                </h2>

                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  {featured.subtitle}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                  <span className="font-semibold text-[#10243b]">
                    {featured.authorName}
                  </span>
                  <span>•</span>
                  <span>{formatDate(featured.publishedAt)}</span>
                  <span>•</span>
                  <span>{featured.readingMinutes} daqiqa o‘qish</span>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* LATEST ARTICLES */}
      <section className="mx-auto max-w-5xl px-5 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-xs font-semibold tracking-[3px] text-[#99743c]">
              SO‘NGGI MAQOLALAR
            </div>
            <h2 className="mt-3 font-[family-name:var(--font-serif)] text-3xl font-bold text-[#10243b]">
              Jurnal materiallari
            </h2>
          </div>

          <Link
            href="/articles"
            className="text-sm font-semibold text-[#99743c] hover:underline"
          >
            Barcha maqolalar →
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((article) => (
            <Link
              key={article.slug}
              href={`/articles/${article.slug}`}
              className="group flex h-full flex-col border border-[#d9d4ca] bg-white transition hover:border-[#b58a4a] hover:shadow-lg"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src={article.coverUrl}
                  alt={article.title}
                  fill
                  className="object-cover transition duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#99743c]">
                  {article.category}
                </span>

                <h3 className="mt-3 font-[family-name:var(--font-serif)] text-xl font-bold leading-snug text-[#10243b] transition group-hover:text-[#99743c]">
                  {article.title}
                </h3>

                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-600">
                  {article.subtitle}
                </p>

                <div className="mt-auto pt-6 text-xs text-slate-500">
                  {formatDate(article.publishedAt)} •{" "}
                  {article.readingMinutes} daqiqa
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section className="border-y border-[#d9d4ca] bg-white">
        <div className="mx-auto grid max-w-5xl gap-10 px-5 py-16 md:grid-cols-2">
          <div>
            <div className="text-xs font-semibold tracking-[3px] text-[#99743c]">
              JURNAL HAQIDA
            </div>
            <h2 className="mt-3 font-[family-name:var(--font-serif)] text-3xl font-bold text-[#10243b]">
              Huquqiy tahlil va amaliy yechimlar
            </h2>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-slate-600">
            <p>
              Insolvency Journal to‘lovga qobiliyatsizlik, bankrotlik va
              moliyaviy sog‘lomlashtirish sohasidagi dolzarb masalalarni
              yoritadi.
            </p>
            <p>
              Platforma qonunchilik o‘zgarishlari, sud amaliyoti va xalqaro
              tajribani o‘rganib, amaliy tahlillar va tavsiyalarni taqdim
              etadi.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}