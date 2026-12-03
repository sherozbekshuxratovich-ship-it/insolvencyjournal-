import { Header, Footer } from "@/components/site/header";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#f8fafc]">{children}</main>
      <Footer />
    </>
  );
}