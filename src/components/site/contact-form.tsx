"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

const FIELD_ERRORS = ["name", "email", "message"] as const;
type ErrorKey = (typeof FIELD_ERRORS)[number] | "generic";

export function ContactForm() {
  const t = useTranslations("ContactPage");
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [error, setError] = useState<ErrorKey>("generic");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const json = (await res.json().catch(() => ({}))) as { code?: string };
        setError(FIELD_ERRORS.find((key) => key === json.code) ?? "generic");
        setStatus("error");
        return;
      }
      setStatus("ok");
      form.reset();
    } catch {
      setError("generic");
      setStatus("error");
    }
  }

  const input =
    "w-full rounded-lg border border-[#e5eaf0] bg-white px-4 py-3 text-sm text-[#0b1930] outline-none focus:border-[#ff6b00]";

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden
      />

      <div className="grid gap-4 md:grid-cols-2">
        <input name="name" required placeholder={t("form.name")} className={input} />
        <input
          name="email"
          type="email"
          required
          placeholder={t("form.email")}
          className={input}
        />
      </div>

      <input name="subject" placeholder={t("form.subject")} className={input} />

      <textarea
        name="message"
        required
        rows={6}
        placeholder={t("form.message")}
        className={input}
      />

      <button
        type="submit"
        disabled={status === "loading"}
        className="rounded-lg bg-[#ff6b00] px-6 py-3 text-sm font-semibold text-white hover:bg-[#e55f00] disabled:opacity-60"
      >
        {status === "loading" ? t("form.sending") : t("form.submit")}
      </button>

      {status === "ok" && (
        <p className="text-sm text-green-600">{t("form.success")}</p>
      )}
      {status === "error" && <p className="text-sm text-red-600">{t(`errors.${error}`)}</p>}
    </form>
  );
}