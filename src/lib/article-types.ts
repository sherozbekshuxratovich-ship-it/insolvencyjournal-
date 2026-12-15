export const CATEGORIES = [
  "Qonunchilik",
  "Sud amaliyoti",
  "Ekspert tahlili",
  "Moliyaviy sog‘lomlashtirish",
  "Yangiliklar",
  "Ta’lim",
] as const;

export type Category = (typeof CATEGORIES)[number];

const CATEGORY_LABELS: Record<Category, { ru: string; en: string }> = {
  Qonunchilik: { ru: "Законодательство", en: "Legislation" },
  "Sud amaliyoti": { ru: "Судебная практика", en: "Court practice" },
  "Ekspert tahlili": { ru: "Экспертный анализ", en: "Expert analysis" },
  "Moliyaviy sog‘lomlashtirish": {
    ru: "Финансовое оздоровление",
    en: "Financial rehabilitation",
  },
  Yangiliklar: { ru: "Новости", en: "News" },
  "Ta’lim": { ru: "Обучение", en: "Education" },
};

export function localizeCategory(category: string, locale: string): string {
  if (locale !== "ru" && locale !== "en") {
    return category;
  }

  return CATEGORY_LABELS[category as Category]?.[locale] ?? category;
}

export type ArticleStatus = "draft" | "published";

export interface ArticleMeta {
  title: string;
  subtitle: string;
  category: Category;
  authorName: string;
  authorPosition: string;
  publishedAt: string;
  coverUrl: string;
  status: ArticleStatus;
}

export function getTodayIso(): string {
  const today = new Date();

  return [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");
}

export function createEmptyMeta(): ArticleMeta {
  return {
    title: "",
    subtitle: "",
    category: "Qonunchilik",
    authorName: "",
    authorPosition: "",
    publishedAt: "",
    coverUrl: "",
    status: "draft",
  };
}

export function countReadingMinutes(html: string): number {
  const text = html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const words = text ? text.split(" ").length : 0;

  return Math.max(1, Math.ceil(words / 200));
}
export interface ArticlePayload extends ArticleMeta {
  id: string;
  content: string;
  plainText: string;
}

export function validateArticle(
  meta: unknown,
  plainText: string
): string[] {
  const errors: string[] = [];

  if (
    typeof meta !== "object" ||
    meta === null ||
    Array.isArray(meta)
  ) {
    return ["Maqola ma’lumotlari noto‘g‘ri formatda."];
  }

  const data = meta as Partial<ArticleMeta>;

  if (
    typeof data.title !== "string" ||
    data.title.trim().length < 3
  ) {
    errors.push(
      "Sarlavha kamida 3 belgidan iborat bo‘lishi kerak."
    );
  }

  if (
    typeof data.category !== "string" ||
    !CATEGORIES.includes(data.category as Category)
  ) {
    errors.push("Kategoriya noto‘g‘ri.");
  }

  if (
    typeof data.status !== "string" ||
    (data.status !== "draft" && data.status !== "published")
  ) {
    errors.push("Maqola holati noto‘g‘ri.");
  }

  if (
    typeof data.publishedAt !== "string" ||
    data.publishedAt.trim() === ""
  ) {
    errors.push("Nashr sanasi kiritilishi kerak.");
  }

  if (plainText.trim().length < 10) {
    errors.push("Maqola matni juda qisqa.");
  }

  return errors;
}