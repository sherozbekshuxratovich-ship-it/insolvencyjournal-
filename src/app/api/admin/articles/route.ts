import { NextResponse } from "next/server";

import { CATEGORIES, countReadingMinutes } from "@/lib/article-types";
import { commitFiles, listFiles, type CommitFile } from "@/lib/github";

interface Body {
  slug?: unknown;
  title?: unknown;
  subtitle?: unknown;
  category?: unknown;
  authorName?: unknown;
  authorPosition?: unknown;
  publishedAt?: unknown;
  coverUrl?: unknown;
  content?: unknown;
  images?: unknown;
  isEdit?: unknown;
}

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const IMAGE_FILE = /^[a-zA-Z0-9-]+\.(png|jpg|webp)$/;
const SHA = /^[0-9a-f]{40}$/;

const str = (value: unknown) => (typeof value === "string" ? value : "");

export async function POST(request: Request) {
  let body: Body;

  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ error: "So‘rov noto‘g‘ri." }, { status: 400 });
  }

  const slug = str(body.slug);
  const title = str(body.title).trim();
  const content = str(body.content);
  const category = str(body.category);
  const publishedAt = str(body.publishedAt);
  const plain = content.replace(/<[^>]*>/g, " ").trim();

  if (!SLUG.test(slug) || slug.length > 100) {
    return NextResponse.json({ error: "Slug noto‘g‘ri." }, { status: 400 });
  }
  if (title.length < 3) {
    return NextResponse.json(
      { error: "Sarlavha kamida 3 belgi bo‘lishi kerak." },
      { status: 400 }
    );
  }
  if (!(CATEGORIES as readonly string[]).includes(category)) {
    return NextResponse.json({ error: "Kategoriya noto‘g‘ri." }, { status: 400 });
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(publishedAt)) {
    return NextResponse.json({ error: "Sana noto‘g‘ri." }, { status: 400 });
  }
  if (plain.length < 10) {
    return NextResponse.json({ error: "Maqola matni juda qisqa." }, { status: 400 });
  }

  const files: CommitFile[] = [];
  const images = Array.isArray(body.images) ? body.images : [];

  for (const image of images as { fileName?: unknown; sha?: unknown }[]) {
    const fileName = str(image?.fileName);
    const sha = str(image?.sha);

    if (!IMAGE_FILE.test(fileName) || !SHA.test(sha)) {
      return NextResponse.json({ error: "Rasm ma’lumoti noto‘g‘ri." }, { status: 400 });
    }

    files.push({ path: `public/articles/${slug}/${fileName}`, blobSha: sha });
  }

  const article = {
    slug,
    title,
    subtitle: str(body.subtitle).trim(),
    category,
    authorName: str(body.authorName).trim(),
    authorPosition: str(body.authorPosition).trim(),
    publishedAt,
    coverUrl: str(body.coverUrl),
    readingMinutes: countReadingMinutes(content),
    content,
  };

  files.push({
    path: `content/articles/${slug}.json`,
    text: JSON.stringify(article, null, 2) + "\n",
  });

  try {
    await commitFiles(
      files,
      `${body.isEdit ? "Maqola tahrirlandi" : "Yangi maqola"}: ${title}`
    );

    return NextResponse.json({ ok: true, slug });
  } catch (problem) {
    return NextResponse.json(
      {
        error:
          problem instanceof Error ? problem.message : "Saqlashda xatolik.",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  const body = (await request.json().catch(() => null)) as {
    slug?: unknown;
  } | null;
  const slug = str(body?.slug);

  if (!SLUG.test(slug) || slug.length > 100) {
    return NextResponse.json({ error: "Slug noto‘g‘ri." }, { status: 400 });
  }

  try {
    const [article, images] = await Promise.all([
      listFiles(`content/articles/${slug}.json`),
      listFiles(`public/articles/${slug}`),
    ]);

    if (article.length === 0) {
      return NextResponse.json(
        { error: "Maqola topilmadi yoki allaqachon o‘chirilgan." },
        { status: 404 }
      );
    }

    await commitFiles(
      [...article, ...images].map((path) => ({ path, remove: true as const })),
      `Maqola o‘chirildi: ${slug}`
    );

    return NextResponse.json({ ok: true });
  } catch (problem) {
    return NextResponse.json(
      {
        error:
          problem instanceof Error ? problem.message : "O‘chirishda xatolik.",
      },
      { status: 500 }
    );
  }
}
