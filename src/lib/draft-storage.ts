import type { ArticleMeta } from "./article-types";

const DRAFT_KEY = "insolvency-journal:draft";

export interface Draft {
  meta: ArticleMeta;
  html: string;
  savedAt: string;
}

const BLOB_FIGURE =
  /<figure[^>]*>\s*<img[^>]*src="blob:[^"]*"[\s\S]*?<\/figure>/g;

export function saveDraft(
  meta: ArticleMeta,
  html: string
): { removedImages: number } {
  const removedImages = (html.match(BLOB_FIGURE) ?? []).length;
  const cleanHtml = html.replace(BLOB_FIGURE, "");

  const cleanMeta: ArticleMeta = {
    ...meta,
    coverUrl: meta.coverUrl.startsWith("blob:") ? "" : meta.coverUrl,
  };

  const draft: Draft = {
    meta: cleanMeta,
    html: cleanHtml,
    savedAt: new Date().toISOString(),
  };

  localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));

  return {
    removedImages:
      removedImages + (meta.coverUrl.startsWith("blob:") ? 1 : 0),
  };
}

export function loadDraft(): Draft | null {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);

    return raw ? (JSON.parse(raw) as Draft) : null;
  } catch {
    return null;
  }
}