export type StatCard = {
  label: string;
  value: string;
  note: string;
};

export type YearRow = {
  year: string;
  cases: string;
  rehabilitated: string;
  liquidated: string;
};

export const ANALYTICS_UPDATED = "2026";

export const statCards: StatCard[] = [
  { label: "Jarayondagi ishlar", value: "—", note: "Manbani kiriting" },
  { label: "Sog‘lomlashtirilgan", value: "—", note: "Manbani kiriting" },
  { label: "Tugatilgan", value: "—", note: "Manbani kiriting" },
];

export const yearRows: YearRow[] = [
  { year: "2024", cases: "—", rehabilitated: "—", liquidated: "—" },
  { year: "2025", cases: "—", rehabilitated: "—", liquidated: "—" },
  { year: "2026", cases: "—", rehabilitated: "—", liquidated: "—" },
];

export const analyticsSource = "Manba: ma‘lumot manbasini shu yerga yozing";
export type HomeStat = {
  key: "bankruptcy" | "restructuring" | "investor";
  value: string;
  label: string;
};

export const homeStats: HomeStat[] = [
  { key: "bankruptcy", value: "—", label: "Bankrotlik ishi" },
  { key: "restructuring", value: "—", label: "Qayta tashkil etish" },
  { key: "investor", value: "—", label: "Investor ishtiroki" },
];

export const homeStatsCaption = "2026 yil, O‘zbekiston";