"use client";

import { useState } from "react";

type Status = "idle" | "confirm" | "deleting" | "deleted";

export function DeleteArticleButton({
  slug,
  title,
}: {
  slug: string;
  title: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const remove = async () => {
    setStatus("deleting");
    setError("");

    try {
      const response = await fetch("/api/admin/articles", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as {
          error?: string;
        };
        throw new Error(data.error ?? "Maqola o‘chirilmadi.");
      }

      setStatus("deleted");
    } catch (problem) {
      setError(
        problem instanceof Error ? problem.message : "Maqola o‘chirilmadi."
      );
      setStatus("idle");
    }
  };

  if (status === "deleted") {
    return (
      <p role="status" className="mt-3 text-xs text-emerald-700">
        O‘chirildi. Sayt 1–2 daqiqada yangilanadi.
      </p>
    );
  }

  if (status === "idle") {
    return (
      <>
        <button
          type="button"
          aria-label={`O‘chirish: ${title}`}
          onClick={() => setStatus("confirm")}
          className="ml-2 rounded-md border border-red-200 px-3 py-1 text-xs font-semibold text-red-600 hover:bg-red-50"
        >
          O‘chirish
        </button>
        {error && (
          <p role="alert" className="mt-2 max-w-[260px] text-xs text-red-600">
            {error}
          </p>
        )}
      </>
    );
  }

  return (
    <div className="mt-3 max-w-[260px] rounded-md border border-red-200 bg-red-50 p-3">
      <p className="text-xs text-red-700">
        Maqola va uning rasmlari saytdan o‘chiriladi. Davom etasizmi?
      </p>
      <div className="mt-2 flex gap-2">
        <button
          type="button"
          disabled={status === "deleting"}
          onClick={() => void remove()}
          className="rounded-md bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-60"
        >
          {status === "deleting" ? "O‘chirilmoqda..." : "Ha, o‘chirish"}
        </button>
        <button
          type="button"
          disabled={status === "deleting"}
          onClick={() => setStatus("idle")}
          className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold hover:bg-slate-50 disabled:opacity-60"
        >
          Bekor qilish
        </button>
      </div>
    </div>
  );
}
