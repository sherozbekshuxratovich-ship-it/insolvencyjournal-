"use client";

import { useState, type ReactNode } from "react";
import { useEditorState, type Editor } from "@tiptap/react";

interface ButtonProps {
  children: ReactNode;
  title: string;
  active?: boolean;
  disabled?: boolean;
  onClick: () => void;
}

function ToolButton({
  children,
  title,
  active = false,
  disabled = false,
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
        "min-h-9 min-w-9 rounded px-2.5 text-sm",
        "transition disabled:cursor-not-allowed disabled:opacity-35",
        "focus-visible:outline-2 focus-visible:outline-[#B58A4A]",
        active
          ? "bg-[#10243B] text-white"
          : "text-[#10243B] hover:bg-[#EEEDE9]",
      ].join(" ")}
    >
      {children}
    </button>
  );
}

const selectClass =
  "h-9 max-w-full rounded border border-[#DDD9D0] " +
  "bg-white px-2 text-sm text-[#10243B] outline-none " +
  "focus:border-[#B58A4A]";

const fontSizes = [10, 11, 12, 14, 16, 18, 20, 24, 28, 32, 36];

const fontFamilies = [
  { label: "Georgia", value: "Georgia, serif" },
  { label: "Times New Roman", value: "Times New Roman, serif" },
  { label: "Arial", value: "Arial, sans-serif" },
  { label: "Verdana", value: "Verdana, sans-serif" },
  { label: "Courier New", value: "Courier New, monospace" },
];

export function TextToolbar({ editor }: { editor: Editor }) {
  const [linkError, setLinkError] = useState("");

  const state = useEditorState({
    editor,

    selector: ({ editor: current }) => {
      const textStyle = current.getAttributes("textStyle");

      return {
        bold: current.isActive("bold"),
        italic: current.isActive("italic"),
        underline: current.isActive("underline"),
        strike: current.isActive("strike"),
        superscript: current.isActive("superscript"),
        subscript: current.isActive("subscript"),
        highlight: current.isActive("highlight"),
        link: current.isActive("link"),
        bulletList: current.isActive("bulletList"),
        orderedList: current.isActive("orderedList"),
        blockquote: current.isActive("blockquote"),

        heading: current.isActive("heading", { level: 1 })
          ? "1"
          : current.isActive("heading", { level: 2 })
            ? "2"
            : current.isActive("heading", { level: 3 })
              ? "3"
              : "paragraph",

        alignment: current.isActive({ textAlign: "center" })
          ? "center"
          : current.isActive({ textAlign: "right" })
            ? "right"
            : current.isActive({ textAlign: "justify" })
              ? "justify"
              : "left",

        fontFamily: String(textStyle.fontFamily ?? ""),
        fontSize: String(textStyle.fontSize ?? ""),
        color: String(textStyle.color ?? ""),
        lineHeight: String(textStyle.lineHeight ?? ""),

        canUndo: current.can().undo(),
        canRedo: current.can().redo(),
      };
    },
  });

  const chain = () => editor.chain().focus();

  const editLink = () => {
    setLinkError("");

    const previous = String(
      editor.getAttributes("link").href ?? ""
    );

    const answer = window.prompt(
      "Havola manzilini kiriting. O‘chirish uchun bo‘sh qoldiring:",
      previous
    );

    if (answer === null) {
      return;
    }

    const input = answer.trim();

    if (!input) {
      chain().extendMarkRange("link").unsetLink().run();
      return;
    }

    const href = /^[a-z][a-z0-9+.-]*:/i.test(input)
      ? input
      : `https://${input}`;

    try {
      const url = new URL(href);

      if (!["http:", "https:", "mailto:", "tel:"].includes(url.protocol)) {
        setLinkError("Bu turdagi havolaga ruxsat berilmagan.");
        return;
      }

      const applied = chain()
        .extendMarkRange("link")
        .setLink({ href })
        .run();

      if (!applied) {
        setLinkError("Havolani qo‘llab bo‘lmadi. Matnni tanlang.");
      }
    } catch {
      setLinkError("Havola manzili noto‘g‘ri kiritilgan.");
    }
  };

  const colorValue = /^#[0-9a-f]{6}$/i.test(state.color)
    ? state.color
    : "#10243B";

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-1.5">
        <ToolButton
          title="Bekor qilish — Ctrl+Z"
          disabled={!state.canUndo}
          onClick={() => { chain().undo().run(); }}
        >
          ↶
        </ToolButton>

        <ToolButton
          title="Qaytarish — Ctrl+Shift+Z"
          disabled={!state.canRedo}
          onClick={() => { chain().redo().run(); }}
        >
          ↷
        </ToolButton>

        <select
          aria-label="Matn yoki sarlavha"
          className={selectClass}
          value={state.heading}
          onChange={(event) => {
            const value = event.target.value;

            if (value === "paragraph") {
              chain().setParagraph().run();
            } else {
              chain()
                .setHeading({ level: Number(value) as 1 | 2 | 3 })
                .run();
            }
          }}
        >
          <option value="paragraph">Oddiy matn</option>
          <option value="1">Sarlavha 1</option>
          <option value="2">Sarlavha 2</option>
          <option value="3">Sarlavha 3</option>
        </select>

        <select
          aria-label="Shrift turi"
          className={selectClass}
          value={state.fontFamily}
          onChange={(event) => {
            const value = event.target.value;

            if (value) {
              chain().setFontFamily(value).run();
            } else {
              chain().unsetFontFamily().run();
            }
          }}
        >
          <option value="">Standart shrift</option>
          {fontFamilies.map((font) => (
            <option key={font.value} value={font.value}>
              {font.label}
            </option>
          ))}
        </select>

        <select
          aria-label="Shrift o‘lchami"
          className={selectClass}
          value={state.fontSize}
          onChange={(event) => {
            const value = event.target.value;

            if (value) {
              chain().setFontSize(value).run();
            } else {
              chain().unsetFontSize().run();
            }
          }}
        >
          <option value="">O‘lcham</option>
          {fontSizes.map((size) => (
            <option key={size} value={`${size}px`}>
              {size} px
            </option>
          ))}
        </select>

        <ToolButton
          title="Qalin — Ctrl+B"
          active={state.bold}
          onClick={() => { chain().toggleBold().run(); }}
        >
          <b>B</b>
        </ToolButton>

        <ToolButton
          title="Kursiv — Ctrl+I"
          active={state.italic}
          onClick={() => { chain().toggleItalic().run(); }}
        >
          <i>I</i>
        </ToolButton>

        <ToolButton
          title="Tagiga chizish — Ctrl+U"
          active={state.underline}
          onClick={() => { chain().toggleUnderline().run(); }}
        >
          <u>U</u>
        </ToolButton>

        <ToolButton
          title="Ustidan chizish"
          active={state.strike}
          onClick={() => { chain().toggleStrike().run(); }}
        >
          <s>S</s>
        </ToolButton>

        <ToolButton
          title="Yuqori indeks"
          active={state.superscript}
          onClick={() => {
            chain().unsetSubscript().toggleSuperscript().run();
          }}
        >
          x²
        </ToolButton>

        <ToolButton
          title="Quyi indeks"
          active={state.subscript}
          onClick={() => {
            chain().unsetSuperscript().toggleSubscript().run();
          }}
        >
          x₂
        </ToolButton>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <label className="flex items-center gap-2 text-xs">
          Matn rangi
          <input
            type="color"
            aria-label="Matn rangi"
            value={colorValue}
            onChange={(event) => {
              chain().setColor(event.target.value).run();
            }}
            className="h-8 w-8 cursor-pointer border-0 bg-transparent p-0"
          />
        </label>

        <label className="flex items-center gap-2 text-xs">
          Fon rangi
          <input
            type="color"
            aria-label="Matnni belgilash rangi"
            defaultValue="#FFF2A8"
            onChange={(event) => {
              chain()
                .setHighlight({ color: event.target.value })
                .run();
            }}
            className="h-8 w-8 cursor-pointer border-0 bg-transparent p-0"
          />
        </label>

        <ToolButton
          title="Matn fonini olib tashlash"
          disabled={!state.highlight}
          onClick={() => { chain().unsetHighlight().run(); }}
        >
          Fonsiz
        </ToolButton>

        <ToolButton
          title="Tanlangan matn belgilarining formatini tozalash"
          onClick={() => { chain().unsetAllMarks().run(); }}
        >
          Formatni tozalash
        </ToolButton>

        <select
          aria-label="Matnni tekislash"
          className={selectClass}
          value={state.alignment}
          onChange={(event) => {
            chain().setTextAlign(event.target.value).run();
          }}
        >
          <option value="left">Chapga</option>
          <option value="center">Markazga</option>
          <option value="right">O‘ngga</option>
          <option value="justify">Ikki tomonga</option>
        </select>

        <select
          aria-label="Qator balandligi"
          className={selectClass}
          value={state.lineHeight}
          onChange={(event) => {
            const value = event.target.value;

            if (value) {
              chain().setLineHeight(value).run();
            } else {
              chain().unsetLineHeight().run();
            }
          }}
        >
          <option value="">Qator balandligi</option>
          {["1", "1.2", "1.5", "1.8", "2", "2.5"].map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <ToolButton
          title="Markerli ro‘yxat"
          active={state.bulletList}
          onClick={() => { chain().toggleBulletList().run(); }}
        >
          • Ro‘yxat
        </ToolButton>

        <ToolButton
          title="Raqamli ro‘yxat"
          active={state.orderedList}
          onClick={() => { chain().toggleOrderedList().run(); }}
        >
          1. Ro‘yxat
        </ToolButton>

        <ToolButton
          title="Iqtibos"
          active={state.blockquote}
          onClick={() => { chain().toggleBlockquote().run(); }}
        >
          Iqtibos
        </ToolButton>

        <ToolButton
          title="Gorizontal ajratuvchi chiziq"
          onClick={() => { chain().setHorizontalRule().run(); }}
        >
          Ajratuvchi chiziq
        </ToolButton>

        <ToolButton
          title="Havola qo‘shish yoki tahrirlash"
          active={state.link}
          onClick={editLink}
        >
          Havola
        </ToolButton>

        <ToolButton
          title="Havolani olib tashlash"
          disabled={!state.link}
          onClick={() => {
            chain().extendMarkRange("link").unsetLink().run();
          }}
        >
          Havolani o‘chirish
        </ToolButton>
      </div>

      {linkError && (
        <p role="alert" className="text-sm text-red-600">
          {linkError}
        </p>
      )}
    </div>
  );
}