# -*- coding: utf-8 -*-
"""quality-r1 묶음 C (receipt · search · place-detail · settings) 표시본 · notes · parts 생성.

실행 (프로젝트 루트에서):  python -I design/05-review/quality-r1/tools/mark-C.py
- 입력: design/05-review/quality-r1/tools/issues-C.json (지적 + 표시 상자, 상자는 캡처 픽셀 좌표 = CSS px x2)
        design/04-build/captures/index.json (검수 대상 캡처 목록)
- 출력: issues/{target}/ 원본 2장 복사 · {원본}--marked.png · notes.md / parts/C.md · parts/C.json
다른 묶음 스크립트와 겹치지 않게 이름을 mark-C.py 로 둔다.
"""
import json
import shutil
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path.cwd()
Q = ROOT / "design" / "05-review" / "quality-r1"
CAP = ROOT / "design" / "04-build" / "captures"
SPEC = Q / "tools" / "issues-C.json"
SCREENS = ("receipt", "search", "place-detail", "settings")
SIZES = {"mobile": "390", "mobile-min": "360"}

spec = json.loads(SPEC.read_text(encoding="utf-8"))
issues = spec["issues"]
index = json.loads((CAP / "index.json").read_text(encoding="utf-8"))


def font(size):
    for f in ["C:/Windows/Fonts/malgunbd.ttf", "C:/Windows/Fonts/arialbd.ttf"]:
        try:
            return ImageFont.truetype(f, size)
        except OSError:
            continue
    return ImageFont.load_default()


FONT = font(24)
RED = (230, 20, 20)


def key_of(c):
    k = f"{c['screen']}.{c['state']}"
    return k + (f".{c['overlay']}" if c.get("overlay") else "")


def folder_of(target):
    return target.replace(".", "--")


def size_applies(issue, vp):
    return issue["size"] == "both" or issue["size"] == SIZES[vp]


def boxes_for(issue, target, vp):
    by = issue.get("boxesByTarget", {}).get(target)
    if by is not None:
        return by.get(vp, [])
    return issue["boxes"].get(vp, [])


def draw(src, dst, marks):
    im = Image.open(src).convert("RGB")
    d = ImageDraw.Draw(im)
    W, H = im.size
    for iid, (x1, y1, x2, y2) in marks:
        x2, y2 = min(x2, W - 2), min(y2, H - 2)
        d.rectangle([x1, y1, x2, y2], outline=RED, width=4)
        tw = d.textlength(iid, font=FONT)
        ly = y1 - 32 if y1 >= 34 else y2 + 2
        lx = min(x1, W - tw - 12)
        d.rectangle([lx, ly, lx + tw + 12, ly + 30], fill=RED)
        d.text((lx + 6, ly + 1), iid, fill=(255, 255, 255), font=FONT)
    im.save(dst)


caps = [c for c in index["captures"] if c["screen"] in SCREENS]
reviewed = []
by_target = {}
for c in caps:
    t = key_of(c)
    vp = c["viewport"]
    hits = [i for i in issues if t in i["targets"] and size_applies(i, vp)]
    reviewed.append({"target": t, "size": SIZES[vp], "capture": c["file"], "issues": [i["id"] for i in hits], "result": "이슈 있음" if hits else "이슈 없음"})
    if not hits:
        continue
    folder = Q / "issues" / folder_of(t)
    folder.mkdir(parents=True, exist_ok=True)
    by_target.setdefault(t, set()).update(i["id"] for i in hits)
    src = ROOT / c["file"]
    shutil.copy2(src, folder / src.name)
    marks = [(i["id"], b) for i in hits for b in boxes_for(i, t, vp)]
    draw(src, folder / (src.stem + "--marked.png"), marks)

# 이슈가 있는 화면에는 두 크기 원본을 모두 둔다 (360 전용 이슈라도 비교용 390 원본 복사)
for t in by_target:
    folder = Q / "issues" / folder_of(t)
    for c in caps:
        if key_of(c) == t and not (folder / Path(c["file"]).name).exists():
            shutil.copy2(ROOT / c["file"], folder / Path(c["file"]).name)


def row(i):
    return f"| {i['id']} | {' · '.join(i['targets'])} | {i['size']} | {i['area']} | {i['severity']} | {' · '.join(i['tags'])} | {i['finding']} | {i['suggestion']} | {i['owner']} | {' · '.join(i['designFiles']) or '-'} |"


HEAD = "| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |\n|---|---|---|---|---|---|---|---|---|---|"

for t, ids in by_target.items():
    folder = Q / "issues" / folder_of(t)
    lst = [i for i in issues if i["id"] in ids]
    pics = sorted(p.name for p in folder.glob("*.png"))
    md = [f"# {t} — 묶음 C 이슈 (quality-r1)", "", "캡처: " + " · ".join(pics), "", HEAD] + [row(i) for i in lst] + [""]
    (folder / "notes.md").write_text("\n".join(md), encoding="utf-8")

# parts
sev_order = ["Critical", "Major", "Minor", "Polish"]
areas = ["ux", "writing", "visual", "graphic", "responsive"]
cnt_sev = {s: sum(1 for i in issues if i["severity"] == s) for s in sev_order}
cnt_area = {a: sum(1 for i in issues if i["area"] == a) for a in areas}

out_json = {
    "group": "C",
    "reviewed": reviewed,
    "issues": [
        {"id": i["id"], "target": " · ".join(i["targets"]), "size": i["size"], "area": i["area"], "severity": i["severity"], "tags": i["tags"],
         "finding": i["finding"], "suggestion": i["suggestion"], "owner": i["owner"], "designFiles": i["designFiles"]}
        for i in issues
    ],
}
(Q / "parts").mkdir(parents=True, exist_ok=True)
(Q / "parts" / "C.json").write_text(json.dumps(out_json, ensure_ascii=False, indent=1), encoding="utf-8")

md = ["# 품질 보강 검수 quality-r1 — 묶음 C (receipt · search · place-detail · settings)", "",
      f"- 확인한 캡처: {len(reviewed)}장 (화면×상태×크기, 겹침 화면 포함)",
      "- 기준: 출시 수준 디테일 · 지원 폭 모바일 360~390 · 점수 없음",
      "- 이슈: " + " · ".join(f"{s} {n}" for s, n in cnt_sev.items()) + f" (합계 {len(issues)})",
      "- 영역: " + " · ".join(f"{a} {n}" for a, n in cnt_area.items()),
      "- 측정 증거: design/05-review/quality-r1/evidence/qc-*.json (measure.mjs --phase audit 결과 사본)",
      "- 재발: 없음 (history rv-07 · rv-15 · rv-16 · rv-18 · rv-19 · rv-24 · rv-26 · rv-34 확인 — 같은 결함 재현 없음. C-025 는 rv-24 를 고친 뒤 남은 다른 모양 차이)",
      "", "## 확인 목록", "", "| 화면.상태(.겹침) | 크기 | 결과 | 이슈 |", "|---|---|---|---|"]
for r in reviewed:
    md.append(f"| {r['target']} | {r['size']} | {r['result']} | {', '.join(r['issues']) or '-'} |")
md += ["", "## 이슈 전체", "", HEAD] + [row(i) for i in issues] + [""]
(Q / "parts" / "C.md").write_text("\n".join(md), encoding="utf-8")
print("reviewed", len(reviewed), "targets", len(by_target), "issues", len(issues), cnt_sev, cnt_area)
