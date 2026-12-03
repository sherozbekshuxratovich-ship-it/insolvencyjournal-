import fs from "node:fs";
import path from "node:path";

export interface LegalDoc {
  id: string;
  type: string;
  number: string;
  date: string;
  title: string;
  lexUrl: string;
  file: string;
}

const DOCS_DIR = path.join(process.cwd(), "content", "legislation");

export function getAllDocs(): LegalDoc[] {
  if (!fs.existsSync(DOCS_DIR)) return [];

  return fs
    .readdirSync(DOCS_DIR)
    .filter((name) => name.endsWith(".json"))
    .map((name) => {
      const raw = fs.readFileSync(path.join(DOCS_DIR, name), "utf-8");
      return JSON.parse(raw) as LegalDoc;
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}