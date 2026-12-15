import { Mail, Phone, Globe } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { ContactForm } from "@/components/site/contact-form";
import { getAlternates } from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "ContactPage" });

  return { title: t("title"), alternates: getAlternates(locale, "/aloqa") };
}

export default async function AloqaPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "ContactPage" });

  return (
    <div className="mx-auto max-w-[1000px] px-4 py-10 md:px-8">
      <h1 className="text-3xl font-bold text-[#0b1930]">{t("title")}</h1>
      <p className="mt-2 text-sm text-[#52627a]">
        {t("subtitle")}
      </p>

      <div className="mt-8 grid gap-8 md:grid-cols-[1fr_1.5fr]">
        <div className="space-y-4 rounded-2xl border border-[#e5eaf0] bg-white p-6 text-sm text-[#52627a]">
          <a
            href="mailto:insolvencyjournal.uz@gmail.com"
            className="flex items-center gap-3 hover:text-[#ff6b00]"
          >
            <Mail size={18} /> insolvencyjournal.uz@gmail.com
          </a>
          <a
            href="tel:+998975029007"
            className="flex items-center gap-3 hover:text-[#ff6b00]"
          >
            <Phone size={18} /> +998 97 502 90 07
          </a>
          <div className="flex items-center gap-3">
            <Globe size={18} /> insolvencyjournal.uz
          </div>
        </div>

        <div className="rounded-2xl border border-[#e5eaf0] bg-white p-6">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}