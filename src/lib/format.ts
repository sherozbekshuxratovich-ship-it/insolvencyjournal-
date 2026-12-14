const MONTHS = {
  uz: [
    "yanvar", "fevral", "mart", "aprel", "may", "iyun",
    "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr",
  ],
  ru: [
    "января", "февраля", "марта", "апреля", "мая", "июня",
    "июля", "августа", "сентября", "октября", "ноября", "декабря",
  ],
  en: [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ],
} as const;

export function formatDate(value: string, locale: string = "uz"): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value);

  if (!match) {
    return "";
  }

  const [, year, month, day] = match;
  const lang = locale in MONTHS ? (locale as keyof typeof MONTHS) : "uz";
  const monthName = MONTHS[lang][Number(month) - 1];

  if (!monthName) {
    return "";
  }

  const d = Number(day);

  if (lang === "ru") return `${d} ${monthName} ${year}`;
  if (lang === "en") return `${monthName} ${d}, ${year}`;
  return `${d}-${monthName}, ${year}`;
}