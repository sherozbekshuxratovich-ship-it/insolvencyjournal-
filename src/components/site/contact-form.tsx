"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

const FIELD_ERRORS = ["name", "phone", "email", "subject", "message"] as const;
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
    "w-full rounded-lg border border-[#d5dde7] bg-white px-4 py-3 text-base font-normal text-[#0b1930] outline-none focus:border-[#ff6b00] md:text-sm";
  const label = "flex flex-col gap-2 text-sm font-semibold text-[#0b1930]";

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden
      />

      <label className={label}>
        <span>{t("form.name")}</span>
        <input
          name="name"
          required
          minLength={2}
          maxLength={100}
          autoComplete="name"
          className={input}
        />
      </label>

      <div className="grid gap-5 md:grid-cols-2">
        <label className={label}>
          <span>{t("form.phone")}</span>
          <input
            name="phone"
            type="tel"
            required
            maxLength={30}
            autoComplete="tel"
            placeholder="+998"
            className={input}
          />
        </label>
        <label className={label}>
          <span>{t("form.email")}</span>
          <input
            name="email"
            type="email"
            required
            maxLength={200}
            autoComplete="email"
            className={input}
          />
        </label>
      </div>

      <label className={label}>
        <span>{t("form.subject")}</span>
        <input name="subject" required maxLength={200} className={input} />
      </label>

      <label className={label}>
        <span>{t("form.message")}</span>
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={5000}
          rows={6}
          className={input}
        />
      </label>

      <button
        type="submit"
        disabled={status === "loading"}
        className="rounded-lg bg-[#ff6b00] px-6 py-3 text-sm font-semibold text-white hover:bg-[#e55f00] disabled:opacity-60"
      >
        {status === "loading" ? t("form.sending") : t("form.submit")}
      </button>

      {status === "ok" && (
        <p role="status" className="text-sm text-green-700">{t("form.success")}</p>
      )}
      {status === "error" && <p role="alert" className="text-sm text-red-600">{t(`errors.${error}`)}</p>}
    </form>
  );
}