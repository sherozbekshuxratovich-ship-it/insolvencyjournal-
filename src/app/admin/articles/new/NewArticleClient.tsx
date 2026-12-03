"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import type { Article } from "@/lib/articles";
import { exportArticle } from "../../../../lib/export-article";
import { publishArticle } from "../../../../lib/publish-article";
import { extensions } from "../../../../lib/editor/extensions";
import { loadDraft, saveDraft } from "../../../../lib/draft-storage";
import { TextToolbar } from "../../../../components/editor/TextToolbar";
import { MediaToolbar } from "../../../../components/editor/MediaToolbar";
import { Ruler } from "../../../../components/editor/Ruler";
import { MetaPanel } from "../../../../components/editor/MetaPanel";
import { Preview } from "../../../../components/editor/Preview";

import {
  CATEGORIES,
  createEmptyMeta,
  countReadingMinutes,
  getTodayIso,
  type ArticleMeta,
  type Category,
} from "../../../../lib/article-types";

type SaveStatus =
  | "idle"
  | "saving"
  | "saved"
  | "error"
  | "published";

const A4_WIDTH = 794;

function metaFromArticle(article: Article): ArticleMeta {
  const category = (CATEGORIES as readonly string[]).includes(article.category)
    ? (article.category as Category)
    : "Qonunchilik";

  return {
    title: article.title,
    subtitle: article.subtitle,
    category,
    authorName: article.authorName,
    authorPosition: article.authorPosition,
    publishedAt: article.publishedAt,
    coverUrl: article.coverUrl,
    status: "published",
  };
}

export default function NewArticlePage({
  initialArticle,
}: {
  initialArticle?: Article;
}) {
  const isEdit = Boolean(initialArticle);

  const [meta, setMeta] = useState<ArticleMeta>(() =>
    initialArticle ? metaFromArticle(initialArticle) : createEmptyMeta()
  );
  const [documentHtml, setDocumentHtml] = useState(
    initialArticle?.content ?? ""
  );
  const [view, setView] = useState<"editor" | "preview">("editor");
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  const editor = useEditor({
    immediatelyRender: false,
    extensions,
    content: initialArticle?.content ?? "",
    editorProps: {
      attributes: {
        class: "journal-editor focus:outline-none",
        spellcheck: "true",
      },
    },
  });

  const updateMeta = useCallback(
    (patch: Partial<ArticleMeta>) => {
      setMeta((current) => ({
        ...current,
        ...patch,
      }));
    },
    []
  );

  useEffect(() => {
    setMeta((current) =>
      current.publishedAt
        ? current
        : { ...current, publishedAt: getTodayIso() }
    );
  }, []);

  const handleSaveDraft = () => {
    const { removedImages } = saveDraft(meta, documentHtml);

    setSaveStatus("saved");
    setMessage(
      removedImages > 0
        ? `Qoralama saqlandi. ${removedImages} ta rasm saqlanmadi, ularni qayta qo‘shing yoki ZIP eksport qiling.`
        : "Qoralama saqlandi."
    );
  };

  useEffect(() => {
    if (!editor || initialArticle) {
      return;
    }

    const draft = loadDraft();

    if (!draft) {
      return;
    }

    setMeta(draft.meta);
    editor.commands.setContent(draft.html);
    setDocumentHtml(editor.getHTML());
    setSaveStatus("saved");
    setMessage("Oxirgi qoralama tiklandi.");
  }, [editor, initialArticle]);

  const handleExport = async () => {
    if (meta.title.trim().length < 3) {
      setSaveStatus("error");
      setMessage("Eksport uchun maqola sarlavhasini kiriting.");
      return;
    }

    setSaving(true);
    setMessage("");

    try {
      const slug = await exportArticle(meta, documentHtml);

      setSaveStatus("saved");
      setMessage(`Tayyor: ${slug}.zip yuklab olindi.`);
    } catch (problem) {
      setSaveStatus("error");

      setMessage(
        problem instanceof Error
          ? problem.message
          : "Eksport qilishda xatolik yuz berdi."
      );
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    if (!editor) {
      return;
    }
    const update = () => {
      setDocumentHtml(editor.getHTML());
    };

    update();

    editor.on("update", update);

    return () => {
      editor.off("update", update);
    };
  }, [editor]);

  const readingMinutes = useMemo(() => {
    return countReadingMinutes(documentHtml);
  }, [documentHtml]);

  const handlePublish = async () => {
    if (saving) {
      return;
    }

    if (meta.title.trim().length < 3) {
      setSaveStatus("error");
      setMessage("Nashr uchun maqola sarlavhasini kiriting.");
      return;
    }

    setSaving(true);
    setMessage("");
    setSaveStatus("saving");

    try {
      await publishArticle(
        { ...meta, status: "published" },
        documentHtml,
        initialArticle?.slug,
        setMessage
      );

      setSaveStatus("published");
      setMessage(
        "Maqola GitHub'ga saqlandi. Sayt 1–2 daqiqada yangilanadi."
      );
    } catch (problem) {
      setSaveStatus("error");
      setMessage(
        problem instanceof Error
          ? problem.message
          : "Nashr qilishda kutilmagan xatolik yuz berdi."
      );
    } finally {
      setSaving(false);
    }
  };

  if (!editor) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F5F4F0] p-6">
        <p className="text-sm text-[#10243B]/60">
          Muharrir yuklanmoqda...
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F5F4F0] pb-16">
      <header className="sticky top-0 z-40 border-b border-[#D9D4CA] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div>
            <h1 className="text-lg font-semibold text-[#10243B]">
              {isEdit ? "Maqolani tahrirlash" : "Yangi maqola"}
            </h1>

            <p className="text-xs text-[#10243B]/55">
              A4 muharrir · {readingMinutes} daqiqa o‘qish
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setView("editor")}
              className={[
                "rounded-md px-3 py-2 text-sm transition",
                view === "editor"
                  ? "bg-[#10243B] text-white"
                  : "text-[#10243B] hover:bg-[#EEEDE9]",
              ].join(" ")}
            >
              Tahrirlash
            </button>

            <button
              type="button"
              onClick={() => setView("preview")}
              className={[
                "rounded-md px-3 py-2 text-sm transition",
                view === "preview"
                  ? "bg-[#10243B] text-white"
                  : "text-[#10243B] hover:bg-[#EEEDE9]",
              ].join(" ")}
            >
              Oldindan ko‘rish
            </button>

                        {!isEdit && (
  <button
    type="button"
    onClick={handleSaveDraft}
    className="rounded-md border border-[#DDD9D0] px-4 py-2 text-sm hover:bg-[#F8F7F3]"
  >
    Qoralamani saqlash
  </button>
)}

                        <button
              type="button"
              disabled={saving}
              onClick={() => {
                void handleExport();
              }}
              className="rounded-md border border-[#DDD9D0] px-4 py-2 text-sm hover:bg-[#F8F7F3] disabled:opacity-50"
            >
              {saving ? "Tayyorlanmoqda..." : "Eksport (ZIP)"}
            </button>

            <button
              type="button"
              disabled={saving}
              onClick={() => {
                void handlePublish();
              }}
              className="rounded-md bg-[#C49A5A] px-4 py-2 text-sm font-semibold text-[#10243B] hover:bg-[#B58A4A] disabled:opacity-50"
            >
              {saving ? "Yuborilmoqda..." : "Nashr qilish"}
            </button>
          </div>
        </div>

        {message && (
          <div
            role="status"
            className={[
              "mx-auto max-w-[1440px] px-4 pb-3 sm:px-6",
              saveStatus === "error"
                ? "text-red-600"
                : "text-green-700",
            ].join(" ")}
          >
            {message}
          </div>
        )}
      </header>

      {view === "preview" ? (
        <div className="mx-auto max-w-[1440px] px-0 py-0 sm:px-6 sm:py-6">
          <Preview
            meta={meta}
            html={documentHtml}
            readingMinutes={readingMinutes}
          />
        </div>
      ) : (
        <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6">
          <MetaPanel
            meta={meta}
            onChange={updateMeta}
            readingMinutes={readingMinutes}
          />

          <div className="mt-6 rounded-xl border border-[#DDD9D0] bg-white p-4 shadow-sm sm:p-6">
            <TextToolbar editor={editor} />

            <div className="mt-4 border-t border-[#EEEDE9] pt-4">
              <MediaToolbar editor={editor} />
            </div>

            <div className="mt-4 border-t border-[#EEEDE9] pt-4">
              <Ruler editor={editor} />
            </div>

                        <div className="mt-6 flex justify-center overflow-x-auto pb-4">
              <div style={{ width: A4_WIDTH, flexShrink: 0 }}>
                <EditorContent editor={editor} />
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}