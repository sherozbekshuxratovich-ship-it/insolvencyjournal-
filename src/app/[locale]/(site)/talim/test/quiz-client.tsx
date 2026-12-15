"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Check, Clock, Lightbulb, X } from "lucide-react";

import {
  FILTER_KEYS,
  PASS_PERCENT,
  SECONDS_PER_QUESTION,
  TEST_SIZE,
  countCorrect,
  createTest,
  filterQuestions,
  isPassed,
  type QuizFilters,
  type QuizQuestion,
} from "@/lib/quiz";

type Answers = Record<string, string>;
type Phase = "setup" | "test" | "result";

const NO_FILTERS: QuizFilters = { bosqich: "", mavzu: "", qiyinlik: "" };
const LETTERS = "ABCDEFGH";

const CARD = "rounded-2xl border border-[#e5eaf0] bg-white p-5 md:p-7";
const PRIMARY =
  "rounded-lg bg-[#ff6b00] px-6 py-3 text-sm font-semibold text-white hover:bg-[#e55f00] disabled:opacity-50";
const SECONDARY =
  "rounded-lg border border-[#e5eaf0] bg-white px-5 py-3 text-sm font-semibold text-[#0b1930] hover:bg-[#f8fafc] disabled:opacity-40";

const capitalize = (text: string) =>
  text.charAt(0).toUpperCase() + text.slice(1);

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  return `${minutes}:${String(seconds % 60).padStart(2, "0")}`;
}

export function QuizClient({ questions }: { questions: QuizQuestion[] }) {
  const [phase, setPhase] = useState<Phase>("setup");
  const [filters, setFilters] = useState(NO_FILTERS);
  const [test, setTest] = useState<QuizQuestion[]>([]);
  const [answers, setAnswers] = useState<Answers>({});
  const [deadline, setDeadline] = useState(0);

  const show = (next: Phase) => {
    setPhase(next);
    window.scrollTo({ top: 0 });
  };

  const start = () => {
    const next = createTest(filterQuestions(questions, filters));

    setTest(next);
    setAnswers({});
    setDeadline(Date.now() + next.length * SECONDS_PER_QUESTION * 1000);
    show("test");
  };

  if (phase === "test") {
    return (
      <Test
        test={test}
        answers={answers}
        deadline={deadline}
        onAnswer={(id, option) =>
          setAnswers((current) => ({ ...current, [id]: option }))
        }
        onFinish={() => show("result")}
      />
    );
  }

  if (phase === "result") {
    return (
      <Result
        test={test}
        answers={answers}
        onRestart={start}
        onSetup={() => show("setup")}
      />
    );
  }

  return (
    <Setup
      questions={questions}
      filters={filters}
      onChange={setFilters}
      onStart={start}
    />
  );
}

function Setup({
  questions,
  filters,
  onChange,
  onStart,
}: {
  questions: QuizQuestion[];
  filters: QuizFilters;
  onChange: (filters: QuizFilters) => void;
  onStart: () => void;
}) {
  const t = useTranslations("QuizPage");
  const available = filterQuestions(questions, filters).length;
  const size = Math.min(available, TEST_SIZE);

  return (
    <section className={`mt-8 ${CARD}`}>
      <h2 className="text-lg font-bold text-[#0b1930]">{t("setupTitle")}</h2>

      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {FILTER_KEYS.map((key) => {
          // Har bir variant yonidagi son qolgan ikki filtrni hisobga oladi.
          const pool = filterQuestions(questions, { ...filters, [key]: "" });
          const values = [...new Set(questions.map((q) => String(q[key])))];

          return (
            <label
              key={key}
              className="block text-sm font-medium text-[#0b1930]"
            >
              {t(`filters.${key}`)}
              <select
                value={filters[key]}
                onChange={(event) =>
                  onChange({ ...filters, [key]: event.target.value })
                }
                className="mt-2 w-full rounded-lg border border-[#e5eaf0] bg-white px-3 py-3 text-sm outline-none focus:border-[#ff6b00]"
              >
                <option value="">
                  {t("all")} ({pool.length})
                </option>
                {values.map((value) => {
                  const count = pool.filter(
                    (q) => String(q[key]) === value
                  ).length;

                  return (
                    <option
                      key={value}
                      value={value}
                      disabled={count === 0 && filters[key] !== value}
                    >
                      {key === "bosqich"
                        ? t("stage", { number: value })
                        : capitalize(value)}{" "}
                      ({count})
                    </option>
                  );
                })}
              </select>
            </label>
          );
        })}
      </div>

      <p className="mt-5 text-sm text-[#52627a]" aria-live="polite">
        {size === 0
          ? t("noQuestions")
          : t("summary", {
              count: size,
              available,
              minutes: Math.ceil((size * SECONDS_PER_QUESTION) / 60),
              percent: PASS_PERCENT,
            })}
      </p>

      <button
        type="button"
        disabled={size === 0}
        onClick={onStart}
        className={`mt-5 ${PRIMARY}`}
      >
        {t("start")}
      </button>
    </section>
  );
}

function Test({
  test,
  answers,
  deadline,
  onAnswer,
  onFinish,
}: {
  test: QuizQuestion[];
  answers: Answers;
  deadline: number;
  onAnswer: (questionId: string, optionId: string) => void;
  onFinish: () => void;
}) {
  const t = useTranslations("QuizPage");
  const [index, setIndex] = useState(0);
  const [hintFor, setHintFor] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [remaining, setRemaining] = useState(
    test.length * SECONDS_PER_QUESTION
  );

  useEffect(() => {
    const timer = setInterval(() => {
      const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));

      setRemaining(left);
      if (left === 0) {
        clearInterval(timer);
        onFinish();
      }
    }, 500);

    return () => clearInterval(timer);
  }, [deadline, onFinish]);

  useEffect(() => {
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();

    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, []);

  const question = test[index];
  const unanswered = test.filter((q) => !answers[q.id]).length;

  const goTo = (next: number) => {
    setIndex(next);
    setConfirming(false);
  };

  return (
    <section className="mt-8">
      <div className="sticky top-0 z-10 flex items-center justify-between rounded-xl border border-[#e5eaf0] bg-white px-5 py-3 text-sm font-semibold text-[#0b1930]">
        <span>
          {t("progress", { current: index + 1, total: test.length })}
        </span>
        <span
          role="timer"
          aria-label={t("timeLeft")}
          className={`flex items-center gap-2 tabular-nums ${
            remaining <= 60 ? "text-red-600" : ""
          }`}
        >
          <Clock size={16} /> {formatTime(remaining)}
        </span>
      </div>

      <div className={`mt-4 ${CARD}`}>
        <p className="text-xs text-[#52627a]">{question.mavzu}</p>

        <fieldset key={question.id} className="mt-2">
          <legend className="text-lg font-semibold leading-relaxed text-[#0b1930]">
            {question.savol}
          </legend>

          <div className="mt-5 space-y-3">
            {question.variantlar.map((option, i) => {
              const selected = answers[question.id] === option.id;

              return (
                <label
                  key={option.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 text-sm leading-relaxed text-[#0b1930] focus-within:ring-2 focus-within:ring-[#ff6b00]/40 ${
                    selected
                      ? "border-[#ff6b00] bg-[#fff6ef]"
                      : "border-[#e5eaf0] hover:bg-[#f8fafc]"
                  }`}
                >
                  <input
                    type="radio"
                    name={question.id}
                    checked={selected}
                    onChange={() => onAnswer(question.id, option.id)}
                    className="mt-1 accent-[#ff6b00]"
                  />
                  <span className="font-semibold">{LETTERS[i]}.</span>
                  <span>{option.matn}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        {hintFor === question.id ? (
          <p className="mt-5 rounded-lg bg-[#f1f5f9] p-4 text-sm text-[#0b1930]">
            {question.maslahat}
          </p>
        ) : (
          <button
            type="button"
            onClick={() => setHintFor(question.id)}
            className="mt-5 flex items-center gap-2 text-sm font-medium text-[#52627a] hover:text-[#ff6b00]"
          >
            <Lightbulb size={16} /> {t("hint")}
          </button>
        )}

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            disabled={index === 0}
            onClick={() => goTo(index - 1)}
            className={SECONDARY}
          >
            {t("previous")}
          </button>
          <button
            type="button"
            disabled={index === test.length - 1}
            onClick={() => goTo(index + 1)}
            className={SECONDARY}
          >
            {t("next")}
          </button>
          <button
            type="button"
            onClick={() => (unanswered > 0 ? setConfirming(true) : onFinish())}
            className={`ml-auto ${PRIMARY}`}
          >
            {t("finish")}
          </button>
        </div>

        {confirming && (
          <div
            role="alert"
            className="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900"
          >
            <p>{t("confirmFinish", { count: unanswered })}</p>
            <div className="mt-3 flex flex-wrap gap-3">
              <button type="button" onClick={onFinish} className={PRIMARY}>
                {t("confirmYes")}
              </button>
              <button
                type="button"
                onClick={() =>
                  goTo(test.findIndex((q) => !answers[q.id]))
                }
                className={SECONDARY}
              >
                {t("confirmNo")}
              </button>
            </div>
          </div>
        )}
      </div>

      <nav
        aria-label={t("questionList")}
        className="mt-4 flex flex-wrap gap-2"
      >
        {test.map((q, i) => (
          <button
            key={q.id}
            type="button"
            aria-current={i === index ? "step" : undefined}
            onClick={() => goTo(i)}
            className={`h-9 w-9 rounded-lg border text-xs font-semibold ${
              i === index ? "ring-2 ring-[#ff6b00]" : ""
            } ${
              answers[q.id]
                ? "border-[#0b1930] bg-[#0b1930] text-white"
                : "border-[#e5eaf0] bg-white text-[#52627a]"
            }`}
          >
            {i + 1}
          </button>
        ))}
      </nav>
    </section>
  );
}

function Result({
  test,
  answers,
  onRestart,
  onSetup,
}: {
  test: QuizQuestion[];
  answers: Answers;
  onRestart: () => void;
  onSetup: () => void;
}) {
  const t = useTranslations("QuizPage");
  const [onlyMistakes, setOnlyMistakes] = useState(true);

  const correct = countCorrect(test, answers);
  const passed = isPassed(correct, test.length);
  // Javob berilmagan savollar natijada ko‘rsatilmaydi.
  const answered = test
    .map((question, i) => ({ question, number: i + 1 }))
    .filter(({ question }) => answers[question.id]);
  const shown = answered.filter(
    ({ question }) =>
      !onlyMistakes || answers[question.id] !== question.togri_javob
  );

  return (
    <section className="mt-8">
      <div className={CARD}>
        <h2 className="text-lg font-bold text-[#0b1930]">{t("resultTitle")}</h2>
        <p className="mt-3 text-4xl font-bold text-[#0b1930]">
          {correct} / {test.length}
        </p>
        <p
          className={`mt-2 text-sm font-semibold ${
            passed ? "text-emerald-700" : "text-red-700"
          }`}
        >
          {t(passed ? "passed" : "failed", {
            percent: Math.floor((correct * 100) / test.length),
            pass: PASS_PERCENT,
          })}
        </p>
        <p className="mt-2 text-sm text-[#52627a]">
          {t("breakdown", {
            answered: answered.length,
            correct,
            wrong: answered.length - correct,
          })}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" onClick={onRestart} className={PRIMARY}>
            {t("restart")}
          </button>
          <button type="button" onClick={onSetup} className={SECONDARY}>
            {t("changeFilters")}
          </button>
        </div>
      </div>

      <label className="mt-6 flex items-center gap-2 text-sm text-[#0b1930]">
        <input
          type="checkbox"
          checked={onlyMistakes}
          onChange={(event) => setOnlyMistakes(event.target.checked)}
          className="accent-[#ff6b00]"
        />
        {t("onlyMistakes")}
      </label>

      {shown.length === 0 && (
        <p className="mt-4 text-sm text-[#52627a]">
          {t(answered.length === 0 ? "noAnswers" : "noMistakes")}
        </p>
      )}

      <ol className="mt-4 space-y-4">
        {shown.map(({ question, number }) => {
          const answer = answers[question.id];

          return (
            <li key={question.id} className={CARD}>
              <p className="text-xs text-[#52627a]">
                {question.id} · {question.mavzu}
              </p>
              <h3 className="mt-2 font-semibold leading-relaxed text-[#0b1930]">
                {number}. {question.savol}
              </h3>

              <ul className="mt-4 space-y-2 text-sm">
                {question.variantlar.map((option, i) => {
                  const right = option.id === question.togri_javob;
                  const wrong = option.id === answer && !right;

                  return (
                    <li
                      key={option.id}
                      className={`flex items-start gap-2 rounded-lg px-3 py-2 ${
                        right
                          ? "bg-emerald-50 text-emerald-900"
                          : wrong
                            ? "bg-red-50 text-red-900"
                            : "text-[#52627a]"
                      }`}
                    >
                      <span className="font-semibold">{LETTERS[i]}.</span>
                      <span>{option.matn}</span>
                      {right && (
                        <Check
                          size={16}
                          aria-label={t("correctAnswer")}
                          className="ml-auto shrink-0"
                        />
                      )}
                      {wrong && (
                        <X
                          size={16}
                          aria-label={t("yourAnswer")}
                          className="ml-auto shrink-0"
                        />
                      )}
                    </li>
                  );
                })}
              </ul>

              <div className="mt-4 border-t border-[#e5eaf0] pt-4 text-sm leading-relaxed text-[#0b1930]">
                <p>{question.izoh}</p>
                <p className="mt-2 text-xs font-semibold text-[#52627a]">
                  {question.modda}
                </p>
                <blockquote className="mt-1 border-l-2 border-[#ff6b00] pl-3 text-xs text-[#52627a]">
                  {question.asos_matn}
                </blockquote>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
