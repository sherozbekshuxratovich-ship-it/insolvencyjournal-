import JSZip from "jszip";

import {
  countReadingMinutes,
  type ArticleMeta,
} from "./article-types";

import { getLocalImages } from "./upload-client";

function createSlug(title: string, date: string): string {
  const slug = title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[ʻʼ‘’'`]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/g, "");

  return slug || `maqola-${date || "yangi"}`;
}

function downloadBlob(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = fileName;

  document.body.appendChild(link);
  link.click();
  link.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function exportArticle(
  meta: ArticleMeta,
  html: string
): Promise<string> {
  const slug = createSlug(meta.title, meta.publishedAt);
  const zip = new JSZip();

  let content = html;
  let coverUrl = meta.coverUrl;

  for (const [blobUrl, image] of getLocalImages()) {
    const isCover = coverUrl === blobUrl;

    if (!content.includes(blobUrl) && !isCover) {
      continue;
    }

    const publicPath = `/articles/${slug}/${image.fileName}`;

    zip.file(
      `public/articles/${slug}/${image.fileName}`,
      image.file
    );

    content = content.split(blobUrl).join(publicPath);

    if (isCover) {
      coverUrl = publicPath;
    }
  }

  const article = {
    slug,
    title: meta.title.trim(),
    subtitle: meta.subtitle.trim(),
    category: meta.category,
    authorName: meta.authorName.trim(),
    authorPosition: meta.authorPosition.trim(),
    publishedAt: meta.publishedAt,
    coverUrl,
    readingMinutes: countReadingMinutes(html),
    content,
  };

  zip.file(
    `content/articles/${slug}.json`,
    JSON.stringify(article, null, 2)
  );

  const blob = await zip.generateAsync({ type: "blob" });

  downloadBlob(blob, `${slug}.zip`);

  return slug;
}