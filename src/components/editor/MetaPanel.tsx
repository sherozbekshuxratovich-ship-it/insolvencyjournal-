"use client";

import {
  useRef,
  useState,
  type ReactNode,
} from "react";

import {
  CATEGORIES,
  type ArticleMeta,
  type Category,
} from "../../lib/article-types";

import { uploadImage } from "../../lib/upload-client";

interface MetaPanelProps {
  meta: ArticleMeta;
  onChange: (patch: Partial<ArticleMeta>) => void;
  readingMinutes: number;
}

interface FieldProps {
  label: string;
  children: ReactNode;
  className?: string;
}

function Field({
  label,
  children,
  className = "",
}: FieldProps) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-xs font-semibold text-[#10243B]/70">
        {label}
      </span>

      {children}
    </label>
  );
}

const inputClass =
  "w-full rounded-md border border-[#DDD9D0] bg-white " +
  "px-3 py-2.5 text-sm text-[#10243B] outline-none " +
  "transition placeholder:text-[#A5A5A5] " +
  "focus:border-[#B58A4A] focus:ring-2 focus:ring-[#B58A4A]/10";

export function MetaPanel({
  meta,
  onChange,
  readingMinutes,
}: MetaPanelProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const busyRef = useRef(false);

  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState("");

  const uploadCover = async (file: File | undefined) => {
    if (!file || busyRef.current) {
      return;
    }

    busyRef.current = true;
    setError("");
    setProgress(0);

    try {
      const url = await uploadImage(file, setProgress);

      onChange({
        coverUrl: url,
      });
    } catch (problem) {
      setError(
        problem instanceof Error
          ? problem.message
          : "Muqova rasmini yuklab bo‘lmadi."
      );
    } finally {
      busyRef.current = false;
      setProgress(null);

      if (fileRef.current) {
        fileRef.current.value = "";
      }
    }
  };

  return (
    <section className="rounded-xl border border-[#DDD9D0] bg-white p-4 shadow-sm sm:p-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#EEEDE9] pb-4">
        <div>
          <h2 className="text-base font-semibold text-[#10243B]">
            Maqola ma’lumotlari
          </h2>

          <p className="mt-1 text-xs text-[#10243B]/55">
            Sarlavha, muallif va nashr ma’lumotlarini kiriting.
          </p>
        </div>

        <span
          className={[
            "rounded-full px-3 py-1 text-xs font-medium",
            meta.status === "published"
              ? "bg-green-50 text-green-800"
              : "bg-[#F5EFE4] text-[#87652F]",
          ].join(" ")}
        >
          {meta.status === "published"
            ? "Nashr etilgan"
            : "Qoralama"}
        </span>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        <Field
          label="Maqola sarlavhasi"
          className="md:col-span-2 xl:col-span-3"
        >
          <textarea
            rows={2}
            value={meta.title}
            onChange={(event) => {
              onChange({ title: event.target.value });
            }}
            placeholder="Maqola sarlavhasini kiriting..."
            className={`${inputClass} resize-y font-serif text-2xl leading-snug`}
          />
        </Field>

        <Field
          label="Qisqa tavsif"
          className="md:col-span-2 xl:col-span-3"
        >
          <textarea
            rows={3}
            value={meta.subtitle}
            onChange={(event) => {
              onChange({ subtitle: event.target.value });
            }}
            placeholder="Maqola nima haqida? Qisqacha yozing..."
            className={`${inputClass} resize-y`}
          />
        </Field>

        <Field label="Kategoriya">
          <select
            value={meta.category}
            onChange={(event) => {
              onChange({
                category: event.target.value as Category,
              });
            }}
            className={inputClass}
          >
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Muallif ismi">
          <input
            type="text"
            autoComplete="off"
            value={meta.authorName}
            onChange={(event) => {
              onChange({ authorName: event.target.value });
            }}
            placeholder="Ism va familiya"
            className={inputClass}
          />
        </Field>

        <Field label="Muallif lavozimi">
          <input
            type="text"
            value={meta.authorPosition}
            onChange={(event) => {
              onChange({ authorPosition: event.target.value });
            }}
            placeholder="Masalan: advokat, huquqshunos"
            className={inputClass}
          />
        </Field>

        <Field label="Nashr sanasi">
          <input
            type="date"
            value={meta.publishedAt}
            onChange={(event) => {
              onChange({ publishedAt: event.target.value });
            }}
            className={inputClass}
          />
        </Field>

        <Field label="Taxminiy o‘qish vaqti">
          <input
            type="text"
            readOnly
            value={`${readingMinutes} daqiqa`}
            className={`${inputClass} bg-[#F8F7F3]`}
          />
        </Field>
      </div>

      <div className="mt-6 border-t border-[#EEEDE9] pt-5">
        <h3 className="text-xs font-semibold text-[#10243B]/70">
          Muqova rasmi
        </h3>

        <p className="mt-1 text-xs text-[#10243B]/50">
          PNG, JPG yoki WEBP. Eng katta hajm: 5 MB.
        </p>

        <div className="mt-3 flex flex-wrap items-start gap-4">
          {meta.coverUrl && (
            <div className="w-full max-w-64 overflow-hidden rounded-lg border border-[#DDD9D0]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={meta.coverUrl}
                alt="Maqola muqovasi"
                className="aspect-video w-full object-cover"
              />
            </div>
          )}

          <div className="space-y-3">
            <input
              ref={fileRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              aria-label="Muqova rasmini tanlash"
              className="hidden"
              onChange={(event) => {
                void uploadCover(event.target.files?.[0]);
              }}
            />

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={progress !== null}
                onClick={() => fileRef.current?.click()}
                className="rounded-md border border-[#DDD9D0] px-4 py-2 text-sm hover:bg-[#F8F7F3] disabled:opacity-50"
              >
                {progress === null
                  ? meta.coverUrl
                    ? "Rasmni almashtirish"
                    : "Muqova yuklash"
                  : progress < 100
                    ? `Yuklanmoqda: ${progress}%`
                    : "Serverda saqlanmoqda..."}
              </button>

              {meta.coverUrl && (
                <button
                  type="button"
                  disabled={progress !== null}
                  onClick={() => {
                    onChange({ coverUrl: "" });
                  }}
                  className="rounded-md px-3 py-2 text-sm text-red-600 hover:bg-red-50 disabled:opacity-50"
                >
                  Muqovani olib tashlash
                </button>
              )}
            </div>

            {progress !== null && (
              <progress
                aria-label="Muqova yuklash jarayoni"
                value={progress}
                max={100}
                className="block h-2 w-56 max-w-full accent-[#B58A4A]"
              />
            )}

            {error && (
              <p role="alert" className="text-sm text-red-600">
                {error}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}