import fs from "node:fs";
import path from "node:path";

export type TalimItem = {
  id: string;
  type: "E'lon" | "Qo'llanma";
  title: string;
  date: string;
  description: string;
  file: string;
  link: string;
};

export function getTalimItems(): TalimItem[] {
  const dir = path.join(process.cwd(), "content", "talim");
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), "utf-8")) as TalimItem)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function formatTalimDate(iso: string) {
  const [y, m, d] = iso.split("-");
  return `${d}.${m}.${y}`;
}