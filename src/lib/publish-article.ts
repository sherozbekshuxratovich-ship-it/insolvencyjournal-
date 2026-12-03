import { countReadingMinutes, type ArticleMeta } from "./article-types";
import { createSlug } from "./slug";
import { getLocalImages } from "./upload-client";

async function readError(response: Response, fallback: string) {
  const data = (await response.json().catch(() => ({}))) as { error?: string };

  return data.error ?? fallback;
}

/**
 * Maqolani serverga yuboradi: rasmlar alohida yuklanadi, so‘ng bitta commit
 * bilan content/articles va public/articles ga tushadi.
 */
export async function publishArticle(
  meta: ArticleMeta,
  html: string,
  existingSlug?: string,
  onStep?: (text: string) => void
): Promise<string> {
  const slug = existingSlug ?? createSlug(meta.title, meta.publishedAt);

  let content = html;
  let coverUrl = meta.coverUrl;
  const images: { fileName: string; sha: string }[] = [];

  for (const [blobUrl, image] of getLocalImages()) {
    const isCover = coverUrl === blobUrl;

    if (!content.includes(blobUrl) && !isCover) continue;

    onStep?.(`Rasm yuklanmoqda: ${images.length + 1}...`);

    const form = new FormData();
    form.append("file", image.file);

    const response = await fetch("/api/admin/upload", {
      method: "POST",
      body: form,
    });

    if (!response.ok) {
      throw new Error(await readError(response, "Rasm yuklanmadi."));
    }

    const { sha } = (await response.json()) as { sha: string };
    const publicPath = `/articles/${slug}/${image.fileName}`;

    images.push({ fileName: image.fileName, sha });
    content = content.split(blobUrl).join(publicPath);

    if (isCover) coverUrl = publicPath;
  }

  if (content.includes("blob:") || coverUrl.startsWith("blob:")) {
    throw new Error(
      "Ba’zi rasmlar yuklanmagan (sahifa yangilangan bo‘lishi mumkin). Rasmlarni qayta qo‘shing."
    );
  }

  onStep?.("Maqola saqlanmoqda...");

  const response = await fetch("/api/admin/articles", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      slug,
      title: meta.title,
      subtitle: meta.subtitle,
      category: meta.category,
      authorName: meta.authorName,
      authorPosition: meta.authorPosition,
      publishedAt: meta.publishedAt,
      coverUrl,
      content,
      images,
      isEdit: Boolean(existingSlug),
      readingMinutes: countReadingMinutes(html),
    }),
  });

  if (!response.ok) {
    throw new Error(await readError(response, "Maqola saqlanmadi."));
  }

  return slug;
}
