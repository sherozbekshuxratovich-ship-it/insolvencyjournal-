import "../globals.css";
import { geistSans, geistMono, serif } from "@/lib/fonts";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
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