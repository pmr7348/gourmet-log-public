"""mark-A.py — 품질 보강 검수 묶음 A 표시본 만들기 (다른 묶음 스크립트와 따로 둔다).

사용: python -I mark-A.py <A-issues.json> <프로젝트 루트>
A-issues.json: { "issues": [ { "id", "target", "size", ..., "boxes": { "390": [[x,y,w,h], ...], "360": [[x,y,w,h], ...] } } ] }
- 좌표는 CSS px (화면 크기 기준). 캡처는 deviceScaleFactor 2 라 여기서 2배로 바꾼다.
- target "{screen}.{state}[.{overlay}]" → 폴더 issues/{screen}--{state}[--{overlay}]/
- 원본 캡처 두 장(@mobile · @mobile-min)을 그 폴더로 복사하고 {원본이름}--marked.png 를 만든다.
  박스가 없는 크기도 원본은 복사하고 표시본은 박스 없이 만든다 (두 장 짝 유지).
"""
import json
import shutil
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

RED = (230, 0, 0)
SCALE = 2
SIZES = {"390": "mobile", "360": "mobile-min"}


def font(size):
    for name in ("arialbd.ttf", "arial.ttf", "DejaVuSans-Bold.ttf"):
        try:
            return ImageFont.truetype(name, size)
        except OSError:
            continue
    return ImageFont.load_default()


def overlaps(a, b):
    return not (a[2] <= b[0] or b[2] <= a[0] or a[3] <= b[1] or b[3] <= a[1])


def mark(src, dst, boxes):
    im = Image.open(src).convert("RGB")
    d = ImageDraw.Draw(im)
    f = font(22)
    W, H = im.size
    rects = []
    for bid, (x, y, w, h) in boxes:
        x1, y1 = max(0, int(x * SCALE)), max(0, int(y * SCALE))
        x2, y2 = min(W - 1, int((x + w) * SCALE)), min(H - 1, int((y + h) * SCALE))
        d.rectangle([x1, y1, x2, y2], outline=RED, width=4)
        rects.append((bid, x1, y1, x2, y2))
    used = []
    for bid, x1, y1, x2, y2 in rects:
        tw = int(d.textlength(bid, font=f)) + 12
        th = 30
        lx, ly = x1, y1 - th - 2
        if ly < 0:
            ly = y1 + 4
        if lx + tw > W:
            lx = W - tw - 2
        rect = [lx, ly, lx + tw, ly + th]
        tries = 0
        while any(overlaps(rect, u) for u in used) and tries < 12:
            lx += tw + 6
            if lx + tw > W:
                lx, ly = max(0, x1 - tw - 6) if x1 > tw else 0, ly + th + 4
            rect = [lx, ly, lx + tw, ly + th]
            tries += 1
        used.append(rect)
        d.rectangle(rect, fill=RED)
        d.text((lx + 6, ly + 3), bid, fill=(255, 255, 255), font=f)
    im.save(dst)


def main():
    spec = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    root = Path(sys.argv[2])
    cap = root / "design/04-build/captures"
    out = root / "design/05-review/quality-r1/issues"
    folders = {}
    for it in spec["issues"]:
        folder = it["target"].replace(".", "--")
        per = folders.setdefault(folder, {"390": [], "360": []})
        for size, bl in (it.get("boxes") or {}).items():
            for b in bl:
                per[size].append((it["id"], b))
    for folder, per in folders.items():
        dst = out / folder
        dst.mkdir(parents=True, exist_ok=True)
        for size, vp in SIZES.items():
            name = f"{folder}@{vp}.png"
            src = cap / name
            if not src.exists():
                print("없음:", src)
                continue
            shutil.copyfile(src, dst / name)
            mark(src, dst / f"{folder}@{vp}--marked.png", per[size])
        print("표시:", folder, len(per["390"]), len(per["360"]))


if __name__ == "__main__":
    main()
