import fs from "node:fs";
import path from "node:path";

import type { QuizQuestion } from "./quiz";

/** Savollarning yagona manbai. Yangilash uchun faqat shu fayl almashtiriladi. */
const BANK_FILE = path.join(process.cwd(), "content", "savollar_banki.json");

const TEXT_FIELDS = [
  "id",
  "mavzu",
  "qiyinlik",
  "savol",
  "togri_javob",
  "maslahat",
  "izoh",
  "modda",
  "asos_matn",
] as const;

/** Xato savol saytga chiqmasligi uchun build shu yerda to‘xtaydi. */
function validate(questions: QuizQuestion[]) {
  const seen = new Set<string>();

  for (const question of questions) {
    const fail = (reason: string): never => {
      throw new Error(`Savollar banki, ${question.id ?? "id yo‘q"}: ${reason}`);
    };

    for (const field of TEXT_FIELDS) {
      if (typeof question[field] !== "string" || !question[field].trim()) {
        fail(`"${field}" maydoni bo‘sh`);
      }
    }
    if (typeof question.bosqich !== "number") fail("bosqich noto‘g‘ri");
    if (seen.has(question.id)) fail("id takrorlangan");
    seen.add(question.id);

    const options = Array.isArray(question.variantlar)
      ? question.variantlar
      : [];
    const optionIds = new Set(options.map((option) => option.id));

    if (options.length < 2 || optionIds.size !== options.length) {
      fail("variantlar noto‘g‘ri");
    }
    if (options.some((option) => !option.matn?.trim())) fail("variant bo‘sh");
    if (!optionIds.has(question.togri_javob)) {
      fail("to‘g‘ri javob variantlar orasida yo‘q");
    }
  }
}

export function getQuestionBank(): QuizQuestion[] {
  const bank = JSON.parse(fs.readFileSync(BANK_FILE, "utf8")) as {
    savollar: QuizQuestion[];
  };

  validate(bank.savollar);

  // Sahifaga faqat kerakli maydonlar yuboriladi.
  return bank.savollar.map((question) => ({
    id: question.id,
    bosqich: question.bosqich,
    mavzu: question.mavzu,
    qiyinlik: question.qiyinlik,
    savol: question.savol,
    variantlar: question.variantlar,
    togri_javob: question.togri_javob,
    maslahat: question.maslahat,
    izoh: question.izoh,
    modda: question.modda,
    asos_matn: question.asos_matn,
  }));
}
