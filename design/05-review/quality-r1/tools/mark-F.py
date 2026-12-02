# -*- coding: utf-8 -*-
"""quality-r1 묶음 F (UX 흐름) — 흐름별 표시본 · 캡처 복사 · notes.md 생성.

실행 (프로젝트 루트에서):  python -I design/05-review/quality-r1/tools/mark-F.py
- 입력: design/05-review/quality-r1/parts/F.json (지적) + 아래 STRIPS (흐름별 단계 · 표시)
        design/04-build/flow-strips/{시나리오}/ 의 390 캡처
- 출력: design/05-review/quality-r1/issues/flow--{시나리오}/ 단계 캡처 복사 · strip--marked.png · notes.md
다른 묶음 파일은 건드리지 않는다.
"""
import json
import shutil
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path.cwd()
Q = ROOT / "design" / "05-review" / "quality-r1"
FS = ROOT / "design" / "04-build" / "flow-strips"
data = json.loads((Q / "parts" / "F.json").read_text(encoding="utf-8"))
ISS = {i["id"]: i for i in data["issues"]}

# 시나리오: (보일 단계 파일 접두 번호들, [(이슈 id, 앞 단계, 뒤 단계 | None=그 단계 자체)])
STRIPS = {
    "F1": ([3, 4, 5, 6], [("F-018", 3, 4), ("F-023", 3, 4), ("F-031", 3, 4), ("F-019", 5, 6), ("F-022", 4, None)]),
    "F1-b": ([1, 2], [("F-024", 1, 2)]),
    "F2": ([2, 3, 4, 5], [("F-009", 3, 4), ("F-010", 3, 4), ("F-016", 4, 5), ("F-032", 4, None)]),
    "F2-a": ([1, 2, 3], [("F-006", 1, 2), ("F-010", 2, 3), ("F-022", 1, None)]),
    "F2-b": ([1, 2, 3, 4], [("F-006", 1, None), ("F-007", 2, None), ("F-008", 2, None), ("F-017", 3, 4)]),
    "F2-c2": ([2, 3, 4], [("F-019", 3, 4), ("F-032", 3, None)]),
    "F3": ([2, 3, 5, 6], [("F-002", 5, 6), ("F-023", 3, None)]),
    "F3-a": ([1], [("F-023", 1, None)]),
    "F3-b": ([1, 2, 4, 5], [("F-004", 4, 5)]),
    "F4": ([3, 4, 5, 6, 7], [("F-013", 6, 7), ("F-034", 3, None)]),
    "F5": ([4, 5, 6, 8, 9], [("F-012", 4, None), ("F-011", 5, 6), ("F-020", 8, 9), ("F-025", 8, None)]),
    "F5-a": ([1], [("F-022", 1, None)]),
    "F5-auto": ([1, 2, 3], [("F-001", 1, 2), ("F-010", 2, 3), ("F-015", 2, 3)]),
    "F5-b": ([4, 5], [("F-011", 4, 5)]),
    "F5-c": ([1, 2, 3, 4], [("F-001", 1, 2), ("F-005", 2, 3), ("F-008", 1, None), ("F-010", 3, 4), ("F-015", 2, 4)]),
    "F5-d": ([1, 2, 3, 4], [("F-001", 1, 2), ("F-005", 2, 3), ("F-006", 3, None)]),
    "F6-b": ([1, 2], [("F-026", 1, None), ("F-005", 1, 2)]),
    "F7": ([3, 4, 5], [("F-003", 4, 5), ("F-030", 4, 5)]),
    "F7-a": ([1, 2], [("F-003", 1, 2)]),
    "F8": ([1], [("F-028", 1, None)]),
    "F8-a": ([1, 2], [("F-028", 1, 2)]),
    "F8-b": ([1, 2, 3], [("F-029", 1, 2)]),
    "F8-c": ([2, 3], [("F-011", 2, 3)]),
    "F9": ([3, 4, 5, 6], [("F-021", 3, 4), ("F-033", 4, None), ("F-025", 4, None), ("F-020", 5, 6)]),
    "F9-login": ([2, 3], [("F-014", 2, 3)]),
    "F10-a": ([1, 2], [("F-027", 1, None)]),
    "F12-a": ([1], [("F-032", 1, None)]),
    "F13": ([3, 4, 5], [("F-016", 4, 5)]),
    "demo": ([2], [("F-025", 2, None)]),
}

SEV_COL = {"Critical": (200, 30, 30), "Major": (225, 110, 0), "Minor": (40, 100, 200), "Polish": (110, 110, 110)}


def font(size, bold=True):
    for f in (["C:/Windows/Fonts/malgunbd.ttf"] if bold else []) + ["C:/Windows/Fonts/malgun.ttf"]:
        try:
            return ImageFont.truetype(f, size)
        except OSError:
            pass
    return ImageFont.load_default()


def step_file(scn, n):
    meta = json.loads((FS / scn / "index.json").read_text(encoding="utf-8"))
    for s in meta["runs"][0]["steps"]:
        if s["step"] == n:
            return s
    raise SystemExit(f"{scn} 단계 {n} 없음")


def build(scn, steps, marks):
    out = Q / "issues" / f"flow--{scn}"
    out.mkdir(parents=True, exist_ok=True)
    infos = [step_file(scn, n) for n in steps]
    imgs = []
    for info in infos:
        src = FS / scn / info["file"]
        shutil.copy2(src, out / info["file"])
        imgs.append(Image.open(src).convert("RGB"))

    W = 300  # 축소 폭
    scaled = [im.resize((W, round(im.height * W / im.width))) for im in imgs]
    H = max(s.height for s in scaled)
    GAP = 120
    TOP = 70
    # 표시 줄 수만큼 아래 여백
    BOTTOM = 40 + 34 * len(marks)
    canvas = Image.new("RGB", (40 + len(scaled) * W + (len(scaled) - 1) * GAP + 40, TOP + H + BOTTOM), (250, 248, 242))
    d = ImageDraw.Draw(canvas)
    f_head, f_tag, f_small = font(26), font(20), font(16, bold=False)
    d.text((40, 18), f"flow--{scn}  ·  {', '.join(sorted({m[0] for m in marks}))}", fill=(30, 30, 30), font=f_head)

    xs = []
    for i, (s, info) in enumerate(zip(scaled, infos)):
        x = 40 + i * (W + GAP)
        xs.append(x)
        canvas.paste(s, (x, TOP))
        d.rectangle([x - 1, TOP - 1, x + W, TOP + s.height], outline=(60, 60, 60), width=2)
        d.rectangle([x, TOP, x + 54, TOP + 30], fill=(30, 30, 30))
        d.text((x + 8, TOP + 3), f"#{info['step']}", fill=(255, 255, 255), font=f_tag)
        d.text((x, TOP + s.height + 6), info["label"][:34], fill=(80, 80, 80), font=f_small)

    # 화살표 (단계 사이)
    for i in range(len(scaled) - 1):
        x1 = xs[i] + W + 10
        x2 = xs[i + 1] - 10
        y = TOP + H // 2
        d.line([x1, y, x2, y], fill=(60, 60, 60), width=4)
        d.polygon([(x2, y), (x2 - 16, y - 10), (x2 - 16, y + 10)], fill=(60, 60, 60))
        nxt = infos[i + 1]
        if nxt.get("testid"):
            d.text((x1, y + 14), nxt["testid"][:14], fill=(90, 90, 90), font=f_small)

    # 이슈 표시: 단계 사이면 화살표 위 꼬리표, 단계 자체면 화면 테두리 강조 + 꼬리표
    idx = {n: i for i, n in enumerate(steps)}
    stack_on_arrow = {}
    stack_on_step = {}
    for k, (iid, a, b) in enumerate(marks):
        sev = ISS[iid]["severity"]
        col = SEV_COL[sev]
        if b is None:
            i = idx[a]
            x = xs[i]
            d.rectangle([x - 4, TOP - 4, x + W + 3, TOP + scaled[i].height + 3], outline=col, width=5)
            n = stack_on_step.get(i, 0)
            stack_on_step[i] = n + 1
            bx, by = x + W - 112, TOP + 40 + n * 34
        else:
            i = idx[a]
            j = idx[b]
            x1 = xs[i] + W + 6
            if j == i + 1:
                cx = x1
            else:  # 여러 단계를 건너는 표시 — 아래 선으로 잇는다
                yl = TOP + H + 30
                d.line([xs[i] + W // 2, TOP + scaled[i].height, xs[i] + W // 2, yl, xs[j] + W // 2, yl, xs[j] + W // 2, TOP + scaled[j].height], fill=col, width=3)
                cx = x1
            n = stack_on_arrow.get(i, 0)
            stack_on_arrow[i] = n + 1
            bx, by = cx, TOP + H // 2 - 44 - n * 34
        label = f"{iid} {sev}"
        tw = d.textlength(label, font=f_small) + 14
        d.rounded_rectangle([bx, by, bx + tw, by + 28], radius=6, fill=col)
        d.text((bx + 7, by + 4), label, fill=(255, 255, 255), font=f_small)

    # 아래 범례: 이슈 한 줄 요약
    y = TOP + H + 60
    for iid in sorted({m[0] for m in marks}):
        it = ISS[iid]
        line = f"{iid} [{it['severity']}] {it['target']} — {it['finding'][:70]}…"
        d.text((40, y), line, fill=SEV_COL[it["severity"]], font=f_small)
        y += 26
    if y + 20 > canvas.height:
        bigger = Image.new("RGB", (canvas.width, y + 20), (250, 248, 242))
        bigger.paste(canvas, (0, 0))
        canvas = bigger
    canvas.save(out / "strip--marked.png")

    # notes.md
    rows = [
        f"# flow--{scn} · 묶음 F (UX 흐름)",
        "",
        f"- 캡처: design/04-build/flow-strips/{scn}/ (390 기준) · 복사한 단계: {', '.join('#' + str(n) for n in steps)}",
        "- 표시본: strip--marked.png",
        "",
        "| id | 대상 | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 |",
        "|---|---|---|---|---|---|---|---|---|---|",
    ]
    for iid in sorted({m[0] for m in marks}):
        it = ISS[iid]
        cell = lambda s: s.replace("|", "\\|").replace("\n", " ")
        rows.append(
            f"| {iid} | {cell(it['target'])} | {it['size']} | {it['area']} | {it['severity']} | {' · '.join(it['tags'])} | {cell(it['finding'])} | {cell(it['suggestion'])} | {it['owner']} | {', '.join(it['designFiles']) or '-'} |"
        )
    (out / "notes.md").write_text("\n".join(rows) + "\n", encoding="utf-8")
    return out


if __name__ == "__main__":
    for scn, (steps, marks) in STRIPS.items():
        for iid, _, _ in marks:
            if iid not in ISS:
                raise SystemExit(f"{scn}: {iid} 가 F.json 에 없음")
        o = build(scn, steps, marks)
        print("ok", o.relative_to(ROOT))
