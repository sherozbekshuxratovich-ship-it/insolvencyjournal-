"use client";

import { useState } from "react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError("");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Xatolik");
      setStatus("ok");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Xatolik");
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
        <input name="name" required placeholder="Ismingiz" className={input} />
        <input
          name="email"
          type="email"
          required
          placeholder="Email manzilingiz"
          className={input}
        />
      </div>

      <input name="subject" placeholder="Mavzu (ixtiyoriy)" className={input} />

      <textarea
        name="message"
        required
        rows={6}
        placeholder="Fikr-mulohazangiz yoki savolingiz..."
        className={input}
      />

      <button
        type="submit"
        disabled={status === "loading"}
        className="rounded-lg bg-[#ff6b00] px-6 py-3 text-sm font-semibold text-white hover:bg-[#e55f00] disabled:opacity-60"
      >
        {status === "loading" ? "Yuborilmoqda..." : "Yuborish"}
      </button>

      {status === "ok" && (
        <p className="text-sm text-green-600">Rahmat! Arizangiz yuborildi.</p>
      )}
      {status === "error" && <p className="text-sm text-red-600">{error}</p>}
    </form>
  );
}