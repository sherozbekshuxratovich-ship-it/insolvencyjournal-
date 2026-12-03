import type { Metadata } from "next";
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

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="uz"
      className={`${geistSans.variable} ${geistMono.variable} ${serif.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#f8fafc] text-[#0b1930]">
        {children}
      </body>
    </html>
  );
}