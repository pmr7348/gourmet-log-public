# quality-r2 M1 (화면 전환 · 시트 · 확인 창 · 토스트) 모션 검수 표시 스크립트
# 실행: python -I design/05-review/quality-r2/tools/mark-M1.py  (프로젝트 루트에서)
# 원본 frames-strip.png · clip.webm 을 issues/motion--{id}/ 로 복사하고
# 문제 프레임에 빨간 박스 + 지적 id 라벨을 그린 frames-strip--marked.png 를 만든다.
import json, os, shutil, sys
from PIL import Image, ImageDraw, ImageFont

ROOT = os.getcwd()
SRC = os.path.join(ROOT, 'design', '04-build', 'motion-r2')
DST = os.path.join(ROOT, 'design', '05-review', 'quality-r2', 'issues')
HEADER = 28  # 띠 위쪽 ms 라벨 줄 높이

# 폴더(인터랙션 id) -> [(지적 id, [ms...], (y0, y1) 화면 높이 비율)]
MARKS = {
    'nav-home-to-visit':      [('M1-001', [0, 66, 132], (0.0, 1.0)), ('M1-002', [66], (0.0, 1.0))],
    'nav-visit-back':         [('M1-001', [0, 66, 132, 198], (0.0, 1.0)), ('M1-002', [66, 132], (0.0, 1.0))],
    'nav-home-to-settings':   [('M1-002', [66], (0.0, 1.0))],
    'nav-home-to-search':     [('M1-003', [66, 330, 396, 462], (0.15, 0.75))],
    'nav-settings-to-login':  [('M1-004', [66, 132, 198, 264, 330], (0.0, 1.0))],
    'sheet-login-close':      [('M1-005', [33, 66, 99], (0.0, 1.0))],
    'toast-show':             [('M1-006', [132, 198, 264], (0.78, 0.92)), ('M1-008', [132], (0.35, 1.0))],
    'toast-show@mobile-min':  [('M1-006', [198, 264, 330], (0.78, 0.92))],
    'nav-receipt-to-visit':   [('M1-002', [66, 132, 198], (0.0, 0.75)), ('M1-006', [132, 198, 264], (0.8, 0.95)), ('M1-007', [66, 132], (0.8, 0.95))],
    'nav-register-to-visit':  [('M1-002', [132, 198, 264], (0.0, 0.75)), ('M1-007', [132, 198, 264], (0.8, 0.95))],
    'toast-show@reduced':     [('M1-008', [66], (0.0, 1.0))],
    'toast-undo':             [('M1-009', [0, 66, 132], (0.78, 1.0))],
    'dialog-delete-open':     [('M1-010', [99, 132, 165, 198], (0.3, 1.0))],
    'sheet-pin-open':         [('M1-011', [99, 198, 363], (0.0, 0.8))],
    'dialog-replace-open':    [('M1-012', [99, 132], (0.0, 1.0))],
    'sheet-upload-open@reduced': [('M1-013', [132, 165], (0.0, 1.0))],
    'sheet-upload-open':      [('M1-014', [0, 33, 66, 99], (0.85, 1.0))],
}

def font(size):
    for f in ['C:/Windows/Fonts/malgunbd.ttf', 'C:/Windows/Fonts/arialbd.ttf']:
        if os.path.exists(f):
            return ImageFont.truetype(f, size)
    return ImageFont.load_default()

def frame_x(meta, W, ms):
    n = meta['stripFrames']; step = meta['gridStepMs'] * meta['stripEveryNth']
    idx = round((ms + 66) / step)
    if idx < 0 or idx >= n:
        return None
    fw = W / n
    return int(idx * fw), int((idx + 1) * fw) - 2

def main():
    f = font(13)
    for inter, marks in MARKS.items():
        src = os.path.join(SRC, inter)
        out = os.path.join(DST, 'motion--' + inter)
        os.makedirs(out, exist_ok=True)
        for name in ('frames-strip.png', 'clip.webm'):
            p = os.path.join(src, name)
            if os.path.exists(p):
                shutil.copyfile(p, os.path.join(out, name))
        meta = json.load(open(os.path.join(src, 'index.json'), encoding='utf-8'))
        im = Image.open(os.path.join(src, 'frames-strip.png')).convert('RGB')
        W, H = im.size
        d = ImageDraw.Draw(im)
        for k, (iid, mss, (y0, y1)) in enumerate(marks):
            inset = 2 + 3 * k
            for ms in mss:
                xs = frame_x(meta, W, ms)
                if not xs:
                    print('skip', inter, iid, ms); continue
                x0, x1 = xs
                top = HEADER + int((H - HEADER) * y0) + inset
                bot = HEADER + int((H - HEADER) * y1) - 1 - inset
                d.rectangle([x0 + inset, top, x1 - inset, bot], outline=(230, 0, 0), width=3)
                tw = d.textlength(iid, font=f)
                ly = max(HEADER, top) + 1
                d.rectangle([x0 + inset + 1, ly, x0 + inset + 5 + tw, ly + 16], fill=(230, 0, 0))
                d.text((x0 + inset + 3, ly), iid, fill=(255, 255, 255), font=f)
        im.save(os.path.join(out, 'frames-strip--marked.png'))
        print('ok', inter)

if __name__ == '__main__':
    main()
