import { Suspense } from "react";
import NewArticleClient from "./NewArticleClient";

export default function NewArticlePage() {
  return (
    <Suspense fallback={<p style={{ padding: 24 }}>Yuklanmoqda…</p>}>
      <NewArticleClient />
    </Suspense>
  );
}
