"use client";

export function LogoutButton() {
  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    window.location.href = "/admin/login";
  };

  return (
    <button
      type="button"
      onClick={logout}
      className="rounded-lg bg-[#10243B] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#182F4B]"
    >
      Chiqish
    </button>
  );
}
