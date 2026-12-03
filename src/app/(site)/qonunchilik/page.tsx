import type { Metadata } from "next";

import { getAllDocs } from "@/lib/legislation";

import { LegislationClient } from "./legislation-client";

export const metadata: Metadata = {
  title: "Qonunchilik",
  description:
    "To'lovga qobiliyatsizlik sohasini tartibga soluvchi normativ-huquqiy hujjatlar.",
};

export default function LegislationPage() {
  const docs = getAllDocs();

  return (
    <div className="container mx-auto px-4 py-10">
      <LegislationClient docs={docs} />
    </div>
  );
}