# -*- coding: utf-8 -*-
"""quality-r2 묶음 M2 (모션) — 눌림 · 목록 등장 · 로딩→결과 · 상단 바 · 그림 모션 · 입력 조작

실행 (프로젝트 루트에서):  python -I design/05-review/quality-r2/tools/mark-M2.py
- 입력: design/04-build/motion-r2/{인터랙션}/frames-strip.png · clip.webm · index.json (analyze.py 산출물, 고치지 않음)
        design/04-build/motion-r2/reduced-compare/*.png
- 아래 ISSUES: ux-auditor 가 띠를 한 장씩 열어 보고 코드(src)를 읽어 판정한 결과
- 출력: design/05-review/quality-r2/issues/motion--{인터랙션}/ (원본 복사 · frames-strip--marked.png · notes.md)
        design/05-review/quality-r2/parts/M2.json · M2.md
- 다른 검수자 파일은 덮어쓰지 않는다: 이 스크립트가 쓴 파일은 tools/M2-manifest.json 에 적고,
  manifest 에 없는 파일이 이미 있으면 건너뛴다 (notes.md 는 <!-- M2:start/end --> 칸만 고쳐 쓴다).
"""
import json
import shutil
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path.cwd()
MR = ROOT / "design" / "04-build" / "motion-r2"
OUT = ROOT / "design" / "05-review" / "quality-r2"
ISS = OUT / "issues"
MAN = OUT / "tools" / "M2-manifest.json"
RED = (230, 0, 0)
FW, LAB = 104, 30
FONT = ImageFont.truetype("C:/Windows/Fonts/malgunbd.ttf", 12)

manifest = set(json.load(open(MAN, encoding="utf-8"))) if MAN.exists() else set()
written = set()


def rel(p: Path) -> str:
    return p.relative_to(ROOT).as_posix()


def may_write(p: Path) -> bool:
    return (not p.exists()) or rel(p) in manifest


def put_copy(src: Path, dst: Path):
    if not src.exists():
        return
    if dst.exists() and rel(dst) not in manifest:
        return
    shutil.copyfile(src, dst)
    written.add(rel(dst))


def mark(src: Path, dst: Path, boxes):
    """boxes: [(issue id, 띠 안 프레임 번호, x0, y0, x1, y1)] — x/y 는 프레임 안 비율(0~1)"""
    if not may_write(dst):
        return
    im = Image.open(src).convert("RGB")
    fh = im.height - LAB
    d = ImageDraw.Draw(im)
    for iid, n, x0, y0, x1, y1 in boxes:
        bx = n * (FW + 2)
        a = (bx + int(FW * x0), LAB + int(fh * y0))
        b = (bx + int(FW * x1) - 1, LAB + int(fh * y1) - 1)
        d.rectangle([a, b], outline=RED, width=2)
        ty = max(LAB, a[1] - 15)
        tw = d.textlength(iid, font=FONT)
        d.rectangle([a[0], ty, a[0] + tw + 4, ty + 14], fill=RED)
        d.text((a[0] + 2, ty - 1), iid, font=FONT, fill=(255, 255, 255))
    im.save(dst, optimize=True)
    written.add(rel(dst))


# ── 판정 결과 ──────────────────────────────────────────────
REVIEWED = [
    "press-button", "press-chip", "press-icon", "press-row",
    "appear-home-list", "appear-search-results", "appear-nearby",
    "load-receipt-result", "load-scan-result (캡처 없음 — src/screens/scan 코드 판정)",
    "topbar-home-scroll", "topbar-home-scroll@mobile-min", "topbar-photo-scroll", "topbar-photo-scroll@mobile-min",
    "art-first-save-stamp", "art-scanline", "art-scanline@reduced", "art-notification-expand", "art-onboarding-next",
    "edit-line-add", "edit-line-delete", "select-rating", "search-clear",
    "reduced-compare/art-scanline", "reduced-compare/sheet-upload-open", "reduced-compare/toast-show",
]

ISSUES = [
    dict(
        id="M2-001", target="select-rating", size="both", severity="Major",
        tags=["usability:반응성", "usability:변화제시성", "law:선택적 주의", "pyramid-2"],
        finding="평가 칩 「좋음」을 누르면 66ms 프레임에서 화면 전체가 로딩 뼈대(사진 · 제목 · 칩 · 메뉴 표 자리 회색 상자)로 바뀌었다가 99ms 에 다시 그려지며 칩이 채워진다. "
                "원인은 코드: Reader.rate() 가 저장(patch) 뒤 reload() → useRemote 가 status 를 loading 으로 되돌려 방문 상세 전체를 뼈대로 다시 그린다(src/lib/useApi.ts · src/screens/visit-detail/index.tsx). "
                "칩이 채워지는 것도 서버 응답 뒤라, 실제 네트워크에서는 누른 칩이 응답 시간만큼 바뀌지 않고 그 뒤 화면 전체가 깜빡인다. "
                "같은 깜빡임이 「식당 없이 두기」(toast-show · reduced 비교본 66ms 프레임)에서도 보인다 — Reader 의 reload() 를 쓰는 모든 제자리 갱신에 걸린다.",
        suggestion="(체계) 「제자리 갱신」 규칙: 뼈대는 처음 불러올 때만, 다시 불러올 때는 지금 화면을 그대로 두고 바뀐 칸만 고친다(이전 값 유지 · 백그라운드 갱신). "
                   "평가 칩은 누르는 즉시 채움으로 바꾼다(SEED 칩 색 전환 150ms · --seed-timing-function-easing 그대로), 저장 실패면 이전 값으로 되돌리고 토스트. "
                   "reduced: 색 바뀜은 즉시(전환 없음) — 뼈대 깜빡임이 없어지는 것이 핵심이라 reduced 에서도 같다.",
        owner="prototype-builder · rules-builder(체계: 제자리 갱신 규칙)",
        designFiles=["design/03-rules/design-rules.md (모션 · 상태 전환 절에 「제자리 갱신은 뼈대 없이」 한 줄)"], system=True,
        folder="select-rating", also=["toast-show (M1 담당 인터랙션 — 같은 원인, 폴더 만들지 않음)"],
        marks=[("select-rating", [("M2-001", 4, 0.0, 0.0, 1.0, 1.0), ("M2-001", 5, 0.02, 0.5, 0.98, 0.58)])],
        copies=[("reduced-compare/toast-show.png", "reduced-compare--toast-show.png")],
    ),
    dict(
        id="M2-002", target="edit-line-delete", size="both", severity="Major",
        tags=["usability:사전방지성", "usability:오류회복성", "usability:변화제시성"],
        finding="메뉴 줄 「지우기」를 누르면 66ms 한 프레임에 첫 줄 카드가 사라지고 아래 줄이 그 자리로 즉시 올라온다. 99ms 프레임에서 올라온 둘째 줄의 「지우기」 단추가 방금 누른 자리 그대로 포인터 아래에 와서 눌림 바탕이 켜져 있다 — "
                "한 번 더 누르면(두 번 탭 · 손가락 떨림) 지우려 하지 않은 줄까지 지워진다. 줄 지우기에는 되돌리기도 없다(Editor.tsx rows.filter 즉시 반영). 무엇이 사라졌는지도 움직임 없이 바뀌어 알아채기 어렵다.",
        suggestion="(체계) 「목록 항목 나감」: 지운 카드가 투명해지며(100ms) 높이가 접힌다(200ms · --seed-timing-function-exit) — 아래 줄은 접힘을 따라 올라온다. "
                   "접히는 동안(약 250ms) 그 자리의 누름은 받지 않는다. 지운 뒤 초점은 다음 줄 이름 칸(없으면 「메뉴 더하기」)으로. "
                   "가능하면 「메뉴 1줄 지웠어요 · 되돌리기」 결과 토스트(기존 토스트 규칙). reduced: 접힘 없이 즉시 사라지되 250ms 누름 막기 · 초점 이동 · 되돌리기는 그대로.",
        owner="prototype-builder · rules-builder(체계)", designFiles=["design/03-rules/design-rules.md (목록 항목 나감 규칙)", "design/03-rules/content.json (되돌리기 토스트를 넣을 경우 — ux-writer)"],
        system=True, folder="edit-line-delete",
        marks=[("edit-line-delete", [("M2-002", 4, 0.02, 0.2, 0.98, 0.55), ("M2-002", 5, 0.66, 0.26, 0.97, 0.35)])],
    ),
    dict(
        id="M2-003", target="reduced-motion 전역 규칙 (app.css:217) — Skeleton · ProgressCircle 반복 움직임", size="both", severity="Major",
        tags=["pyramid-2", "usability:개인화"],
        finding="캡처 없음 — 코드 판정. 움직임 줄이기 전역 규칙이 animation-duration · transition-duration 만 0.01ms 로 바꾸고 animation-iteration-count 는 그대로다. "
                "그래서 반복(infinite) 움직임 — SEED Skeleton 빛 띠(slide-x 1500ms 반복) · ProgressCircle 회전(1200ms 반복, CandidateRow · settings · Spinner) — 은 꺼지지 않고 0.01ms 주기로 계속 돈다. "
                "프레임마다 위치가 제멋대로 정해져 빛 띠 · 원호가 떨리거나 깜빡여 보일 수 있다(움직임을 줄여 달라는 사용자에게 오히려 깜빡임). "
                "스캔선만 따로 animation:none 이라 멈춘다(art-scanline@reduced 확인). reduced 캡처는 스캔선 · 올리기 시트 · 토스트 셋뿐이라 뼈대 · 진행 원은 확인되지 않았다 — 확신이 중간이라 Critical 후보에서 Major 로 둔다.",
        suggestion="(체계) reduced 규칙에 animation-iteration-count: 1 !important 를 더하고, 반복 움직임은 부품마다 정지 모습을 정한다: Skeleton → 빛 띠 없는 고정 바탕 · ProgressCircle → 고정 원호 + 투명도 맥박(1.2s, 위치 이동 없음) 또는 「불러오는 중」 글자. "
                   "이후 reduced 캡처에 home.loading · nearby.loading · settings(진행 원) 를 더해 확인한다.",
        owner="rules-builder(체계) · prototype-builder", designFiles=["design/03-rules/design-rules.md §6 모션 (움직임 줄이기 = 반복 움직임 정지 모습)"],
        system=True, folder="reduced-compare",
        copies=[("reduced-compare/art-scanline.png", "reduced-compare--art-scanline.png"), ("reduced-compare/sheet-upload-open.png", "reduced-compare--sheet-upload-open.png"), ("reduced-compare/toast-show.png", "reduced-compare--toast-show.png")],
        nostrip=True,
    ),
    dict(
        id="M2-004", target="press-chip · press-button · press-icon · press-row", size="390", severity="Minor",
        tags=["usability:반응성", "usability:일반화 가능성", "usability:행동유도성"],
        finding="눌림 피드백이 부품마다 세기 · 속도가 다르다. press-row(앱 .press 행): 66ms 에 행 전체 바탕이 즉시 바뀐다(4805px) — 가장 분명하다. "
                "press-button(SEED 큰 버튼): 99~231ms 에 걸쳐 2px 줄어들 뿐 색 차이는 거의 안 보인다. press-icon(지도 아이콘): 33ms 부터 옅은 바탕이 비치고 198ms 에야 판별 기준을 넘는다. "
                "press-chip(평가 칩): 분석상 「없음」이지만 132ms · 231ms 프레임에 아주 옅은 회색 바탕이 보인다 — outlineStrong 칩은 눌림 바탕이 bg-transparent-pressed 라 종이 바탕 위 차이가 픽셀 판별 기준(12/255) 아래이고, "
                "마우스는 hover 바탕이 눌림과 같아 누르기 전부터 켜져 있다. 크기 줄임은 SEED 동적 크기(2px)라 칩에서는 거의 안 보인다. "
                "33ms 판정: 화면 복사 프레임 자체가 1~2칸 늦어 33ms 안 여부는 잴 수 없다 — 같은 조건에서 행은 66ms · 버튼 99ms · 아이콘 198ms 순으로 보였다.",
        suggestion="(체계) 「눌림」 한 규칙: 누르는 순간 즉시(0~50ms, d1) 눌림 바탕 · 손 뗄 때 150ms(d3) easing 으로 돌아감. 종이 바탕 위 투명 부품(칩 outline · 아이콘 · 텍스트 버튼)은 눌림 바탕을 한 단계 진한 토큰(bg-neutral-weak-pressed 급)으로. "
                   "크기 줄임은 SEED 버튼 · 칩에만(지금 값 유지), 행 · 카드는 바탕만. 앱 .press · .row-press · .social-login · .notif-toggle 도 같은 시간표로 맞춘다. reduced: 바탕 색만, 즉시.",
        owner="rules-builder(체계) · prototype-builder", designFiles=["design/03-rules/design-rules.md (눌림 규칙 · 눌림 바탕 토큰)"], system=True,
        folder="press-chip", also=["press-button", "press-icon"],
        marks=[("press-chip", [("M2-004", 2, 0.02, 0.5, 0.35, 0.58), ("M2-004", 6, 0.02, 0.5, 0.35, 0.58)]),
               ("press-button", [("M2-004", 5, 0.02, 0.92, 0.98, 0.99)]),
               ("press-icon", [("M2-004", 3, 0.6, 0.0, 0.78, 0.07), ("M2-004", 8, 0.6, 0.0, 0.78, 0.07)])],
    ),
    dict(
        id="M2-005", target="topbar-photo-scroll", size="both", severity="Minor",
        tags=["law:선택적 주의", "usability:변화제시성", "llm-inferred"],
        finding="사진 상세에서 스크롤하면 99ms 프레임에 상단 바가 아직 투명 + 원형 바탕 단추인 채로 본문 글(「평가 남기지 않아도 돼요」 줄 · 칩)이 뒤로 비쳐 뒤로 단추와 겹치고, 132ms 에 종이 바탕 + 제목으로 한 번에 바뀐다(360 은 99ms 한 프레임). "
                "화면 맨 위 넓은 면이 순간적으로 통째로 바뀌어 눈이 끌리고, 감시 요소(IntersectionObserver) 판정이 한 프레임 늦어 겹침이 보인다. 손으로 천천히 끌 때는 바뀌는 경계에서 매번 툭 바뀐다.",
        suggestion="(체계) 「상단 바 바뀜」: 사진 아래 끝 56px 구간을 지나는 동안 스크롤 위치에 맞춰 종이 바탕 투명도 0→1 · 원형 바탕 1→0 · 제목은 투명도 + 4px 위로(스크롤 연동). 스크롤 연동이 어려우면 150ms(d3) easing 교차 전환. "
                   "바뀌는 시점은 사진이 바 아래로 들어가기 전으로 당겨 글이 투명 바 뒤로 비치지 않게. reduced: 지금처럼 즉시.",
        owner="rules-builder(체계) · prototype-builder", designFiles=["design/03-rules/design-rules.md (상단 바 절 「전환은 즉시」 문장 교체)"], system=True,
        folder="topbar-photo-scroll", also=["topbar-photo-scroll@mobile-min"],
        marks=[("topbar-photo-scroll", [("M2-005", 5, 0.0, 0.0, 1.0, 0.1), ("M2-005", 6, 0.0, 0.0, 1.0, 0.07)]),
               ("topbar-photo-scroll@mobile-min", [("M2-005", 5, 0.0, 0.0, 1.0, 0.1)])],
    ),
    dict(
        id="M2-006", target="topbar-home-scroll", size="both", severity="Polish",
        tags=["llm-inferred"],
        finding="기록함 스크롤 시 99ms 한 프레임에 상단 바 아래 구분선이 생긴다(390 · 360 같음). 선 하나라 거슬림은 적지만 M2-005 와 다른 시간표다.",
        suggestion="(체계) M2-005 와 같은 「상단 바 바뀜」 규칙 안에서 구분선만 100ms(d2) 투명도로. reduced: 즉시.",
        owner="rules-builder(체계) · prototype-builder", designFiles=["design/03-rules/design-rules.md (상단 바 절)"], system=True,
        folder="topbar-home-scroll", also=["topbar-home-scroll@mobile-min"],
        marks=[("topbar-home-scroll", [("M2-006", 5, 0.0, 0.0, 1.0, 0.08)]), ("topbar-home-scroll@mobile-min", [("M2-006", 5, 0.0, 0.0, 1.0, 0.08)])],
    ),
    dict(
        id="M2-007", target="load-receipt-result", size="390", severity="Minor",
        tags=["usability:변화제시성", "law:선택적 주의"],
        finding="0ms(읽는 중: 가운데 큰 사진 + 「영수증을 읽고 있어요」) → 33ms(읽은 결과: 제목 · 왼쪽 위 작은 사진 · 메뉴 표 · 하단 두 버튼)로 한 프레임에 화면 전체가 바뀐다. "
                "방금 본 사진이 가운데에서 왼쪽 위 작은 썸네일로 순간 이동해, 「이 사진을 읽은 결과」라는 연결이 끊기고 어디부터 봐야 할지 다시 찾아야 한다.",
        suggestion="(체계) 「로딩 → 결과」: 읽는 중 사진이 결과의 썸네일 자리로 줄어들며 옮겨 간다(공유 요소 250~300ms · --seed-timing-function-enter-expressive), 그다음 결과 표가 투명도 + 8px 위로 150ms(enter). "
                   "어려우면 결과 영역만 150ms 투명도로. reduced: 즉시 교체(지금과 같음).",
        owner="rules-builder(체계) · prototype-builder", designFiles=["design/03-rules/design-rules.md (로딩 → 결과 규칙)"], system=True,
        folder="load-receipt-result",
        marks=[("load-receipt-result", [("M2-007", 2, 0.15, 0.3, 0.85, 0.6), ("M2-007", 3, 0.02, 0.12, 0.2, 0.22)])],
    ),
    dict(
        id="M2-008", target="art-scanline (+ load-receipt-result 사진 위 스캔선)", size="390", severity="Minor",
        tags=["usability:반응성", "law:도허티 임계"],
        finding="(1) 사용자가 고른 실제 사진 위에서는 스캔선(fg-neutral 먹색 4px)이 어두운 사진 결과 섞여 -66~0ms 프레임에서 거의 보이지 않는다 — 사진 아래쪽 탁자 그림자와 구분이 안 된다. 읽는 중 유일한 움직임이라 「멈췄나」로 보일 수 있다. "
                "(2) reduced 에서는 선이 사진 가운데에 멈춰(전 프레임 동일) 영수증을 가로지르는 취소선처럼 보이고, 진행 중이라는 표시가 글 한 줄뿐이다. "
                "그림 영수증(art-scanline 기본)에서는 6%→92% 왕복 1.2s ease-in-out 이 잘 보인다.",
        suggestion="선에 종이색 2px 테두리(또는 선 위쪽으로 옅은 띠 — receipt-loading-scan-line.svg 의 반투명 띠와 같은 문법)를 더해 어떤 사진 위에서도 보이게. 시간 · 이징은 지금 값 유지. "
                   "reduced: 선을 숨기고 사진 위 옅은 띠의 투명도만 1.2s 로 오르내리기(위치 이동 없음) 또는 글 옆 점 셋 투명도.",
        owner="prototype-builder · graphic", designFiles=["design/03-rules/design-rules.md 14절 15a (스캔선 모양 · reduced 정지 모습)"], system=False,
        folder="art-scanline", also=["load-receipt-result"],
        marks=[("art-scanline@reduced", [("M2-008", 2, 0.15, 0.4, 0.85, 0.5), ("M2-008", 10, 0.15, 0.4, 0.85, 0.5)]),
               ("load-receipt-result", [("M2-008", 0, 0.15, 0.48, 0.85, 0.56), ("M2-008", 1, 0.15, 0.48, 0.85, 0.56)])],
        extra_strip="art-scanline@reduced",
    ),
    dict(
        id="M2-009", target="load-scan-result (scan.loading → done)", size="both", severity="Minor",
        tags=["law:도허티 임계", "law:목표 구배 효과", "usability:반응성"],
        finding="캡처 없음 (msw 시나리오 한계) — 코드 판정. 진행 상태를 700ms 마다 다시 받고(scan/index.tsx setTimeout 700) 진행 막대는 폭 200ms(d4 · enter)로만 움직여, 막대가 0.2초 움직이고 0.5초 멈추는 걸음을 되풀이한다. 퍼센트 숫자도 700ms 마다 건너뛴다. "
                "완료 응답이 오면 막대가 100% 에 닿는 모습 없이 즉시 완료 화면으로 바뀐다. 완료 그림(scan-done-book-stamped.svg)은 200ms 뒤 도장이 찍히는 250ms 움직임이 파일 안에 있어 끝 장면 보상은 있다.",
        suggestion="(체계) 「진행 표시」: 막대 폭 전환을 다시 받는 간격과 같게(700ms linear) 해 끊김 없이 차오르게. 완료 시 막대를 100% 로 채우고 약 300ms 머문 뒤 완료 화면으로(교체는 150ms 투명도). reduced: 막대 폭 즉시 · 완료 교체 즉시.",
        owner="rules-builder(체계) · prototype-builder", designFiles=["design/03-rules/design-rules.md §6 (진행 바 채움 「d4 + enter」 문장 교체)"], system=True,
        folder="load-scan-result", nostrip=True,
    ),
    dict(
        id="M2-010", target="edit-line-add", size="390", severity="Minor",
        tags=["usability:변화제시성", "usability:단축성"],
        finding="「메뉴 더하기」를 누르면 66ms 한 프레임에 새 줄 카드가 붙는데, 화면 아래 하단 바 바로 위에 「메뉴 이름」 머리만 보이고 칸은 바 아래로 가려진다. 누른 「메뉴 더하기」 단추도 화면 밖으로 밀려난다. "
                "스크롤 · 초점 이동이 없어(Editor.tsx setRows 만) 무엇이 생겼는지 알려면 직접 내려 보고 이름 칸을 다시 눌러야 한다.",
        suggestion="(체계) 「목록 항목 들어옴」: 새 카드가 투명도 + 높이 펼침 200ms(enter)로 들어오고, 화면 안으로 부드럽게 스크롤(약 250ms, 하단 바에 가리지 않게) + 새 줄 이름 칸에 초점. reduced: 펼침 없이 즉시 · 스크롤 즉시 · 초점은 같음.",
        owner="prototype-builder · rules-builder(체계)", designFiles=["design/03-rules/design-rules.md (목록 항목 들어옴 규칙)"], system=True,
        folder="edit-line-add",
        marks=[("edit-line-add", [("M2-010", 4, 0.02, 0.8, 0.98, 0.91)])],
    ),
    dict(
        id="M2-011", target="art-onboarding-next", size="390", severity="Minor",
        tags=["usability:변화제시성", "law:제이콥의 법칙", "llm-inferred"],
        finding="「다음」을 누르면 33 · 66ms 프레임에서 사진 자리가 비어(도장만 떠 있음) 글은 이미 2쪽인데 그림이 없고, 99ms 에 사진 위쪽 절반만 그려졌다가 132ms 에 다 찬다 — 다음 쪽 그림을 미리 불러오지 않아 생기는 빈칸 · 반쪽 그리기. "
                "쪽이 넘어가는 방향 표시는 쪽 점 폭(200ms)뿐이고 글 · 그림은 그 자리에서 바뀐다.",
        suggestion="다음 쪽 그림을 미리 불러온다(이미지 미리 받기). (체계) 「쪽 넘김」: 새 쪽이 오른쪽에서 24px 들어오며 투명도 250ms(d5 · enter), 이전 쪽은 150ms 투명도로 나감 — 방향을 알리는 최소 움직임. reduced: 이동 없이 150ms 투명도 교차 또는 즉시.",
        owner="prototype-builder · rules-builder(체계)", designFiles=["design/03-rules/design-rules.md (쪽 넘김 규칙)"], system=True,
        folder="art-onboarding-next",
        marks=[("art-onboarding-next", [("M2-011", 3, 0.02, 0.15, 0.98, 0.43), ("M2-011", 4, 0.02, 0.15, 0.98, 0.43), ("M2-011", 5, 0.02, 0.15, 0.98, 0.43)])],
    ),
    dict(
        id="M2-012", target="search-clear", size="390", severity="Polish",
        tags=["law:선택적 주의", "llm-inferred"],
        finding="검색어 지우기 99ms 에 결과가 최근 검색어 · 최근 기록으로 즉시 바뀐다(바뀜 자체는 분명). 다만 최근 기록 썸네일이 99ms 엔 빈칸 → 132 · 165 · 198ms 에 한 장씩 툭툭 나타난다(자리 바탕 없음).",
        suggestion="(체계) 「그림 나타남」: 그림 칸에 자리 바탕(paper-weak)을 미리 깔고, 그림이 다 받아지면 150ms 투명도. reduced: 즉시.",
        owner="prototype-builder · rules-builder(체계)", designFiles=["design/03-rules/design-rules.md (그림 나타남 규칙)"], system=True,
        folder="search-clear",
        marks=[("search-clear", [("M2-012", 5, 0.08, 0.36, 0.26, 0.57), ("M2-012", 6, 0.08, 0.36, 0.26, 0.57)])],
    ),
    dict(
        id="M2-013", target="art-notification-expand", size="390", severity="Polish",
        tags=["llm-inferred"],
        finding="알림 카드 펼침은 33~231ms 에 걸쳐 aspect-ratio 200ms(enter)로 매끄럽게 커진다. 다만 평가 단추가 33 · 66ms 엔 글자만, 99ms 에 아이콘이 뒤늦게 붙어 단추 모양이 두 번 바뀐다(아이콘 그림을 펼칠 때 처음 받음).",
        suggestion="아이콘을 접힌 상태에서 미리 불러오거나 단추를 투명도 150ms 로 함께 나타나게(M2-012 「그림 나타남」과 같은 규칙). 펼침 시간 · 이징은 지금 값 유지.",
        owner="prototype-builder", designFiles=[], system=True,
        folder="art-notification-expand",
        marks=[("art-notification-expand", [("M2-013", 3, 0.02, 0.62, 0.98, 0.72), ("M2-013", 4, 0.02, 0.66, 0.98, 0.76)])],
    ),
    dict(
        id="M2-014", target="appear-home-list · appear-nearby · appear-search-results", size="390", severity="Polish",
        tags=["usability:반응성", "llm-inferred"],
        finding="처음 열 때 0~792ms 흰 화면 → 858ms 종이색 빈 화면 → (nearby 990ms) 뼈대 순으로 보인다. 흰색 → 종이색 바뀜은 index.html 바탕이 흰색이라 앱이 뜨기 전 한 번 번쩍인다. "
                "캡처 창(1000ms)이 짧아 뼈대 → 실제 목록 전환은 세 화면 모두 찍히지 않았다 — 판정 보류. 코드상 loading → ready 는 즉시 교체이고, select-rating 의 66→99ms 프레임으로 보면 뼈대와 실제 화면의 자리 · 크기가 맞아 밀림은 없다.",
        suggestion="index.html(html · body) 바탕을 종이색 토큰 값으로 두어 첫 화면 흰 번쩍임을 없앤다. 뼈대 → 목록은 즉시 교체 유지(체계: 「데이터 도착은 즉시, 그림만 M2-012 규칙」). 캡처 창을 2000ms 로 늘려 다시 찍는다.",
        owner="prototype-builder", designFiles=[], system=False,
        folder="appear-home-list", also=["appear-nearby", "appear-search-results"],
        marks=[("appear-home-list", [("M2-014", 12, 0.0, 0.0, 1.0, 1.0), ("M2-014", 13, 0.0, 0.0, 1.0, 1.0)])],
    ),
    dict(
        id="M2-015", target="art-first-save-stamp", size="390", severity="Polish",
        tags=["law:피크엔드 법칙", "pyramid-5"],
        finding="인벤토리는 첫 기록 도장을 「움직임 없음」으로 적었지만, 그림 파일 안에 움직임이 있다: visit-detail-first-saved-first-record-stamp.svg 가 위에서 8px · 1.25배로 떨어져 찍히는 250ms(enter, 1회) + reduced 정지. "
                "캡처는 1000ms 창 안에 뼈대(990ms)까지만 찍혀 도장을 못 봤다. 같은 식으로 scan-done-book-stamped.svg(200ms 뒤 도장 250ms + 번짐) · nearby-ask-location-radar-bowl-pins.svg(1.2s 반복) · scan-loading-photo-scan.svg(1.2s · 3.6s 반복)가 앱 CSS 밖에서 움직인다. "
                "성취 순간 보상은 규칙(14절 19행)대로 이미 있어 새 움직임은 필요 없다 — 체계와 인벤토리가 그림 안 움직임을 빠뜨린 것이 문제.",
        suggestion="(체계) 모션 체계 표에 「그림 파일 안 움직임」 칸을 두어 시간 · 이징 · reduced 를 앱 규칙과 같은 단계로 맞춘다(지금 값 250ms · enter 는 체계 안). 첫 기록 도장은 캡처 창을 늘려 다시 찍어 확인. 토스트와 동시에 시작하지 않는 규칙(design-rules 354행)도 이때 확인.",
        owner="rules-builder(체계) · graphic", designFiles=["design/03-rules/design-rules.md §6 · 14절 (그림 안 움직임을 체계 표에 포함)"], system=True,
        folder="art-first-save-stamp",
        marks=[("art-first-save-stamp", [("M2-015", 16, 0.0, 0.0, 1.0, 1.0)])],
    ),
]


def notes_block(items):
    lines = ["<!-- M2:start -->", "# 모션 검수 M2 — 이 폴더의 지적", ""]
    for it in items:
        lines += [
            f"## {it['id']} · {it['severity']} · {it['target']} ({it['size']})",
            f"- 근거 태그: {' · '.join(it['tags'])}",
            f"- 현상: {it['finding']}",
            f"- 제안: {it['suggestion']}",
            f"- 담당: {it['owner']} · 체계로 묶임: {'예' if it['system'] else '아니오'}",
            f"- 설계 파일 변경: {' / '.join(it['designFiles']) if it['designFiles'] else '없음 (코드만)'}",
            "",
        ]
    lines += ["표시본: frames-strip--marked.png (빨간 상자 = 문제 프레임 · 라벨 = 지적 id). 원본: frames-strip.png · clip.webm · index.json", "<!-- M2:end -->", ""]
    return "\n".join(lines)


def write_notes(folder: Path, items):
    p = folder / "notes.md"
    block = notes_block(items)
    if p.exists():
        s = p.read_text(encoding="utf-8")
        if "<!-- M2:start -->" in s:
            a, b = s.index("<!-- M2:start -->"), s.index("<!-- M2:end -->") + len("<!-- M2:end -->")
            s = s[:a] + block.strip() + s[b:]
        else:
            s = s.rstrip() + "\n\n" + block
        p.write_text(s, encoding="utf-8")
    else:
        p.write_text(block, encoding="utf-8")
    written.add(rel(p))


# 폴더별로 모은다 (주 폴더 + 표시가 있는 다른 인터랙션 폴더)
by_folder = {}
for it in ISSUES:
    folders = {it["folder"]} | {m[0] for m in it.get("marks", []) if m[0] != it.get("extra_strip")}
    if it.get("extra_strip"):
        folders.discard(it["extra_strip"])
    for f in folders:
        by_folder.setdefault(f, []).append(it)

for f, items in by_folder.items():
    dst = ISS / f"motion--{f}"
    dst.mkdir(parents=True, exist_ok=True)
    src = MR / f
    for name in ["frames-strip.png", "clip.webm", "index.json"]:
        put_copy(src / name, dst / name)
    # 이 폴더 띠에 그릴 상자
    boxes = []
    for it in items:
        for m in it.get("marks", []):
            if m[0] == f:
                boxes += m[1]
    if boxes and (src / "frames-strip.png").exists():
        mark(src / "frames-strip.png", dst / "frames-strip--marked.png", boxes)
    for it in items:
        if it.get("extra_strip") and it["folder"] == f:
            es = it["extra_strip"]
            tag = es.split("@")[1]
            put_copy(MR / es / "frames-strip.png", dst / f"frames-strip@{tag}.png")
            put_copy(MR / es / "clip.webm", dst / f"clip@{tag}.webm")
            eb = [b for m in it["marks"] if m[0] == es for b in m[1]]
            mark(MR / es / "frames-strip.png", dst / f"frames-strip@{tag}--marked.png", eb)
        for s, d in it.get("copies", []):
            if it["folder"] == f:
                put_copy(MR / s, dst / d)
    write_notes(dst, items)

# 결과 파일
out_issues = []
for it in ISSUES:
    out_issues.append({
        "id": it["id"], "target": it["target"], "size": it["size"], "area": "motion", "severity": it["severity"],
        "tags": it["tags"], "finding": it["finding"], "suggestion": it["suggestion"], "owner": it["owner"],
        "designFiles": it["designFiles"], "system": it["system"],
        "folder": f"design/05-review/quality-r2/issues/motion--{it['folder']}/",
        "alsoIn": [f"design/05-review/quality-r2/issues/motion--{m[0]}/" for m in it.get("marks", []) if m[0] != it["folder"] and m[0] != it.get("extra_strip")],
        "captured": not it.get("nostrip", False) or it["id"] == "M2-003" and False,
    })
for o, it in zip(out_issues, ISSUES):
    o["captured"] = not it.get("nostrip", False)

counts = {s: sum(1 for i in ISSUES if i["severity"] == s) for s in ["Critical", "Major", "Minor", "Polish"]}
SYSTEM = [
    "S1 눌림: 누르는 순간 d1(50ms 안) 눌림 바탕 · 뗄 때 d3(150ms) easing 복귀 · 종이 바탕 위 투명 부품은 눌림 바탕 한 단계 진하게 · 크기 줄임은 SEED 버튼 · 칩만 · 앱 .press 류도 같은 시간표 (M2-004)",
    "S2 제자리 갱신: 뼈대는 처음 불러올 때만 · 다시 받을 때는 화면 유지 + 바뀐 칸만 · 선택류는 누르는 즉시 반영 후 실패 시 되돌림 (M2-001)",
    "S3 목록 항목 들어옴 / 나감: 들어옴 투명도 + 높이 펼침 200ms enter + 화면 안으로 스크롤 · 초점 / 나감 투명도 100ms + 접힘 200ms exit · 접히는 동안 누름 막기 · 초점 이동 · 되돌리기 (M2-002 · M2-010)",
    "S4 로딩 → 결과 · 진행 표시: 결과는 공유 요소 250~300ms enter-expressive 또는 150ms 투명도 · 진행 막대는 다시 받는 간격만큼 linear · 100% 300ms 머문 뒤 완료 (M2-007 · M2-009)",
    "S5 상단 바 바뀜: 스크롤 연동(또는 150ms easing 교차) · 구분선 100ms · 바뀌는 시점을 사진 끝 전으로 (M2-005 · M2-006)",
    "S6 쪽 넘김 · 그림 나타남: 쪽 넘김 24px + 투명도 250ms enter · 다음 그림 미리 받기 · 그림 칸 자리 바탕 + 150ms 투명도 (M2-011 · M2-012 · M2-013)",
    "S7 움직임 줄이기: iteration-count 1 · 반복 움직임은 부품별 정지 모습(뼈대 고정 바탕 · 진행 원 고정 + 투명도 맥박 · 스캔선 띠 투명도) · 위치 이동 없는 투명도 · 색 바뀜은 남김 · 누름 막기 · 초점 이동 같은 동작 보조는 reduced 에서도 유지 (M2-003 · M2-008)",
    "S8 그림 파일 안 움직임도 체계 표에 넣는다 (시간 단계 · 이징 · reduced) (M2-015)",
]
NOTES = [
    "33ms 기준: 화면 복사 프레임(CDP screencast)이 1~2칸 늦게 와서 33ms 안 여부는 잴 수 없다. 같은 조건에서 비교만 했다.",
    "appear-* · art-first-save-stamp 는 캡처 창(1000ms) 안에 실제 목록 · 도장이 찍히지 않았다 — 판정 보류, 창 2000ms 로 다시 캡처 권장.",
    "load-scan-result 는 캡처 없음 — src/screens/scan/index.tsx 를 읽어 판정 (M2-009).",
    "reduced 대응: 스캔선 · 올리기 시트 · 토스트는 실제로 걸린다(비교본 확인). 반복 움직임(뼈대 · 진행 원)은 캡처가 없어 코드로만 판정 (M2-003).",
    "인벤토리 정정: 첫 기록 도장 · scan 완료 도장 · 근처 위치 묻기 동심원 · scan 읽는 중 그림은 SVG 파일 안에 움직임이 있다 (M2-015).",
]
OUT.joinpath("parts").mkdir(exist_ok=True)
data = {"group": "M2", "reviewedAt": "2026-11-08", "source": "design/04-build/motion-r2/ (frames-strip.png 직접 열람 · index.json 수치) + src 코드",
        "reviewed": REVIEWED, "counts": counts, "systemProposals": SYSTEM, "notes": NOTES, "issues": out_issues}
pj = OUT / "parts" / "M2.json"
json.dump(data, open(pj, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
written.add(rel(pj))

md = ["# quality-r2 · 묶음 M2 — 눌림 · 목록 등장 · 로딩→결과 · 상단 바 · 그림 모션 · 입력 조작", "",
      f"- 검수일 2026-11-08 · 확인한 인터랙션 {len(REVIEWED)}개 (390 · 360 변형 · reduced 비교본 포함, scan 은 코드 판정)",
      f"- 지적 {len(ISSUES)}건: Critical {counts['Critical']} · Major {counts['Major']} · Minor {counts['Minor']} · Polish {counts['Polish']}",
      f"- 「모션 체계」로 묶이는 지적 {sum(1 for i in ISSUES if i['system'])}건 (system:true)", "",
      "| id | 대상 | 크기 | severity | 근거 태그 | 담당 | 체계 | 설계 파일 | 폴더 |", "|---|---|---|---|---|---|---|---|---|"]
for o in out_issues:
    md.append(f"| {o['id']} | {o['target']} | {o['size']} | {o['severity']} | {' · '.join(o['tags'])} | {o['owner']} | {'체계' if o['system'] else '-'} | {' / '.join(o['designFiles']) or '없음'} | {o['folder'].split('issues/')[1]} |")
md += ["", "## 지적 상세", ""]
for o in out_issues:
    md += [f"### {o['id']} · {o['severity']} · {o['target']} ({o['size']})", f"- 현상: {o['finding']}", f"- 제안: {o['suggestion']}", ""]
md += ["## 모션 체계로 묶일 제안 (rules-builder)", ""] + [f"- {s}" for s in SYSTEM]
md += ["", "## 검수 메모", ""] + [f"- {n}" for n in NOTES]
md += ["", "## 확인한 인터랙션", ""] + [f"- {r}" for r in REVIEWED]
pm = OUT / "parts" / "M2.md"
pm.write_text("\n".join(md) + "\n", encoding="utf-8")
written.add(rel(pm))

json.dump(sorted(written | manifest), open(MAN, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(f"M2: 지적 {len(ISSUES)} · 폴더 {len(by_folder)} · 파일 {len(written)}")
