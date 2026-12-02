// raw/README.md 표의 「… / 기능 NN · NN」 를 읽어 raw 이미지를 by-feature/{NN-…}/ 에 복사하고
// by-feature/README.md 의 「정리 기록」 표를 다시 쓴다. raw/ 는 건드리지 않는다.
// 실행: node design/01-research/by-feature/sort-by-feature.mjs (프로젝트 루트에서)
import { copyFileSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = path.resolve("design/01-research");
const rawDir = path.join(root, "raw");
const outDir = path.join(root, "by-feature");
const folders = readdirSync(outDir, { withFileTypes: true })
  .filter((e) => e.isDirectory() && /^\d{2}-/.test(e.name))
  .map((e) => e.name);
const folderOf = (n) => folders.find((f) => f.startsWith(n.padStart(2, "0") + "-"));

// 이전 복사본을 비운다 (.gitkeep 은 남김)
for (const f of folders)
  for (const file of readdirSync(path.join(outDir, f)))
    if (file !== ".gitkeep") rmSync(path.join(outDir, f, file));

const rows = [];
const unsorted = [];
for (const line of readFileSync(path.join(rawDir, "README.md"), "utf8").split("\n")) {
  const cells = line.split("|").map((c) => c.trim());
  if (cells.length < 6 || !/^\d{3}-/.test(cells[1])) continue;
  const [, file, app, screen, , reason] = cells;
  const m = reason.match(/기능\s+([\d\s·,]+)\s*$/);
  const nums = m ? m[1].split(/[·,\s]+/).filter(Boolean) : [];
  if (!nums.length) { unsorted.push(file); continue; }
  for (const n of nums) {
    const f = folderOf(n);
    if (!f) { unsorted.push(`${file} (기능 ${n} 폴더 없음)`); continue; }
    copyFileSync(path.join(rawDir, file), path.join(outDir, f, file));
    rows.push({ f, file, app, screen });
  }
}

rows.sort((a, b) => a.f.localeCompare(b.f) || a.file.localeCompare(b.file));
const table = ["| 기능 폴더 | 파일 (raw/ 와 같은 이름) | 앱 | 화면 |", "|---|---|---|---|",
  ...rows.map((r) => `| \`${r.f}\` | ${r.file} | ${r.app} | ${r.screen} |`)];
const counts = folders.map((f) => `\`${f}\` ${rows.filter((r) => r.f === f).length}장`).join(" · ");
const readmePath = path.join(outDir, "README.md");
const head = readFileSync(readmePath, "utf8").split("## 정리 기록")[0];
writeFileSync(readmePath, `${head}## 정리 기록\n\n${counts}\n\n${table.join("\n")}\n` +
  (unsorted.length ? `\n분류 못 함: ${unsorted.join(", ")}\n` : ""));

console.log(counts);
if (unsorted.length) console.log("분류 못 함:", unsorted.join(", "));
