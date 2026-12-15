/** Brauzerda ham ishlatiladi: bu faylga node:fs qo‘shilmasin. */

export interface QuizOption {
  id: string;
  matn: string;
}

export interface QuizQuestion {
  id: string;
  bosqich: number;
  mavzu: string;
  qiyinlik: string;
  savol: string;
  variantlar: QuizOption[];
  togri_javob: string;
  maslahat: string;
  izoh: string;
  modda: string;
  asos_matn: string;
}

export const FILTER_KEYS = ["bosqich", "mavzu", "qiyinlik"] as const;
export type FilterKey = (typeof FILTER_KEYS)[number];
/** Bo‘sh qiymat — filtr tanlanmagan. */
export type QuizFilters = Record<FilterKey, string>;

/** Rasmiy imtihon shartlari: 50 savol, 1 soat, 70 foiz (VMQ 838, 4-ilova). */
export const TEST_SIZE = 50;
export const SECONDS_PER_QUESTION = 72;
export const PASS_PERCENT = 70;

export function filterQuestions(
  questions: QuizQuestion[],
  filters: QuizFilters
): QuizQuestion[] {
  return questions.filter((question) =>
    FILTER_KEYS.every(
      (key) => !filters[key] || String(question[key]) === filters[key]
    )
  );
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
