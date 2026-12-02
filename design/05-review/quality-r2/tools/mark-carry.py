# -*- coding: utf-8 -*-
"""quality-r2 묶음 carry — r1 에서 넘어온 Minor 25 · Polish 14 를 이슈 폴더로 정리 (새 검수 아님).

실행 (프로젝트 루트에서):  python -I design/05-review/quality-r2/tools/mark-carry.py
- 입력: design/05-review/review.json (지적 글 · 심각도 · 태그 · 담당 · 설계 파일 — 그대로 옮김)
        design/04-build/captures/ (현재 캡처, 2배 · 코드 해시 d0f4cb81…)
        design/04-build/flow-strips-r2/{시나리오}/ (현재 코드로 찍은 흐름 단계, 1배)
        design/05-review/quality-r1/verify-r4/evidence/V4T-scroll--*--end@*.png (스크롤 끝 화면, 2배 · 같은 해시)
- 아래 SPEC: 새 id · 폴더 · 크기 · area · 박스(CSS px) · 현재 캡처 확인 결과(ux-auditor 가 캡처를 열어 본 것)
- 출력: design/05-review/quality-r2/issues/{폴더}/ 원본 복사 · --marked.png · notes.md
        design/05-review/quality-r2/parts/carry.json · carry.md
- 같은 issues/ 를 다른 검수(모션 축)가 함께 쓴다: 이미 있는 파일은 덮어쓰지 않는다.
  원본은 있으면 건너뛰고, 표시본이 이미 있으면 --marked-carry.png 로 따로 쓰고, notes.md 는 끝에 덧붙인다
  (<!-- carry:start/end --> 칸). 이 스크립트가 쓴 파일은 tools/carry-manifest.json 에 적고, 다시 돌릴 때는 그 파일만 고쳐 쓴다.
"""
import json
import shutil
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path.cwd()
REV = ROOT / "design" / "05-review"
CAP = ROOT / "design" / "04-build" / "captures"
FS = ROOT / "design" / "04-build" / "flow-strips-r2"
V4 = REV / "quality-r1" / "verify-r4" / "evidence"
OUT = REV / "quality-r2"
ISS = OUT / "issues"
RED = (230, 0, 0)
SIZES = {"390": "mobile", "360": "mobile-min"}
CODE_HASH = "sha256:d0f4cb81cacaf90b320eb40219e3f6bf1fc8c24983431479124fc93709c76ea2"

# 새 id 순서 = rv-q 번호 순서
# boxes: {"390": [[x,y,w,h]...], "360": [...]}  (CSS px)
# also: 같은 이슈를 함께 표시할 다른 폴더 (본 행은 folder 에)
# extra: 상태 캡처로 안 보이는 스크롤 끝 화면 표시 [(원본 경로, 크기 키, 박스)]
# flow: {"scenario", "steps": [단계 번호...], "boxes": {단계: [[x,y,w,h]...]}}
SPEC = [
    ("rv-q12", dict(target="visit-detail.unmatched", size="360", area="responsive",
        boxes={"360": [[17, 357, 326, 40]]},
        also=[("visit-detail.auto-decided", {"360": [[184, 495.8, 145, 48]]})],
        check="360 「사진에 찍은 시각이 없어 올린 / 시각으로 적었어요」 구 가운데 꺾임 그대로(박스: V3B-rvq12 측정 자리). auto-decided 360 「다른 식당으로 바꾸기」 라벨이 폭 145 버튼을 거의 꽉 채움 그대로(박스: V4C-rvq13 측정 change-button). 390 은 두 자리 모두 한 줄")),
    ("rv-q14", dict(target="search.loading", size="both", area="ux",
        boxes={"390": [[17, 128, 356, 322]], "360": [[17, 120, 326, 320]]},
        check="search.loading 뼈대가 사진 + 두 줄 5행뿐 — 필터 탭 · 월 머리 · 날짜 열 자리 없음 그대로 (두 크기)")),
    ("rv-q47", dict(target="home.empty", size="both", area="writing",
        boxes={"390": [[100, 522, 190, 40], [17, 776, 356, 52]], "360": [[90, 497, 180, 38], [17, 732, 326, 52]]},
        check="본문 「사진을 올리면…」 ↔ 주 행동 「사진 고르기」 그대로 (두 크기)")),
    ("rv-q48", dict(target="visit-detail.default.place-changed-toast", size="both", area="ux",
        boxes={"390": [[17, 340, 100, 30], [17, 632, 356, 28]], "360": [[17, 272, 100, 28], [17, 565, 326, 28]]},
        check="바꾼 식당이 「삼청동 카페 온」(카페) → 「하동관」(목 데이터 갈래 한식 · 곰탕)으로 바뀌었다. 사진 · 메뉴는 여전히 평양냉면 · 편육이라 갈래가 다른 조합은 남음 (덜 어색해짐 — 일부 남음)")),
    ("rv-q49", dict(target="visit-detail.unmatched-kept", size="both", area="ux",
        boxes={"390": [[0, 0, 390, 292]], "360": [[0, 0, 360, 224]]},
        check="식당 없이 둔 방문 사진이 unmatched 와 같은 수제비 사진 그대로 (두 크기)")),
    ("rv-q50", dict(target="search.results", size="both", area="visual",
        boxes={"390": [[0, 320, 390, 14]], "360": [[0, 312, 360, 14]]},
        check="식당 결과(을지면옥) 줄 아래 구분선이 화면 왼쪽 끝부터 닿고, 월 머리 선은 본문 여백 안 — 그대로 (두 크기)")),
    ("rv-q51", dict(target="place-detail.default", size="both", area="visual",
        boxes={"390": [[17, 388, 356, 88]], "360": [[17, 320, 326, 88]]},
        check="「지도에서 보기」 아래 ~ 「이 식당에서 먹은 메뉴」 사이가 다른 구역 사이보다 넓게 비어 보임 그대로 (눈대중 · 수치는 r1 측정 VC-pd 그대로 — 이번에 다시 재지 않음)")),
    ("rv-q52", dict(target="policy-document.default", size="both", area="ux",
        boxes={"390": [[0, 40, 390, 72]], "360": [[0, 36, 360, 72]]},
        check="조항 12개가 이어진 한 문서 · 문서 머리에 목차 · 조항 번호 · 맨 위로 가기 없음 그대로")),
    ("rv-q53", dict(target="map.error", size="both", area="graphic",
        boxes={"390": [[248, 300, 52, 52]], "360": [[238, 280, 48, 50]]},
        check="찢긴 지도 옆 온전한 와이파이 물결 그대로 (두 크기)")),
    ("rv-q54", dict(target="map.empty", size="both", area="graphic",
        boxes={"390": [[185, 340, 42, 45]], "360": [[170, 318, 40, 45]]},
        check="「아직 지도에 올릴 식당이 없어요」 그림에 핀이 꽂혀 있음 그대로 (두 크기)")),
    ("rv-q55", dict(target="nearby.empty", size="both", area="ux",
        boxes={"390": [[0, 362, 390, 98], [17, 776, 356, 52]], "360": [[0, 355, 360, 98], [17, 732, 326, 52]]},
        check="주 행동 「가장 가까운 곳 보기」가 바로 위 을지면옥 1.1km 행을 누르는 것과 같은 일 그대로 (두 크기)")),
    ("rv-q56", dict(target="visit-detail.editing-invalid", size="both", area="ux",
        boxes={"390": [[17, 608, 356, 88]], "360": [[17, 600, 326, 84]]},
        check="정지 캡처로는 고친 뒤 모습이 안 보인다 — 코드로 확인: src/screens/visit-detail/Editor.tsx 의 행 onChange 는 setRows 만 하고 오류(errs)는 저장 때만 다시 계산 → 고쳐도 빨간 테두리 · 문구가 남는 동작 그대로. 박스는 오류가 걸린 메뉴 이름 칸")),
    ("rv-q57", dict(target="receipt.result-for-visit.receipt-attached-toast", size="both", area="ux",
        boxes={"390": [[17, 683, 356, 66]], "360": [[17, 638, 326, 68]]},
        check="「영수증을 붙였어요」 토스트가 방금 바뀐 메뉴 표를 덮음 그대로 — 360 은 둘째 줄(편육)부터 합계까지 가림 (첫 줄 물냉면은 보임)")),
    ("rv-q58", dict(target="receipt.result-row-edit", size="both", area="writing",
        boxes={"390": [[120, 145, 215, 50], [17, 335, 356, 62]], "360": [[120, 138, 215, 46], [17, 325, 326, 60]]},
        check="고치는 중 안내 「흐린 줄은 고치거나 지울 수 있어요」가 결과 화면 안내와 거의 같고, 고치는 줄에 끝내기(완료) 단추 없음 그대로")),
    ("rv-q59", dict(target="register-confirm.empty", size="both", area="graphic",
        boxes={"390": [[110, 480, 165, 140]], "360": [[110, 440, 165, 140]]},
        check="위치 정보 없는 사진에도 수첩 + 돋보기 그림 그대로 (두 크기)")),
    ("rv-q60", dict(target="receipt.error", size="both", area="graphic",
        boxes={"390": [[220, 315, 55, 52]], "360": [[205, 290, 55, 52]]},
        check="오류 그림 물음표 원이 검은 선 그대로 — 인주 빨강 한 점 없음 (읽는 중 그림 바닥선은 이번 폴더 캡처 밖)")),
    ("rv-q73", dict(target="search.default", size="both", area="visual",
        boxes={"390": [[17, 186, 356, 40]], "360": [[17, 178, 326, 84]]},
        check="최근 검색어 칩 글자 ↔ × 사이 빈 곳 그대로, 360 에서 셋째 칩 「수제비」가 둘째 줄로 넘어감 그대로 (박스: V3C-topbar 측정 칩 자리 y180 · 224)")),
    ("rv-q77", dict(target="flow.F5-e", size="both", area="flow",
        flow={"scenario": "F5-e", "steps": [2, 3, 4], "boxes": {3: [[0, 588, 390, 92], [17, 486, 200, 22]]}},
        check="F5-e #3 「식당 바꾸기」 화면: 읽기 줄 「을지면옥 · 지금 식당」 바로 아래 후보 맨 위가 「가장 가까워요 · 43m · 을지면옥 · 3번 방문 ›」 고르기 줄로 또 나옴(지금 식당 표시 없음) · 안내 「한 곳을 누르면 바로 정해져요」 그대로")),
    ("rv-q82", dict(target="receipt.result", size="both", area="visual",
        boxes={"390": [[0, 0, 390, 56], [0, 707, 390, 137]], "360": [[0, 0, 360, 48], [0, 664, 360, 136]]},
        check="상단 바 + 두 줄 하단 바(불일 방문 고르기 · 다른 사진 고르기) 고정 구성 그대로 — 규칙 문장(13-14 ⑤ⓖ 17%)은 바뀌지 않음. 박스 높이는 눈대중이고 비율 수치는 r1 측정값을 옮김")),
    ("rv-q83", dict(target="flow.F8-blocked", size="both", area="writing",
        flow={"scenario": "F8-blocked", "steps": [1, 2, 3, 4], "boxes": {2: [[8, 700, 374, 50]], 4: [[8, 700, 374, 50]]}},
        check="F8-blocked #2 · #4 「지금 내보내기」 뒤 토스트가 「기록을 내보냈어요」 그대로. content.json 929줄 평평한 \"toast.exported\" 와 948줄 중첩 exported 가 둘 다 남아 있음(ux-auditor 확인)")),
    ("rv-q84", dict(target="login.migrate", size="360", area="responsive",
        boxes={"360": [[16, 616, 328, 44]]},
        check="360 「옮기지 않아도 이 / 브라우저 기록은 그대로예요」 관형사 홀로 줄 끝 그대로 (박스: V3A-002 측정 자리). 390 은 한 줄")),
    ("rv-q85", dict(target="home.needs-check", size="both", area="visual",
        boxes={"390": [[0, 0, 60, 52]], "360": [[0, 0, 60, 48]]},
        also=[("home.empty", {"390": [[0, 0, 390, 52]], "360": [[0, 0, 360, 48]]})],
        check="needs-check 왼쪽이 로고 대신 뒤로 · empty 는 로고 + 설정 하나뿐 그대로 (계약은 로고 + 미식 지도 · 검색 · 설정)")),
    ("rv-q86", dict(target="home.loading", size="both", area="ux",
        boxes={"390": [[17, 112, 356, 36]], "360": [[17, 105, 326, 36]]},
        check="뼈대가 제목 바로 아래 월 머리부터 시작 — home.default 에 있는 「근처에서 가본 곳」 줄 자리 없음 그대로 (흐름 F8-blocked #3 의 기록함과 대조)")),
    ("rv-q87", dict(target="policy-document.default", size="both", area="visual",
        boxes={"390": [[50, 5, 140, 32], [12, 50, 175, 32]], "360": [[50, 3, 140, 30], [12, 45, 175, 32]]},
        check="바 제목 「개인정보 처리방침」 바로 아래 같은 글자의 문서 제목 그대로 (두 크기)")),
    ("rv-q88", dict(target="place-detail.default", size="360", area="visual",
        boxes={},
        extra=[(V4 / "V4T-scroll--place-detail-default--end@mobile-min.png", "place-detail--default@mobile-min--scroll-end", [[17, 0, 326, 86]])],
        check="상태 캡처(맨 위)로는 안 보임 — 같은 해시의 스크롤 끝 화면(verify-r4 V4T-scroll--place-detail-default--end@mobile-min, scrollTop 189 = 최대)에서 바 제목 「을지면옥」(x65 y13, 측정 V4T-scroll.json) 바로 아래 본문 이름이 붙은 채 멈춤 그대로")),
    ("rv-q89", dict(target="settings.default", size="both", area="ux",
        boxes={"390": [[12, 52, 90, 40]], "360": [[12, 50, 90, 40]]},
        check="정지 캡처로는 스크롤 20~59 구간이 안 보임 — 코드로 확인: src/screens/settings/index.tsx:108 감시 대상(titleEl)이 여전히 큰 제목을 감싼 div → 동작 그대로. 박스는 큰 제목 자리")),
    ("rv-q90", dict(target="login.default", size="both", area="visual",
        boxes={"390": [[0, 0, 390, 56]], "360": [[0, 0, 360, 56]]},
        check="시트 뒤 설정 화면 상단이 뒤로 없는 빈 자리 그대로 (코드 src/screens/settings/index.tsx:106 behindSheet → 높이 x14 빈 div)")),
    ("rv-q91", dict(target="policy-document.default", size="390", area="responsive",
        boxes={"390": [[17, 462, 356, 42]]},
        check="390 「(카카오 / ·Apple·Google)」 둘째 줄 가운뎃점 시작 그대로. 360 은 「(카카오·Apple·Google)」 한 줄")),
    ("rv-q92", dict(target="nearby.loading", size="both", area="ux",
        boxes={"390": [[17, 62, 356, 310]], "360": [[17, 55, 326, 306]]},
        check="뼈대 5행이 썸네일 작고 행 간격 좁음 · 거리 칸 · 정렬 줄 없음 그대로 (nearby.default 행 구조와 대조)")),
    ("rv-q93", dict(target="map.default.location-denied", size="both", area="writing",
        boxes={"390": [[38, 380, 270, 44], [198, 437, 152, 52]], "360": [[38, 360, 262, 40], [184, 416, 138, 52]]},
        check="본문 「브라우저 설정에서 위치를 허용으로 / 바꾸면…」(두 크기 꺾임) ↔ 버튼 「위치 허용하기」 그대로. content.json 687줄 문구 그대로")),
    ("rv-q94", dict(target="map.default.location-unsupported-toast", size="both", area="ux",
        boxes={"390": [[16, 728, 358, 44], [326, 786, 46, 46]], "360": [[17, 684, 326, 44], [302, 742, 46, 46]]},
        check="routes.json 의 location-unsupported-toast · location-out-of-range-toast 여는 방법이 여전히 「current-location-button 누르기」 하나 — 거부 창과 같은 조작이라 따로 열 수 없음 그대로. 박스: 토스트 · 현재 위치 버튼")),
    ("rv-q95", dict(target="register-confirm.find-place", size="both", area="responsive",
        boxes={"390": [[17, 116, 356, 36]], "360": [[17, 108, 326, 36]]},
        check="「정하지 않고 등록을 나가면 식당을 / 정하지 못한 방문으로 남아요」 명사구 갈림 그대로 (두 크기 · find-place-empty 도 같은 문장, rv-q62 측정 자리)")),
    ("rv-q96", dict(target="receipt.result.replace-confirm", size="360", area="responsive",
        boxes={"360": [[38, 302, 284, 38]]},
        check="360 「을지면옥 · 8월 19일 / 방문에 이미 메뉴가 있어요」 대상 이름 갈림 그대로 (박스: V3R-replace 측정 자리). 390 은 한 줄")),
    ("rv-q97", dict(target="flow.F12-a", size="both", area="flow",
        flow={"scenario": "F12-a", "steps": [1, 2], "boxes": {1: [[86, 550, 104, 26]], 2: [[17, 238, 356, 56]]}},
        check="F12-a #1 첫 기록 안내의 「기록 내보내기」 밑줄 링크가 #2 설정 화면으로 이동 그대로 — 저장 불가의 「지금 내보내기」(F8-blocked #2)는 바로 내려받음. 두 링크 모양 같음")),
    ("rv-q98", dict(target="flow.F2-a2", size="both", area="flow",
        flow={"scenario": "F2-a2", "steps": [1, 2], "boxes": {1: [[70, 668, 250, 50]], 2: [[0, 172, 390, 64]]}},
        check="F2-a2 #1 「근처에서 식당을 찾지 못했어요」 → #2 식당 찾기 첫 줄 「가장 가까워요 · 48m · 삼청수제비」 그대로")),
    ("rv-q99", dict(target="flow.demo", size="both", area="visual",
        flow={"scenario": "demo", "steps": [1, 2], "boxes": {2: [[0, 0, 390, 44]]}},
        check="흐름 demo #2 예시 끝내기 확인 창이 떴는데 맨 위 예시 띠만 딤 밖에 밝게 남음 그대로")),
    ("rv-q100", dict(target="visit-detail.default", size="both", area="visual",
        boxes={},
        extra=[(V4 / "V4T-scroll--visit-detail-default--end@mobile.png", "visit-detail--default@mobile--scroll-end", [[25, 16, 24, 24], [65, 17, 64, 22]]),
               (V4 / "V4T-scroll--visit-detail-default--end@mobile-min.png", "visit-detail--default@mobile-min--scroll-end", [[25, 12, 24, 24], [65, 13, 64, 22]])],
        check="상태 캡처(맨 위, 사진 위 원 버튼)로는 안 보임 — 같은 해시의 스크롤 끝 화면에서 뒤로 아이콘 x25 · 바 제목 x65 그대로 (박스: V4T-scroll.json end 측정 자리)")),
    ("rv-q101", dict(target="visit-detail.auto-decided", size="360", area="responsive",
        boxes={"360": [[31, 445.8, 298, 38]]},
        check="360 「사진 찍은 곳에서 가장 / 가까운 식당으로 정했어요」 구 가운데 꺾임 그대로 (박스: V4C-rvq13 측정 설명 자리). 390 은 한 줄")),
    ("rv-q102", dict(target="scan.default", size="both", area="visual",
        boxes={"390": [[9, 12, 170, 48]], "360": [[9, 12, 170, 48]]},
        also=[("map.empty", {"390": [[9, 12, 130, 48]], "360": [[9, 12, 130, 48]]}),
              ("map.error", {"390": [[9, 12, 130, 48]], "360": [[9, 12, 130, 48]]})],
        check="scan 상단 옛 TopBar(뒤로 + 「고른 사진 정리」) 그대로 · map.empty · map.error 도 같은 TopBar (박스: V4C-scan-top · V4C-002 측정 뒤로 버튼 (9,12) 48×48 자리)")),
]


def font(size, bold=True):
    for f in (["C:/Windows/Fonts/malgunbd.ttf"] if bold else []) + ["C:/Windows/Fonts/malgun.ttf", "arial.ttf"]:
        try:
            return ImageFont.truetype(f, size)
        except OSError:
            continue
    return ImageFont.load_default()


def overlaps(a, b):
    return not (a[2] <= b[0] or b[2] <= a[0] or a[3] <= b[1] or b[3] <= a[1])


def draw_boxes(im, boxes, scale):
    d = ImageDraw.Draw(im)
    f = font(11 * scale)
    W, H = im.size
    used = []
    for bid, (x, y, w, h) in boxes:
        x1, y1 = max(0, int(x * scale)), max(0, int(y * scale))
        x2, y2 = min(W - 1, int((x + w) * scale)), min(H - 1, int((y + h) * scale))
        d.rectangle([x1, y1, x2, y2], outline=RED, width=2 * scale)
        tw, th = int(d.textlength(bid, font=f)) + 6 * scale, 15 * scale
        lx, ly = x1, y1 - th - 1
        if ly < 0:
            ly = y2 + 2 * scale
        if lx + tw > W:
            lx = W - tw - 1
        rect = [lx, ly, lx + tw, ly + th]
        tries = 0
        while any(overlaps(rect, u) for u in used) and tries < 12:
            ly += th + 2
            rect = [lx, ly, lx + tw, ly + th]
            tries += 1
        used.append(rect)
        d.rectangle(rect, fill=RED)
        d.text((lx + 3 * scale, ly), bid, fill=(255, 255, 255), font=f)
    return im


MANIFEST = OUT / "tools" / "carry-manifest.json"
OWN = set(json.loads(MANIFEST.read_text(encoding="utf-8"))) if MANIFEST.exists() else set()
WROTE = set()


def mine(dst):
    """이 스크립트가 앞 실행에서 만든 파일이면 True (다시 써도 됨)."""
    return dst.relative_to(ISS).as_posix() in OWN


def safe_copy(src, dst):
    if not dst.exists() or mine(dst):
        shutil.copy2(src, dst)
        WROTE.add(dst)


def marked_path(folder, base):
    p = folder / f"{base}--marked.png"
    if p.exists() and not mine(p) and p not in WROTE:
        p = folder / f"{base}--marked-carry.png"
    WROTE.add(p)
    return p


def folder_of(target):
    if target.startswith("flow."):
        return "flow--" + target[5:]
    return target.replace(".", "--")


def main():
    rev = json.loads((REV / "review.json").read_text(encoding="utf-8"))
    F = {f["id"]: f for f in rev["findings"]}
    issues = []
    per_folder = {}  # folder -> {"390": [(id, box)], "360": [...], "rows": [issue], "also": [issue], "extra": [], "flow": None}

    for n, (rid, sp) in enumerate(SPEC, 1):
        f = F[rid]
        nid = f"R2C-{n:03d}"
        last = ""
        for k in ("round4", "round3"):
            v = f.get(k)
            if isinstance(v, dict) and v.get("verdict") in ("partial",) and v.get("note"):
                last = v["note"]
                break
        finding = f["observation"] + (f" ‖ r1 마지막 판정(partial): {last}" if last else "")
        folder = folder_of(sp["target"])
        it = {
            "id": nid, "from": rid, "target": sp["target"], "size": sp["size"], "area": sp["area"],
            "dimension": f.get("dimension"), "severity": f["severity"], "polish": bool(f.get("polish")),
            "tags": f["tags"], "finding": finding, "suggestion": f["suggestion"], "owner": f["owner"],
            "designFiles": f.get("designFiles") or [], "folder": f"design/05-review/quality-r2/issues/{folder}/",
            "alsoIn": [f"design/05-review/quality-r2/issues/{folder_of(t)}/" for t, _ in sp.get("also", [])],
            "stillVisible": True, "check": sp["check"], "where": f.get("where"),
        }
        issues.append(it)
        slot = per_folder.setdefault(folder, {"390": [], "360": [], "rows": [], "also": [], "extra": [], "flow": None})
        slot["rows"].append(it)
        for size, bl in sp.get("boxes", {}).items():
            slot[size] += [(nid, b) for b in bl]
        for t, bx in sp.get("also", []):
            s2 = per_folder.setdefault(folder_of(t), {"390": [], "360": [], "rows": [], "also": [], "extra": [], "flow": None})
            s2["also"].append(it)
            for size, bl in bx.items():
                s2[size] += [(nid, b) for b in bl]
        for src, name, bl in sp.get("extra", []):
            slot["extra"].append((src, name, [(nid, b) for b in bl]))
        if "flow" in sp:
            fl = sp["flow"]
            if slot["flow"] is None:
                slot["flow"] = {"scenario": fl["scenario"], "steps": set(), "boxes": {}}
            slot["flow"]["steps"] |= set(fl["steps"])
            for st, bl in fl["boxes"].items():
                slot["flow"]["boxes"].setdefault(st, []).extend((nid, b) for b in bl)

    for folder, slot in per_folder.items():
        dst = ISS / folder
        dst.mkdir(parents=True, exist_ok=True)
        files_line = []
        if slot["flow"]:
            fl = slot["flow"]
            sdir = FS / fl["scenario"]
            steps = sorted(fl["steps"])
            frames = []
            for st in steps:
                p390 = sorted(sdir.glob(f"{st:02d}-*.png"))
                p390 = [p for p in p390 if "@mobile-min" not in p.name][0]
                p360 = p390.with_name(p390.stem + "@mobile-min.png")
                safe_copy(p390, dst / p390.name)
                if p360.exists():
                    safe_copy(p360, dst / p360.name)
                im = Image.open(p390).convert("RGB")
                draw_boxes(im, fl["boxes"].get(st, []), 1)
                d = ImageDraw.Draw(im)
                d.rectangle([0, 0, 40, 18], fill=(30, 30, 30))
                d.text((4, 0), f"#{st}", fill=(255, 255, 255), font=font(13))
                frames.append(im)
            gap = 12
            W = sum(i.width for i in frames) + gap * (len(frames) - 1)
            H = max(i.height for i in frames)
            strip = Image.new("RGB", (W, H), (255, 255, 255))
            x = 0
            for i in frames:
                strip.paste(i, (x, 0))
                x += i.width + gap
            sp = marked_path(dst, "strip")
            strip.save(sp)
            files_line.append(f"- 캡처: design/04-build/flow-strips-r2/{fl['scenario']}/ (현재 코드로 찍은 흐름 · 1배) · 복사한 단계: " + ", ".join(f"#{s}" for s in steps) + " (390 · 360)")
            files_line.append(f"- 표시본: `{sp.name}` (390 단계를 이어 붙임 · 빨간 박스 = 이슈 위치)")
        else:
            target = folder
            names = []
            for size, vp in SIZES.items():
                src = CAP / f"{target}@{vp}.png"
                if not src.exists():
                    continue
                safe_copy(src, dst / src.name)
                im = Image.open(src).convert("RGB")
                draw_boxes(im, slot[size], 2)
                mp = marked_path(dst, f"{target}@{vp}")
                im.save(mp)
                names.append((src.name, mp.name))
            files_line.append("- 원본: " + " · ".join(f"`{a}`" for a, _ in names) + " (design/04-build/captures, 390×844 · 360×800)")
            files_line.append("- 표시본: " + " · ".join(f"`{b}`" for _, b in names) + " (빨간 박스 = 이슈 위치)")
        for src, name, bl in slot["extra"]:
            safe_copy(src, dst / f"{name}.png")
            im = Image.open(src).convert("RGB")
            draw_boxes(im, bl, 2)
            mp = marked_path(dst, name)
            im.save(mp)
            files_line.append(f"- 스크롤 끝 화면: `{name}.png` · `{mp.name}` (출처 {src.relative_to(ROOT).as_posix()} — 같은 코드 해시)")

        lines = [
            "",
            f"## carry — r1 에서 넘어온 지적 ({folder})",
            "",
            "- quality-r2 묶음 carry (새 검수 아님 — r1 판정 · 측정을 옮기고, 현재 캡처에서 아직 보이는지만 확인)",
            f"- 코드 해시 {CODE_HASH[:19]}… (design/04-build/captures/index.json) · 정리일 2026-11-08",
            *files_line,
            "",
            "| id | r1 id | 대상 | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 | 현재 캡처 |",
            "|---|---|---|---|---|---|---|---|---|---|---|---|",
        ]

        def row(i, note=""):
            sev = i["severity"] + (" (Polish)" if i["polish"] else "")
            df = ", ".join(i["designFiles"]) or "없음"
            cell = lambda s: s.replace("|", "/").replace("\n", " ")
            return f"| {i['id']} | {i['from']} | {i['target']}{note} | {i['size']} | {i['area']} | {sev} | {' · '.join(i['tags'])} | {cell(i['finding'])} | {cell(i['suggestion'])} | {i['owner']} | {df} | 보임 — {cell(i['check'])} |"

        for i in slot["rows"]:
            lines.append(row(i))
        for i in slot["also"]:
            lines.append(row(i, f" (본 행: {i['folder'].split('issues/')[1].rstrip('/')} — 이 화면도 같은 이슈)"))
        notes = dst / "notes.md"
        NL = "\n"
        start, end = "<!-- carry:start -->", "<!-- carry:end -->"
        sec = start + NL + NL.join(lines).lstrip(NL) + NL + end + NL
        head = f"# {folder} — quality-r2 이슈 폴더" + NL + NL
        if notes.exists():
            old = notes.read_text(encoding="utf-8")
            if start in old:  # 앞 실행에서 쓴 carry 칸만 바꾼다 (다른 검수 칸은 그대로)
                a = old.index(start)
                b = old.index(end) + len(end + NL)
                body = old[:a] + sec + old[b:]
            elif mine(notes) and old.count("## carry") == old.count("## "):
                body = head + sec  # 표지 없이 이 스크립트만 쓴 첫 실행 파일 — 다른 검수 칸이 없을 때만 통째로
            else:
                body = old.rstrip(NL) + NL + NL + sec
        else:
            body = head + sec
        notes.write_text(body, encoding="utf-8")
        WROTE.add(notes)

    # parts
    parts = OUT / "parts"
    parts.mkdir(parents=True, exist_ok=True)
    out_issues = [{k: i[k] for k in ("id", "from", "target", "size", "area", "severity", "polish", "tags", "finding", "suggestion", "owner", "designFiles", "folder", "stillVisible")} | {"alsoIn": i["alsoIn"], "dimension": i["dimension"], "check": i["check"]} for i in issues]
    design_n = sum(1 for i in issues if i["designFiles"])
    data = {
        "group": "carry",
        "source": "design/05-review/review.json (quality-r1 4라운드) · design/05-review/quality-r1/verify-r4.md §5",
        "codeHash": CODE_HASH,
        "reviewedAt": "2026-11-08",
        "counts": {"carried": len(issues), "resolved": 0, "minor": sum(1 for i in issues if not i["polish"]),
                   "polish": sum(1 for i in issues if i["polish"]), "designFileChange": design_n, "codeOnly": len(issues) - design_n,
                   "folders": len(per_folder)},
        "resolved": [],
        "issues": out_issues,
    }
    (parts / "carry.json").write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")

    md = [
        "# quality-r2 · 묶음 carry — r1 에서 넘어온 지적 39건",
        "",
        "- 새 검수가 아니다. 판정 · 측정은 r1(review.json 4라운드 · verify-r4.md §5) 그대로 옮겼고, 현재 캡처(코드 해시 " + CODE_HASH[:19] + "…)에서 아직 보이는지만 열어 확인했다.",
        f"- 옮긴 수 {len(issues)} (Minor {data['counts']['minor']} · Polish {data['counts']['polish']}) · 해소됨으로 뺀 수 0 · 폴더 {len(per_folder)}개",
        f"- 설계 파일 변경 필요 {design_n} · 코드만 {len(issues) - design_n}",
        "- area 는 review.json 에 칸이 없어 r1 묶음 분류(ux · writing · visual · flow · graphic · responsive)로 다시 붙였다 — carry.json 에 원래 dimension 도 함께 적음",
        "- 정적 캡처로 안 보이는 동작 이슈(R2C-012 rv-q56 · R2C-026 rv-q89 · R2C-027 rv-q90 · R2C-031 rv-q94)는 코드 · routes.json 으로, 스크롤 이슈(R2C-025 rv-q88 · R2C-037 rv-q100)는 같은 해시의 verify-r4 스크롤 끝 화면으로 확인했다",
        "- rv-q32(처리방침 자리 표시)는 다음 묶음(출시 체크리스트) 몫이라 넣지 않음",
        "",
        "| id | r1 id | 대상 | 크기 | area | severity | 담당 | 설계 파일 | 폴더 | 현재 캡처 |",
        "|---|---|---|---|---|---|---|---|---|---|",
    ]
    for i in issues:
        sev = i["severity"] + (" (Polish)" if i["polish"] else "")
        md.append(f"| {i['id']} | {i['from']} | {i['target']} | {i['size']} | {i['area']} | {sev} | {i['owner']} | {', '.join(i['designFiles']) or '없음'} | {i['folder'].split('issues/')[1]} | 보임 |")
    md += ["", "## 폴더별", ""]
    for folder, slot in per_folder.items():
        ids = [i["id"] for i in slot["rows"]] + [i["id"] + "(함께)" for i in slot["also"]]
        md.append(f"- `issues/{folder}/` — " + " · ".join(ids))
    (parts / "carry.md").write_text("\n".join(md) + "\n", encoding="utf-8")
    MANIFEST.write_text(json.dumps(sorted(OWN | {w.relative_to(ISS).as_posix() for w in WROTE}), ensure_ascii=False, indent=0), encoding="utf-8")
    print(f"issues {len(issues)} · folders {len(per_folder)} · design {design_n} · code {len(issues) - design_n}")


if __name__ == "__main__":
    main()
