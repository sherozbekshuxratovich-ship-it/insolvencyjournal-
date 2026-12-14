"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  Scale,
  Search,
  Menu,
  X,
  Home,
  Newspaper,
  FileText,
  BookOpen,
  Gavel,
  BarChart3,
  GraduationCap,
  Info,
} from "lucide-react";

import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

const NAV = [
  { href: "/", key: "home", icon: Home },
  { href: "/yangiliklar", key: "news", icon: Newspaper },
  { href: "/articles", key: "articles", icon: FileText },
  { href: "/qonunchilik", key: "legislation", icon: BookOpen },
  { href: "/sud-amaliyoti", key: "courtPractice", icon: Gavel },
  { href: "/tahlil", key: "analysis", icon: BarChart3 },
  { href: "/talim", key: "education", icon: GraduationCap },
  { href: "/biz-haqimizda", key: "about", icon: Info },
] as const;

export function Header() {
  const t = useTranslations("Header");
  const tNav = useTranslations("Nav");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <div className="border-b border-[#e5eaf0] bg-white">
        <div className="mx-auto flex h-[88px] max-w-[1536px] items-center gap-4 px-4 md:px-8">
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-[#0b1930] hover:bg-[#f8fafc] md:hidden"
            aria-label={t("menu")}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#ff6b00] text-white">
              <Scale size={24} />
            </span>
            <span className="hidden sm:block">
              <span className="block text-lg font-bold uppercase tracking-wide text-[#0b1930]">
                Insolvency Journal
              </span>
            </span>
          </Link>

          <div className="hidden items-center gap-4 lg:flex">
            <span className="h-10 w-px bg-[#e5eaf0]" />
            <p className="max-w-xs text-xs leading-snug text-[#52627a]">
              {t("tagline")}
            </p>
          </div>

          <div className="ml-auto flex items-center gap-3">
            <form
              action={`/${locale}/articles`}
              className="hidden items-center gap-2 rounded-lg border border-[#e5eaf0] bg-[#f8fafc] px-3 py-2 md:flex"
            >
              <Search size={16} className="text-[#52627a]" />
              <input
                type="search"
                name="q"
                placeholder={t("search")}
                className="w-40 bg-transparent text-sm outline-none placeholder:text-[#52627a]"
              />
            </form>

            <select
              aria-label={t("language")}
              className="rounded-lg border border-[#e5eaf0] bg-white px-2 py-2 text-xs font-semibold text-[#0b1930] outline-none"
              value={locale}
              onChange={(e) =>
                router.replace(pathname, { locale: e.target.value })
              }
            >
              {routing.locales.map((l) => (
                <option key={l} value={l}>
                  {l.toUpperCase()}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <nav className="hidden bg-[#071d33] md:block">
        <div className="mx-auto flex max-w-[1536px] items-center gap-1 px-4 md:px-8">
          {NAV.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.key}
                href={item.href}
                className={`flex items-center gap-2 border-b-2 px-4 py-3.5 text-sm transition ${
                  active
                    ? "border-[#ff6b00] font-semibold text-[#ff6b00]"
                    : "border-transparent text-white/80 hover:text-white"
                }`}
              >
                <Icon size={16} />
                {tNav(item.key)}
              </Link>
            );
          })}
        </div>
      </nav>

      {mobileOpen && (
        <nav className="border-b border-[#e5eaf0] bg-[#071d33] md:hidden">
          <div className="px-4 py-2">
            {NAV.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-white/85 hover:bg-white/10"
                >
                  <Icon size={18} />
                  {tNav(item.key)}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  const t = useTranslations("Footer");
  const tNav = useTranslations("Nav");

  return (
    <footer className="border-t border-[#e5eaf0] bg-[#071d33] text-white/70">
      <div className="mx-auto grid max-w-[1536px] gap-8 px-4 py-12 md:grid-cols-3 md:px-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#ff6b00] text-white">
              <Scale size={20} />
            </span>
            <span className="text-base font-bold uppercase tracking-wide text-white">
              Insolvency Journal
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            {t("tagline")}
          </p>
        </div>

        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-[#ff6b00]">
            {t("sections")}
          </div>
          <div className="mt-4 flex flex-col gap-2 text-sm">
            <Link href="/" className="hover:text-white">{tNav("home")}</Link>
            <Link href="/articles" className="hover:text-white">{tNav("articles")}</Link>
            <Link href="/qonunchilik" className="hover:text-white">{tNav("legislation")}</Link>
            <Link href="/sud-amaliyoti" className="hover:text-white">{tNav("courtPractice")}</Link>
            <Link href="/talim" className="hover:text-white">{tNav("education")}</Link>
            <Link href="/biz-haqimizda" className="hover:text-white">{tNav("about")}</Link>
          </div>
        </div>

        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-[#ff6b00]">
            {t("contact")}
          </div>
          <div className="mt-4 flex flex-col gap-2 text-sm">
            <a href="mailto:insolvencyjournal.uz@gmail.com" className="hover:text-white">
              insolvencyjournal.uz@gmail.com
            </a>
            <a href="tel:+998975029007" className="hover:text-white">
              +998 97 502 90 07
            </a>
            <Link
              href="/aloqa"
              className="mt-2 inline-block w-fit rounded-lg bg-[#ff6b00] px-4 py-2 font-semibold text-white hover:bg-[#e55f00]"
            >
              {t("feedback")}
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-white/50">
        {t("rights")}
      </div>
    </footer>
  );
}