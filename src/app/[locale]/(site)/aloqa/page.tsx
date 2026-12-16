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
    <div className="mx-auto max-w-[720px] px-4 py-10 md:px-8">
      <h1 className="font-[family-name:var(--font-serif)] text-3xl font-bold text-[#0b1930] md:text-4xl">
        {t("title")}
      </h1>
      <p className="mt-2 text-sm text-[#52627a]">{t("subtitle")}</p>

      <div className="mt-8 rounded-2xl border border-[#e5eaf0] bg-white p-5 md:p-8">
        <ContactForm />
      </div>

      <p className="mt-6 text-sm text-[#52627a]">
        {t("orEmail")}{" "}
        <a
          href="mailto:insolvencyjournal.uz@gmail.com"
          className="font-semibold text-[#0b1930] hover:text-[#ff6b00]"
        >
          insolvencyjournal.uz@gmail.com
        </a>
      </p>
    </div>
  );
}