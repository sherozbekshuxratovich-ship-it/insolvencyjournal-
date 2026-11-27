"use client";

import { useRef, useState, type ReactNode } from "react";
import { useEditorState, type Editor } from "@tiptap/react";
import { NodeSelection, type Transaction } from "@tiptap/pm/state";

import { uploadImage } from "../../lib/upload-client";

interface ButtonProps {
  children: ReactNode;
  title: string;
  disabled?: boolean;
  active?: boolean;
  danger?: boolean;
  onClick: () => void;
}

function MediaButton({
  children,
  title,
  disabled = false,
  active = false,
  danger = false,
  onClick,
}: ButtonProps) {
  return (
    <button
      type="button"
      title={title}
      aria-label={title}
      aria-pressed={active}
      disabled={disabled}
      onMouseDown={(event) => event.preventDefault()}
      onClick={onClick}
      className={[
        "min-h-9 rounded px-2.5 text-sm transition",
        "disabled:cursor-not-allowed disabled:opacity-35",
        "focus-visible:outline-2 focus-visible:outline-[#B58A4A]",
        active
          ? "bg-[#10243B] text-white"
          : danger
            ? "text-red-600 hover:bg-red-50"
            : "text-[#10243B] hover:bg-[#EEEDE9]",
      ].join(" ")}
    >
      {children}
    </button>
  );
}

export function MediaToolbar({ editor }: { editor: Editor }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const busyRef = useRef(false);

  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState("");

  const state = useEditorState({
    editor,

    selector: ({ editor: current }) => {
      const figure = current.getAttributes("figure");

      return {
        inFigure: current.isActive("figure"),
        inTable: current.isActive("table"),
        width: Number(figure.width ?? 100),
        alignment: String(figure.align ?? "center"),
      };
    },
  });

  const chain = () => editor.chain().focus();

  const insertImage = async (file: File | undefined) => {
    if (!file || busyRef.current || editor.isDestroyed) {
      return;
    }

    busyRef.current = true;
    setError("");
    setProgress(0);

    let bookmark = editor.state.selection.getBookmark();

    const trackPosition = ({
      transaction,
    }: {
      transaction: Transaction;
    }) => {
      bookmark = bookmark.map(transaction.mapping);
    };

    editor.on("transaction", trackPosition);

    try {
      const url = await uploadImage(file, setProgress);

      if (editor.isDestroyed) {
        return;
      }

      const selection = bookmark.resolve(editor.state.doc);

      editor.view.dispatch(
        editor.state.tr.setSelection(selection)
      );

      const inserted = chain()
        .insertContent([
          {
            type: "figure",
            attrs: {
              src: url,
              alt: file.name,
              width: 100,
              align: "center",
            },
          },
          {
            type: "paragraph",
          },
        ])
        .run();

      if (!inserted) {
        throw new Error(
          "Rasm yuklandi, lekin bu joyga qo‘shib bo‘lmadi."
        );
      }
    } catch (problem) {
      setError(
        problem instanceof Error
          ? problem.message
          : "Rasm yuklashda xatolik yuz berdi."
      );
    } finally {
      editor.off("transaction", trackPosition);

      busyRef.current = false;
      setProgress(null);

      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  };

  const setWidth = (width: number) => {
    chain().updateAttributes("figure", { width }).run();
  };

  const setAlignment = (
    align: "left" | "center" | "right"
  ) => {
    chain().updateAttributes("figure", { align }).run();
  };

  const editCaption = () => {
    const { selection } = editor.state;

    if (
      selection instanceof NodeSelection &&
      selection.node.type.name === "figure"
    ) {
      chain().setTextSelection(selection.from + 1).run();
      return;
    }

    const { $from } = selection;

    for (let depth = $from.depth; depth > 0; depth -= 1) {
      if ($from.node(depth).type.name === "figure") {
        chain().setTextSelection($from.start(depth)).run();
        return;
      }
    }
  };

  return (
    <div className="space-y-2">
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        aria-label="Maqolaga rasm yuklash"
        className="hidden"
        onChange={(event) => {
          void insertImage(event.target.files?.[0]);
        }}
      />

      <div className="flex flex-wrap items-center gap-1.5">
        <MediaButton
          title="PNG, JPG yoki WEBP rasm yuklash"
          disabled={progress !== null}
          onClick={() => inputRef.current?.click()}
        >
          {progress === null
            ? "Rasm qo‘shish"
            : progress < 100
              ? `Yuklanmoqda: ${progress}%`
              : "Serverda saqlanmoqda..."}
        </MediaButton>

        {[25, 50, 75, 100].map((width) => (
          <MediaButton
            key={width}
            title={`Rasm kengligi: ${width}%`}
            disabled={!state.inFigure}
            active={state.inFigure && state.width === width}
            onClick={() => setWidth(width)}
          >
            {width}%
          </MediaButton>
        ))}

        <MediaButton
          title="Rasmni chapga tekislash"
          disabled={!state.inFigure}
          active={state.inFigure && state.alignment === "left"}
          onClick={() => setAlignment("left")}
        >
          Chap
        </MediaButton>

        <MediaButton
          title="Rasmni markazga tekislash"
          disabled={!state.inFigure}
          active={state.inFigure && state.alignment === "center"}
          onClick={() => setAlignment("center")}
        >
          Markaz
        </MediaButton>

        <MediaButton
          title="Rasmni o‘ngga tekislash"
          disabled={!state.inFigure}
          active={state.inFigure && state.alignment === "right"}
          onClick={() => setAlignment("right")}
        >
          O‘ng
        </MediaButton>

        <MediaButton
          title="Rasm izohini yozish yoki tahrirlash"
          disabled={!state.inFigure}
          onClick={editCaption}
        >
          Rasm izohi
        </MediaButton>

        <MediaButton
          title="Tanlangan rasm va izohini o‘chirish"
          disabled={!state.inFigure}
          danger
          onClick={() => {
            chain().deleteNode("figure").run();
          }}
        >
          Rasmni o‘chirish
        </MediaButton>
      </div>

      {progress !== null && (
        <div
          role="progressbar"
          aria-label="Rasm yuklash"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
          className="h-1.5 overflow-hidden rounded bg-[#EEEDE9]"
        >
          <div
            className="h-full bg-[#B58A4A] transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      <div className="flex flex-wrap items-center gap-1.5">
        <MediaButton
          title="Sarlavha qatorli 3 × 3 jadval qo‘shish"
          disabled={state.inTable}
          onClick={() => {
            chain()
              .insertTable({
                rows: 3,
                cols: 3,
                withHeaderRow: true,
              })
              .run();
          }}
        >
          Jadval qo‘shish
        </MediaButton>

        <MediaButton
          title="Tanlangan qatordan oldin qator qo‘shish"
          disabled={!state.inTable}
          onClick={() => { chain().addRowBefore().run(); }}
        >
          Yuqoriga qator
        </MediaButton>

        <MediaButton
          title="Tanlangan qatordan keyin qator qo‘shish"
          disabled={!state.inTable}
          onClick={() => { chain().addRowAfter().run(); }}
        >
          Pastga qator
        </MediaButton>

        <MediaButton
          title="Tanlangan qatorni o‘chirish"
          disabled={!state.inTable}
          onClick={() => { chain().deleteRow().run(); }}
        >
          Qatorni o‘chirish
        </MediaButton>

        <MediaButton
          title="Chapga ustun qo‘shish"
          disabled={!state.inTable}
          onClick={() => { chain().addColumnBefore().run(); }}
        >
          Chapga ustun
        </MediaButton>

        <MediaButton
          title="O‘ngga ustun qo‘shish"
          disabled={!state.inTable}
          onClick={() => { chain().addColumnAfter().run(); }}
        >
          O‘ngga ustun
        </MediaButton>

        <MediaButton
          title="Tanlangan ustunni o‘chirish"
          disabled={!state.inTable}
          onClick={() => { chain().deleteColumn().run(); }}
        >
          Ustunni o‘chirish
        </MediaButton>

        <MediaButton
          title="Sarlavha qatorini yoqish yoki o‘chirish"
          disabled={!state.inTable}
          onClick={() => { chain().toggleHeaderRow().run(); }}
        >
          Sarlavha qatori
        </MediaButton>

        <MediaButton
          title="Jadvalni butunlay o‘chirish"
          disabled={!state.inTable}
          danger
          onClick={() => { chain().deleteTable().run(); }}
        >
          Jadvalni o‘chirish
        </MediaButton>
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}