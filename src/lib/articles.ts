import fs from "node:fs";
import path from "node:path";

export interface Article {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  authorName: string;
  authorPosition: string;
  publishedAt: string;
  coverUrl: string;
  readingMinutes: number;
  content: string;
  translations?: Partial<
    Record<
      "ru" | "en",
      Partial<Pick<Article, "title" | "subtitle" | "authorPosition" | "content">>
    >
  >;
}

const ARTICLES_DIR = path.join(process.cwd(), "content", "articles");

export function getAllArticles(): Article[] {
  if (!fs.existsSync(ARTICLES_DIR)) {
    return [];
  }

  return fs
    .readdirSync(ARTICLES_DIR)
    .filter((file) => file.endsWith(".json"))
    .map((file) => {
      try {
        const raw = fs.readFileSync(path.join(ARTICLES_DIR, file), "utf8");

        return JSON.parse(raw) as Article;
      } catch {
        return null;
      }
    })
    .filter(
      (article): article is Article =>
        article !== null && typeof article.slug === "string"
    )
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getArticleBySlug(slug: string): Article | null {
  return getAllArticles().find((article) => article.slug === slug) ?? null;
}

export const DEDICATED_CATEGORIES = ["Yangiliklar", "Ekspert tahlili"] as const;

export function getArticlesByCategory(category: string) {
  return getAllArticles().filter((a) => a.category === category);
}

export function getGeneralArticles() {
  return getAllArticles().filter(
    (a) => !(DEDICATED_CATEGORIES as readonly string[]).includes(a.category)
  );
}

export function localizeArticle(article: Article, locale: string): Article {
  if (locale !== "ru" && locale !== "en") {
    return article;
  }

  const tr = article.translations?.[locale];

  if (!tr) {
    return article;
  }

  return {
    ...article,
    title: tr.title || article.title,
    subtitle: tr.subtitle || article.subtitle,
    authorPosition: tr.authorPosition || article.authorPosition,
    content: tr.content || article.content,
  };
}
const CATEGORY_LABELS: Record<string, { ru: string; en: string }> = {
  Yangiliklar: { ru: "Новости", en: "News" },
  "Ekspert tahlili": { ru: "Экспертный анализ", en: "Expert analysis" },
};

export function localizeCategory(category: string, locale: string): string {
  if (locale !== "ru" && locale !== "en") {
    return category;
  }

  return CATEGORY_LABELS[category]?.[locale] ?? category;
}