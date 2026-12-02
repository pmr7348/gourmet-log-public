// A 묶음 전용 덧붙이기 도구: node A-add.cjs <patch.json>
const fs = require("fs");
const path = require("path");
const f = path.join(__dirname, "A.json");
const a = JSON.parse(fs.readFileSync(f, "utf8"));
const p = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
for (const k of ["reviewed", "verify", "issues"]) {
  for (const item of p[k] || []) {
    const key = k === "reviewed" ? "target" : "id";
    const i = a[k].findIndex((x) => x[key] === item[key]);
    if (i >= 0) a[k][i] = item; else a[k].push(item);
  }
}
fs.writeFileSync(f, JSON.stringify(a, null, 2) + "\n");
console.log("reviewed", a.reviewed.length, "verify", a.verify.length, "issues", a.issues.length);
