import { Suspense } from "react";
import { notFound } from "next/navigation";
import NewArticleClient from "../new/NewArticleClient";
import { getArticleBySlug } from "@/lib/articles";

async function EditLoader({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticleBySlug(decodeURIComponent(slug));

  if (!article) {
    notFound();
  }

  return <NewArticleClient initialArticle={article} />;
}

export default function EditArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<p style={{ padding: 24 }}>Yuklanmoqda…</p>}>
      <EditLoader params={params} />
    </Suspense>
  );
}