"""mark-B.py — 품질 보강 검수 묶음 B 표시본 만들기.

사용: python -I mark-B.py <spec.json> <프로젝트 루트>
spec: { "<폴더 이름>": { "<원본 캡처 상대경로>": [ ["B-001", x1, y1, x2, y2], ... ], ... }, ... }
- 원본 캡처를 design/05-review/quality-r1/issues/<폴더>/ 로 복사하고
  같은 폴더에 <원본이름>--marked.png (빨간 박스 + 이슈 id 라벨) 를 만든다.
- 좌표는 캡처 PNG 픽셀(deviceScaleFactor 2) 기준.
"""
import json
import shutil
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

RED = (230, 0, 0)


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
    used = []
    for bid, x1, y1, x2, y2 in boxes:
        x1, y1 = max(0, x1), max(0, y1)
        x2, y2 = min(W - 1, x2), min(H - 1, y2)
        d.rectangle([x1, y1, x2, y2], outline=RED, width=4)
    for bid, x1, y1, x2, y2 in boxes:
        tw = int(d.textlength(bid, font=f)) + 12
        th = 30
        lx, ly = max(0, x1), y1 - th - 2
        if ly < 0:
            ly = y1 + 4
        rect = [lx, ly, lx + tw, ly + th]
        tries = 0
        while any(overlaps(rect, u) for u in used) and tries < 12:
            lx += tw + 6
            if lx + tw > W:
                lx, ly = max(0, x1), ly + th + 4
            rect = [lx, ly, lx + tw, ly + th]
            tries += 1
        used.append(rect)
        d.rectangle(rect, fill=RED)
        d.text((lx + 6, ly + 3), bid, fill=(255, 255, 255), font=f)
    im.save(dst)


def main():
    spec = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    root = Path(sys.argv[2])
    out_root = root / "design/05-review/quality-r1/issues"
    for folder, files in spec.items():
        out = out_root / folder
        out.mkdir(parents=True, exist_ok=True)
        for rel, boxes in files.items():
            src = root / rel
            shutil.copy2(src, out / src.name)
            mark(src, out / (src.stem + "--marked.png"), boxes)
            print("marked", folder, src.name, len(boxes))


if __name__ == "__main__":
    main()
