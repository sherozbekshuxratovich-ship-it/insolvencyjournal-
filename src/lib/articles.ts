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

export function formatDate(value: string): string {
  const date = new Date(`${value}T12:00:00`);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return new Intl.DateTimeFormat("uz-UZ", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}