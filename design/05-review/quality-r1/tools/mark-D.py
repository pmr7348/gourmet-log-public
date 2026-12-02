# -*- coding: utf-8 -*-
"""quality-r1 묶음 D (map · revisit-notification · nearby) 표시본 · notes · parts 생성.

실행 (프로젝트 루트에서):  python -I design/05-review/quality-r1/tools/mark-D.py
- 입력: design/05-review/quality-r1/tools/issues-D.json (지적 + 표시 상자)
- 출력: issues/{target}/ 원본 2장 복사 · --marked.png · notes.md / parts/D.md · parts/D.json
다른 묶음 스크립트와 겹치지 않게 이름을 mark-D.py 로 둔다.
"""
import json
import shutil
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path.cwd()
Q = ROOT / "design" / "05-review" / "quality-r1"
CAP = ROOT / "design" / "04-build" / "captures"
SPEC = Q / "tools" / "issues-D.json"

spec = json.loads(SPEC.read_text(encoding="utf-8"))
issues = spec["issues"]
reviewed = spec["reviewed"]


def font(size):
    for f in ["C:/Windows/Fonts/malgunbd.ttf", "C:/Windows/Fonts/malgun.ttf", "C:/Windows/Fonts/arialbd.ttf"]:
        try:
            return ImageFont.truetype(f, size)
        except OSError:
            continue
    return ImageFont.load_default()


FONT = font(26)
RED = (230, 20, 20)


def draw_marks(src: Path, dst: Path, marks):
    im = Image.open(src).convert("RGB")
    d = ImageDraw.Draw(im)
    for iid, box in marks:
        x1, y1, x2, y2 = box
        d.rectangle([x1, y1, x2, y2], outline=RED, width=5)
        tw = d.textlength(iid, font=FONT)
        lx, ly = x1, y1 - 34
        if ly < 0:
            ly = y1 + 4
            lx = x1 + 4
        if lx + tw + 12 > im.width:
            lx = im.width - tw - 12
        d.rectangle([lx, ly, lx + tw + 12, ly + 32], fill=RED)
        d.text((lx + 6, ly + 1), iid, fill=(255, 255, 255), font=FONT)
    im.save(dst)


def cap_name(target, size):
    parts = target.split(".")
    base = "--".join(parts)
    return f"{base}@{'mobile' if size == '390' else 'mobile-min'}.png"


def esc(s):
    return str(s).replace("|", "\\|").replace("\n", " ")


def row(i):
    return "| " + " | ".join([
        i["id"], i["target"], i["size"], i["area"], i["severity"], " · ".join(i["tags"]),
        esc(i["finding"]), esc(i["suggestion"]), i["owner"], " · ".join(i["designFiles"]) or "-",
    ]) + " |"


HEAD = "| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |\n|---|---|---|---|---|---|---|---|---|---|"

targets = []
for i in issues:
    if i["target"] not in targets:
        targets.append(i["target"])

for t in targets:
    folder = Q / "issues" / t.replace(".", "--")
    folder.mkdir(parents=True, exist_ok=True)
    its = [i for i in issues if i["target"] == t]
    for size in ("390", "360"):
        name = cap_name(t, size)
        src = CAP / name
        if not src.exists():
            print("캡처 없음:", src)
            sys.exit(1)
        shutil.copy2(src, folder / name)
        marks = []
        for i in its:
            if i["size"] not in ("both", size):
                continue
            for b in i["boxes"].get(size, []):
                marks.append((i["id"], b))
        draw_marks(src, folder / (name[:-4] + "--marked.png"), marks)
    lines = [f"# {t} — 묶음 D 지적 (quality-r1)", "",
             f"- 캡처: `{cap_name(t, '390')}` (390×844) · `{cap_name(t, '360')}` (360×800)",
             "- 표시본: 같은 이름 `--marked.png` (빨간 상자 = 지적 위치)", "", HEAD]
    lines += [row(i) for i in its]
    (folder / "notes.md").write_text("\n".join(lines) + "\n", encoding="utf-8")

# parts/D.json
out = {
    "group": "D",
    "reviewed": reviewed,
    "issues": [{k: i[k] for k in ["id", "target", "size", "area", "severity", "tags", "finding", "suggestion", "owner", "designFiles"]} for i in issues],
}
(Q / "parts").mkdir(parents=True, exist_ok=True)
(Q / "parts" / "D.json").write_text(json.dumps(out, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

# parts/D.md
from collections import Counter

sev = Counter(i["severity"] for i in issues)
area = Counter(i["area"] for i in issues)
md = ["# 품질 보강 검수 quality-r1 — 묶음 D (map · revisit-notification · nearby)", "",
      f"- 검수일 {spec['date']} · 기준 캡처 `design/04-build/captures/index.json` (코드 해시 {spec['codeHash']})",
      "- 지원 폭: 모바일 360~390 · 점수 없음 (출시 수준 디테일 찾기)",
      "- 수치 지적의 증거: `design/05-review/quality-r1/evidence/` (measure 결과 복사본). 측정하지 않은 수치는 쓰지 않거나 「눈대중」으로 표시",
      "- 이전 검수(history r1~r5 · web-r1) 대조: 이 묶음의 지난 지적 rv-11 · rv-20 · rv-22 · rv-25 · rv-10(map.error 줄바꿈)은 모두 고쳐진 채 유지됨 — 재발 0", "",
      "## 요약",
      f"- 지적 {len(issues)}건 — " + " · ".join(f"{k} {sev.get(k, 0)}" for k in ["Critical", "Major", "Minor", "Polish"]),
      "- area 별 — " + " · ".join(f"{k} {area.get(k, 0)}" for k in ["ux", "writing", "visual", "graphic", "responsive"]), "",
      "## 확인 목록 (화면×상태×크기)", "", "| 화면.상태(.겹침) | 크기 | 결과 | 지적 id |", "|---|---|---|---|"]
for r in reviewed:
    t, size = r.rsplit("@", 1)
    sz = "390" if size == "mobile" else "360"
    ids = [i["id"] for i in issues if i["target"] == t and i["size"] in ("both", sz)]
    md.append(f"| {t} | {size} ({'390×844' if sz == '390' else '360×800'}) | {'이슈 있음' if ids else '이슈 없음'} | {', '.join(ids) or '-'} |")
md += ["", "## 지적 전체", "", HEAD] + [row(i) for i in issues]
md += ["", "## graphic-add 제안", ""] + [f"- **{i['id']}** {i['target']} — {i['suggestion']}" for i in issues if i["suggestion"].startswith("graphic-add:")]
(Q / "parts" / "D.md").write_text("\n".join(md) + "\n", encoding="utf-8")
print("완료:", len(targets), "화면 폴더 ·", len(issues), "지적")
