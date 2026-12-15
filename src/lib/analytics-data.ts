export type StatCard = {
  key: "cases" | "rehabilitated" | "liquidated";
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
  { key: "cases", label: "Jarayondagi ishlar", value: "7 283", note: "" },
  { key: "rehabilitated", label: "Sog‘lomlashtirilgan", value: "346", note: "" },
  { key: "liquidated", label: "Tugatilgan", value: "3 505", note: "" },
];

export const yearRows: YearRow[] = [
  { year: "2024", cases: "—", rehabilitated: "—", liquidated: "—" },
  { year: "2025", cases: "—", rehabilitated: "—", liquidated: "—" },
  { year: "2026", cases: "7 283", rehabilitated: "346", liquidated: "3 505" },
];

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