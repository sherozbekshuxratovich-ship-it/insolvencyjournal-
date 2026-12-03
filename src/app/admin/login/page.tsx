"use client";

import { useState } from "react";

export default function AdminLoginPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as {
          error?: string;
        };
        setError(data.error ?? "Kirishda xatolik yuz berdi.");
        return;
      }

      window.location.href = "/admin";
    } catch {
      setError("Tarmoq xatosi. Qayta urinib ko‘ring.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F5F6F8] p-6">
      <form
        onSubmit={submit}
        className="w-full max-w-sm rounded-2xl border border-[#E5EAF0] bg-white p-8 shadow-sm"
      >
        <div className="font-serif text-2xl font-bold text-[#10243B]">
          INSOLVENCY<span className="text-[#C49A5A]">.</span>
        </div>
        <p className="mt-1 text-xs tracking-[3px] text-[#10243B]/50">
          JOURNAL ADMIN
        </p>

        <label className="mt-8 block text-sm font-medium text-[#10243B]">
          Parol
          <input
            type="password"
            autoFocus
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-2 w-full rounded-lg border border-[#DDD9D0] px-3 py-2.5 text-sm outline-none focus:border-[#C49A5A]"
          />
        </label>

        {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="mt-6 w-full rounded-lg bg-[#10243B] py-2.5 text-sm font-semibold text-white hover:bg-[#182F4B] disabled:opacity-50"
        >
          {loading ? "Tekshirilmoqda..." : "Kirish"}
        </button>
      </form>
    </main>
  );
}
