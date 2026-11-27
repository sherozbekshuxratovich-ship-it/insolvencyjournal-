import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const serif = Source_Serif_4({
  variable: "--font-serif",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://insolvencyjournal.uz"),
  title: {
    default: "Insolvency Journal",
    template: "%s · Insolvency Journal",
  },
  description:
    "To‘lovga qobiliyatsizlik, bankrotlik va moliyaviy sog‘lomlashtirish bo‘yicha qonunchilik, sud amaliyoti va ekspert tahlillari.",
};

const NAV = [
  { href: "/", label: "Bosh sahifa" },
  { href: "/articles", label: "Maqolalar" },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="uz"
      className={`${geistSans.variable} ${geistMono.variable} ${serif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#faf8f4] text-[#1c2430]">
        <header className="border-b border-[#e4ddd0] bg-[#12263f] text-white">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
            <Link
              href="/"
              className="font-[family-name:var(--font-serif)] text-xl font-semibold tracking-wide"
            >
              Insolvency <span className="text-[#c9a26b]">Journal</span>
            </Link>
            <nav className="flex gap-6 text-sm">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-white/80 transition hover:text-[#c9a26b]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="h-1 bg-[#b08d57]" />
        </header>

        <main className="flex-1">{children}</main>

        <footer className="border-t border-[#e4ddd0] bg-[#12263f] text-white/70">
          <div className="mx-auto max-w-5xl px-5 py-8 text-sm">
            <p className="font-[family-name:var(--font-serif)] text-base text-white">
              Insolvency Journal
            </p>
            <p className="mt-1">
              To‘lovga qobiliyatsizlik va bankrotlik masalalari bo‘yicha
              huquqiy jurnal.
            </p>
            <p className="mt-4 text-xs text-white/50">
              insolvencyjournal.uz
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}