"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";

import { useEditorState, type Editor } from "@tiptap/react";

type Marker = "left" | "right" | "first";

interface Indents {
  left: number;
  right: number;
  first: number;
}

function clamp(value: number, minimum: number, maximum: number) {
  return Math.max(minimum, Math.min(value, maximum));
}

function readIndent(value: unknown): number {
  const number = Number(value);

  return Number.isFinite(number) ? Math.max(0, number) : 0;
}

export function Ruler({ editor }: { editor: Editor }) {
  const rulerRef = useRef<HTMLDivElement>(null);

  const dragRef = useRef<{
    marker: Marker;
    original: Indents;
    current: Indents;
  } | null>(null);

  const [width, setWidth] = useState(630);
  const [preview, setPreview] = useState<Indents | null>(null);

  const state = useEditorState({
    editor,

    selector: ({ editor: current }) => {
      const attributes = current.getAttributes("paragraph");

      return {
        enabled: current.isActive("paragraph"),

        left: readIndent(attributes.indentLeft),
        right: readIndent(attributes.indentRight),
        first: readIndent(attributes.indentFirst),

        spaceAfter:
          attributes.spaceAfter == null
            ? ""
            : String(attributes.spaceAfter),
      };
    },
  });

  const indents = preview ?? state;

  useEffect(() => {
    const ruler = rulerRef.current;

    if (!ruler) {
      return;
    }

    const measure = () => {
      setWidth(ruler.clientWidth);
    };

    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(ruler);

    return () => observer.disconnect();
  }, []);

  const startDrag =
    (marker: Marker) =>
    (event: ReactPointerEvent<HTMLButtonElement>) => {
      event.preventDefault();
      event.stopPropagation();

      if (!state.enabled) {
        return;
      }

      const original: Indents = {
        left: state.left,
        right: state.right,
        first: state.first,
      };

      dragRef.current = {
        marker,
        original,
        current: original,
      };

      setPreview(original);

      event.currentTarget.setPointerCapture(event.pointerId);
    };

  const moveDrag = (
    event: ReactPointerEvent<HTMLButtonElement>
  ) => {
    const drag = dragRef.current;
    const ruler = rulerRef.current;

    if (!drag || !ruler) {
      return;
    }

    const rectangle = ruler.getBoundingClientRect();

    if (rectangle.width <= 0) {
      return;
    }

    const localWidth = ruler.clientWidth;

    const x =
      ((event.clientX - rectangle.left) / rectangle.width) *
      localWidth;

    const next = { ...drag.original };

    if (drag.marker === "left") {
      next.left = Math.round(
        clamp(x, 0, localWidth - next.right - 24)
      );
    }

    if (drag.marker === "right") {
      next.right = Math.round(
        clamp(localWidth - x, 0, localWidth - next.left - 24)
      );
    }

    if (drag.marker === "first") {
      next.first = Math.round(
        clamp(x, 0, localWidth - next.right - 12)
      );
    }

    drag.current = next;
    setPreview(next);
  };

  const finishDrag = (
    event: ReactPointerEvent<HTMLButtonElement>
  ) => {
    const drag = dragRef.current;

    if (!drag) {
      return;
    }

    dragRef.current = null;

    editor
      .chain()
      .focus()
      .updateAttributes("paragraph", {
        indentLeft: drag.current.left,
        indentRight: drag.current.right,
        indentFirst: drag.current.first,
      })
      .run();

    setPreview(null);

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const cancelDrag = () => {
    dragRef.current = null;
    setPreview(null);
  };

  const markerEvents = {
    onPointerMove: moveDrag,
    onPointerUp: finishDrag,
    onPointerCancel: cancelDrag,
    onLostPointerCapture: cancelDrag,
  };

  const pixelsPerMillimeter = 96 / 25.4;

  const ticks = Array.from(
    { length: Math.floor(width / pixelsPerMillimeter) + 1 },
    (_, index) => index
  );

  const markerClass =
    "absolute z-10 flex h-5 w-5 -translate-x-1/2 " +
    "touch-none items-center justify-center rounded-sm " +
    "text-sm leading-none disabled:opacity-35 " +
    "focus-visible:outline-2 focus-visible:outline-[#B58A4A]";

  return (
    <section className="mb-4 font-sans">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] text-[#10243B]/60">
          Lineyka · chap / birinchi qator / o‘ng
        </span>

        <div className="flex items-center gap-2">
          <label className="flex items-center gap-2 text-[11px]">
            Abzatsdan keyin

            <select
              aria-label="Abzatsdan keyingi bo‘shliq"
              value={state.spaceAfter}
              disabled={!state.enabled}
              onChange={(event) => {
                editor
                  .chain()
                  .focus()
                  .updateAttributes("paragraph", {
                    spaceAfter:
                      event.target.value === ""
                        ? null
                        : Number(event.target.value),
                  })
                  .run();
              }}
              className="rounded border border-[#DDD9D0] bg-white px-1 py-1"
            >
              <option value="">Standart</option>

              {[0, 6, 12, 18, 24, 36].map((spacing) => (
                <option key={spacing} value={spacing}>
                  {spacing} px
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            disabled={!state.enabled}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => {
              editor
                .chain()
                .focus()
                .updateAttributes("paragraph", {
                  indentLeft: 0,
                  indentRight: 0,
                  indentFirst: 0,
                  spaceAfter: null,
                })
                .run();
            }}
            className="rounded px-2 py-1 text-[11px] hover:bg-[#EEEDE9] disabled:opacity-35"
          >
            Tiklash
          </button>
        </div>
      </div>

      <div
        ref={rulerRef}
        className="relative h-12 w-full select-none border-y border-[#D9D4CA] bg-[#F8F7F3]"
      >
        {ticks.map((tick) => {
          const major = tick % 10 === 0;
          const middle = tick % 5 === 0;

          return (
            <div
              key={tick}
              aria-hidden="true"
              className="pointer-events-none absolute top-0 w-px bg-[#A4A09A]"
              style={{
                left: tick * pixelsPerMillimeter,
                height: major ? 13 : middle ? 9 : 5,
              }}
            >
              {major && tick > 0 && (
                <span className="absolute left-0 top-3 -translate-x-1/2 text-[9px] text-[#6B7280]">
                  {tick / 10}
                </span>
              )}
            </div>
          );
        })}

        <button
          type="button"
          aria-label="Birinchi qator chekinishini surish"
          title={`Birinchi qator: ${indents.first} px`}
          disabled={!state.enabled}
          onPointerDown={startDrag("first")}
          {...markerEvents}
          className={`${markerClass} top-0 cursor-col-resize text-[#10243B]`}
          style={{ left: indents.first }}
        >
          ▼
        </button>

        <button
          type="button"
          aria-label="Chap chekinishni surish"
          title={`Chap chekinish: ${indents.left} px`}
          disabled={!state.enabled}
          onPointerDown={startDrag("left")}
          {...markerEvents}
          className={`${markerClass} bottom-0 cursor-col-resize text-[#B58A4A]`}
          style={{ left: indents.left }}
        >
          ▲
        </button>

        <button
          type="button"
          aria-label="O‘ng chekinishni surish"
          title={`O‘ng chekinish: ${indents.right} px`}
          disabled={!state.enabled}
          onPointerDown={startDrag("right")}
          {...markerEvents}
          className={`${markerClass} top-0 cursor-col-resize text-[#10243B]`}
          style={{ left: Math.max(0, width - indents.right) }}
        >
          ▼
        </button>
      </div>

      {!state.enabled && (
        <p className="mt-1 text-[11px] text-[#10243B]/50">
          Lineykani ishlatish uchun oddiy matnli abzats ichiga bosing.
        </p>
      )}
    </section>
  );
}