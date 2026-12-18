"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Check, X } from "lucide-react";

import type { QuizQuestion } from "@/lib/quiz";

const LETTERS = "ABCDEFGH";

/** Bosh sahifadagi sinov savoli: javob bosilganda izoh shu joyda ochiladi. */
export function TryQuestion({ questions }: { questions: QuizQuestion[] }) {
  const t = useTranslations("Home.test");
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState("");

  const question = questions[index % questions.length];
  const isCorrect = answer === question.togri_javob;

  const showAnother = () => {
    setIndex(index + 1);
    setAnswer("");
  };

  return (
    <div className="rounded-2xl bg-white p-5 text-[#0b1930] sm:p-7">
      <p
        id="try-question"
        lang="uz"
        className="text-pretty font-[family-name:var(--font-serif)] text-lg font-bold leading-snug sm:text-xl"
      >
        {question.savol}
      </p>

      <div
        role="group"
        aria-labelledby="try-question"
        lang="uz"
        className="mt-5 grid gap-2.5 sm:grid-cols-2"
      >
        {question.variantlar.map((option, i) => {
          const right = answer !== "" && option.id === question.togri_javob;
          const wrong = answer === option.id && !isCorrect;

          return (
            <button
              key={`${question.id}-${option.id}`}
              type="button"
              disabled={answer !== ""}
              onClick={() => setAnswer(option.id)}
              className={`flex min-h-12 items-start gap-3 rounded-lg border px-4 py-3 text-left text-sm leading-snug transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6b00] ${
                right
                  ? "border-green-700 bg-green-50 font-semibold"
                  : wrong
                    ? "border-red-600 bg-red-50"
                    : answer
                      ? "border-[#e5eaf0] text-[#52627a]"
                      : "border-[#d5dde7] hover:border-[#ff6b00] hover:bg-[#fff6ef]"
              }`}
            >
              <span className="w-4 shrink-0 font-semibold">
                {right ? (
                  <Check size={18} className="text-green-700" aria-hidden />
                ) : wrong ? (
                  <X size={18} className="text-red-600" aria-hidden />
                ) : (
                  LETTERS[i]
                )}
              </span>
              <span>{option.matn}</span>
            </button>
          );
        })}
      </div>

      <div aria-live="polite">
        {answer && (
          <div className="answer-reveal mt-5 text-sm leading-relaxed">
            <p
              className={`font-semibold ${
                isCorrect ? "text-green-700" : "text-red-700"
              }`}
            >
              {isCorrect ? t("correct") : t("wrong")}
            </p>
            <p lang="uz" className="mt-1 max-w-[65ch]">
              {question.izoh}
            </p>
            <p lang="uz" className="mt-1 text-[#52627a]">
              {question.modda}
            </p>
          </div>
        )}
      </div>

      {questions.length > 1 && (
        <button
          type="button"
          onClick={showAnother}
          className="mt-5 py-1 text-sm font-semibold underline decoration-[#ff6b00] decoration-2 underline-offset-4 hover:text-[#c24f00]"
        >
          {t("another")}
        </button>
      )}
    </div>
  );
}
