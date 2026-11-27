"use client";

import {
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";

import {
  Node,
  NodeViewContent,
  NodeViewWrapper,
  ReactNodeViewRenderer,
  type NodeViewProps,
} from "@tiptap/react";

type Alignment = "left" | "center" | "right";

function getWidth(value: unknown): number {
  const number = Number(value);

  if (!Number.isFinite(number)) {
    return 100;
  }

  return Math.min(100, Math.max(10, number));
}

function getAlignment(value: unknown): Alignment {
  if (value === "left" || value === "right") {
    return value;
  }

  return "center";
}

function getMargins(alignment: Alignment) {
  return {
    marginLeft: alignment === "left" ? "0" : "auto",
    marginRight: alignment === "right" ? "0" : "auto",
  };
}

function FigureView({
  node,
  editor,
  getPos,
  selected,
  updateAttributes,
}: NodeViewProps) {
  const figureRef = useRef<HTMLDivElement | null>(null);

  const [temporaryWidth, setTemporaryWidth] =
    useState<number | null>(null);

  const resizeRef = useRef<{
    startX: number;
    startWidth: number;
    containerWidth: number;
    direction: number;
    nextWidth: number;
  } | null>(null);

  const savedWidth = getWidth(node.attrs.width);
  const width = temporaryWidth ?? savedWidth;
  const alignment = getAlignment(node.attrs.align);

  const selectImage = () => {
    const position = getPos();

    if (typeof position === "number") {
      editor.chain().focus().setNodeSelection(position).run();
    }
  };

  const startResize =
    (direction: number) =>
    (event: ReactPointerEvent<HTMLButtonElement>) => {
      event.preventDefault();
      event.stopPropagation();

      const figure = figureRef.current;
      const container = figure?.parentElement;

      if (!figure || !container) {
        return;
      }

      const containerWidth = container.getBoundingClientRect().width;

      if (containerWidth <= 0) {
        return;
      }

      selectImage();

      resizeRef.current = {
        startX: event.clientX,
        startWidth: savedWidth,
        containerWidth,
        direction,
        nextWidth: savedWidth,
      };

      event.currentTarget.setPointerCapture(event.pointerId);
    };

  const moveResize = (
    event: ReactPointerEvent<HTMLButtonElement>
  ) => {
    const resize = resizeRef.current;

    if (!resize) {
      return;
    }

    event.preventDefault();

    const difference =
      (event.clientX - resize.startX) * resize.direction;

    const multiplier = alignment === "center" ? 2 : 1;

    const nextWidth = getWidth(
      resize.startWidth +
        (difference / resize.containerWidth) *
          100 *
          multiplier
    );

    resize.nextWidth = Math.round(nextWidth);
    setTemporaryWidth(resize.nextWidth);
  };

  const finishResize = (
    event: ReactPointerEvent<HTMLButtonElement>
  ) => {
    const resize = resizeRef.current;

    if (!resize) {
      return;
    }

    resizeRef.current = null;

    updateAttributes({
      width: resize.nextWidth,
    });

    setTemporaryWidth(null);

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const cancelResize = () => {
    resizeRef.current = null;
    setTemporaryWidth(null);
  };

  const handleStyle = {
    position: "absolute" as const,
    top: "50%",
    width: 14,
    height: 14,
    padding: 0,
    background: "#B58A4A",
    border: "2px solid white",
    borderRadius: "50%",
    transform: "translateY(-50%)",
    cursor: "ew-resize",
    touchAction: "none" as const,
    zIndex: 5,
  };

  return (
    <NodeViewWrapper
      as="figure"
      data-figure=""
      data-width={width}
      data-align={alignment}
      style={{
        width: `${width}%`,
        maxWidth: "100%",
        marginTop: 24,
        marginBottom: 24,
        ...getMargins(alignment),
      }}
    >
      <div
        ref={figureRef}
        contentEditable={false}
        onClick={selectImage}
        style={{
          position: "relative",
          lineHeight: 0,
          outline: selected ? "2px solid #B58A4A" : "none",
          outlineOffset: 3,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={String(node.attrs.src ?? "")}
          alt={String(node.attrs.alt ?? "")}
          draggable={false}
          style={{
            display: "block",
            width: "100%",
            maxWidth: "100%",
            height: "auto",
            margin: 0,
            borderRadius: 2,
          }}
        />

        {selected && editor.isEditable && (
          <>
            <button
              type="button"
              aria-label="Rasmni chap tomondan o‘lchash"
              style={{ ...handleStyle, left: -7 }}
              onPointerDown={startResize(-1)}
              onPointerMove={moveResize}
              onPointerUp={finishResize}
              onPointerCancel={cancelResize}
              onLostPointerCapture={cancelResize}
            />

            <button
              type="button"
              aria-label="Rasmni o‘ng tomondan o‘lchash"
              style={{ ...handleStyle, right: -7 }}
              onPointerDown={startResize(1)}
              onPointerMove={moveResize}
              onPointerUp={finishResize}
              onPointerCancel={cancelResize}
              onLostPointerCapture={cancelResize}
            />
          </>
        )}
      </div>

      <NodeViewContent<"figcaption">
        as="figcaption"
        className="journal-image-caption"
        style={{
          minHeight: 24,
          marginTop: 8,
          fontSize: 12,
          fontStyle: "italic",
          lineHeight: 1.5,
          textAlign: "center",
          color: "#6B7280",
        }}
      />
    </NodeViewWrapper>
  );
}

export const Figure = Node.create({
  name: "figure",

  group: "block",

  content: "inline*",

  isolating: true,

  draggable: true,

  addAttributes() {
    return {
      src: {
        default: "",
        rendered: false,
        parseHTML: (element) =>
          element.querySelector("img")?.getAttribute("src") ?? "",
      },

      alt: {
        default: "",
        rendered: false,
        parseHTML: (element) =>
          element.querySelector("img")?.getAttribute("alt") ?? "",
      },

            width: {
        default: 100,
        rendered: false,
        parseHTML: (element) =>
          getWidth(element.getAttribute("data-width") ?? 100),
      },

      align: {
        default: "center",
        rendered: false,
        parseHTML: (element) =>
          getAlignment(element.getAttribute("data-align")),
      },
    };
  },

  parseHTML() {
    return [
      {
        tag: "figure[data-figure]",
        contentElement: "figcaption",
      },
    ];
  },

  renderHTML({ node }) {
    const width = getWidth(node.attrs.width);
    const alignment = getAlignment(node.attrs.align);
    const margins = getMargins(alignment);

    return [
      "figure",
      {
        "data-figure": "",
        "data-width": String(width),
        "data-align": alignment,
        style: [
          `width: ${width}%`,
          "max-width: 100%",
          "margin-top: 24px",
          "margin-bottom: 24px",
          `margin-left: ${margins.marginLeft}`,
          `margin-right: ${margins.marginRight}`,
        ].join("; "),
      },
      [
        "img",
        {
          src: String(node.attrs.src ?? ""),
          alt: String(node.attrs.alt ?? ""),
          style:
            "display:block;width:100%;max-width:100%;height:auto;margin:0",
        },
      ],
      [
        "figcaption",
        {
          class: "journal-image-caption",
          style:
            "margin-top:8px;font-size:12px;font-style:italic;" +
            "line-height:1.5;text-align:center;color:#6B7280",
        },
        0,
      ],
    ];
  },

  addNodeView() {
    return ReactNodeViewRenderer(FigureView);
  },
});