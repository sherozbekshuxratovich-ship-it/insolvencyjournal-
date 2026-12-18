/** Brauzerda ham ishlatiladi: bu faylga node:fs qo‘shilmasin. */

export interface QuizOption {
  id: string;
  matn: string;
}

export interface QuizQuestion {
  id: string;
  mavzu: string;
  savol: string;
  variantlar: QuizOption[];
  togri_javob: string;
  izoh: string;
  modda: string;
  asos_matn: string;
}

/** Rasmiy imtihon shartlari: 50 savol, 1 soat, 70 foiz (VMQ 838, 4-ilova). */
export const TEST_SIZE = 50;
export const SECONDS_PER_QUESTION = 72;
export const PASS_PERCENT = 70;

/**
 * Bosh sahifa uchun qisqa savollar. Natija har build’da bir xil bo‘ladi;
 * to‘g‘ri javob doim bir o‘rinda turmasligi uchun variantlar suriladi.
 */
export function pickSampleQuestions(bank: QuizQuestion[], count = 6) {
  const short = bank.filter(
    (question) =>
      question.savol.length <= 130 &&
      question.izoh.length <= 190 &&
      question.variantlar.every((option) => option.matn.length <= 60)
  );
  const step = Math.max(1, Math.floor(short.length / count));

  return short
    .filter((_, i) => i % step === 0)
    .slice(0, count)
    .map((question, i) => {
      const shift = (i + 1) % question.variantlar.length;

      return {
        ...question,
        variantlar: [
          ...question.variantlar.slice(shift),
          ...question.variantlar.slice(0, shift),
        ],
      };
    });
}

export function shuffle<T>(items: readonly T[]): T[] {
  const result = [...items];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

/** Tasodifiy test: ko‘pi bilan TEST_SIZE savol, variantlar o‘rni almashgan. */
export function createTest(questions: QuizQuestion[]): QuizQuestion[] {
  return shuffle(questions)
    .slice(0, TEST_SIZE)
    .map((question) => ({
      ...question,
      variantlar: shuffle(question.variantlar),
    }));
}

/** Javoblar: savol id → variant id. */
export function countCorrect(
  test: QuizQuestion[],
  answers: Record<string, string>
): number {
  return test.filter((q) => answers[q.id] === q.togri_javob).length;
}

export function isPassed(correct: number, total: number): boolean {
  return total > 0 && correct * 100 >= total * PASS_PERCENT;
}
