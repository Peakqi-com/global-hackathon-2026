// 把 data/*.json 匯出成 CSV（UTF-8 BOM，Excel 可直接開）。用法：npm run export:csv -- <輸出資料夾>
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const out = process.argv[2] ?? ".";
const cell = (v) => {
  const s = Array.isArray(v) ? v.join("; ") : v == null ? "" : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
for (const [file, name] of [["hackathons", "hackathons_2026.csv"], ["resources", "resources_2026.csv"]]) {
  const rows = JSON.parse(readFileSync(join("data", `${file}.json`), "utf8"));
  const keys = Object.keys(rows[0]);
  const csv = [keys.join(","), ...rows.map((r) => keys.map((k) => cell(r[k])).join(","))].join("\n");
  writeFileSync(join(out, name), "﻿" + csv);
  console.log(name, rows.length);
}
