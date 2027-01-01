---
status: confirmed
seedVersion: 2.6.1
---
# 디자인 규칙 (SSOT) — 먹었지 (Gourmet Log)

> 방향: **A 「기록장」 + B 순간 차용** (사용자 선택 2026-11-03). 목록·찾기는 A, 회상·보여주기 순간만 B 의 사진 비중·배치, 색·글자·아이콘·도장은 A 체계. 선택 근거는 direction.md. 이 문서는 status draft — confirmed 는 사용자가 직접 표시한다.
> 값은 모두 SEED 토큰 이름이다 (`seed-inventory.md` 에서 확인한 것). 직접 값(px · hex) 금지. config 에 `layout` 고정 치수가 없어 `--layout-…` 변수는 쓰지 않는다. 브랜드 색 `--op-…` 는 Custom 토큰(4-1)이다 (시안은 `--op-a-…` 이름 — 값 같음).
> 근거 태그: `ref:` 앱 · `vis/ux/cmp-NN`(analysis.md 패턴) · `ui-detail:룰ID` · `prd`

## 1. 레이아웃
| 규칙 | 값 (SEED 토큰) | 근거 |
|---|---|---|
| 화면 크기 | 모두 mobile 390×844 한 가지. 가로 확장 없음 (desktop 화면 없음) | prd · screens.json |
| 화면 좌우 여백 | `--seed-dimension-spacing-x-global-gutter` (최상위 컨테이너에 한 번만 선언) | ui-detail:C |
| 모든 섹션 왼쪽 시작점 | 위 여백 하나. 가로 스크롤 첫 칸도 같은 선. full-bleed 는 구분선(Divider)만 | ui-detail:D |
| 섹션 ↔ 섹션 | `--seed-dimension-x12` | ui-detail:C |
| 섹션 머리 ↔ 내용 | `--seed-dimension-x3` | ui-detail:C |
| 같은 목록 안 월 묶음 사이 | `--seed-dimension-x6` (카탈로그 밖 결정 — visual-spec `uncataloged` · 사용자 승인 `user-decision` 2026-11-03) | vis-01 |
| 화면 아래 여백 | `--seed-dimension-spacing-y-screen-bottom` (고정 「올리기」 바가 있으면 바 높이만큼 더) | ds-spec |
| 하단 고정 영역 | 기록함 「올리기」 한 버튼(전폭 · 브랜드 색 `brandSolid` · 모서리 `--seed-radius-r1`). 위에 `--seed-color-stroke-neutral-muted` 1px 선, 안쪽 `--seed-dimension-x3` 위 · `--seed-dimension-x4` 아래. 방문 상세 「기록함으로」도 같은 바(12-5) | cmp-04 · vis-04 |
| 앱 머리(기록함) | 워드마크 lockup 높이 `--seed-dimension-x9`(아이콘 + 먹었지 한 덩어리) + 오른쪽 미식 지도 · 검색 · 설정 아이콘. **화면 위에 고정**(13-14). 아래 제목 줄은 이중 먹선(본문, 스크롤과 함께 올라간다) | prd 브랜드 · pv-02 · 3라운드 |
| 시트(하단) | 위 모서리 `--seed-radius-r6`, 뒤 화면 `--seed-color-bg-overlay`, 핸들(BottomSheetHandle) | cmp-01 |

## 2. 간격
| 자리 | 토큰 | 근거 |
|---|---|---|
| 카드 안 썸네일 ↔ 글 | `--seed-dimension-x3` | ui-detail:B |
| 상호 ↔ 요약 줄 · 이름 ↔ 분류 | `--seed-dimension-x1` | ui-detail:B |
| 칩 사이 | `--seed-dimension-spacing-x-between-chips` | ds-spec |
| 목록 한 줄 위아래 | `--seed-dimension-x3` (줄 전체가 탭 영역, 높이 `--seed-dimension-x12` 이상. 후보 줄 `--seed-dimension-x16`) | law:피츠 · ux-04 |
| 버튼 ↔ 버튼 | `--seed-dimension-x2` | ds-spec |

## 3. 타이포
| 역할 | Text textStyle | 색 토큰 | 근거 |
|---|---|---|---|
| 최상위 화면 제목(기록함 · 설정) | `t8Bold` | `--seed-color-fg-neutral` | ui-detail:A |
| 하위 화면 상단 제목 | `t5Bold` | `--seed-color-fg-neutral` | ui-detail:A |
| 질문·소개 제목 | `t7Bold` | `--seed-color-fg-neutral` | ui-detail:A |
| 섹션 머리 | `t6Bold` (월 머리 `t3Bold` 보조색) | `--seed-color-fg-neutral` | ui-detail:A |
| 카드 제목(상호) | `t5Bold` — 카드 안 1순위는 하나, **최대 두 줄**(같은 이름 지점을 가르는 끝말 보존 · pv-14, 후보 줄도 동일) | `--seed-color-fg-neutral` | ui-detail:A·G |
| 요약 줄 · 분류 · 날짜 · 안내 | `t3Regular` ~ `t4Regular` | `--seed-color-fg-neutral-muted` | ui-detail:A |
| 거리 · 금액 · 핵심 수치 | `t4Bold`, 숫자는 tabular(자릿수 정렬) | `--seed-color-fg-neutral` | ui-detail:A·I |
| B 순간의 큰 n번째 · 사진 위 상호 | 큰 숫자 `t8Bold`~`t10Bold` + 「번째」 `t5Bold` · 상호 `t8Bold` | 사진 위: `--seed-color-fg-neutral-inverted`(A 에서 종이색) | law:피크엔드 · pyramid-3 |
- 3순위(보조색) 글자만으로 뜻을 전달하지 않는다. 요약 줄은 글자가 서로 달라서 구분(기능명세 §3: 색으로 구분하지 않음).
- **상호·메뉴명은 `word-break: keep-all`** — 낱말 가운데서 줄을 바꾸지 않는다(공백에서만 줄바꿈). 시안 pv-15(상호 낱말 가운데 줄바꿈 · Minor)를 규칙으로 막는다. 시안은 고치지 않았다 — 시안과 다름, 규칙 우선 (ui-detail:G).
- 제목 마지막 한두 글자만 넘어가면 위반 — 폭·배치를 먼저 고친다. 칩·배지·버튼 라벨은 한 줄 (ui-detail:G).

## 4. 색
| 용도 | 토큰 | 근거 |
|---|---|---|
| 화면 바탕 | `--seed-color-bg-layer-default` | ds-spec |
| 칸·칩·사진 없는 칸·보조 버튼 바탕 | `--seed-color-bg-neutral-weak` | cmp-11 |
| 구분선 | `--seed-color-stroke-neutral-muted` | ds-spec |
| 강조(한 화면 1~2곳: n번째 도장 · 지도 핀 · 그림 속 포인트 한 점). **브랜드 색(`--op-brand`)은 행동(채운 주 버튼)과 강조 점(도장 · 핀 · 그림 포인트)에만** — 강조 글자(가장 가까운 거리 등)는 브랜드 색이 아니라 먹 위계(`--seed-color-fg-neutral`, 굵기 `--seed-font-weight-bold` · 큰 크기)와 글자 「가장 가까워요」 로 구분한다. **글자 · 아이콘은 먹색을 유지한다**(브랜드 색 글자 금지 — 링크도 먹 밑줄). 확인 필요 상자도 제외(7). 먹색 합계 · 재방문 점은 강조 아님(pv-04) | user-decision 2026-11-03 · 2026-11-08(브랜드 메인 컬러 `#B93901`) · vis-07 · vis-09 |
| 주 CTA | `ActionButton variant=brandSolid`(면 `--seed-color-bg-brand-solid` = `--op-brand` `#B93901`, 눌림 `--seed-color-bg-brand-solid-pressed` = `--op-brand-pressed` `#962D00`, 글자 SEED 가 `--seed-color-palette-static-white` 로 그린다 — 흰 글자 5.76:1). **사용자 결정 2026-11-08: 주 버튼(채운 버튼)이 먹색에서 브랜드 색으로 바뀐다.** SEED 의 brand 계열 의미 토큰을 `--op-brand*` 로 재배선해(4-1, 13-2 의 위험 색 재배선과 같은 방식) SEED 컴포넌트가 그대로 브랜드 색을 그리게 한다 — 옛 `neutralSolid` 자리(소개 3장째 · 스캔 시작 · 기록함 빈 상태 · 저장 · 영수증 찍기 등)가 모두 `brandSolid` 다. `neutralSolid`(먹)는 채운 버튼에 쓰지 않는다(확인 창 지우기만 `criticalSolid`) | vis-04 · user-decision 2026-11-08 |
| **F 예외 — 기록함 「올리기」** | 기록함의 주 행동은 collection(방문 카드가 주인공)이라 F 는 곁 버튼을 `neutralWeak` 로 낮추라 하지만, **기록함 「올리기」는 채운 `brandSolid` 유지**한다. 이유: ① 기록 생성이 이 앱의 핵심 입력이고 화면 어디서나 닿아야 한다(하단 고정) ② 기록함에서 채운 버튼은 이것 하나뿐이라 우세 위계가 깨지지 않는다 ③ 브랜드 색 면이 종이 위 글자 카드와 색으로 다투지 않는다(카드는 종이 · 먹). 다른 화면에서 채운 버튼을 둘 이상 쓰지 않는다. 승인: user-decision 2026-11-03 | ui-detail:F 예외 |
| 보조 버튼 | `neutralWeak`. 곁 행동(다른 식당 찾기)은 `neutralOutline`(`--seed-color-stroke-neutral-muted` 선 · 모서리 `--seed-radius-r1`) · 보조 이동은 `ghost` | vis-04 |
| 위험(전체 삭제 · 방문 지우기) | 글자 `--seed-color-fg-critical`(= `--op-danger` `#BE123C` 로 재배선, 종이 위 6.18:1 — 13-2), 확인 모달 안에서만 `criticalSolid`. **면 색은 앱 전체에서 한 색**(방문 「지우기」 · 설정 「모두 지우기」 동일) + 흰 글자 6.29:1(4.5:1 이상). **브랜드 색과 확실히 구분한다**(2026-11-08): 브랜드 `#B93901` 은 주황 갈색(색상각 약 18°), 위험은 붉은 장미색(약 345°)으로 옮겼다 — 옛 `#CA1D13`(약 3°)은 브랜드와 CIELAB 색차 ΔE 14.5 · 색상각 9° 차이로 가까워 주 버튼과 헷갈릴 수 있었고, 새 값은 ΔE 33.1 · 색상각 27° 차이다. 위험 면은 확인 창 안에서만 서고 같은 창에 `brandSolid` 와 함께 놓지 않으며 글자(「지우기」)가 늘 함께 있다. 재배선은 4-1 | cmp-05 · rv-18 · user-decision 2026-11-08 |
| 평가 3단계 | 칩 + 글자(좋음 · 보통 · 별로). 색만으로 구분하지 않음 | vis-02 |
| 금지 | 사회적 증거·인기·추천·압박 색(빨강 배지로 독촉). 브랜드 색을 「확인 필요」 상자 · 독촉 배지에 쓰지 않는다 | prd · ux-principles.project §3 |
| **브랜드 색 체계의 유일한 예외 — 카카오 로그인 버튼 면 (17-1, 백엔드 1단계 · 2026-11-21 재개)** | 로그인 시트의 `login-kakao` 버튼 한 곳만 카카오 공식 노랑 `--op-kakao-yellow`(#FEE500) 면 + 검정 85% 글자 `--op-kakao-label`(#262200)을 쓴다. 카카오 디자인 가이드가 색 변경을 막기 때문이다(공급자 규격 — 공식 가이드 확인 필요). **이 노랑은 이 버튼 안에서만 쓴다** — 다른 면 · 글자 · 아이콘 · 띠 · 강조에 쓰지 않고, 브랜드 색(`--op-brand` #B93901)을 이 버튼에 섞지 않으며, 이 버튼을 가리는 채운 `brandSolid` 를 같은 시트 화면에 두지 않는다(채운 버튼은 한 시트 화면에 하나 — 아래 17-5 가 화면별로 정한다). 4-2 가 자세한 값 · 4-1 표에 원시값 4개 | prd · 사용자 결정 2026-11-21 · usability:일관성(공급자 규격) |

### 4-1. 브랜드 색 (A 기록장 · Custom 토큰 · 앱 정의 방식 확정)
SEED 밖 색이라 `custom-registry.json` 의 `brandTokens` 에 등록한다. B 팔레트(숯 · 크림 · 놋쇠)는 앱에 옮기지 않는다. **다크 고정 금지의 예외 한 곳(사용자 결정 2026-11-08): 영수증 촬영 camera · camera-starting 두 상태만 먹 바탕(`--seed-color-bg-neutral-inverted`)의 어두운 화면이다 — 카메라 영상 위에서 가이드 프레임이 보이게 하려는 것이고, 그 밖 모든 화면(camera-review · 카메라 불가 4상태 포함)은 종이 바탕이다 (13-16)** (다크 고정 안 씀). 결정: user-decision 2026-11-03.

**앱 정의 방식** (lint-tokens 의 `brandFile` 확장에 맞춤)
- 정의 파일은 **`src/styles/brand.css` 한 곳**. 앱에서 hex(`#RRGGBB`)는 이 파일의 `--op-…` 정의 값 자리에만 쓴다 (다른 파일의 hex 는 lint-tokens FAIL). 색 함수 · 8자리 알파 hex · 이름 색 금지 — 반투명이 필요하면 합성한 6자리 값을 따로 정의한다.
- `design/stack.json` 에 적을 것 — **P4 가 만든다** (stack.json 은 rules-builder 편집 범위 밖이고, projectVars 는 정의 파일이 실제로 있어야 하므로 brand.css 와 함께 P4 가 만든다). `stack` 등 나머지 키는 P4 가 프로젝트 스택에 맞춰 적는다:
```json
{
  "brandFile": "src/styles/brand.css",
  "projectVars": {
    "--op-ink": "src/styles/brand.css",
    "--op-ink-muted": "src/styles/brand.css",
    "--op-ink-subtle": "src/styles/brand.css",
    "--op-paper": "src/styles/brand.css",
    "--op-paper-weak": "src/styles/brand.css",
    "--op-paper-weak-pressed": "src/styles/brand.css",
    "--op-paper-strong": "src/styles/brand.css",
    "--op-brand": "src/styles/brand.css",
    "--op-brand-pressed": "src/styles/brand.css",
    "--op-brand-weak-pressed": "src/styles/brand.css",
    "--op-line": "src/styles/brand.css",
    "--op-danger": "src/styles/brand.css",
    "--op-danger-pressed": "src/styles/brand.css"
  }
}
```
- brand.css 는 `src/main.tsx` 에서 SEED CSS 다음에 불러온다. 선택자는 SEED 모드 규칙보다 구체적이어야 하므로 `:root[data-seed-color-mode]` 로 쓴다 (시안은 `:root[data-op-brand="a"][data-seed-color-mode]` — 앱은 브랜드가 하나라 `data-op-brand` 속성이 필요 없다).

**변수 이름 · 값** (A 팔레트 + 파생색. 시안 `--op-a-X` 에서 a 를 뗀 이름, 값 동일)
| 변수 | 값 | 역할 |
|---|---|---|
| `--op-ink` | #22201C | 글자 · 주 버튼 면(먹) |
| `--op-ink-muted` | #6B655B | 보조 글자 (종이 위 5.7:1) · 파생 |
| `--op-ink-subtle` | #8C857A | 아이콘 · 장식(글자 아님) · 파생 |
| `--op-paper` | #FFFDF8 | 바탕(종이) |
| `--op-paper-weak` | #F4F1EA | 칸 · 보조 버튼 · 사진 없는 칸 · 확인 필요 상자 · 파생 |
| `--op-paper-weak-pressed` | #EBE7DE | 보조 버튼 눌림 · 파생 |
| `--op-paper-strong` | #E2DDD1 | **켜진 이유 칩 면 전용**(16-1 · rv-r3-08, 사용자 결정 — 차가운 회색 `palette-gray-400` 대신 같은 밝기의 따뜻한 종이 톤). 종이 `#FFFDF8` 면 대비 1.33:1 · 약한 면 `#F4F1EA` 1.20:1 · 눌림 `#EBE7DE` 1.10:1 · 글자 `#22201C` 12.00:1. SEED 토큰에 다시 꽂지 않고 앱 CSS 가 이 변수를 직접 쓴다 |
| `--op-brand` | #B93901 | **브랜드 메인 컬러**(랜딩페이지와 같음, 사용자 결정 2026-11-08). 채운 주 버튼 면 · 도장(SealStamp 테 · 글자) · 지도 핀 · 그림 속 포인트 한 점. 옛 인주 `#C8402E` 를 통합했다 — 「인주」는 도장에 찍는 브랜드 색의 이름일 뿐 별도 색이 아니다. 대비: 흰 글자 5.76:1 · 종이 `#FFFDF8` 위 5.66:1 · 종이 약한 면 `#F4F1EA` 위 5.10:1. 글자 · 아이콘에는 쓰지 않는다(먹 유지) |
| `--op-brand-pressed` | #962D00 | 브랜드 눌림 · 파생 — 흰 글자 7.86:1 · 종이 위 7.73:1. `fg-brand-contrast`(브랜드 연한 면 위 짙은 글씨)로도 쓴다: `--op-brand-weak` 위 6.77:1 |
| `--op-brand-weak` | #FBEBE3 | 브랜드 연한 바탕 · 파생(SEED `bg-brand-weak`) — 먹 글자 14.01:1 · 브랜드 글자 4.96:1. 종이와는 면 구분용(1.14:1)이라 글자 대비가 아닌 장식 면에만 쓴다 |
| `--op-brand-weak-pressed` | #F6DACD | 도장 바탕(옛 인주 연한 `#F6DCD5` 자리) · 브랜드 연한 면 눌림 · 파생 — 먹 글자 12.26:1. 이 면 위에 브랜드 색 글자는 4.34:1 이라 두지 않는다 |
| `--op-line` | #D8D0C3 | 구분선 · 점선 테두리 |
| `--op-danger` | #BE123C | 위험 버튼(criticalSolid) 면 · 오류 글자 — 흰 글자 6.29:1 · 종이 위 6.18:1 · 약한 면 위 5.57:1. **브랜드와 별개 · 확인 모달 안 버튼에만**(rv-18). 옛 `#CA1D13` 에서 장미색 쪽으로 옮김(브랜드와 ΔE 14.5 → 33.1) |
| `--op-danger-pressed` | #9F0E2E | 위험 버튼 눌림 · 파생 — 흰 글자 8.15:1 |

**SEED 의미 토큰 재배선 (앱에서도 쓴다)** — brand.css 안에서 `--seed-color-…: var(--op-…)` 로 SEED 컴포넌트가 그대로 브랜드 색을 그리게 한다. 이 파일 밖에서 `--seed-…` 값을 덮어쓰지 않는다.
| SEED 의미 토큰 | ← 브랜드 변수 | 용도 |
|---|---|---|
| `--seed-color-bg-layer-default` · `--seed-color-bg-layer-floating` | `--op-paper` | 바탕 · 떠 있는 면 |
| `--seed-color-bg-neutral-weak` · `--seed-color-bg-neutral-weak-pressed` | `--op-paper-weak` · `--op-paper-weak-pressed` | 칸 · 보조 버튼 |
| `--seed-color-fg-neutral` | `--op-ink` | 글자 |
| `--seed-color-fg-neutral-muted` · `--seed-color-fg-neutral-subtle` | `--op-ink-muted` · `--op-ink-subtle` | 보조 글자 · 아이콘 |
| `--seed-color-stroke-neutral-muted` · `--seed-color-stroke-neutral-subtle` | `--op-line` | 선 |
| `--seed-color-stroke-neutral-weak` (pg-01, 2026-12-02 · **사용자 결정**) | `--op-ink-subtle` | **입력 칸 · 체크박스 평상시 테두리 전용** 재배선 한 줄. 설치본에서 이 토큰을 쓰는 SEED 부품을 확인했고(아래 「stroke-neutral-weak 영향 부품」) 앱이 쓰는 곳은 `TextField` · `Checkbox` · `FieldButton` 셋뿐이라 부품 범위를 따로 지정하지 않는다(`Accordion` 은 `separated` 만 이 토큰을 쓰는데 앱이 쓰지 않는다). **카드 · 구분선 · 그 밖의 선은 `--op-line` 그대로**(`stroke-neutral-muted` · `-subtle` 행, 위 117). 선 대비: 종이 `#FFFDF8` 위 3.59:1 · 약한 면 `#F4F1EA` 위 3.24:1 = 3:1 충족. **rv-r3-08 의 `palette-gray-400` 결정에는 닿지 않는다** — `stroke` 의미 토큰 하나만 바꾼다. 앞으로 앱에 `separated` Accordion · Radio · SelectBox 등을 더하면 이 토큰을 따라 테두리가 진해지므로 그때 이 줄을 다시 본다 |
| `--seed-color-stroke-neutral-contrast` (h-01, 2026-12-03) | `--op-ink` (#22201C) | **초점 · 켜짐 · 강조 선 전용** 재배선 한 줄. SEED 기본은 `palette-gray-1000`(`rgb(26,28,32)`, 차가운 검정)이라 눈으로는 앱 먹색과 구분되지 않지만 토큰 체계가 어긋나 `--op-ink` 로 맞춘다(review G 묶음 제안 ③). 설치본 `@seed-design/css` 2.9.2 확인 — 이 토큰을 쓰는 레시피: `text-input.css`(outline 초점 안쪽 2px · underline 초점 아래 2px) · `chip.css`(`outlineWeak` 켜짐 안쪽 1px) · `select-box.css`(켜짐 2px 테두리), `base.css` 에서 `palette-gray-1000` 을 가리키는 정의 둘(라이트·다크)이 값을 정한다. 앱 사용처: `src/styles/app.css` `.cell-input` 초점 선 · `TextField` 초점 선 · `ClusterPin` 같은 자리 묶음 바깥 고리 · 이유 칩(`Chip` `outlineWeak`) 켜짐 선. `SelectBox` 는 앱이 쓰지 않는다. 대비(계산): 종이 `#FFFDF8` 위 **16.00:1** · 약한 면 `#F4F1EA` 위 **14.42:1**(SEED 기본 16.78 · 15.12 에서 약 0.7 내림, 둘 다 3:1 을 크게 넘는다). 라이트·다크 선택자 둘 다 같은 값(위험 색 재배선과 같은 방식). 앱 CSS 는 `--op-ink` 를 직접 쓰지 않고 이 SEED 토큰만 쓴다 |
| `--seed-color-bg-neutral-inverted` · `…-pressed` | `--op-ink` | 먹 면(토스트 · 촬영 화면 바탕 · 확대 표시 원). 채운 주 버튼 면이 아니다 |
| `--seed-color-fg-neutral-inverted` | `--op-paper` | 먹 면 위 글자 · 사진 위 글자(종이색) |
| `--seed-color-bg-brand-solid` · `--seed-color-bg-brand-solid-pressed` | `--op-brand` · `--op-brand-pressed` | **brandSolid 면**(주 버튼, 2026-11-08). 설치본 기본은 carrot-600/700(주황)이라 재배선한다 |
| `--seed-color-bg-brand-weak` · `--seed-color-bg-brand-weak-pressed` | `--op-brand-weak` · `--op-brand-weak-pressed` | 브랜드 연한 면 — `brandWeak`·`tone=brand` 부품은 쓰지 않는다(5·7절). 재배선은 SEED 기본 주황이 새지 않게 막는 안전망 |
| `--seed-color-fg-brand` · `--seed-color-fg-brand-contrast` · `--seed-color-stroke-brand-solid` | `--op-brand` · `--op-brand-pressed` · `--op-brand` | 같은 이유의 안전망. 앱 규칙은 브랜드 색 글자 금지(4절)이므로 이 토큰으로 글자를 그리지 않는다. 라이트·다크 모드 선택자 둘 다 같은 값(위험 색 재배선과 같은 방식) |
| `--seed-color-bg-neutral-solid` | `--op-ink` | 진행 바 · 점 · 핀의 채움(먹) |
| `--seed-color-bg-neutral-solid-muted` | `--op-ink-muted` | 평가 칩 · 선택된 칩의 면 |
| `--seed-color-bg-neutral-solid-muted-pressed` | `--op-ink` | 위 면의 눌림 |
| `--seed-color-bg-critical-solid` | `--op-danger` | criticalSolid 면. 한 색(rv-18). 흰 글자 대비 4.5:1 이상 |
| `--seed-color-bg-critical-solid-pressed` | `--op-danger-pressed` | criticalSolid 눌림 |
| `--seed-color-fg-critical` · `--seed-color-stroke-critical-solid` | `--op-danger` | 오류 · 위험 글자 · 아이콘 · 오류 칸 선 한 색 (13-2, Q-008) |
| `--seed-color-palette-gray-200` | `--op-paper-weak-pressed` | 로딩 면: Skeleton 바탕 · ProgressCircle 트랙 (종이 톤, rv-13) |
| `--seed-color-palette-gray-500` | `--op-ink-subtle` | ProgressCircle 도는 호 (rv-13) |
- **`stroke-neutral-weak` 영향 부품 · 선 대비 (pg-01 — 설치본 `@seed-design/css` 2026-12-02 확인: `recipes/text-input.css` · `checkmark.css` · `radiomark.css` · `select-box.css` · `select-trigger.css` · `input-button.css`(SEED `FieldButton` 의 레시피) · `quantity-picker.css` · `attachment-input-*.css` · `accordion.css`(variant `separated` 만))**: 앱이 실제로 쓰는 것은 셋 — ① `TextField`(outline 칸 테두리 1px: 방문 상세 고치기 · 영수증 줄 고치기 이름 칸 · 검색 · 식당 찾기 `ClearableField`) ② `Checkbox`(안 켜진 테두리 1px: `RiskDialog` 의 「기기에서도 지우기」 확인 칸) ③ `FieldButton`(`input-button` 레시피 · 방문 상세 고치기 날짜 `edit-date-input` · 시각 `edit-time-input` 칸 — `src/screens/visit-detail/Editor.tsx`, 평상시 1px 안쪽 선이 이 토큰이라 `TextField` 와 같은 `--op-ink-subtle`; 초점은 SEED 기본 `outline` 2px `--seed-color-stroke-focus-ring` 이고 안쪽 먹 선이 아니다). `Accordion` 은 기본 variant 라 해당 없음(`separated` 를 쓰지 않는다). 나머지(Radio · SelectBox · Select · QuantityPicker · AttachmentInput)는 앱이 쓰지 않으며, 쓰게 되면 같은 선 색이 된다. 평상시 선 색은 `--op-ink-subtle` `#8C857A`(4-1 재배선, 사용자 결정 2026-12-02) — 대비(계산 · WCAG 상대 휘도): 종이 `#FFFDF8` 위 **3.59:1** · 약한 면 `#F4F1EA` 위 **3.24:1** 로 WCAG 1.4.11 비텍스트 3:1 **충족**(이전 `--op-line` 1.50 · 1.36 에서 올림). 선 굵기는 1px 그대로. 초점 · 오류는 그대로다(초점 선 색만 위 재배선으로 SEED 기본에서 `--op-ink` 로 바뀐다): `TextField` · `.cell-input` 초점 **안쪽 2px 먹 선**(`--seed-color-stroke-neutral-contrast` — 4-1 재배선 `--op-ink` `#22201C`(h-01, 2026-12-03), 종이 `#FFFDF8` 위 16.00:1 · 약한 면 `#F4F1EA` 위 14.42:1) · 오류 안쪽 2px 위험색. 평상시(1px · 3.59:1 회색 갈색)와 초점(2px · 16:1 먹)은 굵기가 2배이고 대비가 4배 넘게(3.59 → 16.00) 달라 고르는 순간 선이 뚜렷이 바뀐다. Checkbox 는 켜지면 면이 먹 `--seed-color-bg-neutral-solid` 로 채워진다. 카드 · 구분선 · 버튼 테두리(`neutralOutline`)는 `--op-line` 이라 입력 칸 · 체크박스보다 옅다 — 칸이 장식 선보다 먼저 눈에 들어오게 하는 의도이다.
- **위험 버튼 색 규칙(rv-18)**: `criticalSolid` 는 한 색이다. brand.css 가 위 두 행(`--seed-color-bg-critical-solid` · `-pressed`)을 `:root[data-seed-color-mode]` 로 재배선하고, 라이트·다크 모드 규칙 모두에서 같은 값을 준다(SEED 기본은 모드·눌림에 따라 red-600 `rgb(250,52,44)` / red-700 `rgb(202,29,19)` 로 갈려 3.76:1 이 나온다). 화면 쪽에서 `style` 로 색을 덮지 않는다. 글자는 `fg-critical-contrast`(흰) 그대로.
- **위험 버튼 상호작용(rv-18)**: `criticalSolid` 는 hover 에서 면 색을 바꾸지 않고 `--op-danger` 를 유지한다. `:active`(눌리는 동안)에만 `--op-danger-pressed` 로 바뀐다. (구현 src/styles/app.css 에 이미 있는 처리)
- 로딩 표현은 **Skeleton(`tone=neutral`) · ProgressCircle(`tone=neutral`)** 만 쓴다. `LoadingIndicator` 는 쓰지 않는다(seed-map 은 ProgressCircle). `tone=brand`·`magic`은 푸른/주황 계열이라 쓰지 않는다. 회색 palette 토큰 재배선은 brand.css 한 곳에서만 하고, 같은 palette 를 쓰는 비활성 면(`bg-disabled` 등)도 종이 톤이 되는 것은 의도한 결과다. 물결(shimmer)은 SEED 기본 흰색 반투명을 그대로 둔다.
- **informative 계열은 인주로 재배선하지 않는다(먹/중립)**: `stroke-informative-solid` · `bg-informative-solid`(`-pressed`) · `fg-informative-contrast` 는 재배선 대상에서 뺀다. Callout · Badge 등 SEED 컴포넌트는 `tone: informative` 를 쓰지 않고 `tone: neutral`(종이 톤 면 `--op-paper-weak` + 먹 글씨)로 쓴다. informative 계열은 재배선하지 않는다 — SEED 기본값이 나오므로 쓰지 않는다. 도장(SealStamp · ShareCard · NotificationPreview 안의 도장)은 SEED informative 가 아니라 Custom 부품 안에서 `--op-brand`(테 · 글자) · `--op-brand-weak-pressed`(바탕)을 직접 쓴다. (user-decision 2026-11-03)
- `brandSolid` 면이 `#B93901` 로 나오는지는 P4 가 설치된 SEED 로 다시 확인한다 — `.seed-action-button--variant_brandSolid` 는 `--seed-color-bg-brand-solid`(눌림 `-pressed`)와 흰 글자 `--seed-color-palette-static-white` 를 쓴다(설치본 `recipes/action-button.css` 확인). 값이 다르면 값이 우선이고 보고한다. 먹 면 변수(`bg-neutral-inverted`)는 토스트 · 촬영 화면 바탕에 남는다.
- [25-1] visit-detail 읽기 화면의 도장은 이름 옆 1 + 이력 줄 0(글자) = 합계 1 — 옛 「이력 줄 도장 최대 2」 폐지.
- [26-1] scan 정리 끝 화면(done 계열 6상태)의 도장은 위쪽 결과 그림의 대표 도장(글자 없는 인주) **합계 1**(다시 간 기록 0 이면 0) — 카드에는 도장 없이 글자 「n번째」(26-2).
- 도장 강조는 한 화면 1~2곳. 브랜드 색은 도장 밖 글자에 쓰지 않는다(user-decision 2026-11-03 → 2026-11-08 에 인주와 통합). 도장 안 글자는 도장 바탕(`--op-brand-weak-pressed`) 또는 종이(`--op-paper`) 위, 브랜드 면 위 흰 글자 5.76:1. **브랜드 색 사용처는 셋뿐**: ① 채운 주 버튼(화면당 하나) ② 도장 · 지도 핀 · 그림 속 포인트 한 점(화면 도장 합계 2 이하 — 주 버튼은 이 합계에 세지 않는다) ③ SEED 부품 기본값(위 재배선 표)이 새지 않게 하는 안전망. 선택 칩 · 진행 바 · 토스트 · 타임라인 점은 먹을 유지한다.
- 브랜드 색은 독촉·압박 색이 아니다(위 「금지」). **「확인 필요」 안내 상자에는 쓰지 않는다** (7). 위험(`--op-danger`)과 섞어 쓰지 않는다 — 한 항목에서 오류는 위험 색, 행동은 브랜드 색으로 가른다.
- 사진 위 글자: 사진 아래쪽 스크림(`--seed-color-palette-static-black-alpha-900` → `…-300` → 투명) 위에서 `--seed-color-fg-neutral-inverted`(종이색). 뒤로 가기 같은 사진 위 아이콘은 반투명 어두운 원 바탕(`…-alpha-700`).

### 4-2. 카카오 로그인 버튼 색 — 재개 (백엔드 1단계 · 2026-11-21, 이전 폐지(quality-r1 Q-023)를 되돌린다)
> 이력: 웹 배포 라운드에는 로그인이 「준비중」이라 카카오 노랑을 닫았다(Q-023). 1단계에서 카카오 로그인이 실제 동작하므로(결정 2026-11-21 — 1차는 카카오 하나) 공식 버튼 규격을 다시 연다. `SocialLoginButton` 은 폐지하고 `KakaoLoginButton`(Custom, 17-1)으로 대체한다. Apple · Google 버튼은 두지 않는다(추후 고려 — 구조는 막지 않는다: 그때 공급자별 가이드대로 Custom 부품을 따로 더한다).

**원시값 4개 — `src/styles/brand.css` 에 정의** (앱에서 hex 는 이 파일의 `--op-…` 정의 값 자리에만 — 4-1 규칙 그대로)
| 변수 | 값 | 역할 | 비고 |
|---|---|---|---|
| `--op-kakao-yellow` | #FEE500 | 버튼 면 | 카카오 공식 노랑 — **공식 가이드 확인 필요** |
| `--op-kakao-yellow-pressed` | #F0D800 | 버튼 눌림 면 · 파생 | 공식 가이드에 눌림 값이 없어 한 단계 어둡게 파생(5% 안팎). 라벨 대비 11.1:1. **공식 가이드 확인 필요** |
| `--op-kakao-label` | #262200 | 라벨 글자 | 검정 85% 를 노랑 면 위에 합성한 6자리 값(알파 hex 금지 — 4-1). 노랑 면 위 12.5:1 · 눌림 면 위 11.1:1. **공식 가이드 확인 필요**(글자 검정 85%) |
| `--op-kakao-symbol` | #000000 | 말풍선 심볼 색 | 공식 리소스를 `<img>` 로 쓰면 파일 자체 색이 나와 이 변수는 안 쓰이고, 심볼을 인라인 SVG 로 넣을 때만 `fill` 로 쓴다 |
- **재배선하지 않는다** — SEED 의미 토큰(`--seed-color-…`)에 꽂지 않는다. `KakaoLoginButton` 부품 안에서만 `var(--op-kakao-…)` 로 쓴다(`--op-paper-strong` 과 같은 방식 — 앱 전체 톤이 바뀌는 부작용 없음).
- stack.json `projectVars` 에 네 줄을 더한다(구현자, 17-1 끝 「구현자 메모」): `"--op-kakao-yellow"` · `"--op-kakao-yellow-pressed"` · `"--op-kakao-label"` · `"--op-kakao-symbol"` 모두 `"src/styles/brand.css"`.
- 공식 가이드 수치(**아는 범위 — 사용자가 카카오 디자인 가이드 원문과 대조 필요**): 노랑 `#FEE500` · 말풍선 심볼 검정 · 글자 검정 85% · 모서리 반경 12px(`--seed-radius-r3` = 12px 와 일치) · 버튼에 테두리 · 그림자를 더하지 않는다 · 라벨 「카카오 로그인」 계열. 높이 · 심볼 크기 · 심볼 ↔ 글자 간격은 가이드의 이미지 버튼 규격(가로 · 세로 비율)을 따르며, 앱은 CSS 버튼으로 만들기 때문에 `--seed-dimension-x13`(52) · 심볼 `--seed-dimension-x6`(24)로 둔 것이 **확인 대상**이다(17-1).

## 5. 모서리 · 그림자
**채운·윤곽 `ActionButton` 은 어디서나(창·시트·하단 바 포함) `--seed-radius-r1` 한 값**(Q-059, 13-3). 썸네일 `--seed-radius-r2` · 카드·입력·안내 상자 `--seed-radius-r3` · 큰 사진·모달 `--seed-radius-r4` · 시트 위 모서리 `--seed-radius-r6` · 칩·핸들·진행 바 `--seed-radius-full`. 그림자는 떠 있는 버튼에만 `--seed-shadow-s1` (SEED 컴포넌트 기본이면 따른다).

## 6. 모션 체계 (quality-r2 — 이 절이 앱 모션의 SSOT)
> 목적: 서비스가 살아 있는 느낌. **꾸밈 모션은 넣지 않는다** — 모든 움직임은 「무엇이 바뀌었나 · 어디로 갔나 · 눌렸나 · 기다리는 중인가」 중 하나를 알린다. 값은 설치본(`@seed-design/css` 2.9.2 `all.css` 의 `--seed-duration-*` · `--seed-timing-function-*`)에서 확인한 것만 쓴다. SEED 부품(시트 · 확인 창 · 토스트 · 버튼 · 칩)은 **기본 모션을 그대로** 두고 표에 「SEED 값」으로 올린다. 직접 두는 모션은 아래 단계 밖의 시간을 쓰지 않는다. 근거: `quality-r2` 모션 체계 제안(M1 · M2 검수) · 사용자 결정 2026-11-08(decisions.md 「모션 체계」) · ds-spec.

### 6-1. 시간 단계 (SEED 길이 토큰 — 설치본 값 확인)
| 단계 | 토큰 | 값 | 쓰는 곳 |
|---|---|---|---|
| 즉시 | `--seed-duration-d1` | 50ms | 눌림 바탕이 켜지는 시간 |
| 짧게 | `--seed-duration-d2` | 100ms | 상단 구분선 · 목록 항목 나감 투명도 · 겹침 화면 교체 간격 · 토스트 사라짐(SEED) · 확인 창 닫힘(SEED) · 확인 창 어둠(SEED) · 움직임 줄이기의 투명도 대체 |
| 작은 요소 | `--seed-duration-d3` | 150ms | 토스트 나타남(SEED) · 같은 화면 크로스페이드 · 본문 · 사진 나타남 · 눌림 복귀(SEED `--seed-duration-color-transition` · `--seed-duration-pressed-scale` 가 이 값) · 바꿔치기 전환 · 상단 바 제목 나타남 · 지도 핀 커짐 |
| 창 · 닫힘 | `--seed-duration-d4` | 200ms | **돌아가기 전환** · 시트 닫힘(SEED) · 확인 창 열림(SEED) · 목록 펼침 · 접힘 · 하단 바 높이 변화 · 알림 카드 펼침 · 로딩 뼈대 보이기 전 기다림 |
| 들어옴 | `--seed-duration-d5` | 250ms | **들어가기 전환** · 쪽 넘김 · 로딩 → 결과 공유 요소 · 도장 찍힘(그림 안) |
| 큰 면 | `--seed-duration-d6` | 300ms | 시트 열림(SEED) · 뼈대 최소 표시 · 진행 100% 머묾 |
- 닫힘은 열림보다 빠르다: 시트 300/200 · 확인 창 200/100 · 토스트 150/100(모두 SEED) · 화면 전환 250/200. 직접 두는 모션도 이 원칙을 지킨다.
- SEED 가 자기 값을 가진 반복(Skeleton 빛 띠 1.5s · ProgressCircle 회전 1.2s)은 SEED 값 그대로이고(고치지 않는다), 앱이 직접 두는 반복(스캔선)은 ProgressCircle 과 같은 한 주기 1.2s 를 넘지 않는다(6-12).
- **확인 창**: 창 열림 200 인데 어둠은 100(SEED)이라 어둠이 먼저 다 깔린다 — SEED 값이라 그대로 두고 결함으로 보지 않는다.

### 6-2. 이징 (SEED 이징 토큰 — 설치본 값 확인)
| 상황 | 토큰 | 값 |
|---|---|---|
| 들어옴 — 화면 · 겹침 · 목록 항목 · 토스트 · 쪽 | `--seed-timing-function-enter` | cubic-bezier(0, 0, .15, 1) 감속 |
| 나감 — 돌아가기 · 닫힘 · 항목 접힘 · 하단 바 줄어듦 | `--seed-timing-function-exit` | cubic-bezier(.35, 0, 1, 1) 가속 |
| 제자리 변화 — 색 · 크로스페이드 · 눌림 복귀 · 상단 바 교차 · 스캔선 왕복 | `--seed-timing-function-easing` | cubic-bezier(.35, 0, .35, 1) |
| 로딩 → 결과 공유 요소 · SEED 시트 열림 | `--seed-timing-function-enter-expressive` | cubic-bezier(.03, .4, .1, 1) |
| 진행 막대 차오름 | `--seed-timing-function-linear` | 직선 |
| 눌림 크기 줄임(SEED 버튼 · 칩) | `--seed-timing-function-pressed-scale` | cubic-bezier(0, 0, .15, 1) — SEED 값 |
- CSS 키워드(`ease`, `ease-in-out` 등)와 직접 쓴 cubic-bezier 는 쓰지 않는다 — 위 토큰만.

### 6-3. 용도별 배정 (시간 · 이징 한 장)
| 용도 | 시간 | 이징 | 비고 (SEED 값 표시) |
|---|---|---|---|
| **눌림** 바탕 켜짐 | d1 | `enter` | 눌린 순간(`:active` · `[data-active]`) 즉시 — 6-10 |
| 눌림 복귀 | d3 | `easing` | SEED 값(`color-transition`) |
| **작은 요소** — 크로스페이드 · 본문/사진 나타남 · 핀 커짐 · 바 제목 | d3 | `easing` (나타남은 `enter`) | 투명도 · 색 중심. 이동은 `--seed-dimension-x1`~`x2` 이하 |
| **창 / 닫힘** — 돌아가기 · 목록 접힘 · 하단 바 높이 | d4 | `exit` | 열림은 같은 시간 `enter` |
| 확인 창 | 열림 d4 · 닫힘 d2 · 어둠 d2 | `enter-expressive`(열림) · `exit` | SEED 값 |
| **전환 / 시트** — 들어가기 | d5 | `enter` | 6-4 |
| 시트 | 열림 d6 · 닫힘 d4 · 어둠 같은 시간 | `enter-expressive`(열림) · `exit` | SEED 값. 어둠 `enter` / `exit` |
| **토스트** | 나타남 d3 · 사라짐 d2 | `enter` · `exit` | SEED 값 — 13-4(예전 d4 는 고쳤다: SEED 150 으로 통일) |
| **사진 자리 펼침 · 접힘** (visit-detail, 17-6 ⑤) | 펼침: 접힌 줄 투명도 d2 → 높이 d5 · 사진 투명도 d3 · 상단 바 ③→① d3 / 접힘: 사진 투명도 d2 + 높이 d4 → 접힌 줄 d3 | `exit` → `enter` / `exit` → `easing` | 한 동작에 움직이는 덩어리는 사진 높이 하나. 합계 350ms(펼침) · 토스트는 끝 + 약 100ms |

### 6-4. 화면 전환 두 가지 (+ 바꿔치기)
화면 id 가 바뀌는 이동은 **이력 동작이 종류를 정한다** — 이력에 새 칸이 쌓이면 들어가기, 이력을 뒤로 감으면 돌아가기, 칸을 바꿔 끼우면(replace) 바꿔치기. 그래서 화면 전환이 뒤로 가기가 가는 곳과 늘 맞는다.
| 종류 | 언제 | 움직임 | 시간 · 이징 |
|---|---|---|---|
| ① 들어가기 | 이력이 쌓이는 이동 — 기록함 → 방문 상세 · 지도 · 검색 · 설정 · 근처 · 식당 상세 · 고치기 · 영수증 · 등록 확인 / 영수증 촬영 default → camera → camera-review | 새 화면이 오른쪽에서 밀려 들어오고, 앞 화면은 왼쪽으로 **화면 폭의 1/4** 밀리며 어두워진다(어둠 `--seed-color-bg-overlay-muted`, 같은 시간에 0 → 1) | **d5 250ms · `enter`** |
| ② 돌아가기 | `<` · 브라우저/제스처 뒤로 · `camera-close` · `retake-photo` | ①의 정확한 반대 방향(앞 화면이 오른쪽으로 나가고 아래 화면이 왼쪽에서 제자리로 돌아오며 밝아진다) | **d4 200ms · `exit`** — 닫힘이 열림보다 빠르다 |
| ③ 바꿔치기 | 같은 위계로 칸을 바꿔 끼움(replace) — 등록 확인 → 방문 상세(저장 뒤 도착) · 영수증 결과에서 방문 고르기/붙인 뒤 도착 · camera → camera-unavailable · 「이 사진 쓰기」 → loading | 이동 없이 새 화면이 투명도로 나타나며 앞 화면이 같은 시간에 사라짐(크로스페이드) | **d3 150ms · `easing`** |
- **저장 뒤 도착**(영수증 결과 → 방문 상세, 등록 확인 → 방문 상세, 영수증 붙이기 뒤): 이력 동작을 따른다. 등록 확인은 방문 상세로 replace(Q-045) → 바꿔치기. 방문 상세에서 시작한 영수증(result-for-visit)이 붙인 뒤 방문 상세로 돌아오면 이력을 감으므로 돌아가기. 새 칸이 쌓이면 들어가기. 코드는 라우터 액션(PUSH · POP · REPLACE)을 `data-nav="push|pop|replace"` 로 전환 직전에 `<html>` 에 단다.
- **영수증 촬영 단계**: default → camera → camera-review 는 들어가기, 되돌아오는 것(`<` · 닫기 · 다시 찍기)은 돌아가기, 실패한 camera 를 unavailable 로 replace 하는 것과 「이 사진 쓰기」 → loading 은 바꿔치기. 셔터 → camera-review 는 6-13 순서(번쩍임이 끝난 뒤 들어가기).
- **구현 권장**: View Transition API(`document.startViewTransition`) — 전환 직전에 위 `data-nav` 값을 정하고 `::view-transition-old(root)` · `::view-transition-new(root)` 에 위 움직임을 건다. 상단 고정 바 · 하단 고정 바는 화면과 함께 움직이지 않는다(home 하단 바의 스크롤 숨김은 화면 전환이 아니라 28절의 별개 이동)(각자 같은 모양이라 바뀌지 않는 부분은 제자리 — `view-transition-name` 을 따로 준다).
- **상단 바 이름(`vt-top-bar`)은 떠나는 바와 도착하는 바가 같은 종류일 때만 붙인다**(rv-r2-46). 종류는 상단 바 variant + 검색 칸 유무로 가른다. **검색 화면의 도착 바(검색 칸 바)는 제자리에 두지 않는다** — 기록함 바(로고 · 아이콘 줄)와 검색 칸 바는 종류가 달라 이름을 붙이지 않고, 본문과 함께 움직인다(들어가기 · 돌아가기 모두). 바 안 모양이 다른데 한 덩어리로 겹쳐 바뀌는 잔상(rv-r2-46)이 제자리 이득보다 크다. 설정 · 방문 상세 · 지도처럼 같은 종류 바끼리의 이동은 그대로 제자리다. 근거 usability:예측가능성 · rv-r2-29 · rv-r2-46
- **지원하지 않는 브라우저**(`document.startViewTransition` 이 없음): 이동 없이 새 화면이 **d3 150ms `easing` 투명도**로 나타나는 한 가지로 대체한다(방향 신호는 잃어도 화면이 갑자기 갈아 그려지지 않는다). 기능은 막지 않는다. 움직임 줄이기 설정(6-14)도 같은 대체를 쓴다(d2).
- **겹침 화면과 섞지 않는다**: 시트 · 확인 창 · 토스트는 6-5 이고 화면 전환 ①②③ 에 넣지 않는다.
- **전환 중 데이터**: 응답은 전환이 도는 동안 도착하게 둔다(6-6) — 전환이 끝났는데 뼈대가 번쩍이는 일이 없게. 뒤로 가기(②)는 앞 화면을 다시 불러오지 않고 이전 값으로 그린 뒤 백그라운드에서 갱신한다(6-7).

### 6-5. 겹침 화면 — 시트 · 확인 창 · 토스트 · 로그인
| 대상 | 열림 | 닫힘 | 어둠 | 비고 |
|---|---|---|---|---|
| 바텀 시트(더 보기 · 고르기 · 올리기 · 로그인) | d6 · `enter-expressive` (SEED) | d4 · `exit` (SEED) | 같은 시간 · 상단 고정 바까지 덮음 | 아래에서 올라온다 |
| **지도 핀 미리보기 시트** | d6 (SEED) | d4 (SEED) | **어둠 없음(비모달)** — `BottomSheetBackdrop` 을 그리지 않는다 | 고른 핀이 커지는 변화(d3 · `enter`)와 선택 그림자가 어둠에 묻히지 않게(Q2-013 · ref:naver · ref:walkon). 지도의 빈 곳이나 다른 핀을 누르면 시트가 닫히거나 바뀐다 |
| 확인 창 | d4 · `enter-expressive` (SEED) | d2 · `exit` (SEED) | d2 (SEED) | 6-1 끝의 어둠 먼저 깔림은 SEED 값 |
| 날짜 · 시각 시트(`date-sheet` · `time-sheet`, 고치기) | 바텀 시트와 같음 — d6 · `enter-expressive` | d4 · `exit` | 같은 시간 | 13-8. 확인 뒤 값 반영 → 닫힘 순서 |
| 결과 토스트 | d3 · `enter` — 아래에서 `--seed-dimension-x2` 올라오며 (SEED 150) | d2 · `exit` 투명도 (SEED 100) | 없음 | 13-4 |
- **로그인 시트는 화면 전환이 아니라 모달 라우트**: 주소가 바뀌어도 뒤 화면(설정)을 그대로 두고 시트만 올린다 — 뒤 설정은 **다시 불러오지도 다시 그리지도 않고** 상단 바(ScreenTopBar)가 그대로 서 있다. 닫기(닫기 · 어둠 누르기 · 끌기 · `Esc` · 브라우저 뒤로 가기)는 모두 같게 **시트 닫힘(d4)이 끝난 뒤** 주소 칸을 걷어 낸다. 시트 안 약관 링크의 문서 화면은 시트 위가 아니라 들어가기(①)로 그 위에 쌓이고, 뒤로 가면 시트가 열린 설정이 보인다. 근거: ref:seukku(ux-13) · Q2-003.
- **겹침 화면 바꿔 띄우기**(더 보기 시트 → 지우기 확인 창): 앞 겹침이 반쯤 내려간 뒤(**d2 100ms** 지난 뒤) 다음 것을 띄운다. **어둠은 한 겹으로 이어 쓴다** — 시트의 어둠을 끄지 않고 새 창이 그 어둠을 이어받아(새 창의 어둠 나타남 모션을 건너뜀) 껐다 켜지 않는다. 내려가는 시트와 올라오는 창은 위아래로 동시에 움직이지 않는다. **적용 자리 셋**: ① 더 보기 시트 → 지우기 확인 창 ② 더 보기 시트 → 사진 안내 시트(`photo-device-only-sheet`, 바꾸기 · 17-11 ②) ③ 홈의 「무엇으로 남길까요」 시트(`upload-sheet`) → 위치 안내 시트(`photo-location-sheet`, 30-8) — 안내 시트를 닫으면 홈이다(앞 시트로 돌아가지 않는다). **⑥ measure(측정 기준)**: 전환 시작부터 새 겹침이 다 서기까지 어둠 요소 투명도를 프레임마다 읽어 **최소값 = 정지값**(전환 중 내내 같은 값, 꺼졌다 켜지는 구간 없음)이고, 전환 중 어둠 요소(`BottomSheetBackdrop` · 확인 창 어둠)가 **동시에 보이는 개수는 1**(사라졌다 새로 생기지 않음). 위 둘 중 하나라도 어긋나면 FAIL. 구현 방법은 메모: 공용 어둠 한 겹을 남겨 두고 앞 시트 본체만 내리는 식 등(prototype-builder 가 고른다). **사용자 확인 필요**: SEED `BottomSheet` · `AlertDialog` 가 각자 기본 어둠(열림 시 나타남 · 닫힘 시 사라짐)을 갖고 있어 한 겹 이어 쓰려면 새 쪽의 어둠 나타남 모션을 건너뛰고 앞 쪽의 어둠 사라짐을 막아야 한다 — 이 맞춤 방식(공용 어둠 · 모션 건너뜀)이 SEED 기본 어둠과 어긋나도 괜찮은지 확인. 근거: Q2-012 · user-decision 2026-12-05.
- **확인 창 위 토스트 층**: 13-4b.

### 6-6. 로딩 표시 규칙
| 규칙 | 값 |
|---|---|
| 뼈대를 보이기 전 기다림 | **200ms(d4)** — 응답이 이 안에 오면 뼈대를 보이지 않고 앞 화면(전환 중이면 도착 화면의 종이 바탕 + 상단 바 실물)을 유지한다. 처음 받는 본문은 뼈대를 보였든 아니든 **d3 150ms 투명도(`easing`)로 나타난다** — 200ms 안에 와서 뼈대가 한 번도 안 보인 경우도 같다(뒤로 가기 등 이미 있는 값으로 그리는 화면은 페이드 없이 바로, 6-7) |
| 뼈대 최소 표시 | 한 번 보이면 **300ms(d6)** 이상 — 뼈대 깜빡임 방지 |
| 뼈대 → 본문 | **d3 150ms 투명도(`easing`)** 로 바꾼다. 뼈대와 본문의 자리가 같아 밀림이 없다 |
| 뼈대 모양 | 실제 행 · 구역과 **같은 열 폭 · 높이**. 화면 머리 · 상단 바 · 하단 바 · 고정 글은 로딩에도 실물(13-7 Skeleton 일치). 화면별 필수 칸은 13-7 |
| 사진 · 그림 | 자리를 먼저 깐다: 그림 칸 바탕 `--seed-color-bg-neutral-weak` → 다 받아지면 **d3 150ms 투명도**로 나타남. 한 장씩 툭툭 나타나지 않게 한 줄의 썸네일은 같은 자리 바탕을 먼저 깔아 둔다 |
| 첫 화면 | `html` · `body` 바탕을 `--seed-color-bg-layer-default`(종이)로 앱의 정적 CSS 맨 앞에서 건다 — 흰 → 종이색 번쩍임을 없앤다(JS 가 CSS 를 넣는 구성이면 `index.html` `<head>` 에서 브랜드 CSS 를 먼저 불러온다) |
| 빈 화면 대기 | 검색처럼 아래가 빈 채 기다리지 않는다 — 앞 화면 유지 또는 같은 뼈대 |
- 근거: ux-auditor M1-002 · M1-003 · M2-014 · usability:변화제시성 · Q2-001.

### 6-7. 제자리 갱신 — 다시 불러오지 않고 바뀐 칸만
1. **뼈대는 처음 불러올 때만** 보인다. 같은 화면에서 다시 받을 때(평가 · 식당 없이 두기 · 되돌리기 · 저장 뒤 갱신 · 뒤로 가기로 돌아옴)는 지금 화면을 그대로 두고(이전 값 유지 · 백그라운드 갱신) 바뀐 칸만 고친다. 상태를 `loading` 으로 되돌리지 않는다.
2. **선택류**(평가 칩 등)는 누르는 즉시 반영하고(낙관적 갱신) 저장에 실패하면 이전 값으로 되돌리며 토스트로 알린다.
3. 바뀐 덩어리만 **크로스페이드 d3 150ms · `easing`**. 하단 바 높이 변화는 **d4 200ms · `exit`** 로 접는다.
4. **되돌리기**: 토스트를 먼저 내리고(d2 100ms) **그 뒤** 상태를 바꾼다 — 사라지는 토스트가 새로 생긴 버튼을 덮지 않게. 되돌린 결과가 화면에 보이면 「되돌렸어요」 토스트를 띄우지 않는 13-4 규칙은 그대로.
5. 움직임 줄이기(6-14)에서도 **뼈대 깜빡임이 없어야 한다** — 이 규칙의 핵심은 움직임이 아니라 다시 불러오기 금지다.

### 6-8. 목록 항목 들어옴 · 나감 (고치기의 메뉴 줄)
| | 움직임 | 시간 · 이징 | 함께 할 일 |
|---|---|---|---|
| 들어옴(`edit-line-add`) | 투명도 + 높이 펼침 | **d4 200ms · `enter`** | 하단 바에 가려지지 않게 새 줄을 화면 안으로 스크롤(**d5 250ms**, 바 높이 + `--seed-dimension-x3` 위에서 멈춤) · **새 줄 이름 칸에 초점** |
| 나감(`edit-line-delete`) | 투명도(**d2 100ms**) → 높이 접힘(**d4 200ms · `exit`**), 아래 줄은 접힘을 따라 올라온다 | `exit` | **접히는 동안(d4 + d1 = 250ms) 그 자리 누름을 받지 않는다** · 초점은 **다음 줄 이름 칸**(없으면 「메뉴 더하기」) · **되돌리기 토스트**(아래) |
- **줄 지우기 되돌리기**: 줄을 지우면 결과 토스트(13-4, 되돌리기 있음 6초) 「메뉴 1줄을 지웠어요」 취지가 선다. 되돌리기를 누르면 토스트를 먼저 내리고(6-7 ④) 줄이 **같은 자리**로 펼쳐지며 돌아온다(들어옴과 같은 모션). 아직 저장 전 고치기라 기록 자체는 바뀌지 않는다. 겹침 토스트 id `edit-line-removed-toast`, 되돌리기 `result-toast-undo`, 문구 키 `screens.visit-detail.editing.edit-line-removed-toast` (ux-writer).
- 누름 막기 · 초점 이동 · 되돌리기는 움직임이 아니라 **동작 보조**라 움직임 줄이기에서도 유지한다.

### 6-9. 상단 바 전환 (Q2-007 — 13-14 의 「즉시」를 대신한다)
- 상단 바의 바탕 · 구분선 · 제목은 스크롤 위치에 맞춰 바뀌며, 모두 이 절의 시간 · 이징을 따른다. 상태 정의는 13-14.
| 바뀜 | 움직임 | 시간 · 이징 |
|---|---|---|
| 구분선(기록함 등 사진 없는 상단) | 스크롤 > 0 이 되면 선 색이 `--seed-color-bg-transparent` → `--seed-color-stroke-neutral-muted` (선 자리 1px 는 늘 있다) | **d2 100ms · `easing`** |
| **사진 상세의 바탕 전환** (visit-detail · place-detail) | 사진 아랫면이 상단 아랫면에 닿기까지의 마지막 `--seed-dimension-x14` 구간(스크롤 연동)에서 종이 바탕 투명도 0 → 1 · 원형 바탕 1 → 0 · 아이콘이 가로로 `--seed-dimension-x2`(8) 옮겨 감(뒤로: 오른쪽 → 왼쪽, 더 보기: 왼쪽 → 오른쪽) | 스크롤 진행에 비례(시간 아님). 스크롤 연동이 어려우면 같은 세 변화를 **d3 150ms · `easing`** 교차 전환으로 대신하되 시작 시점은 같다(사진이 바 아래로 들어가기 **전**) |
| **바 제목 나타남** (4번째 상태 · 설정 · 문서 화면) | 투명도 0 → 1 + 아래에서 `--seed-dimension-x1` 올라옴. 사라질 때는 반대 | **d3 150ms · `easing`** |
- 시점은 **글이 투명 바 뒤로 비치기 전**이다 — 사진 상세는 사진이 바 아래로 들어가기 전에 바탕 전환이 끝난다. 바 제목은 아래 「감시 기준」 에서 정한 순간에 시작한다.
- **감시 기준은 글자 요소다.** 큰 제목 · 식당 이름 줄을 감싼 div 의 아랫면이 아니라 **글자를 그리는 요소(Text)의 아랫면**을 `IntersectionObserver` 로 본다 — 큰 제목도 바 제목도 없는 구간이 생기지 않는다. 그 요소의 아랫면이 상단 아랫면에서 `--seed-dimension-x2` 아래에 닿는 순간 바 제목이 올라오기 시작한다(큰 제목이 아직 일부 보이는 동안 바 제목이 이어받는다).
- 움직임 줄이기: 이동(아이콘 가로 이동 · 제목 올라옴) 없이 투명도만 **d2 100ms**. 구분선은 즉시.

### 6-10. 눌림 시간표 (SEED 버튼 · 칩과 앱 클래스를 하나로)
| 항목 | 규칙 |
|---|---|
| 눌린 순간 | 눌림 바탕이 **d1 50ms · `enter`** 로 켜진다(눌림 상태 `:active` · SEED 의 `[data-active]`). SEED 기본은 눌림에도 복귀와 같은 `color-transition`(d3)이라 느리게 켜진다 — 앱 CSS 에서 눌린 상태일 때만 `transition-duration` 을 `--seed-duration-d1` 로 덮는다 |
| 뗀 뒤 복귀 | **d3 150ms · `easing`** (SEED 값 그대로) |
| 종이 바탕 위 투명 부품(outline 칩 · 아이콘 버튼 · 텍스트 버튼 `ghost`) | 눌림 바탕 `--seed-color-bg-neutral-weak-pressed`(= `--op-paper-weak-pressed`, 종이 위에서 눈에 보이는 한 단계 진한 값). SEED 기본 `bg-transparent-pressed` 는 종이 위에서 안 보이므로 이 부품들은 앱 CSS 에서 이 토큰으로 덮는다 |
| 크기 줄임 | **SEED 버튼 · 칩에만**(SEED 값 유지, `--seed-duration-pressed-scale` d3 · `pressed-scale`). 행 · 카드는 바탕만 바뀐다 |
| 앱 클래스 | `.press` · `.row-press` · `.social-login` · `.notif-toggle` 도 위와 같은 시간표(켜짐 d1 · 복귀 d3 · `easing`) |
| 누른 결과 | 시트 열기 등 누른 결과는 **다음 프레임에 바로 시작**한다(기록함 「올리기」가 눌린 뒤 100ms 넘게 변화가 없던 지연의 원인을 찾아 없앤다) |
| 움직임 줄이기 | 바탕 색만, 즉시(전환 없음) |

### 6-11. 순서 규칙 (한 동작에 움직이는 덩어리는 하나)
1. **전환 → 내용 → 결과 토스트**: 화면을 옮긴 뒤 띄우는 결과 토스트는 도착 화면 본문이 그려진 다음(**전환 끝 + 약 100ms**, 뼈대가 있었다면 뼈대 → 본문 교체 뒤)에 나타난다. 도착 화면보다 먼저 뜨지 않는다.
2. **하단 바 배치 → 토스트**: 토스트는 하단 바 배치가 끝난 다음 프레임에 띄운다. 토스트가 떠 있는 동안 스낵바 영역(`bottom`)에 전환을 걸지 않는다 — 바 높이 변화는 토스트가 없을 때만 따라간다. 자리 잡은 뒤 다시 움직이지 않는다.
3. **토스트 내림 → 상태 교체**(되돌리기): 6-7 ④.
4. **겹침 화면 교체**: 앞 겹침이 반쯤 내려간 뒤(d2) 다음 것, 어둠은 한 겹(6-5).
5. **진행 100% 머묾 → 완료 화면**: 6-12.
6. **도장 → 토스트**: 첫 기록 도장(d5)이 끝난 뒤 토스트(13-4c 354행 그대로). 토스트가 우선이면 도장은 정지 그림.
7. 토스트는 방금 바뀐 내용을 덮지 않는다 — 덮을 자리면 바뀐 곳이 보이게 스크롤하거나(**d5 250ms**) 토스트를 낮춘다(13-4).
8. **셔터 → 번쩍임 → 확인 화면**(6-13).
9. **접힌 줄 퇴장 → 사진 펼침 → 결과 토스트**(사진을 넣은 직후, 17-6 ⑤): 글이 먼저 사라진 뒤(d2) 사진이 펼쳐지고(d5), 토스트는 펼침 끝 + 약 100ms 에. 되돌리기는 토스트 내림(d2) → 접힘(d4) → 접힌 줄 나타남(d3).
10. **정리 끝(scan.done 계열, 26-4)**: 숫자 세기 끝(진행 100% 머묾 d6 → done 교체 d3) → 카드 올라옴(i × d1 · 각 d3 · 상한 4) → 대표 도장 쿵(올라옴 끝 + d2 · d5) → 토스트(쿵 끝 + 약 100ms). 방문 상세의 도장 쿵은 대표보다 작고 짧다(26-5).

### 6-12. 그림 파일 안 움직임 · 쪽 넘김 · 로딩 → 결과 · 진행 표시
**그림 파일 안 움직임을 체계에 넣는다**(파일 안 CSS 는 `var(--seed-…)` 를 못 받으므로 시간은 같은 단계의 ms 값, 이징은 `ease-out` 이 아니라 같은 곡선 값을 쓴다 — 어느 단계인지 이 표가 정본):
| 그림 | 움직임 | 단계 | 움직임 줄이기 |
|---|---|---|---|
| 첫 기록 도장 `visit-detail-first-saved-first-record-stamp.svg`(14-2 19행) | 위에서 `x2`(8) · 1.25배에서 찍힘 1회 | **d5 250ms · `enter`**(그림 안) | 찍힌 정지 그림 |
| 스캔 완료 도장 인라인 인장(5행 · 26-1) | [26-4 개정] 지연 **카드 올라옴 끝 + d2** 뒤 도장 **d5 250ms · `enter`** + 번짐 1회(옛 고정 d4 지연 폐기) | (올라옴 끝 + d2) + d5 | 찍힌 정지 그림 |
| 위치 묻기 `nearby-ask-location-radar-bowl-pins.svg`(13행) | 동심원이 안에서 바깥으로 퍼짐 **1회**(겹마다 **d2 100ms** 간격, 겹당 **d6 300ms · `enter`**) 뒤 정지. **반복하지 않는다** — 반복은 기다리는 중(loading)에만 허용한다 | d6 | 정지(퍼진 모습) |
| 스캔 읽는 중 `scan-loading-photo-scan.svg`(3행) | 스캔선이 위 → 아래로 지나가며 카드 한 장이 같이 넘어감 — **주기 1.2s 하나**로 통일(3.6s 주기는 쓰지 않는다), 반복 | 1.2s(ProgressCircle 주기와 같음) · `easing` | 정지(스캔선 중간 · 썸네일 1칸 찬 모습) |
| 영수증 스캔선(CSS `.scanline`, receipt.loading) | 6% → 92% **왕복 1.2s**, 반복 | 1.2s · `easing`(키워드 `ease-in-out` 대신 토큰) | 6-14 |
- **스캔선 모양(Q2-014)**: 선 `--seed-color-fg-neutral`(먹) 두께 `--seed-dimension-x1` 에 **바깥 `--seed-dimension-x0_5` 두께의 종이색 테두리**(`--seed-color-bg-layer-default`)를 더해 어두운 사진 위에서도 보이게 한다. 시간 · 이징은 위 값 그대로.
- **쪽 넘김(온보딩 다음/이전)**: 새 쪽이 오른쪽에서 `--seed-dimension-x6`(24) 들어오며 투명도 0 → 1(**d5 250ms · `enter`**), 이전 쪽은 **d3 150ms** 투명도로 나간다. 다음 쪽 그림을 미리 받아 둔다(빈칸 · 반쪽 그리기 금지). 움직임 줄이기: 이동 없이 투명도 **d2**. [QA 2026-12-05 · 23-5] 위는 **버튼 · 점**으로 넘길 때의 값이다 — 앞 쪽(「이전」 · 앞 점)으로 갈 때는 새 쪽이 왼쪽에서 들어오고, **밀기**(손 따라 이동 · 놓으면 넘어감)가 더해진다.
- **그림 나타남**: 6-6 「사진 · 그림」. 알림 카드를 펼칠 때 처음 받는 아이콘(평가 버튼 아이콘)은 **접힌 상태에서 미리 받는다**. 알림 카드 펼침 자체는 **d4 200ms · `enter`**(지금 값 유지).
- **로딩 → 결과(영수증 읽기)**: 읽는 중 사진이 결과의 썸네일 자리로 줄어들며 옮겨 간다(공유 요소 **d5 250ms · `enter-expressive`**), 이어서 결과 표가 투명도 0 → 1 + `--seed-dimension-x2` 위로 **d3 150ms · `enter`**. 공유 요소가 어려우면 결과 영역만 d3 투명도.
- **진행 표시(사진 정리 진행 막대)**: 막대 폭 전환 시간을 **다시 받는 간격과 같게**(지금 700ms 간격이면 700ms) · `--seed-timing-function-linear` 로 해서 끊김 없이 차오르게 한다(0.2초 움직이고 0.5초 서는 걸음을 없앤다). 퍼센트 숫자도 같은 간격으로 건너뛰지 않고 막대와 함께 오른다. 완료 응답이 오면 막대를 100% 로 채우고 **d6 300ms 머문 뒤** 완료 화면으로 바꾼다(교체는 d3 투명도). 움직임 줄이기: 막대 폭 즉시 · 완료 교체 즉시(머묾은 유지).

### 6-13. 영수증 촬영 화면 — 셔터 · 프레임 안내 (F-REC)
| 움직임 | 규칙 | 시간 · 이징 |
|---|---|---|
| 셔터 눌림 | 안쪽 원이 `0.9` 배로 줄었다가 돌아온다(SEED 버튼 눌림 크기 줄임과 같은 문법) | 줄임 **d1**(`pressed-scale`) · 복귀 **d3**(`easing`) |
| 찍힘 표시 | 영상이 그 프레임에서 멈추고(정지 프레임) 영상 위에 **종이색 면**(`--seed-color-bg-layer-default`)이 한 번 나타났다 사라진다 | 나타남 **d1 50ms** · 사라짐 **d3 150ms** · `easing` |
| 확인 화면으로 | 번쩍임이 **끝난 뒤** camera-review 가 들어가기(①)로 들어온다. 번쩍임과 화면 전환이 동시에 돌지 않는다(한 동작에 움직이는 덩어리 하나, 6-11 ⑧) | 번쩍임 d1 + d3 뒤 d5 |
| 프레임 브래킷 | 카메라가 켜질 때 네 모서리 브래킷이 프레임 바깥쪽 `--seed-dimension-x2` 에서 제자리로 **한 번** 조여든 뒤 정지한다. 반복하는 맥박 없음. 안내 한 줄(`camera-hint`)은 브래킷이 자리 잡은 **d2 뒤** 투명도로 나타남 | 브래킷 **d5 250ms · `enter`** · 안내 **d3 150ms** |
| 영상 나타남 | 권한 확인이 끝나 영상이 나오면 영상이 투명도로 나타남(어두운 바탕 → 영상) | **d3 150ms · `easing`** |
| 움직임 줄이기 | 브래킷 이동 · 셔터 크기 줄임 끔. 번쩍임 · 영상 · 안내는 투명도 **d2** | 6-14 |
- 권한 확인을 기다리는 동안은 셔터가 눌리지 않고 안내 한 줄만 보인다(13-16).

### 6-14. 움직임 줄이기 (`prefers-reduced-motion: reduce`)
| 항목 | 규칙 |
|---|---|
| 이동 · 크기 변화 | **끈다** — 화면 이동 · 시트 이동 · 아이콘 이동 · 높이 펼침/접힘 · 눌림 크기 줄임 · 공유 요소 이동 · 쪽 넘김 이동 · 브래킷 조임 · 핀 커짐 · 토스트 올라옴 |
| 투명도 변화 | **짧은 페이드는 남긴다: `--seed-duration-d2` 100ms** — 시트 · 어둠 · 토스트 · 화면 전환(③ 바꿔치기와 같은 모양) · 번쩍임 · 영상 · 안내. 전역 규칙이 페이드까지 0 으로 만들면 시트 · 토스트가 툭 나타나므로 **시간을 0.01ms 로 일괄 줄이는 전역 규칙을 쓰지 않는다**. 이동 · 크기만 끈다 |
| 색 바뀜 | 칩 · 눌림 등 **즉시**(전환 없음) |
| **반복 움직임** | `animation-iteration-count: 1 !important` 로 반복을 멈춘다(전역 규칙에 더한다). 부품별 정지 모습: **Skeleton** → 빛 띠를 숨긴 고정 바탕(`--seed-color-bg-neutral-weak` 면) · **ProgressCircle(회전)** → 회전 없는 고정 원호 + 곁의 「불러오는 중」 글(이미 있는 `loading-text`)이 대신 알린다 · **스캔선** → 선을 숨기고 사진 위 옅은 띠 한 장(`--seed-color-bg-neutral-weak-alpha`, 위치 이동 없음)이 d2 로 나타나 머문다(반복 맥박 없음 — 반복이라 쓰지 않는다) · **그림 파일 안 반복** → 6-12 의 정지 모습 |
| 사진 자리 펼침 · 접힘 (17-6 ⑤) | 높이 · 상단 바 아이콘 이동 · 토스트 올라옴을 끄고 **투명도만 d2**. 접힌 줄 사라짐 → 사진 나타남 순서는 유지 |
| 동작 보조 | **유지한다**: 접히는 동안 누름 막기 · 초점 이동 · 되돌리기 · 순서 규칙(6-11) · 로딩 지연/최소 표시(6-6) · 뼈대 깜빡임 금지(6-7 ⑤) |
- 움직임이 아닌 것은 줄이지 않는다. 확인(캡처 비교본)에는 home.loading · nearby.loading · settings(진행 원) · scan.loading 을 더해 반복 움직임이 실제로 멈추는지 본다.

## 7. 상태 표현
- 모든 데이터 목록은 default · loading(Skeleton, 줄 구조 그대로) · empty(ContentPlaceholder + 사실 한 줄 + 다음 행동 한 줄 + 버튼 하나) · error(InlineBanner + 다시 시도) 를 계약대로 (screens.json). — ux-11 · ui-detail:E
- 주 행동 우세: 상태의 주 행동이 single 이면 그 버튼이 화면에서 가장 크고 대비가 강하다. collection(목록)이면 카드가 주인공이고 올리기 같은 곁 버튼은 `neutralWeak` (ui-detail:F).
- 앱이 정한 값은 「자동으로 정함」 Badge(`neutral`) + 곁에 「맞아요」 · 「바꾸기」 (prd 설계 원칙 4). 사진 없는 방문은 목록 카드에서는 같은 크기의 빈 칸(PhotoSlot)이고, **방문 상세에서는 큰 칸 없이 접는다**(17-6).
- 확인 필요는 목록 위 안내 상자 한 곳에서만 알린다 (진행 바 · 탭 배지 금지 — ux-06). **상자 모양: 종이 톤 면(`Callout tone=neutral` · `--seed-color-bg-neutral-weak` = `--op-paper-weak`) + 먹 글씨(`--seed-color-fg-neutral`), 필요하면 작은 그릇/도장 모양 아이콘(먹 계열). 브랜드 색(구 인주 빨강) 면·글자·선을 쓰지 않는다** — 브랜드 색은 행동과 강조 점이고 독촉 색 금지 원칙과 맞춘다. 상자 안 행동 문구는 차분하게(「정하기」). (user-decision 2026-11-03)
- **평가 칩(rating-chips) — SEED `Chip.Root`** (설치된 `@seed-design/react` 2.6.1 에서 확인: `Chip.Toggle` 은 없다. `ControlChip` 은 deprecated. 쓰는 것은 `Chip.Root` + `Chip.Label`). `variant=outlineStrong` · `size=medium`. 고른 상태는 칩에 `aria-pressed` 와 `data-checked` 를 함께 주고(라벨 `Chip.Label` 에도 `data-checked`) 아래 모양을 그린다. 고르기 전 칩 3개는 **모두 같은 모양으로 눌러 고를 수 있어 보이게**: 투명(종이) 바탕 + `--seed-color-stroke-neutral-muted` 선 + 글자 `--seed-color-fg-neutral`(먹, 흐리게 하지 않음). 고른 칩만 `--seed-color-bg-neutral-inverted`(먹) 면 + `--seed-color-fg-neutral-inverted` 글자. 고르지 않은 칩에 `--seed-color-bg-neutral-weak` 면 · `opacity` · `fg-neutral-muted` 글자를 쓰지 않는다(비활성처럼 보임, rv-14). 비활성(`disabled`)은 정말 못 누를 때만. 색만으로 구분하지 않고 글자(좋음 · 보통 · 별로)가 함께 있다. **이유 칩(`rating-reasons`)은 이 칩보다 한 단계 작고 가벼운 `Chip outlineWeak small` 이다 — 16절.**
- **단독 주 행동 버튼 크기(rv-24)**: 상태의 `primaryAction` 이 `single` 이면 그 버튼은 `ActionButton size=large`(높이 `--seed-dimension-x13` = 52 · 글자 `t4Bold` 18px 계열 SEED 기본)로 **화면 맨 아래 하단 자리**(화면 아래 여백 `--seed-dimension-spacing-y-screen-bottom` 위, 전폭, 좌우 `--seed-dimension-spacing-x-global-gutter`)에 둔다. empty 상태 포함 — search.empty · register-confirm.find-place-empty 의 「검색어 지우기」도 같다. `size=medium` 이하·화면 중간 배치 금지. 면은 `brandSolid`. **예외 한 곳(Q2-031)**: `nearby.empty` 의 주 행동은 버튼이 아니라 **가장 가까운 가본 식당 한 줄**(`open-nearest-place`, 13-12 근처 행)이다 — 같은 일을 하는 버튼을 줄 아래에 또 두지 않는다(줄과 버튼이 같은 일을 하면 둘 중 하나는 군더더기). 줄이 이 화면의 유일한 눌리는 것이고 채운 버튼은 없다. (ui-detail:F · usability:일반화 가능성)
- **같은 목적의 두 경로(F-REC, 사용자 결정 2026-11-08)**: 영수증 읽기를 시작하는 길이 둘(`take-receipt` 찍기 · `pick-receipt` 고르기 / camera-unavailable 에서는 `use-phone-camera` · `pick-receipt`)인 상태는 주 행동 정책이 collection 이다. 두 버튼은 **같은 폭 · 같은 높이로 나란히** 서고 왼쪽 = 테두리(`neutralOutline`), 오른쪽 = 채운 메인(`brandSolid`) — 채운 버튼은 화면에 하나(13-16). (ui-detail:F · usability:융통성)
- 설정 내보내기 알림(export-toast)은 SEED `Snackbar`(면 `--seed-color-bg-neutral-inverted` = 먹, 글자 `--seed-color-fg-neutral-inverted`)로 한다. 성공 색 변형(`fg-positive` 등 초록)은 쓰지 않는다.
- **확인 상자·알림 색은 A 팔레트 안에서만**: 모든 확인·안내 상자(예: revisit-notification.rated 의 「평가를 남겼어요」)는 `Callout tone=neutral`(종이 톤 면 `--seed-color-bg-neutral-weak` + 글자 `--seed-color-fg-neutral`)로 한다. `positive`(초록·민트) · `warning` · `critical` 면과 `informative` 는 쓰지 않는다(재배선하지 않은 SEED 색이 그대로 나옴, rv-11). 가능하면 고른 평가(좋음 등)를 함께 보인다. (이전 규칙 7의 확인 필요 상자와 같은 모양)
- **도장 개수 — 목록·검색은 셀 기준**: 인주 도장(SealStamp)은 한 화면 1~2곳(4-1, 규칙 이미 분명). 목록형 화면(register-confirm.find-place · search.results · nearby · home 월 목록)에서는 **행/셀마다 도장을 붙이지 않는다**. 방문 수는 먹 글자(`--seed-color-fg-neutral-muted`) 「n번 갔어요」 텍스트(식당 단위 횟수는 도장이 아니라 글자 — 23-8)로 쓰고, 도장은 화면 전체에서 가장 중요한 한 곳(예: 방문 행의 재방문 도장 최대 1~2개 또는 상세 머리)에만 쓴다. 같은 정보를 도장과 글자로 두 번 강조하지 않는다(rv-06). 도장 수는 행 수와 상관없이 화면당 2를 넘지 않는다. (visit-detail 은 25-1 로 1.) [26-1] scan 정리 끝 화면은 합계 1 이하(대표 도장 하나 · 카드 도장 없음).
- **로그인 버튼 크기(quality-r1: 13-3 의 SocialLoginButton 세 개가 같은 크기)** — **백엔드 1단계로 대체됨(17-1: 카카오 버튼 하나 · 높이 `--seed-dimension-x13`)**: 옛 규칙 — 로그인 시트의 카카오 버튼(`KakaoLoginButton`)은 곁 버튼(Apple · Google `ActionButton`)보다 **작지 않다**. 세 버튼은 높이 `--seed-dimension-x12` · 글자 크기 같은 textStyle(`t4Bold` 등 하나)을 공유하고, 카카오가 주 행동이므로 곁 버튼의 높이·글자 크기를 카카오보다 크게 하지 않는다. 곁 버튼이 `ActionButton size=large`(높이 x13)로 더 커지면 곁 버튼을 같은 높이로 맞춘다(Custom 버튼이 작아지는 방향 금지). 카카오 면과 종이 바탕 대비가 낮으므로 시트 면과 맞닿는 곳에 `--seed-color-stroke-neutral-muted` 1px 선을 둘 수 있다 (rv-08).
- 정보 태그(「n번째」)는 `Badge variant=weak` — 버튼처럼 보이지 않게 테두리·눌림 없음 (ui-detail:H).

## 8. 주요 화면 구조 (A)
- 기록함: 고정 상단(워드마크 x9 + 미식 지도 · 검색 · 설정, 13-14) → 이중 먹선 제목 줄(기록함 · 합계 먹색) → (확인 필요 있으면) 종이 톤 안내 상자(먹 글씨) → 근처에서 가본 곳 → 월 머리 + 방문 행(날짜 열 tabular · 타임라인 점 · 썸네일 x12 r1 · 상호 최대 2줄 · 요약 · 재방문은 인주 도장 SealStamp) → 하단 고정 「올리기」(브랜드 색 전폭 `brandSolid`, 4절).
- 등록 확인: A 시안 그대로 — 인화 사진(테이프 · 흰 여백 · s3 그림자) + 일시·위치 원장 칸 + 후보 3줄(거리 열 x14 · 식당 최대 2줄 · 지난 방문 도장) + 「다른 식당 찾기」(neutralOutline). 후보 탭 1회가 확정, 별도 확인 버튼 없음.
- 재방문 알림 · 보여주기 카드: 5. B 차용 규칙.

## 9. Custom 사용 규칙
- SEED 조합으로 되면 Custom 을 만들지 않는다. 등록부(`custom-registry.json`)에 없는 Custom 은 만들지 않는다 (16개 등록 — 백엔드 1단계에서 `SocialLoginButton` 을 폐지하고 `KakaoLoginButton` 을 다시 등록, 17-1. 그 밖 새 Custom 없음 — 17절의 띠 · 위험 창 틀 · 설정 줄 · 로그인 시트 상태는 모두 SEED 조합).
- Custom 안 글자·간격은 visual-spec.json 의 hierarchy · spacing 값만, 토큰은 SEED 것만 쓴다.
- 사진 에셋은 프로젝트가 공급한 것만(`public/assets/`). 생성·외부 URL 금지 — 없으면 PhotoSlot(방문 상세는 칸 없이 접는다 — 17-6).

## 10. A + B 순간 차용 규칙
> 한 줄: **목록과 찾기는 기록장, 회상과 보여주기의 순간은 갤러리.** 색·글자·아이콘·도장은 항상 A 체계(종이·먹·인주, 얇은 선, 인주 도장). 다크 고정 금지.

### 10-1. 화면별 어느 규칙을 따르나 (13개)
| 화면 | 규칙 | 메모 |
|---|---|---|
| onboarding | A | 소개 3장 · 주 버튼 brandSolid |
| scan | A | 진행 바 · 결과 요약 |
| home | A | 시안 a 홈. 상호 최대 2줄 |
| register-confirm | **B 순간 — 단 A 시안 유지** | 10-2 참조 |
| visit-detail | A | 원장 · 영수증 표 |
| receipt | A | |
| search | A | 결과 행은 CandidateRow(원장 줄) |
| place-detail | A + **보여주기 카드(share-fallback · ShareCard)만 B 순간** | 10-3 |
| settings | A | |
| map | A | 바탕 이름 있는 정적 지도 `/assets/2d-graphic/illustrations/map-default-static-seoul-jongno.svg`(390×900 · 지도 칸 전체를 채움 · SVG 안 글자 없음, 13-9) 위에 동네·큰길 이름 라벨과 핀(PinMarker)을 코드로 올림 (13-9, Q-014). 실제 지도 SDK 는 앱 출시 때 |
| revisit-notification | **B 순간** | 10-3 |
| nearby | A | PlaceRow 행 |
| login | A | 로그인 버튼 셋 모두 준비중 한 모양(13-3) |
| policy-document | A | 읽기 전용 문서 틀(13-10) |

### 10-2. register-confirm — A 시안 유지 (B 차용 = 없음)
- 결정: B 의 4:5 사진 + 아래 시트로 키우지 않고 A 시안(3:2 인화)을 그대로 둔다. 둘 다 근거가 있어 기본값(A 유지)을 택했다.
- 근거: ① 이 화면의 주 행동은 후보 탭 1회(primaryAction single)라 후보 3줄이 첫 화면에 다 보여야 하는데, 4:5 로 키우면 시트가 사진 위로 겹쳐 올라와 거리 열 비교(ux-15)가 사진에 가려진다. ② A 시안이 이미 인화(테이프 · 흰 여백 · s3 그림자) + 「12번째 기록」 + 지난 방문 도장으로 피크엔드를 충족해 시안 검수를 통과했다(pv-03 해결). ③ 사진 없이 올리는 경우(스크린샷 등)는 큰 사진 칸이 빈 면이 된다.
- 허용 범위: 사진을 키우는 변경은 「후보 3줄이 390×844 첫 화면에 모두 보임」이 지켜질 때만(이 시안은 이미 그 한계). 색은 A.

### 10-3. place-detail 보여주기 카드 · revisit-notification
- 사진을 카드 폭 가득 깔고(`--seed-radius-r4`), 아래쪽 스크림(4-1) 위에 글자를 얹는다. 큰 「n번째」(`t8Bold`~`t10Bold` 숫자 + 「번째」)는 이름 바로 위에 한 묶음(근접). 글자는 `--seed-color-fg-neutral-inverted`, 도장은 `--op-brand` + `--op-brand-weak-pressed`(Custom 부품 안에서 직접).
- 사진이 없으면 같은 칸을 종이 면(`--seed-color-bg-layer-floating`) + 그릇 아이콘으로 — 사진 없는 방문이 빈 칸으로 보이지 않게(A 의 강점 유지). 카드 `--seed-shadow-s3`. **[QA 2026-12-05 · 23-3 · 23-8] 공유 카드에는 도장을 두지 않는다**(식당 단위 카드라 「이 방문」이 없다) — 위 큰 「n번째」 글자는 큰 「n번 갔어요」(`t12Bold` 숫자 + `t5Bold`)로 읽는다. 재방문 알림은 반대로 도장이 늘 있고 지난 방문 날짜 줄과 붙는다(23-8 — 사진 없는 카드의 가운데 큰 도장도 그 묶음으로 옮겨 간다).
- 잠금화면 알림은 **목업 틀**: 잠금화면 시계·날짜 + 배경 위에 알림 카드 1장(NotificationPreview). 카드 안은 B 순간 + A 색. (user-decision 2026-11-03)
- 알림 화면의 평가 버튼 3개(좋음 · 보통 · 별로)는 **`unrated` 에서만**, 알림을 펼친 뒤(notification-expand → notification-actions) 카드 아래에 보이며, `neutralWeak` 그대로(A). 주 행동 우세(F): 사진 카드가 주인공, 버튼은 곁. 지난 평가가 있는 `default` 는 버튼 · 펼침 단추가 없고 카드 문장이 지난 평가를 말한다 — 22절.

### 10-4. 사진 위 글자 · 카드 메타가 잘리지 않게 (pv-13)
- 사진 카드 안의 메타·날짜 줄은 **잘려도 뜻이 남는 순서**로 쓴다: 뜻을 가르는 말(없음 · 못 찾음 · 별로)을 앞에, 날짜 · 부가 정보를 뒤에. 한 줄이 모자라면 줄이거나(「메뉴 없음」) 두 줄을 허용한다. 「메뉴 기록 …」 처럼 부정어가 잘려 반대 뜻으로 읽히는 구성 금지 (ui-detail:G).
- 작은 카드 폭에서는 메타 줄을 날짜만 두고, 상태 말은 상호 줄 아래 따로 둔다.

## 11. 시안과 다름 — 규칙 우선
시안(`src/preview/`, 검수 PASS · 해시 sha256:b545d744…)은 고치지 않았다. 아래는 시안과 규칙이 다른 점이며 **규칙이 우선**한다 (P4 는 규칙을 따른다).
| 항목 | 시안 | 규칙 |
|---|---|---|
| 확인 필요 상자(home) | 인주 연한 면(`informative-weak`) + 인주 강조 | 종이 톤 면(`--op-paper-weak`) + 먹 글씨. 인주 빨강 금지 (7 · 4-1) |
| 상호 · 메뉴명 줄바꿈 | 낱말 가운데서 끊길 수 있음 (pv-15) | `word-break: keep-all` (3) |
| 브랜드 변수 이름 | `--op-a-…`, `src/preview/brand.css`, `data-op-brand` 범위 | `--op-…`, `src/styles/brand.css`, `:root[data-seed-color-mode]` (4-1) |
| 카카오 로그인 버튼 | 대표 화면 밖 — 시안 없음 | 로그인 버튼 셋 모두 `SocialLoginButton`(13-3). 카카오 노란 채움 폐지(4-2) |
| 강조 글자(가장 가까운 거리 등) | 인주 빨강 글자 (`fg-informative`→`--op-brand`) | 먹 위계(`--seed-color-fg-neutral` 굵기·크기) + 「가장 가까워요」 표기. 인주는 도장에만 (4 · 4-1 · user-decision 2026-11-03) |
| 도장(SealStamp)의 색 토큰 | `fg-informative` · `bg-informative-weak` 재배선 | `--op-brand` · `--op-brand-weak-pressed` 직접 사용 (4-1) |
| 안내 Callout · 「자동으로 정함」 Badge(scan denied-note · place-detail fallback-note · auto-badge) | `tone: informative`(인주 연한 면) | `tone: neutral`(종이 톤 면 + 먹 글씨). informative 는 인주로 재배선하지 않는다 (4-1 · user-decision 2026-11-03) |
| 지도 · 잠금화면 알림 | 대표 화면 밖 — 시안 없음 | 일러스트 지도 타일 · 잠금화면 목업 틀 (10-1 · 10-3) |
| 등록 확인 후보의 지난 방문 0건 | 점선 도장 「처음」 | 도장 없이 글자 「지난 방문 없음」(`--seed-color-fg-neutral-muted`). 평가 칩 글자는 「좋음 · 보통 · 별로」 (user-decision 2026-11-03) |

## 12. 웹 배포 라운드 추가 규칙 (G2 재승인 2026-11-03 반영 · 기존 규칙과 충돌하지 않게 덧붙임)
> 새 Custom 부품 없음 — 모두 SEED 조합이다. 기존 규칙(도장 한 화면 ≤2 · 브랜드 색은 행동 · 도장 · 핀 · 그림 포인트에만 · 단독 주 행동 `large` · 위험 버튼 한 색 · 채운 버튼 화면당 하나)은 그대로이고, 아래는 그 안에서 새 요소의 모양만 정한다. 근거: `prd` · screens.json/flows.md 웹 배포 라운드 · ui-detail:F·G·H.

### 12-1. 「앱 출시 준비중」 공통 dialog (`app-soon-dialog` · `app-soon-close`)
- SEED `ContentDialog`(제목 + 설명 + 푸터). 바탕 `--seed-color-bg-layer-default` · 모서리 `--seed-radius-r4` · 뒤 `--seed-color-bg-overlay`. 모든 화면에서 같은 모양, 기능 이름만 문구 키로 바뀐다.
- **아이콘 · 일러스트 없음.** 글자만(제목 `t5Bold` · 설명 `t4Regular` `--seed-color-fg-neutral-muted`). 안 되는 일을 장식으로 키우지 않고, 인주 · informative 색을 쓰지 않는다.
- **제목은 공용 하나(`common.app-soon.title`)이되 로그인 창만 전용 제목**(`common.app-soon.title-login` 「로그인 준비중이에요」) — 소셜 로그인은 웹에서도 가능하고 서버 연결 전이라 막힌 것이므로 「앱 출시」 제목을 쓰지 않는다. 모양·설명·닫기는 공용 그대로(13-3 안내 창 행도 같다).
- 버튼은 하나: `ActionButton variant=brandSolid size=large`(`--seed-dimension-x13`), 푸터 전폭, 닫기 한 가지(`app-soon-close`). 닫기 X(CloseButton) · 보조 버튼 없음 — 바깥 눌러 닫기와 Esc 는 SEED 기본.
- 겹침 화면 안의 채운 버튼은 뒤 화면의 채운 버튼 수에 세지 않는다(뒤는 딤으로 가려진다 — 기존 delete-dialog 와 같음). login 시트 위에서 뜰 때도 시트가 아니라 한 겹 위 dialog 로 그린다.

### 12-2. 「준비중」 배지 + 눌림 가능한 비활성 줄 (settings `notification-row` · `account-row` · scan `scan-all-button` · login)
- 줄은 `ListItem`(행 높이 `--seed-dimension-x12` 이상, 줄 전체가 탭 영역 — 기존 2장 규칙). **`disabled` 속성 · 투명도(opacity) · `fg-disabled`/`bg-disabled` 를 쓰지 않는다** — 눌러서 안내가 떠야 하고 회색 palette 재배선 때문에 대비도 불안정하다. 눌림 피드백은 SEED 기본(`--seed-color-bg-neutral-weak-pressed`).
- 「어두운 보조 색」 = 라벨 글자만 `--seed-color-fg-neutral-muted`(종이 위 5.7:1, 4.5:1 이상). 라벨 색만으로 뜻을 전하지 않는다 — 오른쪽 끝에 글자 배지 「준비중」이 함께 있다.
- 배지: `Badge variant=outline tone=neutral size=medium`(글자 `--seed-color-fg-neutral-muted` · 테두리 `--seed-color-stroke-neutral-muted`). 한 줄, 줄 오른쪽 끝(gutter 안). 「n번째」 정보 태그(weak)·「자동으로 정함」(weak)과 모양이 달라 **상태 표시**임이 구분된다. 인주 · informative · warning 색 금지. 계정 줄도 같은 모양(눌리면 login 시트, 알림 줄은 dialog), 줄 끝에 화살표를 따로 달지 않는다(배지가 그 자리).
- scan `scan-all-button`: 주 행동 「사진 고르기」(`brandSolid` large) **아래** 보조 줄로 같은 `ListItem` 모양. 위 `Divider`(`--seed-color-stroke-neutral-muted`)와 `--seed-dimension-x3` 간격. 주 행동보다 커지거나 채워지지 않는다(ui-detail:F). **[26-6 개정]** 주 버튼이 하단 고정 바로 내려가 이 줄은 본문 맨 끝(`scan-steps` 아래 x6 → 구분선 → x3)에 선다 — 위 「아래」는 「위(본문 끝)」로 읽는다.
- login: **(quality-r1 로 대체 — 버튼마다 「준비중」 배지 + 같은 보조 색, 13-3)** 옛 규칙: 버튼마다 배지를 달지 않는다. 시트 머리 안내 한 줄 `login-note` = `Text t4Regular` · `--seed-color-fg-neutral-muted`, `sheet-title` 바로 아래 `--seed-dimension-x1`. 카카오 버튼은 공식 노랑(4-2)을 어둡게 하지 않고, Apple · Google 은 기존 `neutralOutline` 그대로(세 버튼 높이 `--seed-dimension-x12` 이상 같음, 로그인 버튼 크기 규칙 유지). 웹 login.default 는 primaryAction `none` 이라 우세 위계 충돌이 없다. **카탈로그 밖 결정으로 올림(visual-spec login.uncataloged · 사용자 승인 2026-11-03)**.

### 12-3. 예시 모드 띠(`demo-banner` · `demo-exit-button`) · 끝내기 확인(`demo-exit-confirm`)
- 띠: 화면 맨 위 고정, 높이는 안 내용(위아래 `--seed-dimension-x2`) + 아래 1px `--seed-color-stroke-neutral-muted`, 바탕 `--seed-color-bg-neutral-weak`, 모서리 없음. 왼쪽 `Text t3Regular` `--seed-color-fg-neutral`(「지금은 예시예요」 취지), 오른쪽 끝 버튼. 좌우 `--seed-dimension-spacing-x-global-gutter`. 앱 머리·화면 제목보다 위, 화면 콘텐츠를 밀어 내리며 겹치지 않는다. **화면 폭 가득 바탕 띠는 1장 「full-bleed 는 구분선만」 규칙의 예외** — visual-spec home.uncataloged(사용자 승인 2026-11-03).
- `demo-exit-button`: `ActionButton variant=neutralOutline size=small`, 라벨 한 줄. **채운 버튼이 아니다** — 화면의 주 행동(브랜드 색 면 large)·방문 카드보다 약하다(ui-detail:F). 눌림 영역 `--seed-dimension-x12` 이상(13-6, 띠 위아래 여백 포함).
- 확인 창(`demo-exit-dialog`): `ContentDialog`(12-1 과 같은 면·모서리). 버튼 둘, 같은 높이(`size=large`) 같은 너비로 나란히 `--seed-dimension-x2` 간격: 왼쪽 그만두기 `neutralOutline`(quality-r1 13-1) · 오른쪽 예시 끝내기 `brandSolid`. **`criticalSolid` 를 쓰지 않는다** — 지워지는 것은 방금 만든 예시이고 실제 기록은 그대로라서 위험 버튼(한 색, 실제 기록 삭제 전용)과 섞지 않는다(rv-18 유지).

### 12-4. 안내 한 줄의 모양 (`first-save-note` · `export-from-note` · `local-storage-note` · `receipt-ocr-notice`)
- 모두 7장의 안내 상자와 같은 모양: `Callout tone=neutral`(종이 톤 면 `--seed-color-bg-neutral-weak` + 먹 글씨 `--seed-color-fg-neutral`, 모서리 `--seed-radius-r3`). 같은 뜻의 안내는 같은 모양이다(일관성). 인주 · informative · warning 면·선·글자 금지, 아이콘 없음, 닫기 버튼 없음(화면을 떠나면 사라짐).
- 글자 `t3Regular`~`t4Regular`, 한두 줄(`word-break: keep-all`, 말줄임으로 자르지 않음). 상자 위아래 간격은 앞뒤 요소와 `--seed-dimension-x3`.
- **상자 안 짜임 (rv-q13 · 3라운드)**: 상자는 **왼쪽 장식 칸(도장 · 아이콘, 있을 때만, `flex: none`) + 오른쪽 글 칸**의 두 칸이다. SEED `Callout` 은 글 칸(`.seed-callout__content`)이 `margin-right: auto` 인 flex 아이템이라 내용 폭만 차지한다(first-saved · unmatched-first-saved 본문 폭이 149.8 이던 까닭). 앱 CSS 에서 `.seed-callout__root .seed-callout__content { flex: 1 1 0; min-width: 0; margin-right: 0 }`(클래스 둘) 로 글 칸이 **남은 폭 전부**를 쓰게 한다. 글 칸 안의 설명은 블록(13-7a). **링크**(`Callout.Link`)는 설명 아래 **새 줄** `display: block; width: fit-content; margin-top: var(--seed-dimension-x1)`, 좌우 안쪽 여백 · 좌우 음수 여백 없음 — 링크의 왼쪽 끝 = 글 칸의 왼쪽 끝 = 설명 첫 글자(링크 `x` = 글 `x`, 어긋남 0). 눌림 영역 `x12` 는 가상 요소로(13-3 「글 속 링크」). 저장 불가 상자(13-5 ①)도 같은 두 칸 · 같은 시작선이다. 검사: 같은 상자 안 설명 · 링크의 왼쪽 `x` 가 같고, 글 칸 폭 = 상자 폭 − 안쪽 좌우 여백 − 장식 칸 − 칸 사이 `gap`.
- `first-save-note`: visit-detail(first-saved · unmatched-first-saved)은 화면 위쪽(이름 줄 아래, 다른 안내 `unmatched-note` 보다 위). scan.done-first-saved 는 결과 요약 아래·`go-home` 위. 예시 모드에서는 서지 않는다.
- `export-from-note`: 같은 상자 안 `Callout.Link` 한 개(「기록 내보내기」 취지) — 별도 버튼이 아니어서 채운 버튼이 늘지 않는다. 눌림 영역은 `--seed-dimension-x12` 이상(13-6).
- `local-storage-note`: settings 데이터 구역, 「기록 내보내기」(`export-data`) 위. 상시 안내이고 읽기만 한다. `receipt-ocr-notice`: **본문 안**(F-8 수정 라운드 2026-12-02 — 4문장으로 늘어 하단 바 안에서는 25% 상한을 넘겼다, 사용자 결정). receipt.default · camera-review · camera-unavailable* · camera-dismissed 는 본문의 안내 글 바로 아래(20-20), error-connection 은 오류 본문 아래(20-2) — 같은 상자 모양이다. 전송 전에 읽혀야 하므로 버튼을 누르기 전 첫 화면에 보인다(팝업·동의 체크 없음). 하단 바에는 버튼만 선다.

### 12-5. 방문 상세 하단 고정 「기록함으로」(`visit-detail-done` · 행동 id `go-home-done`)
- **서는 상태**: default · auto-decided · save-blocked · first-saved · no-photo · photo-unavailable · photo-add-failed(주 행동 single `go-home-done`), unmatched · unmatched-first-saved(보조). **서지 않는 상태**: editing · editing-invalid · loading · empty(empty 는 기존 `go-home`이 주 행동). 시트 · 확인 창이 떠 있는 동안 바는 딤 뒤로 가려진다.
- **주 행동일 때**: 1장 「하단 고정 영역」과 같은 바 — `ActionButton variant=brandSolid size=large`(`--seed-dimension-x13`) 전폭, 바 위 `--seed-color-stroke-neutral-muted` 1px, 안쪽 위 `--seed-dimension-x3`·아래 `--seed-dimension-x4`, 좌우 gutter. 이 화면의 채운 버튼은 이것 하나다.
- **위계**: 「기록함으로」(채운 large) > 「영수증 추가」(`neutralWeak` medium) > 평가 칩(outlineStrong medium, 고른 칩만 먹 면 — 선택 상태이지 버튼이 아님) > 「맞아요」·「바꾸기」·「사진 추가」(`add-photo-row` — `neutralOutline` small, 사진이 없는 방문의 접힌 자리, 17-6)(작은 보조). 「영수증 추가」와 평가 칩은 **콘텐츠 안**에 두고 바에 합치지 않는다.
- **영수증 추가 — 식당 빈 방문 포함 모든 상태에서 보인다 (rv-q24)**: 「식당을 정하면 영수증을 더할 수 있어요」 안내(`receipt-locked-note`)는 쓰지 않는다. `receipt-add` 는 어느 상태에서나 같은 모양 `ActionButton variant=neutralWeak size=medium`, 콘텐츠 안 메뉴 영역 아래(바에 합치지 않음), 채운 버튼이 아니다.
  - unmatched · unmatched-first-saved: 바 안 「식당 정하기」(`brandSolid` large, 단독 주 행동) > 콘텐츠 안 「영수증 추가」(`neutralWeak` medium) > 바 안 보조 `ghost`(식당 없이 두기 · 기록함으로). 채운 버튼은 `set-place` 하나.
  - unmatched-kept: 바 안 「기록함으로」(`brandSolid` large, 주 행동) > 콘텐츠 안 「식당 정하기」(`set-place`, `neutralOutline` medium) 위 · 「영수증 추가」(`neutralWeak` medium) 아래, 둘 사이 `--seed-dimension-x2`. 두 버튼 모두 보조이고 같은 크기이며 채운 버튼이 아니다. 순서는 식당을 정하는 길이 먼저(방문 정보를 완성하는 일), 영수증이 그다음.
- **자리 겹침 방지**: 스크롤 영역 아래 여백 = 바 높이 + `--seed-dimension-spacing-y-screen-bottom`. 내용 마지막(같은 식당 방문 · 영수증 추가)이 바에 가려지지 않아야 한다. 바 안에는 이 버튼 하나뿐이다(unmatched 계열 제외).
- **unmatched 계열(보조로 낮춤)**: 같은 바 안에 **위: 「식당 정하기」(`set-place`, `brandSolid` large 전폭 — 단독 주 행동 규칙 유지) · 아래: 「기록함으로」 `ActionButton variant=ghost size=medium`**, 둘 사이 `--seed-dimension-x2`. 채운 버튼은 `set-place` 하나. 바 높이가 늘어난 만큼 스크롤 아래 여백을 더한다.
- 이동만 한다(값 확정 아님). 라벨은 이동을 말한다(ux-writer).

### 12-6. 서비스 소개 다시 보기 줄 · 위치 권한 줄 (settings)
- `replay-onboarding-row`: `ListItem` 일반 줄 — 라벨 `--seed-color-fg-neutral`(먹), 배지 없음, 「준비중」 아님. 12-2 의 어두운 줄과 한눈에 구분되게 라벨을 흐리게 하지 않는다. 행 높이 `--seed-dimension-x12`.
- `location-permission-row`: 기존 permission-row 모양 — 라벨 먹 + 값 꼬리표 `Badge`(**4갈래 3형태 — 23-11**: 허용됨 solid · 허용 안 함 weak · 막힘 weak + 도움 줄 · 알 수 없음 outline, 글자 + 면의 무게로 구분 — 색 구분 없음). 준비중 배지 · dialog 없음. 막힘일 때만 줄 아래 한 줄 안내(`location-blocked-note` · `Text t3Regular` `--seed-color-fg-neutral-muted`, 줄과 `--seed-dimension-x1`). 사진 접근 권한 줄은 웹에서 두지 않는다.
- settings 줄 순서(위→아래): 데이터 구역(`local-storage-note` → 내보내기 → 모두 지우기) · 권한 구역(위치 권한) · **서비스 구역**(머리 `service-section-title` → 서비스 소개 다시 보기 → 알림(준비중)) · 계정 구역(준비중). 준비중 줄은 동작하는 줄 뒤에 모아 둔다. (rv-34)
- **서비스 구역 머리**: 다른 구역 머리와 같은 모양 — `Text t6Bold` `--seed-color-fg-neutral`, 앞 구역과 `--seed-dimension-x12`, 머리 아래 `--seed-dimension-x3`. 두 줄은 권한 구역 안에 들어가지 않고 이 머리 아래 붙는다. 머리 없는 줄을 구역 사이에 두지 않는다(근접: 구역 사이 간격 x12 는 머리가 있는 구역 사이에만 쓴다 · law:근접의 법칙). 문구 키 `screens.settings.default.service-title` — 신규, ux-writer 가 채운다.

### 12-7. 사진 고르기 안내 한 줄 (`pick-hint`)
> **[first-run 2026-12-27 폐기 · 대체 → 30절]** 이 절 전체를 쓰지 않는 화면: home.empty · onboarding.page-3. 그 두 곳의 안심 문장 · 버튼 아래 줄은 30-2 · 30-7.
- 대상: home.empty · onboarding.page-3 (scan.empty 의 같은 키는 별도 확인). **[QA 2026-12-05] home.empty · onboarding.page-3 에서는 이 안내가 서지 않는다** — page-3 은 본문 줄 `onboarding-multi-note`(23-4), 빈 홈은 `empty-photo-note` 가 이 자리를 이어받는다(23-6). 남는 대상: `home.logged-out`. `Text t3Regular` `--seed-color-fg-neutral-muted`, 한 줄·`word-break: keep-all`, 가운데 정렬. 박스·아이콘·배지 없음(12-4 의 상자와 구분되는 곁글).
- 자리: 주 행동 「사진 고르기」(`start-photo-pick`) **바로 위**, 버튼과 `--seed-dimension-x2`. 버튼(브랜드 색 면 large)보다 항상 약하다 — 채운 면·눌림 모양 없음(ui-detail:F · H, writing:원칙8).
- 눌리지 않는다(정보). 문구 키: `screens.home.empty.pick-hint` · `screens.onboarding.page-3.pick-hint`.
- 장수에 따른 길(1장 → 식당 정하기 · 2장 이상 → 정리)은 flows 계약이다. 소개 page-3 의 「사진 고르기」는 flows F1 대로 1장이어도 scan 으로 간다 — 규칙 · seed-map 에서 바꿀 것 없음.

## 13. 품질 보강 라운드(quality-r1) 규칙 — 2026-11-08 추가
> 출시 수준 품질 보강으로 더한 규칙이다. 이 절은 앞 절을 보강하며, 앞 절과 다르게 말하는 곳은 앞 절을 같이 고쳐 두었다 (고친 곳은 15절 변경 기록). 새 Custom 은 `SocialLoginButton` 하나(`KakaoLoginButton` 을 대체)와 `SocialLoginButton` 이 쓰는 로고 에셋뿐이다. 값은 모두 SEED 토큰 이름이고 직접값(px · hex)은 쓰지 않는다. 지원 폭은 모바일 390(`mobile`) · 360(`mobile-min`)이다. 근거 태그는 이슈 번호(`Q-nnn`) + 원 태그.

### 13-1. 확인 창 — 버튼 순서 · 배치 · 간격 한 규칙 (Q-007 · Q-034 · Q-041 · Q-029)
앱의 모든 확인 창(`ContentDialog`)에 적용한다: 방문 지우기(`delete-confirm`) · 고치기 나가기(`leave-confirm`) · 기록 전체 지우기 두 장(`delete-all-confirm` · `delete-all-final`) · 예시 끝내기(`demo-exit-confirm`) · 영수증 바꾸기(`replace-confirm`) · 합계가 줄 합과 다를 때 저장 전 묻기(`total-mismatch-confirm`, 선택지 셋).
| 항목 | 규칙 |
|---|---|
| 배치 | 선택지 둘이면 **가로 두 칸, 같은 너비**(`HStack`, 칸 사이 `--seed-dimension-x2`), 높이는 둘 다 `ActionButton size=large`(`--seed-dimension-x13`). 세로로 쌓지 않는다 |
| 자리 고정 | **왼쪽 = 안전 행동**(취소 · 계속 고치기 · 계속 둘러보기 · 그만두기), **오른쪽 = 이 창이 묻는 행동**. 창마다 자리가 바뀌지 않는다 |
| 왼쪽 모양 | `variant=neutralOutline`(선 `--seed-color-stroke-neutral-muted` 1px · 창 바탕 `--seed-color-bg-layer-default`). `neutralWeak` 는 창 바탕과 대비 1.11:1 이라 확인 창에서 쓰지 않는다 |
| 오른쪽 모양 | **실제 기록을 지우는 창**(방문 지우기 · 기록 전체 지우기 두 장 · 식당 미정 방문 지우기)은 `criticalSolid`(한 색, 4-1). 그 밖(고치기 버리고 나가기 · 영수증 바꾸기 · 예시 끝내기)은 `brandSolid` — `criticalSolid` 는 실제 기록 삭제 전용(12-3 유지) |
| 선택지 셋(`replace-confirm` · `total-mismatch-confirm` · `original-total-dialog`(20-7) 세 창만) | 세로로 쌓는다. **같은 순서 규칙**: 위 → 아래 = 「기록을 덜 바꾸는 실행」 `brandSolid` → 「기록을 더 바꾸는 실행」 `neutralOutline` → 「안전 행동(취소 · 계속 고치기)」 `ghost`(맨 아래, 끝자리). 칸 사이 `--seed-dimension-x2`, 칸 높이 `ActionButton size=large`(`--seed-dimension-x13`), 전폭, 라벨 한 줄(공백 제외 10자 이내). 이 세 창만 예외. 채운 버튼은 창 안에 하나(맨 위)뿐. 합계만 읽힌 영수증을 알리는 `total-only-dialog` 는 가로 두 칸 규칙을 따른다(20-7) |
| 글자 | 제목 `t5Bold` `--seed-color-fg-neutral` · 설명 `t4Regular` `--seed-color-fg-neutral-muted`. 제목 ↔ 설명 `--seed-dimension-x2`, 설명 ↔ 푸터(첫 버튼 윗면) `--seed-dimension-x4` — Footer 위 여백 하나만 남기고 Header 아래 여백은 0 (구현 ③, rv-q15). 제목 · 설명 모두 `text-wrap: balance` + `word-break: keep-all` (한두 낱말만 다음 줄로 넘어가지 않게, 13-7) |
| 버튼 라벨 | 한 줄. 가로 두 칸이므로 **한 칸에 7자 이내**(공백 제외)여야 360 에서 줄바꿈 없이 들어간다(창 폭 = 화면 − 좌우 `--seed-dimension-spacing-x-global-gutter`, 안쪽 여백 `--seed-dimension-x5`). 넘으면 세로로 쌓지 말고 문구를 줄인다(ux-writer) |
| 보조 링크 | 기록 전체 지우기 두 장 · 설명 아래 `Callout tone=neutral` 한 줄 상자 안 `Callout.Link`(12-4 `export-from-note` 와 같은 모양) `export-before-delete`. 눌림 영역 `--seed-dimension-x12` 이상. 누르면 내보내기만 실행하고 창은 그대로. 채운 버튼이 늘지 않는다 |
| 겹침 | 확인 창이 열리면 **이동 · 저장을 알리던** 결과 토스트(13-4) · 하단 고정 바는 딤 뒤로 가려지거나 닫힌다. 그런 토스트가 딤 위에 남지 않는다(Q-090). **예외(Q2-017)**: 창 안 동작의 결과(내보내기)를 알리는 토스트 하나는 창 위 토스트 층에 선다(13-4b) |
- 예시 끝내기(12-3)의 왼쪽 「그만두기」는 `neutralWeak` 에서 `neutralOutline` 으로 바꾼다. 나머지는 12-3 대로.
- 근거: Q-007 · usability:일관성 · law:야콥의 법칙.
- **선택지 셋 순서 — 두 창이 같은 규칙(수정 라운드 2)**: 「기록을 덜 바꾸는 실행」이 맨 위 채운 버튼, 「더 바꾸는 실행」이 가운데 윤곽, 안전 행동이 맨 아래 `ghost`.
  - `replace-confirm`: 「기존 메뉴에 더하기」`replace-confirm-add`(brandSolid) → 「영수증 내용으로 바꾸기」`replace-confirm-ok`(neutralOutline) → 「취소」`replace-confirm-cancel`(ghost).
  - `total-mismatch-confirm`(visit-detail.editing-no-menu, 합계가 줄 합과 다를 때 저장 전 한 번): 「원래 합계 유지」`total-mismatch-keep`(brandSolid — 사용자가 적었던 값을 그대로 둔다) → 「줄 합으로 바꾸기」`total-mismatch-replace`(neutralOutline — 원래 합계를 지운다) → 「계속 고치기」`total-mismatch-continue`(ghost). 둘 다 `criticalSolid` 를 쓰지 않는다(실제 기록 삭제 전용이 아니다 — 원래 합계는 이 고치기에서 바뀔 뿐 방문은 남는다). 줄 합과 같으면 이 창은 뜨지 않는다. 창 제목 ↔ 설명 ↔ 푸터 간격은 위 표와 같다.
- **구현 방법 (SEED 2.6.1 설치본에서 확인 · rv-q01)**
  - 부품은 `ContentDialog.Root · Positioner · Backdrop · Content · Header · Title · Description · Footer` 와 `ActionButton`. `ContentDialog` 의 props 는 `size`(medium · large) 하나뿐이고 Footer 에는 방향 · 간격 props 나 slot 이 없다 — 가로 두 칸과 `--seed-radius-r1` 은 props 로 못 걸고 앱 CSS 로 건다.
  - SEED 기본값(`@seed-design/css/recipes/content-dialog.css` · `action-button.css`): Footer = `display:flex; flex-direction:column; align-items:stretch; padding-inline:x6; padding-top:x4; padding-bottom:x6`. `ActionButton size=large` 모서리 `--seed-radius-r3`. Content 모서리 `--seed-radius-r5`. Title `t8` 굵게 · Description `t5`. Header gap `x1_5`.
  - **원인**: 앱 규칙과 SEED 규칙이 모두 클래스 하나짜리라 선택 강도가 같고, 이길지는 CSS 가 놓인 순서로만 정해진다. 빌드 결과(`dist/assets/index-BwufOne3.css`)에서 앱의 `.confirm-dialog__footer`(위치 357573)가 SEED 의 `.seed-content-dialog__footer`(414960)보다 **앞**에 있어 SEED 가 이긴다. 측정(`VF-005`)에서 두 버튼이 세로로 쌓였고(y419 · y479), 간격 `x2` 는 앱 규칙이라 적용되지만 방향은 SEED `column` 이 이겼다 · 버튼 폭 303 은 Footer 안쪽 여백 `x6` 이 그대로임을 보인다.
  - **구현 규칙 (순서에 기대지 않는다)**:
    ① **배치는 SEED 부품으로 건다** — `ContentDialog.Footer` 안에 `HStack`(`gap="x2"`)을 하나 두고 그 안에 `ActionButton` 둘을 `flexGrow={1}` 로 놓는다(SEED `HStack` 은 `@seed-design/react` 가 내보낸다 — 설치본 `components/Stack` 확인. `ActionButton` 은 `flexGrow` 를 받는다). Footer 가 column · stretch 여도 자식 `HStack` 하나가 전폭으로 서서 안에서 가로 두 칸이 된다. 셋짜리 두 창은 `VStack`(`gap="x2"`)에 `ActionButton` 셋(각 전폭). 클래스 우선순위 싸움이 아니라 SEED 자신의 박스 변수라 순서와 상관없다.
    ② **SEED 에 props 가 없는 값은 앱 CSS 를 선택자 클래스 둘 이상으로 쓴다**: 버튼 모서리(`.seed-content-dialog__content.confirm-dialog .seed-action-button { border-radius: var(--seed-radius-r1) }`) · Footer 안쪽 여백 `padding-inline x5` · 위 `x4` · Content 모서리 `--seed-radius-r4` · Title `t5Bold` · Description `t4Regular` · Header gap `x2` — 모두 `.seed-content-dialog__content.confirm-dialog …` 로 시작. (대안: `main.tsx` 가 `all.css` 대신 `all.layered.css`(`@layer seed-base` · `seed-components` 로 감싼 같은 CSS, 설치본에 있음)를 불러오면 층 밖 앱 CSS 가 항상 이긴다. 다만 모든 화면에 영향이 있어 전 화면을 다시 캡처해야 하므로 기본 구현은 ①②다.)
    ③ **설명 ↔ 버튼 간격 = 16 으로 하나만 (rv-q15 · 3라운드)**: 지금 32 인 까닭은 SEED 기본이 Header `padding-bottom: x4`(`.seed-content-dialog__header`)와 Footer `padding-top: x4`(`.seed-content-dialog__footer`)를 **둘 다** 갖기 때문이다(설치본 `content-dialog.css` 확인). 앱 CSS 에서 `.seed-content-dialog__content.confirm-dialog .seed-content-dialog__header { padding-bottom: 0 }` 로 Header 아래 여백을 0 으로 덮는다(선택자 클래스 셋 — 규칙 ② 와 같은 방식, `padding-inline: x5` · `gap: x2` 는 그대로) 그리고 Footer 의 `padding-top: x4` 하나만 남긴다. 적용 범위는 `confirm-dialog` 클래스가 붙은 **모든 창**: 확인 창 · 준비중 창(`app-soon-dialog`) · 선택지 셋 창 · 크게 보기 창(13-15 — 사진이 Header 와 Footer 사이에 끼므로 제목 ↔ 사진 `x3` 는 사진 쪽 위 여백으로, 사진 ↔ 푸터는 Footer 위 `x4`) · 지도 위치 거부 창. 창마다 `ContentDialog.Description` 이 없는 경우(제목 + 푸터)에도 제목 ↔ 푸터는 `x4`. 확인: 모든 창에서 설명 아래 끝 ↔ 첫 버튼 윗면 = `--seed-dimension-x4`(16px) — measure.
  - **확인**: 고친 뒤 `measure` 로 모든 확인 창에서 두 칸짜리는 두 버튼의 `y` · `width` 가 같고, 셋짜리는 `x` · `width` 가 같고 `y` 만 다르며, 채운 · 윤곽 버튼의 모서리가 `--seed-radius-r1` 인지 본다. `ActionButton` 에는 모서리 props 가 없다(`variant · size · layout · loading · color · fontWeight · flexGrow · bleed*`뿐). 새 Custom 부품은 만들지 않는다.

### 13-2. 오류 · 위험 글자 색 — 한 토큰 (Q-008)
- 오류 문구 · 위험 행동 글자 · 같은 항목의 아이콘은 **모두 `--seed-color-fg-critical`**. brand.css 가 이 토큰을 `--op-danger`(#BE123C)로 재배선한다(4-1 표에 추가). 종이(`--op-paper`) 위 6.18:1 · 종이 약한 면(`--op-paper-weak`) 위 5.57:1 로 본문 4.5:1 이상이다. 같은 이유로 `--seed-color-stroke-critical-solid`(오류 입력 칸 선)도 `--op-danger` 로 재배선한다.
- 한 항목 안에서 글자와 아이콘의 색이 갈리지 않는다 — 더 보기 시트 「지우기」는 휴지통 아이콘도 `--seed-color-fg-critical`.
- 위험 행동은 글자(`지우기`)가 함께 있다 — 색만으로 구분하지 않는다. 오류 문구는 `t3Regular` 이상, 칸 아래 `--seed-dimension-x1`.
- 브랜드(`--op-brand`, 구 인주)와 위험(`--op-danger`)은 서로 다른 변수·색이다(ΔE 33.1). 오류 · 위험 자리에 브랜드 색을 쓰지 않고, 주 버튼에 위험 색을 쓰지 않는다. 근거: Q-008 · ds-spec(WCAG 대비).

### 13-3. 「준비중」 요소 — 한 모양 (Q-023 · Q-024 · Q-053 · Q-059)
앞 절(12-2 · 4-2)을 아래로 정리한다. 모든 화면의 「준비중」 요소는 같은 문법이다.
> **백엔드 1단계(2026-11-21) 변경 — login 은 이 「준비중」 규칙(Q-023)에서 뺀다.** 로그인 시트와 settings 계정 줄(`account-row`)은 더 이상 준비중이 아니다: 「준비중」 배지 · 보조 색 라벨 · `app-soon-dialog`(로그인 전용 `title-login`) · `login-note`(준비중 안내 한 줄)를 쓰지 않는다. 아래 표의 「버튼형」 · 「로고」 행과 「로그인 시트 순서」 · 「소셜 로고 파일이 없을 때」 문단은 **옛 규칙이며 17-1 · 17-5 가 대신한다**(`SocialLoginButton` 폐지 → `KakaoLoginButton`, Apple · Google 버튼 없음, 4-2 재개). 「준비중」 규칙은 알림 줄(`notification-row`) · scan `scan-all-button` 에만 남는다. 「약관 안내」 · 「글 속 링크 눌림 영역」 · 「버튼 모서리 한 값」 문단은 그대로 유효하다(카카오 버튼의 모서리 `--seed-radius-r3` 는 공급자 규격이라 17-1 의 예외).
| 구성 | 규칙 |
|---|---|
| 글자 | 라벨은 `--seed-color-fg-neutral-muted`(5.7:1). `disabled` · 투명도 · `fg-disabled` 금지 — 눌려서 안내가 떠야 한다 |
| 배지 | 오른쪽 끝에 `Badge variant=outline tone=neutral size=medium` 「준비중」(`common.soon-badge`). 인주 · informative · warning 금지. 라벨 색만으로 뜻을 전하지 않는다 |
| 눌림 | 줄은 `ListItem`(높이 `--seed-dimension-x12` 이상) 눌림 `--seed-color-bg-neutral-weak-pressed`. 누르면 `app-soon-dialog` 하나(계정 줄만 로그인 시트) |
| 줄형 | settings `notification-row` · `account-row` · scan `scan-all-button`(주소 전용 상태). 줄 끝에 화살표 없음(배지가 그 자리) |
| 버튼형 | login `login-kakao` · `login-apple` · `login-google` = Custom `SocialLoginButton`: 전폭, 높이 `--seed-dimension-x12`, 모서리 `--seed-radius-r1`, 바탕 `--seed-color-bg-layer-default` + 선 `--seed-color-stroke-neutral-muted` 1px(`neutralOutline` 모양). 왼쪽 로고 `--seed-dimension-x6`(24) → 라벨(`t4Bold`, `--seed-color-fg-neutral-muted`, 로고와 `--seed-dimension-x2`) → 오른쪽 끝 배지(안쪽 `--seed-dimension-x3`). 세 버튼 사이 `--seed-dimension-x2`. **카카오 노란 채움 · `--op-kakao-*` 는 쓰지 않는다**(4-2 폐지) |
| 로고 | 공식 로고를 색 변경 없이 쓴다: Apple 검정 단색 · Google G 공식 4색 · 카카오 말풍선 심볼은 먹색(`--op-ink`) 단색. 셋 모두 같은 칸(24×24)에 같은 자리. 파일은 14절 17행 |
| 안내 창 | `app-soon-dialog`(12-1, 제목은 공용 하나 — 로그인 창만 전용 `title-login`) 설명은 두 문장 이내: 앞 문장 = 안 되는 일, 뒤 문장 = **지금 되는 일**(예: 기록은 이 브라우저에 그대로 남아요). 시트 머리 · 배지와 같은 말을 되풀이하지 않는다. 닫기 하나만, 출시 소식 받기 같은 보조 행동 없음(12-1 유지). 설명 `text-wrap: balance`, 제목 ↔ 설명 `--seed-dimension-x2`, 설명 ↔ 버튼 `--seed-dimension-x4` |
- **로그인 시트 순서**(Q-024): `sheet-title`(`t6Bold`) → `sheet-body`(가입하면 좋은 점, `t4Regular` `--seed-color-fg-neutral`, 제목과 `--seed-dimension-x1`) → `login-note`(준비중 안내 한 줄, `t3Regular` `--seed-color-fg-neutral-muted`, 본문과 `--seed-dimension-x1`) → 버튼 셋(위 `--seed-dimension-x5`) → `terms-note`(위 `--seed-dimension-x4`). 가치(sheet-body)가 준비중 안내보다 먼저 온다.
- **약관 안내**(Q-012): `terms-note` 문장 안 「이용약관」 `terms-link` · 「개인정보 처리방침」 `privacy-link` 는 밑줄 링크(`t3Regular`, 글자 `--seed-color-fg-neutral` — 문장은 muted, 링크만 먹색 + 밑줄이라 색만으로 구분하지 않는다). 누르면 policy-document(13-10). 눌림 영역은 아래 「글 속 링크 눌림 영역」 규칙을 따른다.
- **동의 문장 링크(pe-01 · 하나로 정함)**: `terms-note` 는 **한 덩어리 글로 둔다** — 링크를 문장 밖 버튼 줄로 빼지 않는다(문구 · 키 변경 없음). 두 링크(`terms-link` · `privacy-link`)는 문장 안 `inline` 밑줄 글자 그대로이고, 누름 높이 `--seed-dimension-x12` 는 **보이지 않는 가상 요소(`::after`)로만** 얻는다. 링크 요소에 `display: inline-block|flex` · 위아래 패딩 · `min-height` · `line-height` 를 주지 않는다(줄 높이가 부풀어 문장이 두 줄짜리처럼 벌어진 원인). 누름 영역은 줄 가운데에서 위아래로 `(x12 − 줄 높이) ÷ 2` 씩 뻗고 좌우는 글 폭 그대로. 두 링크가 서로 다른 줄에 걸리거나 위아래 이웃과 겹치면 **겹친 부분은 두 줄 사이 경계선까지만** 뻗는다(먼저 닿는 쪽 영역을 줄인다). 시트 안 다른 누름 요소(`login-kakao` 등)와도 겹치지 않는다. **측정 기준**: `terms-note` 높이 = 줄 수 × 줄 높이(`t3Regular`)로 같은 글을 링크 없이 그린 높이와 같다(pe-01 전 88 → 후 줄 수 × 줄 높이 = 36 안팎의 두 줄), 두 링크의 누름 영역 높이 ≥ `--seed-dimension-x12`, 두 영역 겹침 0.
  - **예외 한 가지 (pe-06 · 이 문장 한정 — 위아래 두 줄에 링크가 하나씩 붙은 `terms-note`)**: 위 「줄 가운데에서 위아래로 `(x12 − 줄 높이) ÷ 2` 씩」만 따르면 두 링크가 x12 를 못 채우고 서로 부딪친다. 그래서 **줄 경계에서 한쪽으로만 뻗어 각 `--seed-dimension-x12` 를 채운다 — 앞 줄 링크(`terms-link`)는 위로, 뒷 줄 링크(`privacy-link`)는 아래로**(겹침 0 · 측정 기준은 위와 같다). 맨 아래 줄 링크의 누름 칸이 시트 바닥 여백(`--seed-dimension-spacing-y-screen-bottom`) 안에 다 들어가지 않으면 **문장 아래 여백을 모자란 만큼**(지금 `--seed-dimension-x3_5`) 더한다 — 보이는 문장 높이 · 글 시작선은 그대로이고, 시트가 그만큼(14) 높아지는 것은 허용한다(login.default · cancelled · error 공통, 시트 높이 default · cancelled 306 · error 265 — error 는 내용이 짧아 낮다, 누름 칸 조건은 셋 공통). 다른 화면 · 다른 문장에는 쓰지 않는다. **확인(measure, pe-06)**: login.default · cancelled · error 에서 `terms-link` · `privacy-link` 누름 칸 높이 각 ≥ 48 · 두 칸 겹침 0 · 맨 아래 링크 칸 아랫면 ≤ 시트 아랫면 · `terms-note` 높이 = 줄 수 × 줄 높이(여백 제외) · 시트 높이 default · cancelled 306 · error 265.
- **글 속 링크 눌림 영역 (rv-q13 · 약관 · `Callout.Link` · `InlineBannerLink` · 문장 안 링크 공통)**: 눌림 영역 가로 · 세로 `--seed-dimension-x12` 는 **줄 높이와 글 위치를 바꾸지 않는 방식**으로 얻는다 — 링크 요소 자체에 위아래 패딩 · `min-height` · `line-height` 를 주지 않는다(주면 그 줄이 부풀어 상자가 커지고 줄 사이가 벌어진다). 링크를 `position: relative` 로 두고 가상 요소(`::after`)가 위아래(필요하면 좌우)로 `x12` 까지 뻗게 하거나, 같은 크기의 음수 여백과 패딩으로 상쇄한다. 링크 **좌우 안쪽 여백은 없다** — 글과 같은 줄에 붙고, 상자 · 배너 안 링크는 글 시작선(왼쪽)에 맞춘다(배너 글 시작선과 링크 시작선이 다르면 위반). 이웃 눌림 영역과 겹치지 않는다(겹치면 위쪽 요소의 눌림이 가려지지 않게 겹친 부분만 줄인다). **가로 틈 `--seed-dimension-x2` 규칙은 같은 줄에 링크 둘이 나란히 있을 때 그 둘 사이에만** 적용한다(링크와 문장 글자 사이에는 적용하지 않는다).
- **소셜 로고 파일이 없을 때(17행 · 사용자가 공식 SVG 를 직접 넣는다)**: `SocialLoginButton` 은 로고 자리를 비워 두지 않는다 — 파일이 없으면 로고 칸(`--seed-dimension-x6`)과 로고 ↔ 라벨 간격(`--seed-dimension-x2`)을 함께 접고 **라벨 글자만 버튼 가운데에 맞춘다**(배지는 오른쪽 끝 그대로). 파일이 있으면 위 「버튼형」 모양. 한 시트 안에서 세 버튼이 섞이지 않게(어떤 것은 로고, 어떤 것은 글자만) 보이지 않도록, 세 파일 중 하나라도 없으면 **세 버튼 모두 글자만 가운데**로 그린다. 다른 이미지로 대신 채우지 않는다.
- **버튼 모서리 한 값**(Q-059): 면 · 윤곽이 있는 모든 `ActionButton`(solid · weak · outline, 창 · 시트 · 하단 바 안 포함)은 `--seed-radius-r1`. 입력 칸 · 안내 상자 · 카드는 `--seed-radius-r3`(5절). `ghost` 는 면이 없어 해당 없음. `SocialLoginButton` 도 r1.
- 브랜드 변수 정리: `--op-kakao-yellow` · `--op-kakao-label` 은 폐지(4-2) — brand.css · stack.json 에서 삭제한다. 앱 출시 때 login.default 를 single `login-kakao` 로 되돌리면 카카오 공식 색 규칙을 다시 연다(사용자 결정 필요 — 지금은 닫음).

### 13-4. 결과 토스트 `result-toast` — 위치 · 위계 · 하단 바와의 관계 (Q-020 · Q-077 · Q-090)
| 항목 | 규칙 |
|---|---|
| 부품 | SEED `Snackbar`(`variant=default`) 앱 전역 `SnackbarRegion` 하나. 기존 `export-toast` 도 같은 규칙으로 통일한다(`result-toast` 의 한 종류) |
| 면 · 글자 | 면 `--seed-color-bg-neutral-inverted`(먹) · 결과 문장 `t4Regular` `--seed-color-fg-neutral-inverted`. 초록 등 성공 색 · 아이콘 없음(`SnackbarPrefixIcon` 쓰지 않음 — 그려지지 않는 문제도 같이 없앤다) |
| 되돌리기 | `result-toast-undo`(`SnackbarActionButton`) 오른쪽 끝, 글자 `t4Bold` `--seed-color-fg-neutral-inverted`(종이색 — **브랜드 색이 아니다**), 눌림 영역 `--seed-dimension-x12` 이상. 되돌린 결과가 화면에 보이면 따로 토스트를 띄우지 않는다. 되돌릴 수 없는 `delete-all-done-toast` 는 되돌리기 없음 |
| 구현 주의 — 브랜드 재배선 (rv-r2-04) | 규칙은 그대로다: 되돌리기 글자는 `--seed-color-fg-neutral-inverted`(종이색). SEED 브랜드 재배선(`--seed-color-*brand*` → `--op-brand*`, 4절)은 **`bg-brand-solid` 계열 면에만** 닿아야 하고 `SnackbarActionButton` 글자 색을 바꾸지 않는다. 재배선 범위를 `:root` 전체 의미 토큰이 아닌 brand 토큰 이름에 한정하고, 완료 뒤 측정으로 되돌리기 글자 색 = `fg-neutral-inverted`, 토스트 면 위 대비를 확인한다 |
| 좌우 | `SnackbarRegion` 좌우를 `--seed-dimension-spacing-x-global-gutter` 로 둔다 — 띠 폭이 본문 폭과 같다(왼쪽 선이 본문과 맞는다) |
| 세로 위치 | **화면 아래**. 하단 고정 바가 있는 화면은 **바 윗면 + `--seed-dimension-x3`** 위(`SnackbarAvoidOverlap` 로 바 높이를 피한다) — 주 행동 버튼을 가리지 않는다. 바가 없는 화면은 `--seed-dimension-spacing-y-screen-bottom` 위 |
| 위계 | 토스트는 화면의 주 행동보다 약하다: 버튼처럼 채우지 않고(먹 면이지만 **가로 높이는 한두 줄**), 주 행동 버튼과 겹치지 않는다. 이동 · 저장을 알리는 일반 결과 토스트는 확인 창 · 시트 위에 서지 않는다(열리면 즉시 닫힘). 창 안 동작의 결과 토스트만 예외(13-4b). 한 번에 하나 — 새 토스트가 이전 것을 바꾼다 |
| 시간 | 되돌리기 있음 6초 · 없음 4초(`llm-inferred`), 포인터가 올라가 있거나 포커스가 있으면 멈춘다 |
| 접근성 | `role=status` · `aria-live=polite`. 되돌리기는 키보드로 닿는다 |
| 모션 (Q2-004 · Q2-011 — 6절 체계와 하나) | 아래에서 `--seed-dimension-x2` 올라오며 나타남 **`--seed-duration-d3`(150ms, SEED 값) + `--seed-timing-function-enter`**, 사라짐 `--seed-duration-d2` + `--seed-timing-function-exit` 투명도(SEED 값). 예전의 d4(200ms)는 SEED 값과 달라 고쳤다 — 앱 규칙과 SEED 부품이 같은 시간이다. 움직임 줄이기 설정이면 이동 없이 `--seed-duration-d2` 투명도 |
| 순서 · 자리 (Q2-004) | ① 도착 화면 본문이 그려진 뒤(전환 끝 + 약 100ms)에 나타난다 ② 하단 바 배치가 끝난 다음 프레임에 띄우고, 떠 있는 동안 스낵바 영역 `bottom` 에 전환을 걸지 않는다(자리 잡은 뒤 다시 움직이지 않는다) ③ 되돌리기: 토스트를 먼저 내린(d2) 뒤 상태를 바꾼다 ④ **방금 바뀐 내용을 덮지 않는다** — 붙인 영수증 표처럼 토스트 자리가 바뀐 곳과 겹치면 바뀐 곳이 토스트 윗선 위에 보이게 스크롤하거나(d5) 토스트를 낮춘다. 6-11 |
| 종류(8 + 내보내기 + 줄 지움) | place-set · place-changed · left-unmatched · edit-saved · delete-done · keep-without-place · receipt-attached · delete-all-done (flows.md 「결과 토스트」 표) + 내보내기(`export-toast`, 성공 한 종류 · 실패 한 종류 — 13-4b) + 메뉴 줄 지움 `edit-line-removed-toast`(되돌리기 있음, 6-8). 문장은 모두 「~했어요」 결과 한 줄 |

#### 13-4a. 한 줄 알림 `result-note` (「되돌렸어요」) (pc-44)
되돌리기로 방문이 없어져 사진 고르기 전 화면(기록함 등)으로 돌아왔을 때 서는 알림. **토스트와 같은 부품 · 같은 자리 · 같은 면**(`Snackbar variant=default`, 13-4 전부 적용)이되 **되돌리기 버튼이 없다**(되돌리기의 되돌리기 없음). 문장 한 줄 `t4Regular`, 4초. 새 부품 · 새 색 없음 — 토스트의 「되돌리기 없음」 변형일 뿐이다. 문구 키 `common.toast-undone`.

#### 13-4b. 내보내기 결과 토스트와 확인 창 위 토스트 층 (Q2-017 — 옛 pc-53 「링크 자리가 내보냈어요 줄로 바뀜」 폐지)
**모든 「기록 내보내기」 링크는 어디서나 같은 일을 한다**: 설정으로 이동하지 않고 그 자리에서 바로 내려받고 결과 토스트(`export-toast`)를 띄운다. 자리: 설정 `export-button`(`export-data`) · 첫 기록 안내 `export-from-note`(visit-detail.first-saved · unmatched-first-saved · scan.done-first-saved) · 저장 불가 안내 `blocked-export-link`(visit-detail.save-blocked) · `error-export-link`(home.error) · 전체 지우기 확인 창 안 `export-before-delete`(settings.default).
| 항목 | 규칙 |
|---|---|
| 부품 · 모양 | 13-4 와 같은 SEED `Snackbar variant=default`(먹 면 · `t4Regular` · 아이콘 없음). **문구는 한 종류**(`common.toast.exported`, 성공) + 실패 한 종류(`common.toast.export-failed`). 화면마다 따로 쓰지 않는다 |
| 링크 모양 | 누른 뒤에도 링크는 그대로다(모양 변화 · 진행 원 · 「내보냈어요」 줄 바뀜 없음). 다시 누를 수 있고 새 토스트가 이전 것을 바꾼다 |
| 실패 | 실패 토스트가 서고 링크는 그대로 남아 다시 누를 수 있다. 어느 경우에도 지우기 버튼은 막지 않는다(두 번 확인하는 사용자의 결정) |
| 시간 | 성공 4초 · 실패 6초(읽을 시간, `llm-inferred`), 되돌리기 없음. 포인터/포커스가 있으면 멈춤(13-4) |
| **확인 창 위 토스트 층** (`export-before-delete-toast`) | 확인 창이 열린 채 `export-before-delete` 를 누르면 토스트는 **창 위, 어둠(딤) 위**(쌓임 순서 `5`, 13-14) 화면 아래에 선다. 창과 겹치지 않는 자리(화면 아래 `--seed-dimension-spacing-y-screen-bottom` 위 — 하단 바는 딤 뒤로 가려져 피할 것이 없다)이고 창은 그대로 남는다. 토스트가 창의 포커스를 가져가지 않는다(포커스 가둠 유지). 알림 영역은 창과 같은 층(포털)에 두고 `role=status` · `aria-live=polite` 를 유지해 창 바깥 비활성화(inert)에 읽기가 막히지 않게 한다 — 구현 확인(prototype-builder) |
- 이 토스트는 13-4 의 「확인 창 위에는 서지 않는다」 규칙의 **유일한 예외**다: 창 안 동작의 결과이므로 창과 함께 보여야 한다. 창을 닫으면 토스트는 자기 시간만큼 남는다.
- 겹침 화면 6칸(contract): home.error `export-now-toast` · visit-detail.save-blocked `export-now-toast` · visit-detail.first-saved / unmatched-first-saved `export-note-toast` · scan.done-first-saved `export-note-toast` · settings.default `export-before-delete-toast`(+ 기존 `export-toast`) — 모두 `waitFor: export-toast`.
- 실패 상태 캡처(pc-61): visit-detail.save-blocked-export-failed 의 겹침 `export-failed-toast`(여는 조작 = `blocked-export-link` 클릭, 내려받기 실패는 시나리오가 고정)가 실패 토스트 모양을 보인다. 여섯 자리 실패 모양은 같다(위 표). 실패 토스트 id `export-failed-toast`, 성공은 `export-toast`.
- 문구 키는 한 종류로 모은다: `common.toast.exported` · `common.toast.export-failed`(새 키). `screens.settings.default.export-before-delete-done` · `-failed` · `-retry`(옛 줄 바뀜 키)는 쓰지 않는다.

#### 13-4c. `first-save-note` 안내 줄과 결과 토스트가 같이 뜰 때 (pc-46)
- 안내 줄(`first-save-note`)은 **화면 안(위쪽)에 남는 줄**이고 토스트는 **아래에 잠깐** 서는 것이라 자리가 겹치지 않는다: 안내 줄은 12-4 대로 이름 줄 아래, 토스트는 13-4 대로 하단 바 위. 서로 밀지 않고 한쪽이 다른 쪽을 가리지 않는다.
- 첫 기록 토스트(`place-set-toast` 등)는 **한 줄 짧은 문장**(한 줄에 들어가도록 — 360 에서도 두 줄이 되지 않게)이고 안내 줄과 같은 말을 되풀이하지 않는다. 토스트가 사라진 뒤에도 저장 위치는 `first-save-note` 로 읽힌다.
- 스크롤로 안내 줄이 보이지 않는 위치에서도 토스트는 항상 하단 바 위에 고정이다. 안내 줄이 토스트 아래로 내려가 가려지는 일이 없도록 안내 줄은 화면 위쪽(첫 화면 안)에 둔다.
- 첫 기록 도장 모션(14절 19행)은 토스트와 동시에 시작하지 않는다 — 도장 모션이 먼저 끝난(`--seed-duration-d5`) 뒤 토스트가 나타나거나, 둘 중 토스트가 우선이면 도장은 정지 그림으로 둔다(6-11 ⑥).

### 13-5. 저장 막힘 경고 · 안내 상자의 위계 (Q-006 · Q-065 · Q-030)
안내는 세 단계로 구분하고, 한 화면에서 같은 단계를 둘 이상 쌓지 않는다.
| 단계 | 모양 | 쓰는 곳 |
|---|---|---|
| ① 경고(데이터 손실) | `InlineBanner variant=neutralWeak`(종이 톤 면, 경고 면 색 금지 — 7절) + 경고 아이콘 하나(SEED 아이콘 중 경고 표시, 이름은 P4 가 설치된 아이콘 패키지에서 확인) + **글 칸(아이콘 오른쪽, 안의 모든 줄이 같은 시작선)**: ① 제목 `t4Bold` `--seed-color-fg-critical`(결과 중심 「기록을 저장하지 못하고 있어요」 — 원인을 단정하지 않는다) → ② 본문 `t3Regular` `--seed-color-fg-neutral`(잃는 것 + 할 일, 제목 아래 `--seed-dimension-x1`) → ③ 도움 줄 `t3Regular` `--seed-color-fg-neutral-muted`(원인 후보 + 해결 한 가지, 본문 아래 `--seed-dimension-x2`) → ④ `InlineBannerLink` 「지금 내보내기」(`t3Bold` + 밑줄 `--seed-color-fg-neutral`, 도움 줄 아래 `--seed-dimension-x2`, 새 줄, 눌림 `--seed-dimension-x12` 는 13-3 가상 요소 방식) | home.error · visit-detail.save-blocked 의 `blocked-banner` 만 |
| ② 안내 상자 | `Callout tone=neutral`(12-4) | `first-save-note` · `export-from-note` · 확인 필요 묶음 · `local-storage-note` 등 |
| ③ 곁글 | `Text t3Regular`~`t4Regular` `--seed-color-fg-neutral-muted`, 상자 없음 | `unmatched-note`(식당을 정하면 얻는 것) · `pick-hint` 등 |
- ①의 자리: 안내 영역의 **맨 위**. home 은 제목 줄 아래 · 확인 필요 상자 위(경고가 있어도 확인 필요 상자는 띠 아래에 그대로 둔다). visit-detail 은 제목 묶음(배지 · 제목 · 일시) 바로 아래 — 다른 안내와 같은 자리이며 사진과 제목 사이에 서지 않는다. 구성은 위 ① 표의 네 줄(제목 · 본문 · 도움 줄 · 링크) 순서 그대로이고 문구는 content 키로만 둔다.
- **저장 불가 안내의 위계 (3라운드)**: 한눈에 읽는 순서는 **제목(굵기 + 경고색 + 경고 아이콘) > 링크(굵은 밑줄 — 이 상자에서 유일하게 누르는 것) > 본문 > 도움 줄(가장 약한 muted)**. 경고색은 **제목과 경고 아이콘 하나뿐**이다(본문 · 도움 줄 · 링크는 먹 계열 — 한 상자에 경고색이 둘 이상 쌓이지 않는다). 채운 면 버튼은 두지 않는다(화면의 주 행동 우세 7절 유지: home 은 「올리기」, visit-detail 은 「기록함으로」). 링크는 글 칸 맨 아래라 도움 줄을 읽은 사람이 바로 행동할 수 있다. 같은 화면에 ② 안내 상자(`first-save-note` 등)가 있으면 그 상자가 아래, 이 경고가 위다(같은 단계 두 번 쌓지 않음).
- **링크 동작 (사용자 결정 2026-11-08)**: 「지금 내보내기」는 설정으로 이동하지 않고 **그 자리에서 기록 파일을 바로 내려받는다**(링크 이름 = 동작). 내려받기를 시작하면 내보내기 토스트(`common.toast.exported` 한 종류, 13-4b)를 띄우고 링크는 그대로 둔다(다시 누를 수 있다). 실패하면 실패 토스트(`common.toast.export-failed`)가 서고 링크는 그대로다.
- 식당 미정 방문(Q-065): `unmatched-note` 는 상자가 아니라 ③ 곁글로 제목 묶음 아래에 둔다(unmatched · unmatched-first-saved · unmatched-kept 공통). 그래서 unmatched-first-saved 의 상자는 `first-save-note` 하나뿐이다.
- 같은 사실을 배지 · 제목 · 안내에서 되풀이하지 않는다(Q-030): 「확인 필요」 보기(`home.needs-check`)에는 행 배지를 달지 않는다 · 앱바 제목과 본문 제목이 같은 물음이 아니다(등록 확인 앱바 = 자리 이름) · 한 화면의 날짜는 한 곳 · 합계 「전체 n건」은 빈 기록함에서 숨긴다 · 메뉴 표 머리 첫 칸은 섹션 제목과 다른 낱말.

### 13-6. 터치 영역 최소 44 (Q-016 · Q-036 · Q-038)
- 누를 수 있는 모든 것의 **눌림 영역은 가로 · 세로 모두 `--seed-dimension-x12`(48) 이상**이다 (44 이상을 SEED 간격 토큰으로 충족 — `x11` 은 없고 `x10`=40 은 모자란다). 눈에 보이는 크기가 작아도(`size=small` · 아이콘 · 칩 ×) 투명 패딩으로 눌림 영역을 채운다.
- 이웃한 눌림 영역은 겹치지 않고 사이를 `--seed-dimension-x1` 이상 둔다.
- **눌림 영역을 채우느라 보이는 줄 높이 · 상자 크기 · 글 시작선을 바꾸지 않는다** — 링크 · 작은 아이콘은 가상 요소나 음수 여백으로 넓힌다(13-3 「글 속 링크 눌림 영역」, rv-q13). **예외 하나(pe-06)**: 로그인 시트 동의 문장(`terms-note`)만 맨 아래 링크의 누름 칸이 들어갈 자리로 문장 **아래 여백**(`--seed-dimension-x3_5`)을 더한다 — 보이는 줄 높이 · 글 시작선은 바꾸지 않고 시트 높이만 14 늘어난다(13-3 「동의 문장 링크」 예외, 17-1).
- 대상: `Callout.Link` · `InlineBannerLink` · 약관 링크 · 칩 ×(`recent-delete`) · 입력 칸 지우기 ×(검색 · 식당 찾기) · 줄 지우기(`edit-line-delete`) · 더 보기 · 뒤로 가기 · 핀(`PinMarker`) · 알림 접기 · 페이지 점 · `demo-exit-button`(12-3 의 `x10` 을 `x12` 로 올린다) · `export-from-note` 링크(12-4).
- **링크만으로 중요한 행동을 두지 않는다**: `nearby.no-location` 의 「위치 허용하기」는 글 속 링크가 아니라 안내 상자 아래 전폭 버튼(`ActionButton variant=neutralOutline size=medium`, 눌림 `--seed-dimension-x12`)이다. 링크가 글 폭을 좁히지 않도록 글은 상자 폭 전체를 쓴다.

### 13-7. 360px 대응 (Q-029 · Q-037 · Q-051 · Q-028)
기준 폭: 390(`mobile`), 최소 360(`mobile-min`). **전환 지점은 화면 폭 390 미만 하나**만 쓴다(한 진입이 폭에 따라 배치를 바꾸는 반응형). 360 에서도 가로 스크롤 · 글자 잘림이 없다.
| 항목 | 규칙 |
|---|---|
| 줄바꿈 | **앱 전체 공통 처리 한 곳 — 13-7a**(글 요소는 블록 + `keep-all` + `balance`, 두 문장 안내는 문장마다 줄, 짧은 끝말은 앞 낱말과 묶음). 제목 · 설명 · 안내 · 확인 창 · 빈 상태 본문 모두 `word-break: keep-all` + `text-wrap: balance`(세 줄 이하), 긴 본문은 `text-wrap: pretty`. **마지막 줄에 한두 낱말만 남거나 「수 있어요」 「있어요」 「한 / 방문」처럼 구 가운데서 꺾이면 위반** — 문구를 줄이기 전에 폭 · 링크 위치를 먼저 고치고, 그래도 안 되면 ux-writer 에게 의미 단위로 끊어 달라고 돌려보낸다 |
| 버튼 폭 | 하단 주 행동 · 곁 버튼은 전폭(좌우 `--seed-dimension-spacing-x-global-gutter`). 가로 두 칸 버튼(13-1)은 한 칸 라벨 7자 이내. 라벨은 한 줄, 글자가 버튼 양끝에 닿지 않게 안쪽 좌우 `--seed-dimension-x2` 이상 |
| 안내 상자 | 상자 안 링크는 글 아래 줄로 내려 글이 상자 폭을 다 쓴다. **글 칸은 남은 폭 전부(`flex: 1 1 0; min-width: 0`)이고 링크 시작선 = 글 시작선**(12-4 「상자 안 짜임」, rv-q13). 상자 글은 `text-wrap: balance` |
| 사진 비율 | 방문 상세 `visit-photo` 는 390 에서 4:3, **360(폭 390 미만)에서 16:10** — 사진 높이를 낮춰 합계 줄이 첫 화면 안에 들게 한다. 등록 확인 인화 · 식당 상세 사진도 같은 전환 지점을 쓴다 |
| 하단 바 | 어느 상태에서도 **버튼 하나**(편집 중 「저장」만, 취소는 상단 뒤로 가기 + leave-confirm). 높이 = 버튼 `--seed-dimension-x13` + 위 `--seed-dimension-x3` + 아래 `--seed-dimension-x4` = 360 에서도 같다. unmatched 계열(12-5)만 보조 버튼이 하나 더 있어 두 줄 |
| 바 윗경계 | 바 바로 위에 바탕색(`--seed-color-bg-layer-default`) → 투명 그라데이션 높이 `--seed-dimension-x5`. 스크롤되는 글자가 바 아래로 반쯤 잘려 보이지 않게 한다. 확인 창이 떠서 바가 숨겨질 때 본문 영역의 아래 잘림도 함께 푼다(조각이 남지 않게) |
| 본문 아래 여백 | 하단 바가 있으면 `바 높이 + --seed-dimension-spacing-y-screen-bottom`(12-5) — 마지막 줄 · 입력 칸이 바에 가려지지 않는다. 오류 칸으로 스크롤할 때는 바 높이만큼 위에 멈춘다 |
| 소개 3장 | 그림 자리(`intro-visual`) 높이는 세 장이 같다(`ImageFrame`, 폭 = 콘텐츠 폭, 비율 4:3, `--seed-radius-r4`). 제목은 세 장 모두 같은 y 에서 시작. 순서: 그림 → 제목 → 설명(무엇을 하나) → 안심 상자(`Callout tone=neutral`) → 페이지 점 → 주 행동 (Q-050 · Q-051) |
| Skeleton 일치 | 로딩 뼈대는 실제 화면과 **같은 자리 · 같은 크기 · 같은 개수**다(Q-028): 앱 머리 · 제목 줄 · 월 머리 줄 · 타임라인 선과 점 · 하단 「올리기」 바 등 고정 요소는 로딩에도 실물로 자리를 지킨다. 방문 상세 뼈대는 사진 4:3(360 에서 16:10) → 배지 → 제목 → 일시 → 메뉴 표 3줄 순. 뼈대 위에 별도 글 줄을 두지 않는다(「불러오고 있어요」는 `aria-label` 로만). 등록 확인 로딩은 올린 사진과 촬영 일시 원장 칸을 그대로 보이고 후보 행 모양(거리 열 · 상호 두 줄 · 지난 방문 열)만 뼈대로 둔다. **화면별로 빠지기 쉬운 칸(Q2-001, 6-6)**: 기록함 = 「근처에서 가본 곳」 줄 자리 · 월 머리 · 타임라인 선과 점(360 에서 1·4·7행 시작선이 어긋나지 않게) / 근처 = 썸네일 `--seed-dimension-x14`(56, 48 아님) · 두 줄 글 · 거리 열 · 정렬 줄 실물, 행 간격은 실제 행과 같다 / 검색 = 날짜 열 · 월 머리 · 필터 자리 / 방문 상세 = 한 줄 평가 · 메뉴 표 머리 · 하단 바 자리 / 등록 확인 = 올린 사진 · 일시 원장 칸 · 질문 제목 실물 / 지도 로딩 = 안내 한 줄 / 로그인 시트 = 시트 높이가 기본 시트와 같고 핸들이 뼈대와 겹치지 않으며 버튼 셋 자리만 뼈대 |

#### 13-7a. 줄바꿈 공통 처리 — 앱 전체 한 곳에서 (3라운드 · rv-q12 · q04 · q63 · q64 · q65)
- **원인(설치본 확인)**: ① `text-wrap: balance` 는 **블록 요소**에서만 동작하는데 SEED `Text` 는 기본이 `span`(inline)이고 `Callout.Description` · `ContentDialog.Description` 도 inline 이라 `keep-all` + `balance` 클래스가 걸려도 먹지 않았다. ② `.seed-content-dialog__content` 는 `word-break: break-all` 을 직접 건다. ③ 준비중 창에만 문장 나눔이 들어가 다른 자리는 그대로였다. 화면마다 style 로 고치지 않고 **공통 클래스 · 공통 부품 한 곳**에서 처리한다(화면별 `keep-all` 인라인 금지).
- **① 글 요소는 블록 + 공통 줄바꿈**: 앱의 모든 글(제목 · 설명 · 안내 · 빈 상태 본문 · 확인 창 설명 · Callout 글)은 한 공통 클래스(예: `.copy`) 또는 공통 부품 `Copy`(= SEED `Text` 에 `as="p"`) 를 거친다. 규칙: `display: block; word-break: keep-all; overflow-wrap: break-word; text-wrap: balance`(한~세 줄 글) · 3줄 넘는 긴 본문(처리방침 문서 · 긴 설명)은 `text-wrap: pretty`. 글이 한 줄을 넘을 수 있는 자리에 인라인 `span` 을 쓰지 않는다. SEED 글 부품은 공통 CSS 한 블록에서 클래스 둘 이상 선택자로 한꺼번에 블록화한다: `.seed-callout__content :is(.seed-callout__title, .seed-callout__description)` · `.seed-content-dialog__content :is(.seed-content-dialog__title, .seed-content-dialog__description)` · `.seed-inline-banner__root :is([class*="__title"], [class*="__description"])` — 모두 `display: block` 과 위 줄바꿈 규칙. `Callout.Description` 의 SEED `::after` 공백 두 칸(`content: "  "`)은 블록에서 줄 끝 공백이라 영향이 없다.
- **② 두 문장 이상 안내는 문장마다 줄**: 확인 창 설명 · 준비중 창 · Callout · 빈 상태 본문 · 안심 상자 · 설정 안내 상자 · 약관 안내는 문장 단위로 `display: block`(`.copy-sentence`)으로 나눈다. 나누는 일은 **공통 부품 `Sentences`(content 문자열을 마침표 · 물음표 · 느낌표 뒤 공백에서 나눠 `.copy-sentence` 로 그린다) 한 곳**에서 한다 — content.json 문구는 한 줄 그대로 두고, 문구 속에 줄바꿈 문자를 넣지 않는다. 각 문장은 자기 안에서 `balance`. 문단이 여럿인 문서 본문(처리방침)은 문단 단위 `pretty` 만.
- **③ 짧은 끝말은 앞 낱말과 묶는다**: 마지막 줄에 한 낱말(「봅니다」 「있어요」)이나 구 가운데 꺾임(「쓸 수 / 있어요」)이 생기지 않게, `Sentences` 가 각 문장의 **끝에서부터 낱말을 모아 공백 제외 6자 이상이 되면 멈추고(최대 3낱말 · 10자), 그 묶음을 `white-space: nowrap` 인 `.nowrap` span 으로 감싼다**(예: 「쓸 수 있어요」 · 「동의한 것으로 봅니다」의 끝 「것으로 봅니다」). 문장이 한 낱말뿐이거나 묶음이 문장 전체면 묶지 않는다. 문장 끝이 링크(`terms-link` 등)이면 링크 자체가 끝 묶음이다. `&nbsp;` 를 content 에 넣지 않는다(문구는 content.json 그대로).
- **④ 확인 창 · 시트의 `break-all` 덮기**: 기존 rv-10 블록(`.seed-content-dialog__content` · `.seed-bottom-sheet__content` …에 `word-break: keep-all`)을 유지한다.
- **⑤ 예외**: 한 낱말이 폭보다 긴 경우(이메일 · 주소)만 `overflow-wrap: anywhere` 를 공통 클래스 `.copy--anywhere` 로 준다. 상호 · 메뉴명은 3절 규칙(`keep-all`, 최대 두 줄)이 우선.
- **확인(measure)**: 고친 뒤 아래 자리를 390 · 360 으로 다시 캡처하고 줄 수(높이)와 마지막 줄을 본다 — scan.default 단계 2 · onboarding.page-3 · visit-detail.auto-decided · unmatched(360) · nearby.no-places · settings.app-soon-notification(360) · login 약관(390) · visit-detail.editing-no-menu(360) · settings.delete-all-confirm(390) · place-detail.share-fallback(390) · settings 안내 상자. 합격: 마지막 줄이 한 낱말이 아니고(낱말 2개 이상 또는 첫 줄 길이의 1/3 이상), 구(「수 있어요」 「것으로 봅니다」) 가운데서 줄이 꺾이지 않는다.

### 13-8. 눌림 신호 · 정보 표시 구분 · 입력 칸 (Q-036 · Q-038 · Q-070 · Q-062)
| 대상 | 규칙 |
|---|---|
| 눌러서 이동하는 줄 | 오른쪽 끝에 `›`(chevron, `--seed-color-fg-neutral-subtle`): 설정의 동작하는 줄(서비스 소개 다시 보기 · 처리방침 · 이용약관) · 검색의 식당 결과 줄 · 핀 시트의 방문 행 · 근처 행(거리 열 오른쪽) · 후보 행(등록 확인 · 식당 찾기). 「준비중」 줄은 배지가 그 자리라 `›` 없음(13-3). 읽기만 하는 줄(버전)은 `›` 도 눌림 면도 없다 |
| 후보 행 누름 | 누른 행은 눌림 면 `--seed-color-bg-neutral-weak-pressed` + 행 오른쪽에 `ProgressCircle tone=neutral`(작게)로 진행 표시. 요청 중 다른 행 누름은 무시(`aria-disabled`, 모양은 바꾸지 않는다 — 투명도 금지) |
| 정보 칩 | 눌리지 않는 메뉴 칩(식당 상세 `menu-chip`)은 `Badge variant=weak tone=neutral`(작은 면 · 테두리 없음 · 눌림 없음). `Chip` 은 눌러서 고르는 것(평가 · 최근 검색어)에만 (ui-detail:H) |
| 날짜 · 시각 칸 (방문 고치기 `edit-date-field` · `edit-time-field`, 2026-11-08 SEED 교체) | SEED **`FieldButton`**(높이 `--seed-dimension-x12` · 모서리 `--seed-radius-r3` · 선 `--seed-color-stroke-neutral-weak`(= `--op-ink-subtle` · `input-button` 레시피 · `TextField` 와 같은 선 색), 지금 TextField 모양과 같은 자리 · 크기)이다. 오른쪽 끝 달력 · 시계 아이콘(`--seed-color-fg-neutral-subtle`), 칸 전체가 눌림 영역, 글자는 값(날짜 · 시각)이고 비면 안내 글. **브라우저 기본 입력을 투명하게 덮는 방식(`.native-picker`)을 쓰지 않는다.** 누르면 `BottomSheet`(아래 표)가 열린다 — testid 칸 `edit-date-input` · `edit-time-input`, 겹침 id `date-sheet` · `time-sheet` |
| 날짜 시트 `date-sheet` | `BottomSheet`(위 모서리 `--seed-radius-r6`, 핸들) → 제목 `t5Bold` → SEED **`DatePicker`**(한 달 · `selectionMode=single` · `locale=ko-KR` · `weekStartsOn=0` · `constraints=[dateOnOrBefore(오늘)]` 로 **오늘 이후 막기**) → 하단 「확인」(`ActionButton variant=brandSolid size=large` 전폭, 위 `--seed-dimension-x3` 아래 `--seed-dimension-x4`, testid `date-sheet-confirm`). 고른 날은 시트 안에서만 바뀌고 **확인을 눌러야 칸에 반영**된다. 닫기(`BottomSheetCloseButton`) · 어둠 누름 · Esc 는 값을 바꾸지 않는다. 시트 안 채운 버튼은 확인 하나(뒤 화면의 채운 버튼은 딤 뒤라 세지 않는다, 12-1). 열림 d6 · 닫힘 d4 는 SEED 값(6-5) |
| 시각 시트 `time-sheet` | 같은 시트 틀. 제목 → SEED **`TimePicker`**(휠 3열: 오전·오후 / 시 / 분, `locale=ko-KR`, 값은 24시간 `{hour, minute}`) → 「확인」(`brandSolid large`, testid `time-sheet-confirm`). 반영·닫기 규칙은 날짜 시트와 같다 |
| 피커 색 · 모양 (설치본 `css/recipes/date-picker.css` · `time-picker.css` · `wheel-picker-public.css` 확인) | **선택색은 브랜드 색이 아니라 SEED 레시피대로 먹이다**: 선택일 면 `--seed-color-bg-neutral-inverted` + 글자 `--seed-color-fg-neutral-inverted`(평가 칩의 선택 상태와 같은 규칙 — 선택은 먹, 브랜드 색은 행동·강조 점에만, 4절). **오늘** = 둥근 연한 바탕 `--seed-color-bg-neutral-weak`. **막힌 날짜**(오늘 이후) = 글자 `--seed-color-fg-disabled`, 눌러도 반응 없음(투명도 쓰지 않음). **요일 머리** = 한국어(일~토, `locale=ko-KR`) 글자 `--seed-color-fg-neutral-subtle`, 시트 면 `--seed-color-bg-layer-floating`. 시각 휠은 선택 띠 `--seed-color-bg-neutral-weak` · 선택 글자 `--seed-color-fg-neutral` · 나머지 `--seed-color-fg-disabled`. 눌림 바탕은 종이 위에서 보이게 `--seed-color-bg-neutral-weak-pressed`(6-10). 날짜 접근성 이름(`ariaLabels`)은 content 키 |
| 지금보다 늦은 시각 막기 (rv-r2-07 · V5B-002, 수정 라운드 2) | **방문 일시는 지금보다 미래일 수 없다.** 날짜가 오늘이면 지금 이후 시각을 고를 수 없다. 설치본 `react-time-picker` d.ts 를 확인했다: `TimePicker` 에는 최소 · 최대 시각 제약 props 가 **없다**(`disabled` · `minuteStep` · `locale` · `value` 뿐) → 시트에서 막지 못하므로 **「확인」(시트 반영) · 「저장」 때 시각 칸 오류**로 막는다. ① 시각 시트에서 「확인」을 눌렀을 때 날짜가 오늘이고 고른 시각이 지금보다 늦으면 값은 칸에 반영되되 칸 아래에 Field 오류(`FieldButton` invalid · 13-2 오류 색 · 오류 문장 `t3Regular`, 칸과 `--seed-dimension-x1`)를 세우고 저장을 막는다(editing-invalid 상태, 12-1 저장 막힘 규칙과 같음) ② 시트 안에는 오늘일 때만 도움 글 한 줄(`time-sheet-future-note`, `t3Regular` `--seed-color-fg-neutral-muted`, 휠 아래 · 확인 위)로 미리 알린다 ③ 날짜를 바꿔 오늘이 아니게 되거나 시각을 지금 이전으로 고치면 오류가 **즉시 사라진다**(13-11) ④ 「오늘」과 「지금」은 **기기 현지 시간** 기준이다(UTC 로 자르지 않는다 — rv-r2-08, 날짜 시트의 `dateOnOrBefore(오늘)` 와 같은 현지 날짜 함수 하나를 공유한다). 문구 키 `screens.visit-detail.editing-invalid.error-time` · `screens.visit-detail.editing.time-sheet-future-note` | prd · usability:사전방지성 · usability:정확성 |
| 입력 칸 지우기 | `TextField` 에 글자가 있으면 오른쪽 끝 `×`(`TextFieldSuffixIcon`, 눌림 `--seed-dimension-x12`). 누른 뒤 포커스는 칸에 남는다(바로 다시 입력). 검색 · 식당 찾기에 적용. 아래 「검색어 지우기」 큰 버튼은 빈 결과 상태의 주 행동으로 남는다 |
| 최근 검색어 | 칩 오른쪽 `×`(`ChipSuffixIcon`, `recent-delete`) 하나 지우기, 머리 줄 오른쪽 `recent-clear-all` = `ActionButton variant=ghost size=small` 「모두 지우기」. 용어는 「지우기」로 통일. **보이는 알약은 SEED `Chip` medium 높이**이고 × 의 눌림 영역 `--seed-dimension-x12` 는 알약 밖으로 번지지 않는 투명 패딩이다(알약이 × 눌림 칸까지 커지지 않는다). 360 에서 칩 셋이 두 줄로 넘어가 「최근 기록」을 밀어내지 않게 칩 안 글자 ↔ × 사이를 줄인다 (Q2-024) |
| 자동으로 정함 버튼 | `Callout tone=neutral`(`auto-note`) **안 아래쪽**에 「맞아요」 `confirm-auto` · 「다른 식당으로 바꾸기」 `change-button` 을 같은 모양(`neutralOutline size=medium`) · 같은 너비로 나란히(`--seed-dimension-x2` 틈). 안내 상자 밖으로 떨어뜨리지 않는다. 여전히 둘 다 채운 버튼이 아니다 |
| 한 줄 평가 칩 위치 | 메뉴가 있는 방문에서도 평가 칩(`rating-chips`)은 **식당 이름 묶음 안**(배지 · 이름 · 일시 아래, 메뉴 표 위)에 서서 첫 화면에서 누른 결과가 보인다 (Q-092) |
| 눌림 모션 (Q2-008) | 누르는 순간 `--seed-duration-d1` 로 눌림 바탕이 켜지고 뗀 뒤 `--seed-duration-d3` 로 돌아온다 — SEED 버튼 · 칩과 앱 `.press` · `.row-press` 가 같은 시간표(6-10). 종이 위 투명 부품은 눌림 바탕이 `--seed-color-bg-neutral-weak-pressed` |

### 13-9. 정적 지도 바탕 (Q-014 · Q-079 · Q-080) — map 화면은 19절(카카오맵)이 대체한다 (2026-11-24)
> 사용자 결정 2026-11-08: 이름 있는 **정적 지도**로 교체. 실제 지도 SDK 는 앱 출시 때.
- `MapCanvas` 바탕은 `public/assets/2d-graphic/illustrations/map-default-static-seoul-jongno.svg`(14절 22행). 길 · 블록 · 하천 · 공원이 종이 톤으로 그려진 **글자 없는** 바탕 위에, 동네 · 큰길 이름은 **코드 레이어의 `Text`** 로 올린다 — 동네 `t2Bold` · 큰길 `t2Regular`, 색 `--seed-color-fg-neutral-muted`, `word-break: keep-all`, 라벨끼리 · 핀과 겹치지 않는다(핀이 위). 이름 글자는 content 키(`screens.map.default.map-label-*`)로 둔다. 핀 좌표는 라벨이 가리키는 실제 위치와 맞춘다.
- **지도 크기 — 지도 칸 전체를 채운다 (rv-q07)**: 바탕 SVG 는 **viewBox 390×900 한 장**(세로로 더 긴 한 장. 같은 블록을 위아래로 이어 붙이는 반복은 쓰지 않는다 — 이음매가 보인다). 위 640 구간의 큰길 · 블록 · 하천 · 공원은 그대로 두고, 640~900 구간을 같은 문법(종이 톤 두 면, 큰길 굵기 · 블록 간격 · 하천 흐름 이어짐)으로 이어 그린다. 지도 칸은 상단 앱바 아래부터 하단 바 윗면까지이고 화면 높이 844 를 넘지 않으므로, 폭에 맞춰 늘린 그림 높이(= 칸 폭 × 900/390: 390 에서 900 · 360 에서 약 831)가 두 폭 모두 칸보다 크다.
  - **배치**: `MapCanvas` 안에 「지도 판」 상자 하나 — 그림 · 라벨 레이어 · 핀 레이어를 모두 이 상자 안에 둔다. 상자는 `width: 100%` + 비율 390:900(`aspect-ratio`), 칸 **왼쪽 위**에 붙고(가운데 정렬 · `cover` 확대 금지), 칸은 넘친 아래를 잘라 낸다(스크롤 없음 — 정적). 그림은 상자를 꽉 채운다(`width:100%; height:100%`). 그림 아래 빈 종이 면이 보이면 위반(검사: 상자 아래 끝 ≥ 칸 아래 끝, 390 · 360 둘 다). 칸이 상자보다 높아지는 화면 크기가 생기면 SVG viewBox 높이를 늘린다(폭에 비율을 맞추므로 높이 쪽만 키운다). 불러오는 중(`map.loading`)도 같은 상자 안에서 그린다.
  - **좌표 체계 (정본 = SVG 좌표 px 390×900)**: 라벨 중심 · 핀 위치는 모두 「지도 판」 안의 `(x/390, y/900)` 퍼센트로 둔다 — 상자가 폭에 따라 같은 비율로 커지므로 390 · 360 에서 그림과 라벨 · 핀의 상대 위치가 같다. 기존 높이 640 기준 y% 값(핀 mock · 라벨)은 `× 640/900` 으로 옮긴다(같은 자리). 640 위쪽 라벨의 px 는 그대로다. 현재 위치 버튼은 지도 판이 아니라 **칸** 오른쪽 아래(하단 바 위 `--seed-dimension-x3`) 기준이다.
  - 라벨 좌표 표 (px 는 390×900 기준 라벨 중심, 새 y%): 삼청동 (250, 88) = 64% · 9.8% / 북촌 (330, 178) = 84.6% · 19.8% / 광화문 (82, 90) = 21% · 10% / 명동 (160, 560) = 41% · 62.2% / 종로 (82, 232) = 21% · 25.8% / 을지로 (336, 452) = 86% · 50.2%. 640~900 구간에 새 라벨은 두지 않는다(핀이 놓이면 그 위의 핀 이름 말풍선으로 충분).
- **핀 둘레의 연분홍 사각 구역은 없앤다.** 구역 면은 `--op-paper-weak` 계열 두 톤뿐이고(공원 · 하천 · 블록), 이름이 필요한 구역은 이름 라벨을 단다. 인주 면 금지.
- 확대 · 이동은 없다(정적). 지도 모서리에 현재 위치 버튼 자리는 두되 동작은 코드 몫(Q-013). 앱 출시 때 SDK 타일로 바뀌어도 `PinMarker` · 라벨 레이어는 그대로다.
- 핀(Q-080): 지름이 방문 수 **네 단계** — 1회 `--seed-dimension-x6` · 2회 `--seed-dimension-x7` · 3회 `--seed-dimension-x8` · 4회 이상 `--seed-dimension-x10`. 크기 차이 하나로 구별하고 가운데 숫자(`t2Bold`, `--seed-color-fg-neutral-inverted`)는 그대로. 눌림 영역은 지름과 별개로 `--seed-dimension-x12`.
- 핀 이름(Q-079): 선택된 핀과 방문 2회 이상 핀 위에 상호 말풍선(`Text t3Bold`, 면 `--seed-color-bg-layer-floating`, 선 `--seed-color-stroke-neutral-muted`, 모서리 `--seed-radius-r2`, 최대 6자 + 말줄임 — 지도 라벨은 말줄임 예외, 전체 이름은 핀 시트). 말풍선끼리 겹치면 방문 수가 많은 쪽만 보인다.
- 핀 시트(`pin-sheet`)(D-008 · D-009): 시트 머리는 「n번 갔어요」 글자만, 행의 인주 도장은 뺀다(같은 정보 이중 강조 금지 · 7절). 방문 행 오른쪽 끝에 `›`, 「식당 상세 보기」는 보조 버튼으로 구분된다. **핀 미리보기 시트는 비모달 — 어둠이 없다**(`BottomSheetBackdrop` 을 그리지 않음, Q2-013): 고른 핀의 선택 표시(`--seed-shadow-s1` 그림자 + 커짐 `--seed-duration-d3`)가 지도 위에서 그대로 보여야 한다. 시트 열림 · 닫힘은 SEED 값(6-5). ref:naver · ref:walkon.

### 13-10. 설정 「정보」 구역과 문서 화면 틀 (Q-012 · Q-076)
- **settings 줄 순서**(위→아래, 12-6 확장): 데이터 구역 → 권한 구역(위치) → 서비스 구역 → 계정 구역(준비중) → **정보 구역**. 구역 머리(`info-section-title`)는 다른 구역과 같은 모양 `t6Bold` `--seed-color-fg-neutral`, 앞 구역과 `--seed-dimension-x12`, **머리 ↔ 첫 줄은 모든 구역에서 `--seed-dimension-x3`**(Q-076 — 권한 · 서비스 · 정보 구역 gap 동일).
- 정보 구역 줄(`ListItem`, 높이 `--seed-dimension-x12`): `privacy-row` 개인정보 처리방침 · `terms-row` 이용약관(둘 다 `›`, 문서 화면으로) · `contact-row` 문의하기(오른쪽 끝에 외부 링크 아이콘 `--seed-color-fg-neutral-subtle` — 메일 앱을 연다는 신호) · `version-row` 앱 버전(라벨 `--seed-color-fg-neutral` + 값 `t4Regular` `--seed-color-fg-neutral-muted` tabular, **눌리지 않는 줄** — `›` · 눌림 면 없음). 라벨은 먹, 흐리게 하지 않는다(준비중 아님).
- **문서 화면 틀**(`policy-document`, 처리방침 · 이용약관 공통): 상단 줄 = 뒤로 가기(`ActionButton ghost iconOnly`) **만**(맨 위). 본문에 큰 문서 제목이 있으므로 같은 글자를 바에 또 두지 않는다 — 큰 제목 글자 요소의 아랫면이 상단 아랫면 위로 올라가면 바에 같은 글자가 `t5Bold` 로 나타난다(설정과 같은 줄, 13-14 ③, 6-9. Q2-016). 본문은 읽기 전용 스크롤:
  - 문서 제목 `t7Bold` `--seed-color-fg-neutral` → 시행일 한 줄 `t3Regular` `--seed-color-fg-neutral-muted`(제목과 `--seed-dimension-x1`) → `Divider`(`--seed-color-stroke-neutral-muted`)
  - 조항 반복: 조항 제목 `t5Bold` → 본문 `t4Regular` `--seed-color-fg-neutral`(제목과 `--seed-dimension-x3`). 조항 사이 `--seed-dimension-x12`. 본문 안 목록은 항목 사이 `--seed-dimension-x2`.
  - `word-break: keep-all` + `text-wrap: pretty`. 폭 = 콘텐츠 폭(좌우 `--seed-dimension-spacing-x-global-gutter`), 하단 바 없음, 아래 여백 `--seed-dimension-spacing-y-screen-bottom`.
  - **목차 · 맨 위로 가기 (Q2-030)**: 시행일 줄 아래 `Divider` 앞에 **목차**를 둔다 — SEED `Accordion` 한 칸(머리 「목차」 `doc-toc-title` `t5Bold`, 처음엔 접힘 / SEED 접힘·펼침 모션 그대로). 펼치면 조항 제목을 줄마다 `ListItem`(높이 `--seed-dimension-x12`, 글자 `t4Regular` `--seed-color-fg-neutral`, 줄 사이 구분선 없음)로 보이고 누르면 그 조항 제목 위치로 이동한다(`scroll-margin-top` = 상단 높이, 13-14 ① 감시 줄 / 부드러운 이동, 움직임 줄이기에서는 즉시). 조항 제목 앞에는 번호가 붙는다(번호는 문구에 포함 — ux-writer). 문서 맨 끝, 마지막 조항 아래 `--seed-dimension-x12` 에 「맨 위로」(`doc-back-to-top`) `ActionButton variant=neutralOutline size=medium` 전폭 — 문서 화면의 주 행동은 없고(읽기 전용) 채운 버튼도 없다. 조항 제목 텍스트는 목차 항목과 같은 content 키(`doc-section-N-title`)를 쓴다(문구 두 벌 금지).
  - 로그인 시트의 약관 링크로 열면 시트가 열린 설정 위에 이 화면이 올라오고 뒤로 가기로 돌아온다. 법률 검토는 별도(출시 전 검토 필요 — build-log).

### 13-11. 고치기 · 영수증 표 — 줄 지우기 · 더하기 · 잠긴 합계 (Q-009 · Q-010 · Q-061 · Q-066 · Q-067 · Q-068)
| 요소 | 규칙 |
|---|---|
| 줄 지우기 `edit-line-delete` | 메뉴 카드 오른쪽 위 `ActionButton variant=ghost size=small`(아이콘 + 라벨 「지우기」, 둘 다 `--seed-color-fg-neutral` 한 색 — 아직 저장 전이라 위험 색이 아니다), 눌림 영역 `--seed-dimension-x12`. **움직임 · 되돌리기(Q2-005)**: 지우면 카드가 투명해지며(d2) 높이가 접히고(d4) 아랫줄이 따라 올라온다, 접히는 동안 그 자리 누름을 받지 않는다(그 자리에 올라온 아랫줄 「지우기」가 연달아 눌려 지워지지 않게), 초점은 다음 줄 이름 칸으로, 결과 토스트 `edit-line-removed-toast`(되돌리기 있음)가 선다 — 6-8 |
| 메뉴 더하기 `edit-line-add` | 메뉴 목록 아래 전폭 `ActionButton variant=neutralOutline size=medium`(앞 `+` 아이콘 · 라벨). 메뉴가 0줄이어도 **섹션 머리 · 이 버튼 · 합계 칸**이 보인다(`editing-no-menu`). 누르면 새 줄이 투명도 + 높이 펼침(d4)으로 들어오고 **하단 바에 가려지지 않게 화면 안으로 스크롤**하며 새 줄 이름 칸에 초점이 간다(6-8) |
| 금액 칸 | 천 단위 쉼표 표시 + 칸 끝 접미 「원」(`TextFieldSuffixText`), 숫자 오른쪽 정렬 tabular, 숫자 자판. 읽기 화면(`15,000원`)과 꼴이 같다 |
| **잠긴 합계 칸** `edit-total-field` | 메뉴 줄이 있으면 줄 합으로 자동 계산되고 입력할 수 없다: 면 `--seed-color-bg-neutral-weak`, 선 없음(입력 칸의 선 `--seed-color-stroke-neutral-weak` 를 빼서 입력 칸과 구분), 글자 `t4Bold` `--seed-color-fg-neutral` tabular, 오른쪽 끝에 자물쇠 아이콘 `--seed-color-fg-neutral-subtle`. 포커스 순서에서 빠진다(`aria-readonly`). 칸 아래 보조 줄 `edit-total-auto-note`(`t3Regular` `--seed-color-fg-neutral-muted`, `--seed-dimension-x1`)에 「메뉴 합으로 자동 계산돼요」 취지. 메뉴 0줄일 때만 일반 입력 칸(선 있음 · 직접 입력) |
| 원래 합계 보조 줄 `edit-total-original-note` (rv-q40) | 합계만 있던 방문(메뉴 0줄)에 메뉴 줄을 더해 합계 칸이 줄 합으로 잠기면, 칸 아래 **자동 계산 보조 줄(`edit-total-auto-note`) 바로 아래** 한 줄을 더한다: 「원래 합계 15,000원」 취지(금액은 읽기 화면과 같은 쉼표 + 「원」 꼴, tabular). `Text t3Regular` `--seed-color-fg-neutral-muted`, 두 보조 줄 사이 `--seed-dimension-x1`. 줄은 눌리지 않고 취소선 · 색 강조 · 경고 아이콘 없음(오류가 아니라 사실 알림). **줄 합과 원래 합계가 같으면 줄을 숨기고**, 줄을 모두 지워 합계 칸이 다시 직접 입력 칸이 되면 줄도 사라진다. 저장할 때 둘이 다르면 `total-mismatch-confirm`(13-1)이 뜬다 |
| 입력 칸 선 굵기 (f5-06 · 방문 상세 `TextField` = SEED `text-input` outline 과 한 기준 — 방문 상세 · 영수증 줄 고치기 `.cell-input`(이름 · 수량 · 단가) 모두) | 평상시 안쪽 1px 선: 방문 상세 SEED `TextField` 는 `--seed-color-stroke-neutral-weak`(4-1 재배선으로 `--op-ink-subtle`), 영수증 줄 고치기 `.cell-input` 도 **같은 토큰 `--seed-color-stroke-neutral-weak`**(사용자 결정 2026-12-02 · 이전 `stroke-neutral-muted` = `--op-line` 에서 바꿈) — **같은 토큰이라 두 곳이 같은 선 색 `--op-ink-subtle`** 이다(pg-01 · 선 대비 종이 위 3.59:1 · 약한 면 위 3.24:1 충족 · 평상시 1px 와 초점 2px 먹의 구분은 4-1). **초점 · 오류일 때는 칸 안쪽에 겹친 2px 선**(SEED 의 `::after` `border-width: 2px`)으로 바뀐다 — 초점 `--seed-color-stroke-neutral-contrast`(4-1 재배선 `--op-ink` 먹) · 오류 `--seed-color-stroke-critical-solid`(오류 + 초점도 위험색 그대로). 칸 크기 · 글 시작선은 바뀌지 않는다(바깥으로 굵어지지 않고 안쪽 덧선 · `box-shadow inset` 또는 가상 요소). 선 색 전환 `--seed-duration-d2`(0.1s · SEED text-input 과 같음 · d1 은 50ms 라 쓰지 않는다). 브라우저 기본 초점 윤곽은 끄고 이 선으로 대신한다. 측정: 초점 · 오류 칸 선 굵기 = 2 · 평상시 1. **위 초점 · 오류 안쪽 2px 먹 선 서술은 `TextField` · `.cell-input` 기준이다.** `FieldButton`(날짜 · 시각 칸)의 초점은 SEED 기본 outline 2px `--seed-color-stroke-focus-ring` 을 그대로 쓴다 |
| 오류 | 칸 선 `--seed-color-stroke-critical-solid`, 오류 문구 `t3Regular` `--seed-color-fg-critical`(13-2). 오류가 둘 이상이면 머리 아래 요약 한 줄(`edit-error-summary`, `t3Bold` `--seed-color-fg-critical`) + 저장 시 첫 오류 칸으로 스크롤 · 포커스(바 높이만큼 위에서 멈춤). 수량 오류 문구는 수량 칸 바로 아래. **고치면 바로 사라진다(Q2-032)**: 값이 유효해지는 순간 그 칸의 오류 선 · 문구가 사라지고(문구 · 요약 줄은 투명도 `--seed-duration-d3`, 오류 선 색은 위 「입력 칸 선 굵기」 행의 d2 로 평상시 선 색에 돌아온다), 오류가 0개가 되면 요약 줄 `edit-error-summary` 도 사라진다 — 저장을 다시 누를 때까지 남아 있지 않는다 |
| 합계 비움(pc-51) | 고치기에서 메뉴 줄을 모두 지우면 합계 칸은 **비어 있는** 일반 입력 칸이 된다(앞 줄 합을 옮겨 적지 않는다 — 총액을 지어내지 않음). 칸 안내 글자(placeholder)는 `--seed-color-fg-placeholder` |
| 메뉴 표(읽기) | 이름 `t4Bold`(먼저 읽히는 것) · 수량 · 단가 `t4Regular`. 합계 줄만 `t5Bold`. 표 머리 첫 칸은 섹션 제목 「메뉴」와 다른 낱말(`menu-name-label`) (Q-061 · Q-030) |
| 합계 정렬 | 합계 줄의 오른쪽 끝은 단가 열 오른쪽 끝과 같다. 줄 지우기 `×` 자리가 있는 표(영수증 결과 · 고치기)는 합계 줄에도 그 폭(`--seed-dimension-x12`)을 비운다 (Q-068) |
| 흐린 줄 | 흐리게 읽힌 줄은 글자 배지 「흐림」(`Badge variant=weak`)을 달고, 누르면 수량 · 단가 입력으로 바뀐다(`ReceiptTable` edit 모드 재사용, `receipt.result-row-edit`). 색만으로 구분하지 않는다 (Q-067). **4단계 F(20-5): 흐림 이유가 셋이어도 모양은 이 배지 하나 · 모든 줄이 눌려서 고쳐진다(흐린 줄은 표시만 다름) · 고치는 줄에서 이름도 입력 칸이 된다(20-6)** |
| 하단 바 | 편집 중 바는 「저장」 하나(13-7) |

### 13-12. 시트 · 칩 · 빈 상태 · 그 밖의 규칙 묶음
| 대상 | 규칙 | 근거 |
|---|---|---|
| 붙일 방문 고르기 시트 `visit-picker` | `BottomSheet`(위 모서리 `--seed-radius-r6`, 핸들). 제목 `t5Bold` → 방문 행 최대 4개(썸네일 `--seed-dimension-x12` · 식당 `t5Bold` · 날짜 `t3Regular` muted · `›` 없음, 줄 높이 `--seed-dimension-x14`) → 마지막 줄 「새 방문 만들기」(앞 `+`). 영수증 날짜에 가장 가까운 방문이 **맨 위**이고 줄 안 글자 「가까운 날짜」(`Badge variant=weak`)로 구분(색 아님). 행 탭 = 선택(시트에 별도 채운 버튼 없음) | Q-002 |
| 붙일 방문을 고르는 주 버튼 `attach-receipt` (receipt.result) | 기록함에서 연 영수증은 붙일 방문이 정해지지 않았으므로 **결과 위에 방문 줄(`attach-target`)을 두지 않는다**(rv-q23). 결과 맨 위는 영수증 사진 · 메뉴 표다. 단독 주 행동은 하단 바 `ActionButton variant=brandSolid size=large` 전폭 하나, 라벨 「붙일 방문 고르기」(`screens.receipt.result.attach-receipt`) — 이름이 이동(고르기)을 말하고 붙이지는 않는다. 누르면 `visit-picker` 시트가 올라오고, 시트의 행을 탭하는 것이 붙이기다(메뉴가 이미 있는 방문이면 `replace-confirm`). 채운 버튼은 이 하나 | Q-002 · rv-q23 |
| 붙일 방문 줄 `attach-target` + 라벨 `attach-target-label` (receipt.result-for-visit 만) | 방문이 정해진 길(방문 상세 「영수증 추가」)만 결과 맨 위에 두 줄 묶음: **라벨 「붙일 방문」**(`Text t3Regular` `--seed-color-fg-neutral-muted`) → 아래 `--seed-dimension-x1` → **읽기 줄**(`ListItem` 한 줄: 식당 `t4Bold` `--seed-color-fg-neutral` + 날짜 `t3Regular` muted). 읽기 줄은 눌리지 않는다 — `›` · 눌림 면 · 테두리 · 면 색 · 포커스 없음(버튼처럼 보이지 않게, ui-detail:H). 묶음 아래 다음 요소(사진)와 `--seed-dimension-x4`. 시트 없이 하단 주 행동 `attach-receipt`(`brandSolid` large, 이동 아닌 붙이기 이름 「영수증 붙이기」 계열 — 메뉴가 있으면 동작에 맞춘 이름)가 바로 붙인다. 라벨은 읽기 줄보다 약하다(3순위 글자) | Q-002 · rv-q23 |
| 식당 없이 둔 방문 `unmatched-kept` (옛 「식당 미정 · 두기」 — **23-7 이 대체**) | 제목 「식당 없이 둔 방문」 꼴(`t7Bold`) · 꼬리표 없음. 기록함 카드 이름 자리는 흐린 「식당 없음」(23-7)이고 「식당 미정」 묶음 · 보기에 세지 않는다. `set-place` 는 `neutralOutline size=medium` 보조, 주 행동은 하단 「기록함으로」(`brandSolid`) | Q-005 |
| 식당 없이 두기 `keep-without-place-button` | unmatched · unmatched-first-saved 의 `set-place`(주) 아래 `ActionButton variant=ghost size=medium`. 채운 버튼은 `set-place` 하나(12-5) | Q-005 |
| 사진첩 정리 완료 띠 **[26-2 · 26-1 로 대체 — 썸네일 띠 폐지, 카드 목록 `found-list` + 대표 도장]** | scan.done · done-first-saved: `result-summary`(`t7Bold`) 아래 찾은 방문 썸네일 최대 4장 한 줄(`PhotoSlot` `--seed-dimension-x14` · 모서리 `--seed-radius-r2` · 사이 `--seed-dimension-x2` · 왼쪽 시작 = 콘텐츠 왼쪽 선, 가로 스크롤 없음). 사진 없는 방문은 그릇 칸. 띠 아래 `--seed-dimension-x3` 에 사실 한 줄 `needs-check-line`(`t4Regular` `--seed-color-fg-neutral-muted`, 확인 필요 n건 · 독촉 문구 없음). 점선 칸 · 도장 없음 | Q-042 |
| 단독 주 행동 자리 | `primaryAction=single` 인 모든 상태(빈 · 오류 화면 포함)의 주 버튼은 **같은 하단 고정 바**(1절 하단 고정 영역 + 윗선)에 선다 — 화면마다 y 가 달라지지 않는다. **예외 두 곳**: ① settings 는 구역 목록 화면이라 `export-data` 를 「내 데이터」 구역 안(`local-storage-note` 아래)에 두고 하단 바를 쓰지 않는다. 형태는 `brandSolid` large 그대로 ② `nearby.empty` 는 주 행동이 가장 가까운 가본 식당 **한 줄**(`open-nearest-place`, 아래 근처 행)이라 하단 바 버튼이 없다(Q2-031). 영수증 `default` · `camera-unavailable` 은 단독이 아니라 같은 목적의 두 경로(collection)라 하단 바에 같은 폭 두 버튼이 선다(13-16) | Q-040 · Q2-031 |
| 빈 · 오류 상태 짜임 | 한 짜임으로 통일: `ContentPlaceholder` 가운데 세로 정렬 = 그림(14절) → 제목 `t5Bold` `--seed-color-fg-neutral` → 본문 `t4Regular` `--seed-color-fg-neutral-muted`(문장마다 한 줄 · balance) → 하단 바 주 행동. 오류도 같은 짜임(왼쪽 정렬 전폭 상자 금지). 목록이 화면에 남는 부분 오류(`home.error`)만 위 띠(13-5 ①)로 알린다 | Q-033 |
| 근처 행 | 모든 상태 같은 줄 형식: 식당명 `t5Bold` / 지난 메뉴 `t3Regular` muted / 「n번 갔어요」 + 평가 `Badge variant=weak`(평가 없으면 글자 「평가 없음」 muted로 줄 높이 고정) / 오른쪽 거리 + `›`. 목록 위 구분선은 다른 선과 같은 `--seed-color-stroke-neutral-muted` 1px. **`nearby.empty` 의 한 줄(Q2-031)**: 안내 본문 아래 `PlaceRow` 한 줄이 그대로 주 행동이다 — 같은 줄 형식(썸네일 · 식당명 · 지난 메뉴 · 방문/평가 · 거리 + `›`)에 위 구분선, 줄 전체가 눌림 영역(높이 `--seed-dimension-x16` 이상, 눌림 바탕 `--seed-color-bg-neutral-weak-pressed`)이며 testid `open-nearest-place` 를 줄에 단다. 별도 채운 버튼 · 「가장 가까운 곳 보기」 버튼을 줄 아래에 두지 않는다. **이유가 있는 방문이면 셋째 줄 평가 Badge 오른쪽에 읽기 전용 이유 글자(16-6)가 선다** | Q-047 · Q-086 · Q2-031 |
| 구분선 | 모든 구분선은 `--seed-color-stroke-neutral-muted` 1px 한 가지. 먹색 이중선은 기록함 제목 줄 전용(1절) | Q-086 |
| 검색 둘째 줄 | 방문 행의 둘째 줄은 **메뉴로 고정**, 메뉴가 없을 때만 「메뉴 기록 없음」(muted). 금액을 둘째 줄에 섞지 않는다. 결과 구역 머리 「식당」 · 「방문」(`t6Bold`)을 둔다 | Q-072 · Q-071 |
| 식당 상세 메타 | 이름 `t7Bold` → 메타 줄 `t4Regular` muted 「분류 · n번 갔어요 · 마지막 방문 …」 한 줄(길면 balance 두 줄) → 위치 있으면 `see-on-map` = `ActionButton variant=ghost size=medium`(지도 아이콘, 눌림 `--seed-dimension-x12`). 눌림 상자 패딩은 구역 사이 간격에 **더하지 않는다** — 아래 구역과의 간격은 `--seed-dimension-x12` 한 번(눌림 x12 는 투명 패딩이므로 음수 여백으로 상쇄, Q2-029) | Q-074 · Q2-029 |
| 사진 없는 칸 | `PhotoSlot` empty: **점선 · 선 테두리 없음**. 면 `--seed-color-bg-neutral-weak` + 칸 폭의 60% 그릇 그림(분류별 4종, 14절 16행). 업로드 칸처럼 보이는 모양 금지. **방문 상세에서는 이 칸을 쓰지 않는다** — 사진이 없으면 접는다(17-6) | Q-027 |
| 영수증 고르기 칸 | `receipt.default` 의 `pick-area` 는 점선 없는 안내 그림 자리(눌리지 않음, 면 `--seed-color-bg-neutral-weak` · 모서리 `--seed-radius-r3`)이고 누르는 것은 하단 두 버튼(`take-receipt` 메인 · `pick-receipt`, 13-16)뿐 | Q-027 · F-REC |
| 첫 기록 순간 | 첫 저장 안내 상자(`first-save-note`) 왼쪽에 「첫 기록」 인주 도장(`SealStamp` 변형, 크기 `--seed-dimension-x12`, 14절 19행). 도장은 화면 합계 2 이하(그림 속 인주 포함). 안내 상자 모양(12-4)은 그대로 | Q-043 |
| 재방문 알림 곁글 | (`unrated` 한정 — `default` 는 펼침이 없어 `expand-hint` 가 없다, 22절) 접힌 알림 카드 아래 곁글 `Text t3Regular` muted(펼치는 방법)와 `mock-note`(목업 안내)를 **접힌 상태에도 같은 자리**에 둔다. 펼친 뒤 접기 버튼은 눌림 · 포커스 면이 남지 않고(`:focus-visible` 에서만) 카드 모서리에서 `--seed-dimension-x2` 안쪽에 둔다 | Q-084 · Q-085 |
| 평가 아이콘 | 알림 평가 버튼 3개는 라벨 앞에 선 아이콘(웃는 그릇 · 그릇 · 엎은 그릇, 14절 20행) — 색으로 좋고 나쁨을 가르지 않는다(`neutralWeak` 유지) | Q-116 |
| 평가 완료 | `rated-note` 상자 왼쪽 인주 도장형 체크(14절 21행) + 고른 평가 글자 + **저장된 대상(지난 방문의 메뉴 또는 날짜, 22-4)**. 화면 도장 합계 2 이하 | Q-117 · pc-147 |
| 권한 거부 보조 | `open-photo-settings` = `ActionButton variant=ghost size=medium`(눌림 `--seed-dimension-x12`), 주 행동 아래 `--seed-dimension-x2` (앱 기준 · 웹에서 닿지 않음) | Q-052 |
| 최근 기록 새 방문 표시 | (Q-042 기록함 표시는 이번 라운드에서 만들지 않는다 — 결과 화면의 썸네일 띠와 토스트로 대신) | Q-042 |

### 13-13. 이 라운드의 간격 리듬 요약 (visual-spec 과 같음)
섹션 ↔ 섹션 `--seed-dimension-x12` · 섹션 머리 ↔ 내용 `--seed-dimension-x3` · 제목 묶음 안 `--seed-dimension-x1`~`x2` · 단독 주 버튼 바 안쪽 위 `--seed-dimension-x3` 아래 `--seed-dimension-x4`. 일시 줄 ↔ 「메뉴」 섹션(방문 상세)은 `--seed-dimension-x8`(x12 에서 줄임 — 첫 화면에 합계가 들어오게, Q-037, 카탈로그 밖 결정 → visual-spec uncataloged).

### 13-14. 상단 영역(GNB) 고정 — 스크롤 화면 전부 (3라운드, 사용자 결정 2026-11-08)
> 스크롤이 있는 화면은 상단 영역을 화면 위에 고정한다. 대상: 기록함(home 전 상태) · visit-detail · place-detail · search · nearby · settings · policy-document · receipt · register-confirm. **제외**: map.default · map.loading · map.locate-*(스크롤하지 않는 화면 — 지금 모양 그대로) · onboarding · login · 영수증 camera / camera-review(촬영 화면은 13-16 의 자기 모양). scan 5상태와 map.empty · map.error 는 고정이 필요한 긴 화면은 아니지만 **상단 모양은 그 밖 화면과 같은 ScreenTopBar 형**이다(Q2-016 — 옛 `TopBar` 를 쓰지 않는다: 뒤로 아이콘 = 본문 왼쪽 선, 제목 = 뒤로 오른쪽 `--seed-dimension-x1`). 상단 바뀜의 시간 · 이징은 **6-9 모션 체계가 정한다**(예전의 「즉시」를 대신한다). **하단 고정 바는 상태 전환이 없고, 예외는 home 목록 상태의 `bottom-bar` 하나뿐이다 — 스크롤에 따라 `transform` 으로 아래로 숨는다(28절, 높이 · 배치 불변).** 값은 모두 SEED 토큰이다.

**① 부품과 고정 방식**
| 항목 | 규칙 |
|---|---|
| 부품 | Custom `ScreenTopBar`(custom-registry). SEED 에는 쓸 수 있는 고정 상단 바가 없다 — `@seed-design/css` 에 `app-bar` 레시피는 있으나 stackflow 전용이고 `@seed-design/react` 2.6.1 은 AppBar 를 내보내지 않는다(설치본 확인). 안에서는 SEED `ActionButton` · `Text` · `HStack` · `ImageFrame` 만 쓴다. 지금의 `TopBar`(src/ui/Frame.tsx)를 이것으로 바꾼다 |
| 고정 방식 | `position: sticky; top: 0` — 화면 틀(`.app-frame`)의 스크롤 영역 안에서, 하단 `.bottom-bar` 와 같은 방식(`position: fixed` 는 쓰지 않는다: 폭 360~480 유동 틀을 따라가야 한다). 윗부분은 `padding-top: var(--seed-safe-area-top)` |
| 쌓임 순서(z-index) | 본문 `0` < 상단 영역 · 하단 고정 바 · 예시 띠 `1` < 시트 · 확인 창 · 딤(SEED 기본 `2`) < 결과 토스트 `5`. 본문 안 요소는 `z-index` 1 이상을 쓰지 않는다(필요하면 그 부분을 `isolation: isolate` 로 가둔다). 시트 · 확인 창의 딤은 상단 영역까지 덮는다 |
| 예시 띠와 함께 | 예시 모드 띠(12-3)가 서는 화면은 띠(위) + 상단(바로 아래)을 **한 고정 묶음**(같은 sticky 컨테이너)으로 둔다. 따로 `top` 값을 어림하지 않는다 |
| 높이 | 줄 높이 = 폭 390 이상 `--seed-dimension-x14`(56) · 390 미만(360) `--seed-dimension-x12`(48) — 13-7 의 단일 전환 지점. 맨 위에 안전 영역 `--seed-safe-area-top` 을 더한다. **360×800 합산**: 상단 48 + 하단 고정 바 80(버튼 `x13` 52 + 위 `x3` 12 + 아래 `x4` 16) = 128 = 화면 16%. 390×844: 56 + 80 = 136 = 16.1%. 두 크기 모두 본문이 83% 이상 |
| 검색 칸이 같이 고정되는 화면 | search · register-confirm.find-place · find-place-empty 는 칸이 화면의 주인공이라 칸까지 같은 고정 묶음에 둔다: 줄 아래 칸(`--seed-dimension-x12`) + 칸 아래 `--seed-dimension-x2`. 합산(360): 줄 48 + 칸 줄 62 = 110(find-place-empty 는 하단 바 80 포함 190 = 화면 23.8%, 25% 이하). 구분선은 묶음의 맨 아래에 선다 |
| 위아래 감시 | 맨 위인지(스크롤 중인지)는 본문 첫 줄 앞에 둔 1px 감시 요소를 `IntersectionObserver` 로 본다(스크롤 이벤트로 계산하지 않는다). 상단 바가 가리는 높이만큼 본문 안 앵커 이동은 `scroll-margin-top` 을 상단 높이로 둔다 — 오류 칸으로 스크롤할 때도 칸이 상단 아래에 멈춘다(13-7 하단 바 규칙과 쌍) |
| 시트 · 확인 창 | 열리면 상단은 딤 뒤로 가려진다. 상단 버튼은 창이 열린 동안 포커스가 가지 않는다(SEED 포커스 가둠) |

**② 상단 상태 — 사진 없는 상단 (기록함 · 그 밖 화면)**
| 상태 | 바탕 | 아래 경계 | 비고 |
|---|---|---|---|
| 맨 위(스크롤 0) | `--seed-color-bg-layer-default`(종이) | **없음** — 1px 자리는 남기고 색만 `--seed-color-bg-transparent`(높이가 흔들리지 않는다) | 경계도 그림자도 없다 |
| 스크롤 중(스크롤 > 0) | 같음 | 1px `--seed-color-stroke-neutral-muted` **구분선** (색이 투명 → 선 색으로 `--seed-duration-d2` + `--seed-timing-function-easing`, 6-9) | 13-12 「구분선은 한 가지」를 따른다. 그림자(`--seed-shadow-*`)는 쓰지 않는다 — 종이 톤 위 그림자는 탁하고 앱의 다른 선과 종류가 갈린다 |
- 기록함은 이중 먹선 제목 줄(1절)이 본문에 남고 스크롤과 함께 올라간다. 고정되는 것은 로고 줄뿐이다.

**③ 화면별 구성**
| 화면 | 고정 구성 |
|---|---|
| 기록함(home 전 상태: default · needs-check · loading · empty · error · demo-edited) | 왼쪽 로고 lockup(`ImageFrame` 높이 `--seed-dimension-x9`, 왼쪽 끝 = 본문 왼쪽 선) · 오른쪽 **미식 지도 · 검색 · 설정**(`map-button` · `search-button` · `settings-button`). 버튼은 아이콘(`--seed-dimension-x5`) 위 + 짧은 글자(`t1Regular`) 아래의 지금 모양(rv-02)이고 각 눌림 영역 가로 · 세로 `--seed-dimension-x12`. 세 버튼 폭 합 144 + 로고(약 130) + 좌우 여백 = 360 안에 들어간다. 로딩에서도 실물로 서 있다(13-7 Skeleton 일치). **목록이 보이는 모든 상태에서 같다(needs-check 포함 · Q2-016)** — needs-check 도 왼쪽이 뒤로가 아니라 로고이고, 되돌아가는 길은 본문 제목 줄 오른쪽의 보조 「전체 보기」(`back-to-all`, `ActionButton variant=ghost size=small`, 눌림 `--seed-dimension-x12`)다. 빈 기록함(empty)은 로고 + 설정 하나(지도 · 검색은 기록이 생긴 뒤) |
| 그 밖 화면(nearby · register-confirm 전 상태 · receipt 전 상태(default · loading · result 계열 · error · camera-unavailable · camera-review) · scan 5상태 · map.empty · map.error · visit-detail.editing 계열 · place-detail.share-fallback) | **뒤로 + 제목**. 뒤로 = `ActionButton variant=ghost size=small layout=iconOnly`, 눌림 `--seed-dimension-x12`, 아이콘 왼쪽 끝 = 본문 왼쪽 선(첫 버튼 `margin-inline-start: calc(var(--seed-dimension-x3) * -1)`). 제목 = `Text t5Bold` `--seed-color-fg-neutral` 한 줄, 뒤로 버튼 오른쪽 `--seed-dimension-x1`, 말줄임 없이 들어가는 짧은 자리 이름이다(13-5: 앱바 제목 ≠ 본문 제목) |
| 큰 제목이 본문에 있는 화면(settings · **policy-document 의 처리방침 · 이용약관**, Q2-016) | 맨 위에는 **뒤로만**(큰 제목 `screen-title` `t8Bold` / 문서 제목 `doc-title` `t7Bold` 가 본문에 보이므로 같은 글자를 바에 두지 않는다 — 문서 화면에서 바 제목 아래 같은 제목이 또 서지 않는다). **큰 제목 글자 요소(`Text`)의 아랫면**이 상단 아랫면에서 `--seed-dimension-x2` 아래에 닿는 순간 바에 같은 글자가 `t5Bold` 로 나타난다(`--seed-duration-d3` + `easing` + `--seed-dimension-x1` 올라옴, 6-9). 글자를 감싼 div 가 아니라 글자 요소를 감시해 큰 제목도 바 제목도 없는 구간이 생기지 않는다(Q2-007). 구분선은 스크롤 중(②) |
| 제목 없는 그 밖 화면(visit-detail.empty · place-detail.empty) | 뒤로만. 제목 칸은 비워 둔다(본문 `empty-title` 이 말한다) |
| 검색 계열(search · find-place · find-place-empty) | 뒤로(+ find-place 계열은 제목 `nav-title`) 줄 + 검색 칸(위 ① 표) |

**④ 사진으로 시작하는 상세 (visit-detail 읽기 상태 · place-detail)** — 4단계 (Q2-007, 사용자 결정 2026-11-08)
visit-detail 읽기 상태 = default · auto-decided · unmatched · save-blocked · first-saved · unmatched-first-saved · unmatched-kept · loading. place-detail = default · loading. 사진 불러오기에 실패한 칸은 같은 사진 칸으로 본다. **이 기기에 보여 줄 사진이 없는 방문(no-photo · photo-unavailable · photo-add-failed)은 사진 칸이 없다 — 상단 바는 ③ 모양으로 처음부터 서고 맨 위 경계는 없다(17-6 ②).** 고정되는 것은 visit-detail = 뒤로 · 더 보기, place-detail = 뒤로. (visit-detail.save-blocked 는 지금도 더 보기가 없다 — 있는 것만 둔다.) 사진 칸이 **화면 맨 위(안전 영역 포함)에서 시작**하고 상단은 그 위에 겹쳐 선다(상단 아래 여백을 상단 높이만큼 음수로 둔다 — 사진 비율 390 4:3 · 360 16:10 은 13-7 그대로).
| 상태 | 상단 바탕 · 경계 | 버튼 | 제목 |
|---|---|---|---|
| ① 맨 위 | 투명(`--seed-color-bg-transparent`), 경계 없음 | **사진 위 원형 바탕** 위의 아이콘 | 없음 |
| ② 스크롤 중(사진이 지나가는 동안) | ①과 같음. 사진 아랫면이 상단 아랫면에 닿기 **전 마지막 `--seed-dimension-x14` 구간**에서만 ③ 으로 바뀌는 중(스크롤 연동, 6-9) | 구간 안에서 아이콘이 가로 `--seed-dimension-x2` 옮겨 간다 | 없음 |
| ③ 사진이 지난 뒤 | 종이 `--seed-color-bg-layer-default` + 1px `--seed-color-stroke-neutral-muted` 구분선 | 원형 바탕 사라짐. **버튼 자리가 다른 종이 바탕 화면과 같다**: 뒤로 아이콘 왼쪽 끝 = 본문 왼쪽 선(측정 아이콘 x17), 더 보기 아이콘 오른쪽 끝 = 본문 오른쪽 선 | 없음(식당 이름 줄이 아직 본문에 보인다) |
| ④ 본문 식당 이름 줄이 지난 뒤 | ③ 과 같음 | ③ 과 같음 | 식당 이름 `t5Bold`, 뒤로 버튼 오른쪽 `--seed-dimension-x1`(측정 제목 x57 — 다른 화면과 같다) |
- **「사진을 지났다」(② → ③) 기준점**: 사진 칸의 **아랫면이 상단 영역 아랫면(= 상단 높이 + 안전 영역)에 닿는 순간 전환이 끝나야** 한다 — 같은 말로 `scrollTop ≥ 사진 칸 높이 − 상단 높이`에서 ③ 완성, 그보다 `--seed-dimension-x14` 앞에서 시작(투명 바 뒤로 본문 글이 비치기 전). 진행은 스크롤 연동(`animation-timeline: scroll()` 등 CSS 스크롤 연동, 또는 passive `scroll` + `requestAnimationFrame` 이 CSS 변수에 쓰는 것)을 권한다. 연동이 어려우면 사진 칸 `IntersectionObserver`(rootMargin 위쪽 = 음수 (상단 높이 + `--seed-dimension-x14`))로 바뀌는 시점을 잡아 같은 세 변화를 `--seed-duration-d3` 로 교차시킨다.
- **④ 제목이 나타나는 시점 (이중 표기 없음)**: 본문 **식당 이름 줄 글자 요소의 아랫면**이 상단 아랫면에서 `--seed-dimension-x2` 아래에 닿는 순간 제목이 올라오기 시작한다(`IntersectionObserver` 가 이름 `Text` 를 본다 — 이름을 감싼 div 가 아니다). 제목이 나타났을 때 본문 이름 줄은 이미 상단 아래로 지나갔거나 지나가는 중이라 같은 이름이 바와 본문에 위아래로 나란히 서지 않는다. **360 에서 스크롤 끝까지 가도 이름 줄이 지나가지 않으면 제목은 나타나지 않는다**(③ 상태로 끝 — 바 제목과 본문 이름이 붙은 채 멈추는 일이 없다). 식당이 비어 있는 방문은 그 상태의 `place-name` 글자를 제목으로 쓴다.
- **원형 바탕(① ② 에서만)**: 지름 `--seed-dimension-x10`(40), `--seed-radius-full`, 눌림 영역은 지름과 별개로 `--seed-dimension-x12`(투명 패딩, 13-6). 면 `--seed-color-bg-layer-default`(종이) · **투명도 없음**(불투명 — 투명하면 사진 밝기에 따라 아이콘 대비가 흔들린다. ② 구간에서 사라질 때만 투명도가 움직인다) · 아이콘 `--seed-color-fg-neutral`(먹) `--seed-dimension-x6`. 아이콘 ↔ 면 대비 ≈ 15:1(먹 `#22201C` ↔ 종이 `#FFFDF8`, 3:1 이상 — measure 로 확인). 사진과 면을 가르는 것은 선이 아니라 `--seed-shadow-s1`(떠 있는 버튼 규칙, 5절). 눌림 면 `--seed-color-bg-layer-default-pressed`. ① 에서 원의 바깥 끝 = 본문 왼쪽(오른쪽) 선(`--seed-dimension-spacing-x-global-gutter`).
- **③ 에서 원형 바탕은 사라진다**: 면 `--seed-color-bg-transparent` · 그림자 없음(바탕이 이미 종이라 종이 원이 보이지 않는다). 아이콘 크기는 그대로, **자리는 ① 의 원 가운데에서 ③ 의 「그 밖 화면」 값으로 `--seed-dimension-x2` 옮겨 선다**(옛 규칙 「버튼이 움직이지 않는다」는 사용자 결정으로 바뀌었다 — 바뀐 뒤 같은 종이 바탕 화면과 8 어긋나던 것을 없앤다). 이동은 ② 구간의 스크롤 연동 안에서 일어나 순간 이동이 없다.
- **제목(④ 에서만)**: 식당 이름 `Text t5Bold` `--seed-color-fg-neutral` **한 줄**(`white-space: nowrap`). 칸 = 뒤로 · 더 보기 사이 남은 폭(360: 약 224). 넘치면 **끝 낱말을 지키고 앞을 말줄임**한다(같은 이름 지점을 가르는 끝말 보존, pv-14): 이름의 **마지막 낱말(공백 뒤, 공백 제외 8자 이내)** 은 `flex: none` 으로 먼저 자리를 차지하고, 그 앞부분이 `overflow: hidden; text-overflow: ellipsis` 로 줄어든다. 낱말이 하나뿐이면 끝에서 말줄임. 전체 이름은 본문 이름 줄(최대 두 줄)에 있다. 제목이 없는 ①②③ 에서는 요소를 그리지 않는다(`display: none`, 읽어 주지 않는다).
- 편집 중(editing · editing-invalid · editing-no-menu)은 사진이 없으므로 「그 밖 화면」(뒤로 + `nav-title`)을 따른다. loading 은 사진 뼈대가 그 자리이므로 ①(제목 없음)만. empty 는 사진이 없는 「제목 없는 그 밖 화면」.

**⑤ 확인(measure)**: ⓐ 대상 화면에서 스크롤한 뒤에도 상단 윗면 y = 0(안전 영역 밖에서) ⓑ 맨 위 경계 없음 · 스크롤 후 1px 선 ⓒ 높이 390 = 56 · 360 = 48 ⓓ 원형 바탕 아이콘 ↔ 면 ≥ 3:1 ⓔ ③ 에서 제목 한 줄(높이 = 한 줄) · 끝 낱말 보존 ⓕ 시트를 연 상태 스크린샷에서 상단이 딤에 덮임 ⓖ 360×800 에서 상단 + 하단 바 ≤ 화면 17%(검색 계열 25%, **하단 바가 두 줄인 화면은 25% — 아래 예외**) ⓗ(Q2-007) 사진 상세를 스크롤하는 동안 ③ 으로 바뀌는 구간에서 투명 바 뒤로 본문 글이 비치지 않음 · ④ 제목이 나타난 프레임에 본문 이름 줄이 상단 아래로 지나가 있음 · ③ 의 뒤로 아이콘 x와 제목 x 가 그 밖 화면(nearby · settings)과 같음 ⓘ(Q2-007) 설정 · 문서 화면 스크롤 전 구간에서 큰 제목이나 바 제목 중 하나는 늘 보임.

**⑥ 고정 영역 상한의 예외 — 하단 바가 두 줄인 화면 · 안내 한 줄 + 버튼 바 · 예시 띠 화면 (Q2-018, 사용자 결정 2026-11-08 · 범위 확정)**: 하단 바에 **버튼이 위아래 두 줄**인 화면(visit-detail.unmatched · unmatched-first-saved 의 「식당 정하기」 + 「기록함으로」, receipt.result · result-for-visit · result-row-edit 의 주 버튼 + 「다른 사진 고르기」)은 상단 + 하단 고정 영역의 상한을 **화면의 25%** 로 둔다(본문이 기준 화면 390×844 · 360×800 에서 스크롤 없이 들어가고, 560 높이 같은 작은 창에서 본문이 줄어드는 것은 허용). 화면은 그대로 둔다. 예외의 범위는 셋이다: ① 버튼이 위아래 두 줄인 바 ② 안내 한 줄 위에 버튼 줄이 있는 바(**receipt 의 `receipt-ocr-notice` 는 F-8 수정 라운드 2026-12-02 에 본문으로 옮겨 이 예외에서 빠졌다** — 20-20) ③ **예시 모드 띠가 서는 화면**(home.demo-edited 등 — 띠 + 상단 + 하단 바). 이 세 경우는 25%, 17% 상한은 그 밖 화면에 그대로다. 버튼 하나 바 높이는 계산식 그대로(버튼 `--seed-dimension-x13` + 위 `--seed-dimension-x3` + 아래 `--seed-dimension-x4` = 80, 윗선 1px 별도) — 예시 띠 화면에서 84 로 재졌다면 바 안에 계산식 밖 여백이 더해진 것이므로 코드를 계산식에 맞춘다.

### 13-15. 3라운드 요소 규칙 — 영수증 크게 보기 · 지금 식당 줄 · 지도 위치 안내 (rv-q28 · rv-q76 · rv-q77 · rv-q75)
**영수증 썸네일 「누를 수 있음」 표시 · 크게 보기 창 (receipt.result · result-for-visit · result-row-edit 만 — loading 은 누를 수 없다)**
| 항목 | 규칙 |
|---|---|
| 확대 표시 | 썸네일 **오른쪽 아래 모서리 안쪽** `--seed-dimension-x1` 에 확대 아이콘 원: 지름 `--seed-dimension-x6`(24), `--seed-radius-full`, 면 `--seed-color-bg-neutral-inverted`(먹) · 아이콘 `--seed-color-fg-neutral-inverted`(종이) `--seed-dimension-x4`. 아이콘 이름은 P4 가 설치된 아이콘 패키지에서 확인(돋보기 + 또는 확대 표시, 추측 금지). 보이기만 하는 표시이고(읽어 주지 않는다 `aria-hidden`) 눌림은 썸네일 전체가 받는다. 눌림 영역 가로 · 세로 `--seed-dimension-x12` 이상(썸네일이 그보다 작으면 투명 패딩, 13-6). 썸네일 모서리 `--seed-radius-r2` 그대로. 점선 · 테두리 · 그림자 없음 |
| 누르면 | `thumb-zoom-dialog`: `ContentDialog` + `confirm-dialog` 클래스(13-1 모양 · 모서리 `--seed-radius-r4`). 제목 = **대상 이름** `thumb-zoom-title` 「영수증 사진」(`t5Bold`) — 행동 이름(`thumb-zoom` = 썸네일의 접근성 이름 「영수증 사진 크게 보기」)과 다른 글자. 사진 `ImageFrame`(폭 100%, `object-fit: contain`, 높이 최대 `60dvh`, 모서리 `--seed-radius-r2`, 창 안 좌우 `--seed-dimension-x5`), 제목 ↔ 사진 `--seed-dimension-x3`. 푸터는 닫기 하나 `ActionButton variant=neutralOutline size=large`(`--seed-dimension-x13`) 전폭 `thumb-zoom-close`(「사진 닫기」), 사진 ↔ 푸터 `--seed-dimension-x4`(13-1 ③ 와 같은 Footer 위 여백 하나). 닫기 X · 보조 버튼 없음, 바깥 눌러 닫기 · Esc 는 SEED 기본 |
| 열려 있는 동안 | 결과 토스트는 닫힌다(13-4) |

**식당 바꾸기 길의 지금 식당 줄 `current-place-row` (register-confirm.default · 주소에 방문 id 가 있고 식당이 이미 있는 진입만)**
| 항목 | 규칙 |
|---|---|
| 머리 제목 | 이 길에서만 `nav-title` 대신 `change-place-title` 「식당 바꾸기」(`t5Bold`, 상단 고정 제목 13-14). 식당 정하기(빈 방문) 길은 지금 그대로 |
| 자리 | `question` 아래 · 후보 목록 위. 위 `--seed-dimension-x3` · 아래 `--seed-dimension-x3` 뒤 구분선(`--seed-color-stroke-neutral-muted` 1px) 하나로 후보 목록과 갈린다 |
| 모양 | **읽기 줄** — 눌리지 않는다(`›` · 눌림 면 · 테두리 · 면 색 · 포커스 없음, 후보 행과 한눈에 달라야 한다: ui-detail:H). `HStack` 한 줄 높이 `--seed-dimension-x12` 이상: 왼쪽 식당 이름 `Text t5Bold` `--seed-color-fg-neutral`(최대 두 줄, `keep-all`), 오른쪽 `Badge variant=weak tone=neutral size=medium` 「지금 식당」(`current-place-badge`, 13-8 정보 칩과 같은 계열 · 한 줄). 거리 · 지난 방문 열은 두지 않는다 |
| 위계 | 후보 행(눌러서 고르는 주인공)보다 약하다 — 이름은 후보 행 식당명과 같은 `t5Bold` 이지만 배지 · 구분선으로 「읽기」임이 드러나고, 도장 · 인주 없음(7절 도장 개수) |
| 후보 목록에서 지금 식당을 뺀다 (Q2-019) | 이 길의 후보 목록에는 **지금 식당을 넣지 않는다**(바로 위 읽기 줄이 이미 말해 준다). 「가장 가까워요」는 남은 후보 중 가장 가까운 곳에 붙는다. 같은 식당이 후보로 남는 길이 생기면 그 줄은 고르는 줄이 아니라 `current-place-badge` 달린 읽기 줄 모양(`›` 없음)이어야 한다 |
| 같은 식당을 고르면 | 바꾸지 않고(기록 변경 없음) 「바꿨어요」 토스트도 없이 방문 상세로 돌아간다 — 화면 모양 변화 없음(코드 몫) |

**지도 현재 위치 버튼의 결과 셋 (map.locate-denied · map.locate-unsupported · map.locate-out-of-range — pc-59: map.default 에서 상태로 옮김, 모양은 그대로)**
| 결과 | 모양 |
|---|---|
| 거부(`location-denied-dialog`) | `ContentDialog` + `confirm-dialog`(13-1 한 규칙). 제목 `location-denied-title` · 설명 `location-denied-body`. 가로 두 칸: 왼쪽 「닫기」`location-denied-close`(`neutralOutline`) · 오른쪽 「다시 시도」`location-denied-allow`(`brandSolid` — 지우는 창이 아니므로 `criticalSolid` 아님). **브라우저가 다시 묻지 않는 거부(권한이 `denied` 로 굳음)이면 「다시 시도」를 두지 않고** 12-1 의 한 버튼 창(`brandSolid large` 전폭 닫기 하나)으로 그리며 설명은 설정에서 허용하는 방법을 말한다(rv-q75 · 문구 ux-writer) |
| 미지원(`location-unsupported-toast`) · 범위 밖(`location-out-of-range-toast`) | 13-4 결과 토스트 한 종류(`Snackbar` · 먹 면 · 되돌리기 없음 · 4초). 지도 화면의 토스트는 **현재 위치 버튼 윗면 + `--seed-dimension-x3`** 위에 서서 버튼을 가리지 않는다(`SnackbarAvoidOverlap` 로 버튼 높이를 피한다). 한 번에 하나 — 셋이 같은 버튼에서 갈리므로 창과 토스트가 동시에 뜨지 않는다 |

### 13-16. 영수증 촬영 — 두 경로 버튼 · 촬영 화면 · 확인 · 카메라를 쓸 수 없음 (F-REC · pc-54~58, 사용자 결정 2026-11-08)
> 앱 안에서 영수증을 찍는다(PRD SCR-06 · UF-03 · F2). 상태: default · **camera-starting**(권한 대기) · **camera**(영상) · **camera-dismissed**(묻기 창을 닫음) · **camera-unavailable**(막아 둠) · **camera-unavailable-no-device** · **camera-unavailable-unsupported** · **camera-review**(찍은 사진 확인) · loading · result 계열 · error. 새 Custom 은 `CameraViewfinder`(영상 칸 + 가이드 프레임) · `ShutterButton`(셔터) 둘이다(등록부). 나머지는 SEED 조합. 근거: ref:payhere · ref:sato(analysis ux-12 · vis-03 · vis-09) · prd.

**① 하단 바 — 같은 폭 두 버튼 (나란히)**
| 상태 | 왼쪽 (테두리 `neutralOutline`) | 오른쪽 (채움 `brandSolid` · 메인) | 고지(본문 안 — 20-20) |
|---|---|---|---|
| default | 「사진에서 고르기」 `pick-receipt` | 「영수증 찍기」 `take-receipt` | `receipt-ocr-notice` |
| camera-review | 「다시 찍기」 `retake-photo` | 「이 사진 쓰기」 `use-photo` | `receipt-ocr-notice` |
| camera-unavailable · camera-unavailable-unsupported | 「사진에서 고르기」 `pick-receipt` | 「휴대폰 카메라로 찍기」 `use-phone-camera` | `receipt-ocr-notice` |
| camera-dismissed | 「사진에서 고르기」 `pick-receipt` | 「다시 시도」 취지 `retry-camera`(→ camera-starting. 설정 안내 없음) | `receipt-ocr-notice` |
| **camera-unavailable-no-device** | **「사진에서 고르기」 `pick-receipt` 하나 — `brandSolid large` 전폭, single**(「휴대폰 카메라로 찍기」는 없다 — 기기에 카메라가 없다) | — | `receipt-ocr-notice` |
- 배치는 13-1 확인 창과 같은 방식: 하단 바 안 `HStack`(`gap="x2"`)에 `ActionButton size=large`(`--seed-dimension-x13`) 둘을 `flexGrow={1}` 로 놓아 **같은 폭 · 같은 높이**. 채운 버튼은 화면에 하나. 한 칸 라벨은 공백 제외 **7자 이내 · 한 줄**(360 에서 줄바꿈 없이, 13-1 · 13-7) — 「휴대폰 카메라로 찍기」(9자)는 넘으므로 ux-writer 가 「휴대폰으로 찍기」(7자)처럼 줄인다.
- `receipt-ocr-notice`(12-4 `Callout tone=neutral`)는 사진이 글자 읽기 서비스로 나가기 전인 모든 상태에 둔다(camera 영상 중에는 아직 나가지 않으므로 없음). **자리는 본문이다**(F-8 수정 라운드 · 20-20) — 하단 바는 **버튼 한 줄만**이라 13-14 ⑥ 의 25% 예외 ②(안내 줄 + 버튼 줄 바)에 더는 해당하지 않고 일반 상한(17%)을 따른다.
- 주 행동 정책은 두 버튼이면 collection(「같은 목적의 두 경로」, 7절), no-device 는 single. 오류(error)는 위 버튼 `retake-receipt`(「다시 찍기」 → camera, `brandSolid large` 전폭) 아래 `pick-receipt` 「사진에서 고르기」(`neutralOutline medium`, 앞 이미지 아이콘, 간격 `--seed-dimension-x2`)를 곁에 둔다. 결과 3상태(result · result-for-visit · result-row-edit)의 하단 바도 같은 짜임으로 위 `attach-receipt`(`brandSolid large`) 아래 `pick-other`(`neutralOutline medium`)다.

**② camera-starting · camera — 촬영 화면 (앱에서 유일한 어두운 화면)**
| 요소 | 규칙 |
|---|---|
| 화면 바탕 | `--seed-color-bg-neutral-inverted`(먹)로 안전 영역까지 채운다. 글자 · 아이콘 `--seed-color-fg-neutral-inverted`(종이, 먹 위 약 15:1). 다크 모드 도입이 아니라 촬영 화면 한 곳의 바탕이며 4-1 의 B 팔레트를 옮기지 않는다 |
| 위 줄 | `ScreenTopBar` 를 쓰지 않는다 — 바탕 · 경계 · 제목이 없는 닫기 줄(높이 390↑ `--seed-dimension-x14` · 360 `--seed-dimension-x12` + 안전 영역). 닫기 `camera-close` = `ActionButton variant=ghost size=small layout=iconOnly`, 아이콘 종이색, 눌림 `--seed-dimension-x12`, 아이콘 왼쪽 끝 = 본문 왼쪽 선 |
| 영상 칸 `camera-viewfinder` | 콘텐츠 폭(좌우 `--seed-dimension-spacing-x-global-gutter`), 모서리 `--seed-radius-r4`, 닫기 줄 아래부터 안내 줄 위까지 남은 높이를 채운다(`flex: 1 1 0; min-height: 0`), 영상은 `object-fit: cover`. 영상이 나오기 전에는 칸이 화면 바탕과 같은 먹이다 |
| 가이드 프레임 `camera-guide-frame` | 영상 칸 안쪽 사방 `--seed-dimension-x4` 안에 **모서리 브래킷 4개**: 한 변 길이 `--seed-dimension-x6`(24), 두께 `--seed-dimension-x1`, 끝 모서리 `--seed-radius-r1`, 색 `--seed-color-fg-neutral-inverted`(영상 위 종이색). 프레임 밖 띠(칸 가장자리 ~ 브래킷 안쪽 선)는 `--seed-color-bg-overlay` 로 덮어 프레임 안이 밝게 보이게 한다. 프레임은 눌리지 않는다(`aria-hidden`) |
| 안내 줄 `camera-hint` | 영상 칸 아래 `--seed-dimension-x3`, `Text t4Regular` `--seed-color-fg-neutral-inverted`, 가운데, 한 줄(길면 balance 두 줄, `keep-all`). 어떻게 찍을지 한 문장(ux-writer). camera-starting 에서는 같은 자리에 「카메라 확인 중」 취지 한 줄 |
| 셔터 `camera-shutter` (`ShutterButton`) | 바깥 링 지름 `--seed-dimension-x16`(64), 링 선 두께 `--seed-dimension-x0_5` 색 `--seed-color-fg-neutral-inverted` · 안쪽 원 지름 `--seed-dimension-x13`(52) 면 `--seed-color-bg-layer-default`(종이). 눌림 영역 = 링 전체(64 ≥ 48). 이 화면의 주 행동이고 채운 면은 이것 하나다. 접근성 이름은 행동(「촬영」) |
| 셔터 막힘 (camera-starting · 영상 전) | 링 선 · 안쪽 원을 `--seed-color-fg-neutral-muted` 로 바꾼다(투명도 금지) · `aria-disabled` · 눌러도 아무 일 없음. 안내 줄만 읽힌다 |
| 아래 줄 | 안내 줄 아래 `--seed-dimension-x4` 에 세 칸 줄: 왼쪽 `camera-pick-instead` 「사진에서 고르기」(`ActionButton variant=ghost size=medium`, 글자 종이색, 눌림 `--seed-dimension-x12`) · 가운데 셔터(정확히 가운데) · 오른쪽 같은 폭의 빈 칸. 아래 여백 `--seed-dimension-spacing-y-screen-bottom` + 안전 영역 |
| 모션 | 셔터 눌림 · 찍힘 번쩍임 · 브래킷 조임 · 영상 나타남은 6-13 |

**③ camera-review — 찍은 사진 확인 (밝은 화면)**
`ScreenTopBar`(뒤로 + 제목, 뒤로 = 「다시 찍기」와 같다) 아래 사진 `camera-review-photo` — SEED `ImageFrame`(`object-fit: contain`), 칸 폭 = 콘텐츠 폭, 높이 = 상단과 하단 바 사이 남은 높이, 칸 면 `--seed-color-bg-neutral-inverted`(먹 — 흰 영수증이 종이 바탕 위에서 묻히지 않게), 모서리 `--seed-radius-r4`. 하단 바는 ① 표. 채운 버튼은 「이 사진 쓰기」 하나.

**④ camera-dismissed · camera-unavailable · camera-unavailable-no-device · camera-unavailable-unsupported — 카메라를 쓸 수 없음 (밝은 화면)**
`ScreenTopBar`(뒤로 + 제목) 아래 `ContentPlaceholder` 가운데 정렬: 그림 `illustrations/receipt-a.svg`(default 의 `pick-area` 와 같은 그림 재사용 — 새 그림 없음) → 안내 한 줄 `camera-unavailable-note`(`Text t4Regular` **`--seed-color-fg-neutral`**(먹 — 이 화면의 핵심 안내라 보조색으로 약하게 두지 않는다, 3절), 길면 balance, `keep-all`). 이유 4가지는 **같은 짜임 · 같은 자리**에서 문구만 다르다(ux-writer — 두 버튼이 실제로 하는 일과 어긋나지 않게: 「막아 둠」은 설정에서 허용하는 방법, 「묻기 창을 닫음」은 「다시 누르면 다시 물어요」, 「카메라 없음」은 「휴대폰으로 열면 바로 찍을 수 있어요」, 「미지원」은 이 브라우저가 지원하지 않음). 이 자리에서 권한을 다시 묻는 단추는 camera-dismissed 의 `retry-camera` 하나뿐이다. 하단 바는 ① 표.

**⑤ 초점 · 접근성**: 촬영 화면이 열리면 초점은 닫기(`camera-close`)에 두고 영상이 나와도 셔터로 옮기지 않는다. camera-review 로 들어오면 초점은 `use-photo`. 카메라를 쓸 수 없는 상태로 바뀔 때 안내 줄은 `role=status` · `aria-live=polite` 로 한 번 읽힌다.

**⑥ 지금 식당만 남은 바꾸기 길 — `register-confirm.change-no-others` (pc-54)**
13-15 의 지금 식당 줄(`current-place-row`) 아래에 안내 한 줄 `change-no-others-note`(`Text t4Regular` `--seed-color-fg-neutral`, 위 `--seed-dimension-x3`, 「근처에 다른 식당이 없어요」 취지, `keep-all` balance)을 두고 후보 목록은 없다. 주 행동은 single `search-place`(「다른 식당 찾기」) 하나 — 하단 바 `brandSolid large` 전폭(7절). 안내는 막다른 길이 아니라 찾기 길을 알리는 한 줄이다.

**조금 먼 곳까지 보이는 바꾸기 길과 목록 맨 아래 「이름으로 찾기」 줄 (register-confirm.default · rv-r2-34 · pc-54 갱신, 수정 라운드 2)**
| 항목 | 규칙 |
|---|---|
| 후보 | 50m 안에 다른 후보가 없으면 지금 식당을 뺀 근처 후보를 거리순으로 조금 먼 곳까지 같은 후보 행(`candidate-row`)으로 보인다. 행 모양 · 높이 · `›` 는 그대로, **거리는 줄마다 유지**(Q2-020 · pc-62 와 같은 규칙 — 거리 열 `--seed-dimension-x14`, `tabular-nums`). 「가장 가까워요」(`candidate-nearest`)는 **50m 안 후보가 있을 때만**, 그중 가장 가까운 한 곳에 붙인다. 후보가 정말 0곳이면 `change-no-others`(⑥) |
| 찾기 줄 | 목록(후보 행) **맨 아래**에 기존 `find-other-button`(진입 testid 그대로 — 새 testid 없음, 누르면 find-place)을 둔다. 새 부품 없음: `ActionButton variant=neutralOutline size=medium`, 폭 100%, 왼쪽에 돋보기 아이콘(`--seed-color-fg-neutral-subtle`, `--seed-dimension-x4`), 글자 `t4Bold` 「이름으로 찾기」. 마지막 후보 행과 `--seed-dimension-x3`, 아래는 화면 하단 여백 `--seed-dimension-x4`. 후보 행과 한눈에 달라야 한다(ui-detail:H): 거리 · `›` · 도장이 없고 테두리 있는 버튼 모양이다 |
| 위계 | 채운 버튼이 아니다(주 행동은 후보 탭 1회, 12-1). 목록이 길어도 찾기 줄은 목록 끝 스크롤 안에 선다(고정하지 않는다) |
| 문구 키 | 이 길(먼 후보를 보일 때)의 찾기 줄 글자 `screens.register-confirm.default.find-by-name`. 50m 안 후보만 있는 일반 길의 `find-other-button`(「다른 식당 찾기」)은 그대로 |

## 14. 그래픽 스타일 기준과 제작 표 (quality-r1)
> 대상: graphic-plan.md 표 2 의 22자리. 만드는 쪽: 2D = Claude(SVG), 공식 에셋(17행)은 받아서 배치. 이번 계획에 3D 는 없다. 이 표만 보고 같은 품질로 그릴 수 있어야 한다.

### 14-1. 스타일 기준 (모든 그림 공통)
| 항목 | 기준 |
|---|---|
| 체계 | **A 「기록장」 — 종이 · 먹 · 인주.** 종이 면에 먹색 윤곽, 인주는 도장 한 점 |
| 선 | 윤곽 3(`--op-ink`) · 안쪽 디테일 2.5(`--op-ink`) · 종이 줄 · 보조선 2(`--op-line`) · 작은 아이콘(24 기준) 1.8. 선 끝 · 모서리 모두 round. 윤곽은 닫힌 도형으로 |
| 면 | 종이 `--op-paper` · 약한 면 `--op-paper-weak` · 바닥 그림자 타원 `--op-paper-weak-pressed`(cx 중앙, cy 162, rx 86~88, ry 8) |
| 색 | 위 `--op-*` 변수의 값을 SVG 속성에 그대로 쓴다(SVG 는 `<img>` 로 불러 CSS 변수를 못 받으므로 brand.css 4-1 값표와 같은 6자리 hex. 새 색 금지). **브랜드 색 통합(2026-11-08)**: 옛 인주 `#C8402E` · `#A93322` · `#F6DCD5` 는 쓰지 않는다 — 포인트 `--op-brand` `#B93901`, 눌림/짙은 선 `--op-brand-pressed` `#962D00`, 연한 바탕 `--op-brand-weak-pressed` `#F6DACD`. 생성기 색 상수와 해당 SVG 를 모두 교체 · 재생성한다(15-4) |
| 브랜드 색 포인트 `--op-brand`(구 인주) | **한 그림에 한 점**(도장 또는 핀 하나). 그 점도 화면의 도장 한도(화면당 2)에 센다. 종이 위 5.66:1(그래픽 3:1 이상). 오류 · 경고 · 비어 있음 · 확인 필요 그림에는 쓰지 않는다. 위험 `--op-danger` 는 그림에 쓰지 않는다 |
| **점선 금지** | `stroke-dasharray` 로 그린 선은 쓰지 않는다 — 업로드 칸으로 읽힌다(Q-027). 빈 자리 · 액자 · 반경 · 끊긴 신호는 옅은 실선(`--op-line` 2) 또는 면으로 그리고, 끊김은 선을 따로 나눈 짧은 호로 표현. (예외: 기존 도장 `seal-a.svg` 안쪽 질감 링 하나) |
| ✕ 금지 | 위치 안내 · 빈 지도 그림에 ✕ 표시를 쓰지 않는다 — 실패로 읽힌다 |
| 반짝이 금지 | 빈 · 오류 그림에 반짝이(별 모양)를 쓰지 않는다 |
| 크기 | 상태 그림(큰 것)은 viewBox `0 0 240 180`(4:3), 화면 표시 폭 `--seed-dimension-x16`×3.5 = 224 (가로 중앙). 소개 3장 그림은 `ImageFrame` 폭 가득 4:3. 아이콘은 24×24 또는 48×48 |
| 구도 | 물체는 바닥 그림자 타원 **안쪽**에 선다(젓가락 · 책 모서리가 그림자 밖으로 나가지 않는다). 안전 여백 viewBox 가장자리에서 12 |
| 모션 | 쓰는 곳은 3 · 5 · 13 · 15a(loading) · 19행뿐. **시간 · 이징은 6-12 표가 정한다**(체계 — 파일 안 CSS 는 토큰을 못 받아 같은 단계의 ms · cubic-bezier 값을 쓴다). 반복은 기다리는 중(loading 류)만, 한 주기 1.2초 이내. 파일 안에 `@media (prefers-reduced-motion: reduce)` 로 움직임을 끄고 **끝 장면 정지 그림**을 보인다. 눈에 띄는 깜빡임 금지 |
| 접근성 | `<title>` + `role="img"` + `aria-label`(뜻은 content 가 아니라 파일 안에 두되 한글 한 문장). 장식이면 `alt=""` 로 불러도 되도록 뜻이 본문과 겹치면 `aria-hidden` |
| 준비중 창 | 「앱 출시 준비중」 창에는 그림을 두지 않는다 (12-1) |

### 14-2. 22자리 제작 표
위치: 큰 그림 `public/assets/2d-graphic/illustrations/` · 작은 아이콘 `.../icons/` · 공식 로고 `.../logo/`. 이름 규칙 `{화면}-{용도}-{설명}.svg` (공유 그림은 첫 화면 이름).
| # | 자리(화면.상태) | 파일 | 크기(viewBox) | 선 굵기 | 색 토큰 | 브랜드 점(구 인주) | 그림 내용 | 모션 |
|---|---|---|---|---|---|---|---|---|
| 1 | onboarding.page-3 · scan.default | **폐지(QA 2026-12-05 · O-05 · 23-4)** — 실제 사진 묶음 `PickedPhotoBundle`(기존 `fixture-food-*.webp` 셋 · 선 그림 아님)로 대체. 옛 파일 `illustrations/onboarding-page3-picked-photos-scanline.svg` · `scan-photos-a.svg` 는 쓰는 곳이 없어지면 지운다 | — | — | — | 없음 | (폐지 — 새 그림은 사진 셋이 겹치고 오른쪽 아래 체크 판이 앉는다, 23-4) | 없음 |
| 2 | onboarding.permission-denied | `illustrations/onboarding-denied-photo-into-book.svg` | 240×180 | 3 / 2.5 / 2 | `--op-ink` · `--op-paper` · `--op-paper-weak` · `--op-line` | 사진 모서리에 도장 한 점 | 열린 기록장(가운데 제본) 틈으로 **기울어진 사진 한 장이 반쯤 들어가는 장면** + 움직임 선 3개(손 없음 — 손이 깔때기로 읽힌다, graphics-r1). 자물쇠 없음(막힘이 아니라 대안을 보임) | 없음 |
| 3 | scan.loading | `illustrations/scan-loading-photo-scan.svg` | 240×180 | 3 / 2.5 | `--op-ink` · `--op-paper` · `--op-paper-weak` · `--op-line` | 없음 | 사진 카드 한 장 위로 먹색 스캔선(굵기 3)이 위아래로 지나가고, 카드 뒤에 다음 사진 카드 2장이 쌓여 대기. 하단에 찾은 방문 썸네일 3칸이 하나씩 차오름(칸 `--op-paper-weak`) | 스캔선 위→아래 + 카드 한 장 넘김을 **주기 1.2초 하나**로 반복(3.6초 주기는 쓰지 않는다, 6-12). 정지 시: 스캔선 중간 · 썸네일 1칸 찬 장면 |
| 4 | scan.empty | `illustrations/scan-empty-empty-frame-bowl.svg` | 240×180 | 3 / 2.5 | `--op-ink` · `--op-paper` · `--op-line` | 없음 | 비어 있는 사진 액자(**실선 테두리**) 옆에 빈 그릇 하나, 김 없음, 반짝이 없음. 차분 | 없음 |
| 5 | scan.done | `illustrations/scan-done-book-blank.svg` + 인라인 인장(26-1 · qc-09 — stamped.svg 안 씀) | 240×180 | 3 / 2.5 / 2 | `--op-ink` · `--op-paper` · `--op-line` · `--op-brand` · `--op-brand-weak-pressed` | **도장 한 점**(대표 도장 · **글자 없는 인장 무늬** — 26-1. 다시 간 기록 0 인 상태는 도장 점 없는 변형 `illustrations/scan-done-book.svg`, 제작 필요) · 그림 칸 높이 `calc(--seed-dimension-x16 * 2.5)` | 펼친 기록장 오른쪽 쪽에 인주 도장이 찍혀 있고 왼쪽 쪽에 글자 줄(`--op-line`) 3줄. 성공의 끝 장면(피크엔드) | 도장이 위에서 눌려 찍히며 살짝 번짐 — 지연 `--seed-duration-d4` 뒤 `--seed-duration-d5` 1회(6-12). 정지 시 찍힌 상태 |
| 6 | home.empty | `illustrations/home-empty-photo-to-card-stamp.svg` | 240×180 | 3 / 2.5 | `--op-ink` · `--op-paper` · `--op-paper-weak` · `--op-line` · `--op-brand` · `--op-brand-weak-pressed` | **「3번째」 도장 한 점**(앱의 약속) | 왼쪽 음식 사진 한 장 → 가운데 화살표 → 오른쪽 기록장 카드(사진 칸 + 글자 줄) 모서리에 「3번째」 인주 도장. 숫자는 그림 안 글자가 아니라 도장 모양 + 숫자 패스 | 없음 |
| 7 | visit-detail.empty | `illustrations/visit-detail-empty-blank-page.svg` | 240×180 | 3 / 2 | `--op-ink` · `--op-paper` · `--op-paper-weak` · `--op-line` | 없음 | **사진을 떼어 낸 빈 자리**(옅은 실선 `--op-line` 2 테두리, 점선 아님) + 그 모서리의 **테이프 두 조각**. 젓가락은 쓰지 않는다(두 줄 막대가 지우개 · 반창고로 읽혀 뜻이 모호, graphics-r1). 물체는 그림자 타원 **안쪽** | 없음 |
| 8 | place-detail.empty | `illustrations/place-detail-empty-plate-receipt-scrap.svg` | 240×180 | 3 / 2.5 | `--op-ink` · `--op-paper` · `--op-paper-weak` · `--op-line` | 없음 | 빈 접시(윤곽 + 안쪽 원) 옆에 윗부분이 찢긴 영수증 조각(물결 찢긴 가장자리 + 글자 줄 2줄) | 없음 |
| 9 | search.empty · register-confirm.find-place-empty | `illustrations/search-empty-magnifier-blank-note.svg` | 240×180 | 3 / 2.5 | `--op-ink` · `--op-paper` · `--op-paper-weak` · `--op-line` | 없음 | 비어 있는 수첩(글자 줄 없음) 위에 돋보기가 놓임. ✕ 없음. 두 화면이 한 벌 공유 | 없음 |
| 10 | nearby.no-places | `illustrations/nearby-no-places-pinless-radius.svg` | 240×180 | 3 / 2 | `--op-ink` · `--op-paper` · `--op-paper-weak` · `--op-line` | 없음 | 내 위치 점(`--op-ink`) 둘레 동심원 2겹(실선 `--op-line`)이 **비어 있음**(핀 없음). 13 · 14행과 한 벌 | 없음 |
| 11 | map.empty | `illustrations/map-empty-empty-pin-spot.svg` | 240×180 | 3 / 2.5 | `--op-ink` · `--op-paper` · `--op-paper-weak` · `--op-line` | **핀 한 점**(작은 그릇 핀) | 펼친 지도 위 비어 있는 핀 자리(옅은 실선 원)와 그 위 **공중에 떠 있는** 작은 그릇 핀 하나 — **꽂히지 않았다**(핀 끝이 지도에 닿지 않음, 지도 위 꽂힌 핀 금지 — 「이미 있다」로 읽힌다). ✕ 없음. 뜻은 14-3 | 없음 |
| 12 | map.error (home 전체 오류 화면이 있으면 공유) | `illustrations/map-error-torn-map.svg` | 240×180 | 3 / 2.5 | `--op-ink` · `--op-paper` · `--op-paper-weak` · `--op-line` | **없음**(오류) | **두 벌(md-11)**: ① `map-error-torn-map.svg` = 반쯤 접힌 지도의 한쪽 끝이 찢겨 떨어진 그림**만**(신호 호 없음) — 원인 모름 · 키 없음 갈래 · home 오류(원인을 가르지 않는 오류) ② `illustrations/map-error-torn-map-signal.svg` = ①과 같은 구도 + 오른쪽 위 끊긴 신호 호 3개(따로 나눈 짧은 실선 호) — offline · 시간 초과 갈래만. 오류 그림 한 벌(15행 error 와 같은 문법). 뜻은 14-3 | 없음 |
| 13 | nearby.ask-location | `illustrations/nearby-ask-location-radar-bowl-pins.svg` | 240×180 | 3 / 2 | `--op-ink` · `--op-paper` · `--op-paper-weak` · `--op-line` · `--op-brand` | **핀 한 점**(가장 가까운 그릇 핀) | 내 위치 점 둘레로 퍼지는 동심원 3겹(`--op-line`) 안에 그릇 핀 2~3개. ✕ 없음 | 동심원이 안에서 바깥으로 **1회** 퍼진 뒤 정지(겹당 `--seed-duration-d6`, 겹 사이 `--seed-duration-d2`) — 반복 없음(6-12). 정지 시 퍼진 모습 |
| 14 | nearby.empty | `illustrations/nearby-empty-radius-far-pin.svg` | 240×180 | 3 / 2 | `--op-ink` · `--op-paper` · `--op-paper-weak` · `--op-line` · `--op-brand` | **핀 한 점**(원 밖 먼 그릇 핀) | 내 위치 점과 반경 원(**실선** `--op-line`)은 비어 있고, 원 밖 멀리 그릇 핀 하나 — 아래 「가장 가까운 가본 식당」 행과 시선이 이어짐 | 없음 |
| 15a | receipt.loading | `illustrations/receipt-loading-scan-line.svg` | 240×180 | 3 / 2.5 | `--op-ink` · `--op-paper` · `--op-line` | 없음 | **고른 영수증 사진이 있으면 그 사진이 우선**(실제 사진 위에 스캔선 레이어만 겹침), 없을 때만 이 그림: 영수증 위로 먹색 스캔선이 위아래 | 스캔선 6%→92% 왕복 1.2초 `--seed-timing-function-easing` 반복, 선에 종이색 테두리(6-12). 움직임 줄이기: 선 숨김 + 옅은 띠(6-14) |
| 15b | receipt.error | `illustrations/receipt-error-crumpled-receipt.svg` | 240×180 | 3 / 2.5 | `--op-ink` · `--op-paper` · `--op-paper-weak` · `--op-line` | **없음**(오류) | 글자 줄이 번지고(굵기 다른 줄) 구겨진 영수증 옆에 작은 물음표(윤곽 3) | 없음 |
| 16 | PhotoSlot empty (home.default · search.results · nearby 등) | `icons/photoslot-empty-bowl-default.svg` · `-noodle.svg` · `-soup.svg` · `-meat.svg` | 48×48 (칸에 60% 로 채움) | 1.8 | `--op-ink` · `--op-ink-subtle`(보조) · 칸 바탕은 코드가 `--seed-color-bg-neutral-weak` | 없음 | 점선 없이 종이 톤 칸 위 그릇 선 그림. 분류 4종: 기본 그릇(기존 `bowl-a.svg` 정리) · 면(젓가락 + 면발) · 국(김 + 국자) · 고기(불판 + 고기). 분류 매핑은 코드(분류 문자열 → 4종, 없으면 기본) | 없음 |
| 17 | login.default 카카오 로그인 심볼 (1차 — 카카오만) | `logo/login-social-kakao-mark.svg` (Apple · Google 파일은 추후 공급자를 더할 때) | 원본 비율 22:21 유지 — 버튼 높이 52 기준 약 16×15.3 (24×24 칸 아님) | 공식 | 카카오 공식 리소스 원본 그대로 `#191919` 단색 (노랑 면은 버튼이 그린다 — 17-1) | 없음 | **그리지 않고 공식 에셋을 그대로 쓴다.** 심볼 파일은 이미 `public/assets/2d-graphic/logo/login-social-kakao-mark.svg` 에 있다(원본: `design/assets-src/Kakao Login/symbol/`). 앱 폴더로 복사하는 일은 구현 몫이다. 출처 · 라이선스 확인은 prototype-builder 가 build-log 에 남긴다. 버튼은 항상 심볼과 함께 서고, **글자만 가운데 버튼은 파일을 못 읽었을 때(`<img onError>`)의 예비로만 둔다(17-1 「심볼 파일」)** | 없음 |
| 18 | login.migrate 시트 머리 | `illustrations/login-migrate-browser-to-account.svg` | 160×100 (작게) | 2.5 / 2 | `--op-ink` · `--op-paper` · `--op-paper-weak` · `--op-line` | 없음 | 브라우저 창(윤곽 안 기록 카드) → 화살표 → 계정 원형 얼굴(단순 원 2개). 최소안은 default 시트와 같은 `logo/mark-a.svg` | 없음 |
| 19 | visit-detail.first-saved · scan.done-first-saved | `icons/visit-detail-first-saved-first-record-stamp.svg` | 48×48 | 2.5 / 1 | `--op-brand` · `--op-brand-weak-pressed` · `--op-paper` | **도장 한 점**(이 도장이 곧 그 화면 인주) | 기존 `seal-a.svg` 와 같은 인주 이중 링 질감, 가운데 「첫」 글자 패스(글자 없이 숫자 1 모양 허용). 기울기 −6° 는 `SealStamp` 와 같음 | 방문 상세에서만 1회: 위에서 눌려 찍힘 `--seed-duration-d5`. 정지 시 찍힌 상태 **[26-1]** scan 에서는 쓰지 않는다(글자 없는 같은 인장이 그림 도장 자리에 선다 · 방문 상세는 25-1 로 이미 폐기). |
| 20 | revisit-notification.default 평가 버튼 | `icons/revisit-notification-rating-good-bowl-smile.svg` · `-so-so-bowl.svg` · `-bad-bowl-upside.svg` | 24×24 | 1.8 | `--op-ink` | 없음 | 웃는 그릇(그릇 + 웃는 입) · 그릇 · 엎은 그릇. 색으로 좋고 나쁨을 가르지 않는다(셋 모두 먹) | 없음 |
| 21 | revisit-notification.rated | `icons/revisit-notification-rated-seal-check.svg` | 32×32 | 2.5 | `--op-brand` · `--op-brand-weak-pressed` · `--op-paper` | **도장 한 점** | `SealStamp` 축소판, 가운데 체크 | 없음 |
| 22 | map.default 지도 바탕 | `illustrations/map-default-static-seoul-jongno.svg` | 390×900 (13-9 — 지도 칸 전체를 채움) | 도로 6~12(`--op-paper` 면) · 하천/공원 면 · 윤곽 선 1 | `--op-paper-weak`(바탕) · `--op-paper`(블록/도로) · `--op-line`(하천 · 공원 윤곽) · `--op-paper-weak-pressed`(공원/하천 면) | 없음(구역 면에 인주 금지) | **글자 없는** 정적 지도: 종로 · 을지로 · 삼청 일대의 큰길(굵은 도로)과 블록, 청계천(곡선 하천), 공원 면 둘. 이름은 코드 레이어(13-9). 연분홍 사각 구역 없음. `<text>` 를 SVG 안에 넣지 않는다. 위 640 구간은 기존 그림 그대로, **640~900 구간은 같은 문법으로 이어 그린다**(블록 반복 금지) | 없음 |
- 17행은 공식 에셋을 받아 쓰는 자리라 위 스타일 기준(선 굵기 · 색)은 적용하지 않는다. 세 로고는 크기와 위치만 맞춘다.
- 22행 지도 바탕은 PinMarker 좌표 기준(범위: 핀이 모이는 한 동네 범위)이다. 라벨 목록(최소): 동네 `삼청동` · `북촌` · `광화문` · `명동` · `을지로`, 큰길 `종로` · `을지로` · `세종대로` · `청계천`. 최종 목록은 핀 mock 데이터 좌표에 맞춰 ux-writer 가 content 에 적는다.
- 파일 수: 22자리 → 큰 그림 17 + 작은 아이콘 12 + 로고 3 (공유 · 변형 포함). E 묶음(14-3)으로 큰 그림 3개가 더해진다(신호 있는 오류 1 · 등록 확인 2) → 큰 그림 20.

### 14-3. 상태별 그림 뜻 (E 묶음 · rv-r2-39 · md-11 · rules-builder 2026-11-24)
> 원칙: **그림은 그 상태의 뜻을 말한다 — 다른 상태의 그림을 빌려 쓰지 않는다.** 만드는 쪽 2D = Claude(SVG, 14-1 스타일 · 색 · 선 · 점선 금지 · ✕ 금지 · 브랜드 점 한 점 한도 그대로). 위치 `public/assets/2d-graphic/illustrations/`, viewBox 240×180, 이름 `{화면}-{용도}-{설명}.svg`. 근거 usability:이해가능성 · law:멘탈 모델.
| 상태 | 그림이 말할 뜻 | 파일 | 그림 내용 | 브랜드 점 | 쓰지 않는 것 |
|---|---|---|---|---|---|
| map.error — 원인 모름 · 키 없음 · home 오류 | 지도가 안 불러와졌다(**원인은 모름**) | `map-error-torn-map.svg` (기존 파일에서 신호 호를 **뺀다**) | 반쯤 접힌 지도 + 찢겨 떨어진 한쪽 끝 | 없음 | 신호 호 · 물결(연결 탓으로 읽힘) |
| map.error — offline · 시간 초과 | 지도가 안 불러와졌다(**연결 · 응답이 끊김**) | `map-error-torn-map-signal.svg` (신설, 기존 그림 그대로 + 신호 호 3) | 위와 같은 지도 + 오른쪽 위 끊긴 신호 호 3개 | 없음 | 온전한 물결(끊김이 아니라 정상으로 읽힘) |
| map.empty | 지도에 **아직 표시된 식당이 없다**(곧 생긴다) | `map-empty-empty-pin-spot.svg` (수정) | 펼친 지도 + 비어 있는 핀 자리(옅은 실선 원) + 그 위 공중의 핀 하나(꽂히지 않음) | 핀 한 점 | 지도에 꽂힌 핀(「이미 있다」) |
| search.empty · register-confirm.find-place-empty — **찾았지만 맞는 것이 없다** | 검색어와 맞는 식당 없음 | `search-empty-magnifier-blank-note.svg` (기존 그대로, 이 두 상태 전용) | 글자 줄 없는 수첩 + 돋보기 | 없음 | — |
| register-confirm.empty — **아직 찾지 않았다 · 직접 찾아야 한다** | 위치 단서가 없어 식당을 고르는 단계부터 시작 | `register-confirm-empty-pin-spot-magnifier.svg` (신설) | 펼친 지도 조각 + 비어 있는 핀 자리(옅은 실선 원) 위에 돋보기를 댐. 수첩 없음 | 없음 | 수첩 + 돋보기(「찾았는데 없다」로 읽힘) |
| register-confirm.no-candidates — **가까운 곳에 후보가 없다** | 이 근처에 맞는 식당 후보가 없음 | `register-confirm-no-candidates-pinless-radius.svg` (신설) | 내 위치 점 둘레 동심원 2겹(옅은 실선, 핀 없음 — nearby.no-places 와 같은 문법) 안에 작은 돋보기 하나 | 없음 | 수첩 · 지도 조각(다른 두 상태와 갈림) |
- 한 화면 안에서 위 여섯 그림은 **서로 다른 파일**이다 — 같은 파일을 두 뜻에 쓰지 않는다(search.empty ↔ find-place-empty 는 같은 뜻이라 한 벌 공유).
- 코드의 `image` 값을 위 파일로 바꾼다(map · home 오류 · register-confirm.empty · register-confirm.no-candidates). 오류 그림 선택은 19-9 ⑤ 의 갈래 값으로 정한다.
- 새 파일 접근성은 14-1 그대로(`<title>` · `role="img"` · `aria-label` 한글 한 문장). 움직임 없음.

## 15. 변경 기록 — quality-r1 (rules-builder, 2026-11-08)
`status: confirmed` 는 그대로 두었다. 이 절은 앞 절에서 **고친 곳**과 새로 더한 곳의 목록이다. 라운드 끝 재승인(G3)이 필요하다.
| 위치 | 바뀐 내용 | Q |
|---|---|---|
| 4 위험 | 오류 · 위험 글자는 `--seed-color-fg-critical` 한 토큰, 13-2 참조 | Q-008 |
| 4-1 재배선 표 | `fg-critical` · `stroke-critical-solid` → `--op-danger` 행 추가 | Q-008 |
| 4-2 | 카카오 노란 채움 폐지 (13-3) | Q-023 |
| 5 모서리 | 채운 · 윤곽 버튼 모서리 `--seed-radius-r1` 한 값 | Q-059 |
| 6 모션 | 움직임 줄이기 설정은 14-1 모션 규칙과 함께 | Q-026 |
| 9 Custom | `KakaoLoginButton` → `SocialLoginButton` 대체 | Q-023 · Q-053 |
| 10-1 map | 일러스트 타일 → 이름 있는 정적 지도 | Q-014 |
| 12-2 login | 「버튼마다 배지 없음」을 「버튼마다 배지 + 같은 보조 색」으로 | Q-023 |
| 12-3 | 왼쪽 「그만두기」 `neutralOutline`, 눌림 영역 `x12` | Q-007 · Q-016 |
| 12-4 | `export-from-note` 눌림 영역 `x12` | Q-016 |
| 13 신설 | 13-1 확인 창 · 13-2 오류색 · 13-3 준비중 · 13-4 토스트 · 13-5 저장 막힘 · 13-6 터치 · 13-7 360 · 13-8 눌림 신호 · 13-9 정적 지도 · 13-10 정보 구역 · 13-11 고치기 · 13-12 묶음 · 13-13 리듬 | 여러 건 |
| 14 신설 | 그래픽 스타일 기준과 22자리 표 | Q-026 등 |

### 15-2. 수정 라운드 2 (quality-r1 최종 검수 1라운드 FAIL 반영)
| 위치 | 바뀐 내용 | 근거 |
|---|---|---|
| 13-1 | 선택지 셋 두 창(`replace-confirm` · `total-mismatch-confirm`)을 같은 순서 규칙으로 묶음. 「구현 방법」 신설(HStack/VStack + 두 클래스 선택자, 원인 기록) | rv-q01 · rv-q40 |
| 13-3 · 13-6 | 글 속 링크 눌림 영역은 줄 높이를 키우지 않는 방식(가상 요소 · 음수 여백), 링크 좌우 여백 없음, 가로 틈 x2 는 나란한 링크 둘 사이에만. 소셜 로고 파일 없을 때 글자만 가운데 | rv-q13 |
| 13-9 · 10-1 · 14-2 22행 | 지도 그림 390×900 한 장, 「지도 판」 상자, 좌표 체계 (x/390, y/900) | rv-q07 |
| 13-11 | 원래 합계 보조 줄 `edit-total-original-note` | rv-q40 |
| 13-12 | `receipt.result` 주 버튼 「붙일 방문 고르기」 · `result-for-visit` 라벨 줄 | rv-q23 |
| 12-5 | 식당 빈 방문 계열의 「영수증 추가」 위계 | rv-q24 |
| 4-1 · 4-2 · 11 | 카카오 변수 두 개와 `KakaoLoginButton` 폐지 표기 정리 (표 · stack.json 목록에서 뺌) | 1차 이월 |
| 14-2 2 · 7 · 17행 | 그림과 표를 맞춤: 기울어진 사진이 기록장 틈으로 / 사진을 뗀 빈 자리 + 테이프 두 조각 / 로고 직접 입력 | graphics-r1 |

### 15-3. 3라운드 설계 묶음 (quality-r1 최종 검수 2라운드 FAIL 반영, rules-builder 2026-11-08)
`status: confirmed` 는 그대로 두었다. 설계 파일이 바뀌었으므로 묶음 끝 재승인(G3)이 필요하다. 자세한 목록: `quality-r1-changes.md` 「3라운드 설계 묶음」.
| 위치 | 바뀐 내용 | 근거 |
|---|---|---|
| 1 레이아웃 · 8 기록함 | 앱 머리를 고정 상단(13-14)으로 | 사용자 결정 |
| 12-4 | 상자 안 짜임(글 칸 남은 폭 · 링크 시작선) | rv-q13 |
| 13-1 | 설명 ↔ 버튼 간격 구현 ③(Header 아래 여백 0) | rv-q15 |
| 13-5 | 저장 불가 ① 구성 4줄 · 위계 · 링크 동작 | 사용자 결정 · rv-q13 |
| 13-7 · 13-7a | 줄바꿈 앱 공통 처리(블록 · 문장 줄 · 끝말 묶음) | rv-q12 · q04 · q63 · q64 · q65 |
| 13-14 신설 | 상단 영역 고정 · 상태 · 사진 위 원형 바탕 · 기준점 | 사용자 결정 |
| 13-15 신설 | 영수증 확대 표시 · 크게 보기 창 · 지금 식당 줄 · 지도 위치 안내 셋 | rv-q28 · q77 · q76 · q75 |
| 7 (확인만) | 「검색어 지우기」 = `brandSolid large` 그대로 — seed-map 이 어긋나 있던 것을 맞춤 | rv-q62 |

### 15-4. quality-r2 설계 수정 묶음 (rules-builder 2026-11-08)
`status: confirmed` 는 그대로 두었다. 설계 파일이 바뀌었으므로 묶음 끝 재승인(G2 → G3)이 필요하다. 자세한 목록: `quality-r2-changes.md`.
| 위치 | 바뀐 내용 | Q |
|---|---|---|
| 4 · 4-1 · 5 · 7 · 12 · 13 | **브랜드 메인 컬러 `#B93901`**: 채운 주 버튼 `neutralSolid`(먹) → `brandSolid`, 인주 `#C8402E` 통합(`--op-seal*` → `--op-brand*`), 위험 `#CA1D13` → `#BE123C`(브랜드와 ΔE 14.5 → 33.1), SEED brand 의미 토큰 재배선, 글자 · 아이콘은 먹 유지 | 사용자 결정 2026-11-08 |
| 6 신설(전면 교체) | 모션 체계 6-1~6-14: 시간 단계 · 이징 · 용도별 배정 · 화면 전환(들어가기 / 돌아가기 / 바꿔치기) · 겹침 · 로딩 · 제자리 갱신 · 목록 들어옴/나감 · 상단 바 · 눌림 · 순서 · 그림 안 움직임 · 촬영 · 움직임 줄이기 | Q2-001 ~ 006 · 008 ~ 012 · 014 |
| 7 | nearby.empty 주 행동 = 근처 행 한 줄 예외 / 같은 목적의 두 경로 | Q2-031 · F-REC |
| 13-1 · 13-4 · 13-4b | 토스트 d3 150(SEED 로 통일) · 순서/자리 · 내보내기 토스트 한 종류 + 확인 창 위 토스트 층 · 실패 토스트 | Q2-004 · Q2-011 · Q2-017 |
| 13-7 · 13-8 · 13-9 · 13-10 · 13-11 · 13-12 | 뼈대 일치 목록 · 눌림 · 핀 시트 비모달 · 문서 목차 / 맨 위로 · 줄 지우기 되돌리기 · 오류 즉시 해소 · 근처 행 한 줄 | Q2-001 · 008 · 013 · 030 · 005 · 032 · 031 |
| 13-14 | 「전환은 즉시」 삭제(6-9) · ③④ 교체(버튼 17 · 제목 57, 본문 이름 줄 지난 뒤) · 기록함 needs-check / empty · 문서 화면 · scan / map 상단 · ⑥ 두 줄 하단 바 25% 예외 | Q2-007 · 016 · 018 |
| 13-15 | 후보 목록에서 지금 식당 제외 / 위치 결과 3상태 이동 | Q2-019 · pc-59 |
| 13-16 신설 | 영수증 촬영: 같은 폭 두 버튼 · 촬영 화면 · 확인 · 카메라를 쓸 수 없음(4상태) · 바꾸기 길 후보 0곳 | F-REC · pc-54 ~ 58 |
| 14-1 · 14-2 | 그림 안 모션을 체계에 편입(동심원 1회, 3.6s 폐지) · 색 통합 | Q2-011 · 브랜드 |
| 13-8 날짜 · 시각 칸 | 브라우저 기본 입력 덮개 → SEED FieldButton + BottomSheet(DatePicker · TimePicker), 확인으로 반영, 선택색은 SEED 레시피의 먹 | 사용자 결정 2026-11-08 |

## 16. quality-r3 평가 이유 칩 규칙 (rules-builder 2026-11-20 · 사용자 결정 2026-11-20 · decisions.md)
> 대표 2안은 만들지 않는다 — 기존 방향 A 안에서 요소 하나를 더한다. 값은 모두 SEED 토큰 · SEED 설치본(`@seed-design/react` 2.6.1 · `@seed-design/css` `recipes/chip.css`)에서 확인한 것이다. 근거: prd(§4 SCR-05 · §5) · usability:recognition-over-recall · law:Hick(평가마다 3~5개) · law:Fitts(칩 터치 44) · ui-detail:F · H.
> `status` 는 건드리지 않았다. 설계 파일이 바뀌었으므로 G2 · G3 재승인이 필요하다.

### 16-1. 컴포넌트 · 위계 · 색 (평가 칩과 구분)
| 항목 | 평가 칩 `rating-chips` (기존 7절) | 이유 칩 `rating-reasons` (신규) | 근거 |
|---|---|---|---|
| SEED 부품 | `Chip.Root` `variant=outlineStrong` `size=medium` | **`Chip.Root` `variant=outlineWeak` `size=small`** + `Chip.Label` (설치본 `chip.d.ts` 에서 확인: `outlineWeak` = 「Selection 사용 시 주목도가 낮은 스타일로 권장」. `Chip.Toggle` 은 없고 `ControlChip` 은 deprecated) | ds-spec |
| 보이는 높이 | 48(`min-height --seed-dimension-x12`, 이미 구현) | **32**(SEED `size=small` 값 그대로) | ui-detail:F |
| 켜짐 | 먹 면 `--seed-color-bg-neutral-inverted` + 흰 글자 | **한 단계 진한 따뜻한 중성 면 `--op-paper-strong`(#E2DDD1) + 진한 선 `--seed-color-stroke-neutral-contrast`(4-1 재배선 `--op-ink` `#22201C` — 종이 위 16.00:1) + 글자 앞 체크 아이콘**(`Chip.PrefixIcon`, 아래). 글자는 그대로 `--seed-color-fg-neutral`. rv-r3-01: 지금까지의 옅은 면 `bg-neutral-weak` 는 종이 바탕과 1.11:1 이라 면이 구분에 기여하지 않았다. 앱 CSS 가 켜짐 면 `background` 를 `bg-neutral-weak`(SEED 기본)에서 `var(--op-paper-strong)` 으로 덮는다(켜짐 · 켜짐+눌림 같은 값, 16-3) | ui-detail:F · H · usability:변화제시성 |
| 꺼짐 | 투명 + `--seed-color-stroke-neutral-muted` 선 + 글자 `--seed-color-fg-neutral` | 같음(평가 칩 꺼짐과 한 문법) — 글자를 흐리게 하지 않는다(rv-14) | ds-spec |
| 글자 | `t4`(SEED 칩 라벨) | `t4`(SEED small 라벨, 한 줄 `white-space: nowrap`, 말줄임 · 줄바꿈 없음 — 칩 라벨은 한 줄, 3절) | ui-detail:G |
- **브랜드 색(`--op-brand` `#B93901`)은 쓰지 않는다.** 브랜드 색은 행동(채운 주 버튼)과 강조 점에만 쓴다는 4절 규칙 그대로다 — 이유 칩은 선택 입력(보조)이라 켜짐을 먹 · 종이 계열로 그리고, 날짜 피커 선택색(13-8)과 같은 「선택은 중성색」 문법이다. 켜짐을 평가 칩처럼 먹 면으로 채우면 평가 3개와 이유 최대 5개가 같은 무게가 되어 위계가 깨지므로(ui-detail:F 주 행동 우세 · 보조는 곁) 옅은 면 + 진한 선으로 한 단계 낮춘다. 켜짐 · 꺼짐은 색만이 아니라 **면 · 선의 진하기 · 체크 아이콘** 세 신호로 갈리고(rv-r3-01 — 선 하나에만 기대지 않는다), 상태는 `aria-pressed` 로 알린다.
- **켜짐 면 수치(rv-r3-01 → rv-r3-08, 계산값)**: `--op-paper-strong` = `#E2DDD1`(종이 계열 `#F4F1EA` · `#EBE7DE` 와 같은 누런 회색, 한 단계 더 진함). 종이 바탕 `#FFFDF8` 과 면 대비 **1.33:1**(조건 1.3 이상 · 처음 안 `palette-gray-400` `#dcdee3` 1.32:1 과 같은 밝기, 지금 `bg-neutral-weak` 1.11:1) · 글자 `--seed-color-fg-neutral`(`#22201C`) 대비 **12.00:1**(4.5:1 이상) · 눌림 값 `#EBE7DE`(`--op-paper-weak-pressed`)와 1.10:1 로 한 단계 진하게 갈린다(눌림 값을 칩 켜짐 면으로 쓰지 않는다 — 1.21:1 로 차이가 작음). 켜짐 선 `--seed-color-stroke-neutral-contrast`(`--op-ink` 로 재배선, h-01) · 체크 아이콘은 그대로. 먹 면(`bg-neutral-inverted`, 평가 칩 켜짐)보다 약한 위계는 유지하고 브랜드 색은 쓰지 않는다. **구현 방식**: `palette-gray-400` 을 brand.css 에서 다시 꽂지 않는다 — 설치본 SEED CSS 에서 이 토큰이 `stroke-neutral-weak`(구분선) · BottomSheet 손잡이 · Slider 트랙 · ContentPlaceholder 색으로도 쓰여 앱 전체 톤이 바뀌는 부작용이 있다(rv-r3-08 확인). 그래서 `--op-paper-strong` 을 새 원시값으로 두고 이유 칩 켜짐 면에서만 `var(--op-paper-strong)` 으로 쓴다. brand.css 에 넣을 줄: `--op-paper-strong: #E2DDD1;`(`--op-paper-weak-pressed` 아래), stack.json projectVars 에 `"--op-paper-strong": "src/styles/brand.css"` 추가.
- **체크 아이콘(rv-r3-01 a)**: SEED 칩의 앞 아이콘 슬롯 `Chip.PrefixIcon`(설치본 `@seed-design/react` 2.6.1 `chip/Chip.d.ts` 의 `ChipPrefixIcon` · `@seed-design/css` `recipes/chip.css` 의 `.seed-chip__prefixIcon`)을 쓴다. 아이콘은 프로젝트 아이콘 세트(`src/ui/icons.tsx` 의 `svgs.check` — 선형 체크 · `Ico`/`Icon` 으로 그림)이고 크기는 `size=small` 칩의 값 그대로 **`--seed-dimension-x3_5`(14)**(`--seed-icon-size`), 색은 슬롯 기본 `--seed-color-fg-neutral`(글자와 같음). 14 크기에서 선 굵기 1.25 는 약 0.73px 로 가늘어 앱 CSS 로 이 칩 안 `svg` 의 `stroke-width` 를 2 로 올린다. 아이콘은 장식이라 `aria-hidden`(상태는 `aria-pressed` 가 알린다).
- 이유 칩은 평가 칩 **아래** 한 묶음(이유 제목 줄 + 칩 줄)으로 선다. 위계: 「기록함으로」(채운 large) > 「영수증 추가」(`neutralWeak` medium) > 평가 칩(medium 48) > **이유 칩(small 32)** > 「맞아요」 · 「바꾸기」(12-5 위계에 한 칸 끼운다). 이유 칩은 chip 크기라 하단 주 행동보다 항상 낮다.
- **Custom 등록 없음** — SEED `Chip` 하나로 되어 `custom-registry.json` 에 새 컴포넌트를 더하지 않는다(기존 `PlaceRow` 셋째 줄에만 이유 글자 추가, 16-6).

### 16-2. 배치 · 수치 (visit-detail `rated` · `rated-with-reasons`)
| 자리 | 값 (SEED 토큰) | 근거 |
|---|---|---|
| 위치 | 평가 칩 줄 **바로 아래**, 식당 이름 묶음 안(평가 칩 → 이유 → 메뉴 표 위). 평가가 없으면 DOM 에 없다 | prd · screens.json |
| 평가 칩 줄 ↔ 이유 제목 줄 | `--seed-dimension-x4` | ui-detail:C |
| 이유 머리말 | 한 줄 이름표 하나: `Text t3Regular` `--seed-color-fg-neutral-muted`(content `reasons-title` = 「이유」, 확정). **묻는 꼴이 아니고 굵지 않다** — 평가 제목(`t4Bold`)보다 두 단계 낮은 이름표다. 별도 안내 글(`reasons-note`)은 없다(「남기지 않아도 돼요」는 바로 위 평가 줄 `rating-note` 가 이미 맡는다 — 반복하지 않는다). 독촉 · 압박 문구 없음 | ui-detail:A · usability:오류회복성 · prd |
| 제목 줄 ↔ 칩 | `--seed-dimension-x2` | ui-detail:B |
| 칩 사이 가로 | `--seed-dimension-spacing-x-between-chips` | 2절 |
| 칩 줄 사이 세로 | `--seed-dimension-x4` (카탈로그 밖 — visual-spec `uncataloged` 에 올림: 눌림 영역 채우기 때문) | 13-6 |
| 마지막 칩 줄 ↔ 다음 요소(메뉴 표 등) | **`--seed-dimension-x8`** (rv-r3-02: 구현값이며 평가 칩 → 메뉴 구역 등 기존 구역 리듬과 같다. 이유: 마지막 줄 아래 「영수증 추가」 눌림 영역과 겹치지 않게) | ui-detail:C |
| 시작선 · 정렬 | 왼쪽 시작선 = `--seed-dimension-spacing-x-global-gutter`, **왼쪽 정렬**(평가 칩처럼 늘려 채우지 않는다 — 칩은 글자 폭 + 안쪽 좌우 `--seed-dimension-x1_5`, SEED small 값) | ui-detail:D |
| **눌림 영역 44 × 44 보장** | 보이는 높이 32 는 그대로 두고 칩에 **투명 `::after`(위 · 아래 각 `--seed-dimension-x1_5` = 6)** 를 더해 눌림 높이 **44**. 가로는 가장 짧은 문구(「기다렸어요」 5자)에서도 칩 폭 약 82 라 44 를 넘는다. 줄 사이 `--seed-dimension-x4`(16)이므로 위아래 눌림 영역 사이 4(`--seed-dimension-x1`) 이상이 남아 겹치지 않는다. 평가 칩 줄과는 제목 줄 간격 `--seed-dimension-x4` 안에서 떨어진다. **13-6 의 `x12`(48) 와의 차이**: 13-6 은 「44 이상」을 `x12` 로 충족한다고 적었지만 이 칩은 계약(screens.json · law:Fitts)의 44×44 를 정본으로 삼아 44 로 한다(48 이면 줄 사이가 20 이상 필요해 칩 줄이 성기다) | law:Fitts · 13-6 |
| 줄바꿈 | `flex-wrap: wrap`, 칩은 줄어들지 않는다(`flex: 0 0 auto`), 가로 스크롤 없음. 문구는 칩 안에서 줄바꿈 · 말줄임 없음 | ui-detail:G · 13-7 |
| **360 폭 배치** | 콘텐츠 폭 328(= 360 − 좌우 `--seed-dimension-x4` 둘). **실측 기준**(quality-r3 구현 측정 `design/04-build/evidence/r3-reasons--*`): 꺼진 칩 폭 **94~127**, 좋음 5개는 **390 에서 2줄 · 360 에서 3줄(2+2+1)**(앞의 어림 「360 2줄」은 틀렸다). **켜진 칩은 체크 아이콘이 붙어 폭이 늘어난다**: 앞 아이콘 슬롯 = 안쪽 여백 `--seed-dimension-x1_5`(6) + 아이콘 `--seed-dimension-x3_5`(14) = **+20**(꺼진 칩 폭은 그대로) → 켜진 칩 폭 **114~147**. 가장 넓은 두 켜진 칩(147 + 147)과 칩 사이 가로 간격을 더해도 328 안이라 **한 줄에 항상 2개 이상** 들어가므로 좋음 5개(최대)는 켜짐 개수와 관계없이 **최대 3줄**(2+2+1)을 넘지 않는다. 그래서 아이콘 크기 · 간격은 SEED small 값(14 · 6) 그대로 두고 더 줄이지 않는다. 켜고 끌 때 그 칩 폭이 변해 뒤 칩이 줄을 옮길 수 있지만 줄 수는 3줄 안이다. **「최대 4줄 허용」으로 바꾸지 않는다**(글자 크기 설정을 키우면 4줄이 될 수 있으나 이 규칙의 대상이 아니다 — measure 는 기본 글자 크기). 별로 4개 · 보통 3개도 같은 방식(최대 3줄). 높이 합 = 32 × 줄 수 + `--seed-dimension-x4` × (줄 수 − 1)(3줄 = 128) | ui-detail:G |
| **메뉴 표 첫 화면 밖 허용**(rv-r3-03) | 평가한 방문(이유 줄이 서는 `rated` · `rated-with-reasons` · `first-saved`)에서는 이유 줄이 서서 **메뉴 표가 첫 화면 아래로 밀리는 것을 받아들인다**(실측: 390 표 윗면 745(켜진 칩 폭 +20 반영 뒤 · 이전 697) · 바 763, 360 677.8 · 719 — 머리 줄만 보이고 스크롤하면 바로 나오며 과업은 막지 않는다). 평가가 없는 `default` 는 지금처럼 표가 첫 화면에 두 줄 이상 보인다. **사진 높이는 그대로 두고**(ui-detail:A) 칩 줄 사이도 줄이지 않는다(눌림 영역 44 보장). 「메뉴 표는 평가한 방문에서 첫 화면 밖이어도 된다」가 규칙이다 | ui-detail:A · prd |
| 스크롤 | 평가를 눌러 이유 줄이 서서 마지막 칩 줄이 하단 고정 바(「기록함으로」) 뒤로 가려지면 바 높이 + `--seed-dimension-x3` 위에서 멈추게 스크롤한다(6-8 새 줄 스크롤과 같은 방식 · d5, 펼침이 끝난 뒤). 가려지지 않으면 스크롤하지 않는다. 초점은 **평가 칩에 그대로 둔다**(이유 줄로 옮기지 않는다 — 안 골라도 되는 보조 입력) | usability:error-prevention |

### 16-3. 상태 표현 (이유 칩 하나)
| 상태 | 모양 | 비고 |
|---|---|---|
| 꺼짐 | 투명 + `--seed-color-stroke-neutral-muted` 선 + 글자 `--seed-color-fg-neutral` | `aria-pressed="false"` |
| 켜짐 | **`--op-paper-strong` 면 + `--seed-color-stroke-neutral-contrast` 선(4-1 재배선 `--op-ink` 먹, 종이 위 16.00:1) + 글자 앞 체크 아이콘**(`Chip.PrefixIcon` · `svgs.check` · `--seed-dimension-x3_5` · `--seed-color-fg-neutral`) + 글자 `--seed-color-fg-neutral`(굵기 · 크기 그대로). 켜진 칩만 폭이 +20 느는 것은 16-2 가 받는다(rv-r3-01) | `aria-pressed="true"` + `data-checked`(칩 · 라벨 · 아이콘 슬롯 모두, 7절과 같은 방식) |
| 눌림 | 바탕 `--seed-color-bg-neutral-weak-pressed`(6-10 — 종이 위 투명 부품은 SEED 기본 `bg-transparent-pressed` 가 안 보이므로 앱 CSS 로 덮는다). 켜짐 + 눌림은 켜짐 면 그대로(`--op-paper-strong` — 이보다 한 단계 더 진한 중성 면 토큰을 쓰면 글자 · 선 대비가 흐려져, 눌림은 SEED 크기 줄임으로만 알린다) | 켜짐 d1 · 복귀 d3 · 크기 줄임은 SEED 값 유지 |
| 초점(키보드) | SEED 기본 초점 링 | |
| 비활성 | **쓰지 않는다** — 낙관적 갱신이라 저장 중에도 누를 수 있다(6-7 ②) | |
- `rated`(이유 0개): 이유 줄은 서 있고 칩이 **모두 꺼짐 = 이 앱에서 가장 낮은 강조**(SEED 칩의 가장 약한 `outlineWeak` · 투명 바탕 · 옅은 선, 채움 · 진한 선 없음). 아래를 두지 않는다: 점 · 개수 · 배지 · 「0」 · 비어 있다는 표시 · 재촉 문구 · 「왜 좋았나요?」 같은 묻는 머리말. 머리말은 묻지 않는 이름표 「이유」(16-2) 하나뿐이다. 빈 줄이 「아직 덜 채웠다」로 읽히지 않게 한다(UF-06 독촉 금지). 켜짐이 하나도 없는 것이 정상 모양이다. `rated-with-reasons`: 고른 칩만 켜짐(16-1) — 두 상태의 차이는 켜진 칩뿐이고 줄 높이 · 머리말 · 배치는 같다.
- 누르면 즉시 반영하고 저장하며 실패하면 그 칩을 이전 상태로 되돌리고 토스트로 알린다(6-7 ②, 평가 칩과 같은 방식). 켜고 끄는 것에 확인 창 · 결과 토스트를 쓰지 않는다(켜짐이 화면에 바로 보인다).
- 읽기 화면과 방문 상세가 한 화면이라 읽기 전용 문장을 따로 두지 않는다 — 켜진 칩이 곧 읽는 모양이다(screens.json).

### 16-4. 모션 (6절 기존 토큰만 · 새 시간 단계 없음)
| 동작 | 움직임 | 시간 · 이징 |
|---|---|---|
| 평가를 눌러 이유 줄이 **나타남** | 투명도 0 → 1 + 높이 펼침(아래 요소는 펼침을 따라 내려간다 — 화면이 튀지 않는다) | **d4 200ms · `--seed-timing-function-enter`** (6-8 들어옴과 같은 값) |
| 평가를 풀어 이유 줄이 **사라짐** | 투명도 → 높이 접힘 | 투명도 **d2 100ms**, 이어서 높이 **d4 200ms · `--seed-timing-function-exit`** (6-8 나감과 같은 값 — 닫힘이 열림보다 빠르다) · 접히는 동안(d4 + d1) 그 자리 누름 받지 않음 |
| 평가를 **다른 값으로 바꿈**(좋음 → 별로) 또는 **되돌아옴**(별로 → 좋음) | 이유 줄은 서 있고 칩 묶음만 교체: 옛 칩이 투명도로 사라지고 새 칩이 나타난다(되돌아오면 16-5 의 기억대로 켜진 채로 나타난다). 칩 줄 수가 달라지면 높이가 따라간다 | 크로스페이드 **d3 150ms · `--seed-timing-function-easing`**(6-7 ③) · 높이 **d4 200ms**(커지면 `enter` · 줄면 `exit`) |
| 칩 켜고 끔 | 색 바뀜 · 눌림 | SEED `color-transition` d3 · `easing` · 눌림 d1(6-10) |
| 켜질 때 체크 아이콘이 나타남(rv-r3-01) | 아이콘 슬롯을 **꺼진 칩에도 DOM 에 두고**(폭 0 · 투명 · `aria-hidden`) 켜지면 슬롯 폭 0 → `--seed-dimension-x1_5` + `--seed-dimension-x3_5`(20) · 투명도 0 → 1, 꺼지면 반대. 켜진 칩 폭이 서서히 늘어 뒤 칩이 튀지 않고 이유 줄 높이는 칩이 줄을 옮길 때만 따라간다 | **d3 150ms · `--seed-timing-function-easing`**(칩 색 바뀜과 같은 값 — 새 시간 단계 없음). 움직임 줄이기: 폭 · 투명도 모두 즉시 |
- 한 동작에 움직이는 덩어리는 하나다(6-11): 이유 줄 높이 변화 중에 하단 바 · 다른 요소를 따로 움직이지 않는다. 스크롤(16-2)은 펼침이 **끝난 뒤** d5 로 한다.
- **움직임 줄이기(6-14)**: 높이 펼침 · 접힘 · 칩 눌림 크기 줄임을 끄고(이유 줄은 즉시 자리를 잡는다), 투명도만 **d2 100ms** 로 남긴다. 칩 색 바뀜은 즉시. 누름 막기 · 초점 유지는 동작 보조라 유지.

### 16-5. 평가를 바꾸거나 풀었을 때 이유 처리 (계약 보완 · 코디네이터 결정 pc-63)
1. **저장되는 값**: `rating_reasons` 는 항상 **지금 켜진 평가의 이유만**이다. 평가를 바꾸면 새 평가의 이유 목록이 **모두 꺼진 칩**(`rated` 모양)으로 서고, 평가를 풀면 이유 줄을 접고 저장값은 빈 배열이다. 평가 변경 · 이유 값은 **한 번의 저장**이다.
2. **기억**: 같은 화면에 있는 동안은 **평가별로 고른 이유를 화면 상태에 기억**해 둔다(예: 좋음에서 고른 둘 → 별로로 바꿈 → 다시 좋음을 누르면 그 둘이 다시 켜져 나타난다. 풀었다가 같은 평가를 다시 눌러도 같다). 기억은 **저장되지 않고** 화면을 떠나면 사라진다. 기억에서 되살린 이유는 평가와 함께 한 번에 저장한다.
3. **알림 없음**: 비움 · 되살림 모두 토스트 · 확인 창 · 되돌리기 버튼 · 안내 글을 두지 않는다(조용한 톤). 되살린 칩이 켜진 채로 나타나는 것이 곧 알림이다.
4. 저장이 실패하면 평가 · 이유를 둘 다 이전 값으로 되돌리고 실패 토스트로 알린다(6-7 ②). 기억은 실패 전 상태로 되돌린다.
5. 화면 읽기 도구에는 「평가 이유 고르기」 이름(content `reasons-chips`)의 묶음(`role="group"`)만 있고 별도 안내 문장은 만들지 않는다.
6. 모션은 16-4 의 「바꿈 · 되돌아옴」 행(크로스페이드 d3 · `easing`)을 그대로 쓴다 — 되살리는 데 새 모션을 더하지 않는다.

### 16-6. 「근처에서 가본 곳」 줄(nearby) — 이유 글자 (계약 보완 · pc-67: 「+n」 없음)
| 항목 | 규칙 | 근거 |
|---|---|---|
| 자리 | `PlaceRow` 셋째 줄(`n번 갔어요` · 평가 `Badge`) 맨 끝 — **평가 Badge 오른쪽, 한 줄**. 이유가 없으면 평가만, 평가가 없으면(「평가 없음」) 지금과 같다(줄 높이 변함 없음) | Q-047 |
| 스타일 | **읽기 전용 글자**: `Text t3Regular` `--seed-color-fg-neutral-muted`. 칩 · Badge · 테두리 · 면 · 눌림 없음(줄 전체가 이동 눌림이라 안에 또 눌리는 모양을 두지 않는다, ui-detail:H). 평가 Badge 보다 약하다 | ui-detail:H · F |
| 문구 | 목록용 짧은 이름 `reason-short-{id}`(확정, 최장 「입맛 안 맞음」 · 「오래 기다림」 · 「응대 아쉬움」 6자 이내) | ux-writer |
| 간격 | Badge → 첫 이유 `--seed-dimension-x2`. 이유 사이는 가운데 점(지름 `--seed-dimension-x0_5` 원 · `--seed-color-fg-neutral-subtle`)을 CSS 로 그리고 좌우 `--seed-dimension-x1_5`(문자 「·」 를 코드에 쓰지 않는다) | ui-detail:B |
| **보이는 최대 개수 N** | **390 이상 2개 · 390 미만(360) 1개**(전환 지점은 13-7 의 390 미만 하나). 순서는 이유 목록의 정해진 순서(고른 순서 아님). 어림(짧은 이름 한 글자 약 13): 390 에서 글 칸 약 206 − 「n번 갔어요」 50 − Badge 36 − 사이 16 ≈ 104 → 짧은 이름 둘(예: 「맛」 + 「가성비」) 또는 긴 것 하나, 360 에서는 ≈ 74 → 6자 이름 하나가 간신히 든다 | law:선택적 주의 · 13-7 |
| **말줄임 앞 틈(rv-r3-04)** | 말줄임 「…」 앞에 이유 사이와 같은 띄움 `--seed-dimension-x1_5` 를 둔다(낱말이 잘린 모양과 구분 — 「무난 · 값 애매…」가 잘린 낱말로 읽히지 않게). 구현 힌트: ① N 개 초과 때 `::after` 「…」 는 `margin-inline-start: var(--seed-dimension-x1_5)`. ② 폭이 모자라 글자 칸이 잘릴 때는 `text-overflow: ellipsis` 의 기본 「…」에 틈을 줄 수 없으므로, 글자 칸을 `overflow: hidden; text-overflow: clip` 안쪽 요소로 두고 잘림(`scrollWidth > clientWidth`)을 재서 바깥 줄의 `::after` 「…」(`flex: 0 0 auto; margin-inline-start: var(--seed-dimension-x1_5)`)를 켠다. 「+n」 없음(pc-67)은 그대로 | ui-detail:G · usability:이해가능성 |
| **「+n」 없음 · 말줄임만** | 개수를 약속하지 않는다. 이유가 N 개를 넘으면 앞의 N 개만 그리고 **끝에 말줄임 표시**를 CSS 로 붙인다(`::after` 의 「…」 — 코드에 한글 · 문자를 쓰지 않는다. 숫자 · 배지 없음). N 개 안에서도 폭이 모자라면 이유 글자 칸 끝을 `text-overflow: ellipsis` 로 말줄임한다. **줄바꿈 없음**(`white-space: nowrap`) | pc-67 · ui-detail:G |
| **(23-14 ⑥ 이 대신함 — 아래 두 행의 `nowrap` · 글자 칸 말줄임은 글자 중간을 자르지 않는 항목 단위 규칙으로 바뀐다)** | `nearby` 셋째 줄 이유는 23-14 ⑥ 을 따른다 | ag-06 |
| **360 폭 줄이기 우선순위** | ① 「n번 갔어요」 · 평가 Badge · 이름 · 거리 · 지난 메뉴는 줄이지 않는다(`flex: 0 0 auto`) — **이유가 가장 먼저 줄어든다**(`flex: 0 1 auto; min-width: 0; overflow: hidden`) ② 이유 글자 칸 폭이 `--seed-dimension-x12`(48) 보다 좁으면 이유 글자를 통째로 숨기고 평가만 둔다(이유가 있다는 표시를 따로 남기지 않는다). 셋째 줄은 두 줄로 꺾이지 않고 거리 열 · `›` 를 밀지 않는다 | ui-detail:G · 13-7 |
| 접근성 | 줄 전체 이름에 **모든 이유**를 넣는다(`reasons-label` = 「평가 이유 {reasons}」) — 보이는 N 개가 전부가 아니다 | usability:recognition-over-recall |
| `nearby.empty` 의 한 줄 | 같은 줄(`PlaceRow`)이므로 위 규칙 전부 같다(글자 키는 `nearby.default` 의 것을 같이 쓴다) | Q2-031 · pc-67 |
- 식당 상세 방문 이력 줄에는 이유를 넣지 않는다(screens.json — 범위 밖).
- 캡처 픽스처 확인: default · no-location 첫 화면 안의 ⓐ 이유가 N 개를 넘는 줄 ⓑ 평가만 있고 이유 없는 줄 ⓒ 가장 긴 이름(6자)이 든 줄(360 포함)에서 말줄임 · 줄 높이를 본다.

### 16-7. 확인(measure) 항목
ⓐ 이유 칩 보이는 높이 32 · 눌림 영역 높이 ≥ 44 · 가로 ≥ 44 · 위아래 눌림 영역 사이 ≥ 4 ⓑ 360 에서 좋음 5개(켜진 개수 0 · 5 모두) ≤ 3줄 · 가로 스크롤 없음 · 칩 안 줄바꿈 없음 · 켜진 칩 폭 = 꺼진 폭 + 20 ⓒ 켜짐 칩 선 ↔ 바탕 대비 3:1 이상 · 켜짐 면 ↔ 종이 바탕 ≥ 1.3:1 · 글자 4.5:1 · 켜진 칩에만 체크 아이콘(14)이 있음 ⓓ 평가 칩 줄 ↔ 이유 제목 줄 간격 = `x4` ⓔ nearby 360 에서 「n번 갔어요」 · Badge 가 잘리지 않고 이유만 줄어들며 셋째 줄이 한 줄(줄 높이가 행마다 같음) ⓕ 이유 줄 나타남이 d4 안에 끝나고 아래 요소가 튀지 않음 ⓖ `rated` 에서 점 · 개수 · 배지 · 재촉 글이 없고 꺼진 칩만 있음 ⓗ 평가를 좋음(이유 2 켬) → 별로 → 좋음으로 바꿔 두 이유가 다시 켜져 있고 토스트 · 창이 뜨지 않음.

### 16-8. 변경 기록 (quality-r3, rules-builder 2026-11-20)
| 위치 | 바뀐 내용 |
|---|---|
| 16 최종 검수 Minor 반영(2026-11-20, rv-r3-01~04) | 16-1 · 16-3 켜짐 = `--op-paper-strong` 따뜻한 중성 면(#E2DDD1 · 1.33:1, rv-r3-08) + 체크 아이콘(`Chip.PrefixIcon` · `svgs.check` · x3_5) · 16-4 체크 아이콘 나타남(d3 · easing) · 16-2 마지막 칩 줄 → 다음 요소 x4 → x8 · 메뉴 표 첫 화면 밖 허용 · 360 배치를 실측(94~127 · 390 2줄 · 360 3줄 · 켜진 칩 +20)으로 · 16-6 말줄임 앞 틈 x1_5 · 16-7 ⓑ ⓒ 보강 |
| 7 · 13-12 | 각각 16절을 가리키는 한 문장 추가 |
| 16 신설 | 이유 칩 컴포넌트 · 위계 · 색 · 수치 · 상태 · 모션 · 평가 바꿈 처리 · nearby 이유 글자 |
| 16 보완(같은 날, 계약 보완 반영) | 16-5 를 「비움」에서 「평가별 기억 · 되살림 · 알림 없음」으로 교체 · 16-6 「+n」 삭제(N 개 + 말줄임) · 16-3 `rated` 최저 강조 · 16-2 머리말을 묻지 않는 이름표(`reasons-note` 삭제) · 16-2 360 배치를 확정 문구로 다시 어림 |
| seed-map.json | visit-detail `rated` · `rated-with-reasons` 상태 신설(`rating-reasons-title` · `rating-reasons` = `Chip outlineWeak small`) · nearby.default · no-location 에 `place-row-reasons` |
| visual-spec.json | visit-detail rhythm 에 이유 칩 수치 · nearby rhythm 에 이유 글자 수치 · uncataloged 1건(칩 줄 사이 x4) |
| custom-registry.json | 새 Custom 없음 · `PlaceRow` 구조 · props · tokens 에 이유 글자 반영 |

## 17. 백엔드 1단계 「계정 · 카카오 로그인」 규칙 (rules-builder 2026-11-21 · decisions.md 「1단계 계정」 · 혼동 방지 7가지 · G2 승인 2026-11-21)
> 대표 2안은 만들지 않는다 — 기존 방향 A 안에서 화면 요소와 상태만 더한다. 값은 모두 SEED 토큰 이름이고(`@seed-design/react` 2.6.1 · `@seed-design/css` 2.9.2 설치본에서 확인 — `InlineBanner` 는 deprecated(`PageBanner` 가 대체) · `AlertDialog` 는 없고 확인 창은 13-1 의 `ContentDialog`), 새 색 면이 필요하면 SEED 기본 팔레트가 아니라 프로젝트 원시값(`--op-*`)에서 고른다(`--op-paper-weak` · `--op-paper-strong` 등 — 지난 라운드 교훈). 카카오 노랑만 4-2 의 공급자 예외다. 근거 태그: `prd` · `usability:*` · `law:*` · `ui-detail:룰ID` · 결정 번호 `pc-NN`(screens.json 계약).
> `status` 는 건드리지 않았다. 설계 파일이 바뀌었으므로 G3 재승인이 필요하다.
> 한눈 요약: ① 카카오 버튼 = Custom 1개(17-1) ② 띠 4종 = `Callout tone=neutral` 한 문법(17-2) ③ 위험 창 4종 = 같은 틀 `risk-frame`(17-3) ④ 설정 = 요약 상자 · 계정 구역 · 위험 구역(17-4) ⑤ 로그인 시트 8상태(17-5) ⑥ 다른 기기 사진 설명(17-6) ⑦ 확인 항목(17-7).

### 17-1. 카카오 로그인 버튼 — Custom `KakaoLoginButton` (login `default` · `cancelled`)
| 항목 | 규칙 | 근거 |
|---|---|---|
| 왜 Custom 인가 | SEED `ActionButton` 은 면 색을 임의로 못 받고(variant 7종 고정), 공급자 규격(노랑 면 · 심볼 · 85% 검정 글자 · 반경 12)을 지켜야 한다. 등록부에 `KakaoLoginButton` 으로 등록하고 `SocialLoginButton` 은 폐지한다 | 원칙 4 · 카카오 디자인 가이드(공식 가이드 확인 필요) |
| 면 · 글자 | 면 `--op-kakao-yellow`(눌림 `--op-kakao-yellow-pressed`) · 라벨 `--op-kakao-label`(= **검정 #000000 85% 불투명** — 공식 가이드 확인됨 2026-11-22. 노랑 면 위 합성값이 `#262200` 이라 같은 값) `Text t4Bold` · **서체는 OS 기본 시스템 서체**(가이드 규정 — Pretendard 를 쓰지 않는다: 이 버튼 안에서만 `font-family: system-ui, -apple-system, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif`) · **자간 · 글자 크기를 바꾸지 않는다**(가이드 금지) · 심볼 **공식 리소스 원본 그대로 `#191919`**(형태 · 비율 · 색 변경 금지 — 가이드 문서의 `#000000` 과 다른 값이라는 메모만 남기고 원본을 따른다). **심볼 크기는 원본 비율(viewBox 22×21) 유지, 버튼 높이 52 기준 높이 약 15 · 폭 약 16**(리소스의 높이 46 버튼에서 심볼 높이 약 13 → 52 에서 약 15 — 파생값). 메모: 공식 리소스 SVG 는 버튼 모서리 8 · 글자 `#191919` 인데 가이드 문서 값(모서리 12 · 글자 검정 85%)과 다르다 — 둘 다 카카오 출처라 **이 규칙은 위 확정값(모서리 12 · 검정 85%)을 유지하고 바꾸지 않는다**(사용자 확인 사항 아님). 카카오 노랑은 이 버튼 안에서만(4절 예외 행) | 4-2 |
| 크기 · 모서리 | 전폭(좌우 `--seed-dimension-spacing-x-global-gutter`), 높이 **`--seed-dimension-x13`**(52 — 단독 주 행동 `large` 와 같은 크기, 7절 rv-24; 눌림 영역 48 이상 충족. 가이드에 권장 높이 수치는 없고 「레이블 세로 길이가 컨테이너 세로의 1/3 을 넘지 않음」 규정만 있다 — 글 줄 높이 24 ≤ 52/3 ≈ 17 은 **글 높이(글자 면 ≈ 14)로 충족**, 측정은 17-7. 가로로 늘어나도 심볼 · 레이블 영역은 그대로 두고 좌우 같은 폭으로만 늘린다), 모서리 **`--seed-radius-r3`**(12 — 공급자 규격. Q-059 「버튼 모서리 r1」의 **유일한 예외**) | rv-24 · 4-2 |
| 테두리 · 그림자 | **없다**(가이드가 막음 — 공식 가이드 확인 필요). 노랑 면 ↔ 시트 면(종이)의 면 대비는 1.26:1 로 낮지만(공식 규격이라 유지 — 사용자 확인 2026-11-22) 면 구분용이고 버튼은 라벨(12.5:1)과 심볼로 알아볼 수 있다(WCAG 1.4.11 은 글자 · 아이콘이 있는 컴포넌트의 경계 대비를 요구하지 않는다). 사용자 확인 항목 | usability:접근성 |
| 심볼 · 라벨 배치 | 심볼은 버튼 왼쪽 안쪽 `--seed-dimension-x4` 에 붙이고 라벨은 **버튼 전체 가운데**(심볼 자리를 빼지 않는다 — 가이드: 심볼은 좌측 정렬 또는 레이블과 함께 가운데 정렬. 폭이 좁아 한 줄이 안 들어가는 자리는 축약형 「로그인」을 쓴다 — 문구는 ux-writer). 라벨 안쪽 좌우 `--seed-dimension-x12` 는 비워 심볼과 겹치지 않는다. 라벨은 한 줄 `white-space: nowrap`(3절). **공식 가이드 확인 필요** | 4-2 |
| 심볼 파일 | **공식 리소스 원본에서 심볼만 그대로 꺼낸 `design/assets-src/Kakao Login/symbol/login-social-kakao-mark.svg`(viewBox 13 14 22 21 · `#191919` · 모양 · 비율 · 색 변경 없음)를 `public/assets/2d-graphic/logo/login-social-kakao-mark.svg` 로 복사해 쓴다(복사는 구현 몫) · 직접 그리지 않는다**(`.png` 도 허용 · 공식 리소스는 [도구] > [리소스 다운로드] > [카카오 로그인]의 PNG · PSD zip 으로만 제공 — SVG · 심볼 단독 파일이 없다. 그래서 PSD 에서 뽑은 **원본 그대로의 심볼**을 `login-social-kakao-mark.png` 로 두어도 된다 · 확장자 svg · png 모두 허용, 모양 · 비율 · 색을 바꾸지 않는다). **노랑 면 대비 1.26:1 은 카카오 공식 규격이라 그대로 둔다**(사용자 확인 2026-11-22). **공식 가이드 대조 완료(2026-11-22)**: 가이드에 높이 · 심볼 크기 · 위치 수치는 없다. **「심볼 없이 카카오 로그인 버튼을 구성할 수 없다」** — 심볼 없는 글자만 버튼은 가이드 위반이다. 이제 공식 심볼 파일이 있으므로 버튼은 항상 심볼과 함께 선다. 글자만 버튼은 **파일이 없을 때의 대비책**으로만 남는다(로컬 한정 — 배포(버셀) 전 파일 존재 필수, 코디네이터 확인). 대비 모양: 심볼 칸과 안쪽 `--seed-dimension-x4` 를 함께 접고 라벨을 버튼 가운데에 둔다(다른 이미지로 채우지 않는다). 파일이 생기면 코드 변경 없이 심볼이 나타나게 존재 여부로 갈린다(`<img onError>` 로 접는다) | 14절 17행 · asset-sourcing-policy |
| 상태 | default · pressed(면 `--op-kakao-yellow-pressed`, 켜짐 d1 · 복귀 d3 · `--seed-timing-function-easing`, 6-10 앱 클래스와 같은 시간표 — 크기 줄임 없음) · focus(SEED 초점 링 `--seed-color-stroke-focus-ring` 2px = `--seed-dimension-x0_5`, 바깥 `--seed-dimension-x0_5`) · **눌러 나가는 중**(`navigating`): 누른 직후 브라우저가 카카오로 떠나므로 면은 눌림 색 그대로 두고 다시 눌러도 무시(`aria-busy="true"` · `aria-disabled`, 투명도 · 진행 원 없음 — 곧 화면이 바뀐다) | ds-spec · 6-10 |
| 시트 안 자리 | `sheet-title`(`t6Bold`) → `sheet-body`(`t4Regular` `--seed-color-fg-neutral`, 제목 아래 `--seed-dimension-x1`) → **`login-kakao`(본문 아래 `--seed-dimension-x5`)** → `login-scope-note`(「카카오에서 닉네임만 받아요」 취지 · `t3Regular` `--seed-color-fg-neutral-muted` · 버튼 아래 `--seed-dimension-x2` · 왼쪽 정렬 · 최대 두 줄 — 요소 이름은 이 규칙이 새로 정한다, 문구는 ux-writer) → `terms-note`(위 `--seed-dimension-x4`, 13-3 「약관 안내」 그대로). 시트 바닥 여백 `--seed-dimension-spacing-y-screen-bottom`(**단, `terms-note` 아래에는 맨 아래 링크 누름 칸 자리로 `--seed-dimension-x3_5` 가 먼저 더해진다 — 13-3 「동의 문장 링크」 예외 · pe-06 · 시트가 14 높아지는 것은 허용**). **`login-note`(준비중 안내) · 배지 · Apple · Google 버튼은 없다** | 13-3 순서 대체 · ui-detail:A·C |
| 위계 | login.default 의 주 행동은 `login-kakao` 하나(single). 닫기 · 약관 링크는 보조라 훨씬 약하다. 이 시트 화면에 채운 `brandSolid` 를 함께 두지 않는다(채운 버튼 하나 — 4절 예외 행). 약관 링크 눌림 영역은 13-3 「글 속 링크」 그대로 | ui-detail:F |
| cancelled | default 와 같은 모양에서 `sheet-body` 자리를 안내 한 줄(17-5)로 바꾼 것 — 버튼 · 간격 · 시트 높이는 같다 | 17-5 |
- **공급자를 더할 때(추후)**: 구글 · 애플은 각자 가이드대로 별도 Custom 을 등록한다 — `KakaoLoginButton` 에 `provider` prop 을 늘려 노랑 규칙을 섞지 않는다. 버튼 사이 `--seed-dimension-x2`, 카카오가 위(1차 주 행동).
- **구현자 메모 (서체 · 심볼 확장자)**: `KakaoLoginButton` 라벨은 앱 기본 서체(Pretendard)가 아니라 OS 기본 시스템 서체를 쓴다(가이드) — 버튼 안 라벨에만 `font-family` 를 덮고 자간 · 크기는 그대로 둔다. 심볼 이미지는 `login-social-kakao-mark.svg` 를 먼저, 없으면 `.png` 를 찾는다.
- **구현자 메모 (stack.json · brand.css)**: `src/styles/brand.css` 에 `--op-kakao-yellow: #FEE500;` · `--op-kakao-yellow-pressed: #F0D800;` · `--op-kakao-label: #262200;` · `--op-kakao-symbol: #000000;` 네 줄을 더하고 `design/stack.json` `projectVars` 에 같은 네 이름을 `"src/styles/brand.css"` 로 등록한다. 이 변수는 `src/components/custom/KakaoLoginButton/` 안에서만 쓴다(다른 곳에서 쓰면 4절 위반). `src/components/custom/SocialLoginButton/` 은 지운다. 로그인 시트의 `AppSoonDialog feature="login"` 호출 · `common.app-soon.title-login` 은 쓰지 않는다.

### 17-2. 기록함 보조 띠 4종 (home — 한 문법)
> 대상: `login-nudge-banner`(권유) · `logged-out-band`(로그아웃 안내, 목록이 있을 때) · `upload-late-band`(올리지 못한 기록) · `account-deleted-band`(계정 지워짐). 빈 화면 안의 `empty-kept-note` · `logged-out-faint-note` 도 같은 모양을 쓴다(아래 끝). 근거: usability:서비스 주도권 · law:선택적 주의 · law:몰입 · 기존 확인 필요 묶음(7절) · 예시 띠(12-3)와 같은 일관성.
| 항목 | 규칙 | 근거 |
|---|---|---|
| 부품 | SEED **`Callout tone=neutral`**(확인 필요 묶음과 같은 부품 — 종이 톤 면 `--seed-color-bg-neutral-weak` = `--op-paper-weak`, 모서리 `--seed-radius-r3`, 좌우 `--seed-dimension-spacing-x-global-gutter` 안쪽). `InlineBanner` 는 deprecated 라 쓰지 않는다. **새 Custom 없음.** 12-4 의 「닫기 버튼 없음」은 안내 상자 규칙이고, 띠는 사용자가 닫을 수 있어야 하므로(`Callout.CloseButton`) 이 절이 그 예외다 | 7절 · 12-4 |
| 짜임 | `Callout.Root`(눌림 없음 · div) 안에 ① **열기 버튼**(글 칸 전체 · 남은 폭 전부 `flex: 1 1 0; min-width: 0` · 높이 = 띠 높이) ② **닫기 `Callout.CloseButton`**(오른쪽 끝). 띠 전체를 눌러 연다 = 닫기 말고 모두 열기 버튼이다(중첩 버튼 없음). 글은 `Callout.Description` 하나(제목 없음 · 한~두 문장). 문장 끝 행동 말(예: 「로그인」)은 밑줄 글자(`Callout.Link` 모양, `--seed-color-fg-neutral`)로 단서만 주고 눌림은 열기 버튼이 받는다. 띠 4종은 행동 말을 문장과 **별도 키**(`…-band-action` 등)로 갖고, 문장과 행동 말을 한 줄에 이어 그리며 둘 사이 「 · 」는 글자 키가 아니라 코드 장식이다(content.json 메모와 같음). **빈 화면 한 줄의 행동 말**(`logged-out-faint-note` 「로그인하기」 · `empty-kept-note` 「계정으로 옮기기」)도 같다: 색은 줄 본문과 같은 `--seed-color-fg-neutral-muted`(색을 바꾸지 않는다) · **밑줄만** 단서 · 눌림 영역 `--seed-dimension-x12` 이상(aa-08, ui-detail:H · law:유사의 법칙) | 13-3 링크 모양 |
| 글자 | `t3Regular` · `--seed-color-fg-neutral-muted`(종이 약한 면 위 5.1:1) — 확인 필요 묶음(제목 `t4Bold` + 본문 `t4Regular` 먹)보다 한 단계 약하다. 건수 숫자는 굵게 하지 않고 `font-variant-numeric: tabular-nums` 만. `keep-all` · `balance` · 최대 **두 줄**(세 줄이 되는 문구는 ux-writer 가 줄인다) | 3절 · ui-detail:A·G |
| 높이 | 한 줄 `--seed-dimension-x12`(48) · 두 줄 52(= 위아래 `--seed-dimension-x2` + 글 2줄 36). 앱 CSS 로 Callout 안쪽 위아래 `--seed-dimension-x3_5` → `--seed-dimension-x2`, 왼쪽 `--seed-dimension-x3_5`, 오른쪽 0(닫기 영역이 끝까지) 으로 덮는다(클래스 둘 이상 선택자) | 13-6 |
| 닫기 | 보이는 X 16(`--seed-dimension-x4`) `--seed-color-fg-neutral-muted`, **눌림 영역 48×48(`--seed-dimension-x12`)** — SEED 기본 40×40 · 음수 여백을 앱 CSS 로 48 로 키운다. 눌림 바탕 지름 `--seed-dimension-x9` 원 `--seed-color-bg-neutral-weak-pressed`(d1 켜짐 · d3 복귀, 6-10). 열기 버튼과 눌림 영역이 겹치지 않는다. **눌림 원 x9 는 띠 다섯(기존 넷 + 21-1 변경 안내 띠) 모두 같다** — 어느 띠도 닫기 눌림이 `transparent`(표시 없음)이면 안 된다. 보이는 X 자리는 닫기 영역 가운데 = 띠 오른쪽 끝에서 24 · 보이는 X 16 (21-1 과 같음) | 13-6 |
| 위계 · 독촉 금지 | **가장 약한 보조 요소**: 브랜드 색 · 위험 색 · 채운 버튼 · 배지 · 아이콘 · 점 · 굵은 글 · 깜빡임 · 흔들림 없음. 「n건」 숫자에 색 강조 금지. 손실을 앞세운 말은 ux-writer 가 가라앉힌다 | 4절 금지 · law:몰입 |
| 눌림 | 띠 전체의 눌림 바탕 `--seed-color-bg-neutral-weak-pressed`(열기 버튼이 눌리는 동안 Root 에 `data-pressed`, d1 · 복귀 d3 · `easing`) | 6-10 |
| 자리 | 본문 보조 요소 순서 ①예시 띠 ②확인 필요 묶음 ③근처 진입 ④**보조 띠** ⑤방문 카드 목록(screens 계약). 띠 위 간격 앞 요소와 `--seed-dimension-x3`, 아래는 목록의 기존 위 여백 `--seed-dimension-x5` 그대로. 띠 자리는 하나(`band-slot`) | screens.json |
| **한 번에 하나 · 우선순위** | 계정 지워짐 > 올리지 못한 기록 > 로그아웃 안내 > 권유 띠. 한 함수(`pickBand`)가 조건을 이 순서로 보고 **하나만** 그린다. 띠를 닫거나 누른 **같은 화면에서는 다른 띠가 이어 서지 않는다**(다음에 기록함을 열 때 다시 계산) — 닫자마자 다른 띠가 올라오는 독촉 방지 | usability:서비스 주도권 |
| 나타남 · 사라짐 | 기록함이 그려진 **뒤**(목록 본문이 자리 잡은 다음 프레임) 서고 목록 위치를 **밀어내지 않게** 자리를 처음부터 잡는다(데이터가 늦게 와서 띠가 뒤늦게 서면 목록이 튀므로 띠 조건은 목록과 같은 응답에서 정한다). 닫기 · 열기 뒤 사라질 때: 투명도 **d2 100ms · `--seed-timing-function-exit`** → 높이 접힘 **d4 200ms · `exit`**(6-8 나감과 같은 값), 접히는 동안 누름 안 받음. 처음 나타날 때는 모션 없이 첫 그림에 포함(깜빡임 금지). 움직임 줄이기: 높이 접힘 즉시 · 투명도 d2 | 6-3 · 6-7 · 6-14 |
| **360×800 접는 규칙(pc-79)** | 첫 방문 카드의 **아랫면이 하단 「올리기」 바 윗면 위**(= 화면 높이 800 − 바 높이 80 = **y 720 이하**)에 들어와야 한다. 바 높이 = `--seed-dimension-x13`(52) + 위 `--seed-dimension-x3`(12) + 아래 `--seed-dimension-x4`(16) = 80. 띠가 서면 한 줄 48 / 두 줄 52 에 위 간격 12 를 합쳐 **60 / 64** 를 쓰므로 예시 띠(48) · 확인 필요 묶음 · 근처 진입(48) · 띠가 함께 서서 아랫면이 720 을 넘으면 **띠만** 접는다(`display: none` — 높이 0 으로). 판단은 첫 그림 전에 한다(`useLayoutEffect` — 보였다 사라지는 깜빡임 없음 · 모션 없음), 목록 데이터가 도착한 뒤 · 창 크기가 바뀐 뒤에도 같은 식으로 다시 본다(이때는 d4 접힘). **접힘은 닫은 것으로 세지 않는다**(「봤다」 표시를 남기지 않는다 — 다음에 여유가 있으면 다시 선다). 접어도 우선순위가 낮은 다른 띠가 대신 서지 않는다(자리 전체를 접는다). 같은 식을 390×844 에도 쓴다(바 윗면 764) | pc-79 · law:선택적 주의 |
| **빈 화면 안 두 줄** | `empty-kept-note`(「이 기기에 옮기지 않은 기록이 n건 있어요」 + 행동 말 「계정으로 옮기기」 → `migrate-later-link`) · `logged-out-faint-note`(「가려 둔 계정 기록이 있어요 · 로그인」 → `login-open`)는 같은 `Callout tone=neutral` 한 줄이되 **닫기 없음**(글 칸이 전폭) · 높이 `--seed-dimension-x12` 이상 · 한~두 줄. 자리: `empty-body` 아래 `--seed-dimension-x4`, `pick-hint` · `start-photo-pick` 위. 주 행동 `start-photo-pick`(채운 `brandSolid` large 하단 고정)이 항상 우세하다 — 이 줄은 접지 않는다(기록이 사라진 것으로 읽히지 않게 하는 것이 목적). 360×800 어림: 상단 48 + 제목 줄 ≈ 76 + 일러스트 168 + 간격 · 글 ≈ 120 + 줄 52 + 바 · pick-hint ≈ 106 → 첫 화면 안. 실측은 17-7 | pc-88 · law:멘탈 모델 |
- 큰 안내 `logged-out-notice`(home.logged-out): 빈 화면 본문에 서는 **상태 안내**라 띠가 아니라 `empty-body` 자리의 글이다 — `empty-title`(`t6Bold`) 「로그아웃했어요」 + `empty-body`(`t4Regular` muted) 취지로 쓰고, 보조 `login-open` 은 `ActionButton variant=neutralOutline size=medium`(전폭 아님 · 글 아래 `--seed-dimension-x4` · 눌림 `--seed-dimension-x12`), 닫기 `logged-out-dismiss` 는 `ghost small` 글자 버튼(눌림 48). 주 행동 `start-photo-pick` 은 하단 고정 `brandSolid large`(7절)로 이 둘보다 항상 강하다.

### 17-3. 위험 행동 창의 공통 틀 `risk-frame` (로그아웃 · 기록 전체 삭제 · 계정 지우기 · 이 기기에서 지우기, pc-77 · pc-93 · 혼동 방지 2)
> 대상 창: `logout-dialog` · `delete-all-dialog`(로그인 전 · 로그인 중) · `delete-account-dialog` · `delete-account-final-dialog` · `erase-deleted-dialog` · `erase-deleted-final-dialog` · `delete-all-final-dialog`. 부품은 13-1 의 `ContentDialog`(설치본에 `AlertDialog` 는 없다) — 확인 창 한 규칙(버튼 순서 · 모서리 · 제목 ↔ 설명 `--seed-dimension-x2` · 설명 ↔ 푸터 `--seed-dimension-x4`)을 그대로 따르고 아래만 더한다.
| 항목 | 규칙 | 근거 |
|---|---|---|
| 구조 | `ContentDialog.Header`(Title `t5Bold`) 고정 → **`ContentDialog.Body`(스크롤)** → `ContentDialog.Footer`(버튼 줄) 고정. 틀 · 한 줄 더 · 체크 · 경고는 모두 Body 안이다(`Description` 에 넣지 않는다 — 설치본 Body 가 `overflow-y: auto` · 넘치면 `data-overflow`(아래 x12 흐림 마스크) · 스크롤하면 `data-scrolled`(위 1px 선)를 이미 가진다) | ds-spec |
| **세 줄 틀** | 줄 셋 · **순서 고정**: 「지워지는 것」 → 「남는 것」 → 「되돌릴 수 있나」. 한 줄 = **이름표(위) + 값(아래)**. 이름표 `Text t3Bold` `--seed-color-fg-neutral-muted`(세 줄 모두 같은 색 — 위험 색을 이름표에 쓰지 않는다) · 값 `Text t4Regular` `--seed-color-fg-neutral`. 이름표 ↔ 값 `--seed-dimension-x1` · 줄 ↔ 줄 `--seed-dimension-x3` · **값 최대 세 줄**(`keep-all` · `balance`, 넘으면 ux-writer 가 줄인다 · 말줄임 없음). 해당 없음은 값 「없음」(줄을 빼지 않는다). 세 줄은 창마다 같은 순서 · 같은 모양이라 읽는 방식이 같다. **세 줄 틀은 첫째 창(`…-confirm`)에만 선다 — 둘째(final) 창은 한 문장 본문(`…-final-body`) + 확정 버튼이다**(되돌릴 수 없음만 한 번 더, 틀 · 이름표 없음). 요소 · content 키 이름은 줄마다 `{창}-gone` · `{창}-kept` · `{창}-undo`(로그아웃 경고는 `logout-erase-gone` · `-kept` · `-undo`). 로그인 전 기록 전체 삭제 첫 창은 `delete-all-confirm-body` + `delete-all-confirm-undo` 이고, **로그아웃해 둔(가려 둔) 계정의 기록이 있을 때만** 둘 사이에 「남는 것」 줄 `delete-all-confirm-kept-hidden` 이 선다 — 「로그아웃해 둔 계정의 기록은 남아요」는 아래 따로 한 줄(`risk-note`)이 아니라 이 줄의 값 안이다(없으면 줄을 두지 않는다 · aa-15, 결정 2026-11-22) | law:근접 · usability:예측가능성 |
| 한 줄 더 `risk-note` | 틀 아래 `--seed-dimension-x3`, `t3Regular` `--seed-color-fg-neutral-muted`, 최대 **두 줄** · 최대 **두 개**(예: 로그아웃의 「로그인 전 기록이 보여요」 · 올리지 못한 n건 · 옮기지 않은 기록 안내). 문장 사이 `--seed-dimension-x2` | ui-detail:B |
| 보조 행동 | 「먼저 기록 내보내기」 · 「지금 올리기」 는 13-1 「보조 링크」 그대로 — `Callout tone=neutral` 한 줄 상자 안 `Callout.Link`(눌림 `--seed-dimension-x12`, 12-4 두 칸 짜임 · 시작선 일치). 한 창에 상자는 **최대 둘**(`sync-now` · `export-before-*`)이고 서로 `--seed-dimension-x2` | 13-1 |
| 단계 · 확정 버튼 | 로그아웃 **한 단계** · 나머지 **두 단계**(첫 창 → `…-next` → 둘째 창 → 확정). 가로 두 칸(왼쪽 안전 `neutralOutline` · 오른쪽 이 창이 묻는 행동, 13-1). **오른쪽 면 색: 지우는 행동만 `criticalSolid`** — 기록 지우기 · 계정 지우기 · 이 기기에서 지우기 · **「지우고 로그아웃」**. **기본 「로그아웃」은 `brandSolid`**(지우지 않음 — 위험 색 아님, 12-3 의 지우지 않는 창과 같다). 첫 창의 `…-next` 도 지우는 흐름이라 `criticalSolid`(기존 `delete-all-next` 와 같다) | 13-1 · 13-2 · usability:오류회복성 |
| 라벨 길이 | 한 칸 7자 이내(13-1). 예외는 「지우고 로그아웃」(8자) 하나 — **이 창만 버튼 폭을 2 : 3**(`flexGrow` 취소 2 · 확정 3 · `flex-basis: 0` · `min-width: 0`)으로 둔다(360 에서 창 안쪽 288 − 간격 8 → 취소 112 · 확정 168, 라벨 약 144 + 안쪽 `--seed-dimension-x2` 둘이 든다). **측정에서 라벨이 줄바꿈 · 넘침이면**(17-7) 두 칸을 세로로 쌓는다(위 확정 · 아래 `neutralOutline` 취소, 칸 사이 `--seed-dimension-x2`, 둘 다 `large` 전폭) | 13-1 · 13-7 |
| 처리 중 | 서버를 거치는 확정(계정 지우기 · 로그인 중 기록 지우기 · 이 기기에서 지우기는 기기 안이라 짧다)을 누르면 **확정 버튼 `ActionButton loading`**(SEED `loading` — 표시 200ms 뒤 · 한 번 보이면 300ms 이상, 6-6), 취소는 눌림을 무시(`aria-disabled` · 투명도 금지), Esc · 바깥 누름은 막는다. 실패하면 창이 그대로 남고 실패 토스트(13-4b 층) | 6-6 · usability:오류회복성 |

#### 17-3a. 로그아웃 창의 「이 기기에서 기록도 지우기」(`logout-erase-option` · `logout-erase-warning`, pc-87)
| 항목 | 규칙 | 근거 |
|---|---|---|
| 체크 줄 | SEED **`Checkbox.Root`**(`variant=square` `tone=neutral` `size=medium` — 켜짐 면은 먹 `--seed-color-bg-neutral-inverted`; 기본 tone 은 브랜드 색(주황)이라 쓰지 않고 위험 색도 쓰지 않는다) + `Checkbox.Control` + `Checkbox.Label`. `Checkbox.Root` 는 `label` 이라 **줄 전체가 눌림 영역**이다. 줄 높이 `--seed-dimension-x12`(48) 이상 · 전폭(Body 안쪽 너비) · 체크 상자 ↔ 글 `--seed-dimension-x3` · 글 `t4Regular` `--seed-color-fg-neutral`(안내가 아니라 고르는 것이라 먹) · 눌림 바탕 `--seed-color-bg-neutral-weak-pressed`(줄 전체, 모서리 `--seed-radius-r2`, d1 · 복귀 d3). 줄 위에 구분선 `--seed-color-stroke-neutral-muted` 1px + 위 여백 `--seed-dimension-x3` 로 「이 창의 보조 선택」을 틀 · 한 줄 더와 가른다 | 13-6 · ui-detail:H |
| **버튼 줄과 떨어진 자리** | 체크 줄은 Body 의 **끝**(경고가 서면 그 위)에 두고, 체크 줄 눌림 영역 아랫면 ↔ 확정 버튼 윗면 **≥ `--seed-dimension-x6`**(24 = Body 아래 `--seed-dimension-x2` + Footer 위 `--seed-dimension-x4`) — 로그아웃 창만 13-1 의 「x4」를 이 값으로 늘린다(눌림 영역끼리 겹치지 않고 손이 버튼을 향할 때 체크를 건드리지 않게). 가로로도 버튼과 같은 줄에 나란히 두지 않는다 | pc-87 · law:피츠 |
| 기본 | **창을 열 때마다 꺼진 채**로 시작(상태를 창 안에서만 둔다 — 닫았다 다시 열어도 켜져 있지 않다) | pc-87 |
| 켜면 | 체크 줄 **아래**에 경고 `logout-erase-warning` 이 같은 창 안에서 펼쳐진다: `Callout tone=neutral`(종이 톤 면 · 모서리 `--seed-radius-r3`, 12-4) 안에 **같은 세 줄 틀**(이름표 `t3Bold` muted · 값 `t4Regular` 먹, 줄 사이 `--seed-dimension-x2`, 값 최대 두 줄) + 맨 아래 `Callout.Link` 「먼저 기록 내보내기」(`export-before-logout`). 「되돌릴 수 있나」 값만 `t4Bold`(먹 — 색은 바꾸지 않는다: 위험 색은 지우는 행동에만). 올리지 못한 기록이 있으면 「지워지는 것」 값에 그 n건이 영영 사라진다는 것이 든다. 체크 줄 ↔ 경고 `--seed-dimension-x2` | 혼동 방지 7 |
| 확정 버튼 바뀜 | 켜면 오른쪽이 `brandSolid` 「로그아웃」 → `criticalSolid` 「지우고 로그아웃」(라벨은 즉시, 면 색은 SEED `color-transition` d3 · `easing`). 끄면 되돌아온다. 같은 자리 · 같은 칸 | 13-1 |
| **펼침 모션** | 경고가 **나타남**: 투명도 0 → 1 + 높이 0 → 자동 **d4 200ms · `--seed-timing-function-enter`**(6-8 들어옴과 같은 값). **사라짐**: 투명도 **d2 100ms** → 높이 **d4 200ms · `exit`**, 접히는 동안 그 자리 누름 안 받음. Body 스크롤이 있으면 펼침이 **끝난 뒤** 경고 아랫면이 보이게 **d5 250ms** 로 스크롤한다(6-8 · 16-2 와 같은 방식). 초점은 체크 줄에 남는다. 경고는 `aria-live="polite"` · 체크에 `aria-controls`. 움직임 줄이기: 높이 펼침 · 접힘 즉시, 투명도 d2 | 6-3 · 6-8 · 6-11 · 6-14 |
| 360×800 | SEED 확인 창은 최대 높이가 `min(0.8 × 화면 높이, 100%)` = **640**(설치본). Header(제목) · Footer(위 `--seed-dimension-x4` + 버튼 `--seed-dimension-x13` + 아래 `--seed-dimension-x6` = 92)는 고정이고 **Body 만 스크롤**한다 — 가장 무거운 모양(`logout-erase-warning-sync-pending`)은 Body 내용이 약 560 이라 스크롤이 생기며(`data-overflow` 아래 흐림이 단서) 버튼 줄은 창 안 아래에 그대로 남는다. 창 높이를 덮어 키우지 않는다 | pc-87 |

### 17-4. 설정 (settings — 로그인 상태 여섯)
| 자리 | 규칙 | 근거 |
|---|---|---|
| **계정 구역**(머리 `account-title` `t6Bold`, 12-6 구역 규칙: 앞 구역과 `--seed-dimension-x12` · 머리 아래 `--seed-dimension-x3`) | 로그인 전: `account-row` `ListItem`(높이 `--seed-dimension-x12` · 라벨 `--seed-color-fg-neutral` 먹 · 오른쪽 `›`(13-8) · **「준비중」 배지 · 보조 색 없음**). 로그인 후: ① `account-name` `ListItem` — 닉네임 한 줄 `t4Bold` 먹, **읽기 줄(눌림 면 · `›` 없음 — version-row 와 같은 모양, 13-8)** ② `logout-button` `ListItem` — 라벨 먹 · `›` 없음 · 눌림 바탕 `--seed-color-bg-neutral-weak-pressed` · 누르면 로그아웃 창. 만료(`signed-in-expired`)면 ② 아래 `relogin-row`(`ListItem` 먹 라벨 · `›` · 누르면 로그인 시트 — 위험 색 · 카카오 노랑 · 배지 없음). 줄 사이 간격은 `ListItem` 그대로(경계선 없음) | 12-6 · 13-8 · ui-detail:H |
| **저장 안내 요약 `storage-summary`** | 데이터 구역 맨 위, `export-data` 위. 부품은 로그인 전 `local-storage-note` 와 **같은 `Callout tone=neutral`**(12-4 — 같은 뜻 같은 모양)을 **줄 여러 개를 담는 상자**로 쓴다: 안쪽 위아래 `--seed-dimension-x2` · 좌우 `--seed-dimension-x3_5` · 줄 사이 0(줄 자체 높이로 가른다). 줄은 **설명 문단이 아니라 한 줄씩**(혼동 방지 3): 글 줄 높이 `--seed-dimension-x9`(36) 이상 · 행동이 있는 줄 `--seed-dimension-x12`(48) 이상. 해당하는 줄만 선다 | 혼동 방지 3 · law:청킹 |
| 줄 순서 | (만료면 `summary-expired` 맨 위) → `summary-account`(「계정에 n건 보관」) → `summary-photos`(「사진은 이 기기에만 있어요」) → `summary-unsent`(+ `sync-now`) → `summary-local-kept`(+ `migrate-later-row` 「계정으로 옮기기」) → (있으면 구분선 아래) `summary-account-deleted` | screens.json |
| 글 · **건수 강조** | 줄 글 `t4Regular` `--seed-color-fg-neutral`, `summary-photos` 는 늘 있는 사실이라 `--seed-color-fg-neutral-muted`. **건수 숫자만 `t4Bold` + tabular**(색 · 배지 · 점 없음 — 브랜드 색 · 위험 색 금지, 17-2 와 같은 독촉 금지). `keep-all` · 최대 두 줄 | ui-detail:A·I |
| 보조 행동 모양 | `sync-now` · `migrate-later-row` 는 줄 오른쪽 끝 `ActionButton variant=neutralOutline size=small`(**채운 버튼 아님** — 주 행동 `export-data` 가 이 화면 우세). 눌림 영역 `--seed-dimension-x12` 는 가상 요소로(보이는 높이는 SEED small 그대로, 13-6). 글 칸 `flex: 1 1 0; min-width: 0` ↔ 버튼 `flex: none` 사이 `--seed-dimension-x2`. 라벨 한 줄(「계정으로 옮기기」 7자) · 360 에서 글이 세 줄이 되면 버튼을 글 아래 줄로 내린다(`flex-wrap`). `sync-now` 누르는 중은 버튼 `loading`(6-6 지연 200 · 최소 300ms) · 결과는 `result-toast` — 못 올리면 건수가 그대로 | 13-6 · 6-6 |
| `export-scope-note` | `export-data` 줄 **아래** `--seed-dimension-x1`, `Text t3Regular` `--seed-color-fg-neutral-muted`, 한~두 줄(곁글 — 13-5 ③). 지워진 계정 전용 `export-deleted-scope-note` 도 같은 모양 | 13-5 |
| **만료 `summary-expired`** | 요약 상자 맨 위 한 줄(글만 · 행동 없음 — 행동은 계정 구역 `relogin-row`). 위험 색 · 경고 아이콘 없음(기록은 그대로라는 안심 문구가 함께 — ux-writer). 세션 만료는 로그아웃이 아니므로 로그아웃 모양(로그인 전 요약)으로 바꾸지 않는다 | pc-72 |
| **계정 지워짐 `summary-account-deleted`** | 요약 상자 **안 마지막 줄**, 위에 구분선 `--seed-color-stroke-neutral-muted` 1px · 위 `--seed-dimension-x2` — 다른 묶음이라는 것을 가른다(일반 요약 줄 · 일반 `export-data` 와 섞여 읽히지 않게). 구조(위→아래): 글(「이 계정은 지워졌어요 · 이 기기에 남은 기록 n건」, 건수 `t4Bold`) → `export-deleted-scope-note`(`t3Regular` muted, 위 `--seed-dimension-x1` — 「지워진 계정의 기록을 담아요」 취지) → 보조 둘 한 줄(`HStack` 간격 `--seed-dimension-x2`, 위 `--seed-dimension-x2`): `export-deleted` = `neutralOutline small`, `erase-deleted-button` = `ghost small` 글자 `--seed-color-fg-critical`(기존 `delete-all-button` 과 같은 위험 행동 글자 모양 — 지우는 행동에만 위험 색). 둘 다 눌림 `--seed-dimension-x12`. 일반 `export-data` · `export-scope-note` 는 이 상자 밖(아래)이라 두 줄을 섞어 읽지 않는다 | pc-86 · pc-92 |
| **위험 구역 `delete-account-button`** | 로그인 후에만. **맨 아래**: 정보 구역 · 앱 버전 줄 뒤 `--seed-dimension-x12` → 전폭 구분선(`Divider` `--seed-color-stroke-neutral-muted`, full-bleed 허용 — 1장 예외) → 아래 `--seed-dimension-x3` → `ActionButton variant=ghost size=medium`(왼쪽 정렬 · 글자 `--seed-color-fg-critical` · 높이 `--seed-dimension-x12` 이상 — 데이터 구역 `delete-all-button` 과 같은 모양). 구역 머리는 두지 않는다(마지막 한 줄이라 12-6 「머리 없는 줄을 구역 사이에 두지 않는다」에 해당하지 않음). 화면 아래 여백 `--seed-dimension-spacing-y-screen-bottom`. 접근은 멀리(되돌릴 수 없음), 로그아웃은 가까이(계정 구역) | usability:사전방지성 |
| 구역 순서(위→아래) | 데이터 구역(요약 상자 → 내보내기 → `export-scope-note` → 모두 지우기) · 권한 구역 · 서비스 구역 · **계정 구역** · 정보 구역 · **위험 구역** | 12-6 |
| 로그인 전 `default` · `account-deleted` | 요약 상자는 `local-storage-note` 한 줄 그대로(account-deleted 면 그 아래 구분선 + 위 지워짐 줄). `account-row` 는 위 표. 위험 구역 · 올리지 못한 줄 없음. `account-deleted` 에는 `relogin-row` 를 두지 않는다(`account-row` 「로그인하기」가 그 일을 한다 — 계약 확인 항목) | screens.json |
| `signed-in-delete-failed` | 모양은 `signed-in` 과 같다 — 다른 것은 계정 지우기 둘째 창의 확정이 서버에 닿지 못할 때 창을 닫지 않고 실패 토스트(13-4b 층 · 4~6초)를 띄우는 동작뿐(17-3 처리 중). 새 모양 없음 | pc-89 |

### 17-5. 로그인 시트 상태들 (login — 8상태)
> 공통: `BottomSheet`(위 모서리 `--seed-radius-r6` · 핸들 · 뒤 어둠 `--seed-color-bg-overlay`, 6-5 모달 라우트 그대로). 안쪽 좌우 `--seed-dimension-spacing-x-global-gutter`. 세로 리듬: 제목(`sheet-title` `t6Bold`) 아래 `--seed-dimension-x1` → 본문 블록 → 버튼 위 `--seed-dimension-x5` → 시트 바닥 `--seed-dimension-spacing-y-screen-bottom`(`terms-note` 가 서는 상태는 그 문장 아래 `--seed-dimension-x3_5` 가 먼저 더해진다 — 13-3 예외, pe-06). 채운 버튼은 상태마다 하나 — 17-1 의 카카오 노랑 또는 `brandSolid`.
| 상태 | 구성 (위→아래) | 규칙 |
|---|---|---|
| `default` | 17-1 | 주 행동 `login-kakao` |
| **`loading`** | 제목 · 본문은 default 와 같고, 버튼 · 약관 자리 전체를 **처리 중 블록**으로 바꾼다: `ProgressCircle tone=neutral size=40`(가운데) + 아래 `--seed-dimension-x3` 한 줄 `loading-text`(`t4Regular` muted, 가운데) | **높이는 default 와 같다**(블록 `min-height` 로 맞춘다 — 측정: default 시트 높이 = loading 시트 높이, 13-7). **지연 규칙(6-6)**: 진행 원 · 글은 시작 후 **200ms(d4) 뒤에** 투명도 d3 로 나타나고(그 안에 끝나면 보이지 않은 채 다음 상태로), 한 번 보이면 **300ms(d6) 이상** 남는다. 그 사이 블록 자리는 비어 있다(버튼 · 링크 없음 — 눌릴 것이 없다). 움직임 줄이기: 회전 없는 고정 호 + 글(6-14) |
| **처리 중 닫을 수 없음(loading · migrating)** | 시각 단서 셋: ① **핸들 · 닫기 X 를 숨긴다**(`visibility: hidden` — 자리는 유지해 시트가 흔들리지 않는다) ② 진행 표시 · 글이 시트의 유일한 움직이는 것 ③ 어둠 누르기 · 아래로 끌기 · Esc 는 아무 일 없다(바운스 · 흔들림 없음). 처리가 끝나면 X · 핸들이 d3 로 돌아온다 | usability:예측가능성 |
| **`cancelled`** | 제목 → **`login-result-note`**(`sheet-body` 자리를 바꿈: 「로그인하지 않았어요. 기록은 그대로예요」 취지 · `t4Regular` `--seed-color-fg-neutral` — 오류가 아니라 사용자가 정한 일이라 위험 색 · 아이콘 없음) → `login-kakao`(17-1, 노랑 · single) → `login-scope-note` → `terms-note` | 비난 없는 한 줄 |
| **`error`** | 제목 → `login-result-note`(오류 문구 `t4Regular` **`--seed-color-fg-critical`**, 13-2 오류 글자 한 토큰 — 무엇이 잘못됐고 무엇을 하면 되는지만 · 사과 없음) → **`retry-login` = `ActionButton variant=brandSolid size=large`**(전폭, 노랑 아님 — 실패한 자리에 공급자 면을 다시 세우지 않고 「다시 시도」 행동으로 말한다) → `terms-note`. 네트워크 · 서버 문구는 같은 자리에서 문구만 갈린다 | 13-2 · 사용자 확인 항목 |
| **`migrate`** | 제목 → **`migrate-count`**(`t4Bold` 먹 tabular, 아래 `--seed-dimension-x2`) → **`migrate-recent-list`**(상자: 면 `--seed-color-bg-neutral-weak` · 모서리 `--seed-radius-r3` · 안쪽 위아래 `--seed-dimension-x2` · 좌우 `--seed-dimension-x3_5`, 위 `--seed-dimension-x2`; **최대 3줄**(기록 2~3건), 줄 높이 `--seed-dimension-x9` 이상 · 줄 안: 식당 이름 `t4Regular` 먹 `keep-all` 최대 두 줄(3절) ↔ 날짜 `t3Regular` muted tabular nowrap 오른쪽 · 식당이 비면 날짜만 왼쪽 `t4Regular`. **눌리지 않는 정보라 눌림 면 · `›` 없음**, ui-detail:H) → (`relogin-new`) `migrate-old-note`(「이 기기에 옮기지 않은 기록 m건은 설정에서 따로 옮길 수 있어요」(전에 옮기지 않고 남은 기록 = 「옮기지 않은 기록」, 지금 옮길 새 기록 = 「로그인 전 기록」 — 두 말을 섞지 않는다) `t3Regular` muted, 위 `--seed-dimension-x2`) → (계정에 기록이 있으면) **`migrate-merge-preview`**(`t3Regular` 먹 — 미리 알림이라 muted 로 낮추지 않는다, 위 `--seed-dimension-x2`) → **`migrate-skip-note`**(`t3Regular` muted, 위 `--seed-dimension-x2`, `from-settings` 에서는 두지 않는다 — 이미 옮기지 않은 상태라 바뀌는 것이 없다) → 버튼 둘 세로(위 `--seed-dimension-x5`): **`migrate-records` `brandSolid large`**(주 행동) → **`skip-migrate` `ghost medium`**(간격 `--seed-dimension-x2` · 눌림 `--seed-dimension-x12` · 「옮기지 않기」 / `from-settings` 에서는 「나중에」). 일러스트 없음(정보가 많아 첫 화면에 주 버튼이 들게 — 이전 `migrate-illustration` 은 뺀다). 360×800 어림 ≈ 470 | 혼동 방지 4 · usability:사전방지성 |
| **`migrating`** | 제목 → `migrating-count`(`t4Bold` tabular 「n건 중 m건」 취지, 아래 `--seed-dimension-x2`) → 기존 Custom **`ProgressBar`**(위 `--seed-dimension-x3`, 트랙 `--seed-color-bg-neutral-weak` · 채움 `--seed-color-bg-neutral-solid`, 높이 `--seed-dimension-x2`, `role=progressbar`). 막대 폭 전환은 갱신 간격과 같은 시간 · `--seed-timing-function-linear`(6-12). 100% 가 되면 **d6 300ms 머문 뒤** 다음 상태로(교체 d3 투명도). 시작 즉시 보인다(방금 누른 결과라 지연 없음). 시트 높이 = migrate 시트 높이로 고정(튀지 않게). 누를 것 없음 · 닫기 숨김 | 6-12 · 6-6 |
| **`migrate-error`** | 제목 → **`migrate-partial-count`**(`t4Bold` tabular 「n건 중 m건 옮겼어요」, 먹 — 위험 색 아님: 지운 것이 없다) → 안내 한 줄(두 묶음 행방 + 로그인은 끝났다, `t3Regular` 먹, 위 `--seed-dimension-x2`, 최대 세 줄) → **`retry-migrate` `brandSolid large`**(위 `--seed-dimension-x5`) → **`skip-migrate` `ghost medium`**(「옮기지 않고 계속」, 간격 `--seed-dimension-x2`). X · 핸들은 보인다(처리 중이 아니다) | pc-73 |
| **`migrate-done`** | 제목 → 조건부 줄(있는 것만, 줄 사이 `--seed-dimension-x3`): (가) `migrate-done-count` `t4Bold` 먹 → (나) `migrate-merged-note` `t3Regular` 먹(최대 세 줄 — 사라진 것이 없다는 안심 + 고른 값 규칙) → (다) **`storage-split-note` = `Callout tone=neutral` 한 상자**(12-4 모양 · 아이콘 · 닫기 없음 · `t4Regular` 먹 한~두 줄 — 이 상태의 핵심 한 줄이라 이것만 상자로 세운다, 혼동 방지 5) → 버튼(위 `--seed-dimension-x5`): **`finish-migrate` `brandSolid large`**. 옮길 것이 없던 첫 로그인은 (가)(나) 없이 (다)만 | 혼동 방지 5 |
- **모션**: 시트 열림 · 닫힘은 6-5(SEED 값). 시트 안에서 상태가 바뀔 때(loading → migrate 등)는 **본문 블록만 크로스페이드 d3 150ms · `--seed-timing-function-easing`**, 높이가 달라지면 높이는 d4(커짐 `enter` · 줄어듦 `exit`)로 따라간다 — 시트를 닫았다 다시 열지 않는다. 한 동작에 움직이는 덩어리는 하나(6-11). 움직임 줄이기: 높이 즉시 · 투명도 d2.
- **캡처 픽스처**(flows 표): `migrate` 넷(첫 로그인 · `from-settings` · `opened-from-home` · `relogin-new`) · `migrate-done` 둘(옮긴 것만 · `merged-menu`)은 위 규칙의 조건부 줄만 다르다.

### 17-6. 방문 상세 — 사진 자리 접기 · 「사진 추가」 · 이 기기에 넣기 (no-photo · photo-unavailable · photo-add-failed · F23 · pc-149~156, rules-builder 2026-12-03)
> **옛 17-6(기존 사진 없음 칸 안에 설명 글 `photo-elsewhere-note` · 칸 안 두 영역 나눔 · 「진짜 오류와 구별」)을 이 절이 대신한다**(G2 2026-12-03T22:04 승인, 사용자 결정 2026-12-03). 큰 회색 칸 · 그릇 그림 · 칸 안 글 모두 폐지. 설명 글은 `photo-elsewhere-note` → **`photo-unavailable-note`**. 시안 2안은 만들지 않는다(기존 화면의 범위 수정 — 방향 A+B 그대로). 새 Custom 없음(SEED `ActionButton` · `Text` · `BottomSheet` · `Snackbar` + 기존 `ScreenTopBar`) · 새 SEED 토큰 없음. 근거: prd · usability:정확성 · usability:오류회복성 · usability:사용자 주도권 · law:힉스의 법칙 · law:심미적 사용성 효과 · law:근접의 법칙 · law:멘탈 모델 · ui-detail:D·F·G·H · ref:momo.

**① 접는 규칙 — 어느 읽기 상태든 같다**
| 항목 | 규칙 | 근거 |
|---|---|---|
| 접기 | 이 기기에 보여 줄 사진이 없는 방문은 **위쪽 큰 사진 칸을 만들지 않는다**. 방문 상세에서 `PhotoSlot` `empty`(면 + 그릇 그림)는 더 쓰지 않는다 — 식당 이름 · 메뉴가 바로 위로 올라온다. 식당 없는 방문(unmatched 계열) · first-saved 계열도 사진이 없으면 같다. 사진이 있는 방문은 기존 큰 사진 그대로(13-7 비율 390 4:3 · 360 16:10) | law:심미적 사용성 효과 · prd |
| 세 상태 | `no-photo`(넣은 적 없음) · `photo-unavailable`(넣었다고 적혀 있는데 이 기기에 없음) · `photo-add-failed`(넣다가 못함). 가르는 값은 계약 몫(pc-149) — 규칙은 모양만 다르게 한다 | usability:정확성 |
| 목록 카드 · 식당 상세 · 근처 | 기존 사진 없음 모양(`PhotoSlot` `empty`) 그대로, 설명 글 없음. 이 절은 **방문 상세 한 곳**만 | screens.json |
| loading | 뼈대의 사진 칸(13-7)은 그대로 둔다. 사진 없는 방문은 뼈대 → 본문 교체(6-6, d3)에서 사진 칸 높이가 한 번 접힌다 — 이 기기 데이터라 응답이 보통 200ms(d4) 안이라 뼈대가 보이지 않는다 | 6-6 |

**② 상단 바 — 사진이 없을 때 (13-14 ④ 대신 이 모양)**
| 항목 | 규칙 |
|---|---|
| 시작 모양 | 13-14 ④의 **③ 모양으로 처음부터 선다**: 종이 바탕 · **원형 바탕 · 그림자 없음** · 뒤로 아이콘 왼쪽 끝 = 본문 왼쪽 선(측정 x17) · 더 보기 아이콘 오른쪽 끝 = 본문 오른쪽 선(다른 종이 바탕 화면과 같은 자리). ① ② 구간(사진 위 원형 바탕 · 스크롤 연동 교차)이 없다 |
| 경계 | 13-14 ② 의 사진 없는 상단 규칙: 맨 위 = **없음**(1px 자리만 `--seed-color-bg-transparent`), 스크롤 > 0 이면 1px `--seed-color-stroke-neutral-muted` 가 d2 · `easing` 으로 켜진다(6-9). 사진 있는 ③ 처럼 처음부터 선이 있지 않다 — 아래에 사진이 아니라 본문이 바로 오기 때문 |
| 제목 | ④ 그대로 — 본문 식당 이름 글자 요소(Text)의 아랫면이 바 아랫면에서 `--seed-dimension-x2` 아래에 닿는 순간 제목이 올라온다 |
| 높이 · 겹침 | 높이는 390 `--seed-dimension-x14` · 360 `--seed-dimension-x12` 그대로. **바는 사진이 있을 때와 같이 본문 위에 겹쳐 서고(상단 아래 여백을 바 높이만큼 음수) 접힌 자리 컨테이너가 바 높이만큼 윗 여백을 갖는다** — 그래야 사진이 펼쳐질 때(⑤) 바 자리가 밀리지 않는다 |

**③ 접힌 자리 `photo-fold` — 한 짜임 (세 상태가 같은 규칙을 쓴다)**
| 항목 | 규칙 | 근거 |
|---|---|---|
| 자리 | 상단 바 아랫면 바로 아래 **첫 요소**(식당 이름 묶음 위). 사진이 펼쳐질 자리와 같은 자리라 사진이 생겨도 위치가 어긋나지 않는다 | law:근접의 법칙 |
| 좌우 · 시작선 | 좌우 `--seed-dimension-spacing-x-global-gutter`. 글 · 버튼의 왼쪽 끝 = 식당 이름 · 메뉴와 같은 선(ui-detail:D) | ui-detail:D |
| 위아래 | 바 아랫면 → 접힌 자리 첫 요소 `--seed-dimension-x1` · 접힌 자리 마지막 요소 → `place-name` `--seed-dimension-x3`. (버튼은 눌림 상자 48 안에 보이는 높이 36 이 가운데 서서 보이는 간격은 바 쪽 약 10 · 이름 쪽 약 18 — 버튼이 위의 바 쪽에 묶여 읽히고 이름 묶음과 갈린다) | law:근접의 법칙 |
| 짜임 | **글이 있으면 글(위, 전폭) → 버튼(아래, 왼쪽)** 두 줄, 글 ↔ 버튼 눌림 상자 사이 `--seed-dimension-x2`. 글이 없으면(no-photo) 버튼 하나. 버튼은 어느 상태든 **왼쪽 선에서 시작**하고 한 줄에 행동은 하나다 | law:힉스의 법칙 · ui-detail:D |
| 행동 버튼 `add-photo-row` | `ActionButton variant=neutralOutline size=small layout=withText` — 보이는 높이 `--seed-dimension-x9`(36, SEED 값) · 모서리 `--seed-radius-r1`(5절) · 선 `--seed-color-stroke-neutral-muted`(곁 행동 한 규칙, 4절) · 앞 아이콘 = 기록장 선 아이콘 `svgs.image`(`PrefixIcon`, SEED 기본 크기 `--seed-dimension-x3_5`) · 라벨 SEED small(`t4` 굵게) 한 줄 nowrap · 글자 `--seed-color-fg-neutral`. 채운 면 · 그림자 · 브랜드 색 없음. 라벨은 상태가 갈린다: no-photo 「사진 추가」 · photo-unavailable 「이 기기에 넣기」 · 접근성 이름 `add-photo-row-label`(`aria-label`) | ui-detail:F · 4절 |
| 눌림 영역 | 세로 `--seed-dimension-x12`(48) = 버튼 위아래 투명 패딩(가상 요소, 13-6 — 보이는 높이 36 · 줄 높이를 바꾸지 않는다). 가로는 버튼 폭(라벨이 있어 ≥ 48). 눌림 모양은 6-10 의 종이 위 투명 부품 눌림(`--seed-color-bg-neutral-weak-pressed`) | 13-6 · 6-10 |
| 위계 (F) | 화면의 채운 버튼은 하단 주 행동(`go-home-done` 또는 `set-place`, large 52) **하나**다. 이 버튼은 윤곽 small(36)이라 주 행동 · 「영수증 추가」(`neutralWeak` medium 40) · 평가 칩(outlineStrong medium)보다 낮은 층 — 「맞아요」 · 「바꾸기」와 같은 작은 보조 층이다(12-5 위계). 주 행동을 바꾸지 않는다 | ui-detail:F · law:힉스의 법칙 |
| 글(정보) | 눌리지 않는 정보다: 눌림 바탕 · 밑줄 · `›` · 테두리 · 면 없음, 아이콘 없음(ui-detail:H). 줄바꿈은 13-7a(`keep-all` + `balance`, 마지막 줄에 한 낱말만 남지 않게). 글 ↔ 글 사이 `--seed-dimension-x1` | ui-detail:G·H |

**④ 상태별 구성 (위 → 아래, 상단 바 아래부터 `place-name` 위까지)**
| 상태 | 구성 | 규칙 |
|---|---|---|
| `no-photo` | `add-photo-row`(「사진 추가」) **하나** | **설명 글 없음** — 사진이 원래 없는 방문(영수증으로 만든 방문 등)에 「다른 기기」 안내를 하지 않는다(사실과 다른 안내 금지). 접힌 자리 높이 = 윗 여백 `--seed-dimension-x1` + 눌림 상자 `--seed-dimension-x12` |
| `photo-unavailable` | `photo-unavailable-note`(「이 기기에는 사진이 없어요」, `Text t4Regular` **`--seed-color-fg-neutral`**(먹 — 읽혀야 하는 설명이라 muted 로 낮추지 않는다)) → `photo-unavailable-detail`(「다른 기기에서 넣었거나 지워졌을 수 있어요」, `Text t3Regular` `--seed-color-fg-neutral-muted`, 위 `--seed-dimension-x1`) → `add-photo-row`(「이 기기에 넣기」) | 사실만 말하고 원인을 단정하지 않는다. **위험 색 · 경고 아이콘 · 새 색 없음**(고장이 아니다). 두 글은 눌리지 않는 정보. 390 · 360 모두 각 글 한 줄(360 에서 note 약 165 · detail 약 235 가 본문 폭 328 안) |
| `photo-add-failed` | 실패 글 `photo-add-failed-note`(이유 하나만: `not-image` · `unreadable` · `blocked` · `full`, `Text t4Regular` **`--seed-color-fg-critical`** — 진짜 실패라 13-2 의 오류 글자 한 토큰, 아이콘 없음, 최대 두 줄 · 사과 없음) → 행동 하나: **파일 문제**(`not-image` · `unreadable`)는 `add-photo-row` 자리를 **`photo-add-retry`(「다시 고르기」, 같은 `neutralOutline small`)가 대신한다** / **저장 문제**(`blocked` · `full`)는 다시 고르기 없이 평소 `add-photo-row`(출발이 no-photo 면 「사진 추가」 · photo-unavailable 이면 「이 기기에 넣기」)가 그대로 선다 — 할 일은 글이 말한다 | `add-photo-row` 와 `photo-add-retry` 는 **함께 서지 않는다**. `photo-unavailable-note` · `-detail` 은 실패 글이 **대신**해 서지 않는다(접힌 자리가 글 두 덩어리로 길어지지 않는다 — 글 한 덩어리 + 버튼 하나). 실패 글은 `role=alert`. 방문 · 메모 · 메뉴는 그대로 · 나갔다 오면 실패 글은 사라지고 원래 상태로 돌아온다 |
- **높이가 달라질 때**(실패 글이 서거나 사라짐 · 글만 바뀜): 높이는 6-8 의 들어옴 · 나감과 같은 문법 — 서는 쪽 **d4 · `enter`**(투명도 d3 · `easing`), 사라지는 쪽 **d4 · `exit`**(투명도 d2). 높이가 그대로이고 글만 바뀌면(다시 골라 또 실패 · 이유가 바뀜) 글 **크로스페이드 d3 · `easing`**, 높이는 움직이지 않는다. 움직임 줄이기: 높이 즉시 · 글 투명도 d2(6-14).
- **초점**: 실패 뒤 초점은 같은 자리 버튼에 남는다(글자가 바뀐 버튼 또는 `photo-add-retry`). 접근성: 접힌 자리는 `role=group` 이 아니라 평범한 흐름 — 읽기 순서 = 글 → 버튼.

**⑤ 사진을 넣은 직후 — 큰 사진이 펼쳐지는 전환 (6-3 · 6-11 의 단계 안, 새 시간 없음)**
| 순서 | 움직임 | 시간 · 이징 |
|---|---|---|
| ① 접힌 줄 퇴장 | 접힌 자리의 글 · 버튼이 **투명도만** 1 → 0(높이 · 자리는 유지 — 이동 없음) | **d2 100ms · `exit`** |
| ② 펼침 (① 이 끝난 뒤 시작) | 접힌 자리 높이가 사진 높이(390 4:3 · 360 16:10, 바 아래 겹침 포함)까지 **늘어난다**. 사진은 같은 시작에 투명도 0 → 1. 상단 바는 같은 시작에 ③ 모양 → ① 모양(종이 바탕 1 → 0 · 원형 바탕 0 → 1 · 아이콘 가로 `--seed-dimension-x2` 이동, 6-9 와 같은 세 변화) | 높이 **d5 250ms · `enter`** · 사진 투명도 **d3 150ms · `enter`** · 상단 바 **d3 150ms · `easing`** |
| ③ 맨 위 맞춤 | 눌렀을 때 맨 위가 아니면(`scrollTop` > 0 — 접힌 줄이 맨 위라 어긋남은 한 줄 이내) 펼침 시작에 **즉시** 맨 위로 둔다(사진 윗면이 화면 맨 위라 사진 전체가 보인다). 부드럽게 따라가는 스크롤을 더하지 않는다 — 움직이는 덩어리는 사진 하나(6-11) | 즉시 |
| ④ 토스트 | 펼침이 끝난 뒤 **약 100ms**(d2)에 결과 토스트(⑦). 토스트는 아래, 사진은 위라 바뀐 곳을 덮지 않는다 | 6-11 ① |
- 합계: 퇴장 100 + 펼침 250 = **350ms**, 토스트는 약 450ms. 한 동작에 움직이는 덩어리는 **사진 높이 하나**(투명도 · 바 교차는 같은 시작에 얹힌 변화).
- **순서의 이유**: 글이 먼저 사라진 뒤에 사진이 나타나 글과 사진이 겹쳐 보이지 않는다. 사진이 바 아래로 들어오는 때에 맞춰 바가 ① 모양이 되어 투명 바 뒤로 본문 글이 비치지 않는다(6-9).
- **저장이 먼저, 보이는 변화는 그 뒤**: 사진 파일 저장이 성공한 뒤에만 위 전환이 시작된다(실패하면 전환 없이 ④ 의 실패 글). 저장 중에는 접힌 줄이 그대로이고 진행 표시를 두지 않는다(보통 100ms 안 — 6-6 의 200ms 규칙, 길어지면 접힌 줄 버튼만 6-6 처럼 처리 중 모양).
- **되돌리기(토스트)**: 토스트를 먼저 내리고(d2, 6-7 ④) → **접힘**: 사진 높이가 접힌 자리 높이로 줄고(**d4 · `exit`**) 사진 투명도 1 → 0(**d2 · `exit`**), 상단 바는 같은 시작에 ① → ③ 모양(**d3 · `easing`**, 본문이 바 아래로 올라오기 전에 종이 바탕이 완성) → 접힘이 끝나면 접힌 줄 투명도 0 → 1(**d3 · `easing`**). 되돌린 뒤 모양은 넣기 직전 상태다(no-photo 였으면 「사진 추가」만 · photo-unavailable 이었으면 note · detail · 「이 기기에 넣기」). 「되돌렸어요」 토스트는 띄우지 않는다(결과가 화면에 보임, 13-4).
- **움직임 줄이기**(6-14): 높이 · 아이콘 이동 · 토스트 올라옴을 끄고 **투명도만 d2**: 접힌 줄 사라짐 → 사진 나타남 순서는 유지(각 d2), 바 모양은 d2 교차. 접히는 쪽도 같다.

**⑥ 처음 한 번 안내 시트 `photo-device-only-sheet`**
| 항목 | 규칙 | 근거 |
|---|---|---|
| 서는 때 | 이 기기에서 사진을 처음 넣으려고 `add-photo-row` 를 눌렀을 때(고르기 앞). 본 적이 있으면 바로 파일 고르기. no-photo · photo-unavailable · 실패 뒤 다시 누름 모두 같다 | usability:사용자 주도권 · law:멘탈 모델 |
| 부품 · 구성 | SEED `BottomSheet`(위 모서리 `--seed-radius-r6` · 핸들 · 어둠 `--seed-color-bg-overlay`, 6-5 값 그대로 열림 d6 · 닫힘 d4) — **17-5 `migrate` 와 한 문법**: 제목 `photo-device-only-title`(`Text t6Bold` `--seed-color-fg-neutral`) → **SEED `BottomSheet` 머리 · 본문 기본 간격**(직접 간격 값을 주지 않는다 — 로그인 옮기기 시트 17-5 `migrate` 와 같은 모양, 제목 아랫면 → 본문 윗면 실측 16) → 본문 `photo-device-only-body`(`Text t4Regular` `--seed-color-fg-neutral`, 문장마다 줄 · 13-7a `Sentences`, 최대 세 줄) → 위 `--seed-dimension-x5` → **`photo-device-only-ok`**(`ActionButton variant=brandSolid size=large` 전폭 · 「사진 고르기」, 높이 `--seed-dimension-x13`) → 간격 `--seed-dimension-x2` → **`photo-device-only-close`**(`ActionButton variant=ghost size=medium` 전폭, 눌림 `--seed-dimension-x12`) → 시트 바닥 `--seed-dimension-spacing-y-screen-bottom`. 안쪽 좌우 `--seed-dimension-spacing-x-global-gutter`. 그림 · 아이콘 · 체크 · 닫기 X 없음. 채운 버튼은 하나 | ui-detail:F · 17-5 |
| 보조 · 주 | 주 = 「사진 고르기」(채운 `brandSolid`), 보조 = 닫기(`ghost`) — 위 주 · 아래 보조(한 가지 세로 순서, 17-5 와 같다). 보조가 주보다 크거나 같은 면을 갖지 않는다 | ui-detail:F |
| 「본 것」 | **「사진 고르기」를 눌렀을 때만** 본 것으로 기기에 남는다. 닫기 · 어둠 누르기 · 끌기 · `Esc` · 뒤로 가기는 모두 같은 닫기이고 본 것이 아니다(다음에도 선다) | pc-152 |
| 「사진 고르기」 누름 | 파일 고르기 창은 **같은 누름 안에서 바로 연다**(숨은 파일 입력 `photo-file-input` 의 `click()` 을 시트 닫힘 d4 를 기다리지 않고 누름 처리 안에서). 브라우저는 사용자 누름 직후에만 파일 창을 열어 주므로, 닫힘을 기다린 뒤 열면 막힌다. 시트는 그와 함께 닫힌다(닫힘 d4) | 구현 메모 |
| 겹침 | 시트가 열려 있는 동안 상단 바 · 하단 「기록함으로」는 어둠 뒤로 가려진다(13-14). 시트 위에 결과 토스트는 서지 않는다(13-4) | 13-14 · 13-4 |
| 높이 | 어림 360×800 ≈ 제목 24 + 본문 3줄 약 60 + 버튼 52 + 48 + 여백 ≈ 280 이하(화면의 35%). 측정으로 확인 | measure |

**⑦ 결과 토스트 `photo-added-toast` (13-4 의 한 종류 — 새 모양 없음)**
- SEED `Snackbar variant=default`(`photo-added-toast`) · 먹 면 `--seed-color-bg-neutral-inverted` · 한 문장 `t4Regular` `--seed-color-fg-neutral-inverted` · 오른쪽 `photo-added-toast-undo`(`SnackbarActionButton` 「되돌리기」 `common.toast-undo`, 눌림 `--seed-dimension-x12`). 아이콘 없음. 되돌리기 있음 **6초**(13-4). 하단 바 윗면 + `--seed-dimension-x3`(바 있는 화면, 13-4 세로 위치). 나타남 d3 · `enter` / 사라짐 d2 · `exit`(SEED). 한 문장은 360 에서도 한 줄이 되게 짧게(ux-writer 몫). 새 토스트가 이전 것을 바꾼다. 열기: 파일을 고른 결과(`photo-sample-pick` 은 아래 ⑧).
- 순서: 펼침 끝 + 약 100ms(⑤ ④). 되돌리기를 누르면 토스트를 먼저 내린 뒤 접힘(⑤ 되돌리기).

**⑧ 구현 메모 — 캡처 전용 단추 `photo-sample-pick` · 숨은 파일 입력 `photo-file-input` (pc-151 · 디자인 요소가 아니라 캡처용 장치)**
| 항목 | 규칙 |
|---|---|
| 서는 때 | **캡처 시나리오에서만 DOM 에 선다**(실제 서비스에는 없다). 누르면 샘플 사진을 고른 것과 똑같이(같은 저장 길 · 표시값 갱신 · 결과 토스트, 안내 시트는 거치지 않음) 처리한다 |
| 숨김 방식 | **`display: none` · `visibility: hidden` · `hidden` 속성 · 크기 0 · 다른 요소에 가림 금지** — 캡처 스크립트의 `click` 은 강제 없이 돌아 보이고 눌릴 수 있는 요소만 누른다(아니면 10초 뒤 실패). 대신: `position: fixed` · 가로 세로 **1px** · `opacity: 0` · 화면 **모서리 안쪽**(예: 오른쪽 아래 구석 `inset-inline-end: 0; inset-block-end: 0`) · 쌓임 순서 `6`(하단 바 · 토스트 `5` 보다 위 — 가려지지 않게) · `overflow: hidden` · `pointer-events` 켜 둠. 음수 좌표로 화면 **밖**에 두면 뷰포트 밖이라 눌리지 않을 수 있다 — 모서리 안쪽 1px 가 안전하다(구현이 캡처로 확인) |
| 숨겨지는 것 | 본 화면 캡처에 찍히지 않고(투명 · 1px) 접근성 트리에서 빠지며(`aria-hidden="true"` · `tabindex="-1"`) 측정 대상에서도 뺀다(`data-capture-only`, measure 가 이 속성을 건너뛴다). 읽기 순서 · 초점 이동에 끼지 않는다 |
| 파일 입력 | `photo-file-input` 은 이미지 한 장만(`accept="image/*"` · `multiple` 없음) 받는 숨은 입력이다. 캡처의 `fill` 로는 값을 넣을 수 없으므로 캡처는 위 단추를 쓴다. 두 길이 같은 저장 함수를 지난다 |

**⑨ 확인(measure) 항목** (구현 뒤 `design/04-build/evidence/` · 390 · 360 둘 다, 세 상태 + 겹침 `photo-device-only-sheet` · `photo-added-toast`)
ⓐ 세 상태에 큰 사진 칸 · `PhotoSlot` 없음, **이름 묶음 맨 위 요소(방문 배지가 있으면 배지) 윗면** − 상단 바 아랫면 = 접힌 자리 높이 + `--seed-dimension-x3`(no-photo ≈ 4 + 48 + 12 = 64). `place-name` 윗면은 방문 배지가 있으면 거기에 **배지 20 + 배지 ↔ 이름 8 = 28** 이 더해진다(배지 없음 ≈ 64 · 배지 있음 ≈ 92 — 실측 390: 바 56 → place-name 148 · 360: 48 → 140) ⓑ `add-photo-row` · `photo-add-retry` 눌림 영역 세로 ≥ 48 · 보이는 높이 = SEED small(36) · 채운 면 없음 ⓒ 위계: 보이는 버튼 높이 `add-photo-row` < `receipt-add` < `go-home-done`, 한 화면 채운 버튼 하나 ⓓ 글 대비: `photo-unavailable-note` 먹 ↔ 종이 ≥ 4.5 · detail muted ↔ 종이 ≥ 4.5 · 실패 글 `--seed-color-fg-critical` ↔ 종이 ≥ 4.5(6.18) ⓔ 360×800: note · detail 각 한 줄, 실패 글 ≤ 두 줄 · 마지막 줄이 한 낱말이 아님 ⓕ 상단 바: 원형 바탕 · 그림자 없음 · 맨 위 경계 없음 · 스크롤 뒤 1px 선 · 뒤로 아이콘 x17 · 더 보기 오른쪽 끝 = 본문 오른쪽 선 ⓖ 한 줄에 행동 하나: `add-photo-row` 와 `photo-add-retry` 가 함께 있지 않음 · 저장 문제(`blocked` · `full`)에는 `photo-add-retry` 없음 · 실패 글이 서면 `photo-unavailable-note` 없음 ⓗ 펼침: 퇴장 → 펼침 순서(접힌 줄 투명도 0 이 된 프레임 뒤 사진 시작) · 끝난 프레임에 사진 비율 390 4:3 · 360 16:10 · 바 ① 모양 · 토스트는 펼침 끝 뒤 ⓘ 되돌리기: 접히는 동안 본문 글이 투명 바 뒤로 비치지 않음 · 끝난 모양 = 넣기 직전 상태(no-photo → 글 없음 · photo-unavailable → note 포함) ⓙ 안내 시트: 채운 버튼 하나 · 버튼 높이 52 · 어둠이 상단 바까지 · 시트 높이 ≤ 화면 35%(360×800) · 닫기만 한 뒤 다시 누르면 시트가 또 섬 · 「사진 고르기」 뒤에는 서지 않음 ⓚ 캡처 단추: 실제 서비스에 없음 · 캡처 시나리오에서 `click` 이 통과 · 본 화면 캡처에 찍히지 않음 · 접근성 트리에 없음 · `display:none` 이 아님 ⓛ 움직임 줄이기: 높이 · 아이콘 이동 · 토스트 이동 없음, 투명도만 d2.

**⑩ 사용자 확인이 필요한 값** (visual-spec `uncataloged` · status pending)
- **접힌 자리가 식당 이름 위**(사진이 펼쳐질 자리와 같은 곳)에 서는 것 — 대안은 이름 · 평가 칩 묶음 아래, 메뉴 위. 위에 두면 사진이 펼쳐질 때 위치가 이어지지만 이름이 방문 배지가 있을 때 no-photo 약 92 · photo-unavailable 약 141(실측) 아래로 내려간다(`llm-inferred` · law:근접의 법칙).
- **`photo-unavailable-detail` 를 note 아래 한 줄로 항상 보이는 것** — 접힌 자리가 note 한 줄만일 때보다 약 20 길어진다(content 가 두 글을 모두 확정했다).
- **사진을 넣는 전환 합계 350ms**(퇴장 d2 + 펼침 d5) — 새 시간 단계는 없지만 두 동작이 이어진다. 한 번에(겹쳐서) 하면 글과 사진이 잠깐 겹쳐 보인다.

### 17-7. 확인(measure) 항목
ⓐ 카카오 버튼: 높이 52 · 모서리 12 · 면 `#FEE500` · 라벨 대비 ≥ 4.5:1 · 심볼 파일 없을 때 라벨이 가운데이고 빈 칸이 없음 · 다른 곳에 노랑이 없음 ⓑ 띠: 한 줄 48 / 두 줄 52 · 닫기 눌림 48×48 · 열기와 겹침 없음 · 네 띠 중 동시에 하나만 · 360×800 에서 첫 방문 카드 아랫면 ≤ 720(확인 필요 + 근처 진입 + 띠가 함께 서는 픽스처) · 접힌 뒤 「닫음」 표시가 남지 않음 ⓒ 위험 창 네 종 모두 세 줄 순서 · 값 ≤ 3줄 · 확정 색(로그아웃 `brandSolid` · 지우고 로그아웃 `criticalSolid`) · 가장 무거운 `logout-erase-warning-sync-pending` 360×800 에서 버튼 줄이 창 안 · Body 스크롤 · 체크 줄 ↔ 버튼 윗면 ≥ 24 · 창을 열 때마다 체크 꺼짐 · 「지우고 로그아웃」 라벨 한 줄 ⓓ 경고 펼침이 d4 안에 끝나고 확정 버튼이 튀지 않음 ⓔ 설정 360×800 `signed-in-sync-pending`: 요약 줄 높이 · 보조 버튼 눌림 48 · 겹침 없음 ⓕ 로그인 시트 loading 높이 = default 높이 · 처리 중 X · 핸들 숨김 · 200ms 지연 ⓖ 방문 상세 사진 자리(접힘 · 사진 추가 · 안내 시트 · 펼침 · 실패 줄)는 옛 항목을 폐지하고 17-6 ⑨ 로 대신한다.

### 17-8. 변경 기록 (rules-builder 2026-11-21)
| 위치 | 바뀐 내용 |
|---|---|
| 4 · 4-2 | 카카오 노랑 예외 행 신설 · 4-2 「폐지」를 「재개」로(원시값 4개) |
| 7 · 9 · 13-3 | 옛 로그인 버튼 규칙에 「17-1 대체」 표시 · login 을 「준비중」 규칙에서 뺌 · Custom 16개 |
| 17 신설 | 카카오 버튼 · 띠 4종 · 위험 창 틀 · 설정 · 로그인 시트 8상태 · 다른 기기 사진 설명 |
| seed-map.json | login 8상태 · settings 5상태(+default 갱신) · home 5상태 · visit-detail.photo-unavailable |
| custom-registry.json | `SocialLoginButton` 폐지 → `KakaoLoginButton` 등록 · brandTokens 카카오 4개 · `ProgressBar` 사용처 |
| visual-spec.json | login · settings · home · visit-detail 수치 · uncataloged |

#### 17-9. 후속 조정 (content 확정 반영, 2026-11-21)
- seed-map 의 요소 이름 · contentKey 를 content.json 의 실제 키(`notes` 의 `seed-map.map.*` 대응표)에 맞췄다: 위험 창 세 줄 틀은 `{창}-gone`·`-kept`·`-undo` 세 요소, 둘째 창은 `…-final-body` 한 요소. `settings.signed-in-sync-pending` · `signed-in-expired` · `signed-in-delete-failed` 는 `signed-in` 키를 물려 쓰고 전용 줄만 자기 상태 키(`content-key-inheritance` 메모).
- visit-detail 방문 지우기 확인 창(`default` · `unmatched` · `unmatched-first-saved` · `unmatched-kept`)에 **로그인 상태에서만** 서는 한 줄 `delete-confirm-other-device`(「다른 기기에서도 사라져요」)를 더한다: `delete-confirm-body` 바로 아래, `Text t4Regular` `--seed-color-fg-neutral-muted`, 본문과 `--seed-dimension-x2`, 한 줄(`keep-all`). 새 부품 · 새 색 없음.

#### 17-10. 방문 상세 사진 자리 접기 (rules-builder 2026-12-03 · G2 2026-12-03T22:04 · 범위 수정, 시안 없음)
| 위치 | 바뀐 내용 |
|---|---|
| 17-6 | 옛 「큰 칸 안 설명 글(`photo-elsewhere-note`)」을 폐지하고 접힘 · 상단 바 · 접힌 자리 짜임 · 세 상태 · 펼침 전환 · 안내 시트 · 토스트 · 실패 줄 · 캡처 전용 단추 · 확인 항목으로 다시 썼다 |
| 3 · 4 · 12-5 · 13-14 ④ · 17-7 | 방문 상세는 사진이 없으면 칸을 접는다는 문장 · 12-5 서는 상태와 위계 · 13-14 ④ 사진 없는 상단 · 옛 ⓖ 폐지 |
| 6-3 · 6-11 · 6-14 | 사진 자리 펼침 · 접힘 한 줄씩(새 시간 단계 없음) |
| seed-map.json | visit-detail `no-photo` · `photo-add-failed` 신설, `photo-unavailable` 다시 씀(옛 `photo-elsewhere-note` → `photo-unavailable-note`) |
| custom-registry.json | `PhotoSlot` 방문 상세 `empty` 미사용 · `ScreenTopBar` 사진 없는 시작(`photoElement` 없음) |
| visual-spec.json | visit-detail 접힌 자리 · 시트 · 펼침 수치와 `uncataloged`(옛 `photo-elsewhere-note` 항목은 superseded) |

### 17-11. 방문 상세 — 이미 있는 사진 바꾸기 · 빼기 · 이전 사진 되살리기 (F23-e · screens.json visit-detail [F23-e · 사용자 결정 2026-12-04] · rules-builder 2026-12-05 · 17-6 에 이어짐 · 시안 없음)
> 17-6 의 접힌 자리 · 펼침 · 안내 시트 · 토스트 · 실패 줄 문법을 **큰 사진이 이미 있는 방문**으로 넓힌다. 대상: 더 보기 시트(`more-sheet`) 세 줄 · `photo-replace-failed`(새 상태) · 결과 토스트 3종. 방향 A+B 그대로라 시안 2안은 만들지 않았다. **새 Custom 없음**(SEED `BottomSheet` · `Divider` · `ActionButton` · `Text` · `Snackbar` 와 기존 `PhotoSlot` · `ScreenTopBar`) · **새 SEED 토큰 없음** · 새 시간 단계 없음(6-3 의 d1~d6 · `enter` · `exit` · `easing` 안). 17-6 ⑧ 의 캡처 전용 단추 `photo-sample-pick` · 숨은 입력 `photo-file-input` 을 그대로 쓴다. 문구는 content.json 키로만 가리킨다(ux-writer 몫). 근거: prd · usability:사용자 주도권 · usability:오류회복성 · law:야콥의 법칙 · law:피츠의 법칙 · law:근접의 법칙 · law:힉스의 법칙 · law:멘탈 모델 · ui-detail:D·F·G·H · ref:momo.

**① 더 보기 시트 — 새 세 줄 `replace-photo-menu-item` · `remove-photo-menu-item` · `restore-photo-menu-item`**
| 항목 | 규칙 | 근거 |
|---|---|---|
| 줄 순서 | 위 → 아래: **고치기 · 식당 바꾸기**(식당 없는 방문은 고치기만) → ─ → **사진 바꾸기 · 사진 빼기 · 이전 사진 되살리기** → ─ → **지우기**. 지우기가 언제나 맨 아래(위험 행동이 맨 끝 · 17-3 과 같은 방향). 새 줄이 기존 두 줄(고치기 · 식당 바꾸기)의 자리나 순서를 바꾸지 않는다 | law:야콥의 법칙 · usability:오류회복성 |
| 묶음 구분 | 세 묶음(방문 고치기 / 사진 / 지우기)을 **줄 순서 + 얇은 선 두 개**로 가른다: SEED `Divider`(`--seed-color-stroke-neutral-muted` 1px) 사진 묶음 **위 · 아래** 각 하나. 선의 왼쪽 끝 = 줄 글 · 아이콘의 왼쪽 선, 오른쪽 끝 = 본문 오른쪽 선(전폭 끝까지 가지 않는다, ui-detail:D). 선 위아래 간격은 목록 줄 간격 `--seed-dimension-x1` 그대로 — 묶음 사이는 **4 + 1 + 4 = 9**, 같은 묶음 안 줄 사이는 **4**. **사진 묶음 줄이 하나도 없는 시트(사진이 접힌 방문 · photo-unavailable)에는 선을 두지 않는다**(기존 시트 모양 그대로) | law:근접의 법칙 · ui-detail:D |
| 부품 · 줄 모양 | 기존 세 줄과 **한 부품 · 한 모양**(같은 높이 · 같은 글 · 같은 눌림, 지금 코드는 `ActionButton variant=ghost size=large` + 앞 아이콘, 줄 전체가 눌림). 줄 높이 **52**(실측 — SEED `ActionButton size=large` 의 최소 높이 `--seed-dimension-x13` 이 그대로 서고 기존 세 줄 포함 여섯 줄 모두 같다 · 피츠 44 이상 충족) · 줄 전폭이 눌림 영역 · 눌림 바탕은 SEED 기본(`--seed-color-bg-neutral-weak-pressed`) · 왼쪽 정렬. `disabled` · 투명도 낮춤 쓰지 않는다 — 서지 않는 줄은 **줄 자체가 없다**(빈 자리 · 회색 줄 없음) | law:피츠의 법칙 · 기존 `ListItem` 줄 규칙(`disabled` · 투명도 금지) |
| 색 | 세 줄 모두 **글자 · 아이콘 `--seed-color-fg-neutral`(먹)**. 「사진 빼기」는 **위험색이 아니다**(파일은 이 기기 사본이고 토스트 되돌리기와 「이전 사진 되살리기」로 돌아온다). **위험색은 지우기 한 줄만**(글자 · 휴지통 `--seed-color-fg-critical`, 13-2). 위험 행동이 색 · 맨 아래 자리 · 구분선 세 가지로 갈린다 | usability:오류회복성 · 13-2 |
| 아이콘 | 기존 세 줄이 모두 앞 아이콘을 가지므로 새 세 줄도 가진다(같은 선 굵기 1.25 · 24 격자 · 크기 `--seed-dimension-x5` · 여섯 줄이 같은 크기로 그려진다). 바꾸기 = 기존 `svgs.image` · 빼기 = **신설 `svgs.imageOff`**(사진 틀 + 대각선 한 줄, 휴지통 · × 를 쓰지 않는다) · 되살리기 = **신설 `svgs.undo`**(반시계 화살표). 새 아이콘 두 개는 `src/ui/icons.tsx` 의 기록장 선 아이콘 체계에 더한다(SEED 아이콘이 아니라 프로젝트 아이콘 — 사용자 확인 §⑦) | ui-detail:H · law:심미적 사용성 효과 |
| 글 | 줄 글은 짧은 동사구 한 줄(content 키 `screens.visit-detail.default.replace-photo-menu-item` · `…remove-photo-menu-item` · `…restore-photo-menu-item`). 줄바꿈 없음(`nowrap` — 360 폭 328 안에서 한 줄) | ui-detail:G |

**보이는 조건** (시트를 **여는 순간** 정한다 — 열려 있는 동안 줄이 바뀌지 않는다)
| 상태 | 사진 바꾸기 · 사진 빼기 | 이전 사진 되살리기 | 시트 줄 순서 |
|---|---|---|---|
| 큰 사진 ⓐ — `default` · `auto-decided` · `rated` · `rated-with-reasons` · `first-saved` · `unmatched` · `unmatched-first-saved` · `unmatched-kept`(이 기기에 파일이 있는 읽기 상태 전부) | **서다** | 이전 사진이 이 기기에 **있을 때만** | 고치기 · 식당 바꾸기(식당 있는 방문) · ─ · 바꾸기 · 빼기 · (되살리기) · ─ · 지우기 |
| `no-photo` — 뺌 표시로 접힌 방문 포함 | 없음 | 이전 사진이 **있을 때만**(뺀 직후 · `removed-with-previous`) | 고치기 · 식당 바꾸기 · ─ · 되살리기 · ─ · 지우기 (없으면 기존 세 줄 그대로, 선 없음) |
| `photo-unavailable` | 없음 | 없음(이 기기 저장이 비어 이전 사진도 없다) | 기존 그대로, 선 없음 |
| `photo-add-failed` | 없음 | 없음(실패 줄이 서 있는 동안) | 기존 그대로 — 이 상태는 계약에 더 보기 겹침이 없어 캡처하지 않고 구현 확인 항목으로 본다 |
| `photo-replace-failed` | **서다**(바꾸기가 저장 문제의 회복 길) | 없음(실패 줄이 서 있는 동안) | 고치기 · 식당 바꾸기 · ─ · 바꾸기 · 빼기 · ─ · 지우기 |
| `editing*` · `loading` · `empty` · `save-blocked*` | 더 보기가 없다(변화 없음) | — | — |
- 식당 없는 방문에는 기존 규칙대로 「식당 바꾸기」 줄이 없다(위 표의 괄호).
- 「사진 빼기」 후 `no-photo` 가 된 방문이 이전 사진을 갖는 것이 되살리기가 `no-photo` 에서 서는 유일한 길이다.

**시트 높이 변화** (본문 안쪽 위 `--seed-dimension-x2` · 아래 `--seed-dimension-x4` 는 그대로, 줄 52 · 같은 묶음 줄 사이 4 · 묶음 사이 9 — 본문 줄 높이 합. 머리 · 핸들 · 안쪽 위아래 합 94 는 가장 큰 모양 실측 436 − 줄 합 342 로 역산. 가장 큰 모양만 실측, 나머지는 같은 94 를 더한 계산값)
| 모양 | 줄 | 본문 줄 합 | 기존 대비 | 시트 높이(360×800) |
|---|---|---|---|---|
| 기존(고치기 · 식당 바꾸기 · 지우기) | 3 | 164 | — | ≈ 258 |
| 큰 사진 · 이전 사진 없음 | 5 | 286 | +122 | ≈ 380 (47.5%) |
| 큰 사진 · 이전 사진 있음 (가장 큼) | 6 | 342 | +178 | **436 실측**(360×800 54.5% · 390×844 51.7%) |
| 큰 사진 · 이전 사진 있음 · 식당 없는 방문 | 5 | 286 | +122 | ≈ 380 |
| `no-photo` + 이전 사진 | 4 | 230 | +66 | ≈ 324 |
- **상한**: 가장 큰 모양이 **화면 높이의 55%(360×800 → 440, 390×844 → 464) 이하**(실측 436 이 안에 든다 — 360×800 은 여유 4 뿐). 넘으면 머리 · 핸들을 줄이지 말고 묶음 사이 9 를 빼는 쪽(선 제거)으로 줄인다. 열림 d6 · 닫힘 d4 는 SEED 값(6-5) 그대로, 시트가 커져도 시간은 같다.
- 어둠 · 핸들 · 위 모서리 `--seed-radius-r6` · 닫기(어둠 · 끌기 · `Esc` · 뒤로 가기)는 기존 시트와 같다. 새 줄을 눌러도 시트는 **닫힌다**(닫힘 d4).

**② 모션 — 17-6 ⑤ 의 문법 그대로 (새 시간 없음 · 한 동작에 움직이는 덩어리는 하나 · 6-11)**
| 동작 | 순서 · 값 | 토스트 |
|---|---|---|
| **바꾸기 성공** (사진 칸 크기 그대로) | 새 파일 저장이 **성공한 뒤에만** 시작. 새 사진을 **같은 칸 위에 한 겹 더 쌓고**(`visit-photo` 칸 안 · 같은 비율 390 4:3 · 360 16:10 · 그림이 읽혀 그려진 뒤 — 빈 프레임 없음) 위 겹의 투명도 0 → 1, **d3 150ms · `easing`**. 아래 겹(옛 사진)은 끝날 때까지 그대로 불투명이라 **중간에 종이 · 칸 바탕이 비치는 구간이 없다**. 끝나면 옛 겹을 뗀다. 높이 · 위치 · 상단 바 · 본문은 **움직이지 않는다**(한 덩어리 = 사진 한 장의 투명도). 저장 중에는 지금 사진 그대로, 진행 표시 없음(보통 100ms 안 — 6-6) | 교차 페이드 끝 + **d2 100ms**(시작 후 약 250ms) — 13-4 순서 ①과 같은 간격 |
| **바꾸기 성공 · 실패 줄이 서 있었을 때** | 위 교차 페이드와 **같은 시작**에 실패 줄이 사라진다(높이 **d4 · `exit`** · 투명도 d2 · `exit`, 17-6 ④ 의 나감). 줄이 사라지는 높이 변화가 이 동작의 움직이는 덩어리 하나이고 교차 페이드는 투명도뿐이라 같이 가도 한 덩어리다 | 실패 줄 나감 끝 + d2(시작 후 약 300ms) |
| **빼기** | 시트가 닫힌 뒤(**d4 끝나는 프레임에 시작** — 시트와 사진 높이가 동시에 움직이지 않는다) 17-6 ⑤ **되돌리기(접힘)** 와 같은 값: 사진 투명도 1 → 0 **d2 · `exit`** + 사진 높이 → 접힌 자리 높이 **d4 · `exit`** + 상단 바 ① → ③ 모양 **d3 · `easing`**(본문이 바 아래로 올라오기 전에 종이 바탕 완성) → 접힘이 끝나면 접힌 줄(「사진 추가」 하나, no-photo)이 투명도 0 → 1 **d3 · `easing`**. 실패 줄이 서 있으면 같은 접힘 안에서 함께 접힌다(사진 칸 컨테이너 하나가 줄어든다) | 접힘 끝 + **d2**(접힌 줄 페이드와 겹쳐 가도 위치가 달라 가리지 않는다) |
| **되살리기 · 큰 사진이 있을 때**(이전 사진과 맞바꿈) | 바꾸기 성공과 같은 교차 페이드(이전 사진이 위 겹) · 높이 · 바 변화 없음 | 교차 페이드 끝 + d2 |
| **되살리기 · `no-photo`에서**(이전 사진을 다시 넣음) | 시트 d4 가 닫힌 뒤 17-6 ⑤ **펼침**: 접힌 줄 투명도 1 → 0 **d2 · `exit`** → 높이 접힌 자리 → 사진 **d5 · `enter`** + 사진 투명도 **d3 · `enter`** + 상단 바 ③ → ① **d3 · `easing`**, 눌렀을 때 맨 위가 아니면 펼침 시작에 즉시 맨 위로(17-6 ⑤ ③) | 펼침 끝 + d2 |
| **토스트 되돌리기** | 토스트를 **먼저 내린다**(d2 · `exit`, 6-7 ④) → 그 뒤 동작 전 모습으로: 바꾸기 · 되살리기(맞바꿈)는 **교차 페이드로 이전 사진이 돌아온다**(d3 · `easing`) · 빼기의 되돌리기는 **펼침**(17-6 ⑤) · `no-photo` 되살리기의 되돌리기는 **접힘**(위 빼기와 같은 값). 파일 · 뺌 표시 · 이전 사진 칸을 함께 되돌린다. 「되돌렸어요」 토스트는 띄우지 않는다(결과가 화면에 보임, 13-4) | 없음 |
| **안내 시트와 이어질 때**(이 기기에서 처음 바꾸기) | 더 보기 시트 → `photo-device-only-sheet` 는 **6-5 「겹침 화면 바꿔 띄우기」(6-11 ④)와 같다**: 앞 시트가 **d2 지난 뒤** 새 시트가 서고, 어둠은 **한 겹으로 이어 쓴다**(꺼졌다 켜지지 않는다). 측정 기준은 6-5 의 ⑥ measure(전환 중 어둠 투명도 최소값 = 정지값 · 어둠 한 개 유지) 그대로(user-decision 2026-12-05). 이미 안내를 본 기기는 안내 없이 「사진 고르기」 창이 **누른 그 자리에서** 바로 열린다(17-6 ⑥ — 닫힘을 기다리면 브라우저가 막는다) | — |
- 고르다 취소하면 아무것도 바뀌지 않는다: 움직임 · 토스트 · 안내 모두 없다.
- **움직임 줄이기**(6-14): 높이 · 아이콘 이동 · 토스트 올라옴을 끄고 **투명도만 d2**. 교차 페이드는 d2 투명도(그대로 겹쳐 쌓는다), 빼기는 사진 투명도 1 → 0 d2 → 접힌 줄 0 → 1 d2(높이는 즉시, 사진이 이미 투명한 뒤라 튀지 않는다), 펼침은 17-6 ⑤ 의 투명도 순서 그대로.

**③ `photo-replace-failed` — 큰 사진은 그대로, 사진 바로 아래 실패 줄 + 「다시 고르기」**
| 항목 | 규칙 | 근거 |
|---|---|---|
| 서는 때 | 바꾸기에서 새 파일을 넣지 못했을 때. 이유 넷은 17-6 ④ 와 같다: `not-image` · `unreadable`(파일 문제) · `blocked` · `full`(저장 문제). **사진 · 방문 · 메모 · 메뉴는 그대로**(원자적 교체 — 사진이 비는 순간이 없다). 나갔다 오면 실패 줄이 사라진다 | usability:오류회복성 |
| 자리 | **큰 사진 칸 바로 아래 · 식당 이름 묶음 위**(사진 칸 컨테이너의 아랫부분 — 실패 줄이 서고 사라질 때 이름 묶음이 함께 내려갔다 올라온다). 사진 위에 얹지 않는다(상단 바 뒤로 · 더 보기만 사진 위에 두는 고정 구성, vis-05) | law:근접의 법칙 |
| 좌우 · 시작선 | 좌우 `--seed-dimension-spacing-x-global-gutter`. 글 · 버튼의 왼쪽 끝 = 식당 이름 · 메뉴와 같은 선(**ui-detail:D** — 사진은 전폭이지만 글은 본문 선) | ui-detail:D |
| 글 `photo-replace-failed-note` | `Text textStyle=t4Regular` **`--seed-color-fg-critical`**(13-2 오류 글자 한 토큰 · `photo-add-failed-note` 와 **같은 스타일 · 같은 줄 높이**), 아이콘 · 밑줄 · 면 없음, `role=alert`, 줄바꿈 13-7a(`keep-all` + `balance` — 마지막 줄에 한 낱말만 남지 않게), **최대 두 줄**(390 · 360 모두 — 360 에서 본문 폭 328), 사과 없음. 이유 하나만(content 키 `screens.visit-detail.photo-replace-failed.photo-replace-failed-{not-image\|unreadable\|blocked\|full}`). 대비 종이 위 ≥ 4.5(6.18) | 13-2 · ui-detail:G |
| 간격 (파일 문제 — 버튼이 서는 모양) | 큰 사진 아랫면 → 글 윗면 **`--seed-dimension-x3`(12)** · 글 아랫면 → 「다시 고르기」 눌림 상자 윗면 **`--seed-dimension-x2`(8)**(보이는 버튼은 눌림 상자 48 안 가운데 36 이라 글 ↔ 버튼 보이는 간격 약 14) · 눌림 상자 아랫면 → 이름 묶음 맨 위 요소(방문 배지) 윗면 **`--seed-dimension-x3`(12)**(이름 묶음 윗 여백 `--seed-dimension-x5`(20)에서 `--seed-dimension-x2` 를 덜어 낸다 — 17-6 ③ 의 접힌 자리와 같은 방식, 보이는 간격 약 18) | law:근접의 법칙 |
| 간격 (저장 문제 — 버튼이 없는 모양) | 큰 사진 아랫면 → 글 `--seed-dimension-x3` · 글 아랫면 → 이름 묶음 윗면 **`--seed-dimension-x5`**(이름 묶음 윗 여백 그대로 — 사진 ↔ 이름 묶음의 평소 간격과 같다). 글이 사진에 붙어(12) 이름 묶음과는 갈려(20) 읽힌다 | law:근접의 법칙 |
| 버튼 `photo-replace-retry` | **`photo-add-retry` 와 같은 `ActionButton variant=neutralOutline size=small layout=withText`**: 보이는 높이 `--seed-dimension-x9`(36) · 모서리 `--seed-radius-r1` · 선 `--seed-color-stroke-neutral-muted` · 앞 아이콘 `svgs.image`(`PrefixIcon`) · 라벨 한 줄 `nowrap` · 글자 `--seed-color-fg-neutral` · 채운 면 · 그림자 · 브랜드 색 없음. **눌림 영역 세로 `--seed-dimension-x12`(48)** = 위아래 투명 패딩 `--seed-dimension-x1_5`(가상 요소 — 보이는 높이 · 줄 높이를 바꾸지 않는다, 13-6) · 가로는 버튼 폭(≥ 48) · 왼쪽 선에서 시작 · 접근성 이름 `photo-replace-retry-label` · 눌림 모양 6-10 의 종이 위 투명 부품 눌림(`--seed-color-bg-neutral-weak-pressed`) | 13-6 · 17-6 ③ |
| 한 줄에 행동 하나 | 파일 문제는 「다시 고르기」 하나가 회복 행동 · 저장 문제는 **다시 고르기 없이** 글 하나(어느 쪽이 되든 할 일은 글이 말하고 회복은 더 보기의 「사진 바꾸기」 — 다른 사진을 골라도 같은 이유로 다시 실패하므로) · 화면 주 행동은 `go-home-done` 그대로 | law:힉스의 법칙 · ui-detail:F |
| 위계 | 화면의 채운 버튼은 하단 `go-home-done`(large 52) 하나. 이 버튼은 윤곽 small(36) — 17-6 ③ 위계와 같은 층(`add-photo-row` · `photo-add-retry` 와 같다) | ui-detail:F |
| 높이가 달라질 때 | 서는 쪽 높이 **d4 · `enter`**(투명도 d3 · `easing`) · 사라지는 쪽 **d4 · `exit`**(투명도 d2) — 17-6 ④ 와 같다. 이유만 바뀌고 줄 수가 같으면 글 **크로스페이드 d3 · `easing`**, 높이는 움직이지 않는다. 파일 문제 → 저장 문제로 바뀌어 버튼이 사라지면 그 높이도 같은 **d4 · `exit`**. 움직임 줄이기: 높이 즉시 · 글 투명도 d2 | 17-6 ④ · 6-14 |
| 화면 안 보임 | 실패 줄이 서는 순간 줄이 화면 안(상단 바 아랫면 ~ 하단 바 윗면)에 **완전히 보이지 않으면**(사진을 아래로 스크롤해 둔 채 바꾼 경우) 줄 윗면이 **바 아랫면 + `--seed-dimension-x3`** 에 오도록 스크롤한다(**d5 · `exit`**, 6-11 ⑦ · 움직임 줄이기 즉시). 보이면 스크롤하지 않는다 | 6-11 ⑦ |
| 초점 | **파일 문제**: 초점이 `photo-replace-retry` 에 남는다(다시 누르기 쉽다) · **저장 문제**: 초점은 더 보기 버튼(`more-button`)에 돌아와 있고 `role=alert` 가 읽어 준다. 다시 고르기에 성공하면 버튼이 사라지므로 초점은 `more-button` 으로 | 17-6 초점 |
| 상단 바 | 상단 바 ① → ③ 전환은 **사진 칸(`visit-photo`)의 아랫면**을 지나는 때를 기준으로 한다 — 실패 줄이 사진 칸 컨테이너 안에 있어도 컨테이너 아랫면이 아니다(안 그러면 실패 줄 높이만큼 전환이 늦어져 종이색 글이 원형 바탕 바 뒤로 비친다, 13-14 ④) | 13-14 |
| 360 × 800 어림 | 사진 높이 225 · 실패 줄(글 두 줄 어림 + 간격) 첫 화면 안 · 이름 묶음이 첫 화면에 남는다 — 측정으로 확인 | measure |

**④ 결과 토스트 3종 — 새 모양 없음 (13-4 · 17-6 ⑦ 과 같다)**
- `photo-replaced-toast`(바꾸기) · `photo-removed-toast`(빼기) · `photo-restored-toast`(되살리기): 모두 SEED `Snackbar variant=default` · 먹 면 `--seed-color-bg-neutral-inverted` · 한 문장 `t4Regular` `--seed-color-fg-neutral-inverted` · 오른쪽 `result-toast-undo`(`SnackbarActionButton` `common.toast-undo`, 눌림 `--seed-dimension-x12`) · 아이콘 없음 · **되돌리기 있음 6초**(13-4) · 좌우 `--seed-dimension-spacing-x-global-gutter` · 하단 바 윗면 + `--seed-dimension-x3` · 나타남 d3 · `enter` / 사라짐 d2 · `exit`(SEED) · 새 토스트가 이전 것을 바꾼다. 문구 키 `common.photo.replaced-toast` · `common.photo.removed-toast` · `common.photo.restored-toast`(한 문장은 360 에서도 한 줄이 되게 — ux-writer 몫).
- **순서와 자리**: 위 ② 표의 간격(변화가 끝난 뒤 d2). 토스트는 아래, 바뀐 곳(사진)은 위라 바뀐 곳을 덮지 않는다(13-4 ④). 시트 · 안내 시트가 떠 있는 동안에는 서지 않는다(13-4).
- **실패 토스트(빼기 · 되살리기 실패, 드묾)**: 13-4b 의 실패 토스트와 같은 모양(`Snackbar variant=default` · 되돌리기 없음 · 6초 · 먹 면 · **위험색 아님**). 큰 사진은 그대로(빼기 실패) · 현재 모습 그대로(되살리기 실패). 새 상태를 만들지 않는다. 문구 키 `common.photo.remove-failed-toast` · `common.photo.restore-failed-toast`. 계약에 여는 조작이 없어 캡처하지 않는다 — 구현 확인 항목.

**⑤ 구현 메모**
- 이전 사진 칸 유무는 더 보기 시트를 **여는 순간** 읽는다(열린 동안 안 바뀐다). 토스트 되돌리기 뒤에도 같은 값을 다시 읽는다.
- 17-6 ⑧ 의 `photo-sample-pick` 은 **바꾸기에도 같은 단추**를 쓴다(`photo-replaced-toast` 의 여는 조작: 더 보기 → `replace-photo-menu-item` → `photo-sample-pick`). 새 캡처 전용 단추를 더하지 않는다.
- 교차 페이드의 위 겹 그림은 **이미 읽혀 그릴 수 있게 된 뒤** 불러들인다(그리는 도중 빈 프레임 · 깜박임 금지). 두 겹은 같은 `PhotoSlot` 칸 안에서 같은 비율 · 같은 `object-fit` 으로 겹친다(칸 크기가 안 바뀐다).
- 표시값 · 이전 사진 · 뺌 표시 · `hasPhoto` 의 규칙은 flows F23-e 가 정본이다(이 절은 모양 · 움직임만).

**⑥ 확인(measure) 항목** (구현 뒤 `design/04-build/evidence/` · 390 · 360 둘 다)
ⓐ 더 보기 시트 줄: 큰 사진 + 이전 사진 있음 → 순서 `edit · change-place · replace-photo · remove-photo · restore-photo · delete`, 줄 높이 모두 52(≥ 44) · 줄 왼쪽 글 시작 x 가 여섯 줄 모두 같음 · 아이콘 렌더 크기 여섯 줄 모두 같음(20) ⓑ 색: 새 세 줄 글자 · 아이콘 = `--seed-color-fg-neutral`(종이 위 대비 ≥ 4.5), 위험색은 `delete-menu-item` 한 줄뿐 ⓒ 구분선: 사진 묶음 줄이 있을 때만 두 개 · 없을 때 0개 · 줄 사이 같은 묶음 4 · 묶음 사이 9(± 1) · 선 왼쪽 끝 = 줄 글 왼쪽 선 ⓓ 보이는 조건: `no-previous-photo` 픽스처에 `restore-photo-menu-item` 없음 · `no-photo`(기본)·`photo-unavailable` 에 새 세 줄 모두 없음 · `no-photo` `removed-with-previous` 에 `restore-photo-menu-item` 만 있음 · `photo-replace-failed` 에 되살리기 없음 ⓔ 시트 높이: 가장 큰 모양 ≤ 화면 55%(360×800 ≤ 440, 390×844 ≤ 464) ⓕ `photo-replace-failed`: 큰 사진 칸 비율 그대로(390 4:3 · 360 16:10) · 사진 아랫면 → 글 윗면 = 12 · (파일 문제) 글 아랫면 → 버튼 눌림 상자 윗면 = 8 · 눌림 상자 세로 ≥ 48 · 보이는 높이 36 · 버튼 아랫면(눌림 상자) → 이름 묶음 윗면 = 12 · (저장 문제) 글 아랫면 → 이름 묶음 윗면 = 20 · 글 · 버튼 왼쪽 x = 본문 왼쪽 선 · 글 ≤ 두 줄 · 마지막 줄이 한 낱말이 아님(360 포함) · 글 대비 ≥ 4.5 ⓖ 한 줄에 행동 하나: 저장 문제(`blocked` · `full`)에 `photo-replace-retry` 없음 · 실패 줄이 서면 `restore-photo-menu-item` 없음 ⓗ 교차 페이드: 시작~끝 모든 프레임에서 칸이 불투명(칸 바탕이 비치지 않음) · 칸 높이 · 상단 바 모양 변화 없음 · 토스트는 끝 뒤 ⓘ 빼기: 시트가 닫힌 뒤 접힘 시작(시트와 사진 높이가 동시에 움직이지 않음) · 끝난 모양 = no-photo(설명 줄 없음 · 「사진 추가」 하나) · 접히는 동안 본문 글이 투명 바 뒤로 비치지 않음 ⓙ 되돌리기: 토스트가 먼저 내려가고 변화가 시작 · 끝난 모양 = 동작 전 모습 ⓚ 상단 바 ① → ③ 전환 기준 = 사진 칸 아랫면(`photo-replace-failed` 에서도 같다) ⓛ 움직임 줄이기: 높이 · 아이콘 이동 · 토스트 이동 없음, 투명도만 d2.

**⑦ 사용자 확인이 필요한 값** (visual-spec `uncataloged` · status pending)
- 시트의 **사진 묶음 위아래 구분선 두 개**(대안: 선 없이 줄 순서만 — 시트가 26 낮아진다).
- **새 선 아이콘 두 개**(`svgs.imageOff` · `svgs.undo`) 추가(대안: 빼기에 `svgs.close` — 닫기와 헷갈릴 수 있어 권하지 않음 · 되살리기에 아이콘 없음 — 기존 세 줄과 어긋남).
- **시트 높이 상한 55%** — 가장 큰 모양 실측 436(51.7% · 54.5%)이 안에 든다(머리 · 핸들 · 안쪽 합 94 는 실측 역산).
- 빼기가 **시트가 닫힌 뒤**에 접히는 순서(합계 약 400ms, 토스트까지 약 500ms) — 겹쳐 하면 시트와 사진이 동시에 움직여 6-11 에 어긋난다.
- 실패 줄 간격 12 · 8 · 12(20) 는 17-6 ③ 의 접힌 자리와 같은 값으로 맞췄다(`llm-inferred`).

**⑧ 변경 기록 (rules-builder 2026-12-05 · G3 승인 뒤 추가 — 재승인 필요)**
| 위치 | 바뀐 내용 |
|---|---|
| 17-11 신설 | 더 보기 시트 새 세 줄(순서 · 묶음 구분 · 색 · 아이콘 · 보이는 조건 · 높이) · 바꾸기 · 빼기 · 되살리기 모션 · `photo-replace-failed` 줄 · 결과 토스트 3종 · 확인 항목 |
| seed-map.json | visit-detail `default` · `rated` · `rated-with-reasons` · `unmatched` · `unmatched-first-saved` · `unmatched-kept` · `no-photo` 에 새 줄 · 구분선 추가, `default` · `no-photo` 에 결과 토스트, `photo-replace-failed` 상태 신설 |
| visual-spec.json | visit-detail rhythm 11개 · `Divider` 부품 · `uncataloged` 5개(pending) |
| custom-registry.json | 새 Custom 없음 — `PhotoSlot` · `VisitCard` · `ReceiptTable` · `ScreenTopBar` usedIn 에 `visit-detail.photo-replace-failed` |

## 18. 2단계 C 「장소 검색」 규칙 (rules-builder 2026-11-23 · 계획 `design/00-prd/backend/stage2-local-plan.md` · G2 승인 2026-11-23T22:21 · 문구 C-2 완료 · 방향 A 확정이라 시안 없음, 기존 화면 확장)
> 대상: register-confirm(새 상태 `empty-recent` · `locate-denied` · `error` · `find-place-loading` · `find-place-error` + 기존 상태에 더하는 줄) · place-detail 주소 줄. 새 Custom 없음(`CandidateRow` 에 주소 칸만 더함). 새 SEED 토큰 없음 — 아래 값은 모두 `seed-inventory.md` 에 있는 이름이다. 근거: prd · law:선택적 주의 · usability:오류회복성 · usability:예측가능성 · ui-detail:A·F·G·H.

### 18-1. 시간 · 횟수 값 (계약이 /rules 로 넘긴 것 · 구현은 이 값을 상수 한 곳에 둔다)
| 이름 | 값 | 어디서 | 근거 · 메모 |
|---|---|---|---|
| 이름 검색 입력 멈춤 대기 | **350ms** | find-place 입력 → 검색 호출 | 계획 제안 채택 · 보통 타자 간격(200~300ms)보다 길고 눈에 띄는 지연(500ms~)보다 짧다 · `llm-inferred` |
| 검색 최소 글자 | **2자**(앞뒤 공백 뺀 길이, 글자 조합(IME) 중인 글자는 조합이 끝난 뒤 센다) | find-place | 계약 pc-102 · 1자 이하면 호출하지 않고 입력 전 목록 유지 · `prd` |
| 키보드 검색 · 엔터 | 대기 없이 **즉시 1회**(2자 이상일 때) | find-place | 계약 pc-102 |
| 위치 허용 물음 무응답 | **15초**(누른 순간부터, 앱 타이머 — 브라우저 `timeout` 은 허용 뒤부터만 센다) | `use-current-location` → loading → 넘으면 locate-denied `timeout` | **계획 제안 10초에서 조정**: 사람이 묻기 창을 읽고 누르는 시간을 남긴다(10초면 읽는 중에 실패로 넘어갈 수 있다) · 넘어도 「다시 시도」로 잃는 것 없음 · `llm-inferred` · 사용자 결정 2026-11-23 확정 |
| 위치 얻기 시간 초과 | **10초**(허용된 뒤 위치를 받을 때까지) · `getCurrentPosition` 옵션 `timeout 10000` · `enableHighAccuracy false` · `maximumAge 60000`(60초) | 같은 loading → 넘으면 locate-denied `timeout` | 10초는 지금 앱의 nearby · 설정 위치 코드(`timeout: 10000`)와 같다. `maximumAge` 만 다르다 — nearby 는 600000(10분)이지만 식당 찾기는 지금 서 있는 곳이 중요해 60초 · `llm-inferred` |
| 최악의 기다림 | 15초 + 10초 = **25초 안에 반드시 끝난다** | loading | 계약 pc-100 「끝나지 않는 loading 없음」 |
| 후보 · 검색 응답 대기 상한 | **8초**(넘으면 error 의 `server` 모양) | loading · find-place-loading | 계약에 값이 없던 것 — 응답이 안 오는 채 도는 loading 방지 · `llm-inferred` · 사용자 결정 2026-11-23 확정 |
| 요청 수 제한 | **한 기기 60초에 30회**(서버 함수 쪽 값, 앱은 이 값을 모른 채 응답만 따른다) | 서버 함수 `place-search` | 계획 제안 채택 · 입력 대기 350ms 라 글자를 계속 쳐도 분당 약 10회 안팎 → 보통 쓰임은 닿지 않는다 · `prd` |
| 서버가 기다릴 시간을 안 줄 때 기본 대기 | **30초** | error · find-place-error 의 rate-limited | 계획 제안 채택 · 제한 창(60초) 절반 · `llm-inferred` |
| 「방금 찍은 사진」 | `takenAt` 이 화면을 연 순간의 기기 시각부터 거꾸로 **2시간 이내**(2시간 정각 포함), 찍은 시각이 없거나 지금보다 뒤면 방금이 아님 | empty-recent / empty 갈림 | **사용자 결정 2026-11-23**(같은 방문 묶음 기준과 같음) · `prd` |
| 사진 위치 후보 검색 반경 | **500m**(후보 **3곳**) · 식당 바꾸기 길 **1000m** | register-confirm 사진 위치 길 · 바꾸기 길 | 계약이 정한 것은 후보 3개 · 50m(「가장 가까워요」)뿐이라 반경 값이 없었다 — 구현(라운드 8)이 정한 값을 **확정**(실서버 시험 통과 2026-11-23, `design/04-build/checks/c6/`) · `llm-inferred` |
| 입력 전 찾기 목록 | 반경 **2000m** · **15곳** | find-place 입력 비었을 때(위치 있음) | 같은 확정 · 서버 함수 상한(반경 20000m · 15곳) 안 |
- 남은 시간 표시는 **초 단위 올림**(60초 넘으면 분 올림), 매초 줄어드는 카운트다운은 하지 않는다 — 안내 줄은 상태에 들어올 때와 「다시 시도」를 눌러 받아들여질 때만 값을 새로 쓴다(움직이는 숫자 피로 · 화면 읽기 프로그램의 반복 낭독 방지, usability:예측가능성). 기다림이 끝나도 자동으로 다시 부르지 않는다(사용자 주도권) — 누를 때 실제로 부른다.

### 18-2. 위치를 얻는 동안의 loading — 사진 위치 길과 지금 위치 길은 **한 모양**
- 같은 틀: 올린 사진 + 원장(촬영 일시) 유지(13-7) · 고지 줄(`location-send-notice`) · `Skeleton` 후보 행 3줄 · 그 아래 `loading-text`. 뼈대 지연 d4 · 최소 d6 · 뼈대→본문 d3(6-6 그대로). 위치 허용 물음이 뜨는 동안과 후보를 받는 동안은 **같은 loading 한 칸**이다(계약) — 새 진행 표시(ProgressCircle)를 더하지 않는다.
- 뼈대 행은 실제 후보 행과 같은 높이: 주소 줄을 가진 행(이름 · 분류 · 주소 세 줄) 모양이다(18-3 ⑤).
- 달라지는 곳은 둘: ① **하단 바** — 지금 위치 길만 보조 `search-place`(`neutralOutline large` 전폭, 주 행동 없음이라 낮추지 않는다)가 서고 사진 위치 길은 바가 없다. ② **고지 줄 모양** — 지금 위치 길은 기준 줄 아래 「줄형」(18-3 ②)과 같은 자리 · 같은 모양이고 기준 줄 자리에는 글자 높이만큼의 뼈대 한 줄이 선다(`current-location-basis` 가 loading → default 에서 그 자리에서 글자로 바뀐다 — 밀림 없음). 사진 위치 길도 같은 「줄형」(18-3 ②, fix 라운드 2026-11-24 — 상자형은 empty-recent 에만). 사진 위치 길은 기준 줄이 없어 줄형이 원장 아래 · 뼈대 위 같은 자리에 선다.
- 움직임 줄이기: 뼈대 빛 띠는 멈춘 고정 바탕(6-14). 기다림을 알리는 글은 `loading-text` 가 대신한다.

### 18-3. 새 요소 모양
**① `current-location-basis`(지금 위치 길 default · 후보 목록 머리 기준 줄)** — `Text t4Bold` `--seed-color-fg-neutral`, 한 줄, 왼쪽 `--seed-dimension-spacing-x-global-gutter`. 위 `--seed-dimension-x3`, 아래 고지 줄과 `--seed-dimension-x1`. **읽기 줄**: `›` · 눌림 면 · 테두리 · 포커스 없음(ui-detail:H — 후보 행과 한눈에 달라야 한다). 「가장 가까워요」 · 「이 사진은 …에서」 요약은 두지 않는다(계약 pc-97).

**② `location-send-notice` — 두 모양 · 한 문구 · 한 testid** (contentKey `screens.register-confirm.default.location-send-notice` 를 모든 상태가 공유)
| 모양 | 어디 | 규칙 |
|---|---|---|
| 상자형 | **`empty-recent` 에만**(누르기 전에 읽어야 하는 칸 · 12-4 `Callout tone=neutral` 와 같은 모양: 면 `--seed-color-bg-neutral-weak` · 글자 `--seed-color-fg-neutral` · 모서리 `--seed-radius-r3` · 아이콘 · 닫기 없음) | 글자 `t3Regular`, 한두 줄(`keep-all` · `balance`). 위아래 `--seed-dimension-x3`. 자리: 본문 맨 아래(아래 설명) |
| 줄형 | **그 밖 모든 칸** — 지금 위치 길 default · loading, 사진 위치 길 default · loading · `no-candidates` · `error`, `change-no-others`, 위치 있는 find-place 계열(`find-place` · `find-place-empty` · `find-place-loading` · `find-place-error`) (`location-send-notice-line`) | 면 · 모서리 · 아이콘 없는 `Text t3Regular` `--seed-color-fg-neutral-muted`(종이 위 5.7:1), 왼쪽 `--seed-dimension-spacing-x-global-gutter`. **자리**: 지금 위치 길 default · loading 은 기준 줄 바로 아래 `--seed-dimension-x1`, 목록과 `--seed-dimension-x3`. 그 밖은 옛 상자와 같은 자리에서 면만 뺀다(flows 주소 절: 입력칸이 있으면 그 아래, 없으면 원장 · 목록 · 안내 위, 바꾸기 길은 지금 식당 줄 아래) — 위아래 `--seed-dimension-x3`. 기준 줄은 `t4Bold` · 먹 / 이 줄은 `t3Regular` · 흐린 먹이라 크기 · 굵기 · 색 셋이 달라 같은 회색 줄 둘이 묻히지 않는다(pc-106) |
- **줄 나눔(pl-02)**: 줄형도 상자형처럼 **문장 단위로 줄을 나눈다**(`Sentences` 와 같은 처리 — 한 덩어리 `Text` 로 그려 구 가운데서 꺾이지 않게 한다). 각 문장은 `keep-all`, 360 폭에서 문장 하나가 한 줄에 안 들어가도 두 줄 이하. 문구 자체는 ux-writer 몫(content.json 키 그대로).
- **위계(pl-04)**: 줄형은 어느 칸에서도 그 칸의 주 안내보다 약해야 한다 — 글자 단계(`t3Regular`)가 `error-body` · `leave-keeps-note` · `empty-body`(`t4Regular`)보다 작고, 색은 그 글자들보다 진하지 않다(같은 `fg-neutral-muted` 이하). `error` · `find-place-error` 에서는 줄형이 `error-title` 위에 서도 크기 · 색이 둘 다 오류 설명 이하라 실패 이유보다 세게 읽히지 않는다(옛 상자: 면 있는 `fg-neutral` 먹색이 오류 설명보다 진했던 것을 없앤다).
- 높이: 줄형은 문장 줄 수 × `t3` 줄 높이 + 위아래 `--seed-dimension-x3` 라 옛 상자(높이 약 66)보다 낮아 후보 목록 · 안내가 첫 화면에서 덜 내려간다. 근거: law:선택적 주의 · ui-detail:F(주 행동 우세) · prd.
- **empty-recent 에서는 하단 바 안이 아니라 본문 맨 아래, 바 바로 위(`--seed-dimension-x3`)** 에 상자형을 둔다 — **이 칸에만**(`margin-top: auto` 로 바에 붙는다). receipt 의 바 안 고지(12-4)와 다른 이유: 바 안에 고지 + 버튼 둘이 들어가면 상단 + 바가 화면의 약 28%라 13-14 ⑥ 의 25% 상한을 넘는다. 이 자리에서도 단추를 누르기 전에 읽히고(본문이 짧아 스크롤 없이 보임), 바 높이는 두 버튼 바와 같아 25% 안에 든다. 팝업 · 동의 체크 없음.
- 「위치를 보내지 않는 칸」(empty · 위치 없는 find-place · locate-denied)에는 두지 않는다. 로그인 · 비로그인 모양이 같다.

**③ `find-place-hint`(find-place · 입력 비고 · 위치 없고 이 기기 기록 0건)** — 목록 자리 맨 위 `--seed-dimension-x6` 아래에 `Text t4Regular` `--seed-color-fg-neutral-muted` 한 줄(길면 두 줄 `balance`), 왼쪽 gutter. 읽기 글이다: 줄 · 단추 · 도장 없음, `clear-query` 없음(지울 글자가 없다). 상태는 find-place 그대로(고를 줄 0, collection).

**④ `leave-keeps-note`(error · find-place-error)** — `error-body` 아래 `--seed-dimension-x3`, `Text t4Regular` `--seed-color-fg-neutral-muted`, 안내 블록과 같은 정렬, 두 줄 이하 `balance`. find-place-empty 의 `leave-note` 와 같은 사실 한 줄이라 같은 모양이다(일관성). **`find-place-error` 도 같은 줄을 `error` 와 같은 자리 · 같은 크기로 둔다**(pl-03, fix 라운드 2026-11-24): 입력칸 → 줄형 고지 → `error-title` → `error-body` → `leave-keeps-note`. 나가기 안내가 오류 제목 위로 올라가 오류가 세 번째 덩어리가 되지 않게, 오류 설명 아래 `--seed-dimension-x3` · `t4Regular`(옛 구현 13px 는 14px 로)에 둔다. contentKey 는 `error` 와 같은 사실 한 줄이라 `screens.register-confirm.error.leave-keeps-note` 를 그대로 쓴다(content.json 에 같은 문장 존재 — 구현이 지금 쓰는 `find-place.leave-note` 와 글자가 같다). 새 문구를 만들지 않는다 — 키를 `find-place-error` 아래로 따로 두는 정리가 필요하면 ux-writer. 새 색 · 새 부품 없음.

**⑤ `place-address` 줄 — 한 규칙, 네 곳(후보 줄 · 찾기 결과 줄 · `current-place-row` · place-detail)**
| 항목 | 규칙 |
|---|---|
| 글자 | 후보 · 찾기 줄 · 지금 식당 줄: `Text t3Regular` `--seed-color-fg-neutral-muted`. place-detail: `Text t4Regular` `--seed-color-fg-neutral-muted`(같은 화면의 `place-meta` 와 같은 묶음) · **한 줄 말줄임**(`overflow: hidden` · `text-overflow: ellipsis` · `white-space: nowrap`). 도로명 우선 · 없으면 지번. 값 자체는 데이터라 `content.json` 키가 아니다(보이는 글자 = 주소, 화면 읽기 이름표만 `place-address-label`) |
| 후보 · 찾기 줄 안 자리 | `CandidateRow` 의 이름 열 안 **셋째 줄**: 이름(`t5Bold`, 최대 두 줄) → 분류(`t3Regular`) → 주소. 줄 사이 `--seed-dimension-x1`(`nameToCategory` 와 같은 값). 주소 줄은 **이름 열 시작선에서 시작해 `›` 앞까지 가로를 다 쓴다**(거리 · 방문 열 아래로 뻗는다 — 말줄임이 걸려도 같은 이름 분점을 가르는 번지 쪽이 잘리지 않도록 폭을 최대로) |
| 거리 · 방문 열 | 이름 첫 줄과 윗선을 맞춘다. 줄이 늘어도 거리 열 폭 `--seed-dimension-x14` · `tabular-nums` · 같은 `x` 그대로(열 정렬 어긋남 0) |
| 줄 높이 | 최소 `--seed-dimension-x16` 그대로, 주소 줄이 있으면 내용만큼 늘어난다(주소 한 줄 + `--seed-dimension-x1` 만큼 더). **주소가 없으면 줄 자체를 내지 않는다** — 빈 자리 · 「-」 · 값 없음 표시 없음. 주소 있는 줄과 없는 줄이 섞여도 차이는 정확히 그 한 줄이다 |
| 지금 식당 줄 | 이름 아래 `--seed-dimension-x1`, 왼쪽 칸 안(「지금 식당」 Badge 는 윗줄 오른쪽 그대로). 줄 높이 `--seed-dimension-x12` 이상 · 읽기 줄 성격 그대로 |
| place-detail | `place-meta` 줄 아래 `--seed-dimension-x1`. 이름 · 분류 · 방문 · 주소가 한 블록이라 이름 위계(`t7Bold` > 둘째 줄 `t4Regular`)는 바뀌지 않는다. 지도에서 보기 · 거리 · 방문 이력은 그대로 |
| 안 더하는 곳 | 기록함 카드 · 방문 상세 · 검색 결과 · nearby 의 식당 줄(줄 밀도 · 360 폭 — 이름이 먼저, 계약) |
- 뼈대(Skeleton)는 주소 줄을 가진 행의 높이로 만든다(18-2).

**⑥ `use-current-location`(empty-recent)** — 단독 주 행동: `ActionButton variant=brandSolid size=large` 전폭, 하단 바(7절). 아이콘 없음. 글자 한 줄. 곁 보조 `search-place` 는 바 안 그 아래 `neutralOutline medium` 전폭(`--seed-dimension-x2` 간격 — receipt.error 의 `retake-receipt` + `pick-receipt` 와 같은 짜임). 채운 버튼은 화면에 하나.

**⑦ `retry-locate`(locate-denied 의 `dismissed` · `timeout` 만)** — 주 행동 `search-place`(`brandSolid large` 전폭)는 그대로이고, 바 안 그 아래 `neutralOutline medium` 전폭 · `--seed-dimension-x2`. `blocked` · `blocked-known` · `unsupported` 에는 두지 않는다(다시 해도 같다, pc-101). 누르면 loading 으로 가며(18-1 의 25초 한도가 처음부터 다시 센다) 막히지 않는다.

**⑧ `retry-place-search`(error · find-place-error)** — 단독 주 행동 `brandSolid large` 전폭 하단 바(find-place-empty 의 `clear-query` 와 같은 자리 · 키보드가 올라와 있어도 같다). 요청 수 제한 중에도 **절대 `disabled` 로 만들지 않는다**(막으면 이 칸에 남는 길이 없다 — 계약 pc-107).

**⑨ 요청 수 제한 안내 줄의 「다시 강조」(pc-107 — error · find-place-error 의 rate-limited 만)**
| 항목 | 규칙 |
|---|---|
| 대상 | `error-body`(rate-limited 문구) 한 줄 블록. 안쪽 여백 위아래 `--seed-dimension-x1` 좌우 `--seed-dimension-x2` 를 **평소에도 항상** 잡아 두고(강조해도 줄이 밀리지 않음) 모서리 `--seed-radius-r1` |
| 모양 | 한 번 반짝임: 바탕이 투명 → `--seed-color-bg-neutral-weak-pressed` → 투명. 올라감 `--seed-duration-d2`(`--seed-timing-function-enter`), 내려감 `--seed-duration-d5`(`--seed-timing-function-easing`). 글자 색 · 굵기 · 크기는 바뀌지 않는다(줄바꿈 변화 없음). 브랜드 색 · 위험 색 · 흔들기 없음 |
| 때 | 기다리는 동안 `retry-place-search` 를 누를 때마다 처음부터 한 번(연타하면 그때마다 다시). 서버는 부르지 않는다. 같은 때 남은 시간 글자를 지금 값으로 새로 쓴다 |
| 움직임 줄이기 | 반짝임을 **끈다**(6-14 의 「색 바뀜 즉시」보다 더 줄여 아예 없음) — 값 갱신만 남는다(계약) |
| 화면 읽기 | 안내 블록은 `role="status"`(`aria-live="polite"`)로 두고 누를 때마다 블록의 글자를 새로 써서 다시 읽게 한다(값이 같아도 다시 읽히게 한다) |
| 근거 | usability:사용자 주도권 · usability:시스템 상태 가시성 — 눌렀는데 아무 일도 없는 것처럼 보이는 길을 없앤다 |

**⑩ empty-recent · no-candidates 그림 크기 · 간격 (`EmptyState compact`, 구현 라운드 8 값 확정 · no-candidates 는 fix 라운드 2026-11-24 에 더함)** — 그림 폭 `--seed-dimension-x16` × 2.5(기존 `empty` 는 × 3.5), 그림 위아래 여백 `--seed-dimension-x3`(기존 x12), 그림 ↔ `empty-title` 간격 `--seed-dimension-x4`(기존 x6). 이유: 줄이지 않으면 390×844 에서 본문이 화면보다 길어 스크롤이 생겨 고지 줄이 하단 바에 가려진다 — ②의 「스크롤 없이 보임」(18-5 첫 줄)을 지키려는 값이다. 측정(구현 기록): 390×844 · 360×800 모두 스크롤 높이 = 화면 높이, 고지 아랫면 ↔ 바 윗면 12px(= x3), 상단 + 바 21.9% · 22.1%. **`no-candidates` 도 같은 compact 값을 쓴다**(pl-01, 사진 위치 · 지금 위치 두 갈래 모두 — 그림 `search-empty-magnifier-blank-note.svg` 는 그대로, 크기 · 간격만): 옛 크기에서는 고지 상자가 들어온 뒤 0곳 이유 제목 · 설명이 첫 화면에서 하단 「이름으로 찾기」 밑에 깔렸다(390 제목 y 771 · 버튼 y 776 / 360 제목 y 730.5 · 버튼 y 732). 고지는 위 ②에 따라 줄형으로 낮아지고 그림은 줄어, 제목 · 설명이 바 위에 다 선다. **확인 기준(18-5)**: 360×800 과 390×844 에서 `empty-body` 아랫면 < 하단 바 윗면 − `--seed-dimension-x3`(두 갈래 · 지금 위치 길 제목이 두 줄이어도), 본문 스크롤 높이 = 화면 높이(스크롤 없음). 이 두 칸 말고 다른 상태(`empty` · `find-place-empty` 등)의 그림 크기는 바뀌지 않는다.

**⑪ 원장 위치 칸 글자(사진 위치 길)** — 서버가 준 동네 이름(가장 가까운 곳 주소의 앞 세 칸)을 그대로 보인다. 근처 0곳이라 동네 이름이 없으면 **좌표 숫자**(위도 · 경도, 소수 4자리)를 보인다. 모양은 원장의 기존 위치 칸과 같다(새 글자 단계 · 색 없음). 값 자체는 데이터라 `content.json` 키가 아니다.

### 18-4. 새 · 바뀐 상태 구성 (seed-map 과 같음)
| 상태 | 본문 (위 → 아래) | 하단 바 | 메모 |
|---|---|---|---|
| `empty-recent` | 올린 사진 · 원장 → `empty-title` `t5Bold` → `empty-body` `t4Regular` muted(그림 `no-location-a.svg` 유지, `empty` 와 같은 짜임) → **상자형 고지(본문 맨 아래)** | `use-current-location`(`brandSolid large`) + `search-place`(`neutralOutline medium`) | 25% 상한 안 |
| `locate-denied` | 올린 사진 · 원장 → `denied-title` `t5Bold` → `denied-body` `t4Regular` muted (이유 4가지는 픽스처: 문구만 갈림, 그림 없음) | `search-place`(`brandSolid large`) · `dismissed` · `timeout` 만 `retry-locate`(`neutralOutline medium`) | 위치를 보내지 않았으므로 고지 없음 · `blocked` 는 설정 방법 한 줄이 `denied-body` 안 |
| `error` | 올린 사진 · 원장 → **줄형 고지** → `error-title` `t5Bold` → `error-body` `t4Regular` muted(rate-limited 는 ⑨) → `leave-keeps-note`(④) | `retry-place-search`(`brandSolid large`) | 그림 없음 — 새 일러스트를 만들지 않는다(14-2 제작 표 변경 없음, 사용자 결정 2026-11-23 확정) · 오류는 위험 색 · 아이콘 없이 글로 말한다 |
| `find-place-loading` | 입력칸(고정 묶음 그대로, 글자 유지) → 고지(위치 있을 때 줄형) → Skeleton 후보 행 4줄 → `loading-text` | 없음 | 입력칸 · 고정 자리 크기가 loading ↔ 결과에서 같아 밀리지 않음(6-6) |
| `find-place-error` | 입력칸(글자 유지) → **줄형 고지**(위치 있을 때) → `error-title` → `error-body`(⑨) → `leave-keeps-note`(④, pl-03) | `retry-place-search` | `error` 와 같은 문구 분기 · 같은 순서 · 같은 모양(나가기 안내 `t4Regular`) |
| `no-candidates` | 올린 사진 · 원장 → **줄형 고지** → 그림(**compact**, ⑩) → `empty-title` → `empty-body` | `search-place`(기존) | pl-01 — 제목 · 설명이 첫 화면에서 바 위에 다 보인다 |
| `loading` · `change-no-others` · `find-place-empty` · `default` · `find-place` | 기존 구성 + **줄형** `location-send-notice`(②) · `place-address`(⑤) · 지금 위치 default 는 `current-location-basis`(①) · find-place 는 `find-place-hint`(③) | 기존 + `loading` 의 지금 위치 길만 보조 `search-place` | 위치를 보낸 칸에만 고지 · 상자형은 `empty-recent` 에만(pl-04) |
- 모든 새 상태의 위쪽(`screen-top-bar` · `nav-title` · `back-button`)은 register-confirm 의 다른 상태와 같다(13-14 고정).

### 18-5. 확인(measure) 항목 (구현 뒤 `design/04-build/evidence/`)
- empty-recent: 고지 상자 아래 ↔ 하단 바 윗선 `--seed-dimension-x3`, 상단 + 바 합계 ≤ 25% (390×844 · 360×800), 본문이 스크롤 없이 보임.
- 지금 위치 default: 기준 줄 글자 크기 > 고지 줄 크기이고 색이 다름, 360 에서 고지 줄이 두 줄 이하이며 후보 첫 줄 윗면이 밀리지 않음, loading → default 에서 기준 줄 자리 `y` 같음.
- 주소 줄: 주소 있는 줄 − 없는 줄 높이 = 주소 줄 높이 + `--seed-dimension-x1`, 거리 열 `x` 같음, 360 에서 가로 스크롤 · 줄 겹침 없음.
- rate-limited 강조: 누를 때 `error-body` 높이 · 줄바꿈 변화 0, 움직임 줄이기에서 바탕 변화 0.
- no-candidates(pl-01): 두 크기(360×800 · 390×844) × 두 갈래(사진 위치 · 지금 위치)에서 `empty-body` 아랫면 < 하단 바 윗면 − `--seed-dimension-x3`, 본문 스크롤 높이 = 화면 높이, 그림 폭 = `--seed-dimension-x16` × 2.5.
- 줄형 고지(pl-04 · pl-02): 상자형 요소(`Callout`)는 `empty-recent` 에만 있고 나머지 칸에는 면 · 모서리 없음(배경 투명), 글자 `t3Regular` · `fg-neutral-muted`. error · find-place-error 에서 고지 글자 크기 < `error-body` 글자 크기, 고지 색 ≤ 오류 설명 색(더 진하지 않음). 360 에서 줄 끝 낱말이 문장 끝(「…보내요.」 · 「…않아요」)이고 줄 수 ≤ 2.
- find-place-error(pl-03): `error` 와 같은 순서(입력칸 → 고지 → 제목 → 설명 → 나가기 안내), 나가기 안내 글자 크기 = `error` 의 나가기 안내(`t4Regular`), `error-body` 아랫면 ↔ 나가기 안내 윗면 = `--seed-dimension-x3`.
- 글자 대비: `fg-neutral-muted` t3Regular 4.5:1 이상(종이 위 5.7:1 · 종이 약한 면 위 5.1:1 — 어느 쪽이든 넘는지 실측).

### 18-6. 변경 기록 (rules-builder 2026-11-23)
| 위치 | 바뀐 내용 |
|---|---|
| 18 신설 | 시간 · 횟수 값 · 위치 loading · 새 요소 모양 · 상태 구성 · 확인 항목 |
| seed-map.json | register-confirm 새 상태 5개(empty-recent · locate-denied · error · find-place-loading · find-place-error) · 기존 상태 줄 추가 · place-detail.default `place-address` |
| custom-registry.json | `CandidateRow` 에 주소 칸(`address`) · 주소 있음/없음 상태 · 사용처 |
| visual-spec.json | register-confirm · place-detail 수치 · 최상위 `timing`(18-1) · motion `rateLimitEmphasis` · uncataloged 4건(사용자 결정 2026-11-23 으로 모두 confirmed) |
| 18-1 · 18-3 ⑩ ⑪ · 18-7 (C-7, 2026-11-23) | 구현이 값 없이 스스로 정한 것을 기록: 검색 반경 · 개수, empty-recent 그림 크기 · 간격, 원장 위치 칸 글자, 서버 함수 설정. 확정 근거 = 실서버 시험 통과(`design/04-build/checks/c6/`). 다른 값은 바꾸지 않음 · `status` 그대로 |
| 18-3 ② ④ ⑩ · 18-2 · 18-4 · 18-5 (fix 라운드, place-c 1회차 FAIL · 사용자 결정 2026-11-24) | pl-01: no-candidates 도 compact 그림(⑩) + 확인 기준 · pl-04: 상자형은 empty-recent 에만, 그 밖 칸은 줄형 + 위계 기준 · pl-03: find-place-error 에 나가기 안내(④) 구성 추가 · pl-02: 줄형 고지 문장 단위 줄 나눔. seed-map(register-confirm 고지 요소 · find-place-error · no-candidates) · visual-spec 갱신. 다른 값은 바꾸지 않음 · `status` 그대로 |

### 18-7. 서버 함수 `place-search` 설정 (화면 규칙이 아니라 동작 값 — 구현 `supabase/functions/place-search/`)
| 항목 | 값 | 이유 |
|---|---|---|
| 로그인 검사(`verify_jwt`) | **false** (`supabase/config.toml`) | 이 프로젝트의 공개 키가 새 형식(`sb_publishable_…`)이라 JWT 가 아니다 — true 면 게이트웨이가 401 로 막는다. 앱은 로그인 없이도 쓰므로 로그인 검사 대신 아래 허용 주소 · 요청 수 제한으로 남용을 막는다 |
| 허용 주소(CORS) | **2곳**: `https://refeat-xi.vercel.app` · `http://localhost:5279` | 그 밖 주소는 403 `forbidden` |
| 요청 수 제한 | 한 기기 **60초 30회** + 같은 IP **60초 300회**(기기 상한의 10배) | 기기 표지는 앱이 만든 무작위 값이라 바꿀 수 있어 IP 상한을 함께 건다. 메모리 기반이라 인스턴스마다 따로 센다(한계는 서버 파일 머리 주석) |
| 카카오 응답 대기 | **6초**(넘으면 error 의 `offline`) | 앱의 응답 대기 상한 8초(18-1)보다 짧게 두어 서버가 먼저 끝내고 앱이 그 응답을 받는다 |
- 근거: `prd` · `llm-inferred`(수치 선택은 구현 라운드 8, 실서버 시험 통과 2026-11-23 으로 확정). 앱 화면 · 문구에는 영향 없음.

## 19. 3단계 D 「카카오맵 지도」 규칙 (rules-builder 2026-11-24 · 계획 `design/00-prd/backend/stage3-map-plan.md` · G2 승인 2026-11-24T20:38:01 · 방향 A 확정이라 시안 없음, 기존 화면 확장)
> 대상: map(새 상태 `all-unplaced` + 기존 상태에 더하는 요소) · nearby(새 상태 `no-coords` · 기준 줄 · 안내 줄) · place-detail `no-coords` · pl-06(`no-taken-at`: 방문 상세 · 기록함 카드 · 등록 확인 원장). 새 Custom 셋: `ClusterPin` · `LocationDot` · `MapListRow`, 바뀐 Custom 둘: `MapCanvas` · `PinMarker`. 새 SEED 토큰 없음 — 아래 값은 모두 `seed-inventory.md` 에 있는 이름이다(`--seed-dimension` 은 `x16` 까지만 있다 — `x20` 같은 이름 금지). 근거: prd(§4 SCR-10 · SCR-12) · usability:정확성 · usability:오류회복성 · usability:예측가능성 · law:선택적 주의 · ui-detail:F·G·H.
> **13-9(정적 지도 바탕)의 대체 범위**: map 의 default · locate-* · all-unplaced · loading 에서는 정적 바탕 SVG · 동네/큰길 라벨 레이어(`map-label-*`)를 쓰지 않는다 — 글자는 카카오맵이 그린다. 13-9 의 핀 방문 수 크기 · 말풍선 6자 · 현재 위치 버튼 자리 규칙은 19-3 · 19-2 가 이어받는다. `map-error-torn-map.svg` · empty 그림 등 14절 그림은 그대로다.

### 19-1. 값 (계약이 /rules 로 넘긴 것 · 구현은 상수 한 곳에 둔다)
| 이름 | 값 | 어디서 | 근거 · 메모 |
|---|---|---|---|
| 지도 SDK 불러오기 시간 초과 | **10초**(스크립트를 부르기 시작한 순간부터 지도 객체를 만들 수 있을 때까지) | map loading → 넘으면 error `sdk-timeout`(네트워크 문구) | 계획 제안 채택 · 18-1 의 서버 함수 응답 대기 8초보다 길다 — 지도 스크립트는 큰 파일이라 휴대폰 회선에서 더 걸린다 · `llm-inferred`. 지도 타일이 늦게 채워지는 것은 시간 초과가 아니다(핀은 먼저 보이고 바탕이 늦게 채워질 뿐) |
| 첫 범위 맞춤 여백 | 위 `--seed-dimension-x16`(핀 반지름 + 말풍선) · 왼쪽 `--seed-dimension-x12` · 오른쪽 `--seed-dimension-x16` · 아래 `--seed-dimension-x16` | 핀이 있는 식당 모두 보이게 맞출 때(`setBounds` 여백) | 오른쪽 · 아래를 키운 까닭: 현재 위치 버튼(19-2) 눌림 영역과 핀이 겹치지 않게. 구현이 측정해 겹치면 오른쪽 · 아래를 각각 `--seed-dimension-x2` 씩 올리고 값을 build-log 에 적는다 · `llm-inferred` |
| 식당이 하나이거나 모두 같은 자리일 때 | 그 점을 가운데에 두고 **지도 수준 3** | 첫 범위 | 한 점은 범위가 0 이라 맞출 수 없다 · `llm-inferred` |
| 첫 범위가 들어가는 가장 가까운 수준 | **수준 3** — 맞춘 결과가 이보다 확대됐으면 3 으로 되돌린다 | 첫 범위 · 식당 둘이 몇 m 차이일 때 | 길 이름이 읽히는 정도에서 시작 · `llm-inferred` |
| 최대 확대 수준 | **수준 1**(SDK 에서 가장 확대된 수준 — 숫자가 작을수록 확대) | 묶음 눌러 확대 · 「지도에서 보기」 낱개 찾기 | 계약 pc-110 의 「최대 확대」 · SDK 수준 표는 구현이 실측 확인(19-13 #1 · D-4 실측) |
| 풀리지 않는 묶음 기준 | **수준 1 에서 재합침 거리 안** — 수준 1 로 확대했을 때 묶음 안 모든 식당 쌍의 화면 거리가 `--seed-dimension-x14`(묶음 중심끼리 재합침 거리, 19-1 격자 줄) 보다 가깝다(실측으로 약 13.9m — 이 미터 값은 참고일 뿐 기준은 화면 거리). 또는 이미 수준 1 인데도 묶음이면 거리와 관계없이 | 묶음을 누를 때 확대할지 목록 시트를 바로 열지 가름 | 미터가 아니라 격자 규칙의 값 한 곳(x14)을 따라 움직인다 — 서로 10~14m 인 쌍이 최대 확대에서도 묶음으로 남는데 첫 눌림이 확대만 하고 둘째 눌림에야 시트가 열리던 문제(md-04)를 없앤다. 구현은 수준 1 에서의 m/px 로 환산한 값을 상수 한 곳에 둔다(build-log 실측 1px ≈ 0.249m → x14 ≈ 13.9m) · usability:단축성 · usability:예측가능성 · law:피츠의 법칙 |
| 묶음 격자 한 칸 | 화면에서 **`--seed-dimension-x16`** 정사각 — 같은 칸 안의 핀은 한 묶음. 묶은 뒤 묶음 중심끼리 `--seed-dimension-x14` 보다 가까우면 한 번 더 합친다(최대 2회) | 지도 수준이 바뀔 때마다 다시 계산 | 격자(x16)가 가장 큰 묶음 지름(x14)보다 크고, 재합침으로 인접 칸의 겹침을 없앤다 → 핀 눌림 영역끼리 · 묶음끼리 겹침 0 · `llm-inferred` |
| 현재 위치 얻기 | 지도를 **기다리지 않고** 그린다(위치 때문에 loading 을 늘리지 않는다). 위치는 `getCurrentPosition` `timeout 10000` · `enableHighAccuracy false` · `maximumAge 60000`(18-1 과 같은 값). 허용이 이미 된 것을 알 때만 시도(pc-114) | all-unplaced · 현재 위치 버튼 | 계약 pc-114: 도착이 늦으면 서울 시청 그대로, 사용자가 지도를 이미 움직였으면 옮기지 않음, 움직이지 않았으면 도착 뒤 옮김(`panTo`, 움직임 줄이기에서는 `setCenter`). 첫 대기 시간을 따로 두지 않는 까닭: 대기 상한을 두면 그 시간 동안 빈 지도를 보게 된다 · `llm-inferred` |
| 한국 안 판정 | 위도 **33 이상 39 이하** 그리고 경도 **124 이상 132 이하**(둘 다 맞아야 안, 경계 포함) | 현재 위치 버튼 결과 | 계획 제안 채택(근사 사각형). 한계: 대마도 · 중국 해안 일부가 사각형 안에 들 수 있다 — 결과는 지도를 그곳으로 옮기는 것뿐이라 해가 작다 · `llm-inferred` |
| 서울 시청 좌표 | **위도 37.5663 · 경도 126.9779**, 수준 **4** | 좌표 있는 식당이 없고 위치도 못 쓸 때(all-unplaced) | 좌표는 계획 결정 · 수준 4 = 도심 여러 동네가 보이는 정도(구현 실측으로 확인 — 19-13 #1 · D-4 실측) · `prd` · `llm-inferred` |
| 현재 위치로 옮길 때 수준 | **수준 3** | 위치 허용 성공 · all-unplaced 의 현재 위치 | 첫 범위의 단일 점과 같은 값 · `llm-inferred` |
| 핀을 시트 위에 두는 자리 | 핀 중심이 시트 윗면에서 `--seed-dimension-x12` 이상 위, 지도 칸 윗면에서 `--seed-dimension-x16` 이상 아래에 오도록 지도를 옮긴다(`panBy`) | 「지도에서 보기」로 열린 `pin-sheet` · 핀을 눌러 연 `pin-sheet` | 핀이 시트에 가려지지 않는다(계약) · 말풍선 높이 포함 · `llm-inferred` |
- 값을 바꾸고 싶으면 이 표를 먼저 고치고 구현의 상수 한 곳을 따른다(18-1 과 같은 방식). 위치는 기기 안에서만 쓰고 카카오 · 서버로 보내지 않는다(19-5).

### 19-2. 지도 칸 · 하단 줄 · 카카오 표시 지키기
| 항목 | 규칙 |
|---|---|
| 칸 구성(위 → 아래) | 상단 바(13-14, 고정) → **지도 칸**(상단 바 아래부터 하단 줄 윗면까지, 남는 높이 전부) → **하단 줄** `unplaced-bar`(좌표 없는 식당 n≥1 일 때만). n=0 이면 줄이 없고 지도 칸이 화면 아래(`--seed-dimension-spacing-y-screen-bottom` 안전 영역 위)까지 간다 |
| 하단 줄이 지도를 가리지 않는다 | 하단 줄은 지도 **위에 올라타지 않고 지도 칸 아래에 따로 선다**. 7절의 하단 바 페이드(`bottom-bar-fade`)도 지도 화면에는 쓰지 않는다 — 페이드가 지도 아래 끝(카카오 로고 · 저작권)을 덮기 때문이다 |
| 카카오 로고 · 저작권 | SDK 가 그린 자리 · 크기 · 색 · 투명도 그대로. 앱 CSS 가 그 요소를 숨기거나(`display` · `visibility` · `opacity`) 옮기거나 크기를 바꾸지 않고, 앱 요소(버튼 · 토스트 · 줄 · 핀 말풍선)가 눌림 영역으로 덮지 않는다. 지도 칸 아래 끝에서 `--seed-dimension-x8` 이내 띠는 **앱 요소를 두지 않는 띠**다(핀은 첫 범위 여백이 막는다 · 사용자가 끌어 핀이 그 띠에 걸리는 것은 막지 않는다) |
| `current-location-button` 자리 | 지도 칸 오른쪽 아래 — 오른쪽은 `--seed-dimension-spacing-x-global-gutter`, **지도 칸 아래 끝에서 `--seed-dimension-x10` 위**(옛 규칙 「하단 바 위 `--seed-dimension-x3`」를 대신한다 — 로고 · 저작권 띠 `x8` 위로 올린다). 모양 · 눌림 `--seed-dimension-x12` 은 그대로(`ActionButton neutralWeak iconOnly small`) |
| 확대 · 축소 버튼 | 두지 않는다(두 손가락 · 더블 탭 · 휠은 SDK 기본 조작). 사용자 확정(19-13 #4) |
| 지도 위 겹침 순서(아래 → 위) | 카카오 지도 → 현재 위치 점 → 핀(방문 수 큰 쪽이 위) → 묶음 핀 → 선택된 핀 · 선택된 묶음 · 대상 말풍선 → 현재 위치 버튼 → 시트 · 토스트 · 창 |
| 지도 칸 크기 | 지도가 그려지기 **전에** 하단 줄 유무(n)가 정해진다(핀 · 식당 자료가 지도보다 먼저 온다) — 지도를 그린 뒤 크기가 바뀌는 일은 「좌표 없는 식당을 옮겨 n 이 0 이 될 때」뿐이다. 그때는 지도 칸이 줄 높이만큼 늘어나되 **중심 · 수준을 유지**한다(구현이 크기 변화를 SDK 에 알린다) |
| 시트가 떠 있는 동안 | `pin-sheet`(비모달) · `unplaced-sheet` · `cluster-sheet`(모달, 6-5)가 지도 아래쪽을 덮는다 — 카카오 표시도 함께 가려진다. 사용자 확정(19-13 #5 · 카카오 정책 확인은 출시 전 확인 목록) |

### 19-3. 핀 `PinMarker` — 실제 지도 위 (CustomOverlay)
| 항목 | 규칙 |
|---|---|
| 방문 수 크기 | **바뀌지 않는다**: 1회 `--seed-dimension-x6` · 2회 x7 · 3회 x8 · 4회 이상 x10, 눌림 `--seed-dimension-x12`, 면 `--seed-color-bg-brand-solid` · 숫자 `--seed-color-palette-static-white` (Q-080 · 13-9). 크기는 **화면 px 고정** — 지도를 확대 · 축소해도 커지거나 작아지지 않는다 |
| 닻 | 핀 **원의 중심이 식당 좌표**(눈물 모양 핀이 아니라 원이라 중심 맞춤) |
| 지도 위 가장자리 | 실제 지도 타일은 종이 위보다 복잡하다 — 핀 둘레에 종이색 고리 두께 `--seed-dimension-x0_5`(`--seed-color-bg-layer-default`) + 그림자 `--seed-shadow-s1`. 선택된 핀은 그림자 `--seed-shadow-s3`(13-9 의 선택 그림자) |
| 말풍선 | 13-9 그대로(`t3Bold` · 면 `--seed-color-bg-layer-floating` · 선 `--seed-color-stroke-neutral-muted` · `--seed-radius-r2` · 6자 말줄임). 핀 위 `--seed-dimension-x1`. **겹치면**(말풍선끼리 면이 닿을 때) 방문 수가 많은 쪽을 남기고 나머지는 숨긴다 — 선택된 핀 · 대상(아래) 말풍선은 항상 보인다. 묶음 핀은 말풍선이 없다 |
| 눌림 | 핀 → `pin-sheet`(비모달, 6-5 · 13-9). 지도의 빈 곳이나 다른 핀을 누르면 시트가 닫히거나 바뀐다. 선택된 핀은 한 단계 커진다(`--seed-duration-d3` · `--seed-timing-function-enter`, 6절 그대로) |
| 나타남 | 첫 범위 · 다시 계산 때 핀이 나타나는 모션은 **없다**(즉시) — 지도 이동이 이미 움직임이라 겹치면 어지럽다 |
| 대상 말풍선 | 「식당 바꾸기」로 돌아온 지도(pc-113)에서 옮겨진 식당 핀은 방문이 1회여도 **말풍선을 보인다** — 다음에 지도를 끌거나 누를 때까지(토스트가 사라져도 유지). 핀 시트는 열지 않는다 |
| 대상 말풍선 기준점 · 간격 | 말풍선은 **자기 핀에 붙는다**: 말풍선 가로 가운데 = 자기 핀 중심, 말풍선 아랫면과 자기 핀 **눈에 보이는 원** 윗면(종이색 고리 포함) 사이 `--seed-dimension-x1` 이내(눌림 영역 `--seed-dimension-x12` 의 빈 여백은 간격에 세지 않는다). 말풍선 면이 이웃 핀의 눈에 보이는 원이나 눌림 영역과 닿으면 위치를 바꾼다 — 위(기본) → 닿으면 **핀 아래**(같은 x1) → 아래도 닿으면 위에 두되 x1 그대로(이웃 위로 겹치는 것을 받아들인다. 대상 말풍선은 위층이다, 19-2 겹침 순서). 어느 경우에도 **말풍선과 자기 핀 사이 거리 < 말풍선과 어떤 이웃 핀 사이 거리**여야 한다(자기 핀 말풍선이 이웃 핀 이름처럼 읽히지 않게 · law:근접의 법칙). 이웃 핀 쪽 말풍선(방문 수 많은 쪽 우선 규칙)은 대상 말풍선과 면이 닿으면 숨긴다 |
| 눌림 영역 | 핀끼리 · 묶음끼리 눌림 영역이 겹치지 않는다(19-1 격자 + 재합침으로 보장) |

### 19-4. 묶음 핀 `ClusterPin` — `map-cluster` · `map-cluster-same` (Custom, 새)
방문 수 크기 규칙(핀)과 **한눈에 다르게** 보여야 한다 — 핀 숫자는 방문 수, 묶음 숫자는 식당 수(pc-111)라 같은 모양이면 거짓으로 읽힌다.
| 항목 | 규칙 |
|---|---|
| 면 · 글자 | 면 **먹** `--seed-color-bg-neutral-solid` · 숫자 `--seed-color-fg-neutral-inverted` `t3Bold`(`tabular-nums`) — 핀(브랜드 색 면)과 색이 다르다. 브랜드 색은 행동 · 핀에만(4절) |
| 가장자리 | 종이색 고리 `--seed-dimension-x0_5`(`--seed-color-bg-layer-default`) + 그림자 `--seed-shadow-s1`(핀과 같은 처리) |
| 크기 단계(식당 수) | 2~4곳 `--seed-dimension-x10` · 5~9곳 `--seed-dimension-x12` · 10곳 이상 `--seed-dimension-x14`. 눌림 영역은 지름과 같되 최소 `--seed-dimension-x12` |
| 숫자 글자 | 숫자 = 식당 수. 100 이상이면 「99+」로 줄인다(원 안에서 숫자가 지름을 넘지 않게). 방문 수 합계를 쓰지 않는다 |
| `map-cluster-same`(풀리지 않는 묶음) | 위 모양 **+ 바깥에 먹 고리 한 겹 더**: 지도가 비치는 틈 `--seed-dimension-x0_5` 바깥에 두께 `--seed-dimension-x0_5` 선 `--seed-color-stroke-neutral-contrast`(4-1 재배선으로 `--op-ink` `#22201C` 먹). 겹겹 모양으로 「확대로 풀리지 않는다」를 말한다(색이 아니라 모양 차이). 누르면 확대하지 않고 `cluster-sheet` 가 열리는 동작과 맞다. 크기 단계는 위와 같다 |
| 선택(`selected`) · 「지도에서 보기」 대상 | 묶음이 선택되면 바깥에 **브랜드 고리** `--seed-color-stroke-brand-solid` 두께 `--seed-dimension-x0_5` + 그림자 `--seed-shadow-s3`. 최대 확대에서도 안 풀려 묶음 핀이 강조된 채 그 식당의 `pin-sheet` 가 열릴 때(pc-111) 쓴다 — 풀리는 묶음에는 쓰지 않는다(그 경우는 낱개가 보일 때까지 확대하므로 선택된 것은 낱개 핀이다) |
| 눌림 동작 | **풀리는 묶음**: 누르면 그 묶음이 한 번에 보이게 확대(첫 범위와 같은 여백, 19-1 · 수준 1 까지만) — 시트를 열지 않는다. **풀리지 않는 묶음**(19-1 기준 — 수준 1 에서 재합침 거리 x14 안 — 또는 이미 수준 1): 확대하지 않고 곧바로 `cluster-sheet`. **섞인 묶음**: 첫 눌림은 확대, 확대 뒤 남은 풀리지 않는 묶음만 시트 |
| 화면 읽기 | 이름표 = 「식당 n곳」 취지(`map-cluster-label`, 문구는 ux-writer). 풀리지 않는 묶음은 「같은 자리 식당 n곳」 취지로 갈린다(`map-cluster-same-label`) |
| 움직임 | 확대는 SDK 동작 그대로. 묶음 → 낱개 바뀜에 앱 모션을 더하지 않는다 · 움직임 줄이기에서도 같다 |

### 19-5. 현재 위치 점 `LocationDot` (Custom, 새)
- 한 번 구한 위치에 점 하나: 지름 `--seed-dimension-x4`, 면 `--seed-color-bg-informative-solid`, 둘레 종이색 고리 `--seed-dimension-x0_5`(`--seed-color-bg-layer-default`) + `--seed-shadow-s1`, 모서리 `--seed-radius-full`. 눌리지 않는다(읽는 표시 — 눌림 면 · 포커스 · 테두리 없음, ui-detail:H).
- **따라가지 않는다**(감시하지 않음 — 위치를 한 번 구한 값으로 찍는다). 「현재 위치」 버튼을 다시 누르면 새로 구한다.
- 색을 브랜드 색 · 먹 · 위험 색과 다르게 둔 까닭: 핀(브랜드) · 묶음(먹)과 헷갈리지 않게. 이 한 곳이 색 체계의 지도 위 예외다(사용자 확정, 19-13 #2). 화면 읽기: 장식(`aria-hidden`) — 위치를 읽어 주는 것은 `current-location-button` 이름표다.
- 위치는 **기기 안에서만** 쓴다. 지도 타일 요청이 받는 것은 지도 범위뿐이다(계약 ⑦). 점 · 위치 값을 서버 · 카카오로 보내지 않는다.
- 한국 밖(19-1)이면 점을 찍지 않고 지도도 옮기지 않는다(`location-out-of-range-toast` 만). 거절 · 미지원도 같다.

### 19-6. 하단 줄 `unplaced-line` (default · locate-* · all-unplaced)
| 상태 | 모양 | 자리 |
|---|---|---|
| default · locate-denied · locate-unsupported · locate-out-of-range (주 행동 = 핀, collection) | `ActionButton variant=neutralWeak size=large` 전폭(`--seed-dimension-x13`, 모서리 `--seed-radius-r1`) · 글자 `t4Bold` `--seed-color-fg-neutral` · 오른쪽 `›`. 한 줄 — 360 에서도 두 줄로 꺾이지 않도록 문구는 ux-writer 가 한 줄 길이로 맞춘다 | `unplaced-bar`: 면 `--seed-color-bg-layer-default` · 윗선 `--seed-color-stroke-neutral-muted` 1px · 위 `--seed-dimension-x3` · 아래 `--seed-dimension-x4`(안전 영역 별도) · 좌우 `--seed-dimension-spacing-x-global-gutter` |
| all-unplaced (주 행동 = 이 줄, single) | **`ActionButton variant=brandSolid size=large`** 전폭 · 같은 줄(`open-unplaced`) — 채운 버튼은 화면에서 이 하나(ui-detail:F). 지도에는 핀이 없고 이 버튼이 가장 크고 대비가 센 조작이다 | 같은 `unplaced-bar` 자리(13-12 「단독 주 행동 자리」) |
- **`all-unplaced-reason`(all-unplaced 한정, 새)** — 핀 없는 지도가 왜 비었는지 + 다음 행동을 알리는 이유 한 줄. 자리: `unplaced-bar` **안, 채운 버튼 바로 위**(버튼과 `--seed-dimension-x2` · 바 윗선 아래 `--seed-dimension-x3`). 모양: `Text t4Regular` `--seed-color-fg-neutral`, 왼쪽 정렬 · 좌우 `--seed-dimension-spacing-x-global-gutter` · 두 줄 이하 `keep-all`(360 에서도). 읽는 글 — `›` · 면 · 테두리 · 눌림 없음(ui-detail:H). 취지: 「식당 위치를 몰라 지도에 핀을 꽂지 못했어요」(문구 · 다음 행동 말은 ux-writer). 위계(ui-detail:F): **읽는 순서는 이유 줄이 먼저, 버튼이 다음**이고, 화면에서 가장 세게 눌리는 것은 여전히 채운 버튼 하나다(이유 줄은 채운 면 · 굵은 글자 없음). 하단 줄은 지도 칸 아래에 따로 서므로 카카오 로고 띠(19-2) · `current-location-button` 눌림 영역과 겹치지 않는다. 새 상태는 아니다(`all-unplaced` 안의 요소). default · locate-* 에는 두지 않는다(핀이 있어 지도가 이유를 말한다). 근거: usability:이해가능성 · usability:정확성 · law:멘탈 모델 · writing:원칙1 · prd(md-02)
- 줄(바)은 n≥1 일 때만 있다. n 이 0 이 되면 줄이 사라지고 지도 칸이 늘어난다(19-2). 줄 눌림 → `unplaced-sheet`.
- 같은 정보를 두 번 강조하지 않는다(ui-detail:H): 좌표 없는 식당 n 은 이 줄에만 있고 지도 위에 따로 글자 · 배지를 올리지 않는다.

### 19-7. 시트 둘 — `unplaced-sheet` · `cluster-sheet` + `MapListRow`
공통: SEED `BottomSheet`(모달 · 어둠 있음 · 위 모서리 `--seed-radius-r6` · 핸들, 6-5 의 바텀 시트 시간 d6 열림 · d4 닫힘). **읽는 곳이라 닫기만 있다**(주 행동 policy 는 지도 그대로): 머리 오른쪽 `BottomSheet.CloseButton`(× · 눌림 `--seed-dimension-x12`, 앱의 `SheetClose` 와 같은 모양). 머리 제목 `t5Bold` `--seed-color-fg-neutral`(「지도에 없는 식당 n곳」 · 「같은 자리 식당 n곳」 취지 — 문구는 ux-writer). **`unplaced-sheet` 에만** 제목 아래 안내 한 줄 `unplaced-sheet-note`(`Text t3Regular` `--seed-color-fg-neutral-muted`, 제목과 `--seed-dimension-x1`, 두 줄 이하 `keep-all`, 읽는 글 — `›` · 면 · 테두리 없음, 머리와 함께 고정): 「위치를 고르면 지도에 올라가요」 취지(문구는 ux-writer) — 줄 오른쪽 `change-place-from-map` 이 다른 식당으로 바꾸라는 말로 읽혀 기록이 바뀔까 망설이게 하는 문제(md-02)를 푼다. 같은 정보를 `all-unplaced-reason`(19-6)과 두 번 세게 말하지 않도록 글자는 한 단계 낮다. **버튼 이름**: 뜻은 「이 식당의 실제 장소 고르기」이므로 「식당 바꾸기」보다 「위치 고르기」 쪽 취지가 맞다 — 이름을 바꿀지는 ux-writer 가 정한다(이 규칙은 모양 · 자리만 정하고 이름은 정하지 않는다. 눌림 `--seed-dimension-x12` · 모양은 그대로). `cluster-sheet` 에는 안내 줄이 없다. 본문은 줄 목록이고 높이가 화면의 60dvh 를 넘으면 본문만 스크롤한다(`overscroll-behavior: contain`, 머리는 고정). 닫으면 지도 상태 그대로(범위 · 수준 유지).
| 항목 | `unplaced-row` (unplaced-sheet) | `cluster-row` (cluster-sheet) |
|---|---|---|
| 부품 | `MapListRow` `trailing=action` | `MapListRow` `trailing=chevron` |
| 줄 높이 | 최소 `--seed-dimension-x16`, 위아래 안쪽 `--seed-dimension-x3`, 좌우 gutter | 같음 |
| 첫째 줄 | 식당 이름 `t5Bold` `--seed-color-fg-neutral` · 한 줄 말줄임(`overflow: hidden` · `text-overflow: ellipsis` · `white-space: nowrap` — 360 에서 이름이 길어도 오른쪽 열을 밀지 않는다) | 같음 |
| 둘째 줄 | 「n번 갔어요」 `t3Regular` `--seed-color-fg-neutral-muted`, 이름 아래 `--seed-dimension-x1` | 같음 |
| 오른쪽 | `change-place-from-map` = `ActionButton variant=neutralOutline size=small`(눌림 `--seed-dimension-x12` · 이름 열과 `--seed-dimension-x3` 띄움). **줄 전체는 눌리지 않는다**(눌리는 것은 이 버튼 하나) | `›`(`--seed-color-fg-neutral-subtle`). **줄 전체가 눌림 영역**(눌림 바탕 `--seed-color-bg-neutral-weak-pressed`) — 누르면 식당 상세 |
| 방문 둘 이상 | 줄 아래 `unplaced-move-note`(`t3Regular` `--seed-color-fg-neutral-muted`, 이름 열 시작선에서 시작해 오른쪽 끝까지, 위 `--seed-dimension-x2`, 두 줄 이하 `keep-all`). 읽는 글 — `›` · 면 · 테두리 없음(ui-detail:H). 방문 1건 식당에는 줄 자체가 없다(빈 자리 · 값 없음 표시 없음) | 없음 |
| 줄 사이 | `Divider` `--seed-color-stroke-neutral-muted` 1px | 같음 |
- 안내 줄이 있는 `unplaced-row` 만 더 높고 나머지는 같다(안내 줄 높이 = `t3` 줄 높이 × 줄 수 + `--seed-dimension-x2`). 이 높이 차이를 규칙으로 인정한다(안내 없는 줄에 빈 칸을 두지 않는다).
- `cluster-sheet` 줄 수 = 묶음 숫자(식당 수, pc-111). 같은 이름 식당이 있어도 줄은 식당마다 하나다.
- 「식당 바꾸기」 길로 간 뒤 고르지 않고 돌아오면 `unplaced-sheet` 가 열린 채다(계약) — 시트가 다시 오르는 모션은 6-5 열림(d6) 그대로.

### 19-8. 토스트 — `place-moved-toast` · 위치 토스트 둘 (map 한정 자리)
- `place-moved-toast`: 13-4 `result-toast` 한 종류(Snackbar · 먹 면 · 되돌리기 `result-toast-undo` · 6초). 문구는 「방문 n건」 취지와 「함께 되돌림」 — ux-writer. 지도로 돌아와 **그 핀이 보인 뒤**에 선다(Q2-004 순서). 되돌리기는 토스트를 먼저 내린 뒤 핀을 지우고 줄의 n 을 되돌린다(시트는 닫힌 채).
- **자리 예외(map 한정)**: 13-4 의 「바 윗면 + `--seed-dimension-x3`」 대신 **지도 칸 아래 끝 + `--seed-dimension-x8`**(카카오 로고 · 저작권 띠 위). 하단 줄이 있으면 줄 윗면이 곧 지도 칸 아래 끝이다. `location-unsupported-toast` · `location-out-of-range-toast` 도 같은 자리 · 같은 모양이다. 이 셋이 떠 있는 동안 `current-location-button` 을 토스트가 덮을 수 있다(토스트는 위층) — 사용자 확정(19-13 #3).
- 로고 · 저작권 띠(19-2)를 토스트 아래쪽으로 비워 두므로 토스트가 카카오 표시를 가리지 않는다.

### 19-9. map 상태 구성 (seed-map 과 같음)
| 상태 | 지도 칸 | 하단 | 메모 |
|---|---|---|---|
| `default` | 카카오맵 + 핀(19-3) + 묶음(19-4) · 첫 범위(19-1) · `current-location-button` | `unplaced-line`(n≥1, 19-6 `neutralWeak`) | 겹침 넷: `pin-sheet` · `unplaced-sheet` · `cluster-sheet` · `place-moved-toast` |
| `locate-denied` · `locate-unsupported` · `locate-out-of-range` | default 와 같은 지도(핀 · 묶음 · 줄) | default 와 같음 | 창 · 토스트가 지도 · 로고를 가리지 않고 `current-location-button` 이 로고와 겹치지 않는다. 한국 밖이면 지도를 옮기지 않는다(19-5) |
| `all-unplaced` | 핀 없는 카카오맵 · 범위 = 현재 위치(허용 확인된 때, 수준 3) 아니면 서울 시청(수준 4) · `current-location-button` | `unplaced-line` = **`brandSolid large`**(19-6) | 위치 물음을 띄우지 않는다 · 토스트 없음 · 늦게 온 위치는 사용자가 움직였으면 무시(19-1) |
| `loading` | 지도 칸 크기와 같은 면 `--seed-color-bg-neutral-weak` + 가운데 `ProgressCircle`(6-6 그대로 · 지연 d4 · 최소 d6) | 없음 | 지도를 그리기 전이라 하단 줄도 없다 — 줄 유무는 지도가 그려질 때 정해진다. 10초가 넘으면 error(19-1) |
| `empty` | 지도를 불러오지 않는다(안내만) | `go-home`(기존) | 카카오 호출을 아낀다 |
| `error` | 기존 짜임(그림 → 제목 → 본문 → 하단 `retry-map` `brandSolid large`) | 그대로 | 원인별 문구는 ux-writer. **실제 브라우저의 한계(md-05)**: 카카오 서버의 실패 응답은 브라우저가 읽지 못한다(CORS) — 그래서 실제로 가를 수 있는 원인은 **키 없음**(우리 쪽 설정 값이 빔)과 **10초 시간 초과**(19-1) 둘뿐이다. **도메인 미등록 · 키 틀림 · 사용량 한도 · 네트워크 끊김 · 그 밖은 구분되지 않고 「원인 모름」 한 갈래**다. 규칙: ① 원인 모름 문구는 **연결 탓으로 단정하지 않는다**(「인터넷 연결을 확인」 같은 할 일을 주지 않는다 — 설정 문제일 수 있다). 「지도를 불러오지 못했어요. 잠시 뒤 다시 해 주세요」 취지의 중립 말을 쓰고, 연결이 끊긴 것이 확실할 때(`navigator.onLine` 이 거짓)만 연결 문구를 쓴다(문구는 ux-writer). ② 원인 모름 · 시간 초과 · 연결 끊김에서 `retry-map` 은 **실제로 다시 부른다**(요청 되풀이, 비용 없음). ③ **키 없음**은 다시 눌러도 같으므로 요청을 되풀이하지 않고 안내 줄(`error-body`)이 **18-3 ⑨ 와 같은 모양으로 한 번 다시 강조**된다(바탕 반짝 · 높이 · 줄바꿈 변화 0 · 움직임 줄이기에서 끔 · `role=status`). ④ 도메인 · 키 틀림 · 한도 갈래(원인별 문구와 「안내만 다시 강조」)는 **개발용으로만** 남는다 — msw 시나리오가 원인을 흉내 낼 때만 열리고 실제 배포 주소에서는 열리지 않는 길이다(시험 · 캡처에서만 확인되며 실제 동작 증거가 아니다). `retry-map` 은 절대 `disabled` 로 만들지 않는다(pc-107 · pc-112) ⑤ **그림도 같은 갈래로 가른다(md-11)** — **원인 모름 갈래는 신호 물결이 없는 그림**(찢어진 지도만, 14-3 `map-error-torn-map.svg`)을 쓰고, **연결 끊김(offline) · 시간 초과 갈래에만** 끊긴 신호 호가 있는 그림(14-3 `map-error-torn-map-signal.svg`)을 쓴다. 글이 원인을 정하지 않으니 그림이 원인을 정해 주면 안 된다. 키 없음 갈래는 원인 모름과 같은 그림. 두 그림은 같은 크기 · 같은 자리 · 같은 구도(물결 유무만 다름)라 갈래가 바뀌어도 줄바꿈 · 높이 변화 0 |

### 19-10. nearby — 실제 위치
| 요소 | 규칙 |
|---|---|
| `nearby-basis`(**default 만**의 목록 위 기준 한 줄, 새 이름) | 옛 `basis-note`(동네 이름 기준)를 **대신한다** — 같은 자리 · 같은 글자: `Text t3Regular` `--seed-color-fg-neutral-muted`, 한 줄 `keep-all`, 왼쪽 gutter. 문구는 「지금 위치에서 가까운 순」 취지의 **고정 문구**(동네 이름 없음 · 숫자 없음). 읽는 글(`›` · 면 · 테두리 없음) |
| 거리 열 | 형식은 기존 거리 열 그대로(`tabular-nums` · 열 정렬 · 13-12). 값만 실제 직선 거리로 바뀐다 |
| `nearby-unplaced-note`(default · empty, n≥1 일 때만) | 목록 **맨 아래** 읽기 줄: 마지막 줄 아래 `--seed-dimension-x4` · `Text t3Regular` `--seed-color-fg-neutral-muted` · 왼쪽 gutter · 360 에서 두 줄 이하 `keep-all` · 위 구분선 없음. 누르는 곳이 아니다(`›` · 면 · 테두리 · 포커스 없음, ui-detail:H). 아래 여백 `--seed-dimension-spacing-y-screen-bottom` + `--seed-dimension-x4` — 화면 아래에 가려지지 않는다 |
| `no-coords`(새 상태) | `no-location` 과 **같은 짜임**: 상단 바 → 이유 상자 `no-coords-note`(`Callout tone=neutral`, 면 `--seed-color-bg-neutral-weak` · `--seed-radius-r3` · 글자 `--seed-color-fg-neutral` — `no-location-note` 와 같은 모양) → 자주 간 곳 순 `PlaceRow` 목록(거리 칸 없음 · 값 없음 표시 없음 — 칸이 빠진 만큼 이름 열이 넓어진다). 이유 글은 「위치를 못 구해서」가 아니라 「식당 위치를 몰라 거리를 못 재서」 취지. **위치 다시 허용 줄 · 버튼 없음**(고치는 길은 지도의 「지도에 없는 식당」이고 이 화면에서 새 길을 만들지 않는다). 기준 줄 `nearby-basis` 는 두지 않는다(기준이 거짓이므로) · `nearby-unplaced-note` 도 두지 않는다(이유 상자와 같은 말) |
| `empty` 의 기준 줄 | **두지 않는다**(md-07) — empty 는 제목 「1km 안에는 …」과 가장 가까운 줄의 거리(예: 5.3km)가 이미 기준을 말해 기준 줄이 같은 말을 두 번 하게 된다(ui-detail:H · usability:예측가능성). 규칙과 화면을 맞췄다(`nearby-unplaced-note` 는 empty 에도 그대로, n≥1 일 때) |
| `empty` 의 가장 가까운 줄 | 좌표 있는 식당 중에서만 고른다. 줄 모양 · `open-nearest-place` 그대로(13-12) |
| `place-detail.no-coords` | `see-on-map` 을 **내지 않는다** — 빈 자리 · 점선 · 값 없음 표시 없음. 메타 줄 아래 간격은 아래 구역과의 `--seed-dimension-x12` 한 번만 — 버튼이 있을 때보다 짧아지는 것이 맞다 |

### 19-11. pl-06 — 찍은 시각을 믿을 수 없는 방문의 일시 (visit-detail · home 카드 · register-confirm 원장)
| 항목 | 규칙 |
|---|---|
| 보이는 것 | **날짜만**. 시 · 분 없음 · 「촬영」 없음 · 「-」 · 「시각 모름」 같은 값 없음 표시 없음. 시각을 아는 방문은 지금처럼 날짜 + 시 · 분 |
| 세 곳 | ① `visit-detail` 일시 줄(`visit-datetime`, 제목 묶음 안) ② `home` 방문 카드(`visit-card`)의 일시 ③ `register-confirm` 원장의 `photo-meta` — 같은 규칙. 날짜 표기는 각 자리의 기존 날짜 표기에서 시 · 분 부분만 뺀다(요일 · 연도 규칙은 그대로) |
| 글자 · 줄 | 글자 단계 · 색 · 줄 높이는 시각을 아는 방문과 **같다**(한 줄 · 목록 줄 높이 차이 0) — 짧아지는 것은 가로 길이뿐이고 빈 자리를 채우지 않는다 |
| 「촬영」 | 시각을 아는 방문의 「촬영」 표시는 그대로이고, 시각을 모르는 방문에서만 뺀다(날짜가 촬영 시각처럼 읽히지 않게) |
| 고치기(`editing`) | 시각 칸은 비어 있는 입력 칸(13-8) — 값 없음 표시를 쓰지 않는다. 시각을 넣어 저장하면 그때부터 시 · 분이 보이고 표시는 풀린다. 칸 안내 글은 ux-writer |
| 칸 안내 글 길이 (md-10) | 시각 칸 안내 글(`time-placeholder`)은 **한 줄에 말줄임 없이 다 보여야 한다** — 360 · 390 에서 「…」로 잘리지 않는다. 칸 폭은 늘리지 않고(날짜 칸과의 짝 · 줄 높이 유지) **글을 줄인다**: 안내 글 최대 **한글 4자**(공백 제외 — 칸 안쪽 폭 = 칸 − 시계 아이콘 − 좌우 안쪽 여백 안에 `t3Regular` 로 들어가는 길이). 칸 위 라벨(「시각」)과 같은 낱말로 시작하지 않는다(라벨과 값이 갈리게). 안내 글 색은 흐린 먹(13-8 입력 칸 안내 글과 같음). 4자로도 잘리면 글을 더 줄이지, 글자 크기를 낮추지 않는다. 문구는 ux-writer · 근거 ui-detail:G · writing:원칙8 |
| 근거 | usability:정확성 · pc-115 · prd |

### 19-12. 확인(measure) 항목 (구현 뒤 `design/04-build/evidence/`)
- map.default: 360×800 · 390×844 에서 첫 화면에 모든 핀 · 묶음의 눌림 영역이 보이고 서로 · `current-location-button` 눌림 영역과 겹치지 않음. 핀 지름이 방문 수 단계(x6 · x7 · x8 · x10)이고 묶음 지름이 식당 수 단계(x10 · x12 · x14).
- 카카오 로고 · 저작권 요소(SDK 가 그린 요소)의 영역과 앱 요소(`current-location-button` · `unplaced-bar` · 토스트 · 말풍선) 영역의 겹침 0 — 시트가 닫힌 상태 기준. `current-location-button` 아래 끝 = 지도 칸 아래 끝 − `--seed-dimension-x10`.
- 하단 줄: 줄 윗면 = 지도 칸 아래 끝(줄이 지도 위에 올라타지 않음), 줄 안 버튼 높이 `--seed-dimension-x13`, 360 에서 글자가 한 줄. all-unplaced 의 채운 버튼은 이 하나.
- 시트: unplaced-sheet · cluster-sheet 에서 이름이 말줄임이어도 오른쪽 `change-place-from-map` · `›` 의 `x` 가 줄마다 같고 눌림 영역 `--seed-dimension-x12` 이상, 방문 1건 줄에는 `unplaced-move-note` 없음, 시트 줄 수 = 묶음 숫자.
- 토스트: 세 토스트의 아래 끝 = 지도 칸 아래 끝 + `--seed-dimension-x8`, 로고 띠와 겹침 0.
- 첫 범위: 위 · 왼쪽 · 오른쪽 · 아래 여백(19-1)이 핀 눌림 영역 밖에서 지켜짐. 식당 1곳 · 모두 같은 자리면 수준 3.
- 묶음: 눌러 확대 뒤 낱개가 보임(시트 안 열림) · 풀리지 않는 묶음은 확대 없이 시트(수준 1 에서 재합침 거리 x14 안의 쌍 — 12m 쌍 포함 — 은 첫 눌림에 시트).
- all-unplaced: `all-unplaced-reason` 이 채운 버튼 바로 위(간격 `--seed-dimension-x2`)에 있고 360 에서 두 줄 이하, 로고 띠 · `current-location-button` 과 겹침 0, 채운 버튼은 이 화면에서 하나. `unplaced-sheet-note` 가 제목 아래 x1, 두 줄 이하.
- 대상 말풍선: 아랫면과 자기 핀 눈에 보이는 원 윗면 사이 `--seed-dimension-x1` 이내, 자기 핀과의 거리 < 어떤 이웃 핀과의 거리(19-3).
- nearby: `nearby-basis` 글자 크기 = 옛 기준 줄과 같고 동네 이름 없음 · `nearby-unplaced-note` 아래가 화면 아래에 가려지지 않음 · no-coords 에서 거리 칸 · 위치 다시 허용 줄 없음.
- visit-detail.editing(시각을 모르는 방문): `time-placeholder` 가 360 · 390 에서 한 줄 · `scrollWidth ≤ clientWidth`(말줄임 없음) · 한글 4자 이내(md-10).
- map.error: 원인 모름 · 키 없음 갈래의 그림에 신호 호 요소 없음, offline · 시간 초과 갈래만 있음(md-11). 두 그림 높이 · 자리 같음.
- pl-06: 시각 모르는 방문의 일시 글자에 시 · 분 · 「촬영」 없음, 줄 높이가 시각 아는 방문과 같음(세 곳).
- 글자 대비: `fg-neutral-muted` `t3Regular` 4.5:1 이상(종이 위 5.7:1) — 시트 · 읽기 줄.

### 19-13. 사용자 확인이 필요한 값 · 변경 기록 (rules-builder 2026-11-24)
**결정 완료 (사용자 결정 2026-11-24, stage3-map-plan.md 끝 줄)** — visual-spec `uncataloged` 의 같은 5건은 `approved` · `approvedBy: user-decision` · `approvedAt: 2026-11-24`
| # | 내용 | 결정 | 비고 |
|---|---|---|---|
| 1 | SDK 수준 숫자(최대 확대 수준 1 · 서울 시청 수준 4 · 단일 점 수준 3) · 풀리지 않는 묶음 기준 환산(처음 「약 10m」 → fix 라운드에서 「수준 1 재합침 거리 x14 ≈ 13.9m」로 바뀜) | D-4 구현 실측으로 확정(사용자 결정) | 구현이 실측값(수준 1 에서 두 핀 눌림 영역 x12 가 겹치는 거리 · 수준별 보이는 범위)을 build-log 에 적는다. 어긋나면 19-1 표를 고친다 |
| 2 | 현재 위치 점에 SEED `informative`(파랑) 면 사용 | 확정 | 앱 색 체계의 지도 위 예외 한 곳 |
| 3 | 지도 위 토스트 세 개가 떠 있는 동안 `current-location-button` 을 덮음 | 확정 | 토스트 4~6초 |
| 4 | 확대 · 축소 버튼을 두지 않음 | 확정 | 데스크톱은 휠 · 더블 클릭 |
| 5 | 시트가 떠 있는 동안 카카오 로고 · 저작권 가려짐 | 확정 | 카카오 정책 확인은 출시 전 확인 목록으로 둔다 |

**변경 기록**
| 위치 | 바뀐 내용 |
|---|---|
| 19 신설 | 값 · 지도 칸 구성 · 핀 · 묶음 핀 · 현재 위치 점 · 하단 줄 · 시트 · 토스트 자리 · 상태 구성 · nearby · pl-06 · 확인 항목 |
| seed-map.json | map(default · locate-* · loading 수정 · all-unplaced 신설, `map-label-*` 삭제) · nearby(default · empty · no-coords 신설) · place-detail.default · visit-detail.default · home.default · register-confirm.default |
| custom-registry.json | MapCanvas · PinMarker 수정 / ClusterPin · LocationDot · MapListRow 신설 |
| visual-spec.json | map · nearby · place-detail · visit-detail · home · register-confirm rhythm · uncataloged pending |
| 13-9 머리 | 「map 화면은 19절이 대체」 한 줄 표시, 본문은 이력으로 그대로 |
| seed-map 정리 (ux-writer D-3 지적, 2026-11-24) | ① nearby.default 의 `sort-note` 요소를 뺐다 — `nearby-basis`(19-10) 하나만 기준 줄이다. ② 요소 추가(기존 규칙 재사용, 새 모양 없음): register-confirm(default · change-no-others · find-place · find-place-empty)의 `move-all-note`(18-3 ② 줄형 고지와 같은 `t3Regular` · 흐린 먹), visit-detail 고치기 세 상태의 `time-placeholder`(19-11 칸 안내 글), map.default 의 `sheet-close`(두 시트 공유 닫기). ③ 지도의 옛 `map-label-*` 키와 nearby.default 의 옛 `basis-note` 는 seed-map 에서 빠졌으므로 규칙상 더 쓰지 않는다(13-9 이력 · quality-r1 문서의 언급은 이력). 다른 값은 바꾸지 않음 · `status` 그대로 |
| fix 라운드 map-d 1회차 (rules-builder 2026-11-24, review.json md-02~md-07) | ① md-02: 19-6 `all-unplaced-reason`(새 요소, all-unplaced · 하단 줄 안 채운 버튼 바로 위) · 19-7 `unplaced-sheet-note`(시트 머리 안내, 버튼 이름 변경 여부는 ux-writer). ② md-04: 19-1 · 19-4 풀리지 않는 묶음 기준을 10m 에서 「수준 1 재합침 거리 x14 안」으로. ③ md-05: 19-9 error 에 브라우저 한계(가를 수 있는 원인은 키 없음 · 10초 초과뿐, 나머지는 원인 모름 한 갈래 · 연결 탓 단정 금지 · 원인별 갈래는 개발용). ④ md-07: 19-10 `nearby-basis` 를 default 만으로, empty 는 기준 줄 없음(근거 적음). ⑤ md-03: 19-3 대상 말풍선 기준점 · 간격(자기 핀 x1 이내 · 이웃보다 가깝게 · 닿으면 아래로). seed-map: map.default · map.all-unplaced 에 `unplaced-sheet-note`, map.all-unplaced 에 `all-unplaced-reason` 추가(둘 다 SEED `Text`, 새 Custom 없음). md-06(문구)은 ux-writer. 다른 값은 바꾸지 않음 · `status: draft` 그대로(G3 재승인 필요) |
| E 묶음 규칙 몫 (rules-builder 2026-11-24, review.json rv-r2-29 · md-10 · md-11 · rv-r2-39 · rv-r2-62) | ① rv-r2-29: 6-4 에 「상단 바 이름은 같은 종류일 때만 · 검색 도착 바는 제자리에 두지 않음」 한 줄(구현이 이미 그렇게 해서 규칙을 맞춤). ② md-10: 19-11 고치기 줄에 시각 칸 안내 글 길이(한 줄 · 말줄임 없음 · 한글 4자 이하 · 칸 폭은 늘리지 않음) + 19-12 확인 항목. 문구는 ux-writer. ③ md-11: 19-9 error ⑤ 원인 모름은 신호 없는 그림 · offline · 시간 초과만 신호 있는 그림, 14-2 12행 두 벌. ④ rv-r2-39: 14-2 11행 수정 + 14-3 신설(상태별 그림 뜻 여섯 · 신설 파일 3 · prototype-builder 가 2D 로 그림). ⑤ rv-r2-62(소개 쪽 넘김 d5): 규칙 6-12 그대로 — 구현을 규칙에 맞춘다. 다른 값은 바꾸지 않음 · `status` 는 건드리지 않음(현재 confirmed — 설계 파일 변경이라 G3 재승인 필요) |
| E-2 규칙 몫 (rules-builder 2026-11-25, review.json pe-01 · pe-02) | ① pe-02: 6-6 첫 행을 지금 구현에 맞춤 — 처음 받는 본문은 뼈대 유무와 관계없이 d3 페이드(코디네이터 결정, 코드 변경 위험이 더 작음). ② pe-01: 13-3 에 「동의 문장 링크」 한 규칙 — `terms-note` 한 덩어리 유지 · 링크 누름 높이 x12 는 가상 요소로만 · 링크에 높이 · 패딩 · inline-block 금지 · 겹침은 줄 경계까지 · 측정 기준(문장 높이 = 줄 수 × 줄 높이). 링크를 버튼 줄로 빼지 않아 문구 · content.json 변경 없음. seed-map: login 세 상태의 `terms-link` · `privacy-link` note 만 갱신(요소 · 토큰 그대로). 다른 값은 바꾸지 않음 · `status` 그대로 |

## 20. 4단계 F 묶음 「영수증 글자 읽기」 규칙 (rules-builder 2026-11-26 · 계획 `design/00-prd/backend/stage4-ocr-plan.md` · G2 승인 2026-11-26T14:13:47 · 방향 A 확정이라 시안 없음, 기존 화면 확장)
> 대상: receipt(새 상태 `error-connection` · `limit-reached` · `login-required` · loading `slow` · 결과 안 흐린 줄 · `no-rows-note` · `total-check-note` · `original-total-note` · 알림 창 둘 `total-only-dialog` · `original-total-dialog` · 이름 입력 `row-edit-name` · default `for-visit-hidden-note`) + login(`finish-migrate-receipt` · 겹침 `login-sheet`). 새 색 · 새 시간 단계 · 새 SEED 토큰 없음 — 모두 `seed-inventory.md` 에 있는 이름이고 기존 규칙(7 · 12-4 · 13-1 · 13-2 · 13-11 · 13-12 · 13-16 · 14-3 · 17-5)을 **참조로 다시 쓴다**. 새 Custom 은 없다(상태 그림 3개만 새 파일). 근거 태그: `prd`(stage4-ocr-plan) · `usability:오류회복성` · `usability:예측가능성` · `usability:사용자 주도권` · `usability:정확성` · `law:손실 회피` · `ui-detail:A·C·F·G·H·I` · 계약 번호 `pc-119 ~ pc-129`.
> **F-8 묶음 덧붙임(2026-12-01 · 영수증 속 식당 후보 · 결제 시각 · 사용자 결정 「둘 다 묶어서 너의 제안대로」 · 계약 pc-130 ~ pc-136)**: 20-1 에 값 네 줄을 더하고, 20-13 ~ 20-19 를 새로 둔다(판정 · 사진 줄이기 · 후보 칸 · 자리와 모션 · 일시 줄 라벨 · 확인 · 문구 제약 · 변경 기록). 기존 20-2 ~ 20-12 는 바꾸지 않는다. 방향 A 확정 · 시안 없음 · 새 색 · 새 시간 단계 · 새 SEED 토큰 없음.
> 한눈 요약: ① 값(20-1) ② 세 상태 한 짜임(20-2) ③ 상태 그림 셋(20-3) ④ 느린 읽기 안내(20-4) ⑤ 결과 안 모양 — 흐린 줄 · 합계 · 합계만 · 원래 합계(20-5) ⑥ 이름 입력 · 오류(20-6) ⑦ 알림 창 둘(20-7) ⑧ 겹침 둘 · 로그인 돌아옴(20-8) ⑨ 모션(20-9) ⑩ 확인 항목(20-10) ⑪ ux-writer 에게 넘길 제약(20-11) ⑫ 사용자 확인 값 · 변경 기록(20-12).

### 20-1. 값 (계약이 /rules 로 넘긴 것 · 구현은 이 값을 상수 한 곳에 둔다)
| 이름 | 값 | 어디서 | 근거 · 메모 |
|---|---|---|---|
| 흐린 줄 확신도 기준 | **0.8 미만**(이름 · 수량 · 단가 · 가격 중 하나라도 `confidenceScore` 가 이보다 낮으면 흐린 줄) | 서버 함수 `receipt-ocr` 가 줄마다 `low` 로 판정해 내려준다 — **앱은 판정하지 않고 받은 값만 따른다**(기준이 두 곳에 있지 않게) | `llm-inferred` · 시험(F-6 · 영수증 10장 안팎) 뒤 조정 가능 — 사용자 확인 항목(20-12 ①). 흐림 판정은 이 기준 외에 「글자(text)와 정리된 값(formatted)이 다름」 · 「수량 × 단가 ≠ 가격」 둘이 더 있다(계약) — 셋 모두 같은 `low` 하나로 모인다 |
| 느린 읽기 안내가 나타나는 때 | 읽기를 시작하고 **6초** 뒤 | loading → `loading-slow-note` | `llm-inferred` · 사진 한 장 읽기는 보통 2~4초 안팎이라 6초를 넘으면 평소보다 길다 · 한 번 나타나면 끝까지 남는다(깜빡이며 사라지지 않음) |
| 읽기 기다림 상한 | **25초**(넘으면 error-connection `timeout`) · 서버 함수가 CLOVA 를 기다리는 시간은 **20초** | loading | `llm-inferred` · 끝나지 않는 loading 없음(pc-100 과 같은 취지). 앱 25초 = 서버 20초 + 전송 여유 5초 |
| 한 기기 요청 수 제한 | **60초에 5회**(서버 함수 쪽 값 · 앱은 모른 채 응답만 따른다) | `receipt-ocr` | `llm-inferred` · 영수증 한 장에 한 번이라 보통 쓰임은 닿지 않는다 · 한도 300건을 한 기기가 한꺼번에 쓰지 못하게 하는 장치(돈이 새지 않게, stage4-ocr-plan) |
| 서버가 기다릴 시간을 안 줄 때 기본 대기 | **30초** | error-connection `rate-limited` | 18-1 과 같은 값 |
| 남은 시간 표시 | **초 단위 올림**(60초 넘으면 분 올림) · 매초 줄어드는 카운트다운 없음 · 안내 줄은 상태에 들어올 때와 「다시 읽기」를 눌러 받아들여질 때만 값을 새로 쓴다 | rate-limited | 18-1 끝 규칙 그대로(usability:예측가능성) |
| 한도 기억 만료 | **다음 달 1일 0시(한국 시각)** | `service-limit` 응답을 받은 기기 → receipt 를 열 때 limit-reached | 계약 pc-123 · 다음 달이 되면 기억을 버린다 · 앱은 건수를 세지 않고 남은 건수 · 가까움 표시도 없다 |
| 새 방문 줄의 일시 | **지금 시각**(날짜 · 시각) | limit-reached · login-required 의 붙일 방문 시트 `visit-picker-new` | 계약 pc-124 · 영수증 날짜가 없다 · 시각 출처 `manual`(20-17) |
| **`receipt-candidate-wait-limit`** 후보 검색 기다림 상한 (F-8 · pc-134) | **5초(5,000ms)** — **후보 검색을 시작한 순간부터** 센다(식당 정하기를 연 순간부터가 아니다 · 검색 두 번까지 합쳐서). 넘으면 결과를 버리고 조용히 find-place | find-place-receipt-loading → find-place | `llm-inferred` · 후보는 덤이라 식당 찾기(8초, 18-1)보다 짧게, 서버 함수의 카카오 대기 6초(18-7)보다 앞에서 앱이 먼저 포기한다. 보통 카카오 응답은 1초 안팎이라 5초를 넘으면 평소보다 길다 — 사용자 확인 항목(20-19 ①) |
| 후보 검색 횟수 · 판정 수 (F-8) | 검색 **최대 2회**(① 정리한 식당 이름 그대로 → 주소가 맞는 곳이 0곳이면 ② 지점명을 뺀 이름으로 한 번 더) · **주소가 맞는 곳이 정확히 1곳일 때만** 후보. 0곳 · 2곳 이상 · 검색 실패 · 상한 초과는 모두 후보 없음 | 후보 검색 | 판정 방법은 20-13. 2곳 이상은 체인 지점을 가릴 수 없는 경우라 하나를 골라 내지 않는다(flows F3-j) · `llm-inferred` |
| **긴 영수증 사진 줄이는 기준** (F-8 · 지금 `OCR_SIDE` 1600 긴 변 기준을 바꾼다) | **짧은 변 하한 1000px · 긴 변 상한 3200px**(원본이 이보다 작으면 줄이지 않고 **늘리지도 않는다**) · 극단적으로 긴 사진은 긴 변 **6000px** 에서 멈춘다 · JPEG 품질 0.85 · 인코딩한 결과가 **6,000,000자(base64) 를 넘으면** 품질 0.7 → 그래도 넘으면 0.8배 축소를 **최대 2번** 다시 시도한다 | `ocrImageOf`(앱) | 20-14 에서 이유 · 계산. 서버 요청 상한 `MAX_IMAGE_CHARS` 9,000,000자의 **2/3** 를 앱 쪽 목표로 두어 늘 상한 밑에 든다 · `llm-inferred` — 사용자 확인 항목(20-19 ②) |
| **결제 시각 읽기** (F-8 · pc-130) | CLOVA `paymentInfo.time` 의 정리된 값(`formatted` 의 시 `hour` · 분 `minute`)을 **영수증 날짜와 합쳐** 한국 시각 `YYYY-MM-DDTHH:mm`(`at`). **시와 분이 모두 있고 0~23 · 0~59 의 정수이며 두 값 각각 확신도가 0.8 이상**일 때만 「읽음」. 아니면 「못 읽음」 — 서버가 `at` 을 보내지 않고 날짜만(`date`) 보낸다 | 서버 함수 `receipt-ocr` → 앱 | 확신도 기준 **0.8 은 흐린 줄 기준과 같은 상수 한 곳**(위 첫 행) · `llm-inferred`. 시각에는 「글자 ≠ 정리된 값」 판정을 쓰지 않는다(「오후 6:45」 → 18:45 처럼 읽는 글과 정리된 값이 원래 다르다). **영수증 날짜가 없으면 시각만 읽혀도 쓰지 않는다**(flows 네 경우 표) |

### 20-2. 세 상태 한 짜임 — `error-connection` · `limit-reached` · `login-required`
세 상태는 **한 짜임**이다(13-12 「빈 · 오류 상태 짜임」 = 영수증 `error` 와 같은 틀): 상단 바(뒤로 + `nav-title`, 13-14) → `ContentPlaceholder` 가운데 세로 정렬 = **그림**(20-3) → **제목**(핵심 안내 한 문구) `Text t5Bold` `--seed-color-fg-neutral` → **본문** `Text t4Regular` `--seed-color-fg-neutral-muted`(문장마다 한 줄 · `text-wrap: balance` · `word-break: keep-all`, 말줄임 없음 · 3절 — **`error-connection` · `limit-reached` 만, `login-required` 는 제목 한 문구뿐**) → 하단 바. 그림 ↔ 제목 · 제목 ↔ 본문 간격은 `error` 와 같다(새 값 없음). 달라지는 것은 **그림 · 문구 · 하단 바**뿐이고 목적(무엇이 됐는지 → 지금 할 일)이 한눈에 읽힌다.
| 상태 | 제목 · 본문 (문구는 ux-writer) | 하단 바 | 주/보조 |
|---|---|---|---|
| **`error-connection`** | 제목 = 읽지 못했다 + **사진은 그대로**(사진 탓이 아님) · 본문 = 이유별 키 `error-body-offline` · `error-body-server` · `error-body-timeout` · `error-body-rate-limited`(모두 「사진은 그대로예요.」로 시작, 제목은 기존 키 `error-title` 「영수증을 읽지 못했어요」 하나 — 같은 자리에서 문구만 갈린다, 13-16 ④ 와 같은 방식). `rate-limited` 는 본문에 남은 시간(20-1 표시 규칙) | 고지 `receipt-ocr-notice`(12-4 `Callout tone=neutral` · 글자 보조색(20-20 ①), **본문 `error-body` 아래 `--seed-dimension-x3` · 하단 바 밖** — **사진이 다시 나가므로** 단추를 누르기 전에 읽히는 본문에 둔다 · F-8 수정 라운드에서 다른 상태도 이 모양으로 맞춤, 20-20) → **`retry-read` = `ActionButton variant=brandSolid size=large`** 전폭(`--seed-dimension-x13`) · **보조 버튼 없음**(「다시 찍기」 · 「사진에서 고르기」를 두지 않는다 — 사진을 다시 고르지 않는 길이고, `error` 와 단추가 갈려야 사진 탓으로 읽히지 않는다) | single · 채운 버튼 하나. rate-limited 에서도 **막지 않는다**(`disabled` 없음 — 눌러도 서버를 부르지 않고 남은 시간만 새로 보인다, pc-107) |
| **`limit-reached`** | 제목 `limit-reached-note` = 무엇이 됐는지(이번 달 읽기를 다 썼다 · **서비스 전체 몫이라 사용자 탓이 아니다**) · 본문 `limit-reached-reset` = 언제 다시 되는지(다음 달 1일부터) + 지금 할 일(메뉴는 직접 적을 수 있다). 남은 건수 · 게이지 · 「n/300」 · 진행 막대를 **두지 않는다** | **`add-menu-by-hand` = `brandSolid large`** 전폭 하나. **다시 시도 단추 없음 · 고지 줄 없음**(사진이 나가지 않는다) · 「사진에서 고르기」 없음 | single. 막다른 길 없음: 방문 상세에서 온 길이면 그 방문 고치기, 기록함에서 온 길이면 붙일 방문 시트(20-8) |
| **`login-required`** | 제목 `login-required-note` = 영수증 읽기는 로그인하면 쓸 수 있다 · **본문 줄은 없다**(한 문구가 전부 — 지금 되는 일은 아래 보조 단추 「메뉴 직접 적기」가 말한다 · 새 키를 만들지 않는다). 읽는 도중 로그인이 풀린 갈래(픽스처 `session-expired`)는 제목 자리가 `login-required-expired-note` 로 갈린다(**같은 짜임 · 같은 자리**, 사진을 다시 골라야 함을 함께 말함 · pc-126) | 위 **`login-for-receipt` = `brandSolid large`** 전폭(주) · 아래 **`add-menu-by-hand` = `neutralOutline medium`**(간격 `--seed-dimension-x2` — 13-16 ① 의 error 두 줄 바와 같은 짜임). **찍기 · 고르기 버튼이 서지 않는다**(사진을 고른 뒤 막히지 않게). 두 줄 바이므로 13-14 ⑥ 25% 상한을 따른다 | single(주 `login-for-receipt`). `login-for-receipt` 는 **카카오 노랑이 아니라 `brandSolid`** — 카카오 심볼 없는 카카오색 버튼은 공급자 가이드 위반이라 노랑 · 심볼을 쓰지 않는다. 공식 카카오 버튼은 누르면 열리는 로그인 시트(17-1)가 가진다 |
- 하단 바 위치 · 높이 · 윗선 · 아래 여백은 모든 단독 주 행동과 같은 자리(13-12 「단독 주 행동 자리」 · 7절 rv-24). 채운 버튼은 상태마다 하나(7절).
- **`default` 에 더하는 줄 `for-visit-hidden-note`**(방문 상세 길에서 로그인했고 그 방문이 지금 보관함에 없을 때만, pc-120): `Callout tone=neutral`(12-4 모양 · 아이콘 · 닫기 없음), **본문 맨 위**(상단 바 아래 `--seed-dimension-x3`, `pick-area` 위, 아래와 `--seed-dimension-x3`)에 `t3Regular` `--seed-color-fg-neutral` 한두 줄. 하단 두 버튼 · `receipt-ocr-notice` 는 그대로(13-16 ①). 이때는 `attach-target` 줄이 없다.
- **세 상태 공통**: 초점은 제목이 아니라 주 행동 버튼에 둔다(사진 고르기 전이라 읽을 것이 이 한 장뿐). 상태가 바뀔 때 제목 · 본문은 `role=status` · `aria-live=polite` 로 한 번 읽힌다(13-16 ⑤). 뒤로 가기는 계약대로(receipt.default 또는 진입 지점).

### 20-3. 상태 그림 셋 — 기존 receipt 그림 체계와 같은 결 (14-1 스타일 · 14-3 「뜻이 다르면 다른 파일」)
> 만드는 쪽 2D = Claude(SVG). 위치 `public/assets/2d-graphic/illustrations/`, viewBox `0 0 240 180`, 이름 `{화면}-{용도}-{설명}.svg`. 선 윤곽 3(`--op-ink`) · 안쪽 2.5 · 보조 2(`--op-line`), 면 `--op-paper` · `--op-paper-weak`, 바닥 그림자 타원(14-1), 점선 · ✕ · 반짝이 · 자물쇠 금지, 브랜드 점은 **세 그림 모두 없음**(오류 · 막힘 · 안내 그림 — 14-1). 접근성은 14-1 그대로(`<title>` · `role="img"` · `aria-label` 한글 한 문장), 움직임 없음. 기존 영수증 그림(`receipt-a.svg` · `receipt-loading-scan-line.svg` · `receipt-error-crumpled-receipt.svg`)과 **같은 영수증 도형**(윗부분 톱니 · 글자 줄 `--op-line`)을 쓴다.
| 상태 | 그림이 말할 뜻 | 파일 | 그림 내용 | 쓰지 않는 것 |
|---|---|---|---|---|
| `error-connection` | 영수증(사진)은 **멀쩡한데** 읽는 길이 끊겼다 | `receipt-error-connection-receipt-signal.svg` (신설) | **구겨지지 않은** 온전한 영수증 한 장 + 오른쪽 위 끊긴 신호 호 3개(따로 나눈 짧은 실선 호 — `map-error-torn-map-signal.svg` 와 같은 문법) | 구겨진 영수증 · 번진 글자 줄 · 물음표(그건 `error` 「못 읽음 · 사진 탓」 그림 15b 의 뜻) · ✕ |
| `limit-reached` | 이번 달 몫을 **다 썼다**(막힘이 아니라 다음 달에 다시) | `receipt-limit-reached-spool-calendar.svg` (신설) | 끝까지 풀려 **빈 심지만 남은 영수증 두루마리** 옆에 달력 한 장(위 고리 둘 · 칸 선은 옅은 실선, **글자 · 숫자 없음**), 달력 모서리가 살짝 넘어가려는 장면 | 자물쇠 · 게이지 · 숫자 · 「0」 · 경고 삼각형(막힘 · 내 탓으로 읽힘, 남은 건수 표시 금지와 같은 이유) |
| `login-required` | 로그인하면 쓸 수 있다(**지금 막힌 것이 아니라 열쇠가 계정에 있다**) | `receipt-login-required-receipt-account.svg` (신설) | 영수증 한 장 옆에 계정 얼굴(단순 원 2개 — `login-migrate-browser-to-account.svg` 와 같은 문법)이 서고 둘 사이 짧은 실선 화살표 하나 | 자물쇠 · 열쇠 · 카카오 심볼 · 노랑(공급자 자산은 로그인 시트만) |
- 세 그림은 서로 · `error`(15b) · `default` 의 `receipt-a.svg` 와 **다른 파일**이다. 코드의 `image` 값을 위 파일로 바꾼다. 그림 표시 폭 `--seed-dimension-x16` × 3.5(14-1) · 가운데. 한 화면의 도장 한도(화면당 2)는 그림에 점이 없어 영향 없다.

### 20-4. 읽는 중이 길어질 때 — `loading-slow-note` (같은 상태, 새 상태 아님)
- **자리**: loading 의 세로 쌓임(사진 + 스캔선 → `loading-text` → `leave-button` 「그만두기」) 중 **`loading-text` 바로 아래 `--seed-dimension-x2`**, `leave-button` 위. `Text t3Regular` `--seed-color-fg-neutral-muted` 가운데 · 한두 줄(`balance` · `keep-all`) · 눌리지 않는 정보라 밑줄 · 눌림 면 없음(ui-detail:H). `role=status` · `aria-live=polite` 로 나타날 때 한 번 읽힌다.
- **밀림 없음(ui-detail:G · I)**: 안내 자리(두 줄 높이)를 **처음부터 비워 둔다**(`visibility: hidden` 이 아니라 높이만 확보한 빈 칸) — 6초에 나타나도 사진 · 진행 선 · `loading-text` · `leave-button` 의 `y` 가 바뀌지 않는다. 나타남은 투명도 0 → 1 `--seed-duration-d3` · `--seed-timing-function-easing`(6-3), 움직임 줄이기에서는 즉시(6-14).
- **「그만두기」는 그대로**(`ActionButton variant=ghost size=medium`, 눌림 `--seed-dimension-x12`) — 안내가 나타나도 주 행동이 생기지 않는다(주 행동 없음 상태). 진행 표시 · 단추를 더하지 않는다. 25초가 넘으면 error-connection(`timeout`)으로 바꿔치기(6-4 ③ d3 크로스페이드).

### 20-5. 결과 안 모양 — 흐린 줄 · 합계 · 합계만 · 원래 합계 (result · result-for-visit · result-row-edit)
> 새 상태는 없다. 아래는 모두 기존 모양(13-11 표 · 12-4 안내 상자 · Badge)의 재사용이다.
| 요소 | 규칙 | 근거 |
|---|---|---|
| **흐린 줄** (`low`) | 13-11 「흐린 줄」 그대로: 이름 아래 글자 배지 `low-confidence-badge`(SEED `Badge variant=weak tone=neutral size=medium` 「흐림」). **이유(확신도 낮음 · 글자와 값이 다름 · 수량 × 단가 ≠ 가격)가 달라도 모양은 하나** — 이유별 색 · 아이콘 · 배지를 나누지 않는다(사용자가 알아야 할 것은 「이 줄을 보고 고치세요」 하나). **색만으로 구분하지 않는다**(글자 배지가 항상 있다 — 위험 · 경고 색 면 없음, 13-2 · 7절 `Callout` 규칙과 같은 팔레트). 보이는 값은 **정리된 값**이고 앱이 값을 맞게 추정해 바꾸지 않는다 | Q-067 · usability:정확성 · pc-125 |
| 흐린 줄 · 흐리지 않은 줄을 누를 때 | **모든 줄이 눌려서 고쳐진다**(줄 전체가 눌림 영역 높이 `--seed-dimension-x12` 이상, 눌림 신호는 13-8 줄 눌림과 같다). **흐린 줄은 표시(배지)만 다르다** — 누르는 방식 · 고치기 짜임은 같다. 흐리지 않은 줄에 배지를 달지 않는다 | pc-125 · usability:일관성 |
| 줄 위 요약 | `low-confidence-summary`(`t4Bold` 먹) + 힌트(`low-confidence-hint` · `row-edit-hint` `t3Regular` muted)는 지금 그대로. 흐린 줄이 0이면 두지 않는다 | Q-067 |
| **`no-rows-note`** (메뉴 0줄 · 합계만) | 줄 자리에 `Callout tone=neutral`(12-4) 한 상자 `t3Regular`~`t4Regular` 한두 줄 — **표 머리 · 빈 줄을 그리지 않는다**(빈 표 머리만 남지 않음). 그 아래 합계만 보이고(합계 줄 `t5Bold`, 13-11) 하단 주 행동은 그대로 `attach-receipt`. 안내가 「합계만 붙고 메뉴는 방문 상세에서 적는다」 취지를 말한다 | pc-121 · F5-f |
| **`total-check-note`** (줄 합 ≠ 영수증 합계) | 합계 줄에 **흐림 배지**(`low-confidence-badge` 같은 모양)를 달고 줄 **바로 아래 `--seed-dimension-x3`** 에 `Callout tone=neutral` 안내 한 상자(`t3Regular` `--seed-color-fg-neutral`, 최대 **세 줄**). 영수증 합계 · 줄 합 · 「붙이면 메뉴 합이 저장돼요」 **세 가지를 함께** 말하고 어느 쪽도 숨기지 않는다. 금액은 읽기 화면과 같은 쉼표 + 「원」 꼴, `tabular-nums` · 한 금액이 줄 끝에서 둘로 쪼개지지 않게 `white-space: nowrap`(G). 합계 줄 오른쪽 끝 = 단가 열 오른쪽 끝(13-11 「합계 정렬」, × 자리 `--seed-dimension-x12` 비움) | pc-121 · usability:정확성 · ui-detail:I |
| **`original-total-note`** (붙인 뒤 방문 상세 · 메뉴 0줄 방문에 붙였을 때) | **13-11 「원래 합계 보조 줄」(rv-q40 `edit-total-original-note`)과 같은 모양 · 같은 자리**: 합계 칸 아래 `Text t3Regular` `--seed-color-fg-neutral-muted` 한 줄 「원래 합계 18,000원」 취지(쉼표 + 「원」 · tabular), 취소선 · 색 강조 · 경고 아이콘 없음. 같으면 두지 않고, 원래 합계가 없으면 보조 줄도 확인 창도 없다. 되돌리기(13-4)는 원래 합계도 함께 되돌린다 | pc-129 · rv-q40 |
| 날짜 줄 | 읽은 날짜가 있을 때만 보인다. 못 읽으면 줄 자체가 없다 — 빈 자리 · 값 없음 표시 · 빈 칸 높이를 두지 않는다 | F3-h 5 · 3절 |

### 20-6. 이름 입력 `row-edit-name` · 오류 `row-edit-name-error` (result-row-edit — 방문 상세 `editing-invalid` 와 같게)
| 항목 | 규칙 |
|---|---|
| 자리 · 짜임 | 고치는 줄(`ReceiptTable` edit 모드 · 13-11)에서 이름이 **읽기 글자 `t4Bold` 에서 입력 칸으로 바뀐다** — **선 · 초점 · 오류 모양과 모서리는** 방문 상세 고치기의 메뉴 이름 칸과 같다(선 `--seed-color-stroke-neutral-weak` = `--op-ink-subtle`(방문 상세 `TextField` 와 같은 값 · 13-11) · 초점 안쪽 2px 먹 · 오류 2px 위험색 — 13-11). **크기는 다르다(pg-03 실측)**: 방문 상세 SEED `TextField`(size large)는 높이 52 · 글 시작이 칸 왼쪽에서 16, 영수증 줄 칸(`.cell-input`)은 높이 `--seed-dimension-x12`=48 · 안쪽 `--seed-dimension-x2`+선 1=9. 다르게 두는 이유: 영수증 칸은 표 줄 안(이름 칸 한 줄 + 수량 · 단가 칸 한 줄)이라 360 에서 수량 40 · 단가 96 의 좁은 폭에 맞춰야 하고, 안쪽 여백(9)을 16 으로 키우면 수량 · 단가 글자 자리가 모자라며 칸 높이를 52 로 키우면 줄 목록이 길어진다. 이름 칸은 폭이 넉넉해 52 · 16 으로 맞출 수 있으나 같은 줄의 다른 칸과 높이가 갈리는 것이 더 이질적이라 이번에는 48 로 둔다. 눌림 영역은 둘 다 44 이상(13-6). 크기까지 맞출지는 사용자 판단 후보(맞추면 prototype-builder — 이번 범위는 글 정정). 칸 모서리 · 선 · 글자는 같다(모서리 `--seed-radius-r3` · 선 `--seed-color-stroke-neutral-weak`(= `--op-ink-subtle`, 위 문장과 같다) · 글자 `t4Regular` `--seed-color-fg-neutral`, 13-8 입력 칸). 줄 안 순서: **이름 칸이 맨 위 한 줄 전폭**, 그 아래 한 줄에 수량 · 단가 칸(기존 열 폭 그대로) — **360 에서 한 줄에 셋을 욱여넣지 않아** 칸이 밀리거나 잘리지 않는다(13-7). 줄 지우기 `×`(눌림 `--seed-dimension-x12`)는 **고치는 중인 줄에는 흐림과 관계없이** 선다(이름을 비운 줄도 지울 길이 있어야 한다 — 계약 pc-122 「줄 지우기는 그대로」). 이름 칸 접근성 이름은 `row-edit-name-label` |
| 오류 (이름이 빔) | 13-11 「오류」와 **같은 모양**: 칸 선 `--seed-color-stroke-critical-solid`(13-2) + 칸 아래 `--seed-dimension-x1` 에 `row-edit-name-error` `t3Regular` `--seed-color-fg-critical`. **붙이기(`attach-receipt`)를 누를 때** 보이고(입력 중에는 보이지 않는다) 그 줄로 스크롤 · 초점이 옮겨 간다(하단 바 높이만큼 위에서 멈춤, 13-7). 붙지 않는다. 오류 줄이 둘 이상이어도 새 요약 줄을 만들지 않는다 — 첫 오류 줄로만 옮겨 간다(영수증 표는 방문 상세 고치기와 달리 줄 수가 적다) |
| 고치면 사라짐 | 이름에 글자가 들어오는 순간 오류 선 · 문구가 사라진다(투명도 `--seed-duration-d3`, 13-11 Q2-032 와 같다) — 붙이기를 다시 누를 때까지 남아 있지 않는다 |
| 접근성 | 오류 문구는 칸과 `aria-describedby` 로 묶이고 칸은 `aria-invalid`. 색 하나로만 알리지 않는다(문구가 함께 있다 — 13-2) |

### 20-7. 알림 창 둘 — `total-only-dialog` · `original-total-dialog` (13-1 확인 창 한 규칙)
> 둘 다 `ContentDialog` + `confirm-dialog` 클래스(13-1 구현 방법 ①②③ 그대로), 제목 `t5Bold` · 설명 `t4Regular` muted, 제목 ↔ 설명 `--seed-dimension-x2` · 설명 ↔ 첫 버튼 `--seed-dimension-x4`, `text-wrap: balance` · `keep-all`. 닫기 · 어둠 누르기 · `Esc` = 닫기(붙이지 않는다). 겹침 id 는 `total-only-dialog` · `original-total-dialog`.
| 창 | 선택지 · 모양 | 규칙 |
|---|---|---|
| **`total-only-dialog`** (합계만 읽힌 영수증을 메뉴 줄이 있는 방문에 붙이려 할 때) | **선택지 둘 · 가로 두 칸 같은 너비**(13-1 「배치」): **왼쪽 안전 = `total-only-cancel` `neutralOutline large`**(닫기) · **오른쪽 = 이 창이 묻는 행동 `total-only-edit` `brandSolid large`**(메뉴 직접 적기 — 그 방문의 고치기, 주 갈래). `criticalSolid` 를 쓰지 않는다(기록을 지우지 않는다). 제목 `total-only-title` · 설명 `total-only-body`(합계는 메뉴 줄이 있어 쓰지 않는다는 취지) | 한 칸 라벨 **공백 제외 7자 이내**(13-1) |
| **`original-total-dialog`** (붙일 방문이 메뉴 0줄 · 원래 합계만 있고 저장값이 원래 합계와 다를 때) | **선택지 셋 · 세로**(13-1 「선택지 셋」 — `replace-confirm` · `total-mismatch-confirm` 에 이어 **세 번째 창**): 위 → 아래 = 「기록을 덜 바꾸는 실행」 **`original-total-keep` `brandSolid`**(원래 합계 유지하고 붙이기 — 메뉴 줄만 붙고 합계는 원래 값) → 「더 바꾸는 실행」 **`original-total-replace` `neutralOutline`**(합계를 바꾸고 붙이기) → 「안전 행동」 **`original-total-cancel` `ghost`**(닫기, 맨 아래). 칸 사이 `--seed-dimension-x2` · 칸 높이 `large`(`--seed-dimension-x13`) · 전폭 · 채운 버튼은 창 안에 하나(맨 위). `criticalSolid` 없음(원래 합계는 바뀌어도 방문은 남고, 되돌리기가 있다) | 라벨 한 줄 **공백 제외 10자 이내** · 같으면 이 창은 뜨지 않는다(13-11 `total-mismatch-confirm` 과 같은 순서 규칙) |
- 두 창은 열린 동안 결과 토스트 · 하단 바가 딤 뒤로 가려지는 13-1 「겹침」 규칙 그대로다.

### 20-8. 겹침 둘 · 로그인 돌아옴
- **`visit-picker`**(limit-reached · login-required 의 `add-menu-by-hand` → 붙일 방문 시트): 13-12 「붙일 방문 고르기 시트」 **그대로**(`BottomSheet`, 방문 행 최대 4개 · 끝 「새 방문 만들기」 `visit-picker-new`). **다른 점 하나**: 영수증 날짜를 모르므로 맨 위 기본 후보 표시 `visit-picker-nearest`(「가까운 날짜」 배지)가 **없다**. **시트 제목**: 영수증을 읽지 않은 길이라 기존 `visit-picker-title`(「어느 방문에 붙일까요」) 대신 `visit-picker-title-manual`(「메뉴를 적을 방문을 골라 주세요」, receipt.limit-reached · receipt.login-required 아래 키)을 쓴다(f5-03). 새 방문 줄로 만드는 방문의 일시는 지금 시각(20-1) · 방문은 고치기를 저장할 때 만들어지고 아무것도 적지 않고 나가면 남지 않는다(확인 창 없음 — 13-1 의 「leave-confirm」을 쓰지 않는 예외, pc-124).
- **`login-sheet`**(login-required → `login-for-receipt`): 17-5 의 로그인 시트(`BottomSheet`)가 receipt `login-required` **위에** 올라온다(모달 라우트 — 뒤 영수증 화면을 다시 불러오지 않고 상단 바가 그대로 선다, 6-5). 시트 모양 · 상태 8개는 17-5 그대로이고 **영수증이라서 달라지는 것은 하나뿐**: `migrate-done` 의 주 행동 `finish-migrate` 이름이 `finish-migrate-receipt`(「영수증 계속」 취지) 로 바뀌고 그 버튼 한 개만 영수증으로 간다. 시트 높이 · 간격 · 약관 문장(13-3 pe-01)은 바뀌지 않는다. 시트를 닫으면(취소 · 오류 포함) login-required 로 돌아온다.
- **로그인이 끝난 뒤**: 영수증은 default(또는 한도를 기억 중이면 limit-reached)로 **replace**(6-4 ③ d3 크로스페이드)되어 뒤로 가기가 login-required 로 가지 않는다(pc-119 · pc-128).

### 20-9. 모션 (6절 기존 토큰만 · 새 시간 단계 없음)
| 동작 | 값 | 근거 |
|---|---|---|
| loading ↔ error-connection · limit-reached · login-required (서로 바꿔치기) | d3 150ms · `easing` 크로스페이드 | 6-4 ③ |
| `loading-slow-note` 나타남 | 투명도 d3 · `easing` · 다른 요소 이동 없음 | 20-4 · 6-3 |
| `for-visit-hidden-note` · 안내 상자 나타남 | 화면 첫 그림에 함께(별도 모션 없음) | 12-4 |
| 알림 창 둘 · 시트 둘 · 로그인 시트 | 6-5 표 그대로(확인 창 열림 d4 · 닫힘 d2 / 시트 열림 d6 · 닫힘 d4) | 6-5 |
| 이름 오류 선 · 문구 사라짐 | 투명도 d3 | 13-11 Q2-032 |
| 새로 쓰는 그림 셋 | 움직임 없음(정지 그림) | 14-1 |
- 움직임 줄이기(6-14)는 위 모두 투명도 d2 또는 즉시.

### 20-10. 확인(measure) 항목 (구현 뒤 `design/04-build/evidence/` · 390 · 360 둘 다)
ⓐ 세 상태: 하단 단독 주 행동 높이 `--seed-dimension-x13`(52) · 채운 버튼 하나 · `error-connection` 에 보조 버튼 0 · `limit-reached` 에 다시 시도 · 남은 건수 표시 0 · `login-required` 에 찍기 · 고르기 버튼 0 · 보조 `add-menu-by-hand` 눌림 높이 ≥ 48 · 그림 폭 224 · 제목 · 본문 줄 끝 한 낱말 아님 · 가로 스크롤 0. ⓑ `loading-slow-note`: 나타나기 전 · 후 사진 · `loading-text` · `leave-button` 의 `y` 변화 0 · `leave-button` 눌림 ≥ 48 · 두 줄 높이 자리 확보. ⓒ 흐린 줄 세 가지(확신도 · 글자≠값 · 수량×단가≠가격) 모두 같은 배지 모양 · 흐린 줄 · 흐리지 않은 줄 눌림 높이 ≥ 48 · 360 에서 줄 밀림 0. ⓓ `total-check-note` 세 줄 이내 · 두 금액이 줄 끝에서 쪼개지지 않음 · 합계 오른쪽 끝 = 단가 열 오른쪽 끝. ⓔ `row-edit-name`: 이름 칸 높이 ≥ 48 · 360 에서 칸 폭 안 · 수량 · 단가 칸과 겹침 0 · `edit-name-empty` 에서 오류 선 색 = `--seed-color-stroke-critical-solid` · 오류 문구 대비 ≥ 4.5:1 · 그 줄로 스크롤. ⓕ 알림 창 둘: `total-only-dialog` 두 버튼 `y` · `width` 같음 · `original-total-dialog` 세 버튼 `x` · `width` 같고 `y` 만 다름 · 모서리 `--seed-radius-r1` · 설명 아래 ↔ 첫 버튼 윗면 16. ⓖ `for-visit-hidden-note` 가 서면 `attach-target` 가 없고 두 버튼은 그대로. ⓗ 시트 둘: `visit-picker-nearest` 0 · 새 방문 줄 있음.

### 20-11. ux-writer 에게 넘길 문구 제약 (글자 수는 공백 제외 · 한 줄 = 390 기준)
| 키 | 제약 |
|---|---|
| `error-connection` 제목(`error-title`) · 본문(`error-body-offline` · `-server` · `-timeout` · `-rate-limited`) | 제목 한 줄 · 본문 첫 문장은 「사진은 그대로예요.」(사진 탓이 아님) · 본문 한 문장 더 · rate-limited 는 **남은 시간 값** 자리(`{wait}` 초/분) · 사과 문구 없음 · 이유별 4갈래 문구만 다르다 |
| `retry-read` | **7자 이내**(「다시 읽기」) · 한 줄 |
| `limit-reached-note` | 한 문구 · 두 줄 이내 · **서비스 전체 몫 · 사용자 탓 아님** · 「n건」 · 「0」 · 남은 건수 숫자 금지 |
| `limit-reached-reset` | 한 문장 · 「다음 달 1일부터」 취지 + 「메뉴는 직접 적을 수 있어요」 취지 |
| `add-menu-by-hand` | **7자 이내**(「메뉴 직접 적기」 6자) · 한 줄 · 두 상태(limit-reached · login-required)에서 같은 이름 |
| `login-required-note` · `login-required-expired-note` | 제목 **한 문장 · 두 줄 이내**(이것 한 문구가 전부 — 본문 줄 없음 · 「영수증 읽기는 로그인하면 쓸 수 있어요」 취지: 로그인해야 쓸 수 있는 것은 영수증 읽기뿐이고 직접 적기는 보조 단추가 말한다) · expired 는 **다시 로그인한 뒤 사진을 다시 골라야 한다**까지 말한다 |
| `login-for-receipt` | **10자 이내** · 「카카오」 단어는 써도 되나 노랑 · 심볼 버튼처럼 읽히지 않게(채운 `brandSolid`) |
| `loading-slow-note` | 한두 줄 · 「조금 더 걸려요」 취지 · 사진이 나갔다는 말 반복 없음 |
| `for-visit-hidden-note` | 두 줄 이내 · 「그 방문은 로그인 전 기록에 있어요」 취지 + 붙일 방문을 고른다는 한 마디 |
| `no-rows-note` | 두 줄 이내 · 합계만 붙고 메뉴는 방문 상세에서 적는다 |
| `total-check-note` | **세 줄 이내(360)** · 영수증 합계 `{receipt}` · 메뉴 합 `{sum}` · 「붙이면 메뉴 합이 저장돼요」 세 가지가 모두 들어간다 · 어느 쪽이 맞다고 단정하지 않는다 |
| `row-edit-name-label` · `row-edit-name-error` | 라벨 한 줄 · 오류 한 줄(「메뉴 이름을 적어 주세요」 취지 · 방문 상세 editing-invalid 의 이름 오류 문구와 **같은 말**을 쓴다) |
| `total-only-title` · `total-only-body` | 제목 두 줄 이내 · 설명 두 문장 이내(합계는 메뉴 줄이 있어 쓰지 않는다 → 메뉴를 직접 적을 수 있다) |
| `total-only-edit` · `total-only-cancel` | 각 **7자 이내**(가로 두 칸) · 「닫기」 |
| `original-total-title` · `original-total-body` | 제목 두 줄 이내 · 설명 **원래 합계 `{original}` · 영수증으로 저장될 값 `{saved}`** 가 함께 보이게 · 두 문장 이내 |
| `original-total-keep` · `original-total-replace` · `original-total-cancel` | 각 **10자 이내**(세로 세 버튼) · 한 줄 · keep(가장 위, 합계가 안 바뀜) · replace · 「닫기」 취지 |
| `original-total-note` | 한 줄 · 「원래 합계 `{amount}`」 취지(13-11 `edit-total-original-note` 와 같은 말) |
| `finish-migrate-receipt` | **10자 이내**(「영수증 계속」 취지) |
- 공통: 해요체 · 쉬운 말 · 숫자는 쉼표 + 「원」 · 사과 · 느낌표 · 이모지 없음. 문구는 모두 content 키로만 쓴다.

### 20-12. 사용자 확인이 필요한 값 · 변경 기록 (rules-builder 2026-11-26)
| # | 내용 | 메모 |
|---|---|---|
| ① | 흐림 확신도 기준 **0.8** · 느린 안내 **6초** · 읽기 기다림 **25초**(서버 20초) · 한 기기 요청 수 **60초 5회** | 모두 `llm-inferred` — 실제 영수증 10장 시험(F-6)에서 조정해도 이 표의 한 곳만 고친다 |
| ② | 새 상태 그림 셋(20-3) 제작 | 파일은 아직 없다 — 그림 담당이 14-1 기준으로 만든다(규칙 파일에서는 만들지 않는다) |

**변경 기록**
| 위치 | 바뀐 내용 |
|---|---|
| 20 신설 | 값 · 세 상태 짜임 · 그림 셋 · 느린 읽기 안내 · 결과 안 모양 · 이름 입력 · 알림 창 둘 · 겹침 · 모션 · 확인 · 문구 제약 |
| 13-1 | 선택지 셋 창이 셋(`original-total-dialog` 추가) · 알림 창 `total-only-dialog` 두 칸(20-7) 참조 한 줄 |
| 13-3 · 13-6 · 17-1 (pe-06) | 동의 문장 링크 누름 칸 예외 한 줄씩(규칙 글 정리 — 화면 변경 없음) |
| 13-11 | 「흐린 줄」 행에 20-5 참조(모든 줄이 눌려 고쳐진다 · 흐림 이유는 한 모양) |
| seed-map.json | receipt `error-connection` · `limit-reached` · `login-required` 신설 · `loading` · `default` · `result` · `result-for-visit` · `result-row-edit` 요소 추가 · login `migrate-done` 에 `finish-migrate-receipt` · 흐림 배지 tone `neutral` 로 정정 |
| custom-registry.json | `ReceiptTable` 에 이름 입력(edit) · 모든 줄 눌림 · usedIn 보강 (새 Custom 없음) |
| visual-spec.json | receipt rhythm · uncataloged 추가 · login rhythm 한 줄 |

### 20-13. F-8 영수증 속 식당 → 식당 후보 — 검색어 · 주소 판정 규칙 (구현은 이 규칙을 **한 함수 한 곳**에 둔다 · 앱 · 가짜 응답이 같은 함수를 쓴다)
> 목적: 영수증에서 읽은 식당 이름 + 주소로 카카오 장소 검색(기존 `place-search` · 음식점 + 카페)을 해 **주소가 맞는 한 곳**만 후보로 낸다. 틀린 후보를 내는 것이 후보를 못 내는 것보다 나쁘다(사용자가 눌러 확인해도 체인 지점이 섞이면 틀린 식당이 기록된다) — 그래서 **애매하면 후보 없음**이다. 근거: usability:정확성 · usability:사용자 주도권 · `prd`(stage4-ocr-plan F-8) · `llm-inferred`(정규화 세부).
> 개인정보: 식당 이름 · 주소는 **검색 요청에만** 쓰고 저장 · 로그 · 서버 보관을 하지 않는다. 전화번호 · 사업자번호 · 카드 · 적립 번호는 검색어 · 판정 어디에도 쓰지 않는다. 식당이 이미 정해진 방문에는 검색하지 않는다(flows F3-j 범위 규칙).

**① 검색어(식당 이름) 정리 — 앞에서부터 차례로**
| 순서 | 하는 일 | 예 |
|---|---|---|
| 1 | 앞뒤 공백 제거 · 전각 → 반각 · 연속 공백 한 칸 | 「　스타벅스  천호점 」 → 「스타벅스 천호점」 |
| 2 | **괄호와 그 안의 글자 제거** — `( )` · `[ ]` · `< >` | 「홍길동식당(본점)」 → 「홍길동식당」 |
| 3 | **법인 표기 제거** — `(주)` · `㈜` · `주식회사` · `(유)` · `유한회사` · `(사)` · `(합)` | 「(주)커피빈코리아 천호점」 → 「커피빈코리아 천호점」 |
| 4 | 장식 · 기호 제거 — `* # ★ ☆ ● ■ ~ _` · 맨 앞뒤의 `. - ·` | 「★맛있는집★」 → 「맛있는집」 |
| 5 | 전화번호 · 긴 숫자 꼴(숫자 4자 이상 연속 또는 `숫자-숫자-숫자`) 제거 | 「오공김밥 02-123-4567」 → 「오공김밥」 |
| 6 | 정리한 길이가 **2자 미만이면 검색하지 않는다**(후보 없음) · **30자를 넘으면** 앞 30자만 쓴다 | 18-1 의 최소 글자와 같은 취지 |
- 이렇게 얻은 것이 **1차 검색어**다.
- **2차 검색어**(1차에서 주소가 맞는 곳이 **0곳**일 때만): 1차 검색어의 **마지막 낱말이 지점명**(낱말 끝이 `점` · `지점` · `역점`이고 앞에 낱말이 하나 이상 남음)이면 그 낱말을 뺀 것. 남은 글자가 2자 미만이거나 1차와 같으면 2차는 없다. 예: 「스타벅스 천호점」 → 「스타벅스」. 2차는 지점을 가리는 힘이 약하므로 **주소 판정이 그 몫을 한다**(아래 ②).
- 검색 호출 시 `place-search` 의 이름 검색 모드와 같은 요청을 쓴다(음식점 + 카페). 반경 · 좌표를 붙이지 않는다(영수증 속 식당는 지금 서 있는 곳과 관계없다).

**② 주소 일치 판정 — 영수증 주소 `R` 과 카카오 결과 `K` 를 아래 한 방법으로 비교한다**
| 단계 | 규칙 |
|---|---|
| R 정리 | 전각 → 반각 · `~ – —` → `-` · **괄호와 그 안의 글자 제거**(「(방이동)」) · **층 · 호 · 동 꼬리 제거**(`지하?\d*층` · `B\d+` · `\d+호` · 건물번호 뒤의 `\d+동`) · 도로명과 번호 사이 공백 제거 · 「`로`/`길` 뒤에 붙은 `숫자번길` · `숫자길`」은 도로명의 일부로 붙여 쓴다(「올림픽로 34길 12」 → 도로명 `올림픽로34길`, 번호 `12`) |
| **도로명 키** | R 정리본에서 첫 번째 `{도로명}{번호}` 를 뽑는다: 도로명 = 끝이 `로` · `길` 인 낱말(숫자길 포함), 번호 = `본번` 또는 `본번-부번`. 예: 「서울 천호대로 549」 → (`천호대로`, `549`) · 시 · 구가 없어도 된다(약식이 흔하다) |
| K 의 키 | K 의 **`road_address_name`**(도로명 주소)에서 같은 방법으로 뽑는다. `road_address_name` 이 비어 있으면 K 는 도로명 비교를 **통과하지 못한다**(지번을 도로명으로 바꿔 짐작하지 않는다) |
| **일치** | 도로명이 **글자 그대로 같고** 번호가 **본번 · 부번까지 그대로 같을 때** — 549 와 549-1 은 **다르다** · 앞부분 일치(prefix)로 보지 않는다 |
| 시 · 구 확인 | R 에 시 · 군 · 구 낱말(`…시` `…군` `…구`)이 **있으면** K 의 주소에 같은 낱말이 있어야 한다(없으면 불일치). 시 · 도 이름(`서울` · `서울특별시` · `경기` 등)이 R 에 있으면 **앞 두 글자**로 비교한다. R 에 이 낱말이 없으면 비교하지 않는다 |
| **지번 대체** | R 에서 도로명 키를 못 뽑았을 때만: R 의 `{동·리·가}{번지}`(예: 「천호동 123-4」) 를 K 의 **`address_name`**(지번 주소)과 비교 — 동 · 리 · 가 이름 같고 번지(본번-부번)가 그대로 같을 때 일치. 도로명 키가 R 에 있는데 K 쪽이 없으면 지번으로 되돌려 비교하지 않는다 |
| 둘 다 못 뽑음 | R 에서 도로명 키도 지번 키도 못 뽑으면 **후보 없음**(검색도 하지 않는다 — 판정할 수 없는 후보는 만들지 않는다) |
- **세는 법**: 한 번의 검색 결과(최대 15곳)를 **카카오 장소 번호가 같은 것끼리 한 곳으로** 묶은 뒤 일치하는 곳 수 `N` 을 센다. `N = 1` → **후보**(그 한 곳). `N = 0` → 2차 검색어가 있으면 그것으로 한 번 더(같은 방법), 없으면 후보 없음. `N ≥ 2` → **후보 없음**(2차 검색을 하지 않는다 — 이미 가릴 수 없다). 이름이 얼마나 닮았는지는 점수로 쓰지 않는다(검색이 이름으로 이미 좁혔고, 틀림은 주소가 거른다).
- 영수증 주소가 없거나 읽지 못했으면 검색하지 않는다(후보 없음 · flows F3-j 첫 갈래).
- 후보 없음이 되는 모든 갈래는 **새 상태 · 안내 · 토스트 없이** find-place 그대로다(flows F3-j). 실패(연결 · 서버 · 요청 수 제한 · 5초 상한)도 같다 — 후보 검색 실패는 find-place 자체의 실패(`find-place-error`)와 **섞지 않는다**.

### 20-14. F-8 긴 영수증 사진 줄이기 · 결제 시각 읽기 (구현 `ocrImageOf` · 서버 함수 `receipt-ocr`)
**① 사진 줄이기 — 긴 변이 아니라 짧은 변을 지킨다**
| 항목 | 규칙 |
|---|---|
| 왜 바꾸나 | 지금은 **긴 변 1600px** 에 맞춘다. 전자영수증 캡처처럼 **세로로 아주 긴 사진**(1026×2976)은 551×1600 으로 줄어 가로 글자 크기가 **약 54%** 로 작아진다 — 글씨는 짧은 변 방향(글자 높이 · 줄 폭)이 읽는 해상도를 정하는데 짧은 변이 절반으로 줄었다. F-6 시험 1번에서 깨끗한 줄이 「흐림」으로 나온 원인 후보다 |
| 크기 결정 | `배율 = min(1, max(3200 ÷ 긴 변, 1000 ÷ 짧은 변))` 로 정하고, 그래도 줄인 긴 변이 6000 을 넘으면 `6000 ÷ 긴 변` 으로 다시 정한다. **늘리지 않는다**(배율 ≤ 1). 풀어 쓰면: 사진이 보통 크기면 긴 변 3200 까지만 줄이고, 줄이다 짧은 변이 1000 아래로 내려가려 하면 그만큼 덜 줄인다 |
| 예 | 1026×2976 전자영수증 → **줄이지 않음**(1026×2976) · 3000×4000 휴대폰 사진 → 2400×3200 · 6000×8000 → 2400×3200 · 1080×4000 → 1000×3704 · 700×6000 → 줄이지 않음(700×6000) |
| 크기 안전 | 인코딩(JPEG 0.85) 결과가 **6,000,000자(base64)** 를 넘으면 품질 0.7 → 그래도 넘으면 가로 세로 0.8배로 줄여 다시 인코딩, **최대 2번**. 그래도 넘으면 마지막 시도 결과를 그대로 보낸다(서버가 9,000,000자 상한으로 막으면 기존 `read-failed` 길). 어림: 전자영수증 한 장은 약 1M 자 안팎 · 휴대폰 사진 2400×3200 은 3~5M 자 안팎이라 보통은 첫 시도로 끝난다(`llm-inferred`) |
| 지키는 것 | 서버 요청 상한 `MAX_IMAGE_CHARS` 9,000,000자 · 서버 함수 읽기 대기 20초(20-1) · 사진을 저장하지 않는다는 약속은 그대로. **CLOVA 쪽 이미지 한도(파일 크기 · 해상도 · 권장 범위)는 이 규칙이 확인한 값이 아니다** — 구현이 F-6 이어서 시험(긴 전자영수증 · 보통 휴대폰 사진 각 1장 이상)으로 통과와 읽기 시간(20초 안)을 확인하고, 막히면 위 숫자 **이 표 한 곳**만 낮춘다(20-19 ②) |
| 손대지 않는 것 | 사진 확인 화면 · 기록에 남기는 작은 사진(따로 만드는 것) · 흐림 판정 기준(20-1) |

**② 결제 시각 읽기** (값은 20-1 의 「결제 시각 읽기」 행)
- 서버 함수는 영수증 날짜를 읽었고 **시각도 읽음 조건을 채웠을 때만** 응답에 `at`(`YYYY-MM-DDTHH:mm` · 한국 시각 · 시 · 분은 두 자리로 0 채움)을 담는다. 날짜만 읽었으면 `date` 만 담는다(지금과 같다). 앱은 `at` 이 오면 시각 출처 `receipt`, `date` 만 오면 그 날짜의 12:00(정렬에만 쓰는 값) + 시각 출처 `unknown`, 둘 다 없으면 영수증 사진 파일의 시각 규칙(flows 네 경우 표)을 쓴다. **앱이 `date` 에 정오를 붙여 `at` 처럼 보이게 하지 않는다**(지금 구현이 정오를 시각처럼 저장하던 문제 — F-6 시험 1번).
- 시각은 영수증이 찍힌 나라(한국) 시각이라 시간대 변환을 하지 않는다. 자정을 넘긴 결제(00:30)는 영수증 날짜 그대로다.
- 시각을 읽은 방문에 12:00 처럼 지어낸 시각이 섞이지 않는지는 20-18 확인 항목이 본다.

### 20-15. F-8 후보 칸 — `receipt-place-label` + `receipt-place-candidate` (register-confirm `find-place-receipt` · `find-place-receipt-loading`)
> 대상: 식당 빈 방문의 find-place 에 후보가 있을 때(어느 길로 열어도 같다 — flows F3-j). 새 SEED 토큰 · 새 색 없음. 후보 줄은 기존 Custom **`CandidateRow` 의 `receipt` 변형**(등록부)이다 — 거리 · 분류 · 방문 열이 없는 줄. 근거: usability:사용자 주도권 · usability:일관성 · law:선택적 주의 · ui-detail:A·B·F·H·I.

**① 짜임 (위 → 아래, 목록 맨 위 · `location-send-notice-line` · `move-all-note` 아래)** — 한 묶음 `receipt-place-slot`(구현용 새 testid — 후보 칸 전체를 감싸는 자리)
| 순서 | 요소 | 규칙 |
|---|---|---|
| ㉠ | 위 간격 | **글자 박스 윗면 ↔ 바로 앞 요소(고정 입력 묶음 · 위치 고지 줄) 아랫면 = 15**(= `--seed-dimension-x3` + 글자 줄 위 여백 3) — 기존 「자주 간 곳」 제목의 위 간격과 **같은 값**(f8-04). 앞 요소가 이미 아래로 주는 여백만큼 슬롯 위 안쪽 여백을 줄여 합이 `--seed-dimension-x3` 가 되게 한다: 고정 입력 묶음 아래 `--seed-dimension-x2` 가 있으면 슬롯 위 여백 `--seed-dimension-x1`, 위치 고지 줄(아래 `--seed-dimension-x3`)이 앞이면 0 |
| ㉡ | **`receipt-place-label`** | `Text t3Bold` `--seed-color-fg-neutral-muted`, 한 줄, 왼쪽 `--seed-dimension-spacing-x-global-gutter`. **읽기 줄**: `›` · 눌림 면 · 밑줄 없음(ui-detail:H — 눌리는 후보 줄과 한눈에 달라야 한다). 후보 칸의 제목 한 줄이다(그 아래 목록의 제목 `list-title-frequent` 는 슬롯 밖 — 아래 표 끝 줄) |
| ㉢ | 라벨 ↔ 후보 줄 | **`--seed-dimension-x3`**(글자 박스 아랫면 ↔ 후보 줄 윗면 = 13 — 「자주 간 곳」 제목 아래 간격과 같다 · 옛 `--seed-dimension-x1` 에서 고침, f8-04) |
| ㉣ | **`receipt-place-candidate`**(후보 줄) | 아래 ② |
| ㉤ | 아래 간격 | `--seed-dimension-x3` — 슬롯 아랫선 ↔ 아래 목록 제목 「자주 간 곳」 글자 윗면 = 15 로 **라벨 위 간격과 같다**(두 목록 제목 모두 위 15 · 아래 13, 같은 리듬) |
| (슬롯 밖) | **`list-title-frequent`**(「자주 간 곳」 — find-place 에 이미 있는 목록 제목, 코드 `list-title-frequent`) | **슬롯의 일부가 아니다.** 아래 목록의 제목이라 find-place 와 똑같이 **자주 간 곳 줄이 있으면 늘 보이고**(후보 칸이 있든 없든 · 접혀도 사라지지 않는다 · 후보와 같은 장소 번호 줄을 뺀 뒤 줄이 남을 때) 모양 · 자리도 find-place 의 것 그대로다(`Text t3Bold` `--seed-color-fg-neutral-muted` · 새 값 없음). 슬롯 ㉤ 아래에 서고, 슬롯이 접히면 목록과 함께 위로 올라올 뿐 제목은 그대로다. 후보를 빼서 목록이 비게 되면 제목을 두지 않는다. 같은 줄을 `find-place-receipt-loading` 에도 같은 자리에 둔다(후보가 와도 제목이 끼어들지 않는다) |
- 후보 칸은 **입력칸이 비어 있는 동안만** 선다. 글자를 입력하면 접히고 검색 결과가 온다(20-16 ③), 입력을 다 지우면 다시 펼쳐진다.
- 후보는 **자동으로 정해지지 않는다** — 눌러야 정해진다(기존 행동 `pick-place`, 새 행동 id 없음). 줄에 `pick-place` 말고 「확인」 · 「이 식당이 맞아요」 같은 별도 버튼 · 배지 · 체크를 두지 않는다(채운 버튼 0 · 후보 줄은 다른 줄과 같은 한 번 누름 — usability:일관성).

**② 후보 줄 `receipt-place-candidate` (`CandidateRow` receipt 변형)**
| 항목 | 규칙 |
|---|---|
| 이름 | `Text t5Bold` `--seed-color-fg-neutral`, **한 줄 말줄임**(`overflow: hidden` · `text-overflow: ellipsis` · `white-space: nowrap`). 다른 후보 줄(최대 두 줄)과 달리 한 줄 — 후보 줄 높이를 늘 같게 해 자리를 미리 잡기 위해서다(20-16 ①) |
| 주소 | `Text t3Regular` `--seed-color-fg-neutral-muted`, **한 줄 말줄임**, 이름 아래 `--seed-dimension-x1`. 도로명 우선 · 없으면 지번(18-3 ⑤ 와 같은 값 · 같은 모양). 주소가 비어 있으면 후보로 쓰지 않는다(20-13 — 주소가 맞아야 후보이므로 항상 있다) |
| 열 · 끝 | 이름 · 주소가 **줄 전폭**(`›` 앞까지) — 거리 열 · 방문 수 · 분류 · 도장 없음(후보는 지금 있는 곳이 아니라 영수증 속 곳이다). 오른쪽 `›` 는 다른 줄과 같다(`--seed-color-fg-neutral-subtle`, 13-8) |
| 높이 · 눌림 | 줄 높이 최소 `--seed-dimension-x16`(다른 후보 줄과 같음) · 눌림 영역은 줄 전체 · 눌림 바탕 `--seed-color-bg-neutral-weak-pressed`(6-10 `.row-press`) · 아래 구분선 `--seed-color-stroke-neutral-muted`(Divider) |
| 말줄임 | 이름 · 주소는 **각자 한 줄이고 둘 다 `›` 앞까지 폭을 전부 쓴다**(서로 폭을 나누지 않는다). 360 에서 넘치면 그 줄만 끝이 `…` 로 줄어들 뿐 줄이 두 줄로 늘거나 다음 줄로 밀리지 않는다 |
| 접근성 | 줄은 버튼 역할이고 접근성 이름은 `receipt-place-candidate-a11y`(`{name}` · `{address}` — 화면 글자와 같은 값을 문장으로 묶은 것). 라벨은 슬롯 묶음의 이름(`role="group"` · `aria-labelledby`). 늦게 도착해도 소리로 알리지 않는다(`aria-live` 없음 — 입력 중인 사용자를 끊지 않는다 · 후보는 덤) |

**③ 후보를 찾는 중 — 스켈레톤** (`find-place-receipt-loading`)
| 항목 | 규칙 |
|---|---|
| 무엇을 보이나 | SEED `Skeleton`(면 `--seed-color-bg-neutral-weak` · 모서리 `--seed-radius-r2` · 빛 띠는 SEED 값 그대로 1.5s) 막대 **셋**: ㉡ 라벨 자리 막대(폭 `--seed-dimension-x16` × 1.5 · 높이 = 라벨 글자 줄 높이) · ㉣ 이름 막대(후보 줄 폭의 60% · 높이 = `t5` 줄 높이) · 주소 막대(폭의 80% · 높이 = `t3` 줄 높이 · 이름 막대와 `--seed-dimension-x1`). `›` 는 그리지 않는다 |
| **라벨 글자를 미리 쓰지 않는다** | 후보가 없을 수도 있는데 「영수증 속 식당」 글자를 먼저 보이면 있다고 약속한 뒤 거두는 것이 된다(usability:예측가능성). 글자는 후보가 도착한 뒤에 스켈레톤을 바꿔 쓴다 |
| 자리 · 높이 | 스켈레톤 슬롯의 **㉠ ~ ㉤ 구조 · 줄 높이는 후보가 있을 때와 같다**(㉣ 최소 `--seed-dimension-x16` · ㉡ 한 줄) — 후보가 와도 아래 줄이 **밀리지 않고** 그 자리를 채운다(후보가 오는 것이 가장 흔한 결과 — flows F3-j 계약) |
| 소리 · 초점 | 스켈레톤은 `aria-hidden`, 슬롯 묶음에 `aria-busy="true"`. 입력칸 · 목록은 기다리는 동안에도 그대로 쓸 수 있다 — 초점 · 입력을 빼앗지 않는다 |
| `loading-text`(보이지 않는 글) | 문구 키 `screens.register-confirm.find-place-receipt-loading.loading-text`(「영수증 속 식당을 찾고 있어요」 취지)는 **화면에 그리지 않는 글**(`VisuallyHidden`)로 슬롯 묶음 안에 두어 화면 읽기 프로그램이 슬롯 이름으로 읽게 한다. 눈에 보이는 「찾는 중」 줄을 더하면 슬롯 높이가 후보 칸 높이와 달라져 밀림이 생긴다(`find-place-loading` 의 보이는 `loading-text` 와 다름 — 그쪽은 사용자가 시작한 검색이다). 소리로 끼어들지 않는다(`aria-live` 없음) |
| 움직임 줄이기 | 빛 띠를 숨긴 고정 바탕(6-14 Skeleton) |

### 20-16. F-8 후보 칸의 자리 · 나타남 · 접힘 · 「만지는 중엔 바꾸지 않음」 (구현 규칙 · 6절 기존 시간 · 이징만)
**① 자리를 처음부터 잡는다**
- 검색이 아직 끝나지 않았는데 식당 정하기가 열리면 슬롯을 **후보 칸 높이 그대로**(20-15 ① ㉠~㉤ + ㉣ `--seed-dimension-x16` — 목록 제목은 슬롯 밖) 처음부터 잡는다. 그동안 보이는 것은 아래 둘 중 하나:
  - **슬롯이 열린 순간부터 `--seed-duration-d4`(200ms) 안**: 빈 자리(투명 · 종이 바탕) — 응답이 이 안에 오면 스켈레톤을 한 번도 보이지 않고 곧장 후보로 나타난다(6-6 「뼈대를 보이기 전 기다림」).
  - **200ms 뒤에도 기다리는 중**: ③ 의 스켈레톤. 한 번 보이면 **`--seed-duration-d6`(300ms) 이상** 보인다(6-6 뼈대 최소 표시 — 깜빡임 방지).
- 검색이 이미 끝나 후보가 **있는** 채로 열리면 슬롯 없이 곧장 후보 칸이 그려진다(스켈레톤 · 나타남 모션 없음 — 이미 있는 값으로 그리는 화면은 페이드 없이 바로, 6-6). 이미 끝나 후보가 **없는** 채로 열리면 슬롯 자체가 없다(find-place 그대로).

**② 나타남 · 접힘**
| 일 | 움직임 | 시간 · 이징 |
|---|---|---|
| 후보 도착(스켈레톤 · 빈 자리 → 후보) | 같은 높이 안에서 **투명도 0 → 1**(스켈레톤은 같은 시간에 사라짐 · 크로스페이드). **이동 · 높이 변화 없음** | `--seed-duration-d3`(150ms) · `--seed-timing-function-easing`(6-6 뼈대 → 본문과 같음) |
| 후보 없음 · 상한 5초 초과로 **자리를 접음** | ① 내용(스켈레톤 · 빈 자리)이 투명도 → 0 ② 이어서 **높이 접힘** — 아래 줄이 접힘을 따라 한 번에 올라온다 | ① `--seed-duration-d2` · ② `--seed-duration-d4` · `--seed-timing-function-exit`(6-8 「나감」과 같은 두 단 — 투명도 → 높이) |
| 입력으로 접힘(사용자가 글자를 입력) | 위와 같은 두 단 | 같음 — 입력은 사용자가 **스스로 한 변화**라 20-16 ③ 의 「기다림」을 받지 않는다 |
| 입력을 다 지워 다시 펼쳐짐 | 투명도 + 높이 펼침 | `--seed-duration-d4` · `--seed-timing-function-enter`(6-8 「들어옴」) |
- 움직임 줄이기(6-14): 높이 접힘 · 펼침은 **끄고**(바로 바뀜) 투명도만 `--seed-duration-d2`. 스켈레톤 빛 띠는 멈춘 고정 바탕.
- 접힐 때 **접히는 동안(d2 + d4)** 그 자리 눌림을 받지 않는다(6-8 나감과 같음 — 사라지는 줄이 눌리지 않게). 초점이 슬롯 안에 있으면 목록 첫 줄로 옮긴다.

**③ 「만지는 중엔 바꾸지 않음」 — 구현 규칙** (flows F3-j 계약 · usability:사전방지성 · usability:반응성 · law:선택적 주의)
| 항목 | 규칙 |
|---|---|
| **만지는 중이란** | 아래 **셋 중 하나**가 참인 동안: ㉮ 목록이 **스크롤 중**(마지막 스크롤 이벤트 뒤 `--seed-duration-d3`(150ms) 동안 새 스크롤이 없을 때까지 — 관성 포함) ㉯ 목록의 줄 · 후보 줄을 **누르고 있는 중**(`pointerdown` 부터 `pointerup` · `pointercancel` 까지) ㉰ **입력칸에 초점이 있음**(`focus` 부터 `blur` 까지 — 글자가 비어 있어도) |
| **기다리는 변화** | **시스템이 일으킨** 변화만: ㉠ 후보 도착 반영(스켈레톤 → 후보) ㉡ 후보 없음 · 상한 초과로 **자리 접기** ㉢ 후보와 같은 장소 번호의 줄을 **자주 간 곳에서 빼기**. 이 셋은 만지기가 **모두 끝난 순간**(위 셋이 모두 거짓이 된 첫 순간)에 **한 번에 같이** 일어난다 — 하나씩 따로 움직이지 않는다 |
| 기다리는 동안 보이는 것 | 자리(높이)를 그대로 둔다. **단, 5초 상한이 지나면** 스켈레톤은 만지는 중이어도 투명도로 걷어 **빈 자리**로 바꾼다(높이는 그대로 · d3 `easing`) — 끝없이 도는 스켈레톤을 두지 않는다(pc-134). 높이 접힘만 만지기가 끝난 뒤로 미룬다 |
| 상한 판정 | 5초는 **도착 시각**으로 판정한다 — 5초 안에 도착한 후보는 만지는 중에 기다렸다가 만지기가 끝난 뒤 보인다. 5초가 지난 뒤 도착한 결과는 **버린다**(이미 접히기로 정해졌다 · 늦은 후보가 아래 줄을 밀지 않게) |
| 스스로 한 변화는 기다리지 않음 | 사용자가 글자를 입력해 접히는 것 · 입력을 지워 펼쳐지는 것 · 줄을 눌러 식당을 정하는 것은 사용자의 일이라 즉시 일어난다. 식당을 **이미 정한 뒤** 도착한 후보는 버린다 |
| 한 번만 | 접힘 · 반영은 한 방문에 대해 **한 번씩만** 일어난다. 자리를 접은 뒤 다시 후보가 와도 되살리지 않는다 |
| 초점 · 스크롤 위치 | 반영 · 접힘이 사용자의 초점 · 스크롤 위치를 바꾸지 않는다. 접혀 위쪽 높이가 줄어들면 스크롤 위치가 **보던 줄을 그대로 둔 채**(스크롤 앵커링 유지) 변한다 |

**④ 같은 곳 한 번만** — 후보와 카카오 장소 번호가 같은 줄은 자주 간 곳 · 입력 전 찾기 목록에서 **뺀다**(두 번 나오지 않는다). 빼는 때는 ㉢ 의 한 순간이다. 식당이 정해지면 후보는 세션 안에서 버리지 않고 두며, 식당 바꾸기 목록에는 후보 칸을 두지 않는다(flows F3-j).

### 20-17. F-8 방문 일시 줄 — 시각 출처(`timeSource`)별 라벨 (visit-detail · home 카드 시각이 보이는 칸 · register-confirm 원장)
> 계약: flows F3-j 「시각 출처 값」 · pc-131 · pc-136. 표기 규칙(자리 · 크기 · 줄 높이)이 이 절의 몫이다. 근거: usability:정확성 · usability:일반화 가능성 · ui-detail:A·G·H · pl-06(19-11).

| `timeSource` | 일시 줄에 보이는 것 | 라벨 |
|---|---|---|
| `photo` | 날짜 + 시 · 분 | **지금 그대로**(이 절이 바꾸지 않는다). 원장 `photo-meta` 의 끝 「촬영」은 그대로 있고, 방문 상세 · 기록함 카드에 지금 없는 「촬영」을 **새로 붙이지 않는다** — 구현 확인 항목(20-19 ③) |
| **`receipt`** | 날짜 + 시 · 분 | **`label-datetime-receipt`** — 시각 뒤 같은 줄(아래) |
| `unknown` | **날짜만**(19-11 pl-06 그대로 — 시 · 분 · 「촬영」 · 영수증 라벨 · 값 없음 표시 없음) | 없음 |
| **`manual`** | 날짜 + 시 · 분 | **없음** — 「촬영」도 영수증 라벨도 붙지 않는다(고친 시각 옆에 사실과 다른 출처를 말하지 않는다) |
- **라벨 자리**: 시 · 분 **바로 뒤, 같은 줄, 공백 한 칸**. 별도 배지 · 괄호 · 구분점 · 아이콘 없이 **일시와 같은 한 덩어리 글자**다 — 글자 단계 · 굵기 · 색 · 줄 높이가 일시 글자와 **같다**(라벨이 일시보다 눈에 띄거나 일시와 다른 줄이 되면 출처 신호가 정보 이상으로 읽힌다 — ui-detail:H · 같은 칸 위계 한 단). 지금 원장의 「… 촬영」 끝말이 서 있는 모양과 같다.
- **줄 바꿈(G)**: 「시 · 분 + 라벨」은 한 덩어리(`white-space: nowrap`)로 묶어 **라벨이 혼자 다음 줄로 떨어지지 않게** 한다. 한 줄이 기본이고 360 에서도 한 줄(`receipt` 의 가장 긴 모양 — 연도 · 요일 · 오전 오후 포함 — 이 들어가야 한다). 들어가지 않으면 날짜 쪽을 줄이는 것이 아니라 라벨 글자를 줄인다(20-19 문구 제약: 공백 제외 **3자 이내**).
- **줄 높이 차이 0**: 네 값 `photo` · `receipt` · `unknown` · `manual` 의 일시 줄 높이가 같다(목록 · 상세에서 출처마다 줄이 흔들리지 않는다). 라벨이 없는 값이 짧아질 뿐 빈 자리를 채우지 않는다(19-11 같은 규칙).
- **세 곳 · 같은 규칙**: ① `visit-detail` 일시 줄(`visit-datetime`, 제목 묶음 안) ② `register-confirm` 원장의 `photo-meta`(방문 id 로 열린 원장도 그 방문의 출처로 가른다) ③ `home` 카드 — **시 · 분이 보이는 칸이 있을 때만**(지금은 needs-check 의 `unmatched-clue` 한 곳). 카드가 날짜만 보이는 칸이면 시 · 분이 없으므로 라벨도 없다(`unknown` 과 같아 보인다 — 정확성 손실 아님). 시각 + 라벨은 말줄임 앞쪽에 두어 **끝말이 잘리지 않게** 한다.
- **고치기 뒤**: 날짜나 시각을 바꿔 저장하면 출처가 `manual` 이 되어 라벨이 사라진다(저장 뒤 갱신 = 6-7 제자리 갱신 · 바뀐 덩어리 크로스페이드 `--seed-duration-d3`). 다른 칸만 고쳐 저장하면 라벨 그대로.
- **접근성**: 라벨은 일시 글자의 일부로 읽힌다(별도 이름표 없음). 값이 `manual` 일 때 「촬영」 · 「영수증」 소리가 나지 않아야 한다.
- 값이 없는 예전 기록은 `takenAtKnown` 으로 `photo` / `unknown` 을 정한다(flows) — 화면에서는 위 표 그대로다.

### 20-18. F-8 확인(measure) 항목 (구현 뒤 `design/04-build/evidence/` · 390 · 360 둘 다)
ⓐ **자리 일치**: `find-place-receipt-loading` 의 슬롯 높이 = `find-place-receipt` 의 슬롯 높이(오차 0), 후보 도착 전후 슬롯 **아래 첫 줄의 문서 `y` 변화 0**. ⓑ **후보 줄**: 이름 · 주소 각각 한 줄(`white-space: nowrap`) · 360 에서 가로 스크롤 0 · 줄 높이 ≥ `--seed-dimension-x16` · 눌림 영역 높이 ≥ 48 · `receipt-place-candidate` 와 다른 후보 줄의 `›` `x` 같음 · 거리 · 방문 · 분류 · 도장 요소 0. ⓒ **라벨**: 눌림 영역 0(읽기 줄) · `t3Bold` · 대비 ≥ 4.5:1(`fg-neutral-muted` 종이 위 5.7:1) · 라벨 ↔ 후보 줄 간격 13(= `--seed-dimension-x3` + 줄 여백) · 라벨 위 15 · 라벨 아래 13 = 「자주 간 곳」 제목의 위 15 · 아래 13(두 목록 제목 같은 리듬 · f8-04 · 슬롯 아랫선 ↔ 「자주 간 곳」 15 도 같은 값) · 슬롯 높이는 후보 도착 전후 · loading 이 같다(고정 입력 묶음 바로 아래 길에서 118 유지 — 위 여백 `--seed-dimension-x3` → `--seed-dimension-x1` 로 줄고 라벨 아래가 `--seed-dimension-x1` → `--seed-dimension-x3` 로 늘어 합이 같다). ⓓ **접힘**: 후보 없음에서 접힌 뒤 슬롯 높이 0 · 위 두 단(투명도 d2 → 높이 d4) 순서 · 움직임 줄이기에서 높이 변화가 즉시. ⓔ **만지는 중**: 스크롤 중 · 줄 누르는 중 · 입력칸 초점 중에 후보 도착 · 접힘 · 중복 줄 빼기가 **일어나지 않고**(슬롯 아래 줄 `y` 변화 0), 만지기가 끝난 뒤 한 번에 같이 일어난다 · 5초가 지나면 스켈레톤이 만지는 중이어도 걷히지만 높이는 그대로. ⓕ **상한**: 검색 시작 후 5초(5,000ms)에 슬롯이 접히고 그 뒤 도착한 결과는 반영되지 않는다. ⓖ **중복 제거**: 후보와 같은 장소 번호의 줄이 자주 간 곳 · 입력 전 목록에 0. ⓗ **판정**(단위 시험으로 확인, 증거 파일은 build-log): 20-13 ② 의 예 — 「서울 천호대로 549」 ↔ 도로명 `천호대로 549` 일치 · `천호대로 549-1` 불일치 · 다른 구 불일치 · N=2 후보 없음 · 지번 대체 · 도로명 못 뽑음 후보 없음 · 이름 정리(괄호 · 법인 · 지점명) 예. ⓘ **사진 줄이기**(단위 시험): 1026×2976 → 1026×2976 · 3000×4000 → 2400×3200 · 1080×4000 → 1000×3704 · 700×6000 → 그대로 · 인코딩 결과 ≤ 6,000,000자 또는 최대 2번 재시도. ⓙ **결제 시각**: 시각 확신도 0.79 → 못 읽음(날짜만 · 출처 `unknown`) / 0.8 → 읽음(출처 `receipt`) · `at` 이 `…T18:45` 처럼 영수증 시각 그대로(12:00 아님). ⓚ **일시 줄**: 네 값의 줄 높이 같음 · 360 한 줄 · `receipt` 의 라벨 글자 단계 · 색 = 일시 글자와 같음 · `manual` 에 「촬영」 · 영수증 라벨 0 · `unknown` 에 시 · 분 · 라벨 0. ⓛ **고지(본문 · 20-20)**: receipt.default · camera-review · camera-unavailable* · camera-dismissed 에서 `receipt-ocr-notice` 가 본문 안에 있고 하단 바 안에는 없다 · 하단 바 안 요소는 버튼만 · 상단 + 하단 고정 영역 ≤ 17%(360×800 129 · 390×844 137) · 390×844 · 360×800 에서 스크롤 없이 상자 전체가 첫 화면에 보임 · 맨 끝 스크롤에서 상자 아랫면 ↔ 하단 바 윗선 ≥ `--seed-dimension-x3`(잘림 · 겹침 0) · 상자 모양이 `error-connection` 상자와 같음(면 · 모서리 · `t3Regular` · gutter · 글자색 `--seed-color-fg-neutral-muted`, 면 위 대비 ≥ 4.5:1 · 사용법 안내 글과 같은 색) · 상자 위 간격(안내 글 · 사진 · 오류 본문과) `--seed-dimension-x3` · `camera-review` 사진이 상자 · 바를 밀어 내리지 않음(사진 아랫면 ↔ 상자 윗면 `--seed-dimension-x3`) · 상자 눌림 영역 0.

### 20-19. F-8 ux-writer 와 맞출 점 · 사용자 확인이 필요한 값 · 변경 기록 (rules-builder 2026-12-01)
**ux-writer 에게 넘길 문구 제약** (글자 수는 공백 제외 · 한 줄 = 390 기준 · 문구 자체는 이 파일에 쓰지 않는다)
| 키 | 제약 |
|---|---|
| `receipt-place-label` (register-confirm 후보 칸 제목 · `find-place-receipt` 아래) | **확정 「영수증 속 식당」**(6자 · ux-writer 용어 사전상 「식당」 금지) · 한 줄 · 공백 제외 8자 이내 · 읽기 줄(눌리지 않음) · 360 에서 줄바꿈 없음 |
| `receipt-place-candidate-a11y` (후보 줄 접근성 이름) | **확정 「영수증 속 식당 {name}, 주소 {address}」** — 이름 · 주소를 모두 담는다. 「누르면 정해진다」 취지는 줄이 버튼 역할이라 따로 말하지 않는다. 화면 글자(이름 · 주소)는 데이터라 content 키가 아니다 |
| `label-datetime-receipt` (방문 상세 · 원장 · 카드 일시 줄 라벨) | **확정 「결제」**(2자 · 꼬리말 — 「촬영」 자리와 같은 성격 · 3자 이내 제약 충족) · 시각 뒤 공백 한 칸 + 낱말 · 360 한 줄 안 · 한 키를 세 곳이 공유 |
| `receipt-ocr-notice` (기존 키 값 갱신 — 사진 · 식당 이름 · 주소가 어디로 가는지 모두 말함) | **확정 4문장 그대로**(약 4줄) · 12-4 `Callout` 한 상자 · 해요체 · 사과 · 느낌표 없음. **자리는 본문**(20-20, 2026-12-02 사용자 결정) — 하단 바 높이 제약이 없어졌고 글을 줄일 필요도 없다. 문장은 「무엇이 → 어디로 → 저장하지 않음」 순서이고 식당이 이미 정해진 방문에는 식당 이름 · 주소를 보내지 않는다는 사실과 어긋나지 않는다 |
- **고지 높이 → 해결**: 확정 4문장이 하단 바 안에서 31.4% · 30.7% 로 25% 를 넘어(구현 실측 `f8-notice--*`) 사용자가 **고지를 본문으로 옮기기**로 결정했다(2026-12-02). 규칙은 20-20 이다. 25% 판정은 하단 바(버튼만) 기준 17% 로 다시 썼다.

**사용자 확인이 필요한 값** (모두 `llm-inferred`, 구현 · 시험 뒤 이 표의 한 곳만 고친다)
| # | 내용 | 메모 |
|---|---|---|
| ① | 후보 검색 기다림 상한 **5초**(검색 시작부터) · 검색 최대 2회(지점명 뺀 재검색 한 번) | 짧으면 후보를 놓치고 길면 식당 정하기 직전 빈 자리가 길다. 실서버 시험에서 응답 시간을 보고 조정 |
| ② | 사진 줄이기 **짧은 변 하한 1000 · 긴 변 상한 3200 · 극단 6000 · 인코딩 6,000,000자 목표**. CLOVA 쪽 한도는 이 규칙이 **확인하지 못했다** | F-6 이어서 시험(긴 전자영수증 + 보통 사진)으로 통과 · 읽기 시간 20초 안 · 흐림 줄이 줄었는지 확인 |
| ③ | `photo` 출처 표시 — **결정(사용자 위임 2026-12-01)** | **`photo` = 현행 표시(꼬리말 없음), `receipt` 만 「결제」 꼬리말 — 의도로 확정.** 계약의 「`photo` → 지금의 라벨 `label-datetime`(촬영)」 표현은 현행과 어긋나므로(방문 상세에 「촬영」 없음 · `label-datetime` 값은 「일시」 · 원장 시계 아이콘의 접근성 이름) 이 규칙(20-17)이 우선한다. 원장 `photo-meta` 의 끝 「촬영」은 지금 그대로 |
| ④ | `receipt-ocr-notice` 자리 | **결정 완료**(사용자 2026-12-02): 본문으로 이동 — 20-20 |

**변경 기록**
| 위치 | 바뀐 내용 |
|---|---|
| 20 머리 · 20-1 | F-8 덧붙임 한 줄 + 값 네 줄(`receipt-candidate-wait-limit` 5초 · 후보 검색 횟수 · 판정 수 · 사진 줄이기 기준 · 결제 시각 읽기) · 새 방문 줄 일시 행에 출처 `manual` 한 마디 |
| 20-13 ~ 20-19 신설 | 식당 이름 · 주소 판정 규칙 · 사진 줄이기와 결제 시각 · 후보 칸 모양 · 자리 · 모션 · 만지는 중 규칙 · 일시 줄 라벨 · 확인 항목 · ux-writer 제약 · 사용자 확인 값 |
| seed-map.json | register-confirm `find-place-receipt` · `find-place-receipt-loading` 신설 · visit-detail.default `visit-datetime` 에 출처별 라벨 note 와 `visit-datetime-label` 요소 · register-confirm.default `photo-meta` note · home.default `visit-card` note(시각이 보이는 칸이 있을 때만) |
| custom-registry.json | `CandidateRow` 에 `receipt` 변형 · `VisitCard` 에 시각 출처 라벨 한 문장 (새 Custom 없음) |
| visual-spec.json | register-confirm rhythm 에 후보 칸 값 · 모션 · 만지는 중 규칙 · components 에 `Skeleton` 이미 있음 · visit-detail rhythm 에 일시 라벨 · 최상위 `timing` 에 후보 상한 · 사진 줄이기 · 결제 시각 · uncataloged 에 확인 필요 항목 `pending` |
| 20-20 신설 · 12-4 · 13-14 ⑥ ② · 13-16 ① · 20-2 · 20-18 ⓛ · 20-19 (F-8 수정 라운드 2026-12-02) | `receipt-ocr-notice` 를 하단 바 안에서 본문으로 옮김(default · camera-review · camera-unavailable* · camera-dismissed — error-connection 은 이미 본문) · 하단 바는 버튼만 · 25% 판정을 17%(버튼 바)로 다시 씀 · 넘칠 때 스크롤 · 상자가 버튼 뒤로 숨지 않음 · 문구 그대로 · seed-map(receipt 위 상태 요소 순서 · note) · visual-spec(receipt rhythm) |
| 다른 값 | 바꾸지 않음 · `status` 줄은 건드리지 않음(설계 파일 변경이라 G3 재승인 필요 — 사용자가 한다) |

### 20-20. F-8 수정 라운드 — `receipt-ocr-notice` 를 본문으로 (rules-builder 2026-12-02 · 사용자 결정 2026-12-02 「③ 고지를 본문으로 옮긴다」)
> 계기: 구현 실측에서 확정 4문장 고지가 하단 바 안에서 상단 + 하단 고정 영역 **31.4%(360×800) · 30.7%(390×844)** 로 25% 상한을 넘었다(`design/04-build/evidence/f8-notice--*`). 문구 4문장은 그대로이고 **자리만** 바뀐다. 근거: usability:사전방지성 · law:선택적 주의 · ui-detail:F·G · 선례 18-3 ② `empty-recent`(상자를 본문에 둠) · `error-connection`(이미 본문 상자).

**① 대상과 자리** (고지 상자 = 12-4 `Callout tone=neutral` · 면 `--seed-color-bg-neutral-weak` · 모서리 `--seed-radius-r3` · 글자 **`--seed-color-fg-neutral-muted`**(보조 글자색 — 바로 위 사용법 안내와 같은 단계) `t3Regular` · 문장 단위 줄 나눔(`Sentences`) · 아이콘 · 닫기 없음 · 좌우 `--seed-dimension-spacing-x-global-gutter` — **`error-connection` 의 상자와 같은 모양 · 같은 값**)
| 상태 | 고지 상자의 자리 (위 → 아래, 본문 안) | 하단 바 |
|---|---|---|
| `default` | … → 안내 글(`guide` · `guide-detail` 「영수증이 가득 나오게…」) → **고지 상자**(`guide-detail` 아래 `--seed-dimension-x3`) → (`for-visit-hidden-note` 가 있으면 본문 맨 위에 그대로 — 20-2) | `pick-receipt` · `take-receipt` 두 버튼만 |
| `camera-unavailable` · `-unsupported` · `-no-device` · `camera-dismissed` | 이유 안내(`camera-unavailable-note`) → **고지 상자**(그 아래 `--seed-dimension-x3`) | 두 버튼만(`no-device` 는 `pick-receipt` 하나) |
| `camera-review` | 확인 사진(`camera-review-photo`) → **고지 상자**(사진 아래 `--seed-dimension-x3`) | `retake-photo` · `use-photo` 두 버튼만 |
| `error-connection` | 이미 본문 상자 — 오류 본문 아래 `--seed-dimension-x3`(20-2 · 변경 없음) | `retry-read` 하나 |
- 고지가 선 상태 모두에서 **하단 바에는 버튼만** 선다(고지 줄 없음 · 바 안 간격은 버튼 바 계산식 그대로: 위 `--seed-dimension-x3` + 버튼 `--seed-dimension-x13` + 아래 `--seed-dimension-x4`, 13-14 ⑥).
- **고지 글자색 · 위계 (f8-05, 코디네이터 결정 2026-12-02)**: 상자 글자는 먹색(`--seed-color-fg-neutral`, 대비 14.42)이 아니라 **`--seed-color-fg-neutral-muted`** 이다. 면(`--seed-color-bg-neutral-weak`)이 이미 고지를 구분하므로 글까지 먹색이면 눈이 사용법 안내보다 상자에 먼저 간다 — 위계는 **화면 제목 > 사용법 안내 ≈ 고지**. 면 위 대비는 **4.5:1 이상**이어야 하고(종이 약한 면 위 5.1:1 어림) 측정으로 확인한다. `default` · 카메라 계열 · `error-connection` 모두 같은 값이다(12-4 의 먹 글씨 규칙에 대한 이 상자 한정 예외 · `for-visit-hidden-note`(20-2)는 행동 안내라 그대로).
- 자리 근거: 보내기 전에 읽혀야 하는 글이라 **누르는 버튼보다 위 · 첫 화면 안**이다(팝업 · 동의 체크 없음). 상자는 **눌리지 않는다**(읽기 글 — `›` · 눌림 면 없음, ui-detail:H).

**② 넘칠 때 · 숨지 않음 (360×800 · 560 높이 작은 창)**
- 본문이 화면보다 길면 **본문이 스크롤된다**(상단 · 하단 바는 고정 13-14). 본문 아래 안쪽 여백 = **하단 바 높이 + `--seed-dimension-x3`** — 맨 끝까지 스크롤하면 **상자 아랫면 ↔ 하단 바 윗선 ≥ `--seed-dimension-x3`** 이고 상자는 **버튼 뒤로 숨지 않는다**(잘림 0 · 겹침 0, 13-7 의 하단 바 높이만큼 여백과 같은 규칙).
- **390×844 · 360×800 에서는 스크롤 없이 상자 전체가 첫 화면에 보인다**(사진 보내기 전 고지가 접힌 곳에 있지 않게). 이를 위해 `camera-review` 는 확인 사진 칸이 **상자 · 바 · 상단을 뺀 남은 높이 안**에서 줄어든다(`object-fit: contain` · 사진은 잘리지 않고 작아진다 — 사진 칸 최대 높이 = 본문 높이 − 상자 높이 − 위아래 `--seed-dimension-x3` × 2). `default` 의 `pick-area` · `camera-unavailable*` 의 그림도 같은 방식으로 남은 높이 안에서 줄어든다(그림이 상자를 밀어 내리지 않는다).
- 작은 창(560 높이 등)에서만 스크롤을 허용하고 그때도 위 바닥 여백 규칙이 지켜진다.

**③ 25% 판정 — 하단 바(버튼만) 기준으로 다시 적는다**
- 위 상태들의 **상단 + 하단 고정 영역**은 버튼 한 줄 바(81 = 계산식 80 + 윗선 1) 기준으로 360×800 에서 `48 + 81 = 129`(16.1%) · 390×844 에서 `56 + 81 = 137`(16.2%) 이다. 따라서 13-14 ⑥ 의 **25% 예외 ②(안내 줄 + 버튼 줄 바)는 receipt 의 이 상태들에 더는 해당하지 않고** 일반 상한(17%)을 따른다. 고지 상자의 높이는 고정 영역에 포함되지 않는다(본문 안).
- 고지 상자가 4문장이라 360 에서 높이가 커도(실측 118) **문구는 줄이지 않는다**(문구 4문장 확정). 상자 높이를 줄이기 위해 글자 단계를 `t4Regular` 로 키우지도 않는다(`t3Regular` 유지).

**변경 기록 (F-8 최종 검수 2라운드, rules-builder 2026-12-02)**
| 위치 | 바뀐 내용 |
|---|---|
| 20-15 ① ㉠ ㉢ ㉤ · 20-18 ⓐ ⓒ · 20-20 ① (F-8 최종 검수 2라운드 2026-12-02) | f8-04: 후보 칸 라벨의 간격을 「자주 간 곳」 제목과 같은 리듬(위 15 · 아래 13)으로 — 라벨 아래 `--seed-dimension-x1` → `--seed-dimension-x3`, 슬롯 위 여백은 앞 요소가 주는 여백을 뺀 값(입력 묶음 아래 `--seed-dimension-x1`), 슬롯 높이 118 유지 · f8-05: 고지 상자 글자 먹색 → `--seed-color-fg-neutral-muted`(대비 4.5 이상 실측) · seed-map · visual-spec 갱신 · 다른 값 그대로 · `status` 그대로 |

## 21. f8-07 「처리방침 변경 안내」 규칙 (rules-builder 2026-12-02 · 계획 `design/00-prd/policy-notice-plan.md` · flows F21 · F22 · G2 승인 2026-12-02T11:53:12 · 방향 A 확정이라 기존 화면 확장)
> 대상: home `policy-notice` · `policy-notice-empty` · settings `policy-notice` · policy-document `notice`(`terms-notice` 는 `required: false` 라 칸 없음 — 약관 건이 생기면 같은 틀로 연다, F22). **새 Custom 없음 · 새 SEED 토큰 없음 · 새 시간 단계 없음** — 기존 부품 · 값만 쓴다. 근거: usability:정확성 · usability:서비스 주도권 · law:선택적 주의 · law:유사의 법칙 · usability:일관성 · pyramid-3 · ui-detail:A·B·C·F·G·H · prd(f8-07).
> **시안 생략 이유**: 이번 범위는 새 방향(배치 · 흐름)이 없고 기존 보조 띠(17-2) · 안내 상자(12-4 · 20-20) · 설정 줄(13-10)의 부품과 값을 그대로 재사용한다. 방향은 A 확정(direction.md)이라 둘을 견줄 대상이 없다(선례 18 ~ 20절). 모양은 구현 뒤 캡처 · measure 로 확인한다(21-8). `src/preview/` 는 건드리지 않는다(시안 해시 불변).

### 21-1. 기록함 변경 안내 띠 `policy-notice-band` — 17-2 의 같은 문법 · 구분되는 정도
> 한 문장 요약: **17-2 보조 띠와 같은 부품 · 같은 짜임 · 같은 높이이고, 글이 한 단계 진하고(muted → 먹), 가는 테두리 1줄이 있고, 오른쪽 끝에 「보기」가 보인다.** 이 셋이 「공지(날짜가 있는 알림)」와 「권유 · 안내」를 가른다. 색(인주 · informative · warning · critical)은 더하지 않는다.
| 항목 | 규칙 | 근거 |
|---|---|---|
| 부품 | SEED `Callout tone=neutral`(`Callout.Root` · `Callout.Description` · `Callout.CloseButton`). 면 `--seed-color-bg-neutral-weak`(= 종이 약한 면) · 모서리 `--seed-radius-r3` · 좌우 `--seed-dimension-spacing-x-global-gutter` 안쪽 — 17-2 와 같다. 짜임은 17-2 의 「① 열기 버튼 ② 닫기」와 같다: ① **열기 버튼**(글 칸 + 「보기」를 한 덩어리로 · `flex: 1 1 0; min-width: 0` · 높이 = 띠 높이 · 중첩 버튼 없음) ② 닫기 `Callout.CloseButton`. 띠 전체(닫기 뺀 나머지)를 눌러 연다 — 「보기」는 **별도 버튼이 아니라 열기 버튼 안의 행동 말**이다(행동이 둘이 되지 않게) | 17-2 · usability:일관성 |
| **구분 ① 테두리** | 면 위에 **1px 안쪽 선** `--seed-color-stroke-neutral-muted`(`box-shadow: inset 0 0 0 1px` — 높이를 키우지 않는다). 기존 띠 넷은 선이 없으므로 한눈에 갈린다. 눌려도 선은 그대로(눌림은 면만) | law:유사의 법칙(다른 뜻은 다르게) |
| **구분 ② 글자** | 문장 `Callout.Description` `t3Regular` **`--seed-color-fg-neutral`**(먹, 종이 약한 면 위 14.4:1 — 17-2 의 muted 5.1:1 보다 한 단계 진하다). 굵게 하지 않는다. 위계: 방문 카드 이름(`t4Bold` 먹) > **변경 안내 띠(`t3Regular` 먹)** > 기존 보조 띠(`t3Regular` muted). 띠가 방문 목록보다 강해지지 않는다(굵기 · 크기 · 면 모두 아래) | usability:서비스 주도권 · ui-detail:F |
| **구분 ③ 「보기」** | 문장 오른쪽 끝에 행동 말 「보기」(**문장과 별도 키** `policy-notice-open` — 문구는 ux-writer). 모양은 17-2 의 행동 말과 같다: `t3Regular` `--seed-color-fg-neutral` **밑줄만**(`Callout.Link` 의 SEED 기본 밑줄 · 굵기 변화 없음). 문장과 「보기」 사이 `--seed-dimension-x3`, 「보기」는 `flex: none` · 한 줄 · 줄바꿈 없음(`white-space: nowrap`), 세로 가운데. 글 칸(`flex: 1 1 0`)이 남은 폭을 쓰므로 문장이 두 줄이어도 「보기」는 같은 오른쪽 자리 | 17-2 · law:피츠의 법칙 |
| 색 | 인주 `#B93901`(`--op-brand` 류) · informative · warning · critical · 채운 버튼 · 배지 · 아이콘 · 점 · 굵은 글 · 깜빡임 **없음**. 브랜드색은 도장 · 주 버튼 몫이고 공지에 쓰지 않는다. 위험색 아님 | 4절 금지 · 4-1 |
| 높이 | 한 줄 `--seed-dimension-x12`(48) · 두 줄 52(위아래 `--seed-dimension-x2` + 글 2줄 36) — 17-2 와 같은 값. 최대 **두 줄**(세 줄이 되는 문구는 ux-writer 가 줄인다). 앱 CSS 로 Callout 안쪽 위아래 `--seed-dimension-x3_5` → `--seed-dimension-x2`, 왼쪽 `--seed-dimension-x3_5`, 오른쪽 0(닫기 영역이 끝까지). 360 에서 띠 328 − 왼쪽 14 − 간격 12 − 「보기」 약 26 − 닫기 48 = **글 칸 약 228** → 문장은 대개 두 줄(52). 줄바꿈 `keep-all` + `balance` | 17-2 · ui-detail:G |
| 글 칸 · 「보기」 · 닫기 줄맞춤 | 글 칸 첫 글자의 왼쪽 `x` = 띠 왼쪽 + `--seed-dimension-x3_5`(기존 띠와 같은 시작선). 「보기」 · 닫기 영역은 띠 세로 가운데. 닫기의 보이는 X 의 가운데 `x` = 닫기 영역 가운데 | ui-detail:D |
| 닫기 | 17-2 와 같다: 보이는 X 16(`--seed-dimension-x4`) `--seed-color-fg-neutral-muted` · **눌림 영역 48×48**(`--seed-dimension-x12` — SEED 기본 40 을 앱 CSS 로 키움) · 눌림 바탕 지름 `--seed-dimension-x9` 원 `--seed-color-bg-neutral-weak-pressed`(d1 켜짐 · d3 복귀) — **기존 띠 넷도 같은 원을 갖는다(17-2)**. 열기 버튼과 눌림 영역이 **겹치지 않는다**. 닫기 영역 가운데가 띠 오른쪽 끝에서 24 · 보이는 X 16(17-2 와 같음) | 13-6 · law:피츠의 법칙 |
| 눌림 | 열기 버튼이 눌리는 동안 Root 에 `data-pressed` → 띠 면 `--seed-color-bg-neutral-weak-pressed`(d1 켜짐 · 복귀 d3 · `easing`, 6-10) — 문장과 「보기」가 같이 눌린 모습이다. 테두리 · 글색은 그대로. 키보드 초점은 열기 버튼 → 닫기 순서(SEED 기본 초점 모양) | 6-10 |
| 접근성 | 열기 버튼에는 `aria-label` 을 따로 두지 않는다 — 문장 + 「보기」 글자가 이어 읽힌다(문장만 읽히고 행동이 없는 일 없음 · `policy-notice-open-label` 키는 쓰지 않는다). 닫기의 이름은 ux-writer 키. 띠는 `role=region` 이 아니라 일반 영역(소리 알림 · 자동 읽기 없음 — 열릴 때 끼어들지 않는다) | usability:접근성 |

### 21-2. 자리 · 간격 · 함께 설 때 (④ 보조 띠 묶음의 맨 위쪽 — pc-137)
| 항목 | 규칙 |
|---|---|
| 순서 | 본문 ①예시 띠 ②확인 필요 묶음 ③근처 진입 ④보조 띠 묶음 ⑤방문 목록. ④ 안에서 위 → 아래 **계정 지워짐 한 줄 > 변경 안내 띠 > 나머지 기존 띠 하나**(17-2 의 우선순위 함수 `pickBand` 가 정한 하나). 확인 필요 묶음보다 위로 올리지 않는다. **17-2 「한 번에 하나」의 고침**: 기존 넷 중 하나 + 변경 안내 띠(따로 한 줄)가 함께 설 수 있다. 변경 안내 띠는 `pickBand` 의 후보가 아니라 **따로 판단하는 자리**(`policy-notice-slot`)다 |
| 간격 | ④ 묶음 위(앞 요소와) `--seed-dimension-x3`, 묶음 아래(방문 목록 앞)는 목록의 기존 위 여백 `--seed-dimension-x5` 그대로. **묶음 안 띠와 띠 사이 `--seed-dimension-x2`**(같은 묶음임을 보이는 좁은 간격 · 띠 두 개가 하나의 덩어리로 읽힌다). 띠 단독이면 위 x3 · 아래 x5 |
| 리듬 확인 | 띠 높이(48/52) · 사이 8 · 위 12 · 아래 20 은 모두 4의 배수 — 앞뒤 요소와 같은 4px 격자. 닫아서 사라질 때 아래 요소가 올라오는 거리 = 띠 높이 + 위 간격(그 사이 간격은 함께 접힌다 — 간격이 남지 않는다) |
| 서는 곳 | 목록이 보이는 전체 보기(home.policy-notice) · 빈 기록함 `empty`(home.policy-notice-empty) · `account-deleted-empty` · `logged-out-faint` — 빈 계열은 띠가 **화면 머리 줄 바로 아래 · 빈 그림과 안내 묶음 위**에 서고, 주 행동 `start-photo-pick` 은 그대로다. **빈 계열 폭 맞춤(pn-04)**: 띠와 빈 그림 아래 안내 한 줄 상자(`logged-out-faint-note` · `empty-kept-note` · 계정 지워짐 한 줄)는 **둘 다 x = `--seed-dimension-spacing-x-global-gutter`(360 에서 17) · 폭 = 화면 − 34**로 같다(17-2 「좌우 gutter 안쪽」 · 하단 「올리기」와 같은 선). 띠의 값(17 · 326)이 맞고 안내 상자의 x 20 · 폭 320 은 빈 그림 묶음 안쪽 여백이 더해진 어긋남이라 상자를 띠에 맞춘다. 안쪽 글 시작 = 상자 왼쪽 + 14. **서지 않는 곳**: 큰 로그아웃 안내 `logged-out` · 확인 필요 보기(`?view=needs-check`) · 예시 모드(`?demo=1`) · loading · error(저장 불가 안내가 더 급함) · 설정 · 다른 화면 |
| 가림 금지 | 띠가 서도 **주 행동은 띠가 없을 때와 같은 자리 · 같은 크기**다(하단 고정 바 `upload-button` / `start-photo-pick` 은 안 움직이고, 띠는 본문 안이라 바를 가리지 않는다) |

### 21-3. 접기 값 — 360×800 · 390×844 (pc-138 · pc-79 의 확장)
| 항목 | 값 |
|---|---|
| 한 식 | **첫 방문 카드 아랫면 ≤ 화면 높이 − 하단 바 80** — 360×800 에서 **y ≤ 720**, 390×844 에서 **y ≤ 764**(바 80 = `--seed-dimension-x13` 52 + 위 `--seed-dimension-x3` 12 + 아래 `--seed-dimension-x4` 16, 17-2 와 같음). 변경 안내 띠가 서면 **52 + 위 간격 12 = 64**(한 줄이면 60)를 식에 더한다(띠 사이 8 포함) |
| 접는 순서 | ① 기존 보조 띠를 **권유 띠 > 로그아웃 안내 > 올리지 못한 기록** 순(약한 것부터)으로 접는다 · **계정 지워짐 한 줄 · 변경 안내 띠는 접지 않는다**. ② 접을 기존 띠가 없는데도 식이 깨지면 **③ 근처 진입을 그 열기에서 접는다**(`display: none` — 닫은 것으로 세지 않는다 · 다음에 여유가 있으면 다시 선다) ③ 그래도 깨지면 **받아들인다** — 더 접지 않고 스크롤 한 번으로 첫 카드가 닿게 하며 측정한 높이를 build-log 에 적는다 |
| 판단 시점 | 첫 그림 전 `useLayoutEffect` — 보였다 사라지는 깜빡임 없음 · 모션 없음. 목록이 도착한 뒤 · 창 크기가 바뀐 뒤 같은 식으로 다시 본다(이때 접히는 것은 d4 `exit`). 접힘은 「봤다」 표시를 남기지 않는다 |
| 빈 계열 | `policy-notice-empty` · `account-deleted-empty` · `logged-out-faint` 에서는 **360×800 첫 화면 안에 `start-photo-pick` 전체가 있다**(아랫면 ≤ 800). 띠 + 다른 요소 때문에 밀리면 ③ 근처 진입(있다면) → 빈 그림 높이가 남은 높이 안에서 줄어든다(그림 `object-fit: contain`). 주 행동 버튼과 띠를 줄이지는 않는다 |

### 21-4. 등장 · 닫힘 모션 (6절 기존 토큰만 · 새 시간 단계 없음)
| 동작 | 값 | 근거 |
|---|---|---|
| 처음 나타남 | **모션 없음** — 기록함이 그려진 첫 그림에 이미 서 있다(자리 `policy-notice-slot` 을 처음부터 잡아 목록이 밀리지 않는다 · 목록 응답과 같은 시점에 판단). 깜빡임 · 뒤늦게 올라옴 금지 | 17-2 · 6-7 ⑤ |
| 닫기 | 투명도 **d2 100ms · `--seed-timing-function-exit`** → 높이(위 간격 · 아래 8 간격 포함) 접힘 **d4 200ms · `exit`**, 접히는 동안 누름을 받지 않는다. 목록이 같은 d4 로 올라온다(한 동작에 움직이는 덩어리는 이 접힘 하나 — 6-11). 초점은 접힌 자리 다음 요소(화면 제목 줄)로 옮긴다 | 6-3 · 6-8 · 6-11 |
| 「보기」(열기) | 읽은 것으로 **저장만** 하고 화면 상태는 바꾸지 않는다(떠나는 화면이 움직이지 않는다) — 화면 전환(들어가기 d5)이 덮는다. 돌아온 기록함은 **첫 그림부터 띠가 없다**(모션 없음) | 6-4 · 6-7 |
| 기간 끝 · 시각 경과 | 열려 있는 동안 날짜가 바뀌어도 그 자리에서 사라지지 않는다(다음에 기록함을 열 때 다시 계산 — 목록이 갑자기 올라오지 않는다) | usability:예측가능성 |
| **움직임 줄이기** (`prefers-reduced-motion: reduce`) | 높이 접힘은 **즉시**(크기 변화를 끈다), 투명도 d2 페이드는 남긴다. 눌림 바탕 색은 즉시 | 6-14 |
| 저장 실패 | 닫아도 저장이 안 되면 오류 안내 없이 **그 열기 동안만** 접혀 있다(F21-c). 모션 · 문구 모두 평소 닫기와 같다 | F21-c |

### 21-5. 설정 처리방침 줄 보조 문구 `policy-notice-hint` (settings.policy-notice)
| 항목 | 규칙 | 근거 |
|---|---|---|
| 부품 | 기존 `privacy-row`(SEED `ListItem` — `ListContent` 안 `ListTitle` + **`ListDetail`**) 한 줄 안에 둔다 — **줄 밖 별도 요소가 아니다**(눌림이 라벨과 보조 문구에 함께 걸린다). 약관 건이 생기면 `terms-row` 에 같은 모양(F22) | 13-10 · law:유사의 법칙 |
| 글자 · 색 | 라벨 `t4Regular` `--seed-color-fg-neutral`(기존 그대로 · 흐리게 하지 않는다) → 보조 문구 `t3Regular` **`--seed-color-fg-neutral-muted`**(`ListDetail`) — 라벨 · 보조 문구 모두 먹 위계 아래 한 단계. 대비 **4.5:1 이상**(페이지 면 위 muted — measure 로 확인, 17-2 와 같은 색) · 색 강조 · 굵게 · 배지 · 점 없음. 날짜 숫자는 `font-variant-numeric: tabular-nums` | ui-detail:A · usability:접근성 |
| 간격 · 높이 | 라벨 ↔ 보조 문구 **정확히 `--seed-dimension-x1`(4)**(SEED `ListDetail` 기본 여백에 앱 CSS 여백을 더하지 않는다 — 둘 중 하나만 · 실측 6 은 어긋남 pn-02, 줄 높이 약 68). 줄 높이 = 내용 + 위아래 `--seed-dimension-x3`(12), **최소 `--seed-dimension-x14`**(56 — 기존 줄 48 에 한 줄(18) + 4 를 더해도 4의 배수로 맞춤). 보조 문구는 **한 줄**(`white-space: nowrap`이 아니라 한 줄에 들어가는 문구를 ux-writer 가 쓴다 — 360 에서 글 칸 ≈ 360 − 32 − 오른쪽 `›` 영역). 줄 사이 구분선 · 앞 구역과 간격은 정보 구역의 기존 값(13-10)을 그대로 | 13-10 · ui-detail:B·C |
| 줄맞춤 | 라벨 · 보조 문구의 왼쪽 `x` 가 같고(= `--seed-dimension-spacing-x-global-gutter`), 오른쪽 `›`(`--seed-color-fg-neutral-subtle`)는 줄 세로 가운데 · 기존 줄과 같은 `x`. 보조 문구가 있어도 `›` 가 위로 쏠리지 않는다 | ui-detail:D |
| 눌림 | 줄 전체가 하나로 눌린다 — 기존 `ListItem` 눌림(6-10)을 그대로(보조 문구만 따로 눌리지 않는다). 높이 56 이 모두 눌림 영역 | ui-detail:H |
| 다른 줄과의 구분 | 보조 문구가 있는 줄은 이 줄 하나뿐이라 줄 높이가 달라진다 — **의도된 차이**(날짜 알림). 기간 밖에는 보조 문구가 없고 줄은 기존 48 이다. 정보 구역의 다른 줄(`terms-row` · `contact-row` · `version-row`)은 그대로 | usability:일관성 |

### 21-6. 처리방침 「바뀌는 점」 요약 상자 `policy-change-summary` (policy-document.notice — 20-20 · 12-4 와 같은 상자)
| 항목 | 규칙 | 근거 |
|---|---|---|
| 자리 | 문서 제목(`t7Bold`) → 시행일 줄(`t3Regular` muted, 제목과 `--seed-dimension-x1`) → **요약 상자**(시행일 줄 아래 `--seed-dimension-x3`) → `Divider`(상자 아래 `--seed-dimension-x3`) → 목차 Accordion. **순서: 요약 → 구분선 → 목차**(기간 밖 default 의 제목 → 시행일 → 구분선 → 목차 골격과 같고 상자만 시행일 줄과 구분선 사이에 낀다). 기간 밖에는 상자가 없고 위 순서가 기존 그대로다 | 13-10 |
| 부품 | SEED `Callout tone=neutral` — 면 `--seed-color-bg-neutral-weak` · 모서리 `--seed-radius-r3` · 좌우 `--seed-dimension-spacing-x-global-gutter` · **아이콘 없음 · 닫기 없음 · 눌리지 않음**(읽기 글 — `›` · 눌림 면 없음) = 20-20 의 상자와 **같은 모양 · 같은 값**. 띠(21-1)와 달리 테두리를 두지 않는다(상자는 읽을 글이고 띠는 알림이다) | 12-4 · 20-20 · ui-detail:H |
| 짜임 · 글자 (위계 제목 > lead > 항목 > 끝 안내) | ① **제목** `Callout.Title` **`t4Bold`** `--seed-color-fg-neutral`(문구는 content.json 의 요약 제목 키) → ② 아래 `--seed-dimension-x1`(4) **lead 줄**(`policy-change-lead-before/-after` — 제목에 붙는 보조 줄 · 문구는 content.json) `t3Regular` **`--seed-color-fg-neutral-muted`**(종이 약한 면 위 5.1:1 ≥ 4.5) → ③ lead 아래 **`--seed-dimension-x3`(12)** 띄우고 **변경 항목들** `t3Regular` `--seed-color-fg-neutral`(먹) — 항목은 **왼쪽 `--seed-dimension-x3`(12) 들여쓴다**(제목 · lead 의 시작선보다 12 안쪽 · 점 · 번호 없음), **항목 사이 `--seed-dimension-x2`**(13-10 목록 간격과 같음) → ④ **끝 안내**(문구는 content.json `policy-change-current-before` · `policy-change-request-before/-after` — 여기에 옮겨 적지 않는다) 위 `--seed-dimension-x3` 띄우고 `--seed-color-fg-neutral-muted`, **들여쓰기 없음**(제목 시작선). 한눈에 갈림: 제목 · lead 는 4 간격으로 한 묶음, 항목은 12 떨어져 들여써서 따로 선 목록, 끝 안내는 12 떨어진 약한 글. lead 가 항목 사이 8 간격이 아니라 4 · 12 라 첫 항목으로 읽히지 않는다. 글은 20-20 의 muted 가 아니라 먹이다(항목) — 요약은 이 화면의 **읽을 내용**이고 본문(`t4Regular` 먹)보다 한 단계 작은 `t3` 로 위계를 낮춘다. 문장 단위 줄(`Sentences` 20-20) 또는 짧은 목록 | 20-20 · ui-detail:A·G · law:근접의 법칙 |
| 줄 · 폭 | `keep-all` + `pretty`(13-10), 최대 항목 한 개 두 줄 · 상자 전체 360×800 에서 **첫 화면 안에 목차 머리까지 보이게**(높이 숫자 목표 대신 아래 조건으로 판정: ⓐ 목차 머리(윗면)가 360×800 · 390×844 첫 화면 안 ⓑ 항목은 각 최대 두 줄 ⓒ 끝 안내 두 줄 이내 ⓓ 문장 가운데 꺾임 피함 — 문구 몫(ux-writer). 근거 실측: 360 은 시행 전 상자 217 · 목차 윗면 367, 390 은 목차 윗면 375 — 모두 첫 화면 안. 조건을 넘으면 ux-writer 가 줄인다) | pyramid-3 |
| 시행 전 · 뒤 | 같은 상자 · 같은 값이고 말만 다르다(시행 전 · 뒤 키 `-before` / `-after` — F21-b · pc-141). 상자 높이가 달라져도 요소 · 간격은 그대로 | F21 |
| **문구 고르기 · 항목 수 (policy-2026-12-21 보강)** | 상자의 문구는 **그 건의 `copyKey` 접두어**로 고른다: `screens.policy-document.notice.{copyKey}-policy-change-{title · lead-before · lead-after · item-1..n · current-before · request-before · request-after}`(처리방침 `privacy-2026-12-21` · 약관 `terms-2026-12-21`). **항목 수 n 은 그 묶음에 있는 `item-N` 개수만큼**(지금 3 — 고정하지 않는다 · 있는 키까지만 그린다). 위 짜임 · 값 · 위계는 그대로이고 키 이름만 건별로 바뀐다(옛 접두어 없는 키 `policy-change-*` 는 새 건에 쓰지 않는다) | F21 · usability:정확성 |
| **약관 문서에도 서는 상자** | `policy-document?doc=terms` 에도 **같은 요약 상자**가 선다 — 건은 그 문서의 건(`pickDocumentNotice('terms')`, 21-7 「문서 요약」 규칙)으로 고르고, 모양 · 자리(시행일 줄 → 상자 → 구분선 → 목차) · 값 · 줄 조건(ⓐ~ⓓ)은 처리방침과 **완전히 같다**(새 요소 · 새 값 없음). 약관 시행일 줄은 `terms.doc-effective-date`(「시행일 {date}」)가 건의 `effectiveDate` 에서 채운다. 두 문서에서 각자 자기 건만 보이고 서로 섞이지 않는다 | law:유사의 법칙 · usability:일관성 |

**같은 문서의 건이 둘 이상 기간 안 (first-run 뒤 작은 묶음 2026-12-28 · pc-140 보완 · usability:정확성):** 요약 상자를 **기간 안인 건마다 하나씩** 시행일이 이른 건부터 위에서 아래로 세운다(상자 사이 `--seed-dimension-x3` · 모양 · 키 규칙은 위 그대로 · 각 상자의 날짜 · 시행 전/뒤 말은 그 건의 것). 한 건만 보이면 띠 「보기」로 들어온 문서에 다른 건의 요약이 서기 때문이다. 시행일 줄은 지금처럼 그 문서의 **가장 늦은 시행일** 하나이고, 앞 날짜는 위 상자가 말한다. 건이 하나면 지금과 같다. 「목차 머리가 첫 화면 안」(ⓐ)은 상자가 하나일 때만 판정하고, 둘 이상이면 **첫 상자 전체와 둘째 상자의 제목**이 360×800 첫 화면 안이면 된다. 설정 보조 문구는 한 줄 그대로(pc-140).

### 21-7. 변경 건 데이터 · 시행일 한 곳 · 보이는 기간 (구현은 한 파일 · 한 함수 — 앱 · 가짜 응답 · 문서가 같은 값을 읽는다)
**변경 건 한 건의 구조** (코드 한 곳, 제안 파일 `src/lib/policy-notices.ts` — 이름은 구현이 정한다):
| 칸 | 값 | 설명 |
|---|---|---|
| `id` | 문자열(예 `privacy-2026-12`) | 변경 건 하나의 이름. **새 건은 새 id** — 앞 건을 닫은 브라우저에도 띠가 다시 선다. 닫음 저장 키 = `policy-notice-seen:` + id(브라우저 설정값 · 기록이 아니라 삭제가 지우지 않는다 · F21 규칙) |
| `document` | `privacy` \| `terms` | 대상 문서. 띠 「보기」 · 설정 줄 · 요약 상자가 이 값을 따라 문서를 고른다 |
| `effectiveDate` | `YYYY-MM-DD`(한국 날짜) | **시행일 — 이 한 칸이 날짜의 유일한 출처다.** 처리방침 문서의 시행일 줄 · 띠 · 설정 보조 문구 · 요약 · build-log 배포 전 확인이 모두 여기서 나온다(문서 본문에 날짜를 따로 적지 않는다). 시행일 = **띠 배포일 + 7일**(pc-142) — 배포가 미뤄지면 이 한 칸만 고친다(공지 시작일도 함께 밀림) |
| `noticeDays` | `7` \| `30` | 공지 일수(불리한 변경은 30 · 법률 판단은 범위 밖 — 이번 건 7) |
| `copyKey` | content.json 키 묶음 이름 | 띠 · 보조 문구 · 요약의 문구 키(문구 자체는 content.json — ux-writer) |
**날짜 값 (모두 한국 시각 Asia/Seoul 의 달력 날짜 — 기기 시간대와 무관)**
| 값 | 식 |
|---|---|
| 오늘 | `nowKst()` 한 함수 — `Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Seoul' })` 로 `YYYY-MM-DD` 를 만든다. 캡처 픽스처의 고정 시계(`before-effective` · `after-effective`)도 이 함수 하나만 바꾼다 |
| 공지 시작일 | `effectiveDate − noticeDays`(날짜 계산 — 시각을 섞지 않는다) |
| 보이는 기간 끝 | `effectiveDate + 7`(상수 `NOTICE_AFTER_DAYS = 7` 한 곳 · **포함**) |
| 단계 | 오늘 < 공지 시작일 → **없음** · 공지 시작일 ≤ 오늘 < `effectiveDate` → **`before-effective`** · `effectiveDate` ≤ 오늘 ≤ 보이는 기간 끝 → **`after-effective`** · 오늘 > 보이는 기간 끝 → **없음**(닫지 않았어도 띠 · 보조 문구 · 요약이 모두 사라진다 — 한국 시각 0시에 맞춰 다음에 화면을 열 때) |
| 대상 건 고르기(pc-140) | 띠: **접지 않은** 건 중 아직 시행되지 않은 건의 시행일이 가장 이른 건 → 없으면 시행된 건 중 시행일이 가장 늦은 건. 설정 보조 문구: 같은 문서의 건 중 같은 규칙의 한 건(접음과 무관). 문서 요약: 같은 문서의 기간 안 건 전부(21-6) |
| 화면에 쓰는 날짜 말 | 「○월 ○일」 — `effectiveDate` 의 월 · 일만(연도 생략 · 앞 0 없음) · 코드에서 문구 키에 값으로 채운다(`{date}`). 한글 · 통화 · 퍼센트를 코드에 직접 쓰지 않는다(`lint-code-copy`) |
**배포 전 확인(코디네이터 · 배포 허락 직전)**: 배포 예정일(한국 시각)로 `effectiveDate ≥ 배포일 + 7` 인지 데이터 한 칸을 대조하고 다르면 그 한 칸만 고친다.
**policy-2026-12-21 건 데이터 (사용자 결정: 새 판 시행일 2026-12-21)**: `privacy-2026-12-21`(`document: privacy`) · `terms-2026-12-21`(`document: terms`) 두 건 모두 `effectiveDate: 2026-12-21` · `noticeDays: 7` · `copyKey` = 건 id. 배포 전 확인은 그대로 — 두 건 모두 **배포일 + 7 ≤ 2026-12-21**(= 배포일 2026-12-14 이전)이어야 하고, 어긋나면 두 칸만 같이 고친다. **기존 OCR 건(`privacy-2026-12` · 시행 12-09)은 끝난 건이라 `NOTICES` 에서 빼도 된다**(판단: 그 건의 공지 기간이 12-16 에 끝나고 새 건이 문서 시행일을 대신한다 — 두 건이 겹쳐 서는 구간이 없게 하려면 빼는 쪽이 단순하다. 뺀 뒤 옛 닫음 저장 키 `policy-notice-seen:privacy-2026-12` 는 읽히지 않아 남아도 무해). 빼지 않고 두는 경우에도 21-7 「대상 건 고르기」가 시행일이 더 늦은 새 건을 고른다.

**`privacy-photo-access` 건 (사용자 허락 2026-12-28 · 안드로이드 앱의 사진 접근 권한 설명 추가):** `id` · `copyKey` = `privacy-photo-access` · `document: privacy` · `effectiveDate: 2027-01-05` · `noticeDays: 7`. 웹 배포일 2026-12-29 + 7일이다. 배포가 미뤄지면 `effectiveDate` 한 칸만 고친다. 처음 쓰는 사람에게 진행 중인 건의 띠를 숨기는 규칙(F26)은 그대로다.

**날짜별로 보이는 안내** (한국 날짜 · 기존 이용자 · 처리방침 `privacy-notify` 시행 12-31 · 새 건 시행 01-05):

| 날짜 | 기록함 띠 (접지 않은 건 중 pc-140) | 설정 보조 문구 | 처리방침 요약 (21-6) | 시행일 줄 |
|---|---|---|---|---|
| 12-28 (배포 전) | `privacy-notify` 시행 전 → 접었으면 12-21 처리방침 · 약관 건 | `privacy-notify` | `privacy-notify` (지금 배포본은 한 건) | 12월 31일 |
| 12-29 ~ 12-30 | `privacy-notify` → 접은 다음 들어올 때 새 건 | `privacy-notify` | `privacy-notify`(시행 전) · 새 건(시행 전) | 1월 5일 |
| 12-31 ~ 01-04 | 새 건(시행 전) → 접은 다음 들어올 때 `privacy-notify`(시행 뒤) | 새 건 | `privacy-notify`(시행 뒤) · 새 건(시행 전) | 1월 5일 |
| 01-05 ~ 01-07 | 새 건(시행 뒤 · 시행일이 더 늦음) → 접은 다음 `privacy-notify` | 새 건 | 두 건(시행 뒤) | 1월 5일 |
| 01-08 ~ 01-12 | 새 건 | 새 건 | 새 건 | 1월 5일 |
| 01-13 ~ | 없음 | 없음 | 없음 | 1월 5일 |

`privacy-notify` 띠는 새 건의 띠를 접지 않는 사람에게는 12-31 부터 서지 않지만, 새 건의 띠 「보기」 · 설정 줄로 들어간 문서에 두 요약이 함께 서서 내용은 놓치지 않는다. 띠 고르기 순서는 바꾸지 않는다.

**끝난 건 빼기:** 보이는 기간이 끝난 건은 `NOTICES` 에서 뺄 수 있되, **그 문서의 시행일 줄 날짜를 주는 마지막 건은 빼지 않는다**. `terms-2026-12-21` 은 약관의 유일한 건이라 남긴다(빼면 시행일 줄에 날짜가 안 채워진다). `privacy-2026-12-21` 도 **이번 묶음에서는 남긴다** — 캡처 픽스처 시계(`before-effective` · `after-effective`)가 가장 이른 시행일에서 셈해 두 문서가 함께 쓰므로, 빼면 픽스처를 다시 짜야 하고 남겨도 기간 밖이라 보이지 않는다.

### 21-8. 상태 구성 (seed-map 과 같음) · 확인(measure) 항목
| 화면 · 상태 | 새로 서는 요소 | 바탕 |
|---|---|---|
| home.`policy-notice` | `policy-notice-band` · `policy-notice-open` · `policy-notice-dismiss` (21-1 ~ 21-4) | home.default 와 같고 위에 띠 |
| home.`policy-notice-empty` | 같은 세 요소 | home.empty 와 같고 위에 띠 |
| settings.`policy-notice` | `policy-notice-hint`(`privacy-row` 안 `ListDetail`) | settings.default |
| policy-document.`notice` | `policy-change-summary` · `policy-change-title` · `policy-change-item` · `policy-change-footnote` | policy-document.default |
- **policy-2026-12-21 상태 구성 (screens.json 변경 없음)**: ① 약관 요약은 새 상태 없이 `policy-document.notice` 상태를 **`?doc=terms` 와 함께** 연다(`?state=notice&doc=terms` — 상태 id 는 그대로, 문서 선택만 `doc` 값이 한다). 캡처 · measure 는 처리방침(`doc` 없음)과 약관(`doc=terms`) **둘 다 360×800 · 390×844 · `before-effective` · `after-effective`** 로 본다(ⓖ 항목 그대로 · 약관 상자에서도 같은 값). 새 상태가 꼭 필요하다는 판단은 **없다 — 「G2 필요」 없음**(`terms-notice`(required: false)는 칸 없는 채 그대로). ② **처리방침 5절 국외 이전 줄 `doc-section-5-item-6..11`(6줄)은 기존 조항 항목(`doc-section-N-body` 의 항목 줄)과 같은 모양**이다 — 새 요소 · 새 값 없음, 줄 수만 늘어 5절 본문이 길어진다(Accordion 안이라 접힘 전 첫 화면 높이에 영향 없음).
- **문구 키 연결 (seed-map contentKey · ux-writer 실제 키 기준, 2026-12-02)**: 화면 공통 요소(지도 · 검색 · 설정 · 월 머리 · 올리기 · 계정 지워짐 띠 · 설정 줄 · 문서 목차 · 조항)는 바탕 상태(home.default · home.empty · settings.default · policy-document.default)의 키를 가리킨다. 새 요소만 자기 상태 키: 띠 문장 `policy-notice-text-before/-after/-terms-before/-terms-after` · `policy-notice-open`(열기 버튼 `aria-label` 없음 — 문장 + 「보기」 이어 읽기 · `-open-label` 키는 지운다) · `policy-notice-dismiss` · 설정 `policy-notice-hint-before/-after` · 요약 `policy-change-lead-before/-after`(머리 아래 한 줄) · `policy-change-item-1~3` · `policy-change-current-before` · `policy-change-request-before/-after`. 날짜 값은 `common.format.date-full`.
- **확인(measure)** (구현 뒤 `design/04-build/evidence/` · 360×800 · 390×844 둘 다 · 픽스처 `before-effective` · `after-effective`): ⓐ 띠 높이 48/52 · 위 간격 12 · 띠 사이 8 · 아래 20(목록 앞) ⓑ 띠 글 대비 ≥ 4.5(먹 14.4 어림) · 설정 보조 문구 대비 ≥ 4.5 · 닫기 X 대비 ≥ 3 ⓒ 열기 · 닫기 눌림 영역 ≥ 48×48 이고 서로 겹치지 않음 ⓓ 「보기」 오른쪽 끝 x 와 닫기 영역 왼쪽 끝 x 사이 간격 = 0(닫기 영역 가운데가 끝에서 24 · 보이는 X 16) · 글 첫 글자 x = 띠 왼쪽 + 14 ⓔ 360 조합 `before-effective-stack` · `before-effective-no-fold` · 빈 계열 3종에서 첫 방문 카드 아랫면 ≤ 720 (또는 접는 순서 ③ 의 측정 높이를 build-log 에) · `start-photo-pick` 전체가 첫 화면 안 ⓕ 설정 줄 높이 ≥ 56 · 라벨 · 보조 문구 왼쪽 x 같음 · `›` 가 줄 세로 가운데 ⓖ 요약 상자: 목차 머리 윗면 y < 첫 화면 높이(800 · 844) · 항목 줄 수 ≤ 2 · 끝 안내 줄 수 ≤ 2 · 위 · 아래(구분선) 간격 12 · 제목 → lead 4 · lead → 첫 항목 12 · 항목 들여쓰기 12 · 항목 사이 8 · 끝 안내 위 12 · lead 대비 ≥ 4.5 · 상자 안 좌우 안쪽 여백이 12-4 상자와 같음 ⓗ 움직임 줄이기에서 띠 닫기 접힘이 즉시 · 페이드만 남음 ⓘ 띠 · 보조 문구 · 요약의 날짜가 `effectiveDate` 와 모두 같음.

### 21-9. 사용자 확인이 필요한 값 · 변경 기록 (rules-builder 2026-12-02)
- 확인 요청(visual-spec `uncataloged` 에 pending 으로 올림): ① 변경 안내 띠의 구분 셋(테두리 1px · 글 먹 · 「보기」 밑줄) ② 설정 줄 최소 높이 56 ③ 요약 상자 글 먹(20-20 의 muted 와 다름 — 읽을 내용이라서).
- 변경: 17-2 「한 번에 하나」는 「기존 넷 중 하나 + 변경 안내 띠」로 읽는다(21-2). 다른 절의 값은 바꾸지 않았다. `src/preview/` · `status` 변경 없음(draft/confirmed 표시는 사용자 몫 — 이 절을 더한 뒤 G3 재승인이 필요하다).

### 21-10. 작은 정리 H 묶음 (rules-builder 2026-12-03)
- 4-1 재배선 표에 `--seed-color-stroke-neutral-contrast` → `--op-ink` 한 줄 추가(초점 · 켜짐 · 강조 선 전용, 영향 부품 · 대비 계산 포함). 4-1 영향 부품 단락 · 입력 칸 선 굵기 행 · 16절 이유 칩 켜짐 · 19-4 묶음 핀 고리 · visual-spec 해당 값의 「먹」 서술을 재배선 값에 맞춤. 규칙 값 변화 없음(차가운 검정 → 앱 먹색, 눈으로 구분 불가). `status` 는 요청대로 draft 로 둠(재확정은 `/approve G3`). `src/` · `src/preview/` · content.json · seed-map · custom-registry 변경 없음(토큰 이름 같음). **구현 필요**: brand.css 에 `--seed-color-stroke-neutral-contrast: var(--op-ink)` 한 줄(라이트·다크 선택자 둘 다) — prototype-builder.

### 21-11. 시작 준비 중 빈 화면 없음 (ps-01 · Minor · rules-builder 2026-12-12 · policy-2026-12-21 라운드)
- 규칙 한 줄: **시작 준비(저장 되살림 · 사진 이전 `migratePhotos`)가 끝나 첫 화면을 그릴 수 있을 때까지 빈 종이색 화면을 보이지 않는다 — 앱(안드로이드)은 시작 화면(스플래시)을 그대로 유지하고(숨기는 시점 = 시작 준비 끝), 웹은 홈의 기존 로딩 뼈대(`home.loading` — 13-7 뼈대 일치 · 6-6 기다림 · 최소 표시)를 먼저 보인다.** 새 문구 · 새 부품 · 새 상태 · 새 시간 단계 없음(문구는 뼈대 쪽 기존 `loading-text` 그대로).
- 구현 요점: 앱은 시작 준비 약속이 끝난 뒤에만 스플래시를 숨긴다(오래 걸려도 스플래시가 이어진다 — 종이색 빈 화면 구간 없음). 웹은 준비가 끝나기 전 첫 그림부터 `home.loading` 을 그린다(6-6 의 d4 기다림 · d6 최소 표시 · d3 뼈대 → 본문 그대로). 준비 시간이 이 안이면 사용자는 아무 변화도 느끼지 못한다. 움직임 줄이기는 6-14 그대로(뼈대 고정 바탕).
- 근거: law:도허티 임계 · usability:반응성 · usability:예측가능성 · 6-6.

## 22. 재방문 알림 「지난 평가 함께 보이기」 규칙 (rules-builder 2026-12-03 · 사용자 지적 「알림이 지난 평가까지 알려줘야」 · 계약 pc-145 · pc-146 · pc-147)
> 범위: `revisit-notification` 만. 시안 2안 없음(기존 방향 A + B 순간 유지 · 범위 수정). 새 SEED 토큰 · 새 Custom 부품 · 새 시간 단계 없음 — 기존 `NotificationPreview` 의 상태 구성과 문장 모양만 바뀐다. 문구는 ux-writer(content.json) 몫이고 여기서는 **자리 · 모양 · 줄이는 순서**만 정한다.

### 22-1. 상태 구성 (seed-map 과 같음)
| 상태 | 카드 문장 | 펼침 단추(`notification-expand`) | 카드 아래 | 주 행동 |
|---|---|---|---|---|
| `default` — 지난 방문에 평가 있음 | **지난 평가 문장**(22-2) `default.rated-sentence` · 이유 없는 방문은 `default.rated-sentence-no-reason` · 메뉴 기록 없는 방문은 `default.rated-sentence-no-menu` · `default.rated-sentence-no-menu-no-reason`(날짜가 메뉴 자리) | **없다**(펼칠 것이 없다 — 눌러도 빈 칸이 열리는 단추를 두지 않는다, usability:예측가능성) · 카드 위줄 높이 `--seed-dimension-x12` 는 그대로 | 곁글 `mock-note` 하나 | 알림 열기(`open-notification`, 카드 전체) |
| `unrated` — 지난 방문에 평가 없음 | 기존 문장(`common.notification.repeat`) | 있다 → 펼치면 `notification-actions`(22-3) | 접힘: `expand-hint` + `mock-note` · 펼침: `rate-prompt` + 평가 버튼 3 + `mock-note` | 알림 열기 |
| `rated` — `unrated` 에서 액션을 눌러 저장됨 | 기존 문장(`unrated` 와 같은 카드) | 눌렀을 때의 펼친 모양 그대로 | 저장 확인 상자(22-4) + `기록 보기` · `바꾸기` + `mock-note` | 없음(확인 문구만) |
- `default` 에서는 `rated` 에 닿지 않는다(이미 평가가 있어 다시 묻지 않는다). `rated` 의 「바꾸기」는 `unrated` 의 펼친 모양(평가 버튼 3)으로 돌아간다.
- 카드 크기: `default` 는 접힌 정사각 그대로(펼침 없음). 카드 문장 칸의 높이는 **두 줄**이 최대라 `unrated` 의 기존 문장과 같다 — 스크림(4-1) 높이 · 사진 비율은 지금 값 유지(근거: ui-detail:D · law:작업 기억).

### 22-2. 지난 평가 문장 (`default`) — 한 문장 · 세 조각 · 최대 두 줄
형식은 한 문장: 「지난번엔 **메뉴** · **평가** · 이유」(이유는 최대 1개, 없으면 이유 조각과 앞 점이 통째로 빠진다). 알림 본문이므로 **한 문장이 알림 한 장**이다 — 줄 바꿔 세 칸으로 나누지 않는다.
| 항목 | 규칙 | 근거 |
|---|---|---|
| 부품 | 지금 카드 문장 자리의 `Text`(`t4Regular` · 글자색은 사진 있음 `--seed-color-fg-neutral-inverted` / 사진 없음 `--seed-color-fg-neutral`) 그대로. 새 면 · 칩 · Badge 없음 | prd · usability:일관성 |
| 평가는 **글자**로, 작은 표시(Badge · 칩)로 넣지 않는다 | 이유 ① 카드 전체가 눌리는 한 덩어리 사진이라 안에 면이 있는 조각(Badge)을 두면 따로 눌릴 것 같다(ui-detail:H) ② SEED `Badge` 는 밝은 면용이라 사진 · 스크림 위에서 대비가 보장되지 않는다 ③ 알림 본문은 한 문장이라야 읽기 도구가 문장째 읽는다. 대신 **평가 낱말만 `t4Bold`**(메뉴 · 이유는 `t4Regular`) — 글자색은 한 가지로 두고 굵기로만 위계를 준다(근처 목록 줄에서 평가 `Badge` 가 메뉴 · 이유보다 눈에 먼저 들어오는 위계와 같은 순서) | ui-detail:A · H |
| 위계 | 평가(굵음) > 메뉴 · 이유(보통) — 이유를 흐린 색으로 낮추지 않는다(사진 위 대비를 측정해야 하는 새 색을 만들지 않는다) | ui-detail:A |
| 조각 순서 · 말 | 메뉴 → 평가 → 이유 (SCR-12 근처 목록 줄의 읽는 순서와 같다). 평가 낱말 = visit-detail 의 평가 글자(좋음 · 보통 · 별로), 이유 낱말 = SCR-12 의 짧은 이름(`nearby.reason-short-*`, 6자 이내). 이유가 여럿이면 **정해진 목록 순서의 첫째 하나**(pc-145, 고른 순서가 아님) | 일관성 · pc-145 |
| 줄 수 | **최대 2줄**(`maxLines=2` · 낱말 단위 줄바꿈 `copy`). 390 · 360 모두 같다 — 폭에 따라 줄 수 규칙을 따로 두지 않는다. 360 카드 글 칸 ≈ 296(화면 360 − 좌우 gutter − 카드 안 좌우 `--seed-dimension-x4`), 390 ≈ 326 | ui-detail:G · 13-7 |
| **줄이는 순서(pc-145)** | 문장 **끝에서부터** 줄어든다 = **이유 → 평가 → 메뉴** 순. 두 줄을 넘으면 `maxLines` 말줄임이 끝(이유)부터 자른다. 보통 길이의 메뉴(한 줄 안)에서는 두 줄 안에 평가가 남고, 이유만 말줄임으로 사라지거나 줄어든다. 개수 표시(「+n」 · 숫자)는 만들지 않는다 | pc-67 · pc-145 |
| 평가 낱말은 안 쪼갠다 | 평가 낱말은 `white-space: nowrap`(한 낱말) — 줄 끝에서 글자 중간에 꺾이지 않는다 | ui-detail:G |
| 가운뎃점이 줄 머리에 오지 않는다 | 구분점 「 · 」은 **앞 조각에 붙어 줄 끝에 남는다** — 구현 힌트: 문구의 ` · ` 앞 공백을 줄 안 끊김 공백(U+00A0)으로 바꿔 그린다(문구 값은 그대로). 평가 · 이유 조각을 `Text` 안의 `span` 으로 나누어 그린다(문구 템플릿의 `{menu}` · `{rating}` · `{reason}` 자리에서 나눔 — 새 문자를 코드에 쓰지 않는다) | ui-detail:G |
| 이유 없는 방문 | `rated-sentence-no-reason` — 같은 모양에서 이유 조각만 빠진다(자리를 비워 두지 않는다) | usability:일관성 |
| **메뉴 기록이 없는 방문**(rn-03) | 메뉴 조각 자리에 **방문 날짜**를 넣는다 — 「지난 {date} 방문은 · {rating} · {reason}」. 「지난번엔 · 별로」처럼 점이 머리말 바로 뒤에 오는 빈칸 꼴을 만들지 않는다(코드가 빈 글자를 넣지 않는다). 날짜는 22-4 `rated-note-no-menu` 와 같은 꼴(「11월 19일」 · 날짜만 · 요일 없음)이고 **그 방문**의 날짜다(pc-146 — 같은 방문). 같은 방문의 SCR-12 근처 줄이 「메뉴 기록 없음」을 보이는 것과 달리, 알림은 사진 위 한 문장이라 「메뉴 기록 없음」을 문장에 넣지 않는다(없음을 알리는 글이 알림의 첫머리를 차지하면 사용자에게 득이 없다, writing:원칙9). 갈래 판정은 **메뉴 값이 비었는지**만 본다(공백만 있어도 없음) | usability:정확성 · usability:일관성 · pc-146 |
| 메뉴 없는 방문 · 이유 없음 | `rated-sentence-no-menu-no-reason` — 「지난 {date} 방문은 · {rating}」(날짜 + 평가 두 조각) | usability:일관성 |
| 메뉴 없는 문장의 모양 | 글자 모양은 그대로: 평가 낱말만 `t4Bold` · **날짜 머리말은 `t4Regular`**(굵게 하지 않는다 — 평가가 가장 먼저 눈에 들어오는 위계 유지). 날짜 머리말은 낱말 단위로 줄 바꿈하되 **날짜 「11월 19일」은 한 덩어리**로 둔다(코드가 날짜 안 공백을 U+00A0 로 — 「11월」 · 「19일」이 갈라져 두 줄에 걸치지 않게, ui-detail:G) | ui-detail:A · G |
| 메뉴 없는 문장의 줄임 | 줄이는 순서는 같다(끝에서부터 **이유 → 평가 → 날짜**). 날짜 머리말(약 13자)은 한 줄 안에 늘 들어가므로 정상 범위에서 날짜가 잘리는 일은 없다 — 평가 · 날짜는 항상 남고 이유만 줄어든다. 「+n」 표시 없음 | pc-145 |
| 접근성 | 카드 이름은 문장 전체(굵기는 읽기에 영향 없음) · 말줄임으로 가려진 이유는 읽기 도구에 전부 읽힌다(자르지 않은 문장을 `aria-label` 로) — `reasons-label` 키 규칙(16-6)과 같은 취지 | usability:접근성 |

SCR-12 와의 일치(일관성) — 같은 방문의 같은 정보이므로 **말 · 순서 · 선택 규칙이 같고**, 표현 매체만 면의 성격에 맞춘다:
| 정보 | SCR-12 근처 목록 줄(밝은 종이 면) | 알림 카드 문장(사진 위 어두운 스크림) |
|---|---|---|
| 지난 메뉴 | 별도 줄 `t3Regular` muted | 문장 첫 조각 `t4Regular` |
| 평가 | `Badge variant=weak tone=neutral` | **같은 글자**를 `t4Bold` 로(Badge 대신, 위 이유) |
| 이유 | 읽기 전용 글자 `t3Regular` muted · 개수 N(390: 2 · 360: 1) · 이유 사이 CSS 점 | **첫째 하나만**(pc-145) · 문장 안 글자 `t4Regular` · 구분은 문구의 ` · ` |
| 줄어드는 순서 | 이유가 가장 먼저(`flex-shrink`) → 평가 · 메뉴 안 줄임 | 이유가 가장 먼저(문장 끝에서부터) → 평가 → 메뉴 |
| 같은 방문 | 그 식당의 **가장 최근 방문**(메뉴 · 평가 · 이유 한 방문에서) | 같다(pc-146) — 더 옛 방문의 평가를 대신 쓰지 않는다 |

### 22-3. `unrated` — 펼친 영역에서 「지난 방문」 평가임을 밝힘
| 요소 | 규칙 | 근거 |
|---|---|---|
| `rate-prompt` | 평가 버튼 줄 **바로 위** 한 줄: `Text t4Medium` `--seed-color-fg-neutral-inverted` 가운데 정렬(곁글 `expand-hint` · `mock-note` 와 같은 가운데 줄). 펼쳤을 때만 보이고 접히면 같은 자리를 `expand-hint` 가 쓴다(**한 자리 · 한 번에 하나** — 힌트와 질문이 함께 서지 않는다). 면 · 테두리 · 눌림 없음(읽는 글, ui-detail:H) | ui-detail:A · H · Q-084 |
| 간격 | 카드 → 아래 묶음 `--seed-dimension-x4`(지금 값) · `rate-prompt` → 평가 버튼 줄 `--seed-dimension-x3`(지금 곁글 묶음 간격) · 버튼 줄 → `mock-note` `--seed-dimension-x3`. 새 간격 값 없음 | ui-detail:C |
| 평가 버튼 3 | 지금 그대로(`ActionButton neutralWeak medium` · 라벨 앞 선 아이콘 · 눌림 영역 높이 `--seed-dimension-x12` · 셋이 같은 폭). 문구 키만 `unrated.rate-*` | Q-116 · 13-6 |
| 줄 수 | `rate-prompt` 는 한 줄이 원칙(짧은 질문형 제목). 360 에서 두 줄이 되면 가운데 정렬 두 줄까지 허용하고 줄바꿈은 낱말 단위(`copy`) · 마지막 줄이 한 낱말만 남지 않게(13-7 합격 기준) | ui-detail:G |
| 모션 | 새 모션 없음 — 펼침은 6-3 그대로(카드 `d4` · `enter`). 질문은 평가 버튼 줄과 **같은 순간에 나타난다**(따로 늦추지 않음) | 6-11 |

### 22-4. `rated` — 저장 확인에 저장 대상을 밝힘 (pc-147)
- 부품 · 면 · 모서리는 지금 그대로: `Callout tone=neutral`(`--seed-color-bg-neutral-weak` · `--seed-radius-r3` · 글자 `--seed-color-fg-neutral`) + 왼쪽 인주 도장형 체크(14절 21행). `positive` · 초록은 쓰지 않는다(7절).
- 확인 문장은 **저장된 대상이 오늘이 아니라 지난 방문**임을 담는다: 메뉴가 있으면 `rated-note`(「지난번 {menu}에 {rating} 평가를 남겼어요」 꼴), **메뉴 기록이 없거나 12자(공백 포함)를 넘으면** `rated-note-no-menu`(그 방문의 날짜).
  - 12자 기준 이유: 360 에서 확인 문장은 두 줄 이하로 둔다(문장 길이 ≈ 메뉴 + 13자, 줄당 약 17자). 긴 메뉴를 코드에서 잘라 「…」를 붙이지 않는다 — 확인 문장은 끝(「남겼어요」)이 핵심이라 줄이면 안 된다. 날짜 쪽은 길이가 고정이다.
- `Callout.Title` 은 줄 수를 줄이지 않는다(`maxLines` 없음). 정상 범위에서 두 줄 이하.
- 확인 상자 아래 `기록 보기`(알림이 가리키는 방문 상세) · `바꾸기`는 지금 그대로(`neutralWeak medium` · 둘이 같은 폭). 이 화면의 주 행동은 없다(확인 문구만) — 계약대로.

### 22-5. 확인(measure) 항목 (구현 뒤 `design/04-build/evidence/` · 390 · 360 둘 다)
ⓐ `default`: 카드 문장이 2줄 이하 · 평가 낱말이 줄 중간에서 꺾이지 않음 · 줄 머리에 「·」 없음 · 이유 있는 방문 / 이유 없는 방문 / **메뉴가 두 줄 가까이 되는 방문**(360 에서 이유가 말줄임으로 줄어드는 것을 보이는 건 — 계약 pc-145 캡처 픽스처는 「가장 긴 이유」만 요구하므로, 말줄임이 실제로 일어나는지 확인하려면 메뉴 10자 이상 건이 필요하다: 보고에 제안) 세 건
ⓑ 글자 ↔ 스크림 대비 4.5:1 이상(사진 있음 · 사진 없음 둘, 굵은 평가 낱말 포함)
ⓒ `default` 에 펼침 단추 · 평가 버튼 · `expand-hint` 가 없음 · 카드 위줄 높이 `--seed-dimension-x12` 가 `unrated` 와 같음
ⓓ `unrated` 접힘 → 펼침: `expand-hint` 가 `rate-prompt` 로 같은 자리에서 바뀜 · 질문이 버튼 줄 위 · 360 에서 질문 두 줄 이하 · 평가 버튼 3 눌림 영역 높이 ≥ 44
ⓔ `rated`: 확인 문장이 두 줄 이하(360) · 메뉴 긴 방문은 날짜 쪽 문장 · 「기록 보기」 · 「바꾸기」 눌림 영역 ≥ 44
ⓕ 사진 있음 · 없음 모두 인주 도장 합계 2 이하

### 22-7. 메뉴 기록 없는 방문 반영 (rn-03 · rules-builder 2026-12-03)
- 22-2 에 「메뉴 기록이 없는 방문」 갈래 4행 추가(날짜가 메뉴 자리 · 평가 `t4Bold` · 날짜 한 덩어리 · 줄임 순서 이유 → 평가 → 날짜) · 22-1 `default` 행에 키 둘 추가. 새 SEED 토큰 · 새 Custom 부품 · 새 시간 없음. `status` draft 유지.
- 문장 갈래 4가지(코드 분기): 메뉴 있음/없음 × 이유 있음/없음 → `rated-sentence` · `rated-sentence-no-reason` · `rated-sentence-no-menu` · `rated-sentence-no-menu-no-reason`.
- **ux-writer 에게 넘길 content 키**(content.json 은 이 에이전트가 건드리지 않음):
  | 키 | 값 틀 | 자리표시 |
  |---|---|---|
  | `screens.revisit-notification.default.rated-sentence-no-menu` | 「지난 {date} 방문은 · {rating} · {reason}」 | `{date}`=「11월 19일」 꼴(날짜만 · 요일 없음, `rated-note-no-menu` 와 같음) · `{rating}`=좋음/보통/별로 · `{reason}`=SCR-12 짧은 이름 |
  | `screens.revisit-notification.default.rated-sentence-no-menu-no-reason` | 「지난 {date} 방문은 · {rating}」 | `{date}` · `{rating}` |
  - 값 안 구분자는 ` · `(앞 일반 공백, 22-2 가 코드에서 U+00A0 처리). 「방문은 ·」 어미가 어색하면 ux-writer 가 같은 자리표시로 말을 바꿀 수 있다(예: 「지난 {date} 방문 · …」) — 단 평가 앞에 오는 머리말이 날짜를 포함하고 점으로 평가와 이어지는 꼴은 유지. 키마다 `rationale` 항목도 필요(기존 `rated-sentence` 와 같은 방식).
- **구현 필요**(prototype-builder): `n.menu` 가 비었으면(공백만 포함) 위 두 키로 분기 · `{date}` 는 방문 날짜(서버 `/api/notification` 이 이미 `rated-note-no-menu` 용으로 주는 값 재사용 — 없으면 시나리오가 준다) · 날짜 안 공백 U+00A0 · `aria-label` 은 자르지 않은 문장 · measure 한 건: 메뉴 없는 방문 픽스처로 360 · 390 문장 2줄 이하 · 줄 머리 점 없음(22-5 ⓐ 에 이 한 건을 더한다).
- **제안(이번 범위 밖)**: 22-4 는 메뉴가 12자를 넘으면 날짜 문장으로 바꾸지만, 22-2 `default` 는 긴 메뉴도 그대로 메뉴를 쓴다. 메뉴가 두 줄 가까이 되면 평가가 가려질 수 있어(22-5 ⓐ 의 「메뉴 10자 이상」 건) 같은 12자 기준을 default 에도 적용할지 사용자 결정이 필요하다 — 이번에는 규칙에 넣지 않았다.

### 22-6. 변경 기록 (rules-builder 2026-12-03)
| 파일 | 바뀐 곳 |
|---|---|
| design-rules.md | `status` draft 로(재확정은 `/approve G3`) · 10-3 · 13-12 곁글 · 평가 완료 행 보정 · 22절 신설 |
| seed-map.json | `revisit-notification`: `default` 재구성(평가 버튼 · `expand-hint` 빠짐 · 지난 평가 문장 요소) · `unrated` 신설(평가 버튼 · `rate-prompt` · `expand-hint`) · `rated` 확인 상자 `tone` 을 규칙(7절)대로 `neutral` 로 정정 + 저장 대상 문구 키 |
| custom-registry.json | `NotificationPreview`: 상태 `default` · `unrated` · `rated` · 속성(지난 평가 문장 조각 · 펼침 가능 여부) |
| visual-spec.json | `revisit-notification`: 위계 슬롯(문장 조각 셋) · 리듬(`rate-prompt` 자리 · 간격 · 줄 수) |
| 새 SEED 토큰 · 새 시간 · 새 Custom 부품 | 없음 |
- **ux-writer 와 맞출 점**: ① `default.expand-hint` 는 계약상 `default` 에서 빠진다(`unrated.expand-hint` 만 쓴다) — 남은 옛 키 정리 ② `unrated` 에는 `mock-note` 키가 없다 — 코드가 `default.mock-note` 를 세 상태가 같이 쓴다(지금처럼, 새 키 불필요) ③ `rated-sentence` 의 ` · ` 앞 공백은 일반 공백이다 — 줄 머리 점 방지는 코드가 처리(22-2) ④ `default.app-name` · `rated.app-name` 처럼 `unrated.app-name` 도 같은 글자다.
- **구현 필요**(prototype-builder): `default` 에서 펼침 단추 · `expand-hint` · 평가 버튼 제거 · 지난 평가 문장 조각(평가 `t4Bold`) · `unrated` 상태 신설과 `rate-prompt` · `rated` 문장 메뉴/날짜 분기(12자) · 서버 `/api/notification` 이 지난 방문의 평가 · 첫째 이유를 같이 준다(pc-146 · pc-145 — 구현 · 시나리오 몫).

## 23. QA 2026-12-05 묶음 A(온보딩 이해 · 예측) · G(말 통일) 규칙 (rules-builder 2026-12-05 · G2 2026-12-05T15:53 · 계약 screens.json 회차 32~34 · flows 용어 사전 · QA O-01~O-08 · M-04 · W-01~W-08)
> 범위: onboarding · scan.default · home · map.error · receipt · register-confirm · settings 위치 줄 · place-detail 공유 카드 · revisit-notification. **시안 2안 없음**(기존 방향 A + B 순간 유지 · 범위 수정 — 17-10 · 22 와 같은 방식). 새 SEED 토큰 없음 · 새 시간 단계 없음(6절 토큰만) · 새 Custom 부품 셋(`PickedPhotoBundle` · `NumberedSteps` · `PrivacyNote`) · 기존 Custom 변경 다섯(`ShareCard` · `SealStamp` · `PageDots` · `VisitCard` · `NotificationPreview`). 문구 값은 ux-writer(content.json) 몫이고 여기서는 **자리 · 모양 · 줄이는 순서 · 움직임**만 정한다.
> **우선 규칙**: 이 절이 앞 절과 다르면 **이 절이 이긴다.** 앞 절에서 고친 곳은 23-0 표에 있다. 앞 절의 「n번 방문」 표기는 모두 「n번 갔어요」(식당 단위 횟수 글자)로 읽는다 — 말 값은 `common.visits.count`.

### 23-0. 이 절이 바꾸는 앞 절 · 새로 두는 것
| 앞 절 | 바뀐 점 |
|---|---|
| 6-12 쪽 넘김 | 버튼 · 점으로 넘길 때는 그대로(새 쪽 `x6` 들어옴 d5 · 이전 쪽 d3). **밀기**(손 따라 이동)와 **이전 쪽으로 가는 방향**이 더해진다 — 23-5 |
| 7 도장 개수 · 정보 태그 | 도장은 「이 방문이 n번째」 하나만 뜻한다. 식당 단위 횟수는 도장이 아니라 글자 — 23-8 |
| 10-3 보여주기 카드 | 카드에서 **도장을 뺀다**(사진 없는 카드도 그릇 아이콘만). 큰 숫자는 글자 「n번 갔어요」 — 23-3 · 23-8. 재방문 알림은 도장이 **늘** 있고 지난 방문 날짜 줄과 붙는다 — 23-8 |
| 12-6 위치 권한 줄 | 값 꼬리표가 3형태 4갈래 — 23-11 |
| 12-7 `pick-hint` | onboarding.page-3 · home.empty 에서는 서지 않는다(page-3 은 본문 줄 `onboarding-multi-note`, 빈 홈은 `empty-photo-note` 가 그 자리). 남는 대상: `home.logged-out` |
| 13-6 터치 영역 | 「페이지 점」이 실제 누르는 단추가 된다 — 23-5 |
| 13-12 식당 미정 · 두기 / 식당 상세 메타 / 근처 행 | 이름 · 꼬리표 표기 — 23-7, 「n번 갔어요」 — 23-8 |
| 14-2 1행 | 선 그림 `onboarding-page3-picked-photos-scanline.svg` 폐지 → 실제 사진 묶음(`PickedPhotoBundle`) — 23-4 |
| 새로 두는 것 | 온보딩 공통 틀 · 1쪽 머리 · 2쪽 공유 카드 · 3쪽 단계 목록 · 쪽 이동 · 홈 부제 · 빈 홈 구성 · 식당 미정 표시 · map 오류 보조 버튼 · 개인정보 접힘 부품 · 위치 꼬리표 |

### 23-1. 온보딩 공통 틀 — 세 쪽이 같은 틀이다 (O-05 · O-08 · usability:일관성 · pyramid-3)
> **[first-run 2026-12-27 폐기 · 대체 → 30절]** 온보딩 골격 · 그림 틀 · 아래 영역 값은 30-1 · 30-2 가 정본이다. 아래 표는 기록용이다.
세 쪽 모두 **실제 음식 사진 계열 그림 + 그림 칸 안에 얹는 요소** 한 틀이다. 선 그림을 쓰지 않는다(14-2 1행 폐지). 위 → 아래 순서는 쪽마다 다음과 같고 **간격 토큰은 세 쪽이 같다.**
| 규칙 | 값 | 근거 |
|---|---|---|
| 그림 칸 `onb-stage` (`intro-visual`) | 모서리 `--seed-radius-r4` · 바탕 `--seed-color-bg-neutral-weak` · 넘침 숨김 · 가로 = gutter 안 전폭. 세 쪽이 **같은 클래스 한 벌**을 쓴다 | ui-detail:D · 일관성 |
| 그림 칸 높이 | **남는 높이를 쓴다**: 늘어남 한계 `calc(--seed-dimension-x16 × 7)`(448 ≈ 가로 358 의 4:5) · 줄어듦 한계 `calc(--seed-dimension-x16 × 2.5)`(160). 글 영역 · 아래 영역은 줄어들지 않는다(`flex: none`) — **그림 칸이 높이 부족과 남음을 흡수한다.** 간격을 늘려 빈 곳을 메우지 않는다(O-08) | ui-detail:M |
| 얹는 요소 판 `onb-plate` | 면 `--seed-color-bg-layer-default` · 모서리 `--seed-radius-r3` · 안쪽 `--seed-dimension-x2` · 그림자 `--seed-shadow-s2` · 그림 칸 **오른쪽 아래에서 `--seed-dimension-x4` 안쪽**. 1쪽 도장 · 3쪽 체크가 같은 판이다(2쪽은 카드 자신이 얹는 요소 — 판 없음) | ui-detail:D |
| 그림 → 글 간격 | 그림 칸 아래 `--seed-dimension-x6`(1쪽은 도장 풀이 줄이 사이에 서고 그 위는 `--seed-dimension-x3`) → 제목 `Text t7Bold` `--seed-color-fg-neutral` → `--seed-dimension-x3` → 본문 `Text t4Regular` `--seed-color-fg-neutral-muted` | ui-detail:B |
| 윗줄 | 높이 `--seed-dimension-x14` · 왼쪽 「이전」(`prev-page`, 2 · 3쪽만) · 오른쪽 「나중에 할게요」(`skip-button`) — 둘 다 `ActionButton variant=ghost size=small` · 글자 `--seed-color-fg-neutral-muted` · 눌림 영역 `--seed-dimension-x12`. 두 글자의 화면 가장자리에서 떨어진 거리가 같다(좌우 대칭). 건너뛰기 말은 세 쪽 하나 | writing:원칙1 · 13-6 |
| 아래 영역 | 위 `--seed-dimension-x6` → 점 줄(23-5) → `--seed-dimension-x6` → 주 버튼(`brandSolid` large 전폭 · 모서리 `--seed-radius-r1`) → 화면 아래 여백 `--seed-dimension-spacing-y-screen-bottom`. 주 버튼 위에 더는 글을 두지 않는다 — 옛 `pick-hint` 는 3쪽 본문으로 올라갔다 | ui-detail:F |
| 본문이 모자랄 때(안전망) | 그림 칸이 줄어듦 한계에 닿고도 모자라면 **그림 칸 아래 글 영역만** 세로로 스크롤하고(`overflow-y: auto` · `overscroll-behavior: contain`) 윗줄과 아래 영역(점 · 주 버튼)은 고정이다. 주 버튼은 늘 첫 화면 안이다 | usability:사용자 통제 |
| 사진 배정 | 1쪽 `fixture-food-deulgireum.webp` · 2쪽 카드 사진 `fixture-food-naengmyeon.webp` · 3쪽 앞 `fixture-food-gomtang.webp` · 왼쪽 `fixture-food-mandu.webp` · 오른쪽 `fixture-food-tteokbokki.webp`(모두 `public/assets/photo/` 기존 파일 — 새 파일 없음, 소스 방침: 실사 계열은 기존 사진 조합). 세 장은 처음 열 때 미리 받는다(6-12) | asset 방침 |
| 위계 | 제목(1순위) > 본문(3순위). 한 쪽에 인주 빨강은 1쪽 도장 하나(4-1) — ~~3쪽 판은 먹색이다~~(**24-2 로 대체**: 3쪽 체크는 브랜드 색 원, 1쪽 도장과 짝) | ui-detail:A · 4절 |

### 23-2. 1쪽 — 앱 머리 · 그림 + 도장 · 도장 풀이 (O-01 · O-02 · O-08)
> **[first-run 2026-12-27 폐기 · 대체 → 30절]** 1쪽 본문 · 도장 풀이는 30-3.
위 → 아래: 윗줄 → **`onboarding-identity` 머리**(`--seed-dimension-x4` 아래) → 그림 칸(사진 + 도장 판) → `--seed-dimension-x3` → **`stamp-explain`** → `--seed-dimension-x6` → 공감 제목(`intro-title`, 계약 이름 `onboarding-title`) → 본문.
| 요소 | 규칙 | 근거 |
|---|---|---|
| `onboarding-identity` | 한 덩어리 머리: 앱 아이콘 `public/assets/2d-graphic/logo/mark-a.svg` 높이 `--seed-dimension-x9`(장식 · `alt=""`) → `--seed-dimension-x2` → 한 줄 글 `Text t5Medium` `--seed-color-fg-neutral`(앱 이름 + 정의가 **문구 한 키**라 코드가 쪼개지 않는다). 가로 가득 · `word-break: keep-all` · 넘치면 낱말 단위로만 두 줄(마지막 한두 글자만 넘어가지 않게 `balance`) · 왼쪽 시작선 = gutter. **1쪽에만 선다** — 2 · 3쪽 윗줄 아래는 바로 그림 칸 | usability:시스템 상태 · law:첫인상 |
| 그림 + 도장 | 사진이 칸을 `cover` 로 채우고 오른쪽 아래 판(`onb-plate`) 안에 `SealStamp size=x16`(「3번째」 — 문구 `common.nth.ordinal`). 칸의 접근성 이름은 `intro-visual-alt` | 4-1 |
| ~~`stamp-explain`~~ (**폐기 — 24-1: 키는 `intro-body` 하나로 합쳐졌다**) | 그림 칸 바로 아래 한 줄 — `Text t4Medium` `--seed-color-fg-neutral`(굵기로만 본문 위. 도장의 뜻을 홀로 나르는 글이라 흐린 3순위 색을 쓰지 않는다) · `keep-all` · 최대 두 줄. 도장 풀이는 **1쪽에서 한 번만**(2쪽에서 되풀이하지 않는다) | ui-detail:A · 근접 |
| 위계 | 머리(앱 아이콘 + 정의 `t5Medium`) · 제목 `t7Bold`(1순위) · 풀이 `t4Medium` · 본문 `t4Regular` muted. 머리와 제목이 둘 다 굵게 다투지 않게 머리는 `Medium` | ui-detail:A · H |
| 아래 빈 공간(O-08) | 위 23-1 그림 칸 늘어남 한계까지 키우고(간격은 그대로) 남는 높이는 글 영역 아래 한곳에만 둔다. 마지막 글 아랫면과 점 줄 윗면 사이 빈 높이 ≤ 화면 높이의 12%(390×844 ≤ 101 · 360×800 ≤ 96) | ui-detail:M |

### 23-3. 2쪽 — 공유 카드 축소판 (O-03)
> **[first-run 2026-12-27 폐기 · 대체 → 30절]** 2쪽 공유 카드 축소판은 폐기했다(`onboarding-share-card` · `ShareCard size=mini`). 2쪽은 30-4. 아래 내용은 구현하지 않는다.
| 요소 | 규칙 | 근거 |
|---|---|---|
| `onboarding-share-card` | 그림 칸(23-1 · 바탕 `--seed-color-bg-neutral-weak`) 가운데에 **식당 상세 공유 카드 `ShareCard` 를 그대로 작게** 놓는다(`size="mini"`). 높이 = `min(그림 칸 높이 − --seed-dimension-x8, calc(--seed-dimension-x16 × 6))` · 비율 4:5 · 가로는 칸 폭 − `--seed-dimension-x8` 을 넘지 않는다(넘으면 높이가 따라 줄어든다). 카드 그림자 `--seed-shadow-s3` 그대로 | 일관성 · law:멘탈 모델 |
| 요소 순서 | 카드 안 순서는 place-detail 과 한 정의: 로고 칩(왼쪽 위) → 큰 횟수 글자 「n번 갔어요」 → 식당 이름 → 메뉴 → 마지막 방문 · 평가. 샘플 식당 데이터(이름 · 메뉴 · 날짜 · 평가 · 사진)는 **place-detail 공유 카드 픽스처와 같은 한 곳**(mocks)에서 가져온다 — 두 벌을 따로 두지 않는다 | 일관성 |
| 누를 수 없다 | 읽는 그림이다 — `pointer-events: none` · 눌림 면 없음 · 포커스 없음. 칸 전체가 `role=img` 이고 이름은 `intro-visual-alt`(「…‘3번 갔어요’ …공유 카드의 축소판」꼴) | ui-detail:H · 접근성 |
| 글 줄바꿈 | 마지막 방문 · 평가 줄은 한 줄에 자르지 않고 **최대 두 줄**(`평가 …` 한 덩어리는 `nowrap`으로 묶어 평가가 잘리지 않게 — 10-4 의 「뜻을 가르는 말은 앞에」) | ui-detail:G |
| `ShareCard` 바뀜 | 도장 없음: 사진 없는 카드는 그릇 아이콘만(종이 면 + 아이콘 — 도장 칸을 없앤다). `sealLabel` prop 폐지. `visitsLabel` 은 글자 「n번 갔어요」(맨 앞 숫자만 `t12Bold` · 나머지 `t5Bold`) — **숫자와 「번 갔어요」 사이에 틈을 두지 않는다**(23-14 ③) | 23-8 |

### 23-4. 3쪽 — 고른 사진 묶음 · 세 단계 목록 · 본문 줄 (O-04 · O-05 · O-06)
> **[first-run 2026-12-27 폐기 · 대체 → 30절]** 3쪽의 사진 묶음 · 체크 판 · 세 단계 목록 · `onboarding-multi-note` 는 30-5 가 대신한다. `PickedPhotoBundle` · `NumberedSteps` 는 scan.default 에만 남는다(24-8).
위 → 아래: 윗줄 → 그림 칸(`PickedPhotoBundle` + 체크 판) → `--seed-dimension-x6` → 제목 → `--seed-dimension-x4` → **`onboarding-steps`**(`NumberedSteps`) → `--seed-dimension-x3` → **`onboarding-multi-note`** → `--seed-dimension-x4` → 안심 상자(`permission-note`, `Callout tone=neutral` · 모서리 `--seed-radius-r3` — 기존 그대로).
| 요소 | 규칙 | 근거 |
|---|---|---|
| `PickedPhotoBundle`(새 Custom, 등록부) | 그림 칸 안 사진 셋이 겹침: **가운데 앞** 사진(기울기 0) · **왼쪽 뒤**(−6°) · **오른쪽 뒤**(+6°). 사진 한 장 = 정사각 · 한 변 `min(칸 높이 − --seed-dimension-x8, 칸 폭 × 0.42)` · 모서리 `--seed-radius-r3` · 종이 매트 테두리 `--seed-dimension-x1` 실선 `--seed-color-bg-layer-default` · 그림자 `--seed-shadow-s2`. 뒤 사진은 가운데에서 가로로 한 변의 0.6배씩 벗어나고 가운데가 위에 쌓인다. 사진은 `cover`. 오른쪽 아래 `onb-plate` 안에 **체크**(~~지름 `--seed-dimension-x10` 원 면 `--seed-color-bg-neutral-inverted` + 흰 체크 `--seed-color-fg-neutral-inverted`~~ — **24-2 로 대체**: 면 `--op-brand-weak-pressed` · 테 `--op-brand` · 체크 `--op-brand`. scan.default 의 같은 부품도 같이 바뀐다) — 「골랐다」를 글 없이 말한다. 기울기는 기존 승인 항목(인화 틀 기울기)을 재사용한다(visual-spec `uncataloged`) | 14 · asset 방침 · 일관성 |
| 같은 그림이 scan 에도 | `scan.default` 의 선 그림(`scan-photos-a.svg`)을 같은 `PickedPhotoBundle`(`stage="compact"` — 가로 전폭 · 높이 `calc(--seed-dimension-x16 × 2.5)`, 그 밖은 같은 모양)으로 바꿔 두 화면이 이어진다 | O-04 |
| `NumberedSteps`(새 Custom — 온보딩 3쪽과 scan 이 **같은 부품**. **글 칸 · 간격 규칙은 24-5 한 줄 행으로 대체**) | 순서 목록 `<ol>`. 한 항목 = 번호 원(지름 `--seed-dimension-x6` · 테두리 1px `--seed-color-fg-neutral-subtle` · 숫자 `t2Bold` `--seed-color-fg-neutral-muted` · tnum) + 글 칸. 글 칸 = 짧은 이름 `Text t4Bold` `--seed-color-fg-neutral`(`common.steps.name-N`) → `--seed-dimension-x0_5` → 설명 `Text t3Regular` `--seed-color-fg-neutral-muted`(`step-N`). 번호 원 ↔ 글 `--seed-dimension-x3` · 항목 사이 `--seed-dimension-x3`. 이름 줄 높이를 `--seed-dimension-x6` 에 맞춰 번호 원과 **같은 가운데선**. 눌리지 않는다(읽는 목록 — 눌림 면 · `›` 없음). 세 항목 모양이 같다(①사용자 행동 · ②앱이 하는 일 · ③결과 — 위계 차이를 두지 않는다) | ui-detail:B · H · usability:예측가능성 |
| scan 의 `scan-steps` | 온보딩과 **글 · 순서 · 모양이 같다**(같은 키). scan.default 에서 이 목록의 위 간격 `--seed-dimension-x6`(그림 → 제목) 아래 `--seed-dimension-x4` | 일관성 |
| `onboarding-multi-note` | 본문 줄 `Text t4Regular` `--seed-color-fg-neutral-muted` · `keep-all`(두 문장은 문장마다 줄 — 13-7a). 눌리지 않는다. 주 버튼 위에 선 작은 글(옛 `pick-hint`)이 아니다 | ui-detail:F |
| 360×800 에서 | **목표는 글 영역 스크롤 0 — 안심 상자 아랫면 ≤ 글 영역 아랫면**(ag-01). `permission-purpose` 줄은 서지 않는다(23-14 ①) — 제목 바로 아래가 단계 목록이다. 그림 칸이 줄어듦 한계(`x16 × 2.5`)까지 줄고도 모자라면 23-14 ① 의 여유 순서를 따르고, 그래도 모자랄 때만 23-1 안전망(글 영역 스크롤). 주 버튼 · 점은 늘 보인다. 스크롤이 생기면 양을 build-log 에 적는다(≤ `--seed-dimension-x10`) | 23-1 · 23-14 |

### 23-5. 쪽 이동 — 점 · 「이전」 · 밀기 (O-07 · M-04 · usability:사용자 통제와 자유)
| 항목 | 규칙 | 근거 |
|---|---|---|
| 점 = 단추 `onboarding-dot-1` ~ `3` | `PageDots` 가 단추 셋이 된다. **눌림 영역 가로 · 세로 `--seed-dimension-x12`**, 이웃과 사이 `--seed-dimension-x1`. 보이는 점은 그대로(현재 쪽 긴 알약 `x6 × x2` `--seed-color-bg-neutral-solid` · 나머지 `x2` 원 `--seed-color-fg-neutral-subtle`)이고 눌림 영역은 투명 패딩 + 위아래 음수 여백(`−x5`)으로 채워 점 줄의 보이는 높이를 늘리지 않는다(13-6). 아래 점 ↔ 주 버튼 간격을 `--seed-dimension-x6` 으로 올려 눌림 영역이 버튼과 맞닿지 않는다(≥ `--seed-dimension-x1`) | 13-6 · law:피츠의 법칙 |
| 현재 쪽은 색만이 아니다 | 모양(긴 알약) + `aria-current="step"` + 이름(`지금 보는 N장` / `N장으로 가기` — 키 `onboarding-dot-N`). 키보드 ← → 로 점 사이를 옮기고 Enter · Space 로 간다. 포커스 링은 SEED 기본 `--seed-color-stroke-focus-ring` | 접근성 |
| 눌림 신호 | 누르는 동안 점 색이 `--seed-color-fg-neutral-muted` 로 d1(6-10), 쪽이 바뀌면 알약이 d4 `enter` 로 옮겨 간다(현재 `width` 전환 그대로) | 6-10 |
| 「이전」 `prev-page` | 윗줄 왼쪽(23-1) · 2 · 3쪽에만. 글자 버튼(아이콘 없음). 누르면 앞 쪽으로 — **새 쪽이 왼쪽에서** `--seed-dimension-x6` 들어오며 투명도 0 → 1(d5 `enter`), 나가는 쪽 d3. 다음 쪽 이동은 기존(오른쪽에서) | 6-12 |
| 점으로 먼 쪽 이동 | 가는 쪽이 앞이면 오른쪽에서 · 뒤이면 왼쪽에서 한 번에 들어온다(중간 쪽을 거치지 않는다) | 6-12 |
| 밀기 — 대상 | 쪽 본문(그림 칸 + 글 영역, `page-body`). **윗줄 · 아래 영역(점 · 주 버튼)은 움직이지 않는다.** 단추 · 링크 위에서 시작한 누름은 밀기로 보지 않는다. 마우스 끌기도 같다(Pointer Events) | usability:사용자 통제 |
| 밀기 — 방향 판정 | `touch-action: pan-y` — 세로 스크롤을 가로채지 않는다. 움직임이 `--seed-dimension-x2` 를 넘은 시점에 **가로 우세**(가로 이동 ≥ 세로 이동 × 1.5)일 때만 밀기를 시작하고, 아니면 브라우저 스크롤에 맡긴다 | 23-13 확인 |
| 밀기 — 손 따라 이동 | 본문이 손가락 이동량 그대로 가로로 움직이고(1:1 · 시간 지연 없음) 투명도는 이동량에 따라 1 → 0.5 까지 낮아진다. 이웃 쪽은 미리 그리지 않는다(빈 자리는 화면 바탕). **첫 쪽에서 오른쪽 · 끝 쪽에서 왼쪽**으로 밀면 손 이동량의 1/4 만 움직이고 최대 `--seed-dimension-x6` 에서 멈춘다(그 자리에 머문다) | 6-2 |
| 밀기 — 놓았을 때 | **넘어감**: 이동량 ≥ 쪽 폭의 1/4 이거나 빠르게 털었을 때(속도 ≥ 0.5px/ms 이면서 이동량 ≥ `--seed-dimension-x6`) — 나가는 쪽 본문이 남은 거리를 d3 `exit` 로 나가고 새 쪽이 반대편에서 `--seed-dimension-x6` 들어오며 투명도 0 → 1(d5 `enter`, 6-12 그대로). **되돌아감**: 그보다 적으면 원래 자리로 d4 `enter`. 어느 쪽이든 새 이력을 쌓지 않고 주소 `?page=` 를 replace 로 바꾼다 | 6-12 · 기존 규칙 |
| 밀기 — 끝 쪽 | 3쪽에서 왼쪽으로 밀어도 사진 고르기가 시작되지 않는다(주 행동은 버튼뿐 — 눌러야 시작한다) | usability:사전방지성 |
| 움직임 줄이기 | 손 따라 이동(입력과 1:1)은 **남긴다**(내가 하는 직접 조작). 놓은 뒤의 이어지는 움직임은 끈다 — 넘어감: 이동 없이 투명도 **d2** 교체 · 되돌아감: 즉시 제자리. 버튼 · 점 이동은 6-14 대로(이동 없이 투명도 d2) | 6-14 |
| 끊어 넣기 | 이동 중 새 밀기 · 단추가 들어오면 지금 움직임을 멈추고 새 입력을 따른다(막지 않는다) | usability:사용자 통제 |

### 23-6. 홈 — 제목 「기록함」 · 부제 · 빈 홈 구성 (W-03 · O-06)
> **[first-run 2026-12-27 폐기 · 대체 → 30절]** 「빈 홈 — 글 요소 순서」 · `empty-steps-line` · `empty-photo-note` · 「접기」 · 「접기 방식」 행은 30-7 이 대신한다. 제목 줄 · 부제 행은 유지.
| 항목 | 규칙 | 근거 |
|---|---|---|
| 제목 줄 | 본문 제목 `screen-title` 은 `Text t8Bold` `--seed-color-fg-neutral` 그대로(내용만 「기록함」). 오른쪽 합계 · 이중 먹선 그대로 | 8 |
| 부제 `screen-subtitle` | 제목 **바로 아래 왼쪽** `Text t3Regular` `--seed-color-fg-neutral-muted`(정렬 사실 한 줄 · 눌리지 않음). 제목 ↔ 부제 `--seed-dimension-x1`, 부제 ↔ 이중선 `--seed-dimension-x2`. 오른쪽 합계(`t4Bold`)는 제목 첫 줄의 기준선(first baseline)에 맞춘다. 3순위 글이 **홀로 뜻을 나르지 않는다**(제목이 이름) | ui-detail:A |
| 서는 곳 | 목록 줄이 그려지는 상태 — default · demo-edited · login-nudge · signed-in · logged-out-list · upload-late · policy-notice · error(목록이 남는 저장 막힘). **서지 않는 곳**: needs-check(제목이 「식당 미정」 보기 제목 · 곁에 「전체 보기」) · empty 계열 · logged-out · loading · 전체 실패 오류. **loading 은 글자 없이 같은 높이 자리만 잡는다**(`aria-hidden` · 제목 줄이 default 로 바뀔 때 아래가 밀리지 않게 — 6-7 ⑤) | usability:시스템 상태 |
| 빈 홈 — 글 요소 순서 | 폐기 → 30-7 | first-run |
| ~~`empty-steps-line`~~ | 폐기(first-run) → `empty-inputs-line` (30-7) | first-run |
| `empty-photo-note` | 12-7 `pick-hint` 의 자리와 모양을 이어받는다: 주 버튼 **바로 위** `--seed-dimension-x2` · `Text t3Regular` `--seed-color-fg-neutral-muted` · 가운데 · 문장마다 줄(두 문장이면 두 줄) · 상자 · 아이콘 없음 · 눌리지 않는다. 주 버튼(채운 `brandSolid` large)보다 늘 약하다. 온보딩 3쪽 안심 상자(`permission-note`)와 **같은 키 · 같은 취지**지만 홈에서는 상자를 쓰지 않는다(하단 바 높이 보호) | ui-detail:F · H |
| 접기(빈 홈) | 폐기 → 30-7 「높이가 모자랄 때」 | first-run |
| 접기 방식 | 폐기 → 30-7 | first-run |

### 23-7. 「식당 미정」 꼬리표 · 흐린 이름 자리 · 「식당 없음」 (W-01 · pc-162)
기록함 카드(`VisitCard`)의 이름 자리가 **가게 이름처럼 보이지 않는다**(옛 「장소를 못 찾음」이 진짜 상호처럼 굵게 읽혔다 — W-01).
| 갈래 | 이름 자리 | 꼬리표 | 근거 |
|---|---|---|---|
| 식당 있음 | `Text t5Bold` `--seed-color-fg-neutral`(기존) | 없음 | 기존 |
| **식당 미정**(정해 주길 기다림 · `placeKind="undecided"`) | 흐린 안내(「어느 식당인지 정해 주세요」 꼴): `Text t5Regular` `--seed-color-fg-neutral-muted` — **굵기 · 색 둘 다** 상호와 다르다 · 최대 두 줄 | 오른쪽 `Badge variant=weak tone=neutral size=medium`(「식당 미정」, 한 줄 `nowrap`) — 정보 태그라 테두리 · 눌림 없음(ui-detail:H). 이 꼬리표가 붙은 카드 수 = 묶음 숫자 = 「식당 미정」 보기의 카드 수 | pc-162 · W-01 |
| **식당 없이 둔 방문**(`placeKind="none"`) | 흐린 「식당 없음」 꼴: 위와 **같은 모양**(`t5Regular` muted) | **없다**(독촉 · 묶음 숫자 · 보기에 세지 않는다) | pc-162 · 사용자 선택 존중 |
| needs-check 보기 | 식당 미정 이름 자리는 그대로, **꼬리표는 없다**(보기 제목이 이미 「식당 미정」 — 같은 사실 되풀이 금지 · Q-030). 줄 단서(시각 · 사진 n장)는 기존 | 없음 | Q-030 |
| **방문 상세 unmatched 계열**(`unmatched` · `unmatched-first-saved`) | 제목 `place-name` 「식당 미정」(`t7Bold`)이 이미 상태 이름이다 | **꼬리표를 세우지 않는다**(`unmatched-badge` 는 이 두 상태에서 그리지 않는다 — 23-14 ④) | ag-04 · ui-detail:H · writing:원칙5 |
- **한 줄 규칙**: 같은 화면 안에서 **제목 · 보기 이름 · 이름 자리가 이미 그 상태를 말하면 같은 말의 꼬리표를 또 세우지 않는다.** 꼬리표는 이름 자리가 흐린 안내로 상태를 말하고 곁에 그 상태를 가려 줄 이름이 없는 곳(기록함 카드)에서만 선다(23-14 ④).
- 두 흐린 자리의 글자색 `--seed-color-fg-neutral-muted` 는 종이 위 대비를 `measure` 로 잰다(4.5:1 이상 — 23-12). 흐린 이름 자리에 점선 · 상자 · 눌림 면을 두지 않는다(누르는 곳은 카드 전체 하나).
- 방문 상세 제목(`place-name`)은 제목 자리라 `t7Bold` 그대로이고 문구만 바뀐다(unmatched 계열 「식당 미정」 · unmatched-kept 「식당 없이 둔 방문」). 13-12 「식당 미정 · 두기」 행은 이 절이 대체한다.

### 23-8. 도장은 「이 방문이 n번째」 하나만 (W-02 · O-02 · pc-165 · pc-168)
| 항목 | 규칙 | 근거 |
|---|---|---|
| `SealStamp` 에 들어가는 말 | **「n번째」**(`common.nth.ordinal`) · **「처음」**(`common.nth.first`) 둘뿐. 식당 단위 총 횟수 문구(`common.visits.count`)를 도장 안에 쓰지 않는다 | usability:일관성 |
| 식당 단위 횟수 | **글자** 「n번 갔어요」 — `Text` `--seed-color-fg-neutral-muted`(자리의 기존 글자 크기 그대로: 식당 상세 메타 `t4Regular` · 목록 줄 `t3Regular`). 도장 · 원 · Badge · 테두리 없음 | 7 · ui-detail:H |
| 자리 | 식당 상세 메타 줄(「분류 · n번 갔어요 · 마지막 방문 …」) · 근처 행 · 검색 결과 · 등록 확인 후보 줄 · 식당 찾기 결과 줄 · 핀 시트 머리 · 묶음 시트 줄 · 「지도에 없는 식당」 시트 줄 · 온보딩 2쪽 카드. **지도 핀 겉모양**(숫자 동그라미 — D-03)은 이번 범위 밖이라 바꾸지 않는다 | pc-165 |
| 공유 카드 | 도장을 두지 않고 큰 글자 「n번 갔어요」(`t12Bold` 숫자 + `t5Bold` 나머지). 식당 단위 카드라 「이 방문」이 없다 | 23-3 |
| 식당 상세 메타 줄 폭 | 「n번 갔어요」는 「n번 방문」보다 한두 글자 길다 — 메타 줄은 낱말 단위 `balance` 두 줄까지 허용(13-12 행) · 근처 행 셋째 줄은 이유 글자가 먼저 줄고(16-6) 「n번 갔어요」 · 평가는 줄이지 않는다 | ui-detail:G |
| **재방문 알림** | 도장이 default · unrated · rated 모두 **늘 있다**. 카드 아래쪽 글 묶음의 **맨 위 줄**을 `[도장 · 지난 방문 날짜 줄]` 한 묶음으로 둔다: `SealStamp size=x12`(「n번째」) + `--seed-dimension-x3` + `Text t4Medium`(글자색은 카드 사진 유무의 기존 `ink`)로 「지난 방문 {날짜}」 — 도장과 날짜 줄이 **같은 가운데선 · 붙어 있어** 「그 지난 방문이 n번째」로 읽히고 이번에 도착한 방문의 수로 읽히지 않는다(pc-168). 사진 있는 카드는 도장 뒤에 판(`--seed-color-bg-layer-default` · `--seed-radius-r3` · 안쪽 `--seed-dimension-x1` · 그림자 없음)을 깔아 스크림 위 대비를 지킨다. **옛 큰 숫자 「n 번째」 글자 줄은 이 묶음이 대신한다**(같은 사실을 도장 + 큰 글자로 두 번 강조하지 않는다 — ui-detail:H). 사진 없는 카드의 가운데 큰 도장(x16)은 이 묶음으로 옮겨 가고 가운데는 그릇 아이콘만 남는다. 이번 방문 수를 말해야 하면 도장이 아니라 글자 | pc-168 · ui-detail:A · H |
| 도장 개수 | 한 화면 2 이하는 그대로(4-1 · 7). 재방문 알림은 도장 1 | 7 |

### 23-9. map 오류 보조 버튼 `error-open-home` (W-06)
- `map.error`: 주 행동은 그대로 **다시 시도**(`retry-map` — `brandSolid` large 전폭, 하단 바). 그 **아래** `--seed-dimension-x2` 에 보조 `error-open-home` = `ActionButton variant=ghost size=medium` 전폭 · 눌림 `--seed-dimension-x12` · 글자 `--seed-color-fg-neutral`(12-5 unmatched 계열의 「기록함으로」 보조와 같은 문법 — 보조 이동은 `ghost`). 채운 버튼은 `retry-map` 하나(ui-detail:F). 바 높이가 늘어난 만큼 스크롤 아래 여백을 더한다.
- 오류 글은 제목 + 본문 한 문장(13-12 빈 · 오류 짜임) — 안심 문장 줄을 두지 않는다(길로 보여 준다). 누르면 기록함(home.default)으로 — 상단 뒤로와 같은 도착. 새 상태 · 겹침 없음.

### 23-10. 개인정보 고지 접힘 부품 `PrivacyNote` — receipt · register-confirm (W-05 · U-06 · pc-169)
| 항목 | 규칙 | 근거 |
|---|---|---|
| 부품 | Custom `PrivacyNote`(`form="box"` 또는 `"line"` · 등록부). SEED `Accordion` 은 머리가 gutter 안쪽 여백 · 줄 전체 트리거라 안내 상자 안에 쓸 수 없고, `Callout` 에는 펼침이 없어 쓰지 못한다 | 9 · usability:미니멀 |
| 모양 둘 · 한 행동 | **상자형**(`receipt-ocr-notice` — receipt 전 상태 · register-confirm `empty-recent`의 위치 전송 상자): 12-4 의 `Callout tone=neutral` 틀 그대로. **줄형**(register-confirm 의 `location-send-notice-line`): 면 · 모서리 · 아이콘 없는 한 줄 그대로. 둘 다 안 짜임이 같다: 한 줄 요약(`Text t3Regular`~`t4Regular` `--seed-color-fg-neutral`(상자형 · 줄형 **모두** — 줄형은 ag-07 로 `--seed-color-fg-neutral-muted` 에서 올렸다)) + 같은 줄 오른쪽 끝 토글 `privacy-detail-toggle` — 글자 「자세히」 + chevron(`--seed-color-fg-neutral-subtle`, 접힘 ▾ · 펼침 ▴) · 밑줄 없음 · `nowrap`. 요약이 길어 두 줄이 되면 토글은 첫 줄 끝에 붙어 위쪽에 선다 | 12-4 · 일관성 |
| 눌림 | 토글 눌림 영역 가로 · 세로 `--seed-dimension-x12` 를 투명 패딩 · 음수 여백으로 채우고(13-6) 상자 높이 · 요약 글 시작선을 바꾸지 않는다. 의미: `<button type="button">` + `aria-expanded` + `aria-controls`(펼침 칸 id). 키보드 Enter · Space | 13-6 · 접근성 |
| 펼침 `privacy-detail` | 지금의 전체 문장이 **요약 줄 아래 같은 자리 안에서** 펼쳐진다(시트 · 팝업 아님 — 겹침 화면이 아니라 overlays 에 없음). 위 간격 `--seed-dimension-x2` · `Text t3Regular` `--seed-color-fg-neutral`(요약과 같은 색 · 같은 굵기 — **펼친 본문이 요약보다 진하거나 굵지 않다**, 요약 ≥ 본문 · 23-14 ⑤) · 문장마다 줄(13-7a). 다시 누르면 접힌다. 처음부터 펼쳐 두지 않고(모든 상태가 같은 모양 · 캡처가 흔들리지 않는다) **상태가 바뀌면 접힌 채로** 돌아간다 | pc-169 |
| 펼쳐도 | 하단 주 버튼 자리는 밀리지 않는다 — 본문이 스크롤된다(하단 바 고정). 펼친 칸이 하단 바에 가려지지 않게 스크롤 아래 여백 = 바 높이 + `--seed-dimension-spacing-y-screen-bottom`(기존) | 13-12 |
| 모션 | 펼침: 높이 **d4 200ms `enter`** · 글 투명도 0 → 1 **d3 `easing`**(함께) / 접힘: 글 투명도 **d2** 먼저 → 높이 **d4 `exit`**(6-3 목록 펼침 · 접힘, 6-11 — 움직이는 덩어리는 이 칸 높이 하나). chevron 은 같은 d4 `enter` 로 180° 돌아간다. 움직임 줄이기: 높이 · chevron 회전 즉시 + 투명도 **d2**만(6-14) | 6-3 · 6-14 |
| 요약 줄 규칙 | 두 고지가 **하나의 규칙**: 가장 궁금한 것(저장하지 않는다)을 먼저, **밖으로 보낸다는 사실**을 한 줄에 함께. 받는 곳 이름 · 보내는 값 자세한 말은 펼친 쪽(pc-169 — 말은 ux-writer). 요약이 세 줄을 넘지 않는다 | 계약 |

### 23-11. 설정 위치 권한 줄 — 꼬리표 4갈래 시각 구분 (W-07)
줄 모양(`location-permission-row` — `ListItem`, 라벨 먹 · 높이 `--seed-dimension-x12`)은 12-6 그대로이고 **오른쪽 값 꼬리표**만 현재 허용 상태를 모양으로 구분한다(색 구분 없음 · 글자 + 면의 무게).
| 브라우저가 알려 주는 상태 | 꼬리표 | SEED | 줄 아래 |
|---|---|---|---|
| ① 허용됨 | 「허용됨」 — 가장 **무거운** 면 | `Badge variant=solid tone=neutral size=medium`(먹 면 `--seed-color-bg-neutral-solid` + 흰 글자) | 없음 |
| ② 허용 안 함 · 필요할 때 물어요(아직 정하지 않음) | 「허용 안 함 · 필요할 때 물어요」 — **약한** 면 | `Badge variant=weak tone=neutral size=medium` | 없음 |
| ③ 허용 안 함 + 막힘(브라우저에서 막아 앱이 물을 수 없음) | 「허용 안 함」 — ②와 같은 약한 면이지만 **「필요할 때 물어요」가 없다** | `Badge variant=weak tone=neutral size=medium` | 도움 한 줄 `location-blocked-help`(`Text t3Regular` `--seed-color-fg-neutral-muted` · 줄과 `--seed-dimension-x1`) — ②와 ③을 가르는 것은 글과 이 줄이다 |
| ④ 알 수 없음(조회 못 함 · 지원 안 하는 브라우저) | 「알 수 없음」 — **면 없이 테두리만** | `Badge variant=outline tone=neutral size=medium` | 없음(도움 줄 없음) |
- 꼬리표는 한 줄 `nowrap`: ②의 긴 꼬리표가 360 에서 라벨 「위치」와 한 줄에 들어가는지 `measure` 로 본다(23-12) — 안 들어가면 꼬리표 글만 두 줄로 가지 않고 줄 전체가 `balance` 두 줄(라벨 ↔ 꼬리표 세로 가운데). 위험색 · 성공색(`positive`) · 브랜드 색을 쓰지 않는다(4절 — 막힘은 오류가 아니다). 새 상태 없음(settings.default 픽스처 4개).

### 23-12. 확인(measure) 항목 (구현 뒤 `design/04-build/evidence/` · 390×844 · 360×800 둘 다)
ⓐ 온보딩 세 쪽: 그림 칸 높이 · 가로 · 모서리 · 마지막 글 아랫면 ~ 점 줄 윗면 빈 높이(≤ 화면 높이 12% — 1 · 2쪽) · 3쪽 주 버튼 첫 화면 안 · 스크롤 양 ⓑ 1쪽 머리가 두 줄 이하이고 마지막 줄이 한두 글자가 아닌지 ⓒ 점 눌림 영역 48×48 이상 · 이웃과 사이 ≥ 4 · 점 ↔ 주 버튼 사이 ≥ 4 · 「이전」 · 「나중에 할게요」 눌림 48 이상 ⓓ 밀기: 손 따라 이동 · 임계 · 되돌아감 · 끝 쪽 멈춤 · 세로 스크롤 유지(실제 입력으로) · 움직임 줄이기 ⓔ 2쪽 카드: 4:5 · 안 잘림 · 마지막 방문 · 평가 줄 평가 보임 ⓕ `NumberedSteps` 번호 원 ↔ 이름 가운데선 · 두 화면 같은 높이 ⓖ 빈 홈 360×800: `start-photo-pick` 아랫면 ≤ 800 · 접는 순서(그림 → 3단계 줄) · 첫 실행에서 3단계 줄 유지 ⓗ 부제: 제목 · 부제 · 합계 기준선 · 이중선 간격 ⓘ 흐린 이름 자리 글자색 대비 ≥ 4.5:1 · 꼬리표 수 = 묶음 숫자 ⓙ 「n번 갔어요」로 늘어난 줄(식당 상세 메타 · 근처 행 · 후보 줄 · 핀 시트 머리) 360 에서 잘림 · 줄 수 ⓚ `PrivacyNote` 펼침 후 하단 버튼 밀림 없음 · 토글 눌림 48 ⓛ 위치 꼬리표 4갈래 360 한 줄 여부 ⓜ 재방문 알림 도장 묶음 정렬 · 사진 위 대비 — **대비는 밝은 사진 픽스처(그릇 테두리 · 흰 계열 면이 날짜 줄 뒤에 오는 사진)로 잰다**: 「지난 방문 {날짜}」 글자 상자(앞 글자부터 끝까지)를 덮는 면을 스크림이 얹힌 채 여러 곳 표본(글자 앞 · 가운데 · 끝 각 1곳 이상, 글자 획을 뺀 배경 픽셀)으로 뽑고 **가장 밝은 지점**의 색과 글자색(`ink`) 대비를 본다 — 그 값이 4.5:1 이상이어야 통과(평균이 아니라 최댓값 기준). 사진 없는 카드 · 평가 낱말(굵은 글자) 줄도 같은 방법으로 따로 잰다(23-14 ⑦). **ag 라운드 추가**: ⓝ 360×800 온보딩 3쪽 글 영역 스크롤 0 · 안심 상자 아랫면 ≤ 글 영역 아랫면 · 주 버튼 첫 화면 안 ⓞ 공유 카드(full · mini) 숫자 오른쪽 끝 ~ 「번」 왼쪽 틈 ≤ 1 ⓟ 방문 상세 unmatched · unmatched-first-saved 에 「식당 미정」 꼬리표 0 ⓠ nearby 이유 글자 반쪽 글자 0 · 이유가 다음 줄로 간 행도 줄 높이 · 시작선 ⓡ register-confirm 줄형 PrivacyNote 펼침 전 · 후 글자색 = 요약 색 ≥ 본문 색.

### 23-13. 사용자 확인이 필요한 값 · ux-writer 에게 · 변경 기록 (rules-builder 2026-12-05)
- **seed-map 연결(2차)**: 기록함 `kept-name-placeholder` → `screens.home.default.kept-title`(「식당 없음」 · 23-7) · 설정 `location-permission-status-unknown` → `screens.settings.default.location-state-unknown`(④ 「알 수 없음」 · 23-11) · `PrivacyNote` 요소의 `toggleContentKey` · `detailContentKey` → 각 화면 `default.privacy-detail-toggle` · `privacy-detail`(23-10). 삭제된 키 empty-body · pick-hint 를 가리키는 연결은 없음(확인).
- **사용자 확인(visual-spec `uncataloged`, status pending)**: ① 그림 칸 높이 한계(`x16 × 2.5` ~ `x16 × 7`)와 「남는 높이를 쓴다」 방식 ② 사진 묶음 ±6° 기울기(기존 승인 항목의 재사용) ③ 밀기 임계값(폭 1/4 · 속도 0.5px/ms · 방향 판정 1.5배 · 끝 저항 1/4) ④ 재방문 알림에서 큰 숫자 줄을 도장 묶음으로 대체한 것.
- **계약 해석 한 곳**: 빈 홈 `empty-title`(「아직 남긴 방문이 없어요」)은 계약 순서 목록에 이름이 없으나 빠진다는 말이 없어 **유지**로 읽었다. 빼야 하면 structure-builder 가 알려 주면 이 절 23-6 한 줄만 바뀐다.
- **ux-writer 에게**: ① 3쪽은 글이 많다 — `permission-purpose` 가 step 설명(②)과 겹친다. 남기면 360×800 에서 그림 칸이 최소까지 줄고 글 영역이 스크롤될 수 있다(23-4) — 합치거나 줄이는 것을 권한다 ② `onboarding-identity` 는 한 키 한 줄(`t5Medium`)이 기준이라 17자 안팎이면 360 에서 한 줄에 들어간다 ③ `onboarding-dot-N` 이름은 현재 쪽 「지금 보는 N장」 · 나머지 「N장으로 가기」 꼴(이미 반영됨) ④ `intro-visual-alt`(3쪽)는 사진 묶음 그림 뜻으로 이미 바뀌었다 — scan.default 그림 이름 키도 같은 뜻으로 필요하다.
- **구현 필요**(prototype-builder): `onboarding/index.tsx` 구조(그림 칸 · 쪽별 요소 · 윗줄 「이전」 · 아래 영역 · 안전망 스크롤) · 밀기(Pointer Events · `touch-action: pan-y`) · `PageDots` 단추화 · `ShareCard size=mini`/도장 폐지 · `PickedPhotoBundle`(onboarding · scan) · `NumberedSteps`(onboarding · scan 공유) · `PrivacyNote`(receipt · register-confirm 3 위치) · home 부제 · 빈 홈 요소 교체 · `VisitCard placeKind` · `NotificationPreview` 도장 묶음 · map error 보조 버튼 · 설정 꼬리표 3 Badge 형 · 앞 절의 「n번 방문」 글 자리는 content 키만 바뀌므로 코드 변경 없음(줄 폭 확인만).
| 파일 | 바뀐 곳 |
|---|---|
| design-rules.md | `status` draft 로(재확정은 `/approve G3`) · 6-12 · 7 · 10-3 · 12-6 · 12-7 · 13-12 · 14-2 1행 · 「n번 방문」→「n번 갔어요」 · 23절 신설 |
| seed-map.json | onboarding 세 쪽 재구성 · scan.default 그림 + 단계 목록 · home 부제 · 빈 홈 요소 · 식당 미정 표시 · map.error 보조 버튼 · receipt · register-confirm 고지 → `PrivacyNote` · settings 꼬리표 형태 · revisit-notification 도장 묶음 · place-detail 공유 카드 |
| custom-registry.json | 새 `PickedPhotoBundle` · `NumberedSteps` · `PrivacyNote` · 변경 `ShareCard` · `SealStamp` · `PageDots` · `VisitCard` · `NotificationPreview` |
| visual-spec.json | onboarding · scan · home · map · receipt · register-confirm · settings · place-detail · revisit-notification — 위계 · 리듬 · `uncataloged` 4건(pending) |
| 새 SEED 토큰 · 새 시간 단계 · 시안 2안 | 없음 |

### 23-14. 최종 검수 qa-ag 1 수정 라운드 — ag-01 ~ ag-07 (rules-builder 2026-12-05 · 이 절이 23-3 · 23-4 · 23-7 · 23-10 · 16-6 보다 이긴다)
| # | 지적 | 규칙 | 근거 |
|---|---|---|---|
| ① | ag-01 온보딩 3쪽 360 잘림 | **`permission-purpose` 요소를 없앤다**(seed-map 에서 제거 · content 키도 삭제됨). 3쪽 글 영역 순서: 제목 → `--seed-dimension-x4` → `onboarding-steps` → `--seed-dimension-x3` → `onboarding-multi-note` → `--seed-dimension-x4` → `permission-note` 상자. 한 줄(약 `t4` 한 줄 + `x4`)이 줄어 360×800 의 가려진 29 를 넘겨 받는다. **여유 순서**(스크롤 0 이 안 될 때만, 위에서부터): (가) 3쪽에 한해 그림 칸 줄어듦 한계 `calc(--seed-dimension-x16 × 2.5)` → `calc(--seed-dimension-x16 × 2)`(128 — 사진 한 변 = `min(칸 높이 − x8, 칸 폭 × 0.42)` 그대로라 사진은 ≈ 96) (나) 그래도면 23-1 안전망. **간격 토큰(x3 · x4 · x6)을 줄이지 않는다**(세 쪽 한 틀 · 23-1). 안심 상자를 단계 목록 위로 올리지 않는다(덜 중요한 본문이 아니라 안심 문장이 가려진다 — 순서 변경은 최후 수단이고 지금은 필요 없음) | pyramid-2 · ui-detail:G · M |
| ② | ag-02 재방문 알림 날짜 줄 | `NotificationPreview` 의 `lastVisitLine`(= 23-8 의 「지난 방문 {date}」)에 `screens.revisit-notification.{default · unrated · rated}.last-visit-line` 을 연결한다(seed-map 세 상태). 모양은 23-8 그대로: `SealStamp size=x12` + `--seed-dimension-x3` + `Text t4Medium`(`ink`) · 같은 가운데선 · 사진 카드는 도장 뒤 판 | usability:이해가능성 · ui-detail:I · H |
| ③ | ag-03 「3 번 갔어요」 | 큰 숫자(`t12Bold`)와 「번 갔어요」(`t5Bold`)는 **한 줄 안 이어 쓰는 글**이다. 두 글자 사이 `gap` · 여백 · 공백 없음(0). 기준선(baseline)을 맞춰 한 줄로 붙인다(flex `gap` 이 있으면 0). 글자 자체의 좌우 여백 말고 눈에 보이는 틈을 더하지 않는다 — measure ⓞ: 숫자 오른쪽 끝 ~ 「번」 왼쪽 ≤ 1px. 다른 화면의 「n번 갔어요」(한 글자 크기 한 `Text`)와 같게 읽혀야 한다. `size=full`(식당 상세 시트) · `size=mini`(2쪽) 같은 부품이라 한 곳에서 | usability:일관성 · writing:원칙6 |
| ④ | ag-04 「식당 미정」 중복 | 23-7 보강 한 줄 규칙: **제목 · 보기 이름이 이미 상태를 말하면 그 상태의 꼬리표를 세우지 않는다.** 방문 상세 `unmatched` · `unmatched-first-saved` 는 제목 「식당 미정」 하나로 말한다 — 사진 아래 꼬리표 없음, 제목 위 간격은 꼬리표가 없는 다른 상태(`default` 등)의 사진 → 제목 간격과 같다. 기록함 카드 꼬리표(23-7 표 · 「식당 미정」 보기 묶음 숫자와 같은 수)는 그대로 | ui-detail:H · writing:원칙5 |
| ⑤ | ag-07 줄형 고지 위계 | 줄형 `PrivacyNote`(register-confirm `location-send-notice-line`)의 요약을 `--seed-color-fg-neutral` 로 올린다(상자형과 같다). 펼친 본문은 `--seed-color-fg-neutral` · `t3Regular` 그대로. **요약 ≥ 펼친 본문**: 같은 색 · 같은 굵기이고 요약이 머리(첫 줄 · 토글 곁)이므로 위계가 뒤집히지 않는다. 3순위 색(`-muted`)이 홀로 뜻을 나르지 않는다(ui-detail:A). 본문을 요약보다 진하게 · 굵게 만들지 않는다 | ui-detail:A |
| ⑥ | ag-06 nearby 이유 잘림 | `PlaceRow` 셋째 줄(`n번 갔어요` · 평가 `Badge` · 이유)에서 **이유는 글자 중간에서 자르지 않는다.** 이유 한 개 = 한 덩어리(`white-space: nowrap`)이고 **항목 단위로만** 보이거나 빠진다. 우선순위: (가) 「n번 갔어요」 · 평가 `Badge` 는 줄이지 않는다 (나) 같은 줄에 **첫 이유가 통째로 들어가면** 들어가는 만큼의 이유 항목만 그리고(뒤 항목부터 통째로 뺀다) 빠진 이유가 있으면 말줄임 「…」 1개(`::after` · 앞 틈 `--seed-dimension-x1_5` · 항목 경계에서만) (다) **첫 이유조차 들어가지 않으면 이유 전체를 그 행의 다음 줄(넷째 줄)로 내린다** — 시작선 = 글 칸 왼쪽(「n번 갔어요」 줄과 같은 선) · 줄 간격 = 셋째 줄과 같은 `t3` 줄 간격 · `Text t3Regular` `--seed-color-fg-neutral-muted` · 항목 단위로 N개(390 이상 2 · 360 1)와 말줄임. **첫 이유는 들어가나 말줄임 「…」이 안 들어가면 (다) 넷째 줄로 내린다**(qa-ag 2 감사 판정: 취지에 맞음 — 「…」 때문에 항목을 글자 중간에서 자르지 않는다). 넷째 줄도 한 줄이다(그보다 길면 (나) 규칙으로 항목을 뺀다). **이유가 없는 행 · 들어가는 행의 높이는 변하지 않는다**(행마다 따로 판단). 평가 없음 줄은 이유가 없으니 해당 없음. 줄 전체 이름의 모든 이유(16-6 접근성)는 그대로 | ui-detail:G · usability:이해가능성 |
| ⑦ | ag-08 재방문 알림 날짜 줄 가독 (qa-ag 2) · **ag-09 스크림 띠 경계 (qa-ag 4 — 이 줄이 이긴다)** | 사진 있는 카드의 「지난 방문 {날짜}」 줄(흰 `ink`)은 판 없이 사진 위에 있어 밝은 사진 위에서 흐려진다. **스크림은 글 묶음에 붙어 도장 묶음(맨 위 줄) 윗면보다 x20 위에서 시작한다**(묶음 윗 여백 = `calc(var(--seed-dimension-x16) + var(--seed-dimension-x4))`(= x20 · 새 토큰 아님, 토큰 두 개의 합) · 앞 회차 x10 → x16 ~ x20 으로 길게). 색은 4-1 순서 그대로 **`--seed-color-palette-static-black-alpha-900`(아래) → `…-alpha-300` → 투명(위)** — **`…-alpha-800` 중간 단계를 두지 않는다**(짙어지는 구간이 짧아져 띠 경계로 보였다 · ag-09). 새 토큰 · 새 판 없음. 정지점(묶음 윗면에서 아래로): **투명 0 → `…-alpha-300` `--seed-dimension-x4` → `…-alpha-900` `calc(var(--seed-dimension-x16) * 2)`(= x32) → 그 아래 `…-alpha-900` 끝까지**(정지점은 길이 값으로 두고 퍼센트로 두지 않는다 — 글 줄 수가 달라도 날짜 줄 자리의 짙기가 같다). 날짜 줄에 따로 판 · 글자 그림자를 두지 않는다(ui-detail:H). 사진 위쪽(스크림 윗면보다 위)은 그대로이고 문장 칸 높이 · 사진 비율 · 카드 크기는 변하지 않는다(2034). 사진 없는 카드는 해당 없음.<br>**두 조건이 함께 성립하는 근거(계산)**: 토큰 값 `alpha-300` = 0x10(≈ 0.063) · `alpha-900` = 0xd0(≈ 0.816). 흰 글자가 순백 바탕 위에서 4.5:1 이 되려면 바탕이 어두운 쪽으로 ≥ 0.54 가려져야 한다. 날짜 글자 윗면은 묶음 윗면에서 약 `x20` + (줄 `x14` − 글자 상자 ≈ `x5.5`) ÷ 2 ≈ `x24` 아래 → 정지점 사이 비율 (24 − 4) ÷ (32 − 4) ≈ 0.71 → 가려짐 ≈ 0.063 + 0.71 × 0.753 ≈ **0.60**(≥ 0.54, 대비 ≈ 5.9:1 — 앞 회차 최솟값 6.68 보다 낮지만 4.5 를 넘는다). 글자 상자 아래쪽은 더 짙다. 어두워지는 기울기는 `0.753 ÷ x28` ≈ 0.027 / `x1` (순백 기준 한 줄(1px)당 약 1.7 단계) — 앞 회차(`alpha-300` → `alpha-800` x8 사이 ≈ 0.071 / `x1`, 약 4.6 단계)의 약 3/8 이라 띠로 읽히지 않는다. 두 조건은 함께 선다 — 대안이 필요하면 `alpha-900` 정지점을 `x32` → `x28`(`--seed-dimension-x28` 토큰은 없다 — `calc(var(--seed-dimension-x16) + var(--seed-dimension-x12))` 로 쓴다) 로 당기되 `x28` 아래로는 내리지 않는다(기울기 ≈ 0.031 / `x1`, 날짜 자리 ≈ 0.64). 어느 쪽이든 날짜 글자 상자 윗면 자리의 가려짐 ≥ 0.58 · `alpha-300` 정지점 ≥ `x4`.<br>**「띠 경계로 보이지 않을 것」 확인(measure · 밝은 픽스처 캡처, 날짜 · 도장 · 제목이 없는 오른쪽 가장자리 세로 한 줄 `x4` 폭 표본으로 한 줄(1px)마다 밝기 평균을 뽑는다)**: ㉮ 스크림 윗면 위쪽 줄의 밝기는 스크림이 없는 사진과 같다(차이 ≤ 1%) ㉯ **이웃한 두 줄 사이 밝기 변화 ≤ 사진 바탕 밝기의 1.0%**(순백 기준 ≤ 2.6 단계 — 설계값 ≈ 0.7%) ㉰ **8줄 창 안 변화 ≤ 사진 바탕 밝기의 7%** ㉱ 변화가 한 줄 이상 0 이었다가 갑자기 튀지 않는다(㉯ 가 최댓값 기준) ㉲ 사진 아래 끝 줄의 가려짐은 앞 회차(`alpha-900`)와 같고(밝기 ≈ 18.6% — 증거 `ag4-bright--after.json` 12칸 모두 17.2 ~ 18.6) **사진 위쪽 절반(카드 윗면 ~ 카드 높이의 절반) 줄별 밝기 평균 ≥ 사진 바탕 밝기의 70%**(㉯ ㉰ 에 쓰는 줄별 값에서 같은 표본으로 구한다 · 설계값은 스크림 정지점과 증거의 `scrimTopInCard` · `cardH` 로 계산해 최저 75.9%(360 default) · 최고 98.8%(390 rated)). **「카드 가운데 높이 밝기 ≥ 앞 회차」는 쓰지 않는다**(qa-ag 4 폐기) — 가운데 높이는 상태마다 스크림 안(default · unrated)일 수도 밖(앞 회차 rated)일 수도 있어 한 점 비교가 면적을 말해 주지 못하고, 스크림을 x20 으로 길게 시작하는 한 rated · unrated 에서는 가운데 높이가 스크림 첫 구간에 들어와(390 rated 100.8 → 81.2 · 360 rated 96.8 → 67.8) 구조적으로 성립하지 않는다. 이 기준의 목적(글 없는 오른쪽까지 사진이 통째로 잿빛이 되지 않는다)은 위쪽 절반 평균으로 지킨다 — 띠 경계 해소(㉯ ㉰ : 앞 회차 1.9% → 0.79% · 14.52% → 5.53%)를 얻는 대가로 어두워지는 구간이 위로 x10(40px) 길어지는 것을 받아들이되, 위쪽 절반이 평균 30% 넘게 가라앉는 길이까지는 늘리지 않는다. 눈으로 본 확인은 참고다. 날짜 줄 대비는 23-12 ⓜ(밝은 픽스처 · 글자 뒤 가장 밝은 지점 ≥ 4.5)을 다시 잰다.<br>**구현(prototype-builder)**: `NotificationPreview` 글 묶음 `paddingTop` → `calc(var(--seed-dimension-x16) + var(--seed-dimension-x4))`, 스크림 `linear-gradient(to bottom, transparent 0, var(--seed-color-palette-static-black-alpha-300) var(--seed-dimension-x4), var(--seed-color-palette-static-black-alpha-900) calc(var(--seed-dimension-x16) * 2), var(--seed-color-palette-static-black-alpha-900) 100%)` · 800 단계 삭제 | ui-detail:A · H · M · usability:가독성 · law:심미적 사용성 효과 |
- **seed-map 연결(이 라운드)**: onboarding.page-3 `permission-purpose` 요소 제거 · revisit-notification.{default · unrated · rated} `lock-notification` 에 `props.lastVisitLine` + `contentKey` = `screens.revisit-notification.{상태}.last-visit-line` · scan.default `scan-art`(`PickedPhotoBundle`)에 `role=img` + `contentKey` = `screens.scan.default.intro-visual-alt`(ag-05 — 온보딩 3쪽 `intro-visual-alt` 와 같은 뜻).
- **`PickedPhotoBundle` 이름(ag-05)**: 두 화면 같은 그림이라 화면 읽기에서도 같이 다룬다 — scan 에서도 `role="img"` + 이름 키. 눈에 보이는 모습은 그대로.
- **content 쪽에 남은 일(ux-writer)**: `visit-detail.unmatched.unmatched-badge` · `visit-detail.unmatched-first-saved.unmatched-badge` 는 이제 어느 화면도 쓰지 않는다(④) — 삭제 여부는 ux-writer 가 정한다(`home.default.unmatched-badge` 는 그대로 쓴다).
- **구현**(prototype-builder): 온보딩 3쪽에서 `permission-purpose` 제거 · `NotificationPreview.lastVisitLine` 전달 · `ShareCard` 숫자-나머지 간격 0 · visit-detail unmatched 계열 꼬리표 제거 · scan `PickedPhotoBundle` role=img · nearby 셋째 줄 이유 항목 단위 + 다음 줄 내림(⑥) · register-confirm 줄형 요약 색.
- **사용자 확인이 필요한 값(visual-spec `uncataloged` pending)**: ⑥ 이유가 첫 줄에 안 들어가면 그 행만 한 줄 높아지는 것(행 높이 가변) · ① (가) 3쪽 그림 칸 한계 x16×2.

## 24. qa-ov 「온보딩 시각 리듬」 규칙 (rules-builder 2026-12-05 · G2 2026-12-05T21:43:34 · 계약 screens.json 회차 35~37 · 시안 src/preview/ov-a · ov-b)
> **[first-run 2026-12-27 폐기 · 대체 → 30절]** 24-1 ~ 24-6 의 **온보딩 값**(그림 틀 높이 · 본문 두 덩어리 · 2쪽 카드 · 3쪽 묶음 · 단계 행 · 측정 ⓐ~ⓟ)은 30절이 대신한다. 남는 것: 24-3(1쪽 브랜드 줄) · 24-4(윗줄 교체 모션) · 24-9 의 윗줄 시작점(qo-01)과 1쪽 도장 판 · 24-8(scan 전용).
> 범위: onboarding 세 쪽(permission-denied 제외). **이 절이 23-1 · 23-2 · 23-4 · 23-5 중 겹치는 값을 이긴다.** 새 SEED 토큰 없음 · 브랜드 `--op-…` 는 기존 4-1 토큰만. 값은 시안(`src/preview/ov/ov.css`)에서 360×800 · 390×844 로 재어 확인했다. 2쪽 카드 방식은 사용자가 **A(전체 축소)** 로 골랐다(2026-12-05) — B(위쪽 자르기)는 폐기. 같은 날 사용자 결정 반영: 3쪽 단계 한 줄 행 · 그림 틀 높이 재산정 · 1쪽 사진도 판 안쪽 · 시안 Minor pv-ov-01 ~ 06.

### 24-1. 세 쪽 공통 골격 (pc-184 · law:제이콥의 법칙 · usability:일반화 가능성)
위 → 아래: 맨 윗줄 → 정의 슬롯 → 그림 틀 → 제목 → 본문 → (여백) → 하단 줄. **리듬 값 R = `--seed-dimension-x4`.** 윗줄 ↔ 정의 사이만 R 을 쓰지 않고(바짝 붙임), 그 밖의 골격 간격(정의 ↔ 틀 · 틀 ↔ 제목 · 제목 ↔ 본문 · 3쪽 단계 목록 ↔ 안내 상자 · 하단 줄 위 여백)은 모두 R 이다. 본문 끝 아래는 채우지 않는다.
| 요소 | 값 | 근거 |
|---|---|---|
| 맨 윗줄 | 높이 `--seed-dimension-x14`(안쪽 위 `--seed-dimension-x2`) · 오른쪽 「나중에 할게요」 · 왼쪽 1쪽 `onboarding-identity` / 2 · 3쪽 「이전」(23-1 그대로 ghost small · 눌림 `--seed-dimension-x12`). **좌우 시작점 = 화면 좌우 여백선(24-9, qo-01)** — 윗줄 안쪽 가로 여백은 `--seed-dimension-spacing-x-global-gutter`, 두 ghost 버튼은 바깥쪽을 안쪽 여백(`--seed-dimension-x3_5`)만큼 당겨 글자 잉크가 그 선에 선다 | 23-1 · 24-9 |
| 정의 슬롯 | 높이 `calc(--seed-line-height-t3 + --seed-dimension-x4)`(= 글 한 줄 + R, 360 · 390 모두 34). 윗줄 바로 아래(간격 0 — 윗줄 높이의 아래 여백 `--seed-dimension-x2` 가 곧 간격). 글 `Text t3Regular` `--seed-color-fg-neutral-muted` 한 줄 `nowrap`(본문 `t4` 보다 작다). 1쪽만 채우고 2 · 3쪽은 같은 높이로 비운다 | pc-181 |
| 그림 틀 높이 | 폐기 → 30-1 | first-run |
| 그림 틀 가로 · 위치 | 가로 = 화면 좌우 여백 안 전폭(`--seed-dimension-spacing-x-global-gutter`). y = 윗줄 56 + 슬롯 34 = 90 — 세 쪽 같음 | 계약 (A) |
| 제목 | `Text t7Bold` 시작 y = 틀 아래 + R(360: 370 · 390: 438). 한 쪽에서 가장 큰 글 | ui-detail:A |
| 본문 | 폐기(문장마다 두 덩어리 · 네 줄) → 30-3 | first-run |
| 하단 줄 | 위 R → 점 줄 → `--seed-dimension-x6`(점 눌림 영역 `x12` 가 버튼과 맞닿지 않게 — 13-6 · 23-5, 유일한 R 예외) → 주 버튼 → `--seed-dimension-x14` 아래 여백. 「나중에 할게요」는 두지 않는다 | pc-180 |

### 24-2. 그림 틀 — 판 · 모서리 · 쪽별 담는 법
| 규칙 | 값 | 근거 |
|---|---|---|
| 판 · 모서리 · 안쪽 여백 | 세 쪽 모두 같은 틀: 모서리 `--seed-radius-r4` · 판 면 **`--op-brand-weak`**(따뜻한 연한 브랜드 면 — 기존 차가운 `--seed-color-bg-neutral-weak` 를 대체) · **안쪽 여백 `--seed-dimension-x4` 사방** — 1쪽 사진 · 2쪽 카드 · 3쪽 사진 묶음이 모두 판 가장자리에서 x4 안쪽에 앉는다(판이 액자 테처럼 보임). 안쪽 그림의 모서리는 `--seed-radius-r3` | 계약 (A) · 사용자 결정 2026-12-05 |
| 1쪽 | 사진을 판 안쪽 x4 상자(너비 = 틀 − x8 · 높이 = 틀 − x8, 360: 294×232 · 390: 324×300)에 `object-fit: cover` · `object-position: center 62%` 로 채워 자른다(모서리 `--seed-radius-r3`). 도장 판(`onb-plate`)은 **사진 상자의** 오른쪽 아래 `--seed-dimension-x4` 안쪽(틀 기준 x8), `SealStamp size=x12 stack=inside`(「번째」가 도장 원 **안** 숫자 아래로 들어가 판이 정사각이 된다 — 24-9) | 사용자 결정 · 계약 (A) ② · 24-9 |
| ~~2쪽 공유 카드~~ | 폐기 → 30-4 | first-run |
| 3쪽 | 폐기 → 30-5 (scan 의 묶음 값은 23-4 · 24-8 그대로) | first-run |
| 3쪽 체크 색 | 온보딩에서는 폐기. scan.default 의 체크 판 색(면 `--op-brand-weak-pressed` · 테 `--seed-dimension-x0_5` `--op-brand` · 체크 `--op-brand`)만 유지 | first-run |
| 같은 판이 scan 에도 | `scan.default` 의 `PickedPhotoBundle stage=compact` 도 같은 판 면 · 체크 색을 쓴다(같은 부품). scan 의 `NumberedSteps` 도 24-5 한 줄 행을 같이 쓴다 — scan 도 이름(`common.steps.name-N`)과 설명이 함께 보이므로 설명만 남는 어색함은 없다(확인 결과: 이름 열이 있어 한 줄 행에서 뜻이 유지됨) | 일관성 |

### 24-3. 1쪽 브랜드 줄 — 위계 (제목이 가장 크다)
| 요소 | 값 |
|---|---|
| 아이콘 | `mark-a.svg` 높이 `--seed-dimension-x8`(32) · 왼쪽 선 = 화면 좌우 여백(윗줄 안쪽 `x2` + `x2`) · 윗줄 세로 가운데 |
| 앱 이름 | 키 `onboarding-identity-name` · `Text t5Bold` `--seed-color-fg-neutral` · 아이콘 오른쪽 `--seed-dimension-x2` · `nowrap` (브랜드 줄에서만 굵다) |
| 정의 줄 | 키 `onboarding-identity` · `t3Regular` muted · 슬롯(24-1) |
| 위계 | 제목 `t7` > 이름 `t5` > 본문 `t4` > 정의 `t3`. 이름이 제목과 굵기로 다투지 않는다 (ui-detail:A · H) |

### 24-4. 1쪽 전용 표시 교체 모션 (pc-182)
- 왼쪽 자리의 「1쪽 표시(아이콘 + 이름)」 ↔ 「이전」, 슬롯의 「정의 줄」 ↔ 빈 자리는 **같은 자리에 겹쳐 두고 투명도만 바꾼다**(`opacity` `--seed-duration-d2` · `--seed-timing-function-easing`, 숨는 쪽은 `visibility` 를 d2 뒤에 `hidden` — 눌림 · 읽어 주기에서 빠진다). 이동 · 크기 변화 없음 → 높이 · 위치 고정.
- **언제**: 쪽 상태(`page`)가 바뀐 확정 시점에 한 번(밀기 넘어감 확정 · 점 · 「이전」 · 「다음」). 끄는 중 · 놓아서 되돌아올 때는 `page` 가 안 바뀌므로 바뀌지 않는다(이 판 요소는 밀기 대상 `onb-main` 밖).
- 움직임 줄이기: 이동이 없는 투명도뿐이라 같은 d2 를 유지한다(6-14). 앞 쪽 넘김 전환(View Transition)과 겹쳐도 충돌하지 않는다.

### 24-5. 작은 디테일
> **[first-run 2026-12-27 폐기 · 대체 → 30절]** 단계 한 줄 행은 scan.default 에만 적용한다. 온보딩에는 단계 목록이 없다.
| 항목 | 규칙 |
|---|---|
| 3쪽 단계 한 줄 행 (`NumberedSteps` 새 모양 · 온보딩 3쪽 · scan 공통) | 한 항목 = **번호 원 + 이름(굵게) + 설명(흐리게)이 같은 줄**. 3열 격자: 번호 원 `--seed-dimension-x6`(그대로) · 이름 칸(세 행 가운데 가장 긴 이름 너비에 맞춰 세 행 같은 너비 — 그래서 설명 시작선이 한 세로선) · 설명 칸(남는 너비). 이름 `Text t4Bold` `--seed-color-fg-neutral` 한 줄 `nowrap` · 줄 높이 `--seed-dimension-x6`(번호 원과 같은 가운데선) · 설명 `Text t3Regular` `--seed-color-fg-neutral-muted`. 간격: 번호 원 ↔ 이름 `--seed-dimension-x3` · 이름 ↔ 설명 `--seed-dimension-x2`(한 쌍으로 읽힘) · 행 사이 `--seed-dimension-x3`. 설명 첫 줄은 이름 줄 가운데선에 맞춘다(`padding-top` = `calc((--seed-dimension-x6 − --seed-line-height-t3) / 2)`). ③ 처럼 두 줄이 되면 **둘째 줄은 설명 시작선에 맞춘다**(이름 아래로 돌아오지 않음). 줄 수: ① ② 한 줄 · ③ 두 줄(허용, 360 · 390 모두 「한 장은 바로,」 / 「여러 장은 나중에 식당을 정해요」). 단계 목록 높이 360 · 390 모두 111(24 + 12 + 24 + 12 + 39). 옛 두 줄 모양(이름 위 · 설명 아래, 항목 44)은 폐지 — 23-4 `NumberedSteps` 행의 글 칸 규칙 대체 |
| 단계 · 풀이 줄바꿈 | 설명은 쉼표(`,`)로 나뉜 **덩어리가 칸에 들어가면 줄 안에서 끊지 않는다**(`inline-block` 덩어리, 덩어리 사이에서 먼저 꺾는다). 덩어리가 칸보다 길면(글씨 1.3배 등) 그 안에서 낱말 경계로 꺾는다(`max-width: 100%` · `nowrap` 금지 — 글이 칸 · 화면 밖으로 잘리지 않는다) + `keep-all` + 균형 줄바꿈. 1쪽 `intro-body` 도 같다(`stamp-explain` 키 폐기 — 24-1) — 마침표 뒤가 문장 경계 · 「-면」 으로 끝나는 말 뒤도 덩어리 경계(「같은 식당에 다시 가면」 / 「사진의 도장 숫자가 하나씩 늘어요」). 「여러 / 장이면」 · 「사진 / 위」 같은 구 가운데 꺾임 없음 |
| 시작선 정렬 | 틀 왼쪽 면 = 제목 시작 = 번호 원 왼쪽 = 안내 상자 왼쪽 면 = 화면 좌우 여백 선(실측 x 17). 상자 안 글만 안쪽 `padding` 만큼 들어간다 |
| 안내 상자 | `Callout tone=neutral` 의 면을 `--op-paper-weak`(따뜻한 종이 면)로 · **테두리 없음**(판 `--op-brand-weak` 분홍빛 면과 면 색으로만 구분 — 입력칸처럼 보이는 것을 막음 · pv-ov-06) · 모서리 `--seed-radius-r3` |
| 단계 목록 ↔ 안내 상자 | 간격 R |

### 24-6. 측정 기준 (measure 가능)
ⓐ 세 쪽 그림 틀 y · 높이 같음 — 360: y 90 · 높이 264 / 390: y 90 · 높이 332 ⓑ 세 쪽 제목 시작 y 같음 — 360: 370 / 390: 438 (틀 아래 + 16) ⓒ 3쪽 안내 상자 아래 끝 < 쪽 점 위 (360: 633 < 660 · 390: 674 < 704, 여유 ≥ 20 · 29) · 글 영역 스크롤 0 ⓓ 2쪽: 카드 안 횟수 숫자 글 크기 ≥ `--seed-font-size-t8`(22) · 식당 이름 ≥ `--seed-font-size-t5`(16) · 카드 전체가 틀 안(좌우 · 위아래 안 잘림) · 카드와 판 가장자리 간격 위아래 16 · 마지막 방문 · 평가가 두 줄 ⓔ 3쪽 단계 행 높이: ① ② 24 · ③ ≤ 42 · 설명 시작선(x)이 세 행 같음 · 번호 원 · 이름 · 설명 첫 줄 가운데선 같음 ⓕ 정의 슬롯 높이 세 쪽 같음(34) · 윗줄 ↔ 정의 글 사이 간격이 R 보다 작음 ⓖ 시작선: 틀 · 제목 · 번호 원 · 안내 상자 왼쪽 x 같음 ⓗ 1쪽 제목 글 크기 > 앱 이름 글 크기 ⓘ 숨은 쪽 표시(`visibility: hidden`)는 눌림 · 포커스 불가 ⓙ 1쪽 사진 상자 · 2쪽 카드 · 3쪽 묶음이 판 안쪽 x4 안에 있고 1쪽 도장 판의 틀 기준 오른쪽 · 아래 거리 = x8(3쪽 체크 판은 틀 기준이 아니라 사진 모서리 기준 — 24-9 qo-02, 대신 판이 틀 안쪽 x4 안에 있고 판 아래 · 오른쪽에서 틀 가장자리까지 ≥ x4) ⓚ 안내 상자 테두리 0 ⓛ 1쪽 본문 네 줄 오른쪽 끝: 360 · 390 모두 첫 두 줄(`intro-body`)이 같은 두 덩어리 · 줄 길이 차 ≤ 글자 2개 ⓜ 3쪽 묶음의 기운 모서리까지 좌우 판 안쪽 x4 안 · 체크 판이 오른쪽 사진 모서리와 겹친다. ⓞ(24-9 qo-01) 윗줄 잉크 시작점 — 360 · 390 두 폭에서 ① 왼쪽: 1쪽 `onboarding-identity` 아이콘 왼쪽 x = 2 · 3쪽 「이전」 글자 왼쪽 x = 그림 틀 왼쪽 x(실측 17), 세 쪽 서로 ±1 ② 오른쪽: 세 쪽 「나중에 할게요」 글자 오른쪽 끝 x 가 같고(±1) 그림 틀 오른쪽 x(390: 373 · 360: 343)와 ±1 ③ 두 버튼 눌림 영역 높이 · 너비 ≥ `--seed-dimension-x12`(48) · 윗줄 높이 `--seed-dimension-x14` 그대로 ④ 쪽 전환 전후 윗줄 요소의 x · y 변화 0(투명도만). ⓟ(24-9 qo-02) 1쪽 도장 판 · 3쪽 체크 판 바깥 크기 둘 다 64 × 64(= `calc(--seed-dimension-x12 + --seed-dimension-x2 * 2)`) · 1쪽 위치 틀 기준 오른쪽 · 아래 x8(ⓙ) · 3쪽 위치 오른쪽 사진의 오른쪽 아래 모서리 기준(판 중심이 모서리에서 안쪽 가로 · 세로 각 x4 ±x1) · 모서리 r3 · 그림자 s2 같음 · 원 지름 48 · **1쪽 글 잉크 ↔ 점선 원**: 점선 원 안쪽 면 반지름 = 17(원 48 − 테 x0_5 × 2 − 점선 inset x1 × 2 → 지름 36, 점선 1px 안쪽 → 17). 숫자 · 「번째」 글자 **잉크**(글 상자가 아니라 실측 잉크) 중 점선 원 중심에서 가장 먼 점의 거리 ≤ 17 − `--seed-dimension-x0_5` = **15**(안쪽 면에서 x0_5 이상 떨어짐), 360 · 390 모두 · 3쪽 판 ∩ 오른쪽 사진 면적 = 사진 면적의 약 10%(≤ 12%, 계산: 360 ≈ 10.1% · 390 ≈ 8.5%) · 3쪽 판 아래 · 오른쪽에서 틀 가장자리까지 ≥ x4 · 판 중심이 사진 상자 안.

### 24-7. 구현 필요 (prototype-builder) · 후속
- `intro.css` 의 `.onb-*` 를 시안 `src/preview/ov/ov.css` 값으로 옮긴다(틀 높이 고정 · 판 색 · 슬롯 · 윗줄 두 겹 교체 · 체크 색 · 상자 면). `onboarding/index.tsx`: 윗줄 왼쪽에 `onboarding-identity`(아이콘 + `onboarding-identity-name`)와 `prev-page` 를 항상 겹쳐 두고 슬롯 정의 줄(`onboarding-identity` 키)을 추가, 1쪽 본문은 `intro-body` 한 키(두 문장 · 사이 마침표, `stamp-explain` 폐기), 단계 설명 쉼표 덩어리 묶기, `onboarding-multi-note` 삭제.
- 2쪽 카드: A 확정. `ShareCard size=mini` 글 크기 · 마지막 방문 · 평가 두 줄 덩어리 · 칩 로고 x6 을 24-2 로 바꾼다. `NumberedSteps` 를 24-5 한 줄 행(3열 격자)으로 바꾸고 `PickedPhotoBundle` 체크 판 자리를 틀 기준 x8 로(판 안쪽 x4 규칙).
- seed-map · custom-registry · visual-spec 은 구현 라운드에서 위 변경(윗줄 identity · 슬롯 · 판 색 · 체크 색)에 맞춰 갱신 — 이번 절은 값만 정했다. **갱신 완료(rules-builder 2026-12-05 qa-ov 반송)**: 윗줄 identity 요소 · 정의 슬롯 · prev-page 겹침 · SealStamp x12 · 판 면 `--op-brand-weak` · multi-note 삭제 · NumberedSteps 한 줄 행 · PickedPhotoBundle 3:4 · ShareCard mini 를 반영.
- 구현 쪽 세부(규칙 값은 그대로): `lint-tokens` 가 CSS 로컬 변수 참조를 막아 `intro.css` 는 `--onb-rhythm` · `--onb-art-h` · `--bundle-w` 같은 로컬 변수 없이 같은 값의 직접 식(`var(--seed-dimension-x4)` · 틀 높이 `calc(x16×4+x2)` / `calc(x16×5+x3)` 미디어 쿼리 · 묶음 너비 `min(40cqw, calc((100cqh − x8) / 1.45))`)을 쓴다. 규칙 문구의 「R」 · 「w」 는 서술용 이름이지 CSS 변수 이름이 아니다.

### 24-8. scan.default 사진 묶음 — 체크 판 scan 전용 값 (qa-ov 반송 2 · 캡처 `ov-scan--scan--default@{mobile,mobile-min}--after.png` 직접 확인)
- **보인 것**: 틀 높이 160 → 묶음 너비 w 88(온보딩 131). 온보딩과 같은 체크 판 56 을 틀 오른쪽 · 아래 x8 에 얹으면 판이 w 의 64% — 오른쪽 사진(88×117)의 약 30% 를 덮고 체크 판이 사진보다 커 보이는 것이 묶음 균형을 깬다(ui-detail:H 정보 대비 · law:미학적 사용성). 판 ↔ 사진 비는 온보딩이 기준이다(옛 0.43 = 56/131 → **24-9 이후 0.49 = 64/131**, scan 의 40/88 = 0.45 는 축소판으로 같은 모양 언어를 따르는 한 단계 작은 등급 — 비 차 ≤ 0.05 허용, ⓝ 수치는 그대로).
- **틀 높이는 160 그대로** — scan 은 위쪽 틀 아래에 3단계 줄 · 주 버튼 · 부가 줄이 이어지고 상태별 안내가 더 붙을 수 있어 틀을 키우지 않는다. 묶음이 판(가로 약 326)보다 작게 가운데 앉는 것은 틀 높이가 한도인 결과라 그대로 둔다(판 여백은 양옆으로 늘 뿐 깨지지 않음 · 캡처 확인).
- **체크 판 scan 전용(`PickedPhotoBundle stage=compact` 일 때만)**: 판 지름 **40** = 체크 원 `--seed-dimension-x7`(28 · 테 `--seed-dimension-x0_5` · 체크 아이콘 `--seed-dimension-x4`) + 판 안쪽 `--seed-dimension-x1_5` 사방(판 비 40/88 ≈ 0.45).
- **위치 기준 = 오른쪽 사진의 오른쪽 아래 모서리**(틀 가장자리 기준 폐기 — 틀 폭 360 · 390 이 달라 한 값으로 못 맞춘 반송 사유). 판 중심 = 그 모서리에서 안쪽(왼쪽 · 위)으로 가로 · 세로 각 `--seed-dimension-x3`. 모서리는 오른쪽 사진이 틀 중심 기준 w×0.55 이동 · 6° 기울어진 뒤의 위치라 틀 중심에서 가로 +0.98w · 세로 +0.71w(= w×0.55 + 반폭 w×0.5 의 기울임 보정 0.427w · 반높이 0.667w 의 기울임 보정 0.714w, 6° 계산). 묶음 크기 w 가 틀 폭과 상관없이 같은 식이라 틀 폭 360 · 390 모두 판이 같은 사진 모서리에 앉는다. 면 · 체크 색 · 모서리 `--seed-radius-r3` · 그림자 `--seed-shadow-s2` 는 온보딩과 같다.
- **근거(w=88 · 두 폭 같음)**: 판 중심이 모서리에서 12 안쪽 → ③ 중심이 사진 안(판 일부 8 만 사진 밖). 판 ∩ 사진 ≈ 32×32=1024 ÷ (88×117=10296) ≈ 10% → ② ≤12%. 판 아래 ≈ 모서리 아래 8 → 틀 아래까지 약 9 → ④ 완화(아래 참조). 체크 원 · 아이콘은 판 안 가운데 정렬 → ⑤. 판 지름 40 → ①. 틀 폭이 달라도 w 가 같아 모든 값이 같음.
- **온보딩 3쪽(`stage=fill`)** — 판 크기는 24-9 에서 64 로, 위치는 틀 기준 x8 에서 **사진 모서리 기준(판 중심이 모서리에서 안쪽 x4)** 로 바뀐다(24-9 qo-02, 사용자 결정 2026-12-06). scan(x3 · 40)은 그대로.
- **측정 기준(ⓝ)**: scan 360×800 · 390×844 에서 ① 체크 판 지름 40 ② 판 ↔ 오른쪽 사진 겹침 면적 ≤ 사진 면적의 12% ③ 판이 오른쪽 사진 오른쪽 아래 모서리에 걸침(판 중심이 사진 상자 안 · 판 일부는 사진 밖 · 중심이 사진 가장자리에서 안쪽 ≥ x2) ④ 판 아래 · 오른쪽 틀 가장자리까지 ≥ `--seed-dimension-x2`(사진 모서리를 기준으로 하면 판이 모서리 밖으로 8 나가고 모서리 ↔ 틀 아래가 약 17 이라 x4 는 불가 — x4 → x2 로 완화) ⑤ 체크 원 ↔ 아이콘 가운데선 같음. 위치 값은 이 측정으로 확정한다 — 어긋나면 안쪽 거리 `x3` ±`x1` 안에서만 조정해 알린다.
- **사용자 확인(visual-spec scan `uncataloged` pending)**: 위 scan 전용 판 크기 · 위치 한 건.
- **구현 필요(prototype-builder)**: `intro.css` 의 `.onb-stage--compact.onb-stage--bundle > .onb-plate` 에서 `right`/`bottom` 을 `auto` 로 두고 틀 중심 기준으로 놓는다 — `left: calc(50% + W*0.98 - var(--seed-dimension-x3)); top: calc(50% + W*0.71 - var(--seed-dimension-x3)); transform: translate(-50%, -50%);` (W = `.bundle__tile` 의 `min(40cqw, calc((100cqh - var(--seed-dimension-x8)) / 1.45))` 직접 식 · 로컬 변수 금지라 식을 그대로 쓴다. 판에 기존 transform 이 있으면 합친다). 구조 변경 없음(판은 틀의 자식 그대로 · 사진에 붙이지 않아 6° 기울임이 판 · 체크에 걸리지 않음). 판 크기 · padding · 체크 원 · 아이콘 값은 지금 그대로. 온보딩 `.onb-stage--bundle` 값(틀 기준 x8)은 건드리지 않는다. 코드 수정 필요.
- **온보딩 3쪽을 같은 방식으로 바꿀지**: ~~바꾸지 않는다~~ → **바꾼다**(2026-12-06 사용자 결정). 판이 56 → 64 로 커져 틀 기준 x8 이면 360 에서 사진과 15.08% 겹쳐 12% 를 넘었기 때문(24-9 qo-02).

### 24-9. qa-ov 2라운드 — 윗줄 시작점(qo-01) · 사진 모서리 판 모양(qo-02) · 의도된 결과 두 건 (rules-builder 2026-12-05 · 사용자 결정 · review.json qa-ov round 1 Minor)
**qo-01 윗줄 좌우 시작점 — 화면 좌우 여백선에 맞춘다.** 이유: 이미 틀 · 제목 · 번호 원 · 안내 상자 · 1쪽 아이콘이 이 선(24-5 「시작선 정렬」, 실측 x 17)에 서므로 같은 선을 윗줄 글자에도 쓰면 세로로 한 줄이 이어지고, 별도 선을 새로 만들지 않는다. 근거 `ui-detail:D` · `usability:일반화 가능성`.
| 요소 | 값 |
|---|---|
| 윗줄 안쪽 가로 여백 | `.onb-top` `padding-inline` = `--seed-dimension-spacing-x-global-gutter`(옛 `--seed-dimension-x2` 를 대체). 1쪽 `onboarding-identity` 의 `margin-inline-start`(옛 x2)는 없앤다 — 아이콘 왼쪽이 여백선에 선다(실측 17 그대로) |
| 「이전」 · 「나중에 할게요」 | ghost small 의 안쪽 여백은 SEED 가 `--seed-dimension-x3_5` 로 정한 값이다. 버튼 바깥쪽 가로 `margin` 을 `calc(-1 * var(--seed-dimension-x3_5))`(왼쪽 버튼은 `margin-inline-start`, 오른쪽 버튼은 `margin-inline-end`)로 상쇄해 글자 잉크가 여백선에 서게 한다. 버튼 크기 · 눌림 영역은 그대로(`min-height` · `min-width` `--seed-dimension-x12`) — 눌림 영역만 바깥으로 x3_5 나가고 화면 가장자리까지는 남는다(`--seed-dimension-spacing-x-global-gutter` − `--seed-dimension-x3_5` > 0) |
| 글자 · 위치 | 글자 크기 · 색 · 윗줄 높이 `--seed-dimension-x14` · 안쪽 위 `--seed-dimension-x2` 는 그대로. 「이전」은 1쪽 identity 와 같은 자리에 겹쳐 있어(24-4) 세 쪽 모두 왼쪽 잉크 시작 x 가 같다 |
| 눌림 표시 | 눌렀을 때 ghost 의 눌림 바탕은 상쇄한 만큼 바깥으로 넓게 보인다(SEED 기본) — 새 값을 더하지 않는다 |
| 범위 | 온보딩 윗줄만. 온보딩 밖 ghost 윗줄은 이번 범위가 아니다 |
측정: 24-6 ⓞ.

**qo-02 사진 모서리 판 — 같은 모양 하나로.** 1쪽 도장 판(64×78 세로형)과 3쪽 체크 판(56×56)을 **둘 다 64 × 64 정사각 한 모양**으로 맞춘다. 이유: 1쪽 판이 세로로 길었던 까닭은 「번째」 글자가 도장 원 아래에 따로 있었기 때문이다. 「번째」를 도장 원 **안** 숫자 아래로 넣으면 숫자(도장의 핵심)는 그대로 크게 보이고 판 비율이 정사각이 된다. 3쪽 체크는 원을 키워 도장 원과 같은 크기 등급으로 맞춘다. 근거 `law:유사의 법칙` · `usability:일반화 가능성`.
| 규칙 | 값 |
|---|---|
| 판(`onb-plate`) 공통 | 바깥 크기 64 × 64 = 원 `--seed-dimension-x12` + 안쪽 여백 `--seed-dimension-x2` 사방 · 모서리 `--seed-radius-r3` · 면 `--seed-color-bg-layer-default` · 그림자 `--seed-shadow-s2` · 위치 **쪽마다 기준이 다르다** — 1쪽: 틀 기준 오른쪽 · 아래 `--seed-dimension-x8`(사진 상자 안쪽 x4) · 3쪽: 오른쪽 사진의 오른쪽 아래 모서리 기준, 판 중심 = 모서리에서 안쪽(왼쪽 · 위)으로 가로 · 세로 각 `--seed-dimension-x4`(사용자 결정 2026-12-06) · 판은 사진 위에 얹히고 기울지 않는다 |
| 원 | 1쪽 도장 원 · 3쪽 체크 원 모두 지름 `--seed-dimension-x12` · 테 `--seed-dimension-x0_5` `--op-brand` · 면 `--op-brand-weak-pressed`. 3쪽 체크 아이콘 `--seed-dimension-x7`(옛 x6) |
| 1쪽 도장 글자 | 숫자 `Text t4Bold`(옛 t6Bold → t5Bold → **t4Bold**, 사용자 결정 2026-12-06: 잉크가 점선 원에 닿아 한 단계 더 내림) · 「번째」 `Text t1Bold`(t1Medium 으로 줄였던 것을 되돌림 — 11px 글자는 굵기가 낮으면 연한 인주 면 `--op-brand-weak-pressed` 위에서 대비 · 위계가 약해지고, 줄인 이유였던 폭 차는 Bold 와 Medium 이 0.3px 안쪽이라 닿는 문제를 풀지 못했다) 를 원 안에 세로로 쌓는다(줄 높이 1 · 둘 사이 간격 **0**(옛 `--seed-dimension-x0_5`), 쌓음 묶음을 위로 `--seed-dimension-x0_5` 올려 잉크 가운데에 맞춘다). 계산(잉크 반폭 ≈ 10 · 점선 원 안쪽 17): 쌓음 높이 14 + 0 + 11 = 25 → 「번째」 아래 끝 잉크 y ≈ +12.3 · 올림 −2 → +10.3 → 거리 √(10²+10.3²) ≈ 14.4 · 숫자 위 잉크 y ≈ −12.5 · 두 자리 숫자 반폭 ≈ 8 → √(8²+12.5²) ≈ 14.8 — 둘 다 ≤ 15(ⓟ). 올림 없이는 15.8 로 15 를 넘는다. 도장 -8도 기울임 · 안쪽 점선 원(inset `--seed-dimension-x1`)은 그대로. 접근성 이름 「3번째」 그대로. **SealStamp 새 변형 `stack="inside"`** (기본값은 옛 모양 — VisitCard · NotificationPreview 등 다른 곳은 바뀌지 않는다) |
| 같은 원리의 위치 | 1쪽: 판이 사진 상자 안(오른쪽 아래 x4 안쪽 = 틀 기준 x8)에 얹힘 · 3쪽: 판이 오른쪽 사진의 오른쪽 아래 모서리에 걸쳐 얹힘(scan 24-8 과 같은 모서리 식 `0.98W` · `0.71W`, 안쪽 거리만 x4). 두 쪽 모두 「판 = 사진 위 · 사진 면적의 12% 이하」(ⓟ) |
| 3쪽 판 식 | `.onb-stage--bundle > .onb-plate`(fill): `right`/`bottom` auto · `left: calc(50% + W × 0.98 − var(--seed-dimension-x4))` · `top: calc(50% + W × 0.71 − var(--seed-dimension-x4))` · `transform: translate(-50%, -50%)`(W = `.bundle__tile` 너비 식 `min(40cqw, calc((100cqh − var(--seed-dimension-x8)) / 1.45))` 직접 식). 겹침: 판 중심이 모서리에서 c=16 안쪽이면 판이 모서리 안으로 (32 + 16)=48 겹쳐 360(W 131) 48² ÷ (131×175) ≈ 10.1% · 390(W 143) 48² ÷ (143×191) ≈ 8.5%. 틀 가장자리 거리: 360 판 아래 ≈ 22 · 390 ≈ 48, 오른쪽 ≈ 20 · 22 — 둘 다 ≥ x4 라 틀 하단 여백 · 판 안쪽 x4 규칙(ⓙ ⓜ)과 충돌 없음. scan(compact) 규칙은 이 규칙보다 뒤에 있어 그대로 이긴다(x3 · 40) |
| 맞지 않을 때 | 구현 측정(ⓟ)에서 1쪽 잉크가 15 를 넘으면 판 크기 · 숫자 크기는 그대로 두고 보고한다 — 규칙 값을 직접 바꾸지 않는다(「번째」를 원 밖으로 빼는 세로형 대안은 사용자가 이번에 고르지 않았다) |
| scan 축소판(24-8) | 같은 모양 언어를 따른다(정사각 · r3 · s2 · 원 ÷ 판 ≈ 0.7 · 원 위 체크). 지름 40 · 원 x7 · 위치 x3 · ⓝ ①~⑤ 수치는 **바뀌지 않는다**(판 ↔ 사진 비 0.45 vs 온보딩 0.49, 허용 ≤ 0.05 차). 원을 키우면 ④(틀 아래까지 ≥ x2)가 깨져 그대로 둔다 |
측정: 24-6 ⓟ · 기존 ⓙ ⓜ ⓝ 유지.

**의도된 결과 — 다시 지적하지 않는다 (사용자 결정 2026-12-05, review.json 근거)**
- **qo-03** 본문 끝 ↔ 쪽 점 사이 빈 띠가 쪽마다 다름(1쪽 147 · 2쪽 185~209 · 3쪽 27~30): 24-1 「본문 끝 아래는 채우지 않는다」 · 쪽 점 · 주 버튼 바닥 고정을 따른 결과이고, 줄이려면 세 쪽 같은 틀(ⓐ) 또는 3쪽 안내 상자 ↔ 점 여유(ⓒ) 중 하나를 깨야 해 양보 없이 할 수 있는 것은 지금 상태 유지뿐(review.json qo-03). 근거 `ui-detail:M`.
- **qo-05** 1쪽 브랜드 줄(아이콘 32 + 시스템 글꼴 「먹었지」 t5Bold)이 홈 로고 그림(lockup-a)과 모양이 다름: 24-3 이 1쪽 제목(t7)이 가장 크도록 이름을 t5 로 정한 결과이며 아이콘 왼쪽 선 · 윗줄 가운데 정렬은 맞아 있다(review.json qo-05). 근거 `usability:일반화 가능성`.

**qo-04(1쪽 본문)** 는 24-1 본문 행 · 24-5 줄바꿈 행으로 정리했다 — 두 문장을 키 하나 `intro-body` 로 합치고 문장 사이 마침표가 경계를 맡는다(별도 문단 간격 없음).

## 25. QA 2026-12-05 묶음 D 규칙 (rules-builder 2026-12-06 · G2 2026-12-06T01:41 · 계약 screens.json · flows.md 「QA 2026-12-05 묶음 D」 · ux-precheck 회차 39 · 40 · 방향 A 확정이라 시안 없음, 기존 화면 확장)
> 범위: D-01 · D-02 · D-03 · M-01 · M-05 · F-02 · U-07 · U-08. **이 절이 겹치는 값을 이긴다**: 4-1 · 7 의 도장 개수 · 6-6 · 6-14 · 12-6 · 13-12 의 settings 단독 주 행동 예외 · 14-1 16행 · 14-3 `first-record` 도장 · 16-4 · 19-3 · 19-4 · 23-8 · 23-10 중 겹치는 줄. 새 SEED 토큰 없음 — 눌림 크기 `--seed-scale-s95` · `--seed-scale-s97`(설치본 `@seed-design/css` 2.9.2 `all.css` 983~985행에서 확인, seed-inventory 에 한 줄 더했다) · 모든 값은 SEED 토큰 이름이거나 `calc()`(1px 헤어라인은 기존 문법 그대로). **새 수치마다 25-9 에 측정 기준을 붙였다.** U-06(PrivacyNote 접힘)은 계약대로 바뀐 것이 없다.

### 25-1. D-01 방문 상세 이름 옆 도장 `visit-stamp` (pyramid-3 · usability:일반화 가능성 · law:유사의 법칙)
옛 「n번째 방문」 배지(`nth-badge` — `Badge variant=weak`)를 지우고 **홈 목록 카드와 같은 도장**을 식당 이름 옆에 둔다. 도장 모양 · 크기 · 기울임 · 말은 새로 만들지 않는다(같은 부품 · 같은 값 = 일반화).
| 항목 | 값 | 근거 |
|---|---|---|
| 부품 · 크기 | `SealStamp` 기본 모양 그대로 — `size=x12`(`--seed-dimension-x12`) · `stack=below`(「번째」가 원 아래 `t2Bold`) · -8도 기울임 · 원 테 `--seed-dimension-x0_5` `--op-brand` · 바탕 `--op-brand-weak-pressed`. **홈 `VisitCard` 의 도장과 같은 prop**(바꾸면 둘이 같이 바뀐다) | 홈 = 기준값 |
| 말 | 방문이 2번째 이상 `common.nth.ordinal`(「n번째」) · 첫 방문 `common.nth.first`(「처음」) — 23-8 의 두 말뿐. 식당 총 횟수(「n번 갔어요」)는 도장 밖 글자 | 23-8 |
| 서는 상태 | 식당이 정해진 읽기 상태 전부(default · auto-decided · rated · rated-with-reasons · save-blocked · save-blocked-export-failed · first-saved · photo-unavailable · no-photo · photo-add-failed · photo-replace-failed). **식당 없는 방문(unmatched · unmatched-first-saved · unmatched-kept)에는 없다**(셀 식당이 없어 「n번째」가 성립하지 않음 — 옛 배지도 같았다). editing 계열 · loading · empty 도 없다 | 계약 |
| 자리 | 이름 묶음 위쪽을 **2열**로 둔다: 왼쪽 열(`minmax(0, 1fr)`) = 이름(`t7Bold`) · 일시 · 곁글 / 오른쪽 열(자동) = 도장. 열 사이 `--seed-dimension-x3`. 도장 오른쪽 끝은 화면 오른쪽 여백선(`--seed-dimension-spacing-x-global-gutter`)에서 안쪽 `--seed-dimension-x1`(기울어진 원 잉크가 여백선을 넘지 않게). 이름 묶음의 위 여백 `--seed-dimension-x5` · 묶음 안 간격 `--seed-dimension-x2` · 옛 배지 줄(24 + x2)은 없어진다. 자동으로 정한 방문의 `auto-badge` 줄은 이름 **위**에 그대로 두고(도장은 이름 줄 옆) 도장과 같은 줄에 두지 않는다 | ui-detail:B · D |
| 세로 정렬 | **도장 원 윗면 = 이름 첫 줄 상자 윗면**(±`--seed-dimension-x1`). 크기가 다른 글자(`t7` 줄 높이 `--seed-line-height-t7`)와 원의 기준선을 억지로 맞추지 않는다 — 원 가운데선이 **이름 첫 줄 가운데선과 일시 줄 가운데선 사이**에 들면(한 줄 이름 기준 이름 13.5 · 원 24 · 일시 44) 도장이 두 줄을 한 묶음으로 읽게 한다 | ui-detail:A |
| 줄바꿈 | 이름 열 폭 = 본문 폭 − `--seed-dimension-x12` − `--seed-dimension-x3` − `--seed-dimension-x1`(360: 약 272). 이름은 낱말 단위(`keep-all` · `.copy`)로 열 안에서 두 줄 이상으로 접히고 **도장은 늘 첫 줄 옆(오른쪽 위)에 머문다**(이름이 길어도 아래로 내려가거나 이름 밑으로 돌아 들어오지 않음). 일시 · 곁글은 이름이 끝난 아래 왼쪽 열에서 시작한다 | ui-detail:G |
| 높이 | 한 줄 이름 · 「번째」 있는 도장이면 도장 묶음(원 + x0_5 + `t2` 줄)이 이름 + x2 + 일시보다 약 13 높다 — 묶음 높이 = 둘 중 큰 쪽이고 다음 요소(평가 칩)까지 `--seed-dimension-x2`. 옛 배지 줄(24 + x2 = 32)이 빠지므로 이름 윗면은 옛보다 위로 올라온다. 「처음」 도장(`t2Bold` 한 말 · 아래 줄 없음, 원 높이 48)은 이름 + 일시(53)보다 낮아 왼쪽 열이 높이를 정한다 | — |
| 눌림 | 도장은 읽는 표시 — 눌림 면 · 포커스 · 테두리 없음(ui-detail:H) | ui-detail:H |
| 상단 바 제목 | `place-name` 글자 요소를 감시하는 6-9 규칙은 그대로(도장은 그 요소 밖이라 영향 없음) | 6-9 |
**도장 개수(4-1 · 7 개정)**: visit-detail 읽기 화면 = **이름 옆 도장 1 + 이력 줄 0 = 합계 1**. 같은 식당 이력 줄(`same-place-visit` · `history-{id}`)은 모두 `nthAsText`(글자 `Text t3Bold` `--seed-color-fg-neutral-muted` · `tnum` · `nowrap`, 「n번째」 · 「처음」) — 옛 「이력 줄 도장 최대 2」 규칙(`sealIds`)은 폐지. 한 화면 도장 ≤ 2 규칙은 그대로이며 visit-detail 은 1이다(홈 · 목록의 셀 기준 규칙은 바뀌지 않는다). 같은 정보를 도장과 글자로 두 번 강조하지 않는다는 원칙에 맞게, 이름 옆 도장이 「이 방문이 n번째」를 말하고 이력 줄의 글자가 각 줄의 n번째를 말한다. **first-saved**: 「첫 기록」 도장(`visit-detail-first-saved-first-record-stamp.svg` · SealStamp variant `first-record`)은 쓰지 않고 이름 옆 도장 하나(「처음」)만 둔다 — 저장 위치 안내 글(`first-save-note`)은 그대로 아래에 선다. 14-3 의 그 그림 행은 이 절이 대신한다(그림 쓰지 않음).

### 25-2. D-02 사진 없음 칸 `no-photo-tile` — 한 가지 (usability:일반화 가능성 · law:유사의 법칙)
**목록 · 식당 상세 · 근처 · 기록함 카드의 사진 없는 칸을 한 모양**으로 한다. 이유 설명 글 없음(원래 없음 · 다른 기기라 못 불러옴 · 불러오기 실패가 모두 같은 칸 — `PhotoSlot` 의 `showReason` 글자는 이 칸에서 쓰지 않는다). 방문 상세 큰 사진 자리(「사진 추가」 접힘 줄 · 17-6)는 이번 범위가 아니라 그대로다.
| 항목 | 값 |
|---|---|
| 바탕 | `--seed-color-bg-neutral-weak`(= `--op-paper-weak`, 4절 「사진 없는 칸」과 같은 토큰) — **모든 자리 같은 토큰** · 테두리 · 그림자 · 점선 없음(Q-027) |
| 그림 | **그릇 한 가지** `icons/photoslot-empty-bowl-default.svg`(기존 파일 · 새 그림 제작 없음). 칸 가운데(가로 · 세로 오프셋 ≤ 1). 분류별 그림 3종(`-noodle` · `-soup` · `-meat`)은 **폐기**하고 `PhotoSlot` 의 `category` 로 그림을 고르는 갈래를 없앤다(14-1 16행 · 13-12 의 「분류별 4종」을 이 행이 대신) |
| 그림 크기 (비율) | **그림 폭 = `min(칸 폭 × 1/2, --seed-dimension-x16)`** — 작은 정사각 칸은 정확히 1/2, 큰 칸은 상한 x16(64)에서 멈춘다(큰 칸에 거대한 그릇이 서지 않게). 그림은 가로세로 같은 비율(정사각 상자) |
| 모서리 · 비율 | 자리의 기존 값 그대로(아래 표). 사진이 있는 칸과 **같은 크기 · 같은 모서리**여서 줄 높이 · 시작선이 달라지지 않는다 |
| 읽기 | 화면 읽기 이름만 `common.photo.none-label`(`role="img"` + `aria-label` — 보이는 글자 없음). 눌림 면 없음(줄 전체가 누르는 곳이다) |
| 모양 판정 | 같은 바탕 · 같은 그림 · 같은 비율. **음식별 그림 · 칸마다 다른 면 · 칸 안 글자는 없다** |
| 자리 | 칸 | 모서리 | 그림 폭 |
|---|---|---|---|
| 기록함 카드 · 검색 방문 줄(`VisitCard`) · 식당 상세 방문 이력 줄 · 방문 상세 같은 식당 이력 | `--seed-dimension-x12`(48) 정사각 | `--seed-radius-r1` | `--seed-dimension-x6`(24) = 1/2 |
| 검색 결과 식당 줄 · 근처 줄(`PlaceRow`) · 영수증 · 스캔 썸네일 | `--seed-dimension-x14`(56) 정사각 | `--seed-radius-r2` | `--seed-dimension-x7`(28) = 1/2 |
| 식당 상세 큰 사진 자리(`place-photo`) | 폭 전체 · 4:3(폭 390 미만 16:10) | `--seed-radius-r0` | 상한 `--seed-dimension-x16`(64) |
- 색 대비: 그릇 먹 선(`--op-ink`)은 칸 바탕 위 ≥ 7:1, 김 표시 선(`#8C857A`)은 ≥ 3:1(3.2:1) — 장식이라도 비텍스트 3:1 이상. 
- 같은 칸이 사진 불러오기 실패(`src` 는 있는데 못 불러옴)에도 서고, 옛 설명 글 키(`common.photo.unreadable` · `photo-unreadable`)는 content.json 에서 삭제되었고 이 칸은 보이는 글이 없다.

### 25-3. D-03 지도 핀 둘 — 묶음 「n곳」 알약 · 낱개 핀 꼬리표 (law:유사의 법칙 · law:선택적 주의 · pyramid-3)
**도장은 쓰지 않는다**(결정 pc-187 · 4-1 · 23-8 · 23-3 그대로 — 핀은 식당 단위라 「이 방문」이 없다). 두 핀은 **색 · 모양 · 글**이 모두 달라 한눈에 갈린다. 19-3 · 19-4 의 값 중 아래 것을 이 절이 대신한다.
**① 묶음 핀 알약 `ClusterPin`(`map-cluster` · `map-cluster-same`)**
| 항목 | 값 |
|---|---|
| 모양 | 알약 — 모서리 `--seed-radius-full` · **높이 `--seed-dimension-x8`(고리 포함, border-box)** · 안쪽 여백 가로 `--seed-dimension-x3` · 세로 0(가운데 정렬). 식당 수 3단계 지름(옛 x10 · x12 · x14)은 **폐지** — 가로가 자릿수로 늘어 수를 말한다. 가로 상한: 100곳 이상 「99+곳」 약 64 = `--seed-dimension-x16`(격자 한 칸) |
| 글 | 「n곳」 한 덩어리 `Text t3Bold`(`tnum` · `nowrap`) — 숫자와 「곳」 굵기 같음 · 100 이상 「99+곳」. 문구 키는 content 몫(`map-cluster-label` 은 이름표 그대로) |
| 색 | 면 `--seed-color-bg-neutral-solid`(먹) · 글 `--seed-color-fg-neutral-inverted` — **대비 15.7:1**(기준 ≥ 7:1 — 지도 위 13px 굵은 글) · 가장자리 종이 고리 `--seed-dimension-x0_5`(`--seed-color-bg-layer-default`) + 그림자 `--seed-shadow-s1`(핀과 같은 처리, 19-4) |
| 눌림 | 눌림 상자 높이 `--seed-dimension-x12` · 가로 `max(알약 가로, --seed-dimension-x12)` · 알약은 가운데 · 눌림 동작은 19-4 그대로 |
| 변형 | `map-cluster-same` = 먹 고리 한 겹 더(`--seed-dimension-x0_5` 바깥 · 선 `--seed-color-stroke-neutral-contrast`, 알약 윤곽을 따라감) · selected = 바깥 브랜드 고리 `--seed-color-stroke-brand-solid` + `--seed-shadow-s3` (19-4 그대로) |
| 닻 | 알약 가운데 = 묶음 중심 좌표 |
**② 낱개 핀 `PinMarker`(`map-pin`) + 꼬리표 `map-pin-tag`**
| 항목 | 값 |
|---|---|
| 점 | 지름 방문 수 4단계(x6 · x7 · x8 · x10 — 19-3 그대로) · 면 `--seed-color-bg-brand-solid` · **숫자 없음**(점 안 숫자 폐지 · 옛 `--seed-color-palette-static-white` 글) · 종이 고리 · 그림자 · 눌림 `--seed-dimension-x12` · 닻 = 점 중심(19-3 그대로) |
| 꼬리표 | 점 **위**(기본) · 이웃에 닿으면 점 **아래**(19-3 「대상 말풍선 기준점」 규칙 그대로 이어받음 — 옛 `pin-name-bubble` 의 자리를 이 꼬리표가 쓴다) · 점의 눈에 보이는 원과 꼬리표 사이 `--seed-dimension-x1` · 가로 가운데 = 점 중심 |
| 모양 | 면 `--seed-color-bg-layer-floating` · 선 `--seed-color-stroke-neutral-muted` 1px · 모서리 `--seed-radius-r2` · 안쪽 여백 세로 `--seed-dimension-x1` · 가로 `--seed-dimension-x2` · 그림자 `--seed-shadow-s1`(선택된 핀은 `--seed-shadow-s3`). 높이 ≈ x1 × 2 + `--seed-line-height-t3` + `--seed-line-height-t2`(≈ 42) |
| 글 자리 | **두 줄, 왼쪽 정렬이 아니라 가운데 정렬**: ① 이름 `Text t3Bold` `--seed-color-fg-neutral` 최대 6자 + 말줄임(19-3 · 13-9 그대로) ② **`pin-visits`** `Text t2Medium` `--seed-color-fg-neutral-muted`(종이 위 5.7:1 ≥ 4.5:1) `tnum` · `nowrap` — 「n번 갔어요」 꼴(용어 사전 · 문구는 content 몫). 두 줄 사이 간격 0(줄 높이로만) |
| 겹침 처리 | 꼬리표가 이웃 꼬리표 · 이웃 점과 면이 닿으면 ① **이름 줄부터 숨긴다**(`pin-visits` 한 줄 꼬리표 — 높이 ≈ x1 × 2 + t2 줄) ② 그래도 닿으면 방문 수가 적은 쪽 꼬리표를 숨긴다(같으면 아래쪽) — 방문 횟수는 **점 크기 4단계**가 계속 말한다. 선택된 핀 · 「식당 바꾸기」 대상 핀은 늘 두 줄 전체(19-3) |
| 눌림 · 읽기 | 꼬리표는 눌림 영역에 더하지 않는다(눌림 영역끼리 겹침 0 — 19-1) · 화면 읽기는 핀 이름표 한 곳(`aria-hidden`) · 눌림 동작 · 시트는 19-3 그대로 |
**③ 두 핀의 구분 (측정 기준 25-9 ⓓ)**
| 구분 축 | 묶음 알약 | 낱개 핀 |
|---|---|---|
| 색 | 먹 면(밝기 L\* ≈ 9) | 브랜드 면(밝기 L\* ≈ 42) — 색차 큼 · 회색조로 바꿔도 휘도 대비 **약 2.8:1** |
| 모양 | 알약(가로 ÷ 세로 ≥ 1.5) | 원(1.0) + 흰 꼬리표 |
| 글 | 「n곳」 | 점 안 글 없음 · 꼬리표에 이름 + 「n번 갔어요」 |
→ 세 축 중 **하나만 가려져도** 나머지 둘로 갈린다. 지도 위 색 대비: 알약 먹 면 ↔ 지도 타일 대표색(밝은 종이 · 연한 녹지) ≥ 3:1(비텍스트) · 낱개 점 브랜드 면 ↔ 타일 ≥ 3:1(기존 · 19-3).

### 25-4. M-01 평가 칩 모션 (usability:변화제시성 · law:도허티 임계)
**시간 · 이징 · 순차 간격은 모두 6장 토큰**이다. 계약의 「채워짐 120ms」는 6장에 120 이 없어 **가장 가까운 `--seed-duration-d2`(100ms)** 로 둔다(새 시간 단계 없음 — 6-1 원칙). 순서: ① 눌림 → ② 채워짐 → ③ 이유 줄 펼침과 이유 칩 순차 올라옴. 16-4 의 이유 줄 높이 펼침(d4 `enter`)은 값은 그대로이고 **시작만 ② 가 끝난 뒤로** 늦춘다.
| 단계 | 움직임 | 시간 · 이징 |
|---|---|---|
| ① 눌림 | 평가 칩(`rating-chips`)이 눌린 동안 `scale` `calc((var(--seed-scale-s95) + var(--seed-scale-s97)) / 2)`(= 0.96 — 설치본 SEED 칩의 눌림 크기는 `--seed-feedback-scale` 1 이라 움직임이 없고, 평가 칩은 이 앱의 가장 큰 행동이라 한 단계 더 또렷하게) · 뗀 뒤 1 로 복귀 | 줄임 `--seed-duration-pressed-scale`(= d3) · `--seed-timing-function-pressed-scale` — 6-10 「크기 줄임은 SEED 버튼 · 칩에만」의 칩 값 그대로 |
| ② 채워짐 | 눌린 칩의 면이 채워진다(선택 상태 면 · 체크 아이콘 칸 폭 열림 — 16-4 값) | **d2 100ms · `--seed-timing-function-easing`**(옛 d3 에서 한 단계 빠르게 — 눌림 반응이 100ms 안에 보이도록, 6-6) |
| ③ 이유 줄 펼침 | 16-4 그대로: 투명도 0 → 1 + 높이 펼침. **시작 = ② 끝 = 선택 확정 + d2** | 높이 **d4 200ms · `enter`** · 투명도 d4(16-4 그대로) |
| ③ 이유 칩 올라옴 | 이유 칩 하나하나가 `mo-rise-in`(아래 `--seed-dimension-x2` 에서 투명도 0 → 1)으로 **차례로** 올라온다. 칩 i(0부터, **상한 4**)의 시작 = ③ 시작 + i × **`--seed-duration-d1`**(50ms). 5번째 이후 칩은 4번째와 같이 시작 | 칩 하나 **d3 150ms · `--seed-timing-function-enter`**(= 6-3 작은 요소 · `.result-in` 클래스와 같은 값) · `animation-fill-mode: backwards`(시작 전 안 보임) |
- **전체 길이** = d2 + 4 × d1 + d3 = **450ms** 이내(선택 확정 기준). 높이 펼침(d4)과 칩 올라옴은 같은 시작에 돌지만 **움직이는 덩어리는 이유 줄 하나**다(6-11 — 칩의 올라옴은 줄 안의 투명도 순차이고 줄의 위치는 높이 펼침 하나가 정한다). 평가를 **바꿀 때**(좋음 → 별로)와 **풀 때**는 16-4 의 크로스페이드 · 접힘이 그대로이고 **순차 올라옴은 처음 펼칠 때(평가 없음 → 있음)만** 쓴다.
- **움직임 줄이기(6-14)**: 눌림 크기 줄임 끔(`scale` 1 유지) · 올라옴의 이동 끔 · **순차 시작 간격 0**(칩 전체가 함께) · 이유 줄 높이 즉시 · 투명도만 **d2** · 채워짐(색)은 즉시. 눌림 ↔ 채워짐 ↔ 펼침의 순서(②가 먼저)는 유지한다(동작 보조).
- 구현 방법: `scale` 은 기존 `.seed-chip__root.…:active` 규칙 가까이에서 평가 칩에만 덮는다(전역 칩은 바꾸지 않는다) · 순차는 칩에 `animation-delay: calc(var(--seed-duration-d1) * i)`(i 는 상한 4 로 자른 인덱스 — 로컬 CSS 변수가 막히면 칩 순서별 `:nth-child` 선택자) · 이유 줄 시작 지연은 `transition-delay` 가 아니라 펼침 클래스를 붙이는 시점 한 곳(d2 뒤)에서 정한다.

### 25-5. M-05 지도 로딩 뼈대 `map-skeleton` (law:도허티 임계 · usability:반응성)
`map.loading`(기존 상태 · 주 행동 none)의 회색 바탕 + 돌아가는 아이콘을 **지도 결 뼈대 + 흐린 핀 자리**로 바꾼다. 새 상태 · 새 겹침 없음. 부품은 기존 `MapCanvas` 의 새 변형 `skeleton`(등록부에 명세를 더했다).
| 항목 | 값 |
|---|---|
| 바탕 | 지도 칸과 같은 크기 — 면 `--seed-color-bg-neutral-weak`(처음부터 서 있고 깜빡이지 않는다 · 6-6 「자리를 먼저 깐다」) |
| 지도 결 | ① 격자 선 가로 · 세로 모두 1px `--seed-color-stroke-neutral-muted`, 간격 `--seed-dimension-x16`(= 반복 그라디언트 한 칸) ② **큰 길 두 줄** — 폭 `--seed-dimension-x3`, 면 `--seed-color-bg-layer-default`(종이색 길): 가로 한 줄은 칸 높이의 `calc(100% * 0.4)` 위치 · 세로 한 줄은 칸 폭의 `calc(100% * 0.6)` 위치 · 둘은 직선(기울임 없음) ③ 그 밖의 그림 · 글자 없음 |
| 흐린 핀 자리 | **5개** · 낱개 핀 지름 단계와 같은 크기(x6 ×3 · x7 ×1 · x8 ×1) · 면 `--seed-color-bg-neutral-weak-pressed` · 종이 고리 `--seed-dimension-x0_5`(`--seed-color-bg-layer-default`) · 그림자 없음 · **글 · 숫자 · 꼬리표 없음** · 장식(`aria-hidden` · `pointer-events: none`) |
| 배치 (칸 폭 · 높이 대비 중심 비율, 고정 — 실제 식당 위치를 흉내 내지 않는다) | ① (`calc(100% * 0.22)`, `calc(100% * 0.28)`) x7 ② (0.64, 0.22) x6 ③ (0.47, 0.47) x8 ④ (0.30, 0.66) x6 ⑤ (0.75, 0.62) x6. 서로 중심 거리 ≥ x16 · 카카오 로고 띠(아래 x8) · 현재 위치 버튼 자리(오른쪽 아래 x10 위) · 모든 식당 보기 버튼 자리(아래 가운데 x10 위 · 25-6)와 겹치지 않는다(가장 아래 핀 중심은 칸 아래에서 칸 높이의 34% 위) |
| 도는 표시 | 기존 `map-loading`(`ProgressCircle`) · 「불러오는 중」 글(`loading-text`)은 그대로 칸 가운데에 뼈대 **위층**으로 둔다(대기를 알리는 것은 이 둘이다 — 뼈대는 모양만) |
| 보이기 전 기다림 · 최소 표시 | 6-6 그대로 — 뼈대 결 · 핀 자리는 **d4(200ms) 넘게 기다릴 때만** 투명도 d3 로 나타나고(그 안에 지도가 오면 보이지 않는다) 한 번 보이면 **d6(300ms)** 이상 머문다. 면(바탕)은 처음부터 선다 |
| 타일이 뜰 때 | 지도 객체가 만들어지고 **첫 타일이 그려지면(SDK `tilesloaded`)** 뼈대(결 · 핀 자리 · 도는 표시)가 투명도 1 → 0 **`--seed-duration-d3`(150ms) · `--seed-timing-function-easing`** 으로 사라지며 아래 지도가 드러난다(6-6 「뼈대 → 본문」과 같은 값 · 크로스페이드). 끝나면 `visibility: hidden`(눌림 · 읽기 제외). 이 순간 낱개 핀 · 묶음 핀은 즉시 서고(19-3 「나타남 모션 없음」) 뼈대 페이드 d3 동안 그 위에 겹쳐 보인다 |
| 움직임 줄이기 | **바로 바뀐다**(페이드 없음 — 계약 「움직임 줄이기면 바로 바뀐다」. 6-14 의 투명도 d2 유지 항목의 예외: 이 교체는 내용 도착이 아니라 같은 자리 덮개 치우기라 d2 도 두지 않는다). 뼈대에는 반복 움직임이 없다 |
| 오류 길 | SDK 를 못 불러오는 error 로 가는 길(pc-112 · 19-1 10초)은 그대로 — 뼈대는 error 로 바뀔 때 투명도 d3 로 사라지지 않고 error 화면이 대신 선다(화면 교체 6-4 ③) |

### 25-6. F-02 「모든 식당 보기」 버튼 `show-all-places` (usability:예측가능성 · law:선택적 주의)
| 항목 | 값 |
|---|---|
| 부품 | SEED `ActionButton variant=neutralWeak size=small layout=withText`(글자만 · 아이콘 없음) · 면 `--seed-color-bg-layer-floating`(지도 위에서 읽히게 — `current-location-button` 과 **같은 면 · 같은 그림자 `--seed-shadow-s2`**) · 모서리 SEED 기본 · 글자 `--seed-color-fg-neutral`. 눌림 영역 높이 `--seed-dimension-x12`(투명 패딩 · 13-6) · 가로 ≥ `--seed-dimension-x12` |
| 고정 자리 | **지도 칸 아래 가운데**: 가로 가운데(칸 가운데 ±1) · **세로 가운데선 = `current-location-button` 가운데선**(±1 — 두 눌림 상자의 아래 끝을 같게 지도 칸 아래 끝에서 `--seed-dimension-x10` 위에 둔다, 19-2) · 카카오 로고 · 저작권 띠(아래 `--seed-dimension-x8`)를 가리지 않는다. 오른쪽 아래 `current-location-button` · 아래 `unplaced-bar`(지도 칸 아래에 따로 선다)와 **눌림 상자끼리 겹치지 않는다**(가로 거리 ≥ `--seed-dimension-x4`) — 두 요소를 밀지 않고 이 버튼이 서고 사라져도 그 둘의 자리는 바뀌지 않는다. 왜 아래 가운데인가: 위쪽은 첫 범위에서 꼬리표 두 줄이 지도 윗면 가까이에 서고(위 여백 x16), 왼쪽 아래는 카카오 로고 띠와 좌표 없는 식당 줄에 가깝다 · 흩어진 첫 범위는 최근 방문 핀이 가운데에 서 가운데 아래가 가장 비어 있다 |
| 겹침 순서 | 19-2 의 「현재 위치 버튼」과 같은 층(지도 · 점 · 핀 · 묶음 · 선택 핀 · 대상 말풍선 **위** · 시트 · 토스트 · 창 **아래**). 시트가 지도 아래쪽을 덮는 동안은 시트에 가려진다 |
| 서는 때 · 사라지는 때 | 계약(F-02): 지금 화면에 핀이 다 보이지 않을 때만 서고, **지도 움직임이 멈춘 뒤 한 번 판정**한다(끄는 동안 깜빡임 없음). 누르면 모든 핀이 보이게 맞춘다(첫 범위 여백 19-1 그대로) |
| 나타남 | 투명도 0 → 1 + 아래 `--seed-dimension-x1` 에서 올라옴(`mo-rise-in-x1`) · **d3 150ms · `--seed-timing-function-enter`**(6-3 작은 요소) |
| 사라짐 | 투명도 1 → 0 만(이동 없음) · **d2 100ms · `--seed-timing-function-exit`**(닫힘이 열림보다 빠르다) · 끝나면 `visibility: hidden`(눌림 · 읽기 제외) · 사라지는 d2 + d1 동안 누름 받지 않음 |
| 움직임 줄이기 | 올라옴 이동 끔 · 투명도만 **d2**(6-14) |
| 첫 범위 · 흩어짐 기준 값 | **흩어짐 = 핀이 있는 식당 전체를 한 화면에 맞춘 결과의 지도 수준이 7 이상**(화면 폭 약 6km 이상 — 한 동네 · 구를 넘는 범위. 카카오 수준 숫자가 클수록 축소). 흩어지면 **가장 최근 방문한 식당**(핀이 있는 식당 중 가장 최근)을 가운데 **지도 수준 3**(19-1 「한 점」 값과 같음)로 연다. 수준 6 이하(삼청동 픽스처)는 지금처럼 전체. `llm-inferred` — 사용자 확인(visual-spec `uncataloged` pending) |
- 「핀이 다 보인다」 = 지도에 핀이 있는 식당 전부가 지도 칸 안(왼쪽 · 위 · 오른쪽 · 아래 여백 안, 19-1)에 있다 — 좌표 없는 식당은 세지 않는다. 구현 상수 한 곳(19-1 표 옆)에 둔다.

### 25-7. U-07 검색 empty — 다른 말로 다시 찾는 길 (pyramid-2 · usability:오류회복성 · law:힉스의 법칙)
`search.empty` · `search.empty-no-suggestions`(새). 주 버튼 「검색어 지우기」(`clear-query` · 하단 고정 바)를 **지운다** — 하단 바 · 바 페이드 · 주 버튼 자리가 이 두 상태에는 없다(채운 버튼 없음).
| 항목 | 값 |
|---|---|
| 짜임(위 → 아래) | 안내 묶음(그림 → 제목 `t5Bold` → 본문 `t4Regular` muted — 13-12 빈 상태 짜임 그대로, **가운데 정렬**) → 최근 검색어 구역(`empty-recent-section`) → 자주 간 식당 구역(`empty-frequent-section`). 구역은 **있는 쪽만** 선다 |
| 안내 묶음 크기 | 제안(구역)이 하나라도 있으면 그림을 `compact`(폭 `--seed-dimension-x16` × 2.5)로 줄이고 안내 묶음을 **위에서부터**(세로 가운데 아님) 쌓는다 — 위 여백 `--seed-dimension-x8`. 360×800 에서 두 구역이 모두 서도 스크롤 없이 마지막 줄까지 들어오게 한다(25-9 ⓘ). 제안이 없으면(empty-no-suggestions) 지금의 빈 상태 짜임 그대로(그림 크기 · 세로 가운데 · 하단 바 없음) |
| 안내 묶음 ↔ 첫 구역 | `--seed-dimension-x8`(구역 사이 x12 보다 좁게 — 안내와 길이 한 덩어리로 읽힘 · law:근접의 법칙) |
| 구역 머리 | `Text t4Bold` `--seed-color-fg-neutral`(default 의 `recent-title` · `recent-visit-title` 과 같은 단계 — 안내 제목 `t5Bold` 보다 한 단계 아래 = 위계 제목 > 구역 머리). 왼쪽 시작 = 화면 좌우 여백선(`--seed-dimension-spacing-x-global-gutter`). 머리 ↔ 내용 `--seed-dimension-x3`. 구역 사이 `--seed-dimension-x12`(ui-detail:C) |
| 최근 검색어 칩 | default 의 `recent-chip` 과 **같은 칩**(SEED `Chip variant=outlineWeak size=medium` · 같은 모양 · 같은 개수 상한 · 같은 글). **× · 모두 지우기 없음**(default 에만). 줄바꿈 간격 가로 `--seed-dimension-spacing-x-between-chips` · 세로 `--seed-dimension-x2`. 눌림 영역 칩 높이 ≥ `--seed-dimension-x12`(칩 아래 투명 패딩) · 누르면 입력칸이 그 말로 바뀌고 곧바로 다시 찾는다. 지금 입력한 말은 칩에 없다 |
| 자주 간 식당 줄 | 기존 `PlaceRow` 재사용(사진 칸 `no-photo-tile` 25-2 포함) · 도장 없음 · 총 횟수는 글자 「n번 갔어요」(23-8) · 줄 높이 `--seed-dimension-x16` 이상 · **구역 안 줄 구분선은 기본 목록과 같게**(기존 결과 줄 문법) · 최대 3곳 · 누르면 식당 상세 |
| 좌우 시작선 | 칩 · 줄 · 구역 머리 모두 같은 여백선에서 시작(안내 묶음만 가운데) |
| 눌림 · 모션 | 칩 · 줄 눌림은 6-10 · 구역이 처음 서는 순간은 본문 나타남(`d3 150ms · easing`, 6-6) |
- 근거: 채운 버튼이 다음 행동을 돕지 않았다(U-07). 입력칸 ✕ 가 지우기를 맡는다.

### 25-8. U-08 설정 — 내보내기 줄 · 구역 순서 · 확인 창 「자세히」 (pyramid-2 · law:힉스의 법칙 · law:인지 부하 · law:손실 회피)
**① 내보내기 줄 `export-row`** (옛 맨 위 꽉 찬 `brandSolid` `export-data` 버튼 · 안 `export-button` testid 를 대신한다)
| 항목 | 값 |
|---|---|
| 부품 | SEED `ListItem`(설정의 다른 목록 줄 · `location-permission-row`(12-6)와 같은 부품 · 같은 줄 높이 `min-height --seed-dimension-x16`) · 눌림 바탕 `--seed-color-bg-neutral-weak-pressed`(13-8) · 줄 전체가 눌림 영역(≥ x12) · 누르는 동작 그대로(그 자리에서 내려받고 토스트 `export-toast`) |
| 줄 안 짜임 | **앞 아이콘 + 라벨 + 한 줄 설명**: 아이콘 `svgs.download` 크기 `--seed-dimension-x6`(24 칸 · 선 아이콘) `--seed-color-fg-neutral` · 아이콘 ↔ 글 `--seed-dimension-x3` · 라벨 `Text t5Regular` `--seed-color-fg-neutral`(다른 줄 라벨과 같음) · 설명 `Text t3Regular` `--seed-color-fg-neutral-muted` 한 줄(줄 라벨 아래 `--seed-dimension-x1`) = **`export-data-body`**(무엇을 받는지). 오른쪽 chevron 없음(이동이 아니라 바로 실행하는 줄이라 › 를 쓰지 않는다 · 13-8 「눌림 표시」 구분) |
| 범위 안내 `export-scope-note` | 줄 **아래 곁글**로 둔다(줄 설명에 합치지 않음 — 설명은 「무엇」, 범위는 「몇 건 · 어디까지」로 상태마다 달라 한 줄에 못 담는다). `Text t3Regular` `--seed-color-fg-neutral-muted` · **왼쪽 정렬**(가운데 정렬 폐지) · 시작선 = 라벨 글 시작선(`calc(--seed-dimension-x6 + --seed-dimension-x3)` 안쪽) · 줄과 `--seed-dimension-x1`. 로그인 · 계정 지움 상태의 추가 곁글(`export-scope-kept-note` · `export-deleted-scope-note`)도 같은 시작선 · 같은 간격 |
| 위계 | 설정에는 **채운 버튼이 없다**(28 주 행동 모두 none — 단독 주 행동 예외 13-12 폐지). 같은 무게의 목록 화면 |
**② 구역 순서 (12-6 위에서 아래)** — 데이터 구역 `section-title` → **저장 요약**(`StorageSummary` · `local-storage-note`) → **내보내기 줄**(+ 범위 곁글) → 구분선(위 `--seed-dimension-x3`) → **모두 지우기**(`delete-all-button` ghost · 위험 글자 그대로) · 권한 구역 · 서비스 구역 · 계정 구역(12-6 · 12-2 그대로). 줄 사이 간격: 요약 ↔ 내보내기 줄 `--seed-dimension-x3`(구역 `gap`) · 줄 ↔ 곁글 `--seed-dimension-x1` · 곁글 ↔ 구분선 `--seed-dimension-x3`. **내보내기가 지우기 바로 앞**에 있는 순서는 유지한다(되돌릴 수 없는 일 앞에 백업 길 — usability:사전방지성).
**③ 확인 창 「자세히」 접힘** (`delete-all-confirm` · `delete-all-confirm-signed-in` · `delete-all-confirm-kept` · `erase-deleted-confirm` 네 창의 **첫째 확인**만. 둘째 최종 확인 · 계정 지우기 · 로그아웃 창은 바뀌지 않는다)
| 항목 | 값 |
|---|---|
| 부품 | 23-10 의 `PrivacyNote` 문법을 그대로 재사용 — 등록부 `PrivacyNote` 에 `form="dialog"` 를 더한다(새 부품 아님). 토글 `delete-detail-toggle` · 펼침 `delete-detail` · `button type=button` + `aria-expanded` + `aria-controls` · 키보드 Enter · Space · 창이 열릴 때마다 **접힌 채** |
| 짜임(위 → 아래) | 창 제목 → **결과 한 줄**(`Text t4Regular` `--seed-color-fg-neutral` — 무엇이 지워지고 **되돌릴 수 없다**까지 한 덩어리, 두 줄까지 · 계약 pc-188 의 접힌 한 줄 내용) → 토글 줄 → (펼침 `delete-detail`) → **「먼저 기록 내보내기」**(`export-before-delete` — 접히지 않는 자리) → 안내 → 하단 두 버튼(13-1). 결과 한 줄 ↔ 토글 줄 간격 0(토글 줄 자체가 높이를 가짐) |
| 토글 줄 | **한 줄 요약 옆이 아니라 요약 아래 왼쪽**(창 폭이 좁아 요약이 두 줄이면 23-10 의 「같은 줄 오른쪽 끝」이 성립하지 않는다 — 23-10 문법은 글 · chevron · 눌림 · aria 가 같고 자리만 다름). 글자 「자세히」 `Text t3Regular` `--seed-color-fg-neutral-muted`(종이 위 5.7:1) + chevron `--seed-color-fg-neutral-subtle`(접힘 ▾ · 펼침 ▴) · 밑줄 없음 · `nowrap`. 줄 높이는 **`--seed-dimension-x12`**(눌림 영역 = 실제 높이 — 아래 「먼저 기록 내보내기」 눌림과 겹치지 않게 음수 여백을 쓰지 않는다) · 왼쪽 시작 = 요약 글 시작선 |
| 펼침 | `Text t3Regular` `--seed-color-fg-neutral`(요약보다 크지 않고 굵지 않음 · 23-10) · 문장마다 줄(13-7a) · 위 간격 `--seed-dimension-x2`. 지워지는 것 · 남는 것 · 되돌릴 수 있나의 자세한 말을 둔다(kept 의 「계정 기록은 남는다」 포함) |
| 모션 | 23-10 그대로 — 펼침: 높이 **d4 200ms · `enter`** + 글 투명도 0 → 1 **d3 `easing`** / 접힘: 글 투명도 **d2** → 높이 **d4 `exit`** · chevron 180° **d4 `enter`**. 움직임 줄이기: 높이 · chevron 즉시 + 투명도 d2(6-14). 창은 가운데 고정이라 펼치면 위 · 아래로 반씩 늘어난다 — **토글이 버튼 위에 있고 펼침은 버튼을 아래로 밀어 손가락에서 멀어지게** 한다(되돌릴 수 없는 일 쪽으로 가까워지지 않음 · 안전 방향) |
| 요약 줄 규칙 | 접힌 한 줄에 꼭 들어가는 것 — signed-in: 계정 기록 지워짐 · **다른 기기에서도 사라짐** · 되돌릴 수 없음 / default · kept: 이 기기의 로그인 전 기록 지워짐 · 되돌릴 수 없음 / erase-deleted: 지워진 계정의 이 기기 기록 지워짐 · 되돌릴 수 없음(계약). 문구는 content 몫 |
| 눌림 · 읽기 | 토글 눌림 가로 · 세로 ≥ `--seed-dimension-x12` · 펼침 칸 `aria-live` 없음(사용자가 눌러 연 것) |
| 효과 | 4~6줄 설명이 결과 한 줄 + 토글 줄(≈ x12)로 줄어 창이 짧아진다(25-9 ⓙ) |

### 25-9. 측정 기준 (measure 가능 · 구현 뒤 `design/04-build/evidence/` · 390×844 · 360×800 두 폭)
ⓐ **D-01**: `visit-stamp` 크기 = 홈 카드 도장과 같음(원 지름 48 · 「번째」 줄 포함 높이 같음) · 도장 오른쪽 끝 ↔ 오른쪽 여백선 ≥ x1 · 원 윗면 ↔ 이름 첫 줄 상자 윗면 차 ≤ x1 · 원 가운데선이 이름 첫 줄 가운데선 ~ 일시 줄 가운데선 사이(한 줄 이름) · 이름 열과 도장 사이 가로 간격 ≥ x3(긴 이름에서도 글자가 도장에 닿지 않음) · 두 줄 이름에서 도장 y 가 한 줄 이름과 같음 · 같은 화면 도장 수 = 1(이력 줄 0 · 이력 줄 `nth` 는 글자) · first-saved 도장 수 1 · 옛 `nth-badge` · 「첫 기록」 그림 없음 · 식당 없는 방문 도장 0.
ⓑ **D-02**: 모든 자리의 칸 바탕 토큰 일치(`--seed-color-bg-neutral-weak`) · 그림 폭 ÷ 칸 폭 = 0.5 ±0.02(정사각 칸 x12 · x14) · 큰 칸 그림 폭 = x16 · 그림 가운데 오프셋 ≤ 1 · 사진 있는 줄과 같은 칸 크기 · 모서리 · 칸 안 글자 0 · 그릇 파일 한 가지(네트워크 · 렌더에서 `-noodle` · `-soup` · `-meat` 요청 0).
ⓒ **D-03**: 묶음 알약 높이 = x8 · 가로 ÷ 세로 ≥ 1.5 · 가로 ≤ x16 · 글 ↔ 면 대비 ≥ 7:1 · 알약 면 ↔ 지도 타일 ≥ 3:1 · 낱개 점 안 글 0 · 점 지름이 방문 수 단계와 같음(x6 · x7 · x8 · x10) · 꼬리표 두 줄 `pin-visits` 글자 ↔ 면 대비 ≥ 4.5:1 · 꼬리표 ↔ 점 간격 ≤ x1(+ 고리) · 꼬리표가 자기 점에 가장 가깝고(거리 < 이웃 점 거리) 이웃 꼬리표와 면이 닿지 않음 · 겹침일 때 이름 줄이 먼저 숨고 `pin-visits` 줄이 남음 · 눌림 영역끼리 겹침 0(19-1 — 알약 가로가 길어져 이 값이 깨지면 구현이 값을 바꾸지 말고 보고).
ⓓ **두 핀 구분**: 같은 지도 캡처에서 묶음 면 ↔ 낱개 점 면 **색차 ΔE ≥ 40**(먹 ↔ 브랜드) · 회색조 휘도 대비 ≥ 2.5:1 · 모양 가로 ÷ 세로(알약 ≥ 1.5 · 점 1.0 ±0.05) · 글(알약 「곳」 포함 · 점 안 글 없음). 세 축 중 둘 이상이 달라야 한다.
ⓔ **M-01**: 평가 칩 눌림 중 `scale` ≈ 0.96(±0.005) · 눌림 → 채워짐 순서와 채워짐 100ms · 이유 칩 시작 간격 50ms(i = 0~4) · 5번째 이후 칩이 4번째와 같은 시각 · 전체 ≤ 450ms · 평가를 바꿀 때 순차 올라옴 없음 · 움직임 줄이기에서 `scale` 1 · 이동 0 · 간격 0(칩 동시) · 투명도 d2.
ⓕ **M-05**: 뼈대 핀 자리 5개 · 지름 x6 ×3 · x7 · x8 · 글 0 · `aria-hidden` · 눌림 0 · 핀 자리가 카카오 로고 띠(아래 x8) · 현재 위치 · 모든 식당 보기 버튼 상자와 겹침 0 · 핀 자리 면 ↔ 칸 바탕 대비 1.05~1.5:1(**흐림**: 눈에 띄되 정보로 읽히지 않음) · 뼈대 보이기 전 기다림 200ms · 최소 표시 300ms · 타일 후 페이드 150ms · 움직임 줄이기 즉시 · 도는 표시가 뼈대 위층.
ⓖ **F-02**: 버튼 가로 가운데 = 칸 가운데 ±1 · 세로 가운데선 = 현재 위치 버튼 가운데선 ±1 · 눌림 상자 ≥ 48 · `current-location-button` · `unplaced-bar` 와 눌림 상자 간격 ≥ x4 · 서고 사라질 때 두 요소 y · x 변화 0 · 로고 띠 가림 0 · 나타남 150ms(올라옴 x1) · 사라짐 100ms · 지도를 끄는 동안 서고 사라짐 횟수 0 · 흩어짐 픽스처(서울 4 + 경북 1)에서 서 있고 삼청동 픽스처에서 없음.
ⓗ **U-07**: empty 에 하단 고정 바 · `clear-query` 0 · 구역 머리 `t4Bold` · 안내 제목 `t5Bold` · 안내 ↔ 첫 구역 x8 · 구역 사이 x12 · 머리 ↔ 내용 x3 · 칩 · 줄 · 머리 왼쪽 x 같음(여백선) · 칩 눌림 높이 ≥ 48 · 줄 높이 ≥ 64 · 칩에 × 없음 · empty-no-suggestions 에 구역 0 · 도장 0 · 자주 간 식당 ≤ 3.
ⓘ **360×800 한 화면**: search.empty(두 구역 모두 · 칩 두 줄 · 식당 3곳)의 마지막 줄 아랫면 ≤ 화면 아래 − `--seed-dimension-spacing-y-screen-bottom` · 안 들어오면 칩 줄 수가 아니라 안내 그림을 더 줄이지 말고 **보고**한다(그림 `compact` 보다 작게 하지 않음).
ⓙ **U-08**: 설정 default · signed-in 등 7상태에 채운 `brandSolid` 0 · `export-row` 높이 ≥ 64 · 아이콘 칸 24 · 라벨 가운데선 줄 가운데 · 곁글 시작선 = 라벨 시작선 ±1 · 곁글 가운데 정렬 아님 · 지우기 위에 내보내기가 있음 · 첫째 확인 창 4종 높이가 옛 값보다 낮음(접힘 상태) · 토글 눌림 ≥ 48 · 토글 ↔ `export-before-delete` 눌림 상자 겹침 0 · 펼침 후 하단 두 버튼이 화면 안(스크롤 없이 닿음) · 접힌 한 줄에 「되돌릴 수 없」 취지 글이 있음(문구 키 확인) · 움직임 줄이기에서 높이 즉시.

### 25-10. 구현 필요 · 사용자 확인 · 변경 기록 (rules-builder 2026-12-06)
- **구현 필요(prototype-builder)**: ① `visit-detail/Reader.tsx` 이름 묶음 2열 + `visit-stamp`(SealStamp) · `nth-badge` 삭제 · 이력 줄 `nthAsText` 전부(`sealIds` 삭제) · first-saved 「첫 기록」 그림 삭제 ② `PhotoSlot` `Empty` 를 25-2 로(`category` 갈래 · `showReason` 글자 삭제) · `VisitCard` · `PlaceRow` · place-detail 큰 칸 ③ `ClusterPin` 알약(지름 3단계 삭제) · `PinMarker` 점 안 숫자 삭제 + 꼬리표 `map-pin-tag` 두 줄(`pin-visits`) · 겹침 처리 2단계 ④ 평가 칩 `scale` · 순차 올라옴(`mo-rise-in` + `animation-delay`) · 이유 줄 시작 지연 ⑤ `MapCanvas` 변형 `skeleton` · `tilesloaded` 페이드 ⑥ `show-all-places` · 흩어짐 판정(수준 7) · `?state=scattered` 픽스처 · routes.json ⑦ search `empty` · `empty-no-suggestions` · msw `frequentPlaces` ⑧ settings `export-row` · 곁글 정렬 · `PrivacyNote form="dialog"` · routes.json 의 `export-button` → `export-row`. 모두 시안 코드 없음(기존 화면 확장).
- **ux-writer 에게**: 「n곳」 키 · `pin-visits` 「n번 갔어요」 꼴 · 최근 검색어 · 자주 간 식당 구역 머리 · empty 안내 · `export-row` 라벨 · `export-data-body` 줄 설명 · 확인 창 결과 한 줄 · 「자세히」 토글 · 평가 칩 모션은 문구 없음. 키는 content.json 에 반영됨(삭제: `search.empty.clear-query` · visit-detail `nth-badge` · `nth-first` · `common.photo.unreadable` · `photo-unreadable` / 새: `common.nth.ordinal` · `common.nth.first` · `common.photo.none-label` · `map.default.cluster-pill` · `show-all-places` · `search.empty-recent-*` · `empty-frequent-*` · settings `*-summary` · `delete-detail-toggle`).
- **사용자 확인(visual-spec `uncataloged`, status pending)**: ① 채워짐 120ms → d2 100ms(6장에 120 없음) · 평가 칩 눌림 0.96(= s95 · s97 평균) ② 사진 없음 칸의 그릇 그림(기존 `-default` 한 장, 먹 선 — 더 조용한 선 아이콘 `svgs.image` 안도 있음) · 그림 폭 1/2 · 상한 x16 ③ 묶음 알약 높이 x8 · 지름 3단계 폐지 · 알약 가로 상한 x16 ④ 낱개 핀 모든 점에 두 줄 꼬리표(옛 선택 · 2회 이상만) ⑤ 지도 뼈대 격자 · 큰 길 · 핀 자리 5개 · 지도 뼈대 움직임 줄이기 즉시(6-14 예외) ⑥ 「모든 식당 보기」 아래 가운데 자리 · 흩어짐 수준 7 · 첫 범위 수준 3 ⑦ 설정 내보내기 줄 위계 · 곁글 시작선 ⑧ 확인 창 토글 줄 자리(요약 아래) · 높이 x12.
- **수치 확인이 어긋나면**: 알약 가로가 19-1 재합침 거리 x14 에서 눌림 겹침을 만들면(「99+곳」 같은 큰 묶음 이웃) 구현이 값을 바꾸지 말고 보고한다. 지도 위 첫 범위 위 여백 x16 에서 꼬리표 두 줄이 지도 윗면을 넘으면 19-1 의 위 여백만 `--seed-dimension-x16` 에서 늘리는 별도 재승인이 필요하다(여기서는 바꾸지 않았다).
- **이번에 하지 않은 것**: U-06 · qo-07(문구 다듬기는 ux-writer — 문구를 그대로 두려면 24-5 에 2쪽 본문 예외 한 줄이 필요하다는 계약의 선택지는 아직 열려 있음) · register-confirm `find-place-empty` 지우기 단추(pc-193 다음 묶음).
- 변경 파일: design-rules.md(25절 · 4-1 도장 줄 한 줄 · 334행 한 줄) · seed-map.json(visit-detail · search · settings · map · nearby · place-detail · home 요소, 새 상태 `search.empty-no-suggestions` · `map.scattered`) · custom-registry.json(PhotoSlot · SealStamp · ClusterPin · PinMarker · MapCanvas · PrivacyNote 변경) · visual-spec.json(7화면) · seed-inventory.md(눌림 크기 토큰 한 줄).

## 26. QA 2026-12-05 묶음 C(정리 끝 · 도장 순간) + 작은 정리 L 규칙 (rules-builder 2026-12-06 · G2 2026-12-06T13:17:52 · 계약 screens.json · flows.md 「묶음 C · F1-d · F1-e · 도장 쿵 1회 기준 · 다음 담당에게 넘김」 · ux-precheck 회차 41 · 42 · review.json qd-01 · qd-02 · qd-06 · 방향 A 확정이라 시안 없음, 기존 화면 확장)
> 범위: scan.done 계열 6상태(done · done-first-saved · done-first-saved-revisit · done-one · done-no-revisit · done-all-unmatched · done-expanded) · scan.default · map.all-shown · search.empty · map.loading · settings 확인 창 「자세히」 펼침(겹침 4종). **이 절이 겹치는 값을 이긴다**: 4-1 · 7 의 도장 개수 · 6-11 · 6-12 의 「스캔 완료 도장」 행 · 12-2 의 `scan-all-button` 자리 · 13-12 의 「사진첩 정리 완료 띠」(썸네일 띠 · Q-042) · 14-2 5행 · 19행 중 scan · 25-2 의 사진 없음 칸(재사용, 값 변경 없음) · 25-5 의 흐린 핀 ③ · 25-7 의 위 여백 · 간격 · 25-8 ③ 의 펼침 값 중 겹치는 줄. **새 SEED 토큰 없음** — 모든 값은 기존 토큰 이름이거나 `calc()`. 새 Custom 하나(`FoundVisitCard`, 등록부). **새 수치마다 26-12 에 측정 기준을 붙였다.** 용어: x1 = 4 · x2 = 8 · x3 = 12 · x4 = 16 · x6 = 24 · x8 = 32 · x12 = 48 · x13 = 52 · x16 = 64 (px, 설치본 `--seed-dimension-*`).

### 26-1. 정리 끝 화면의 도장 — 한 화면에 합계 1 (M-02 · pc-197 · usability:일관성 · law:피크엔드 법칙 · law:선택적 주의)
정리 끝 화면의 도장은 **위쪽 결과 그림(`done-illustration`)의 도장 자리 하나뿐**이다. 카드에는 도장이 없고(`visit-stamp` 삭제) 글자 「n번째」만 있다. 도장 합계 = **1**(다시 간 기록이 없으면 0 — 아래 표).
| 항목 | 값 |
|---|---|
| 도장 모양 | **글자 없는 인주**(인장 무늬만) — 기존 `seal-a.svg` 와 같은 이중 링 질감(테 `--op-brand` · 바탕 `--op-brand-weak-pressed`) + 가운데 인장 무늬, **글자 · 숫자 · 「번째」 없음**. 기울기 −6°(`SealStamp` 와 같음). 이유: 「n번째」 · 「처음」 같은 말은 도장이 한 방문에 대한 것으로 읽히게 하는데 이 도장은 「이번 정리」를 대표한다(flows 「대표 도장」). 말은 옆 글자가 한다 |
| 그림 · 도장 자리 | `done-illustration` = `ImageFrame`(면 `--seed-color-bg-neutral-weak`) · 그림 = 바탕 `illustrations/scan-done-book-blank.svg`(오른쪽 쪽 글줄 없음) + **`SealStamp` 계열 인라인 인장**(글자 없음 · 원 r26 · 테 2.5 · 안쪽 링 · 그릇 · 체크 · −6°)을 겹친다 — `scan-done-book-stamped.svg` 는 쓰지 않는다(쿵 시작 시각을 코드가 쥐려고 · qc-09). 그림 칸 가로 전폭(gutter 안) · **높이 `calc(--seed-dimension-x16 * 2.5)`**(= 160, scan.default 그림 칸과 같은 값) · 그림은 `object-fit: contain` 가운데. 도장 원 지름은 그림 칸 높이의 0.30(회전 전 원 지름 기준 — −6° 외곽 상자 ≈ 52.7 로 재지 않는다 · qc-13 · ≈ `--seed-dimension-x12`, 48) |
| 도장 점 없는 변형 | 다시 간 기록이 0 인 상태(`done-one` · `done-no-revisit` · `done-all-unmatched`)는 **도장 점이 없는 그림 `illustrations/scan-done-book.svg`**(같은 기록장 · 같은 크기 · 같은 색 · 오른쪽 쪽은 글자 줄 3줄만). 도장 점이 없으니 연출도 없다 |
| 「다시 간 식당 n곳」 `revisit-count` | 결과 제목 · 상세(`result-summary` · `result-detail`) **아래** 한 줄: `Text t5Bold` `--seed-color-fg-neutral` · 왼쪽 정렬(제목과 같은 시작선 = gutter) · 위 `--seed-dimension-x3` · `tnum`(숫자) · `keep-all` · 한 줄(360 에서 넘치면 낱말 단위로만 줄바꿈). n = 이번 정리의 새 방문 중 그 식당 n번째 2 이상인 방문이 속한 식당 수(flows). 다시 간 기록이 0 이면 줄이 없다. 눌리지 않는다(눌림 면 · 테두리 · chevron 없음 — ui-detail:H) |
| 줄 ↔ 도장 관계 | 줄은 결과 머리 묶음(그림 → 제목 → 상세 → 이 줄)의 끝에 서서 바로 아래 카드 목록으로 이어진다. 도장은 줄이 말하는 「다시 간」의 그림 표시다 — 도장 · 줄은 함께 서고 함께 없다(done-first-saved 의 첫 기록 도장은 아래) |
| 합계 표 | `done` · `done-expanded`: 1 · `done-first-saved-revisit`: **1**(대표 도장만 · 「첫 기록」 도장 없음 — 안내 글 `first-save-note` 만) · `done-first-saved`(다시 간 0): **1**(「첫 기록」 도장 하나 — 같은 그림 자리 · 같은 글자 없는 인장 · 이 상태에는 `revisit-count` 없음) · `done-one` · `done-no-revisit` · `done-all-unmatched`: 0 · **첫 정리 + 모두 식당 미정(상태 키 `done-all-unmatched` · `firstSaved`)**: **1** — 「첫 기록」 도장 1 · 도장 있는 그림(`scan-done-book-blank`) · `first-save-note` 상자(코드 `Done.tsx` 의 stamped = 다시 간 식당 있음 \|\| firstSaved). 새 상태가 아니라 캡처로 열지 않는 조합이다 |
| 첫 기록 도장 | 14-2 19행의 `visit-detail-first-saved-first-record-stamp.svg`(「첫」 글자)는 scan 에서 쓰지 않는다 — 글자 없는 같은 인장 무늬가 그림 자리에 선다(방문 상세 first-saved 는 25-1 로 이미 정리) |
- **4-1 · 7 개정**: 「도장은 한 화면 1~2곳」은 그대로이고, scan 정리 끝 화면은 **합계 1 이하**다. 목록 카드(`found-card`)에는 도장을 붙이지 않는다 — 7절 「행/셀마다 도장을 붙이지 않는다」와 같다(같은 정보를 도장과 글자로 두 번 강조하지 않음).
- **근거**: 방문마다 도장이 서면 한 화면에 도장이 n개로 늘고 「쿵」이 연달아 옅어진다(pc-197). 대표 하나가 피크엔드의 끝 장면을 맡는다.

### 26-2. 찾은 방문 카드 목록 `found-list` · `found-card` (U-04 · usability:변화제시성 · law:근접의 법칙 · ui-detail:A · B · H)
옛 썸네일 띠(`found-thumbs` · `thumb-more`(content 키 삭제됨 · qc-08) · 13-12 「사진첩 정리 완료 띠」)를 대신한다. 새 Custom `FoundVisitCard`(등록부).
| 항목 | 값 |
|---|---|
| 목록 | `found-list`(`ul`) — 결과 머리 묶음 아래 `--seed-dimension-x12`(ui-detail:C 섹션 간격). 카드 사이 구분선 1px `--seed-color-stroke-neutral-muted`(**카드 사이에만** · 맨 위 · 맨 아래 없음 · 좌우 = gutter 선). 개수: 5건 이하 모두 · 6건 이상 4줄 + `show-all-found`. 최근 날짜 순 |
| 카드 틀 | 한 줄 격자 `[사진 x12] [글 minmax(0, 1fr)] [n번째 auto]` · 열 사이 `--seed-dimension-x3` · 세로 가운데 정렬 · 위아래 안쪽 `--seed-dimension-x2` · **최소 높이 `--seed-dimension-x16`**(64 = 사진 48 + 16) · 왼쪽 끝(사진) · 오른쪽 끝(「n번째」)은 모두 `--seed-dimension-spacing-x-global-gutter` 선 |
| 작은 사진 | `PhotoSlot` **`--seed-dimension-x12`(48) 정사각 · 모서리 `--seed-radius-r1`**(25-2 첫 행 — 기록함 카드와 같은 자리). **사진 없음 = 25-2 `no-photo-tile` 그대로**(바탕 `--seed-color-bg-neutral-weak` · 그릇 한 가지 · 그림 폭 `--seed-dimension-x6` · 보이는 글 없음 · 읽기 이름 `common.photo.none-label`). 새 그림 · 새 값 없음 |
| 식당 이름 | `Text t5Bold` `--seed-color-fg-neutral` · 낱말 단위 `keep-all` · **두 줄까지**(같은 이름 지점의 끝말 「본점 별관」이 잘리지 않게 — VisitCard 와 같은 이유 · 넘으면 말줄임) · 위계 1 |
| 식당 미정 | 이름 자리에 「식당 미정」을 `Text t5Regular` `--seed-color-fg-neutral-muted`(VisitCard `undecided` 와 같은 흐린 안내 · 꼬리표 Badge 없음 — 「식당 미정 n건」 줄이 설명한다). 누르면 식당 빈 방문 상세 |
| 날짜 | `Text t3Regular` `--seed-color-fg-neutral-muted` · 이름 아래 `--seed-dimension-x1` · 한 줄 `nowrap`(요일 · 시각 포함 여부는 ux-writer) · 위계 2. **연도 규칙(qc-01)**: **목록 전체를 한 형식으로 맞춘다** — 이 목록(펼침 전 · 후 전부)에 올해가 아닌 방문이 하나라도 있으면 **모든 카드**가 기존 `common.format.date-full`(「{year}년 {month}월 {day}일」)을, 모두 올해면 월 · 일(`fmtMonthDay`)을 쓴다. 한 목록에 두 형식이 섞이지 않는다(같은 식당 두 장이 붙어도 순서가 모순처럼 읽히지 않게). 카드 날짜 줄은 연도 형식에서도 **한 줄** — 글 열 ≈ 204(360) 안에 든다(「2025년 11월 12일」 약 110 · 시각 · 요일은 이 줄에 더하지 않는다). 넘치면 말줄임이 아니라 보고 |
| 「n번째」 `found-nth` | **도장이 아니라 글자**: `Text t4Bold` **`--seed-color-fg-neutral`(먹)** · `tnum` · `nowrap` · 오른쪽 열 가운데(카드 세로 가운데) · 글 열과 `--seed-dimension-x3`. 테두리 · 배경 · 기울임 · 눌림 면 없음(정보라서 조작처럼 보이지 않는다 — ui-detail:H). 그 식당 n번째가 2 이상인 방문에만 둔다(첫 방문은 열이 비고 글 열이 그만큼 넓어진다). 이력 줄의 `nthAsText`(25-1 · `t3Bold` muted)보다 한 단계 크고 진한 까닭: 카드에서는 이것이 「다시 간」을 말하는 유일한 표시다 |
| 눌림 | 카드 전체가 눌림 영역(≥ `--seed-dimension-x12`) · 눌림 바탕 `--seed-color-bg-neutral-weak-pressed`(켜짐 d1 · 복귀 d3 `easing` — 6-10) · chevron 없음(홈 카드와 같음) · 누르면 그 방문 상세 `open-found-visit` |
| 읽기 | 카드 하나 = 이름 · 날짜 · 「n번째」 한 문장(예: 「삼청동 수제비, 12월 3일, 2번째」 — 말은 ux-writer) · 사진은 장식(`aria-hidden`) 또는 읽기 이름 · 목록은 `ul` |
| 모션 | 올라옴 26-4 ② · 펼침 26-3 |
| 줄바꿈 · 폭(ui-detail:G) | 360 글 열 폭 = 328 − 48 − 12 − 「n번째」(≈ 52) − 12 ≈ 204 이상. 이름 마지막 줄이 한 글자만 남지 않게(`text-wrap: balance`) |
- 카드에 평가 칩 · 사진 수 · 메뉴 요약 · 도장을 더하지 않는다(훑어 열기 위한 목록 — 상세가 맡음).

### 26-3. 「n건 모두 보기」 `show-all-found` — 제자리 펼침 (pc-200 · pc-204 · law:도허티 임계 · usability:예측가능성)
| 항목 | 값 |
|---|---|
| 자리 · 모양 | 카드 목록 아래 `--seed-dimension-x3` · 전폭 SEED `ActionButton variant=neutralWeak size=medium layout=withText`(보조 — 하단 주 버튼 `go-home` 보다 항상 약함 · 채운 면 없음) · 눌림 높이 ≥ `--seed-dimension-x12`. 6건 이상일 때만 선다 |
| 누르면 | 화면을 옮기지 않고 **5번째 이후 카드가 같은 목록에 이어서 펼쳐진다**. 이 줄은 사라지고 접기는 없다(pc-204). 스크롤 위치는 바꾸지 않는다(손가락 아래에서 아래로 늘어난다) |
| 펼침 모션 | 추가 카드 묶음(**움직이는 덩어리 하나**, 6-11) 높이 0 → 자기 높이 **`--seed-duration-d4` 200ms · `--seed-timing-function-enter`**(6-3 「목록 펼침」) + 안 글 투명도 0 → 1 **`--seed-duration-d3` · `--seed-timing-function-easing`**(카드별 순차 없음 · 올라옴 이동 없음). 같은 시간에 이 줄이 투명도 1 → 0 **`--seed-duration-d2` · `--seed-timing-function-exit`** 로 사라지며 높이도 d4 로 닫혀 아래 요소(식당 미정 줄)가 한 번에 밀린다 |
| 초점 | 펼친 뒤 키보드 초점은 **새로 생긴 첫 카드**(5번째)로 옮긴다(눌린 버튼이 사라져서) · 화면 읽기: 「n건을 모두 펼쳤어요」를 한 번 알린다(`aria-live` polite · content 키 `screens.scan.done.expanded-announce` · 펼칠 때 1회 · `done-expanded` 주소로 열 때는 알리지 않음) |
| 되돌아올 때 | 상세에서 뒤로 · 새로고침 · 상태 `done-expanded` 주소로 열기는 **펼친 최종 모양을 처음부터 그린다** — 펼침 · 올라옴 · 도장 쿵 · 숫자 세기 모두 **재생하지 않는다**(첫 프레임부터 최종 높이 · 투명도 1). 펼침 여부는 탭 세션 저장소(flows 6) |
| 움직임 줄이기 | 높이 즉시 · 투명도만 `--seed-duration-d2`(6-14) |

### 26-4. 쿵 순서 — 6장 개정 (M-02 · pc-199 · pc-205 · law:도허티 임계 · law:피크엔드 법칙)
**정리 끝 화면(done 계열)의 순서** — 시작은 모두 앞 단계가 끝난 뒤다(겹치지 않는다).
| 순서 | 무엇 | 시작 | 시간 · 이징 |
|---|---|---|---|
| ① 숫자 세기 | loading 의 `found-count` 가 마지막 값에 닿음 → 진행 100% 머묾 → done 으로 교체 | 6-12 「진행 표시」 그대로 | 머묾 `--seed-duration-d6` + 교체 투명도 `--seed-duration-d3`(= 450ms) · done 은 센 값 그대로 고정(다시 세지 않음) |
| ② 카드 올라옴 | 카드 i(0부터, **상한 4** = 최대 5장)가 `mo-rise-in`(아래 `--seed-dimension-x2` → 0 · 투명도 0 → 1) | ① 끝 + i × `--seed-duration-d1`(50ms) | 카드 하나 **d3 150ms · `--seed-timing-function-enter`** · `animation-fill-mode: backwards`. ② 전체 ≤ 4 × 50 + 150 = **350ms** |
| ③ **대표 도장 쿵** | 그림 도장이 위 `--seed-dimension-x2` 에서 1.25배로 내려와 1배로 찍히고 번짐 1회(6-12 첫 기록 도장과 **같은 한 값** — 정리 끝 도장은 하나의 모션) | **② 끝 + `--seed-duration-d2`**(옛 d4 고정 지연을 대신한다 · 카드가 적으면 그만큼 빨리) | **d5 250ms · `--seed-timing-function-enter`**. ① 끝에서 ③ 끝까지 최대 350 + 100 + 250 = **700ms** |
| ④ 결과 토스트 | `export-note-toast` 등 | ③ 끝 + 약 100ms | 6-11 ⑥ 그대로(토스트가 우선이면 도장은 정지) |
- **대표 쿵 1회**: 정리 1회당 한 번 — 정리 단위 「아직 안 찍음」 표시를 정리가 끝날 때 하나 두고(다시 간 식당 1곳 이상 · 또는 done-first-saved 의 첫 기록 도장) **도장이 처음 보이는 순간** 소비한다. 카드를 보든 안 보든 · 「모두 보기」를 펴든 안 펴든 이 하나만이 기준이다. **숫자 세기가 끝나기 전(loading)에는 찍지 않는다** — ③ 은 ① 끝 이후에만 시작한다.
- **줄임 모션(6-14)**: ② · ③ 없이 **최종 모양이 바로 나타난다**(카드 투명도 1 · 도장 찍힌 모습 · 번짐 없음) · 표시는 같이 지운다 · 순서(숫자 → 카드 → 도장)는 DOM 순서로 유지.
- **복귀 · 주소 · 새로고침**: ③ 은 이미 소비됐거나 주소로 연 경우 재생하지 않고 찍힌 모양이다(26-3).
- 6-11 에 ⑩ 로 더한다: 정리 끝 = ① 숫자 → ② 카드 올라옴 → ③ 대표 쿵 → ④ 토스트. 6-12 의 「스캔 완료 도장」 행의 「지연 d4 200ms」는 이 절의 「② 끝 + d2」가 대신한다.

### 26-5. 방문 상세의 도장 쿵 `visit-stamp` — 대표보다 작고 짧게 (F1-e · M-02 · law:피크엔드 법칙)
카드를 연달아 열 때마다 큰 쿵이 반복되면 인상이 옅어진다 — 방문 쿵은 **대표 쿵의 약 40% 무게**다.
| 항목 | 대표 쿵(26-4 ③) | 방문 쿵(이 행) |
|---|---|---|
| 시작 크기 | 1.25배 | **1.1배** |
| 내려오는 거리 | 위 `--seed-dimension-x2` | **위 `--seed-dimension-x1`** |
| 시간 · 이징 | **d5 250ms** · `enter` | **`--seed-duration-d3` 150ms** · `--seed-timing-function-enter` |
| 번짐 | 1회 | **없음** |
| 투명도 | 처음부터 보임 | 0 → 1 을 같은 d3 안에서 |
| 시작 | ② 끝 + d2 | **상세 화면 전환이 끝난 직후**(전환 d5 뒤 · `visit-stamp` 가 처음 보이는 순간) |
- 서는 때: 그 방문의 n번째가 2 이상이고 방문 단위 「아직 안 찍음」 표시가 있을 때만 한 번(표시를 소비한다). 정리 · 한 장 저장이 아닌 길(기록함 · 알림 · 주소)로 연 상세는 연출 없이 찍힌 모양. 같은 방문을 다시 열어도 반복하지 않는다.
- 상세에서 결과 토스트(first-saved 의 `export-note-toast`)는 쿵 끝 + 약 100ms(6-11 ⑥).
- 줄임 모션: 쿵 없이 찍힌 모양 바로 · 표시 소비. 소리 · 진동 없음 · 입력 막힘 없음.
- 모양(크기 · 기울임 · 말)은 25-1 그대로이고 이 행은 **움직임만** 정한다.

### 26-6. scan.default — 주 버튼 맨 아래 · 「사진첩 전체 자동 정리」 보조 줄 유지 (D-04 · pc-202 · usability:일관성 · ui-detail:F)
| 항목 | 값 |
|---|---|
| 주 버튼 `start-photo-pick` | 다른 화면과 같은 **하단 고정 바**(1절 · 7절 rv-24): `ActionButton variant=brandSolid size=large`(높이 `--seed-dimension-x13`) 전폭 · 좌우 `--seed-dimension-spacing-x-global-gutter` · 바 안쪽 위 `--seed-dimension-x3` · 아래 `--seed-dimension-x4` + `--seed-dimension-spacing-y-screen-bottom` · 윗선 1px `--seed-color-stroke-neutral-muted` · 바 위 페이드 `--seed-dimension-x5`(`bottom-bar-fade`). 360×800 바 높이 80 · 본문 스크롤과 함께 움직이지 않는다 |
| 보조 줄 `scan-all-button` | **그대로 둔다**(준비중 모양 · `ListItem` · 오른쪽 끝 「준비중」 배지 · 라벨 `--seed-color-fg-neutral-muted` · 줄 최소 높이 `--seed-dimension-x12` · 줄 전체 눌림 → `app-soon-dialog`). 자리는 **본문 맨 끝**: `scan-steps` 아래 `--seed-dimension-x6` → 구분선 1px `--seed-color-stroke-neutral-muted` → `--seed-dimension-x3` → 줄. 옛 12-2 의 「주 버튼 아래」는 **주 버튼이 바로 내려가 보조 줄이 위가 된다**(주 버튼 > 보조 줄 위계는 크기 · 채움으로 지킨다 — 줄은 채움 없음 · muted) |
| 본문 아래 여백 | 본문 `padding-bottom` = 바 높이 + **`--seed-dimension-x5`(= 바 페이드 높이)** → 스크롤 끝에서도 보조 줄이 바 · 페이드에 가려지지 않는다(x3 이면 페이드가 마지막 줄을 덮는다 · qc-12). 바 페이드는 줄을 덮지 않는다 |
| 순서(위 → 아래) | 상단 바 → `scan-art`(그림 · 24-8) → `--seed-dimension-x6` → `scan-title` → `--seed-dimension-x4` → `scan-steps` → `--seed-dimension-x6` → 구분선 → x3 → `scan-all-button` → (스크롤 여백) → 하단 바 `start-photo-pick` |
| 첫 화면 | 360×800 · 390×844 모두 보조 줄 아랫면이 바 윗면 − `--seed-dimension-x3` 안에 든다(스크롤 없이). 안 들면 보고(그림 높이 160 은 24-8 값이라 여기서 줄이지 않는다) |

### 26-7. 14-2 첫 화면 크기 — done 계열 (pc-203 · law:도허티 임계 · usability:반응성)
**첫 화면 = 상단 바 아랫면 ~ 하단 바 윗면 − `--seed-dimension-x3`**(주 버튼 `go-home` 은 하단 바라 늘 첫 화면 안에 있고, 기준은 **본문이 바에 가려지지 않으면서** 앞 몇 장이 보이는 것이다).
| 항목 | 값 |
|---|---|
| 그림 칸 높이 | `calc(--seed-dimension-x16 * 2.5)` = 160 (26-1) — 360 · 390 같은 값. 위 여백 `--seed-dimension-x4`(상단 바 아래) |
| 머리 묶음 간격 | 그림 → 제목 `--seed-dimension-x4` · 제목(`result-summary` `t8Bold`) → 상세(`result-detail` `t4Regular`) `--seed-dimension-x1` · 상세 → 다시 간 줄 `--seed-dimension-x3` · 머리 묶음 → 카드 목록 `--seed-dimension-x12`(26-2) |
| 첫 화면에 드는 것 | `done` · `done-expanded` · `done-first-saved-revisit` · `done-no-revisit` · `done-all-unmatched`: **그림 + 제목 + 다시 간 줄(있으면) + 카드 첫 2줄 전체**(`done-one` 은 카드 1줄). `done-first-saved` · `done-first-saved-revisit`: **안내 `first-save-note` + 카드 첫 1줄 이상**. 카드 2줄 높이는 이름이 모두 두 줄인 최악이어도 2 × 84 = 168 |
| 어림(360×800, 본문 가용 672) | `done-first-saved-revisit` 최악: 16 + 160 + 16 + 36 + 4 + 48 + 12 + 24 = 316(다시 간 줄까지) → 안내 16 + 88 → 420 → 목록 위 48 → 468 → 카드 2줄 168 → **636 ≤ 660**(= 672 − x3). 어림이라 확정은 26-12 ⓕ 측정 |
| 안 들 때 | 그림 칸 높이를 `calc(--seed-dimension-x16 * 2)`(128)까지만 줄인다(그 아래로는 줄이지 않음 · 도장 지름은 그림 비율대로 따라 줄어든다) · 값을 build-log 에 적는다. 주 버튼 · 제목 · 카드는 줄이지 않는다 |
| 바 페이드 · 걸침(qc-04) | scan 정리 끝 계열(done 6상태)의 `bottom-bar-fade` 는 **본문이 스크롤되어 있을 때만**(`scrollTop` > 0) 보인다(투명도 0 → 1 `--seed-duration-d3` · 줄임 모션 즉시). 스크롤 전 첫 화면에서는 페이드가 없고 하단 바의 윗선 1px 만 있어, 바 윗면에 걸친 줄(`show-all-found` · `needs-check-line`)이 흐려 비활성처럼 보이지 않는다(바가 자르는 모양 = 더 있다는 표시). 첫 화면 기준(바 윗면 − x3)은 카드 2줄 · 안내까지에만 적용 — 그 아래 보조 줄은 걸쳐도 된다. 스크롤 끝 여백은 26-6 과 같이 바 높이 + x5 |
| 대표 도장이 첫 화면에 | 그림이 맨 위라 대표 쿵이 첫 화면에서 보인다(flows pc-203) |

### 26-8. map.all-shown — 「모든 식당 보기」를 누른 뒤 모양 (pc-206 · F-02 · usability:예측가능성)
`?state=all-shown` — `scattered` 와 같은 식당(서울 4 + 경북 1) · 지도 범위가 이미 모든 핀이 보이게 맞춰진 뒤 모양. 새 부품 · 새 토큰 없음(25-3 · 25-6 · 19 그대로).
| 항목 | 값 |
|---|---|
| 범위 | 핀이 있는 식당 **전부**가 지도 칸 안(여백 안)에 든다 — 맞춤 여백은 19-1 첫 범위 값 그대로(위 `--seed-dimension-x16` · 왼쪽 `--seed-dimension-x12` · 오른쪽 · 아래 `--seed-dimension-x16`). 좌표 없는 식당은 세지 않는다. 수준은 맞춘 결과(구현 실측 · 19-1 「수준 3 상한」 규칙 유지) |
| `show-all-places` | **없다** — 다 보이면 서지 않는다(25-6). 버튼이 없어도 `current-location-button` · `unplaced-bar` 의 자리는 바뀌지 않는다 |
| 핀 | 서울 4곳은 화면 격자(`--seed-dimension-x16`)에서 한 묶음 알약 「n곳」(먹 면 · 높이 `--seed-dimension-x8` — 25-3 ①) · 경북 1곳은 낱개 점 + 꼬리표(이름 줄 + 방문 횟수 글자 · **도장 없음** — 25-3 ②). 이웃이 없어 꼬리표는 두 줄 전체. 선택된 핀 없음 · 시트 없음(연 채 시작하지 않음) |
| 목록 · `open-pin` | 주 행동 collection `open-pin` = 핀 · 알약. **낱개 점** 누름 → `pin-preview-sheet`(19-4 · 눌림 `--seed-dimension-x12`). **묶음 알약** 누름 → 19-1 규칙 그대로(묶음이 풀리면 멤버가 모두 보이게 확대 · 수준 1 에서도 풀리지 않는 묶음이면 `cluster-sheet` 의 `cluster-row` 목록 — 줄 수 = 묶음 숫자). 핀 · 알약 눌림 영역끼리 겹침 0(19-1) |
| 연출 | 주소로 직접 열 때는 연출 없이 맞춘 모양. 버튼을 눌러 맞추는 이동(구현)은 SDK 가 지원하면 `--seed-duration-d5` · `--seed-timing-function-easing` · 버튼은 d2 투명도로 사라짐(25-6) · 움직임 줄이기 즉시 |

### 26-9. qd-01 — 검색 빈 화면(최근 · 자주) 360 폭 넘침 (25-7 · 25-9 ⓘ 보완 · ui-detail:C · G · M)
360×800 에서 두 구역이 모두 서면 마지막 줄이 화면 아래를 23 넘었다(이름 두 줄인 줄 포함). 그림은 이미 compact 라 **그림을 더 줄이지 않고 간격**을 줄인다.
| 자리 | 25-7 값 | 바뀐 값 | 줄어드는 높이 |
|---|---|---|---|
| 안내 묶음 위 여백 | `--seed-dimension-x8` | **`--seed-dimension-x4`** | 16 |
| 그림 ↔ 제목 | `--seed-dimension-x4`(18절 ⑩) | **`--seed-dimension-x3`** | 4 |
| 안내 묶음 ↔ 첫 구역 | `--seed-dimension-x8` | **`--seed-dimension-x6`** | 8 |
| 합계 | | | **28**(23 + 여유 5) |
구역 사이 `--seed-dimension-x12` · 머리 ↔ 내용 `--seed-dimension-x3` 는 그대로(ui-detail:C).
**줄바꿈 · 줄임 규칙**
- 최근 검색어 칩: 칩 하나는 **한 줄**(`white-space: nowrap`) · 한 칩 최대 폭 = 구역 폭이고 넘으면 칩 안 글 말줄임. 칩 줄바꿈은 칩 단위(가로 `--seed-dimension-spacing-x-between-chips` · 세로 `--seed-dimension-x2`). **칩 영역은 최대 2줄**이고 3줄째부터 칩은 그리지 않는다(숨김 — 칩 목록의 개수 상한은 default 와 같고 이 화면에서만 줄 수로 자른다).
- 자주 간 식당 줄(`PlaceRow`): 이름은 **두 줄까지** `keep-all`(이름 끝말이 잘리지 않게) · 넘으면 말줄임. 「n번 갔어요」는 `nowrap` 한 줄 · 분류 줄은 한 줄 말줄임. 줄 높이는 이름 줄 수만큼만 커진다.
- 안내 본문(`empty-body`)은 두 줄까지(`balance` · `keep-all`).
- **25-9 ⓘ 개정**: 마지막 줄 아랫면 ≤ **화면 아래(360×800 → 800 · 390×844 → 844)** 를 **이름 두 줄 줄이 있는 최악**에서 지킨다(이 화면은 하단 고정 바가 없어 화면 아래가 기준 · 합계 28 계산도 같은 기준 · qc-11). 위 값으로도 안 들면 그림 · 간격을 더 줄이지 말고 **보고**한다(자주 간 식당을 2곳으로 줄이는 안은 규칙 개정이 먼저 — 구현이 임의로 줄이지 않는다).

### 26-10. qd-02 — 지도 로딩: 뼈대와 도는 표시를 겹쳐 보이지 않게 (25-5 보완 · law:프래그난츠 법칙 · ui-detail:M)
25-5 ③ 흐린 핀 자리(0.47, 0.47)가 칸 가운데의 도는 표시(`map-loading` + `loading-text`)와 겹쳐 한 덩어리 얼룩으로 보였다. **한 자리에는 둘 중 하나만 보이게** 한다.
| 항목 | 값 |
|---|---|
| 도는 표시 상자 | `map-loading`(`ProgressCircle`) + `loading-text` 묶음의 경계 사방에 `--seed-dimension-x4` 를 더한 사각형(칸 가운데 · 가로 가운데 · 세로 가운데 ±1). **상자 안에는 뼈대의 결(격자 · 큰 길 · 핀 자리)이 보이지 않는다** — 상자 뒤에 판 `--seed-color-bg-neutral-weak`(칸 바탕과 같은 면)을 깔아 격자와 길을 가린다(상자 모서리 `--seed-radius-r2`, 그림자 · 테두리 없음). 상자 밖에는 도는 표시가 없다 |
| 세로 큰 길 자리(qc-02) | `.map-skeleton__road--v` 중심 x: 칸 폭 × 0.6 → **× 0.68**(길 폭 `--seed-dimension-x3` 그대로). 도는 표시 상자(≈ 159~231 · 360 은 144~216) 오른쪽 끝과 길 왼쪽 끝 사이 ≥ `--seed-dimension-x4`: 390 → 길 259~271 · 상자 끝 231 → 사이 28 · 360 → 길 239~251 · 상자 끝 216 → 사이 23. 가로 큰 길(× 0.4)은 상자와 이미 떨어져 있다. **상자와 큰 길 겹침 0** |
| 흐린 핀 자리 값(25-5 배치를 덮는다 · qc-17) | ① (0.22, 0.28) x7 · ② (**0.56**, 0.22) x6 · ③ (0.47, **0.33**) x8 · ④ (0.30, 0.66) x6 · ⑤ (**0.80**, 0.62) x6. ② ⑤ x 는 구현이 먼저 바꿔 두 폭에서 세로 큰 길과 사이 ≥ x4 가 된 값(옛 0.64 · 0.75)을 규칙으로 올린 것. ③ y 는 0.47 → 0.36(상자와 떨어뜨림) → **0.33**(가로 큰 길과 떨어뜨림). 크기 · 개수 · 색 · 고리는 25-5 그대로 |
| ③ y 0.33 계산 | 지도 칸 높이 H = 약 788(390×844) · 752(360×800). 핀 ③ 지름 x8 = 32 · 가로 큰 길 폭 x3 = 12. 핀 아랫면 ↔ 길 윗면 = (0.4 − y) × H − 16 − 6. y 0.36 → 9.5 / 8.1(옛) · **y 0.33 → 33.1 / 30.6**(≥ x4 지킴). 도는 표시 상자(높이 72 = 40 + x4 × 2 · 칸 세로 가운데 0.5H) 윗면과 핀 아랫면 사이 = (0.5 − y) × H − 36 − 16 → **y 0.33 에서 80.8 / 75.8**(≥ x4). 핀 ② 와 ③ 중심 거리 ≈ 90(≥ x16). 허용 범위: y ≤ 0.34(그 이상은 길 사이가 x4 보다 좁아진다) |
| 새 조건 | 핀 자리 면과 도는 표시 상자 사이 거리 ≥ `--seed-dimension-x4`(**겹침 0**) · 상자 ↔ 큰 길 사이 ≥ `--seed-dimension-x4` · **흐린 핀 자리 면 ↔ 큰 길(세로 · 가로 둘 다) 사이 ≥ `--seed-dimension-x4`(다섯 핀 모두 · 두 폭 · qc-17)** · 25-5 의 다른 조건(서로 중심 거리 ≥ x16 · 로고 띠 · 현재 위치 · 모든 식당 보기 자리와 겹침 0)도 ③ 새 자리에서 지킨다 |
| 격자 시작 · 가장자리 띠(qc-15 · qc-17) | 격자 선 간격 `--seed-dimension-x16`(64). **시작: 선 하나가 두 큰 길 중심(가로 0.4 · 세로 0.68)을 지나게** 맞춘다(길 양옆 선 거리가 두 폭에서 같다 · 코드 `.map-skeleton__decor::before` 의 `top` · `left` 가 길 자리 − x16 × 10). **가장자리 띠 금지:** 지도 칸 네 가장자리(왼 · 오른 · 위 · 아래)에서 `--seed-dimension-x4` 안쪽에는 격자 선을 그리지 않는다 — 모든 격자 선은 가장자리에서 ≥ x4. 시작이 길에 맞아 첫 선이 가장자리에서 x4 안에 서는 폭(390 은 왼쪽 첫 선이 9.2 · 360 은 52.8)은 그 선을 가리고 다음 선부터 보인다(가장자리 쪽은 선 없는 빈 구역). 구현 방법 예: `::before` 에 `clip-path` 로 네 가장자리 x4 를 잘라 낸다. 가장자리 테두리와 겹선처럼 보이는 좁은 띠가 두 폭에서 0 |
| 보이기 · 사라짐 | 25-5 그대로(200ms 넘게 기다릴 때만 뼈대 · 판이 투명도 d3 로 나타남 · 타일 뒤 투명도 d3 로 사라짐) — 판은 뼈대와 같이 나타나고 같이 사라진다 |
- 25-9 ⓕ 에서 「도는 표시가 뼈대 위층」은 그대로이고 「겹침」은 위 새 조건이 대신한다.

### 26-11. qd-06 설정 확인 창 「자세히」 펼침 — 여백 · 글자 · 토글 (25-8 ③ 확정 · 겹침 4종 `delete-all-confirm` · `delete-all-confirm-signed-in` · `delete-all-confirm-kept` · `erase-deleted-confirm`)
25-8 ③ 의 값을 측정 가능한 한 장으로 확정한다(값 자체는 바꾸지 않고 비어 있던 것을 채운다).
| 항목 | 값 |
|---|---|
| 토글 줄 | 결과 한 줄 **바로 아래 왼쪽**(요약 글 시작선) · 줄 높이 · 눌림 영역 **`--seed-dimension-x12`** 가로 ≥ `--seed-dimension-x12` · 글자 「자세히」 `Text t3Regular` `--seed-color-fg-neutral-muted`(종이 위 5.7:1) + chevron `--seed-color-fg-neutral-subtle` **크기 `--seed-dimension-x4`**(16) · 글 ↔ chevron `--seed-dimension-x1` · `nowrap` · **밑줄 · 테두리 · 면 · 그림자 없음**(정보성 접기 — 버튼 색을 쓰지 않는다 · ui-detail:H) · 눌림 바탕 `--seed-color-bg-neutral-weak-pressed` · 모서리 `--seed-radius-r1` |
| 토글 모양 변화 | 접힘 ▾ → 펼침 ▴(chevron 180° · d4 `enter`) · 글자는 「자세히」 그대로(「접기」로 바꾸지 않는다 — 읽기 이름은 `aria-expanded` 가 알린다) |
| 「남는 것」 행 · kept 창(qc-06) | `delete-all-confirm-kept` 펼침에서는 접힘 때 내보내기 상자 아래에 따로 서던 「이 기기의 로그인 전 기록 n건은 건드리지 않아요」 문장을 **「남는 것」 행 값 안으로 옮긴다**(접힌 상태는 지금 자리 유지 · 펼치면 그 자리의 줄은 사라지고 행에 합쳐진다 — 같은 정보가 두 곳에 서지 않는다). 문구는 ux-writer |
| 행 · 문장 사이(qc-10) | 라벨 → 값 `--seed-dimension-x1` · **값 안 문장 사이 `--seed-dimension-x1`** · **행 사이 `--seed-dimension-x3`**(행 묶음이 근접으로 갈린다) |
| 펼침 영역 위 여백 | 토글 줄 아랫면 ↔ 펼침 첫 줄 윗면 `--seed-dimension-x2`(토글 줄 자체의 아래 투명 패딩은 이 값에 세지 않는다 — 눌림 상자 안쪽 글 아래 8) |
| 펼침 글자 | `Text t3Regular` `--seed-color-fg-neutral`(**결과 한 줄 `t4Regular` 보다 한 단계 작고** 굵지 않음) · 문장마다 줄(13-7a) · 값 안 문장 사이 `--seed-dimension-x1` · `keep-all` · 왼쪽 시작 = 결과 한 줄 시작선(들여쓰기 없음) · 폭 = 창 본문 폭 · 마지막 줄 말줄임 없음 |
| 펼침 영역 아래 여백 | 펼침 마지막 줄 ↔ 「먼저 기록 내보내기」(`export-before-delete`) 눌림 상자 윗면 `--seed-dimension-x3`(접힌 상태에서는 토글 줄 ↔ 내보내기 줄 간격이 0 이고 눌림 상자끼리 겹치지 않는다) |
| 펼침 영역 모양 | 면 · 테두리 · 왼쪽 선 · 그림자 **없음** — 글만(창 면 위) |
| 높이 한도 | 창 최대 높이 = 화면 − `--seed-dimension-x12` × 2. 펼쳐 넘치면 **창 본문만 스크롤**하고 하단 두 버튼(13-1)은 늘 화면 안(25-9 ⓙ). 펼침 영역 안쪽 스크롤은 두지 않는다 |
| 모션 | 25-8 ③ 그대로(펼침 높이 d4 `enter` + 글 투명도 d3 `easing` · 접힘 글 d2 → 높이 d4 `exit` · 줄임 즉시 + d2) |

### 26-12. 측정 기준 (measure 가능 · 구현 뒤 `design/04-build/evidence/` · 390×844 · 360×800 두 폭 · 연출이 끝난 모양을 잰다)
ⓐ **정리 끝 도장 합계 1**: scan.done · done-expanded · done-first-saved-revisit · done-first-saved 의 도장 요소(`SealStamp` · 도장 그림) 수 = 1 · done-one · done-no-revisit · done-all-unmatched = 0(단 첫 정리인 `firstSaved` 조합은 1 — 캡처로 열지 않음) · 카드(`found-card`) 안 도장 0 · `visit-stamp` 0 · 도장 그림에 글자 · 숫자 0 · 원 지름(회전 전 · 외곽 상자 아님) ÷ 그림 칸 높이 = 0.30 ± 0.03 · `done-first-saved-revisit` 에 「첫」 도장 그림 0 · `revisit-count`: 다시 간 0 이면 DOM 에 없음 · 있으면 글자 `t5Bold` · 시작선 = `result-summary` 시작선 ± 1 · 위 간격 12 · 도장 점 없는 상태의 그림 파일 = `scan-done-book.svg` · 도장 있는 상태 = `scan-done-book-blank.svg` + 인라인 인장.
ⓑ **found-card**: 카드 최소 높이 ≥ 64 · 사진 48×48 · 모서리 r1 · 사진 없음 칸은 25-2 와 같은 토큰 · 그림 폭 24 · 열 사이 12 · 「n번째」 글자 크기 = `t4Bold` · 색 = `--seed-color-fg-neutral` 대비 ≥ 7:1 · 오른쪽 끝 ↔ gutter 선 ± 1 · 세로 가운데 ± 1 · 이름 `t5Bold` 두 줄까지 · 날짜 `t3Regular` muted · **날짜 형식 = 목록 안 모든 카드 같음(올해가 아닌 방문이 있으면 전부 연도 포함) · 날짜 줄 높이 = 한 줄 · scrollWidth ≤ clientWidth(360 글 열 ≈ 204)** · 날짜 ↔ 이름 간격 4 · 구분선은 카드 사이에만(맨 위 · 맨 아래 0) · 눌림 영역 ≥ 48 · 카드 안 테두리 · 배경 없음 · 6건 이상에서 보이는 카드 4 + 「모두 보기」 · 5건 이하 모두 · 날짜 내림차순 · 첫 방문 카드에는 「n번째」 없음.
ⓒ **show-all-found 펼침**: 누른 뒤 같은 화면(주소 · 스크롤 위치 변화 0) · 펼침 높이 시간 200ms(±20) · 투명도 150ms · 줄 사라짐 100ms · 펼친 뒤 「모두 보기」 0 · 접기 0 · 초점이 5번째 카드 · 상세에서 뒤로 온 뒤 펼친 모양이 첫 프레임부터이고 애니메이션 0 · 줄임 모션에서 높이 즉시.
ⓓ **대표 쿵 순서**: ③ 시작 ≥ ① 숫자 마지막 값 시각 + 450ms · ③ 시작 = ② 끝 + 100ms(±20) · ② 카드 시작 간격 50ms(i = 0~4) · 카드 하나 150ms · ③ 시간 250ms · ① 끝 → ③ 끝 ≤ 700ms · ③ 은 loading 상태에 없음 · 쿵 횟수 = 1(복귀 · 새로고침 · 펼침 뒤 0) · 토스트 시작 ≥ ③ 끝 + 80ms · 줄임 모션에서 ② · ③ 이동 0 · 투명도 1 로 바로.
ⓔ **방문 쿵**: 시작 배율 1.1 ± 0.02 · 내려오는 거리 4 ± 1 · 시간 150ms(±20) · 번짐 0 · 대표 쿵 대비 시간 ≤ 60% · 배율 증가폭 ≤ 40% · 이동 ≤ 50% · 시작 = 상세 전환 끝 직후 · 기록함에서 연 상세에서는 모션 0 · 같은 방문 재진입 모션 0 · 줄임 모션 즉시.
ⓕ **14-2 첫 화면**: 360×800 · 390×844 에서 done · done-no-revisit · done-all-unmatched · done-expanded 의 카드 2번째 줄 아랫면 ≤ 바 윗면 − 12 · done-first-saved 계열은 `first-save-note` 아랫면과 카드 1번째 줄 아랫면 ≤ 바 윗면 − 12 · done-one 은 카드 1줄 · 그림 칸 높이 = 160(안 들면 128 이상) · `go-home` 눌림 ≥ 52 · 스크롤 전 `bottom-bar-fade` 투명도 0(스크롤 뒤 1) · 그림 윗면 ↔ 상단 바 아랫면 16 · 그림 → 제목 16 · 제목 → 상세 4.
ⓖ **scan.default**: `start-photo-pick` 이 하단 바 안(바닥 − 안전 영역 위 · 높이 52 · 전폭 gutter) · 스크롤해도 y 변화 0 · `scan-all-button` 아랫면 ≤ 바 윗면 − 12(두 폭 모두 스크롤 없이) · 보조 줄 높이 ≥ 48 · 구분선 위 간격 24 · 구분선 ↔ 줄 12 · 채운 브랜드 면 = `start-photo-pick` 하나 · 「준비중」 배지 보임 · 줄 눌림 → `app-soon-dialog` · 본문 아래 여백 = 바 높이 + 20.
ⓗ **map.all-shown**: 핀이 있는 모든 식당 좌표가 지도 칸 여백(위 64 · 왼 48 · 오 64 · 아래 64) 안 · `show-all-places` 0 · `current-location-button` · `unplaced-bar` 위치가 scattered 와 같음(± 1) · 알약 높이 32 · 낱개 점 꼬리표 도장 0 · 핀 · 알약 눌림 영역 겹침 0 · 알약 · 점 누름 → 시트(낱개) · 확대 또는 `cluster-sheet`(알약) · 주 행동 `open-pin` 개수 = 핀 + 알약 수.
ⓘ **qd-01 search.empty(360×800 · 두 구역 · 칩 두 줄 · 식당 3곳 · 이름 두 줄 줄 1)**: 안내 묶음 위 여백 16 · 그림 ↔ 제목 12 · 안내 ↔ 첫 구역 24 · 구역 사이 48 · 마지막 줄 아랫면 ≤ 800(390 폭은 844) · 칩 영역 줄 수 ≤ 2 · 칩 높이(눌림) ≥ 48 · 가로 넘침(scrollWidth − clientWidth) = 0 · 자주 간 식당 이름 ≤ 2줄 · 그림 폭 = 160(compact 그대로) · 390×844 도 같은 조건.
ⓙ **qd-02 map.loading**: 흐린 핀 자리 5개 · 중심 비율 ① (0.22, 0.28) ② (0.56, 0.22) ③ (0.47, 0.33) ④ (0.30, 0.66) ⑤ (0.80, 0.62) 각 ± 2 · **핀 자리 면 ↔ 큰 길(세로 · 가로) 사이 ≥ 16(다섯 핀 · 390 · 360 · 핀 ③ ↔ 가로 큰 길 33.1 / 30.6 기대)** · **격자 선이 지도 칸 네 가장자리에서 ≥ 16(가장자리 좁은 띠 0 — 배경 그림이라 캡처로 판정)** · 격자 시작 = 선 하나가 큰 길 중심(가로 0.4 · 세로 0.68)을 지남 · 핀 자리 면 ↔ 도는 표시 상자(= `map-loading` + `loading-text` 경계 + 16) 간격 ≥ 16 · **도는 표시 상자와 핀 자리 면 겹침 0** · **상자와 세로 · 가로 큰 길 겹침 0(사이 ≥ 16 · 세로 길 중심 = 칸 폭 × 0.68 ± 2)** · 상자 안 격자선 · 큰 길 픽셀 0(상자 판 면 = 칸 바탕과 같은 색) · 25-9 ⓕ 의 나머지(지름 · 로고 띠 · 버튼 자리 겹침 0 · 대기 200ms · 최소 300ms · 사라짐 150ms)가 그대로 맞음.
ⓚ **qd-06 확인 창 「자세히」**: 토글 눌림 ≥ 48×48 · 글자 「자세히」 `t3Regular` · 색 `--seed-color-fg-neutral-muted` 대비 ≥ 4.5:1 · chevron 16 · 글 ↔ chevron 4 · 토글 밑줄 · 테두리 · 면 0 · 펼침 글자 `t3Regular` `--seed-color-fg-neutral` · 결과 한 줄(`t4Regular`)보다 글자 크기 작음 · 펼침 첫 줄 위 간격 8 · 값 안 문장 사이 4 · 행 사이 12 · 라벨 → 값 4 · kept 창 펼침에 내보내기 아래 따로 선 「건드리지 않아요」 줄 0 · 마지막 줄 ↔ `export-before-delete` 눌림 윗면 12 · 토글 ↔ `export-before-delete` 눌림 상자 겹침 0 · 펼침 영역 면 · 테두리 0 · 펼침 시작 x = 결과 한 줄 시작 x ± 1 · 360×800 에서 펼친 뒤 하단 두 버튼이 화면 안(4창 모두) · 창 높이 ≤ 800 − 96.

### 26-13. 구현 필요 · 사용자 확인 · 변경 기록 (rules-builder 2026-12-06)
- **구현 필요(prototype-builder)**: ① scan 정리 끝 — 그림 칸 높이 160 · 도장 글자 없는 그림 · `scan-done-book.svg`(도장 점 없는 변형, **그림 제작 필요**) · `revisit-count` · `found-list` · `FoundVisitCard` · `show-all-found` 펼침 · 옛 `found-thumbs` · `thumb-more`(키 삭제됨) · `found-thumb` · 카드 `visit-stamp` 삭제 ② 쿵 순서(26-4) · 방문 쿵(26-5) · 정리 · 방문 단위 표시(탭 세션 저장소) ③ scan.default 하단 바 · 보조 줄 자리(26-6) ④ routes.json 의 새 상태 4 + `map.all-shown`(주소 `?state=…`) ⑤ search.empty 간격 · 줄 수 상한(26-9) ⑥ map.loading 판 · ③ 이동(26-10) ⑦ 확인 창 「자세히」 값(26-11). 모두 시안 코드 없음(기존 화면 확장).
- **ux-writer 에게**: 「다시 간 식당 n곳」(`revisit-count`) · 카드 「n번째」(`found-nth`) · 카드 날짜 · 「식당 미정」 · 「n건 모두 보기」 · 펼침 알림 한 줄 · 「식당 미정 n건」 줄을 카드 · 기록함 두 경로로(flows).
- **사용자 확인(visual-spec `uncataloged`, status pending)**: ① 「다시 간 식당 n곳」 줄 자리 — 계약 순서(그림 → 제목 → 줄 → 카드)대로 결과 머리 묶음의 끝에 두었다. 그림 도장 바로 곁(그림 아래 가운데)을 원하면 알려 달라 ② 카드 「n번째」 `t4Bold` 먹(이력 줄 `t3Bold` muted 보다 한 단계 큼) ③ 방문 쿵 1.1배 · x1 · d3 · 번짐 없음(대표 1.25배 · x2 · d5 · 번짐) ④ 대표 쿵 시작 = 카드 올라옴 끝 + d2(옛 d4 고정 지연 폐기) ⑤ 그림 칸 높이 160 · 최소 128 ⑥ 검색 빈 화면 위 여백 x8 → x4 · 그림↔제목 x4 → x3 · 안내↔구역 x8 → x6 ⑦ 지도 로딩 도는 표시 판(`bg-neutral-weak`)과 ③ 이동 (0.47, 0.33).
- **구조 몫(structure-builder)**: qd-06 의 review 지적(확인 창 「자세히」 펼침 · 「모든 식당 보기」 누른 뒤가 capture 범위 밖)은 계약(overlays)이 맡는다 — 이 절은 펼침 값만 확정했다(26-11).
- **최종 검수 qa-c 3회차 반영(rules-builder 2026-12-06)**: qc-17 지도 로딩(26-10 · ⓙ) — 핀 ↔ 큰 길 사이 ≥ x4 조건 추가 · 핀 ③ y 0.36 → 0.33 · 핀 ② x 0.56 · 핀 ⑤ x 0.80 · 격자 시작 규칙 · 가장자리 x4 안 격자 선 금지. 구현이 고칠 값: 핀 ③ y 0.36 → 0.33(`SKELETON_PINS`) · 격자 선 가장자리 x4 가림(`.map-skeleton__decor::before`).
- **최종 검수 qa-c 1회차 반영(rules-builder 2026-12-06)**: qc-01 날짜 연도 규칙(26-2 · ⓑ) · qc-02 세로 큰 길 0.6 → 0.68(26-10 · ⓙ) · qc-04 정리 끝 계열 바 페이드는 스크롤 뒤에만(26-7 · ⓕ 에 「스크롤 전 페이드 0」 포함) · qc-06 kept 펼침 문장 합침(26-11) · qc-07 seed-map contentKey · qc-09~13 규칙 문장 정리 · thumb-more 키 삭제 표기 · 26-3 `expanded-announce` 연결.
- 변경 파일: design-rules.md(26절 · 4-1 · 7 · 6-11 · 6-12 · 12-2 · 13-12 · 14-2 의 한 줄씩) · seed-map.json(scan 6상태 · map.all-shown · search.empty · map.loading · settings 펼침) · custom-registry.json(`FoundVisitCard` 새 · PhotoSlot · MapCanvas · PrivacyNote 변경) · visual-spec.json(scan · map · search · settings).

## 27. QA 2026-12-05 묶음 B(홈 정리 · U-01 · U-02 · F-03) 규칙 (rules-builder 2026-12-07 · G2 2026-12-06 · 계약 screens.json home 앞머리 블록 · flows.md 「QA 묶음 B · 머리 구성 · 360 폭 결정 · 측정 기준 · 다음 담당에게 넘김」 · ux-precheck 회차 43 · 방향 A 확정이라 시안 없음, 기존 화면 확장)
> 범위: home 전 상태(default · needs-check · loading · empty · error · demo-edited · login-nudge · signed-in · logged-out-list · upload-late · logged-out · policy-notice · policy-notice-empty + 새 `band-stack-needs` · `band-stack-policy` · `kept-only`). **이 절이 겹치는 값을 이긴다**: 1 · 22 의 기록함 머리 · 7 의 「확인 필요 묶음」(안내 상자 → 띠 한 줄) · 13-14 ③ 의 기록함 고정 구성 · 17-2 의 「자리」 · 「한 번에 하나 · 우선순위」 · 「360×800 접는 규칙(pc-79)」 · 21-2 · 21-3(변경 안내 띠 쌓임 · 접기) · 23-6 의 「접기」 중 띠 · 근처 진입 줄(옛 `fold-slot` · 위아래 선 줄 · chevron) · 옛 pc-79 · pc-137 · pc-138 의 띠 접기 문장 **전부 폐기**(띠가 하나라 접을 일이 없다 — 구현은 `foldBand` · `foldNear` · `band-slot--tight` · `policy-notice-slot` 쌓임 · `fold-slot` 을 지운다). 빈 계열의 접기(그림 → 3단계 줄, 23-6)는 그대로다. **새 SEED 토큰 없음**(모두 설치본 `--seed-*`) · **새 Custom 없음**(`ScreenTopBar` 에 아랫줄 칸만 더한다 — 등록부). 새 그림 3개(아이콘). 용어: x1 = 4 · x1_5 = 6 · x2 = 8 · x3 = 12 · x3_5 = 14 · x4 = 16 · x4_5 = 18 · x5 = 20 · x9 = 36 · x10 = 40 · x12 = 48 (px, 설치본 `--seed-dimension-*`). **새 수치마다 27-6 에 측정 기준을 붙였다.**

### 27-1. 머리 두 줄 — 윗줄(로고 · 설정) + 아랫줄 `head-button-row`(지도 · 검색 · 근처) (U-02 · usability:행동유도성 · usability:학습성 · law:피츠의 법칙 · law:힉스의 법칙 · ui-detail:F · H)
고정 한 묶음(sticky · `ScreenTopBar` variant `home` 의 아랫줄 칸 — 13-14 ① 의 「검색 칸 줄을 같은 고정 묶음에 둔다」와 같은 방식)에 **예시 띠(있을 때) → 윗줄 → 아랫줄** 순서로 선다. 바탕 `--seed-color-bg-layer-default` · z-index 1(13-14 그대로) · 경계 규칙(맨 위 경계 없음 · 스크롤 중 1px `--seed-color-stroke-neutral-muted` d2)은 13-14 ② 그대로이되 **구분선은 묶음의 맨 아래(아랫줄 아랫면)** 에 선다(윗줄 아래가 아니다 · 자리 1px 는 `box-shadow: inset 0 -1px` 로 두어 높이가 흔들리지 않는다).
| 항목 | 값 |
|---|---|
| 윗줄 | 높이 390↑ `--seed-dimension-x14`(56) · 390 미만 `--seed-dimension-x12`(48) + `--seed-safe-area-top`(13-14 그대로). 왼쪽 로고 lockup(높이 `--seed-dimension-x9` · 왼쪽 끝 = gutter) · 오른쪽 `settings-button` **아이콘만**(`svgs.gear` 크기 `--seed-dimension-x5` · 색 `--seed-color-fg-neutral-muted` · 눌림 `--seed-dimension-x12` × `--seed-dimension-x12` · 읽기 이름 「설정」). 보이는 기어 오른쪽 끝이 오른쪽 gutter 선에 닿도록 눌림 상자를 안쪽 여백만큼(`--seed-dimension-x3_5`) 오른쪽으로 내민다. 눌림 바탕 `--seed-color-bg-neutral-weak-pressed` d1 · 복귀 d3 |
| 아랫줄 틀 | `head-button-row` = `HStack`(가로 · 줄바꿈 없음 · 가로 스크롤 없음) · 높이 **`--seed-dimension-x12`(48)** · 좌우 `--seed-dimension-spacing-x-global-gutter` · 왼쪽 정렬(첫 버튼 왼쪽 면 = 로고 왼쪽 끝 = 제목 왼쪽 끝 · ui-detail:D) · 버튼 사이 **`--seed-dimension-x2`** · 순서 미식 지도(`map-button`) → 검색(`search-button`) → 근처에서 가본 곳(`nearby-entry`) · 세 버튼은 **모든 상태에서 같은 자리**(흐린 상태도 자리를 비우지 않는다 — 27-4) |
| 버튼 요소 | SEED `ActionButton variant=ghost layout=withText`(prefix 아이콘 + 글자) · **요소 높이 `--seed-dimension-x12`(48) · 최소 폭 `--seed-dimension-x12`** — 눌리는 자리가 곧 요소 크기다(44 이상 · 이 앱 기준 48, 13-6). 안쪽 좌우 `--seed-dimension-x1_5` · 아이콘 ↔ 글자 `--seed-dimension-x1`. **보이는 면**은 요소 안 가상 요소(`::before`)로 그린다: 높이 `--seed-dimension-x10`(40) · 세로 가운데(위아래 투명 `--seed-dimension-x1`) · 모서리 `--seed-radius-r2` · 면 `--seed-color-bg-neutral-weak` · 안쪽 선 1px `--seed-color-stroke-neutral-muted`(종이 위에서 눌러 보이게 — usability:행동유도성). 눌림: 면이 `--seed-color-bg-neutral-weak-pressed`(d1 켜짐 · d3 복귀 `easing`, 6-10). 키보드 초점: SEED 기본 초점 고리(바깥 2px `--seed-color-stroke-neutral-contrast`). 이 면은 하단 주 버튼(채운 `brandSolid` large)보다 늘 약하다(옅은 면 · 작은 글자 · 채움 없음 — ui-detail:F) |
| 아이콘 | 크기 `--seed-dimension-x4_5`(18). 선 `--seed-color-fg-neutral`(먹 · 평소) + **인주 점 하나**(`--seed-color-fg-brand` — 강조 한 점 · 4절 「브랜드 색은 행동과 강조 점에만」의 「그림 속 포인트 한 점」 규칙 안이다. 글자 · 선에는 쓰지 않는다). 27-5 |
| 글자 | `Text t3Regular`(= 13px) · 굵기 `--seed-font-weight-medium` · 색 `--seed-color-fg-neutral`(먹 · 약한 면 위 14:1 이상) · `nowrap` · 한 줄 · 말줄임 없음 · 13px 아래로 내리지 않는다 |
| 읽기 | 이름 = 보이는 글자 그대로(아이콘은 `aria-hidden`). 흐린 때도 이름은 바꾸지 않는다(27-4) |
**360 폭(안쪽 328)에서 넘칠 때** — 한 줄 · 줄바꿈 없음이 원칙이다. 예상 폭(13px 기준 어림 · 확정은 27-6 ⓑ 측정): 지도 ≈ 90 · 검색 ≈ 60 · 근처 ≈ 145 → 합 295 + 사이 16 = **311 ≤ 328(여유 17)** · 390 폭(안쪽 358)은 여유 47. 측정에서 `head-button-row` 의 `scrollWidth` > `clientWidth` 이면 아래 순서로 한 단계씩만 줄이고 다시 잰다: ① 버튼 안쪽 좌우 `--seed-dimension-x1_5` → `--seed-dimension-x1`(합 −8) ② 버튼 사이 `--seed-dimension-x2` → `--seed-dimension-x1`(−8) ③ ux-writer 가 근처 글을 「근처」로 줄인다(flows 인계 — 「가까운 곳」은 쓰지 않는다 · 넘치지 않으면 줄이지 않는다) ④ 그래도 넘치면 **보고**(글자를 13px 아래로 내리거나 줄바꿈 · 가로 스크롤 · 말줄임으로 풀지 않는다 — ui-detail:G). 글자 크기 설정(`--seed-font-size-multiplier`)이 커지면 SEED 가 정한 상한까지만 커진다.
- **loading**: 같은 높이(48)로 평소 모양을 그린다. **error**(목록이 남는 저장 막힘): 평소와 같다. **전체 실패**(`network-error`)는 아랫줄을 그리지 않고 설정만 둔다(설정 아이콘은 남긴다). **needs-check 보기**: 같은 머리(뒤로 단추 없음).
- **근거**: 근처 진입이 띠에서 빠졌고(U-01) 둘 곳은 머리뿐이다. 한 줄에 4버튼 + 로고는 328 에 안 들어(합 480 가까이 — flows) 설정만 아이콘으로 윗줄에 두고 자주 쓰는 셋을 글자와 함께 아랫줄에 둔다.

### 27-2. 머리 높이 예산 — 첫 카드 윗선 y ≤ 320(360×800) · ≤ 338(390×844) (pc-212 · 40% 선 · law:도허티 임계 · law:선택적 주의)
맨 위 스크롤 0 · 안전 영역 0(브라우저 측정) · 머리 두 줄이 다 보이는 모습에서 첫 방문 카드 `[data-testid^="visit-"]` 첫 요소의 윗선 y. **띠가 선 상태가 가장 무겁다.** 합 = 고정 머리 + 제목 블록 + 띠 칸 + 목록 위 여백 + 월 머리.
| 구간 | 값 | 360 | 390 |
|---|---|---|---|
| 예시 띠(예시 모드만 · 12-3) | 높이 `--seed-dimension-x12` | (48) | (48) |
| 윗줄 | 27-1 | 48 | 56 |
| 아랫줄 | 27-1 `--seed-dimension-x12` | 48 | 48 |
| 제목 블록 | 위 `--seed-dimension-x2`(옛 x3 → 줄임) + 제목 `t8Bold` 줄 30 + 부제 위 `--seed-dimension-x1` + 부제 `t3Regular` 줄 18 + 제목 묶음 ↔ 이중선 `--seed-dimension-x2` + 이중선 4(선 1px 둘 + 사이 `--seed-dimension-x0_5` 2) + 아래 `--seed-dimension-x3`(옛 x4 → 줄임) = 8 + 30 + 4 + 18 + 8 + 4 + 12 | 84 | 84 |
| 띠 칸(띠가 있을 때) | 한 줄 `--seed-dimension-x12`(48) · 두 줄 52 · **위 간격은 따로 없다**(제목 블록 아래 x3 가 곧 띠 위 간격) | 48 · 52 | 48 · 52 |
| 목록 위 여백 | 띠가 있을 때 **`--seed-dimension-x3`**(옛 x5 → 예산 때문에 줄임) · 없을 때 `--seed-dimension-x5` 그대로 | 12 · 20 | 12 · 20 |
| 월 머리 | `t3Bold` 줄 18 + 아래 `--seed-dimension-x1` | 22 | 22 |
| **합 — 띠 없음** | 48 + 48 + 84 + 20 + 22 | **222** | **230** |
| **합 — 띠 한 줄** | 48 + 48 + 84 + 48 + 12 + 22 | **262** | **270** |
| **합 — 띠 두 줄** | 위에서 띠 52 | **266** | **274** |
| **합 — 예시 띠 + 띠 한 줄 · 두 줄**(demo-edited) | 위에 48 | **310 · 314** | **318 · 322** |
| 기준 | 40% 선 | **≤ 320** | **≤ 338** |
| 여유(가장 무거운 조합 = 예시 띠 + 두 줄 띠) | | **6** | **16** |
- **줄이는 순서(예산을 못 맞출 때 · flows 순서)**: ① 부제 — 위 `--seed-dimension-x1` → 0(−4) · 그래도면 부제를 숨긴다(−22 · 정렬 사실이 안 보이는 대신) ② 아랫줄 — 눌리는 자리는 44 아래로 내리지 않는다: 요소 높이 48 → 44(−4) · 보이는 면 40 유지 ③ 띠 — 두 줄 → 한 줄(ux-writer · −4) ④ 간격 — 제목 위 x2 → x1(−4) · 제목 블록 아래 x3 → x2(−4) · 목록 위 x3 → x2(−4). **윗줄 · 제목 `t8Bold` · 알약 높이 40 · 글자 13px · 눌림 44 는 줄이지 않는다.** 순서를 다 써도 못 맞추면 사용자에게 선택지를 올린다(아랫줄을 스크롤하면 숨기는 안은 첫 화면에 효과가 없어 쓰지 않는다 — flows).
- **빈 계열**은 옛 기준(`start-photo-pick` 이 첫 화면 안) 그대로다. 아랫줄 48 이 늘었으므로 360×800 에서 어림 568 → 616 ≤ 800(23-6 접기 장치가 그대로 지킨다 — 27-6 ⓗ 로 잰다).
- **근거**: 띠 하나(U-01)로 쌓임 접기가 필요 없어졌고 값은 거꾸로 40% 선(QA U-01 문제선)에서 정했다. 근거 pyramid-2 · law:도허티 임계 · prd.

### 27-3. 띠 하나의 모양 — 닫기 있는 띠 · 닫기 없는 식당 미정 띠 (U-01 · F-03 · pc-210 · pc-211 · usability:일반화 가능성 · law:피츠의 법칙 · usability:예측가능성)
띠 칸(`band-slot`)은 하나이고 한 번에 한 가지만 선다(우선순위 ① 저장 불가 ② 계정 지워짐 ③ 처리방침 ④ 로그아웃 안내 ⑤ 식당 미정 ⑥ 올리지 못한 기록 ⑦ 로그인 권유 — flows). 자리: 제목 블록 바로 아래(위 간격 = 제목 블록 아래 `--seed-dimension-x3`) · 아래는 목록(27-2 의 x3) · 좌우 gutter. 한 칸 안에서 **높이는 같은 문법**이다 — 한 줄 `--seed-dimension-x12`(48) · 두 줄 52 · 모서리 `--seed-radius-r3` · 면 `--seed-color-bg-neutral-weak` · 글 `t3Regular` · 최대 두 줄 · `keep-all` · `balance`.
| 항목 | 닫기 있는 띠(②③④⑥⑦) | 닫기 없는 식당 미정 띠 `needs-check-bundle`(⑤) |
|---|---|---|
| 구조 | 17-2 그대로: `Callout.Root`(눌림 없음) 안 열기 버튼(글 칸 전체) + 닫기 `Callout.CloseButton`. 변경 안내 띠 · 계정 지워짐 한 줄도 같다(21-1) | **띠 전체가 `button` 하나**(`needs-check-bundle` 자체 · `Callout` 과 같은 면 · 안에 다른 버튼 · 링크 없음 — 중첩 금지). 밑줄 글자 링크(`Callout.Link`) 없음. 구현: `Callout.Root` 가 요소 바꾸기(`asChild`)를 받으면 `button` 으로, 안 받으면 같은 클래스를 단 `button` |
| 글 | `--seed-color-fg-neutral-muted` · 17-2 | **`--seed-color-fg-neutral`**(먹 — 사용자가 끝내야 하는 일이라 닫을 수 있는 안내보다 한 단계 진하다) · 건수 숫자는 굵게 하지 않고 `tabular-nums` · 글 칸 `flex: 1 1 0; min-width: 0` · 제목 말 + 눌러서 정한다는 말은 한 문장(ux-writer · 1건 · 여러 건 말 차이) |
| 오른쪽 끝 | ✕ 닫기: 보이는 X `--seed-dimension-x4`(16) `--seed-color-fg-neutral-muted` · 눌림 48×48(17-2) | **오른쪽 화살표**(`svgs.chevron` · 크기 `--seed-dimension-x4`(16) · 색 `--seed-color-fg-neutral-muted` · 글과 사이 `--seed-dimension-x2` · 오른쪽 안쪽 `--seed-dimension-x3_5`) — ✕ 는 「닫는다」 › 는 「간다」라 모양으로 가른다(usability:예측가능성). **닫기 없음**(0건이 될 때까지 선다 — pc-211) |
| 안쪽 여백 | 위아래 `--seed-dimension-x2` · 왼쪽 `--seed-dimension-x3_5` · 오른쪽 0(닫기 영역이 끝까지) | 위아래 `--seed-dimension-x2` · 왼쪽 `--seed-dimension-x3_5` · 오른쪽 `--seed-dimension-x3_5` |
| 눌림 | 열기 버튼이 눌리는 동안 Root 전체 `--seed-color-bg-neutral-weak-pressed`(`data-pressed` · d1 · 복귀 d3 `easing`) · 닫기는 원 `--seed-dimension-x9` | **띠 전체**가 눌림 면 `--seed-color-bg-neutral-weak-pressed`(d1 켜짐 · d3 복귀 `easing`) · 눌림 높이 = 띠 높이(≥ `--seed-dimension-x12`) · 키보드 초점: 바깥 2px `--seed-color-stroke-neutral-contrast` · 바깥 여백 `--seed-dimension-x0_5` · Enter · Space 가 누름과 같다 |
| 누르면 | 열기 = 그 띠의 일(17-2 · 21-1) | 1건이면 그 방문의 식당 정하기(`register-confirm`) · 2건 이상이면 「식당 미정」 보기(`?view=needs-check`) — 누른 때의 건수를 따른다 |
| 사라질 때 | 17-2 의 닫기 · 열기 모션(투명도 d2 `exit` → 높이 접힘 d4 `exit`) · 닫은 뒤 같은 들어옴에는 칸이 빈다(다른 띠가 이어 서지 않는다) | 0건이 되어 사라질 때만(같은 접힘 모션 · 접히는 동안 누름 안 받음) · 처음 나타날 때 모션 없음 |
- **아이콘 · 색 · 위계**: 두 종류 모두 브랜드 색 · 위험 색 · 채운 버튼 · 배지 · 점 · 굵은 글 · 깜빡임 없음(17-2 위계 · 독촉 금지). 식당 미정 띠의 글이 먹인 것은 위계를 올리는 것이 아니라 일감의 무게를 말하는 한 단계 차이이고, 하단 주 버튼(`brandSolid`)보다 늘 약하다(ui-detail:F · 채움 없음).
- **loading · needs-check 보기**에는 띠 칸이 없다(자리도 잡지 않는다 — flows). 띠 종류는 목록이 처음 그려질 때 정하고 그 화면을 떠날 때까지 바꾸지 않으며(데이터가 오기 전에는 정하지 않는다 — 목록이 튀지 않는다), 숫자 · 대상만 데이터를 따른다(pc-213 · 17-2 「나타남 · 사라짐」).
- **폐기**: 옛 쌓임 간격 `band-slot--tight` · `policy-notice-slot` 사이 간격 `--seed-dimension-x2` · 띠 아래 `--seed-dimension-x5`(목록 위 여백은 27-2 의 x3) · 옛 「근처 진입」 줄(위아래 선 + chevron) · 7절 「확인 필요 묶음」의 제목 `t4Bold` + 본문 `t4Regular` 안내 상자 모양(밑줄 링크 포함).

### 27-4. 빈 홈의 흐린 버튼 · 이유 토스트 (pc-214 · 사용자 결정 2026-12-06 · usability:인식 · usability:행동유도성 · law:도허티 임계 · usability:오류회복성)
**자리는 비우지 않고 지금은 쓸 수 없다는 것만 보이게 한다**(지도 · 검색이 있다는 것을 알리는 것이 목적 — QA 지적).
| 항목 | 값 |
|---|---|
| 대상 | **(가) 셋 다 흐림**: `empty` · `policy-notice-empty` · `logged-out`(큰 안내) · 픽스처 `account-deleted-empty` · `signed-in-empty-kept`. `logged-out-list` 는 목록이 보여 평소다. **(나) 근처만 흐림**: `kept-only`(「식당 없이 둔 방문」만 · 식당 정해진 방문도 식당 미정 방문도 없음). 지도 · 검색은 평소 |
| 흐린 모양 | 면 `--seed-color-bg-transparent`(채움 없음) · 안쪽 선 1px `--seed-color-stroke-neutral-muted`(**윤곽은 남긴다** — 버튼 모양이 사라지면 「없다」로 읽힌다) · 글 · 아이콘 선 · 점 모두 **`--seed-color-fg-neutral-subtle`**(인주 점도 이 색 — 쓸 수 없는 것에 강조 색을 쓰지 않는다). 크기 · 자리 · 글자 크기 · 굵기는 평소와 **같다**(rect 동일) |
| 대비(계산 근거) | `--seed-color-fg-neutral-subtle` = `--op-ink-subtle` #8C857A 대 종이 `#FFFDF8`(머리 바탕 `--seed-color-bg-layer-default`) = **3.59:1** ≥ 3:1(flows 기준안 · 글자와 아이콘 모두). 평소 먹 글자(약한 면 위 14:1)와 한눈에 구분되고 이름은 읽힌다. **`opacity` 로 흐리게 하지 않는다**(투명도는 대비를 바탕에 따라 흔들고 계산이 안 된다 — 색 토큰으로만). 더 옅은 단계는 쓰지 않는다 |
| 누를 수 있는 정도 | `aria-disabled="true"` · **`disabled` 속성 없음**(SEED 의 disabled 색으로 바뀌지 않고 포커스도 간다) · `tabindex` 기본. 누르면 이동하지 않고 토스트만 뜬다. 눌림 바탕 `--seed-color-bg-neutral-weak`(평소보다 옅은 한 단계 · d1 · 복귀 d3)로 눌렸다는 것만 알린다. 포커스 고리는 평소와 같다(흐려도 초점은 진하게) |
| 접근성 세 조건 | ① 토스트는 정중한 알림 영역(`role="status"` · `aria-live="polite"`) ② Tab 으로 닿고 Enter · Space 가 누름과 같은 토스트를 띄운다 ③ 이름은 흐려도 평소와 같다(`aria-label` · 글 그대로 · 「흐림」 · 「사용할 수 없음」을 이름에 넣지 않는다 — 상태는 `aria-disabled` 가 전달) |
| 토스트 | SEED `Snackbar variant=default`(13-4 그대로 — 먹 면 `--seed-color-bg-neutral-inverted` · 글 `t4Regular` `--seed-color-fg-neutral-inverted` · 아이콘 · 되돌리기 없음). 말은 둘: `empty-feature-toast`(가: 「기록을 남기면 쓸 수 있어요」 취지) · `nearby-faint-toast`(나: 「식당이 정해진 방문이 생기면 쓸 수 있어요」 취지) — 말은 ux-writer |
| **토스트 위치** | **13-4 의 자리 그대로 — 화면 아래, 하단 고정 바 윗면 + `--seed-dimension-x3`**(좌우 gutter · 새 자리를 만들지 않는다 — 앱의 토스트 자리는 한 곳). 이유: ① 일관성(usability:일관성 · 한 앱에 토스트 자리 둘이면 어느 쪽이 결과인지 헷갈린다) ② 빈 홈의 말(「기록을 남기면…」)이 가리키는 행동이 바로 아래 하단 바의 `start-photo-pick` 이라 위치 자체가 안내가 된다 ③ 머리 근처에 띄우면 머리 아래 본문(제목 · 첫 카드)을 덮는다(13-4 「방금 바뀐 내용을 덮지 않는다」). 주 버튼을 가리지 않는다(겹침 0) |
| 시간 · 모션 | 4초(되돌리기 없음 · 13-4) · 포인터 · 포커스가 있으면 멈춤 · 올라옴 `--seed-duration-d3` + `--seed-timing-function-enter` · 사라짐 `--seed-duration-d2` + `--seed-timing-function-exit` · 움직임 줄이기: 이동 없이 투명도 d2. **한 번에 하나** — 다른 흐린 버튼을 이어 눌러도 새 토스트가 이전 것을 바꾼다(쌓이지 않는다). 같은 버튼을 다시 누르면 시간을 처음부터 센다(깜빡이지 않는다) |
| 풀리는 때 | 흐림은 상태 id · 픽스처로 정한다(`empty` 계열 = 셋 다 · `kept-only` = 근처만). 기록이 생겨 목록이 보이면 홈에 **다시 들어올 때** 평소로 돌아간다(화면에 있는 동안 모양을 바꾸지 않는다 — 모션 없음) |
- 눌러도 빈 지도 · 빈 검색으로 보내지 않는 이유(쓸모 없는 화면을 한 번 더 거치지 않게 · law:도허티 임계)는 flows 와 같다.

### 27-5. 머리 버튼 아이콘 세 개 — 「기록장」 결 (usability:일관성 · ui-detail:A · 사용자 지시 「지금 아이콘 세트와 같은 결」)
기존 세트(`src/ui/icons.tsx` · `viewBox 0 0 24 24` · 선 1.25 · 둥근 끝 · 둥근 이음 · 속이 빈 윤곽)와 **같은 결**로 새로 그렸다. 파일: `public/assets/2d-graphic/icons/head-map.svg` · `head-search.svg` · `head-nearby.svg`(기존 아이콘 그림 폴더).
| 파일 | 모양 | 뜻 |
|---|---|---|
| `head-map.svg` | 접은 종이 지도 세 칸(기존 `svgs.map` 의 윤곽) + 가운데 칸에 인주 점 하나(r 1.4) | 미식 지도 |
| `head-search.svg` | 돋보기(원 r 7 · 손잡이 둥근 끝) + 렌즈 안 인주 점 하나(r 1.4) | 검색 |
| `head-nearby.svg` | 핀 윤곽(기존 `svgs.pin` 보다 작게) + 아래 바닥 타원(rx 5 · ry 1.25 — 내 둘레라는 뜻으로 지도 · 검색 아이콘과 갈린다) + 핀 안 인주 점 하나(r 1.6) | 근처에서 가본 곳 |
- 공통: 선 굵기 1.25 · 둥근 끝 · 둥근 이음 · 안전 영역 3~22 안 · 선 색 `currentColor`(앱이 `--seed-color-fg-neutral` 로 칠한다 · 파일을 단독으로 열면 먹 #22201C) · **인주 점만 `#B93901` 고정**(앱 안에서는 `var(--seed-color-fg-brand)` 로 칠한다 — 흐린 때 `--seed-color-fg-neutral-subtle`). 18px 로 그릴 때 선은 약 0.94px 로 기존 머리 아이콘(20px · 1.04px)과 같은 가는 결이다. 한 아이콘에 점은 하나(강조 한 점 · 4절).
- **쓰는 법(구현)**: 기존 방식대로 같은 경로를 `src/ui/icons.tsx` 의 `svgs`(`headMap` · `headSearch` · `headNearby`)로 인라인한다(색을 CSS 로 바꾸려면 인라인이어야 한다). 이 파일은 원본(SSOT)이고 경로를 바꾸면 둘 다 고친다. 설정 아이콘은 기존 `svgs.gear` 를 그대로 쓴다(점 없음 — 윗줄은 설정만이라 강조 점이 필요 없다).
- 사용자 확인: 인주 점이 머리에 세 곳 선다(한 화면 1~2곳 강조 규칙의 확장). 점을 빼고 먹 한 가지로만 바란다면 알려 달라(visual-spec `uncataloged` · pending).

### 27-6. 측정 기준 (measure 가능 · 구현 뒤 `design/04-build/evidence/` · 390×844 · 360×800 두 폭 · 스크롤 0 · 안전 영역 0)
ⓐ **머리 두 줄**: 고정 묶음 높이(예시 띠 제외) = 96(360) · 104(390) ± 1 · 윗줄 높이 = 48(360) · 56(390) · 윗줄 안 버튼은 `settings-button` 하나뿐(`map-button` · `search-button` · `nearby-entry` 의 부모 = `head-button-row`) · `head-button-row` 높이 48 · 안 버튼 셋의 x 오름차순 = 지도 · 검색 · 근처 · 첫 버튼 왼쪽 = gutter(16) ± 1 = 로고 왼쪽 ± 1 · 버튼 사이 간격 8 ± 1 · `settings-button` 눌림 ≥ 48×48 · 보이는 기어 오른쪽 끝 ↔ 오른쪽 gutter 선 ± 1 · 스크롤 후 구분선은 묶음 맨 아래(아랫줄 아랫면)에 1px 이고 윗줄 아래에는 없음 · 맨 위에서 경계 색 투명.
ⓑ **세 버튼**: 각 요소 높이 ≥ 44(기대 48) · 폭 ≥ 44 · 글자 크기 ≥ 13px(`t3` = 13) · 글자 한 줄(글 줄 높이 ≤ 22) · `head-button-row` 의 `scrollWidth` ≤ `clientWidth`(두 폭 · 흐린 상태 포함) · 마지막 버튼 오른쪽 끝 ≤ 오른쪽 gutter 선 · 아이콘 18×18 · 아이콘 ↔ 글자 4 ± 1 · 보이는 면(`::before`) 높이 40 · 모서리 `--seed-radius-r2` 값 · 글자 색 `--seed-color-fg-neutral`(rgb 34,32,28) · 면 색 `--seed-color-bg-neutral-weak`(rgb 244,241,234) · 눌림 후 면 `--seed-color-bg-neutral-weak-pressed` · 아이콘 선 색 = 글자 색 · 아이콘 인주 점 색 = `--seed-color-fg-brand`(rgb 185,57,1) 하나 · 보이는 글이 이름과 같다 · 세 버튼이 모든 상태(loading 포함)에서 같은 rect(± 1).
ⓒ **첫 카드 윗선(U-01)**: 첫 `[data-testid^="visit-"]` 윗선 y — 360×800 에서 **≤ 320** · 390×844 에서 **≤ 338**(화면 높이 40%) — 대상: default(식당 미정 띠) · band-stack-needs · band-stack-policy · needs-check · policy-notice · login-nudge · upload-late · logged-out-list · demo-edited(예시 띠 포함) · signed-in. 기대값(27-2): 띠 한 줄 262(360) · 270(390) ± 4 · 띠 없음 222 · 230 · 예시 띠 + 띠 한 줄 310 · 318. **고치기 전 U-01-1 캡처도 같은 measure 로 재어 기준 아래로 내려왔는지를 build-log 에 남긴다**(flows). 제목 블록 높이 84 ± 2 · 월 머리 22 ± 1 · 띠 있을 때 목록 위 여백 12 ± 1.
ⓓ **띠 하나**: `band-slot` 안 띠(`account-deleted-band` · `policy-notice-band` · `logged-out-band` · `needs-check-bundle` · `upload-late-band` · `login-nudge-banner`) 동시 수 ≤ 1 · 띠 칸 위 간격(제목 블록 아랫선 ↔ 띠 윗면) 12 ± 1 · 띠 아랫면 ↔ 첫 월 머리 12 ± 1 · 한 줄 높이 48 · 두 줄 52 ± 1 · 모서리 r3 · 글 크기 ≥ 13px · `band-slot--tight` · `fold-slot` · `data-folded` · `policy-notice-slot` 쌓임 0. **식당 미정 띠**: `needs-check-bundle` 요소 = `button` · 안에 다른 `button` · `a` · `Callout.Link` 0 · 닫기 요소 0 · 오른쪽 chevron 16×16 · chevron 오른쪽 ↔ 띠 오른쪽 끝 14 ± 1 · 글 색 `--seed-color-fg-neutral` 대비 ≥ 7:1 · 눌림 높이 ≥ 48 · 눌림 바탕 `--seed-color-bg-neutral-weak-pressed` · 초점 고리 2px `--seed-color-stroke-neutral-contrast` · 1건 → 누르면 `register-confirm`(그 방문) · 2건 이상 → `?view=needs-check`. **닫기 있는 띠**: 닫기 눌림 48×48 · 보이는 X 16 · 우선순위에 따라 한 가지(픽스처: `band-stack-needs` → 처리방침 띠 하나 · `band-stack-policy` → 처리방침 띠 하나 · `logged-out-list` + 식당 미정 1건 → 로그아웃 안내 띠).
ⓔ **흐린 버튼(가)**: `empty` · `policy-notice-empty` · `logged-out` · `account-deleted-empty` · `signed-in-empty-kept` 에서 세 버튼 모두 `aria-disabled="true"` · `disabled` 속성 0 · 포커스 가능(Tab 순서에 든다) · 글자 · 아이콘 색 = `--seed-color-fg-neutral-subtle`(rgb 140,133,122) · **글자 · 아이콘 대 바탕 대비 ≥ 3:1(기대 3.59)** · 면 투명 · 안쪽 선 1px · `opacity` = 1(투명도로 흐리지 않음) · 평소와 rect 같음 · 읽기 이름이 평소와 같음. 누르면 주소 변화 0 · `[role="status"]` 토스트 1개(`empty-feature-toast`) · Enter · Space 도 같음 · 다른 흐린 버튼을 이어 눌러도 토스트 1개 · 토스트 아랫면 = 하단 바 윗면 − 12 ± 1 · 토스트와 `start-photo-pick` 겹침 0 · 토스트 글 대비 ≥ 7:1 · 4초 ± 0.5 · 움직임 줄이기에서 이동 0.
ⓕ **흐린 버튼(나)**: `kept-only` 에서 `map-button` · `search-button` 은 `aria-disabled` 없음 · 평소 색 · 누르면 이동 / `nearby-entry` 만 흐림(ⓔ 와 같은 값) · 누르면 `[role="status"]` 토스트 `nearby-faint-toast` · 띠 0. `logged-out-list` · `default` · `signed-in` 등 목록 상태에서는 세 버튼이 평소 모양(식당이 정해진 방문 또는 식당 미정 방문이 있을 때 근처도 평소).
ⓖ **아이콘 파일**: `head-map.svg` · `head-search.svg` · `head-nearby.svg` 존재 · `viewBox="0 0 24 24"` · `stroke-width="1.25"` · `stroke-linecap="round"` · `stroke-linejoin="round"` · 인주 점 `fill="#B93901"` 파일당 1개 · 앱에 그려진 인라인 아이콘 경로가 파일과 같음.
ⓗ **빈 계열 첫 화면**: `empty` · `policy-notice-empty` · `logged-out` 에서 360×800 · 390×844 `start-photo-pick` 아랫면이 화면 안(≤ 800 · ≤ 844) · 머리가 48 늘었어도(아랫줄) 23-6 접기 판단이 그대로 지킨다 · 접힌 상태가 기록된 값을 build-log 에 적는다(그림 높이 `calc(--seed-dimension-x16 * 3.5)` → `* 2`).
ⓘ **loading · error · needs-check**: loading 에서 머리 높이 = 평소(윗줄 + 아랫줄) · 띠 칸 없음(높이 0) · needs-check 보기에 띠 0 · error 는 저장 불가 안내가 띠 칸을 혼자 쓴다(식당 미정 띠 0 — 첫 카드 윗선 기준 대상 아님).

### 27-7. 구현 필요 · 사용자 확인 · 변경 기록 (rules-builder 2026-12-07)
- **구현 필요(prototype-builder)**: ① `ScreenTopBar` home 에 아랫줄 칸(`head-button-row`)을 같은 sticky 묶음으로 더하고 윗줄은 로고 + `settings-button`(아이콘만)으로 · 구분선을 묶음 맨 아래로 ② 세 버튼: `ActionButton ghost withText` 요소 높이 48 · 보이는 면 `::before` 40 · 아이콘 `svgs.headMap/headSearch/headNearby`(`icons.tsx` 에 새 경로 3개) · 글 `t3Regular` medium · 넘침 사다리 27-1 ③ `nearby-entry` 를 옛 띠 자리(`fold-slot` 줄)에서 아랫줄 셋째로 옮기고 옛 줄 · `foldNear` 삭제 ④ 제목 블록 값(위 x2 · 아래 x3) · 목록 위 여백(띠 있을 때 x3) · `band-slot--tight` · `policy-notice-slot` 쌓임 · `foldBand` 삭제 ⑤ `pickBand` 7단 단일 칸(flows 표) · 식당 미정 띠 `button` 화(밑줄 링크 삭제 · chevron · 눌림 · 초점 · 닫기 없음) ⑥ 흐린 버튼(`aria-disabled` · 평소와 같은 rect · 색 `--seed-color-fg-neutral-subtle` · 투명 면 + 안쪽 선) + 토스트 둘(`role="status"` · 13-4 자리 · Enter · Space 도) ⑦ 새 상태 `band-stack-needs` · `band-stack-policy` · `kept-only` · 겹침 `empty-feature-toast` · `nearby-faint-toast` · routes.json ⑧ 첫 카드 윗선 measure(27-6 ⓒ) · 고치기 전 U-01-1 비교.
- **ux-writer 에게**: 머리 버튼 글(지도 · 검색 · 근처 · 설정 읽기 이름) · 식당 미정 띠 글(제목 + 눌러서 정한다는 말 · 1건 / 여러 건) · 토스트 둘 · 흐린 버튼의 읽기 이름은 평소와 같게. 근처 글은 360 에서 넘칠 때만 「근처」로 줄인다(27-1 ③).
- **사용자 확인(visual-spec `uncataloged`, status pending)**: ① 머리 높이 예산 값: 제목 위 x3 → x2 · 제목 아래 x4 → x3 · 띠 있을 때 목록 위 x5 → x3(예산 6px 여유 — 27-2). 줄이는 순서는 27-2 ② 흐린 버튼 글 · 아이콘 색 = `fg-neutral-subtle`(대비 3.59:1 — 3:1 기준은 지켰으나 글자 AA 4.5:1 에는 못 미친다. 더 진한 `fg-neutral-muted`(5.7:1)를 쓰면 평소와의 구분이 줄어든다) ③ 토스트를 머리 근처가 아니라 13-4 의 아래 자리에 둔 것(이유 27-4) ④ 아이콘의 인주 점 셋(27-5) ⑤ 세 버튼의 보이는 면: 약한 면 + 안쪽 선 1px(누르는 곳으로 읽히게).
- 변경 파일: design-rules.md(27절 신설) · seed-map.json(home 전 상태의 머리 · 띠 · 흐린 버튼 + 새 상태 3) · custom-registry.json(`ScreenTopBar` 아랫줄 칸 · 사용 상태 3) · visual-spec.json(home) · `public/assets/2d-graphic/icons/head-map.svg` · `head-search.svg` · `head-nearby.svg`.

## 28. QA 묶음 qs 「홈 하단 버튼 스크롤 숨김」 규칙 (rules-builder 2026-12-07 · G2 2026-12-07T01:36 · 계약 screens.json home 의 qs 블록(pc-219~225) · flows.md 「QA 묶음 qs」 · 방향 A 확정이라 시안 없음, 기존 화면 확장)
> 근거: law:선택적 주의 · law:인지 부하 · law:피츠의 법칙 · usability:예측가능성 · usability:사용자 주도권 · pyramid-3. 대상은 home 목록이 보이는 상태의 하단 고정 `upload-button`(바 전체 `bottom-bar`) 하나뿐이다. `start-photo-pick`(빈 계열 본문 버튼) · 위쪽 머리 · 띠는 이 절의 대상이 아니다. 새 문구 · 새 색 · 새 부품 없음(버튼 이름 그대로) — 새 시간 단계도 없다(6절 값만).

### 28-1. 값 (구현은 상수 한 곳 · 시간(ms)은 SEED 토큰이 아니라 판정 값이다)
| 항목 | 값 | 비고 |
|---|---|---|
| 숨김 거리 | 아래로 **`--seed-dimension-x16`(64px)** 누적 | 한 번의 스크롤 제스처가 아니라 「보인 시점 · 방향이 바뀐 시점」부터 쌓은 아래 방향 이동량(`scrollTop` 증가분 합). 카드 한 장(약 100)의 절반 남짓이라 가볍게 훑을 때는 숨지 않고 읽으러 내릴 때 숨는다 (`llm-inferred` — 사용자 확인) |
| 위로 흔들림 무시 | 위로 **`--seed-dimension-x3`(12px)** 미만은 무시(누적을 지우지 않는다) | 12 이상 위로 가면 보임 + 누적 0 |
| 다시 보임 — 위로 | 위로 누적 12px 이상 | 「위로 스크롤해도 보인다」(계약) |
| 다시 보임 — 멈춤 | **스크롤이 끝난 뒤 700ms** 동안 스크롤 · 터치 없음 | 아래 28-2 |
| 거리 다시 세기 | 보인 순간(위로 · 멈춤 · 포커스 · 시작 상태 · 토스트 끝 모두 같다) 누적을 **0 으로 지우고** 그 자리부터 다시 64 | 보임 · 숨김 깜빡임 방지(계약) |
- 모든 판정은 **`scrollTop` 의 변화**로 하고(`scroll` 이벤트 · passive), 바의 위치 · 높이를 읽지 않는다(되먹임으로 깜빡이지 않게). 목록 맨 위(`scrollTop` ≤ 0 — 13-14 의 1px 감시 요소) · 맨 끝(`scrollTop + clientHeight ≥ scrollHeight − --seed-dimension-x4`) · 내릴 거리가 없는 짧은 목록(`scrollHeight − clientHeight` < 64 + 바 높이)은 판정하지 않고 늘 보인다.

### 28-2. 「멈춤」 판정 — 관성이 끝났음을 아는 법
1. **손가락이 닿아 있는 동안은 멈춤이 아니다**(`touchstart` ~ `touchend` / `pointerup`, 마우스 휠 · 스크롤바 드래그는 `scroll` 이 오는 동안). 손을 뗀 뒤에도 관성으로 미끄러지므로 손 뗌만으로 멈춤으로 보지 않는다.
2. **관성 끝 = `scrollend` 이벤트**(지원하는 브라우저)이거나, 지원하지 않으면 **마지막 `scroll` 이벤트 뒤 100ms 동안 `scroll` 이 없을 때**(디바운스)로 본다. 둘 중 먼저 정해진 쪽을 쓰되 한 가지 방법으로 통일해 구현한다(기능 감지로 한 번 고른다).
3. 관성 끝이 확인된 **그 시점부터 700ms 대기**. 대기 중 스크롤 · 터치가 다시 오면 대기를 취소한다. 대기가 끝나면 바가 보인다(도착하면 28-3 의 움직임).
4. 숨은 동안 계속 천천히 내리면 `scroll` 이 계속 오므로 멈춤이 아니다(바는 숨은 채). 숨은 뒤 멈춤으로 다시 보였다가 또 64 내리면 다시 숨는다.
- 700 · 100 · 64 · 12 는 한 상수 모듈에 두고 measure 가 그 값을 읽어 확인한다(18-1 처럼).

### 28-3. 움직임 — 바가 아래로 빠졌다 올라온다
| 항목 | 규칙 |
|---|---|
| 배치 (qs-01) | home 목록 상태에서만: **본문(스크롤 영역)은 늘 화면 아래끝까지 찬다.** 하단 바(`bottom-bar`)는 본문과 형제가 아니라 그 위에 **겹쳐 서는 오버레이**(`position: absolute` · `left/right/bottom: 0` — 프레임 안 기준)이고 본문 높이에서 빠진다. **목록 끝 안쪽 여백 = 바 높이(80, 윗선 1px 별도 — 측정 81) + `--seed-safe-area-bottom`**(본문 안 `padding-bottom`) — 목록 자체의 안쪽 끝 여백 `--seed-dimension-x6`(24)은 그대로 두어 맨 끝 카드 ↔ 바 윗면 = 24(qs 이전 홈과 같음) → 바가 보일 때 마지막 카드가 가려지지 않는다. 바가 숨으면 그 자리로 목록이 보이고(빈 바탕 0), 본문 크기 · `scrollHeight` 는 바뀌지 않아 튐이 없다 |
| 겹침 모양 | 바 바탕은 불투명 `--seed-color-bg-layer-default`(목록 글자가 비치지 않는다) · 윗선 1px `--seed-color-stroke-neutral-muted` · 윗경계 `bottom-bar-fade`(높이 `--seed-dimension-x5`, 바탕색 → 투명 그라데이션)가 **목록 위에 겹쳐** 카드 아랫부분을 부드럽게 덮는다. 오버레이가 아닌 다른 화면 하단 바(7절 · 13-14)와 **처음 모습(스크롤 전 바 높이 · 윗선 · 페이드 · 버튼 위치 · 색)이 같아야 한다** — 달라지는 것은 「본문과 형제가 아니라 겹침」뿐이다. 맨 끝까지 내리면 마지막 카드 아랫면 ↔ 바 윗선 거리는 목록 끝 여백만큼 열려 페이드가 카드를 덮지 않는다 |
| 속성 | **`transform: translateY()`** 만 쓴다. 바의 높이 · `position` · `bottom` · 여백은 바꾸지 않는다 → 본문 높이 · `scrollHeight` · 목록 끝 여백은 숨어도 그대로이고 목록이 튀지 않는다 |
| 숨은 모양 | `translateY(calc(100% + var(--seed-safe-area-bottom) + var(--seed-dimension-x5)))` — 바 전체(윗선 1px)에 **윗경계 페이드 높이 x5 까지 더해** 화면 밖으로 보낸다. 페이드가 바 위로 튀어나와 있어 x5 를 더하지 않으면 그라데이션 조각이 남는다(qs-02). 눈에 남는 조각이 없다 |
| 숨김 | **`--seed-duration-d4`(200ms) · `--seed-timing-function-exit`** — 6-3 「하단 바 높이」와 같은 시간, 나감 가속 |
| 다시 보임 | **`--seed-duration-d4`(200ms) · `--seed-timing-function-enter`** — 들어옴 감속(6-2). 시간은 6-3 같은 줄이라 새 단계가 아니다 |
| 투명도 | 바꾸지 않는다(움직이는 덩어리는 이동 하나 — 6-11) |
| 눌림 | 숨는 도중에도 바 안 버튼 눌림은 그대로 받는다(숨고 있는 버튼이 눌려도 `upload-sheet` 가 열린다 — 사용자 주도권). 완전히 숨은 뒤는 화면 밖이라 누를 수 없다 |
| 13-14 · 6-4 와의 관계 | 바 높이를 바꾸거나 화면 전환과 함께 움직이지 않는다는 기존 문장의 **유일한 예외**(아래 28-7) — 이 움직임은 스크롤이 하나 일으키는 바의 자리 이동이다 |
- 구현 메모: `will-change: transform` 을 숨김 판정이 있는 동안만 둔다. home 목록 상태의 바는 위 「배치」대로 **`position: absolute` 오버레이**이므로(sticky 아님) transform 은 **바 요소 자체**에 건다 — 안쪽 칸 분리 · sticky 보정은 필요 없다. `bottom-bar-fade` 는 바 자식이라 바와 함께 움직인다. (오버레이가 아닌 다른 화면의 바가 sticky 여도 이 절의 대상이 아니라 transform 을 걸지 않는다.)

### 28-4. 늘 보이는 경우 (숨김 판정 자체를 하지 않거나 즉시 보임)
| 경우 | 규칙 |
|---|---|
| 맨 위 · 맨 끝 · 내릴 거리 없는 짧은 목록 | 늘 보임(28-1) |
| 버튼(바 안 어떤 요소든)에 키보드 포커스 | **`:focus-within` · `focusin`** 이면 즉시 보임(d4 `enter`)이고 포커스가 바 안에 있는 동안 숨김 판정을 멈춘다. `focusout` 되면 누적 0 부터 다시 센다 |
| 동작 줄이기(`prefers-reduced-motion: reduce`) | **숨김을 하지 않는다 — 늘 보임**(대체 모션 값 없음 · 6-14 의 「이동 끈다」보다 더 줄여 아예 없음). 설정이 도중에 바뀌면(`matchMedia` change) 바로 보임 + 판정 정지 |
| 목록 없는 상태 | `empty` · `loading` · `error` 계열은 판정 자체가 없다(`start-photo-pick` 은 본문 버튼이라 늘 보임) |
| 시작 상태 | 홈에 들어올 때(방문 상세에서 돌아와 스크롤이 중간으로 되살아날 때 포함) · 시트 · 확인 창 · 토스트가 닫힐 때 · 「식당 미정」 보기 ↔ 전체 보기 바꿀 때는 **보인 상태에서 시작**(대기 없음 · 누적 0). 되살린 스크롤 위치 때문에 들어오자마자 숨는 일이 없다 — 첫 `scroll` 이벤트를 판정 시작으로 삼지 않고 복원이 끝난 다음 프레임부터 센다 |
| 시트 · 확인 창이 열려 있는 동안 | 판정 정지(뒤 화면은 딤 뒤). 바의 현재 상태(보임/숨음)는 그대로 두고, 닫히면 위 「시작 상태」로 보임 |

### 28-5. 토스트가 떠 있을 때의 순서 (13-4 · 6-11 과 한 문장)
1. 토스트(`result-toast` · `result-note` · `empty-feature-toast` · `nearby-faint-toast` 등 home 의 모든 토스트)가 **떠 있는 동안 숨김 판정을 멈춘다.** 바에 숨김 전환을 걸지 않는다.
2. **바가 숨어 있는 때 토스트를 띄워야 하면 바를 먼저 보인다.** 순서: ① 바를 보임(d4 `enter`) ② **바의 올라옴이 끝난 다음 프레임에** 토스트가 나타남(13-4 순서 ②의 「하단 바 배치가 끝난 다음 프레임」과 같은 규칙 — 토스트는 바 윗면 + `--seed-dimension-x3` 에 서므로 바가 자리 잡기 전에는 서지 않는다). 토스트 사라짐(d2)은 자기 시간대로.
3. 토스트는 **바 높이 기준 자리(레이아웃 높이)** 에 서고 바의 transform 을 따라가지 않는다 — 떠 있는 동안 바가 움직이지 않으니 토스트도 움직이지 않는다(13-4 「자리 잡은 뒤 다시 움직이지 않는다」).
4. 토스트가 사라진 뒤: 바는 보인 채로 남고 **누적 0 부터 다시** 센다(28-1). 토스트 중에 스크롤했다면 그 이동량은 세지 않는다.
5. 해당 토스트: kept-only `nearby-faint-toast` · home 에 도착해 서는 결과 토스트 · 되돌리기 토스트(되돌리기 토스트는 스크롤 위치가 되살아나도 위 「시작 상태」를 따라 먼저 보임).

### 28-6. 읽기 · 키보드
- 숨은 동안에도 바는 **화면 읽기 이름 · Tab 순서에서 빠지지 않는다**(`aria-hidden` · `inert` · `visibility: hidden` · `display: none` 모두 금지 — 화면 밖으로 나갈 뿐 DOM · 접근성 트리는 그대로). 읽기 순서에서 위치(맨 끝)도 그대로다.
- Tab 으로 바 안 버튼에 닿으면 28-4 의 `focusin` 규칙으로 **즉시 보인다** — 키보드 · 화면 읽기 사용자가 보이지 않는 곳에 포커스가 가는 일이 없다. 초점 고리 2px `--seed-color-stroke-neutral-contrast`(기존 규칙 그대로)는 바가 올라온 뒤 보인다.
- 보임 · 숨김 변화는 **화면 읽기로 알리지 않는다**(`aria-live` 없음 — 스크롤마다 낭독하면 방해). 버튼 이름은 그대로.
- 마우스 · 터치 사용자는 위로 올리면(12px) 또는 멈추면(700ms) 다시 닿을 수 있어 버튼을 잃지 않는다.

### 28-7. 이 절이 바꾸는 앞 절 · 새로 두는 것 · 확인 기준
- **13-14 ① 부품과 고정 방식에 더하는 문장**: 하단 고정 바는 화면 위치에 고정되고 상단 영역처럼 상태 전환(구분선 · 제목 · 바탕)을 갖지 않는다. **예외 하나 — home 목록 상태의 `bottom-bar`(`upload-button`)만 스크롤에 따라 28-3 의 `transform` 이동으로 숨는다.** 이 예외의 바는 본문 위에 겹쳐 서는 오버레이이고(28-3 「배치」) 높이를 바꾸지 않으므로 13-14 ⑥ 의 바 높이 계산(80, 윗선 1px 별도 — 측정 81)은 그대로다. 단 home 목록 상태는 바가 본문 높이에서 빠지므로 본문이 화면 아래끝까지 차고 목록 끝 여백(바 높이 + 안전 영역)이 그 자리를 지킨다. 그 밖 화면의 하단 바는 숨지 않는다.
- **6-3 · 6-4 의 「하단 바 높이 d4」 · 「하단 고정 바는 화면과 함께 움직이지 않는다」**: 전자는 28-3 의 이동 시간과 같은 값(d4)이고, 후자는 화면 전환(6-4)에서의 이야기라 그대로이며 스크롤 숨김과 무관하다.
- **계약과 구현 사이**: 캡처 `?state=scrolled-down` 은 목록을 「위에서 다섯 번째 카드가 머리 아래에 오는 자리」로 내리고 바를 숨긴 채, 재노출 타이머를 멈춘 상태로 연다(구현이 판정을 이 상태로 고정). 이 주소에서만 타이머를 멈추고 앱 코드에는 일반 흐름을 둔다.
- **확인 기준**:
  - 캡처: `default` 맨 위 — `upload-button` 이 보인다. `scrolled-down` — 바(윗선 · 페이드 포함)가 화면 밖에 있고 머리 · 띠는 그대로이며 목록이 화면 아래끝까지 보인다(빈 바탕 0 · 목록 끝 여백은 본문 안에 유지). 맨 끝 — 버튼이 보이고 마지막 카드가 가려지지 않는다. `empty` · `loading` · `error` — 숨김 없음.
  - measure · 조작(캡처 아님 · build-log 또는 `design/04-build/evidence/`): ⓐ 아래 64px 넘게 내리면 숨는다(63 → 보임 · 65 → 숨음 ± 판정 단위 1) ⓑ 숨은 뒤 `scrollend`(없으면 100ms 무스크롤)에서 700 ± 50ms 뒤 보인다 · 손가락이 닿은 동안 보이지 않는다 ⓒ 위로 12px 이상 올리면 보인다 · 11px 는 무시 ⓓ 보인 뒤 바로 64 를 새로 센다(보인 직후 10px 내려도 숨지 않음) ⓔ 이동 시간 200 ± 20ms · 곡선 `exit`(숨김) · `enter`(보임) ⓕ 숨은 `transform` 외에 바의 `height` · `bottom` · `padding` 변화 0 · 숨은 동안 목록 `scrollHeight` · 마지막 카드 아랫면 ↔ 바 윗면 거리 변화 0 ⓖ 버튼에 포커스가 있는 동안 숨지 않고 숨은 상태에서 Tab 으로 닿으면 보인다 · `aria-hidden` · `inert` · `visibility: hidden` 0 · Tab 순서 변화 0 ⓗ `prefers-reduced-motion: reduce` 에서 바 `transform` 변화 0(스크롤을 끝까지 내려도 보임) ⓘ 토스트가 떠 있는 동안 바 `transform` 변화 0 · 숨은 상태에서 토스트 트리거 → 바가 먼저 올라오고(바 `transform` 0 이 된 다음 프레임에) 토스트가 나타남 · 토스트 아랫면 = 바 윗면 − 12 ± 1 ⓙ 시트를 닫은 직후 · 보기 전환 직후 · 상세에서 돌아온 직후 바가 보임 · 짧은 목록과 맨 위 · 맨 끝에서 숨지 않음 ⓚ (qs-01) **숨은 상태에서 화면 아래끝까지 목록이 보임** — 본문(스크롤 영역) 아랫면 = 프레임 아랫면 ± 1(빈 바탕 0) · 프레임 아래끝 픽셀 행이 목록 · 카드 색(빈 바탕이 아님) ⓛ (qs-01) **바가 보일 때 마지막 카드 아래가 바와 겹치지 않음** — 맨 끝 카드-바 윗면 = 24(페이드 윗면 아님) 이고 마지막 카드 ∩ 바 영역 0 · 본문 `padding-bottom` ≥ 바 높이(80, 윗선 1px 별도 — 측정 81) + 안전 영역 ⓜ (qs-01) 숨음 ↔ 보임 사이 본문 높이 · `scrollHeight` 변화 0 · 바는 `position: absolute`(본문 높이에서 빠짐) · 스크롤 전 바 높이 · 윗선 · 페이드가 다른 화면 하단 바와 같음 ⓝ (qs-02) 숨은 `transform` 의 이동 거리 = 바 높이 + 안전 영역 + x5 이고 화면 안에 그라데이션 조각 0.
- **구현 필요(prototype-builder)**: ① 숨김 판정 훅 한 곳(상수 모듈: 64 · 12 · 700 · 100) + home 목록 상태의 바를 본문 위 오버레이로 바꾸고(28-3 「배치」 · 본문은 아래끝까지, 목록 끝 안쪽 여백 = 바 높이 + 안전 영역) 바 요소에 transform 한 겹(숨은 거리에 x5 포함) ② `?state=scrolled-down`(목록 5번째 카드가 머리 아래에 오도록 내림 · 숨김 고정 · 타이머 정지) · routes.json 갱신 ③ 토스트 순서(바 먼저 → 토스트) 연결 ④ 시작 상태 5곳 연결.
- **ux-writer 에게**: 새 문구 없음(버튼 · 읽기 이름 그대로 — 보임 · 숨김을 읽어 주지 않는다).
- **사용자 확인(visual-spec `uncataloged`, 필요 시 pending)**: ① 숨김 거리 64 · 위로 12 · 멈춤 대기 700ms(`llm-inferred`, 근거 law:도허티 임계 · usability:예측가능성 — 더 빨리 되돌리려면 대기만 500 으로 줄일 수 있다) ② 숨는 시간을 열림과 같게 d4(200ms)로 둔 것(6-1 의 「닫힘이 열림보다 빠르다」 원칙은 나감 이징 `exit` 로 속도감을 준다) ③ 동작 줄이기에서 숨김 자체를 끈 것(계약).
- 변경 파일: design-rules.md(28절 신설 · 13-14 · 6-4 문장 보강 · status draft). seed-map · custom-registry · visual-spec 은 부품 · 토큰 추가가 없어 고치지 않는다(`bottom-bar` 는 기존 요소).

## 29. revisit-notify 2차 「재방문 · 근처 알림 앱 실제 기능」 규칙 (rules-builder 2026-12-17 · G2 2026-12-17T22:12:01 · 계약 screens.json notification-settings · notification-disclosure · settings.app · place-detail.revisit-arrival · revisit-notification.passing · pc-226~247 · 방향 A 확정이라 시안 없음, 기존 화면 확장)
> 범위: 앱 전용 새 화면 둘(`notification-settings` · `notification-disclosure`)과 기존 화면의 새 요소 넷(`settings.app` 알림 줄 · `place-detail.revisit-arrival` 강조 · `revisit-notification` 종류 보조 글 · `passing`). **웹 모양은 바뀌지 않는다**(설정 알림 줄은 웹에서 「준비중」 배지 + 12-1 dialog 그대로). 새 SEED 토큰 · 새 Custom 부품 · 새 시간 단계 없음 — 토글 · 읽기 줄 · 안내 상자 · 하단 바는 모두 SEED 조합이다. 문구는 ux-writer(content.json) 몫이고 여기서는 **자리 · 모양 · 줄이는 순서**만 정한다.
> 근거: usability:사용자 주도권 · usability:변화제시성 · usability:예측가능성 · usability:정확성 · law:근접의 법칙 · law:자이가르닉 효과(독촉 금지) · pyramid-2 · pyramid-3 · ui-detail:A·C·D·F·G·H · ref 는 기존 설정 줄 문법(12-6 · 23-11 · 25-8).

### 29-1. 알림 설정 — 종류별 토글 줄 (`revisit-toggle` · `nearby-toggle`)
| 항목 | 규칙 | 근거 |
|---|---|---|
| 짜임 | 한 줄 = 왼쪽 글 칸(이름 `Text t5Regular` `--seed-color-fg-neutral` → 아래 `--seed-dimension-x1` → 한 줄 설명 `Text t3Regular` `--seed-color-fg-neutral-muted`) + 오른쪽 끝 SEED `Switch`(`size=32` · `tone=neutral`). 글 칸은 남는 폭을 쓰고 줄어들 수 있게(`min-width: 0`), 스위치는 줄지 않는다. 글 칸 ↔ 스위치 사이 `--seed-dimension-x4` | ui-detail:A · B · 25-8 |
| 눌림 영역 | 줄 전체가 `SwitchRoot`(라벨) 하나 — 줄 어디를 눌러도 켜고 끈다. 줄 높이 `--seed-dimension-x14` 이상, 좌우는 화면 왼쪽 선 `--seed-dimension-spacing-x-global-gutter`. 눌림 바탕 `--seed-color-bg-neutral-weak-pressed`(d1 켜짐 · d3 복귀, 6-3). 스위치만 따로 눌리는 작은 영역으로 두지 않는다 | law:피츠의 법칙 · usability:예측가능성 |
| 켜짐 모양 | `tone=neutral`(켜짐 = 먹 면) — 브랜드 색은 행동(채운 주 버튼)과 강조 점에만 쓴다(4절). 켜짐 · 꺼짐은 **손잡이 위치와 면의 무게 둘**로 가른다(색 하나에만 기대지 않음, ui-detail:H · L). 이 화면에는 채운 버튼이 없어 토글이 브랜드 색으로 우는 일도 없다 | 4절 · ui-detail:F |
| 줄 사이 | 두 줄 사이에 구분선 · 면을 두지 않는다 — 줄 높이 x14 가 이미 영역을 가른다(같은 무게의 두 줄). 화면 위(상단 바 아래) → 첫 줄 `--seed-dimension-x4` | ui-detail:C |
| 줄바꿈 | 이름은 한 줄(`nowrap`), 설명은 `copy`(낱말 단위 줄바꿈 + `balance`) · 360 에서 최대 두 줄 — 마지막 줄에 한두 글자만 남지 않는다 | ui-detail:G |
| 이름이 읽기 도구에 | 라벨 = 이름, 설명 = `aria-describedby`(설명 글 + 켜 둔 종류에 선 「멈춤」 글) — 스위치가 「켜짐」이어도 멈춤이면 그 사실이 함께 읽힌다 | usability:정확성 |
| 꺼짐 안내(`off-note`) | `off` 상태에서만, 두 줄 아래 `--seed-dimension-x3`, `Text t3Regular` `--seed-color-fg-neutral-muted`. 버튼 · 독촉 문구 · 강조 없음(고지 전에 기기 설정으로 보내지 않는다 — pc-246) | law:자이가르닉 효과 |
- 토글 구역 뒤 다음 요소(권한 상자 또는 방식 안내)는 `--seed-dimension-x6`(권한 상자) / `--seed-dimension-x12`(방식 안내 구역 머리)만큼 띄운다.
- 토글의 `checked` 는 **사용자가 켜 둔 뜻**이다. 권한이 모자라도 바꾸지 않는다(29-2).

### 29-2. 「멈춤」 표시 — 켜 두었지만 지금 오지 않음 (pc-228 ②)
- 모양: `Badge variant=weak tone=neutral size=medium`(글자 `--seed-color-fg-neutral-muted`), **켜 둔 종류의 이름 줄 끝**(이름 오른쪽 `--seed-dimension-x2`)에 서고 `nowrap`. 꺼진 종류의 줄에는 없다. 막힘 상태(`permission-denied` · `location-while-in-use`)에서만 선다 — 막힘이면서 두 토글이 모두 꺼져 있으면 상태 자체가 `off`(pc-246)라 표시도 없다.
- 위험색 · 경고색 · 브랜드 색 · 아이콘을 쓰지 않는다 — 막힘은 오류가 아니고(23-11), 켜 둔 뜻은 그대로이기 때문이다. 약한 면은 설정의 「허용 안 함」 꼬리표와 같은 무게라 한 앱 안에서 「지금 안 됨」이 같은 모양으로 읽힌다. 눌림 · 테두리 · 그림자 없음(정보 표시 — ui-detail:H).
- 채널 한 종류만 꺼졌으면(pc-233) 그 종류 줄에만 선다.

### 29-3. 방식 안내 구역 (`delivery-rules`)
- 구역 머리 `Text t6Bold` `--seed-color-fg-neutral`(다른 구역 머리 13-10 과 같은 모양 · 앞 구역과 `--seed-dimension-x12` · 머리 ↔ 첫 줄 `--seed-dimension-x3`).
- 줄 넷(`once` · `nearby-limit` · `revisit-outside` · `near-first`)은 읽기 줄이다(밤 시간 제한 줄(`night`)은 사용자 결정(2026-12-22)으로 없앴다): `Text t4Regular` `--seed-color-fg-neutral`, **눌림 면 · 아이콘 · 글머리 점 없음**(눌리는 줄로 읽히지 않게), 줄 사이 `--seed-dimension-x3`. 단 `revisit-outside` 는 앞 줄(근처 알림 상한)의 덧말이므로 앞 줄에 `--seed-dimension-x1` 로 붙인다(근접) — 이 둘이 한 묶음이다. 줄은 `copy`. 숫자(3개)가 들어 있어도 따로 키우지 않는다(한 문장이 한 뜻).
- 100곳 한도 같은 내부 숫자는 쓰지 않는다(계약 — `near-first` 한 줄이 「가까운 곳 위주」만 말한다).

### 29-4. 상태 안내 상자 (`permission-denied` · `location-while-in-use` · `no-places` · `error`)
- 한 모양: 토글 구역 아래 `--seed-dimension-x6` 에 `Callout tone=neutral`(면 `--seed-color-bg-neutral-weak` · 모서리 `--seed-radius-r3` · 글자 `--seed-color-fg-neutral`). 제목 `CalloutTitle`(`t5Bold`) → 아래 `--seed-dimension-x2` → 설명 `CalloutDescription`(`t4Regular`). `positive` · `warning` · `critical` 면을 쓰지 않는다(7절 — 확인 · 안내 상자는 종이 톤 한 가지). 전폭 중앙 정렬 빈 화면 짜임(Q-033)은 쓰지 않는다 — 토글이 화면에 남는 **부분 상태**라 `home.error` 띠와 같은 문법이다.
- 상자는 **한 번에 하나**다(우선순위 `unsupported > error > permission-denied > location-while-in-use > no-places`, pc-234). 겹치는 사실은 위 상자가 이기고 아래 것은 말하지 않는다.
- `error` 상자의 설명은 「켜지 못한 알림은 꺼진 채 그대로」라는 사실이 이미 있다 — 이때 토글은 **꺼진 모양**이다(토글 모양과 말이 어긋나지 않게).
- 설명 글이 두 줄 이상이어도 마지막 줄에 한두 글자만 남지 않는다(`copy`).

### 29-5. 모자란 권한 읽기 줄 (`missing-permission-row`) — `permission-denied` 만
- 위치: 상자(29-4) 아래 `--seed-dimension-x2`, 다섯 줄이 한 묶음(위→아래: 알림 권한 → 위치 권한 → 정확한 위치 → 재방문 알림 채널 → 근처 알림 채널). **모자란 것만** 선다(0개 줄은 만들지 않는다). 채널 줄은 이름에 종류가 있어 어느 종류인지 분명하므로 그 종류 토글 곁에 따로 두지 않고 같은 묶음에 모은다 — 고칠 곳이 한 군데(휴대폰 설정)라 한 곳에서 읽는다.
- 줄 모양: 읽기 줄 — `ListItem` 일반 줄, 이름 `t4Regular` `--seed-color-fg-neutral` · 높이 `--seed-dimension-x12`(설명이 붙는 정확한 위치 줄은 `--seed-dimension-x14`, 설명 `Text t3Regular` `--seed-color-fg-neutral-muted` · 이름과 `--seed-dimension-x1`). **눌림 면 · › · 테두리 · 포커스 없음**(receipt `attach-target` 읽기 줄과 같은 문법, ui-detail:H) · 줄 사이 `--seed-color-stroke-neutral-muted` 1px(구분선은 한 종류, 13-14).
- 묶음 끝 `denied-note` 는 마지막 줄 아래 `--seed-dimension-x3` · `Text t3Regular` `--seed-color-fg-neutral-muted`(독촉하지 않는 한 줄).
- 이름 앞 점 · 아이콘 · 색 표시를 두지 않는다 — 줄이 「할 일」이 아니라 「지금 모자란 것」을 읽는 목록이기 때문이다. 해결 행동은 아래 하단 바 하나로만 간다(ui-detail:F).

### 29-6. 하단 고정 바 — 이 화면의 주 행동
- `primaryAction = single` 인 상태(`permission-denied` · `location-while-in-use` · `no-places` · `error`)의 주 버튼(`open-os-settings` · `start-photo-pick` · `retry`)은 **26-6 의 같은 하단 고정 바**에 선다: 전폭 `ActionButton variant=brandSolid size=large`(높이 `--seed-dimension-x13`) · 좌우 `--seed-dimension-spacing-x-global-gutter` · 위 `--seed-dimension-x3` · 아래 `--seed-dimension-x4` + `--seed-dimension-spacing-y-screen-bottom` · 윗선 `--seed-color-stroke-neutral-muted` 1px · 페이드 `--seed-dimension-x5`. 바가 있는 상태의 본문 아래 여백 = 바 높이 + `--seed-dimension-x4`(방식 안내 마지막 줄이 가려지지 않게).
- `default` · `off` · `unsupported` 에는 바가 없다(주 행동 없음 — 같은 무게 토글 화면). 채운 버튼은 화면에 **하나**다. 바 위치는 상태마다 바뀌지 않는다(Q-040).

### 29-7. `unsupported` — 사실 한 줄만
- 상단 바 아래 `--seed-dimension-x4` 에 `Callout tone=neutral` 하나, 설명 `t4Regular` **`--seed-color-fg-neutral`**(안내의 본체라 muted 로 낮추지 않는다 — ui-detail:A). 토글 · 방식 안내 · 버튼 · 하단 바 없음(다시 해도 낫지 않는 원인).

### 29-8. 사전 고지 (`notification-disclosure.default`)
| 항목 | 규칙 | 근거 |
|---|---|---|
| 구성 | 상단 바(`plain` · 뒤로 + `nav-title` t5Bold) → 제목 → 읽는 줄 3개 → (남는 면) → 하단 바. 그림은 없다(공급된 에셋 없음 · 생성하지 않음 — M 룰). 남는 면은 비워 두고 눈은 제목 → 세 줄 → 버튼으로 내려간다 | ui-detail:M · law:밀러의 법칙 |
| 제목 | `Text t7Bold` `--seed-color-fg-neutral`(3절 질문·소개 제목), 상단 바 아래 `--seed-dimension-x6`, `copy`. 이 화면의 1순위 글자 | ui-detail:A |
| 읽는 줄 3개 | 각 줄 = 앞 아이콘(기존 `svgs` — 1줄 `pin` · 2줄 `lock` · 3줄 `gear`, 크기 `--seed-dimension-x6`, 색 `--seed-color-fg-neutral`, `aria-hidden`) + `--seed-dimension-x3` + 글 `Text t4Regular` `--seed-color-fg-neutral`(`copy`). 아이콘은 첫 줄 글자의 세로 가운데에 맞춘다. 제목 ↔ 첫 줄 `--seed-dimension-x6`, 줄 사이 `--seed-dimension-x5`. 번호 · 글머리 · 면 · 눌림 · 테두리를 쓰지 않는다 — 순서가 있는 단계가 아니라 서로 다른 뜻 셋이고, 읽기 줄이 버튼처럼 보이지 않아야 한다 | ui-detail:H · law:근접의 법칙 |
| 글이 길어도 | 360 에서 줄당 최대 세 줄, 말줄임 없음 · 줄 마지막에 한두 글자만 남지 않음. 「항상 허용」 한 낱말이 줄 가운데서 끊기지 않는다 | ui-detail:G |
| 하단 바 | 29-9 | |
- 이 화면은 **이 앱이 위치를 어떻게 쓰는지를 처음으로 밝히는 자리**라 읽는 글이 시스템 창 전에 첫 화면에 다 보여야 한다 — 360×800 에서 세 줄이 스크롤 없이 하단 바 위에 보이는지 `measure` 로 확인한다(29-15).

### 29-9. 사전 고지 하단 바 (`agree-and-continue` · `decline-disclosure` · `scope-note`)
- 바 안 위에서 아래: 범위 한 줄 `scope-note`(`Text t3Regular` `--seed-color-fg-neutral-muted`, 왼쪽 gutter 선) → `--seed-dimension-x3` → 주 버튼 `agree-and-continue`(`brandSolid large` 전폭) → `--seed-dimension-x1` → 보조 `decline-disclosure`(`ActionButton variant=ghost size=large` 전폭, 글자 `--seed-color-fg-neutral-muted`가 아니라 SEED ghost 기본 글자색을 쓴다 — 거절이 숨지 않게). 둘 다 눌림 영역 높이 `--seed-dimension-x13`.
- 채운 버튼은 하나(`agree-and-continue`). 「나중에」는 불이익 없는 길이라 **같은 폭 · 같은 높이**로 눌림이 쉽되 채우지 않는다(ui-detail:F · H, usability:사용자 주도권). 두 버튼 사이에 구분선 · 「또는」 글을 두지 않는다.
- 상단 바 뒤로 가기 = 「나중에」와 같다(요청 없이 알림 설정 `off` 로 돌아감).
- 범위 한 줄은 눌림 직전에 읽혀야 하므로 **버튼 위**에 둔다(아래에 두면 누르고 나서 읽는다).

### 29-10. `always-guide` — 「항상 허용」 안내
- 상단 바 · 제목 자리 · 제목 모양은 29-8 과 같다(제목 `always-title`). 제목 아래 `--seed-dimension-x4` 에 안내 `always-help` — `Text t4Regular` `--seed-color-fg-neutral`(길 안내가 본체라 muted 로 낮추지 않는다), `copy`, 「→」 앞뒤에서만 줄이 바뀌고 낱말 가운데서 끊기지 않는다.
- 하단 바: 위에서부터 `always-later-note`(`t3Regular` muted, 왼쪽 gutter 선) → `--seed-dimension-x3` → 주 `open-os-settings`(`brandSolid large`) → `--seed-dimension-x1` → `later-always`(`ghost large`). 29-9 와 같은 짜임 — 두 상태의 바가 같은 자리에 선다.
- 독촉하지 않는다 — 「나중에」가 같은 크기 눌림 영역으로 남는다(pc-230).

### 29-11. `settings.app` — 알림 줄 요약 값 (pc-228 ③ · pc-241)
| 항목 | 규칙 | 근거 |
|---|---|---|
| 줄 | 보통 이동 줄 — `ListItem`, 이름 `--seed-color-fg-neutral`(12-2 의 어두운 줄이 아니다) · 이름 아래 `--seed-dimension-x1` 에 설명 `notification-row-body` `Text t3Regular` `--seed-color-fg-neutral-muted` · 줄 높이 `--seed-dimension-x14`(설명 줄이 있어 한 칸 키움 — 처리방침 두 줄 줄 선례) · 오른쪽 끝 `›`(`--seed-color-fg-neutral-subtle`, 다른 이동 줄과 같은 자리) + 값. 「준비중」 배지 · dialog 없음(웹과 달리) | 12-6 · 13-8 |
| 값(꺼진/켜진) | 「재방문 · 근처」 · 「재방문」 · 「근처」 · 「꺼짐」은 **글자만**: `Text t4Regular` `--seed-color-fg-neutral-muted`, `›` 앞 `--seed-dimension-x2`, `nowrap` | ui-detail:A |
| 값(막힘) | 「권한 필요」 = 알림 설정의 「멈춤」과 같은 **약한 면 배지**(`Badge variant=weak tone=neutral size=medium`) — 한 앱 안에서 「켜 두었지만 지금 오지 않음」이 같은 모양이다. 값 글자만으로 보면 평범한 꺼짐과 구분이 약해진다 | usability:일관성 |
| 값(쓸 수 없음) | 「쓸 수 없음」 = `Badge variant=outline tone=neutral size=medium`(테두리만 — 23-11 ④ · 12-2 의 「쓸 수 없는 것」 모양) | 23-11 |
| 줄바꿈 | 값은 한 줄 고정, 줄이 모자라면 **설명 글이 줄어든다**(설명은 `copy` · 360 에서 두 줄 · 세 줄까지 허용하되 줄 높이가 x14 아래로 줄지 않고 마지막 줄에 한두 글자만 남지 않는다) | ui-detail:G |
- 설정 화면의 다른 줄 · 구역 순서(12-6 · 25-8)는 그대로다 — 서비스 구역 안, 「서비스 소개 다시 보기」 아래.

### 29-12. `place-detail.revisit-arrival` — 알림이 가리킨 방문 줄 강조 (pc-237)
| 항목 | 규칙 | 근거 |
|---|---|---|
| 대상 | 알림에 든 방문 id 의 `history-row`(`VisitCard`) **한 줄만**. 「지금 가장 최근 방문」이 아니다. 그 방문이 이미 지워졌으면 강조 없이 연다(그 상태는 `default` 와 같은 모양이다) | pc-237 |
| 위치 | 이미 상단 바 아래에 온전히 보이면 움직이지 않는다. 가려지면 보이는 영역(상단 바 아랫면 ~ 화면 아랫면)의 세로 가운데로 **즉시**(전환 · 부드러운 스크롤 없음) 옮겨 연다 — 열린 위치라 화면이 열린 뒤 움직이지 않는다 | usability:변화제시성 |
| 모양 | 줄 바탕만 `--seed-color-bg-brand-weak`(연한 브랜드 면 — 한 화면 강조 점 1곳, 4절). 줄 안 글자 색 · 크기 · 칸 · 높이는 바뀌지 않는다(자리가 밀리지 않는다). 테두리 · 그림자 · 점 · 라벨 추가 없음 — 이 알림이 가리킨 줄 하나만 눈에 띄는 것이 목적이다 | ui-detail:H · 4절 |
| 시간 | 켜짐 `--seed-duration-d3` · `--seed-timing-function-enter` → **머묾 1500ms**(판정 값 · SEED 토큰이 아니라 상수 한 곳) → 꺼짐 `--seed-duration-d6` · `--seed-timing-function-easing`. 화면 전환(들어가기 d5)이 끝난 뒤에 시작한다. 한 번만 — 다시 들어오기 전까지 반복하지 않는다 | 6절 |
| 움직임 줄이기 | 켜짐 · 꺼짐 전환 없이 바로 켜졌다 머문 뒤 꺼진다(투명도 대체 없음 — 이미 투명도 전환이 전부다). 머묾 시간은 같다 | 6-14 |
| 읽기 도구 | 강조된 줄에는 보이지 않는 글 `arrival-row-label`(「알림에서 열어 본 방문」)을 줄 이름 **앞**에 붙여 읽게 한다(`VisuallyHidden`). 화면 크기 · 줄 높이를 바꾸지 않는다. 강조가 꺼져도 읽기 글은 남는다(그 줄이 무엇인지는 사라지지 않는다) | usability:정확성 |
- 대비: 강조된 줄 바탕 위 글자(먹 · 보조 먹)가 4.5:1 이상인지 `measure` 로 본다(29-15). 눌림 바탕 `--seed-color-bg-neutral-weak-pressed` 와 같은 색을 쓰지 않는다 — 강조는 눌림처럼 읽히면 안 된다(ui-detail:H).

### 29-13. `revisit-notification` — 종류 보조 글 · `passing`
- **종류 보조 글(`kind-label`)**: 알림 카드 머리(앱 로고 + 앱 이름 `t3Medium` muted) **같은 줄**, 앱 이름 오른쪽에 작은 점(CSS 원 · `--seed-dimension-x1` · `--seed-color-fg-neutral-subtle` · `aria-hidden`) → 종류 글 `Text t3Regular` `--seed-color-fg-neutral-muted`. 간격은 머리 줄 `gap x2` 그대로. 종류 글은 **줄지 않는다**(`flex: none` · `nowrap`) — 좁으면 앱 이름이 먼저 말줄임된다. 새 면 · 칩 · 색 없음. `default` · `unrated` · `passing` 에 같은 자리에 선다(`rated` 는 확인 상자 상태라 없다). 갱신된 알림(pc-226 · 근처 → 재방문)도 같은 자리의 글만 바뀐다.
- **`passing`**: 카드는 `default` 와 같은 틀(사진 있으면 스크림 + 사진, 없으면 종이 면 + 그릇) 위에 **식당 이름(`t7Bold`) + 한 문장(`t4Regular` · 최대 2줄 · `copy`)** 만 선다. 평가가 있으면 `default` 의 22-2 와 같은 줄임 규칙(끝에서부터: 이유 → 평가 → 메뉴 · 평가 `t4Bold`)이다. **도장 줄(n번째 + 지난 방문 날짜)을 내지 않는다** — 날짜 줄 없는 「n번째」는 이번 방문 수로 읽혀 거짓 정보가 되고(23-8 · pc-168), 지나가며 보는 알림이라 한 문장이 주인공이다. 펼침 단추 · 평가 버튼 · 확인 상자 없음(계약 pc-239). `mock-note` 곁글은 다른 상태와 같은 자리에 선다.
- 잠금화면에 식당 이름 · 메뉴를 어디까지 보일지(계약 ⑥)는 이 시안 카드와 같은 수준이다(시안 = 실제 알림 문장 모양의 기준).

### 29-14. 접근성 · 모션 요약
- 시간 · 이징은 6절 값만 쓴다(새 단계 없음). 새로 쓰는 것: 강조 d3/d6(29-12) · 토글 눌림 d1/d3(6-3 · SEED 값) · 스위치 손잡이 이동(SEED 값 그대로 — 고치지 않는다).
- 움직임 줄이기에서 SEED 스위치 전환은 SEED 기본을 따르고(고치지 않음), 강조는 29-12 대로 전환 없이.
- 포커스: 줄 전체(스위치 라벨)에 포커스 링, 읽기 줄은 포커스 없음. 하단 바 버튼 포커스 순서는 보이는 순서(범위 글 → 주 → 보조).

### 29-15. 확인(measure) 항목 (구현 뒤 `design/04-build/evidence/` · 390×844 · 360×800 둘 다)
ⓐ 토글 줄: 높이 ≥ `--seed-dimension-x14` · 눌림 영역이 줄 전체(스위치 밖 글 칸 눌러도 켜짐) · 이름 아랫면 ~ 설명 윗면 = x1 · 글 칸 ↔ 스위치 x4 · 스위치 오른쪽 끝 = 오른쪽 gutter 선 · 이름 · 「멈춤」 한 줄 ⓑ 「멈춤」 배지가 이름과 같은 줄에 있고 넘치지 않음(360 에서 줄 높이가 늘지 않음) · 꺼진 종류에는 없음 ⓒ 방식 안내 줄 사이 x3 · `revisit-outside` 는 앞 줄과 x1 · 마지막 줄 한두 글자 고아 없음 ⓓ `permission-denied` 360×800: 상자 → 모자란 줄 → 방식 안내 순서 · 하단 바가 본문 마지막 줄을 가리지 않음(본문 아래 여백 확인) · 하단 바 y 가 다른 상태와 같음 ⓔ 읽기 줄(모자란 권한 · 방식 안내 · 고지 줄)에 눌림 면 · › · 포커스 없음 ⓕ 고지 `default` 360×800: 제목 + 세 줄이 스크롤 없이 하단 바 위에 보임 · 줄 아이콘 가운데선이 첫 줄 글자 가운데선과 ±1px · 하단 바의 범위 글 ~ 주 버튼 x3 · 주 ~ 보조 x1 · 두 버튼 높이 같음 · 채운 버튼 하나 ⓖ `always-guide` 바 y 가 `default` 와 같음 ⓗ `settings.app` 알림 줄: 높이 ≥ x14 · 값 한 줄 · 값 + › 가 오른쪽 gutter 안 · 360 에서 설명이 세 줄 이하이고 고아 없음 · 「권한 필요」 배지가 알림 설정의 「멈춤」과 같은 variant ⓘ `revisit-arrival`: 강조 줄 바탕 색 = `--seed-color-bg-brand-weak` · 강조 중 줄 높이 · 글자 위치가 강조 전후 같음(자리 이동 0) · 강조 중 글자 대비 ≥ 4.5:1 · 강조가 가려지지 않은 위치(바 아래)에서 시작 · 다른 줄은 강조 없음 · 1500ms 뒤 꺼짐 · 움직임 줄이기에서 전환 없음 ⓙ `kind-label`: 카드 머리가 한 줄 · 360 에서 종류 글이 줄지 않고 앱 이름이 말줄임 · `passing` 에 도장 줄 없음.

### 29-16. 다음 담당에게 · 사용자 확인 · 변경 기록 (rules-builder 2026-12-17)
- **ux-writer 에게**: 새 문구 요청 없음. 단 ① `revisit-notification.unrated.kind-label` 키가 없다 — seed-map 은 `default.kind-label` 값을 같이 쓰도록 이었다(`default.mock-note` 를 세 상태가 같이 쓰는 선례). 따로 두고 싶으면 키를 더해 알려 주면 연결을 바꾼다 ② `notification-settings` 의 `delivery-rule-revisit-outside` 는 앞 줄(`nearby-limit`)의 덧말로 읽혀야 한다 — 단독으로 읽어도 뜻이 통하는지 확인 ③ 「멈춤」과 「권한 필요」 두 말이 같은 사실이라 한 말로 모을 수 있으면 모으는 편이 한 앱 안에서 더 일관된다(지금은 위치가 다른 화면이라 둘로 둠).
- **구현 필요(prototype-builder)**: `Switch` 줄 컴포넌트 한 개(이름 · 설명 · 멈춤 표시 슬롯) · 읽기 줄 · 안내 상자 · 하단 바(26-6 재사용) · `settings.app` 알림 줄 · `VisitCard` 의 도착 강조(`highlight`)와 머묾 상수 한 곳(1500) · `NotificationPreview` 의 `kindLabel` · `variant=passing`. `Switch` 의 `aria-describedby` 에 멈춤 글 연결. 색은 모두 SEED 토큰 — hex · 직접 값 금지.
- **사용자 확인(visual-spec `uncataloged`, status pending)**: ① 토글 줄 높이 x14 · 토글 켜짐을 먹(tone=neutral)으로 둔 것 ② 「멈춤」 약한 면 배지를 이름 줄 끝에 두는 것 ③ 고지 읽는 줄의 앞 아이콘(pin · lock · gear)과 줄 사이 x5 ④ 범위 한 줄을 하단 바 안 버튼 위에 두는 것 ⑤ 알림 줄 높이 x14 와 「권한 필요」를 약한 면 배지로 하는 것 ⑥ 도착 강조의 머묾 1500ms · 연한 브랜드 면 · 즉시 이동 ⑦ `passing` 에서 도장 줄을 내지 않는 것 ⑧ 고지 화면에 그림이 없는 것(필요하면 그림 제작 배정).
- **변경 기록**: design-rules.md(29절 신설 · status draft) · seed-map.json(`settings.app` · `place-detail.revisit-arrival` · `revisit-notification.passing` · `notification-settings` 7상태 · `notification-disclosure` 2상태 · `revisit-notification.default/unrated` 에 `kind-label`) · custom-registry.json(`NotificationPreview` · `VisitCard` 변경, 새 Custom 없음) · visual-spec.json(두 화면 신설 + settings · place-detail · revisit-notification 보강). content.json · direction.md · `src/preview/` 는 고치지 않았다(방향 A 확정 유지).

## 30. first-run 「첫 진입 개선」 규칙 (rules-builder 2026-12-27 · G2 2026-12-27T19:08:18 · 계약 screens.json onboarding · home · register-confirm · scan · flows F1 · F26 ~ F28 · 시안 src/preview/fr-a)

> **status draft.** 2안은 2026-12-27 **FRA 「두 재료, 한 장의 기록」** 으로 정해졌다(direction.md · 다른 안은 폐기). 이 절이 12-7 · 14-2(온보딩 두 행) · 23-1 ~ 23-4 · 23-6(빈 홈) · 24 의 겹치는 값을 이긴다.

### 30-0. 폐기 목록 (다시 만들지 않는다)
`onboarding-share-card` · `ShareCard size=mini` · 2쪽 공유 소개 · 온보딩의 `onboarding-steps` · 온보딩 3쪽의 `PickedPhotoBundle` 과 체크 판 · 한 장/여러 장 설명 · `onboarding.permission-denied` 화면 상태(14-2 2행 그림 포함) · 빈 홈의 `empty-steps-line` 과 그림 접기 순서 · 1쪽 본문 「두 덩어리 · 네 줄」(`TwoLines`). scan.default 의 `PickedPhotoBundle stage=compact` · `NumberedSteps` 와 식당 상세의 `share-card` 는 그대로다.

### 30-1. 온보딩 골격과 글씨 1.3배 (fr-05 · usability:이해가능성 · pyramid-3 · law:제이콥의 법칙)
위 → 아래: 윗줄 → 정의 슬롯 → **[가운데: 그림 틀 → 제목 → 본문]** → 아래 영역. 윗줄 · 정의 슬롯 · 아래 영역은 `flex: none`, 가운데만 늘고 준다.

| 요소 | 값 | 근거 |
|---|---|---|
| 윗줄 | 최소 높이 `--seed-dimension-x14`(글이 커지면 자란다). 시작점 · 교체 모션은 24-3 · 24-4 · 24-9 그대로 | 24 |
| 정의 슬롯 | 아래 여백 `--seed-dimension-x4`. `t3Regular` muted. `nowrap` · 말줄임을 쓰지 않는다. 세 쪽 같은 높이(1쪽 글을 2 · 3쪽에도 겹쳐 두고 숨김) | fr-05 |
| 겹쳐 재기 | 그림 · 글 · 정의 슬롯 · **아래 영역**은 세 쪽 것을 같은 격자 칸에 겹쳐 두고(`grid-area: 1 / 1`) 지금 쪽만 보인다(`visibility` · `aria-hidden`). 아래 영역은 **아래로 붙인다**(`align-self: end`). 칸 높이는 3쪽이 정하므로 그림 틀 높이 · 제목 y 는 세 쪽이 같고, 주 버튼 y 만 1 · 2쪽(바닥)과 3쪽(위)이 다르다(30-2) | 계약 · pv-fr-14 |
| 그림 틀 | 좌우 = 화면 좌우 여백 안 전폭 · `--seed-radius-r4` · 면 `--op-brand-weak`. **남는 높이를 채운다**: `flex: 1 1 calc(--seed-dimension-x16 × 5)` · 상한 `calc(--seed-dimension-x16 × 7)` · 최소 = 세 그림의 내용 최소 높이. 화면 높이 전환 지점은 두지 않는다 | ui-detail:M · pv-fr-14 |
| 제목 | `t7Bold` · 틀 아래 `--seed-dimension-x4` | ui-detail:A |
| 본문 | `t4Regular` muted · 제목 아래 `--seed-dimension-x3` · **문장마다 한 줄**(`Sentences`, 좁으면 낱말 경계에서 줄바꿈) | 30-3 |
| 1.3배에서 넘치지 않는 순서 | ① 그림 틀이 먼저 준다(세 쪽 함께. 2쪽 그림은 재료 칸이 줄고, 칸 속 글은 줄거나 잘리지 않는다) ② 그래도 모자라면 아래 「낮은 화면」 순서 ③ 글 크기 고정 · `maxLines` · 말줄임은 어디에도 쓰지 않는다 | fr-05 |
| 낮은 화면 | 넘칠 때만 아래 「낮은 화면」을 따른다. 넘치지 않으면 이 표 그대로다 | gx-01 |
| 시안 실측(참고) | 기본 글씨 틀 높이 390×844 443 · 360×800 399, 제목 y 549 · 505. 1.3배 405.6 · 320.6, 제목 y 517 · 432. 네 조합 모두 세 쪽 같고(1 · 2쪽의 본문과 점 사이 빈 곳은 이 골격의 결과다: 3쪽은 본문 상자와 점 사이가 20(구조 최소)이라 틀을 더 키우면 3쪽 내용이 밀리거나 제목 y 가 쪽마다 달라진다, pv-fr-20) 가운데 스크롤 0 · 문서 가로 넘침 0(`design/03-rules/preview-measure-first-run.json`). 구현 값은 measure 로 다시 잰다. 실제 폰은 미확인 | - |

**낮은 화면 — 제목 · 설명 · 안내를 자르지 않는다 (gx-01 · 갤럭시 실기 2026-12-28 · pyramid-3 · usability:이해가능성):** 실제 폰은 화면 확대 때문에 CSS 338×734(시스템 바 위 24 · 아래 48 안팎 포함)까지 작아진다.

- **들어가는 조건:** 위 표의 골격으로 놓았을 때 세 쪽 중 하나라도 가운데 영역이 넘친다(`scrollHeight − clientHeight` > 1px). 실제로 재서 정하고 화면 크기 · 글씨 배율 · 미디어 쿼리로 정하지 않는다. 첫 그리기 전에 판정한다(30-10 과 같은 방식 · 깜박임 없음). 창 크기 · 글꼴이 바뀔 때만 다시 잰다.
- **글 자리를 쪽마다 따로 잰다:** 각 쪽의 가운데 영역은 **그 쪽의** 점 줄 윗면(아래 묶음의 위 여백 `--seed-dimension-x3` 은 남긴다)까지다. 1 · 2쪽이 3쪽의 두 버튼 높이에 묶이지 않는다. 버튼 · 점의 자리는 30-2 그대로다(지금과 같다).
- **그림 틀 높이는 여전히 세 쪽 하나:** 쪽마다 (그 쪽 가운데 영역 − 그 쪽 글 높이)를 재고 **가장 작은 값**을 세 쪽에 쓴다(상한 x16×7). 그래서 그림 틀 y · 높이, 제목 y 는 쪽을 넘겨도 같다. 글 자리는 세 쪽을 겹쳐 재지 않고 각자 잰다.
- **그림 최소 높이** `calc(--seed-dimension-x16 × 2.5)`. 이 높이 안에서 세 그림이 서야 한다: 1쪽 사진 최소 x16×2 그대로, 3쪽 묶음 최소 `calc(--seed-dimension-x16 × 1.5)`, 2쪽은 30-4 「낮은 화면」. 그림 안 글은 글자 크기를 줄이거나 `scale` 로 줄이지 않고, 줄을 반만 보이게 자르지 않는다(빼려면 통째로).
- **그래도 모자랄 때 순서(한 단계씩, 들면 멈춘다):** ① 그림 틀을 최소까지(2쪽은 30-4 「낮은 화면」 ①~⑥) ② **틀이 최소보다 낮아지거나, ① 뒤에도 2쪽 그림이 틀에 안 들면** 그림을 빼기 전에 글 위 여백 `--seed-dimension-x4` → `--seed-dimension-x2`, 제목 ↔ 본문 · 안내 `--seed-dimension-x3` → `--seed-dimension-x2` (세 쪽 함께)로 줄여 틀 높이를 다시 재고 2쪽 ①~⑥ 을 다시 맞춘다 ③ 그래도 안 들면 그림 틀을 **세 쪽 모두** 생략(30-10 「그림은 들 때만」 — 반쯤 줄인 그림을 두지 않는다. 그림의 대체 글은 따로 옮기지 않는다) ④ 마지막으로 가운데 영역 세로 스크롤(`overflow-y: auto` · 밀기는 가로 우세일 때만). 제목 · 본문 · 안내 · 버튼 · 로그인 한 줄은 어느 단계에서도 빼거나 `maxLines` · 말줄임을 쓰지 않는다.

- **그림을 모두 뺀 때의 글 자리 (③ 에서만 · fr-r4-02 · ui-detail:M · B):** 글 묶음(제목 → 본문 · 안내)을 가운데 영역의 세로 가운데에 둔다. 단 **제목 y 는 세 쪽 같게** — 위 여백을 쪽마다 따로 정하지 않고 `(그 쪽 가운데 영역 − 그 쪽 글 높이) ÷ 2` 의 **가장 작은 값** 하나를 세 쪽에 똑같이 더한다(0 미만이면 0 · ④ 스크롤이면 0). 점 · 버튼 자리는 30-2 그대로다. 글 크기 · 정렬은 그대로다.

**셈(338×734 · 안전 영역 24 · 48 · 글씨 1.3 · 흉내 실측 `design/04-build/evidence/first-run-low-screen.json` · build-log 2026-12-28):** 가운데 영역 윗면 ≈ 119, 아랫면은 1 · 2쪽 586 · 3쪽 475. 글 묶음 높이(② 적용) 1쪽 ≈ 168 · 3쪽 ≈ 161(안내 상자 세 줄). **쓸 수 있는 틀 ≈ 195**(3쪽이 정함 · ② 를 쓰기 전에는 ≈ 183). 2쪽은 ①~④ 뒤 종이 내용 164 + 종이 위아래 16 + 틀 안쪽 20 = **200 → 안 듦**(≈ 221 이라던 앞 셈은 폐기). ⑤(종이 위아래 16 → 8) 뒤 **192 → 여유 ≈ 3**. 글꼴 · 반올림으로 모자라면 ⑥(틀 안쪽 20 → 12) 뒤 **184 → 여유 ≈ 11**. 1쪽 사진 195 − 32 = 163(최소 128) · 3쪽 묶음 195 − 44 = 151(최소 96). 안내 상자가 한 줄 더 늘면 틀 ≈ 171 이라 2쪽이 안 들어 ③ 과 세로 가운데로 간다. 실제 휴대폰은 미확인.

### 30-2. 아래 영역 · 두 버튼 (ui-detail:F · H · usability:사전방지성 · fr-06 · vis-04)
| 요소 | 값 |
|---|---|
| 여백 | 위 `--seed-dimension-x3` · 아래 `--seed-dimension-x3` + 안전 영역 |
| 점 줄 | `PageDots` 그대로 · 주 버튼 바로 위(점 줄 아래 `--seed-dimension-x4`) · 버튼과 함께 움직인다 |
| 주 버튼 | `ActionButton brandSolid large` 전폭 · 모서리 `--seed-radius-r1`. 높이는 고정하지 않는다(글이 크면 자람) |
| 영수증 버튼 | `ActionButton neutralOutline large` 전폭 · 모서리 r1 · 주 버튼 아래 `--seed-dimension-x2`. **ghost 를 쓰지 않는다**(글자만 있으면 처음 보는 사람이 버튼으로 읽지 못한다). 채우지 않은 약한 모양 |
| 로그인 한 줄 `receipt-login-hint` | 영수증 버튼 아래 `--seed-dimension-x1`(같은 묶음) · `t3Regular` muted · 가운데 · 두 줄 허용. 로그인 상태면 글을 감춘다(온보딩 3쪽은 주 버튼 y 를 지키려고 그 높이를 비워 두고, 빈 홈은 자리도 없앤다) |
| 1 · 2쪽 | **보조 자리를 두지 않는다.** 점 + 주 버튼이 바닥에 선다(아래 여백 x3 + 안전 영역). 3쪽만 영수증 버튼 + 안내 줄만큼 주 버튼이 올라간다. 시안 390×844: 1 · 2쪽 주 버튼 y 780 · 3쪽 698(screens.json onboarding 「[하단 자리]」) |
| 연달아 누름 | 3쪽으로 넘어가 **3쪽의 버튼이 모두 보인 때**(`start-photo-pick` · `start-receipt`)부터 0.3초(`--seed-duration-d6`)를 센다. **그 사이에 시작한 누름(pointerdown · 키 누름)은 늦게 떼도 무시한다** — 떼는 시각이 아니라 누르기 시작한 시각으로 판정한다. 2쪽 「다음」 자리(390 시안 y 780 ~ 832)가 3쪽 「영수증으로 남기기」(758 ~ 810)와 겹치므로, 자리를 옮긴 것만으로는 빠른 두 번 누름을 다 막지 못한다(usability:사전방지성 · llm-inferred) |
| 화면 아래 여백 예외 | 온보딩 · 빈 홈 하단은 `--seed-dimension-spacing-y-screen-bottom` 대신 `--seed-dimension-x3`(세 겹 묶음이 올라가 그림이 줄지 않게) — visual-spec `uncataloged` |
| **두 줄이 될 수 있는 큰 버튼** (이 묶음 전폭 버튼 모두: 온보딩 · 빈 홈 · 안내 시트 · register-confirm · 정리 결과의 `large` · `medium`, fr-r1-01 · ui-detail:G) | 글이 한 줄에 안 들면 낱말 경계(`keep-all` · `balance` · 가운데)에서 두 줄이 되고 **높이가 자란다**. 고정 높이 · `nowrap` · 말줄임 · 글 줄이기 금지. 최소 높이 `large` `--seed-dimension-x13` · `medium` `--seed-dimension-x12`, 위아래 안쪽 `--seed-dimension-x2`, 좌우 안쪽 여백은 그대로. 390 · 360 × 글씨 1.0 · 1.3 모두 **글이 테두리 밖으로 나가지 않는다**. 시트의 두 버튼(30-8)은 한쪽이 두 줄이면 둘 다 같은 높이 |

### 30-3. 1쪽 (law:인지 부하 · usability:이해가능성)
그림: 판 안쪽 `--seed-dimension-x4` 의 음식 사진(`--seed-radius-r3` · cover · center 62%) + 오른쪽 아래 도장 판(24-9 그대로). 사진 최소 높이 `calc(--seed-dimension-x16 × 2)`. 본문은 `intro-body` 두 문장 = 390 기본 글씨에서 두 줄. **도장 속 글자는 그림의 일부라 글자 배율을 타지 않는다**: 도장 판 안에서 `--seed-font-size-t1` · `t4` 와 `--seed-line-height-t1` · `t4` 를 각 `-static` 값으로 되돌린다(pv-fr-15 · 화면 읽기 이름은 그대로 `aria-label`).

### 30-4. 2쪽 `onboarding-inputs` — `JournalSheet variant=inputs` (FRA · law:근접의 법칙 · law:유사의 법칙 · pc-263)
틀 안 `--seed-dimension-x2_5` 안쪽에 종이 한 장(면 `--seed-color-bg-layer-default` · r3 · `--seed-shadow-s2`), 가운데 1px `--op-line` 로 나눈 두 열(열 안쪽 x3). 두 열은 같은 짜임이고 **재료(+이름) → 화살표 → 머리글 → 칸이 열 가운데 한 축**에 선다. 열의 내용은 세로 가운데에 모은다(pv-fr-03 · 04).

| 순서 | 왼쪽 `onboarding-input-photo` | 오른쪽 `onboarding-input-receipt` |
|---|---|---|
| 재료 | 인화 사진(흰 테 x1 · 아래 x3 · -4° · 테이프 `--op-brand-weak-pressed`) | 영수증 종이(찢긴 아래 · 글자 없는 선 · +3° · 같은 테이프) |
| 재료 칸 | 재료 + 이름이 한 묶음(사이 x2), 아래로 붙여 두 열의 이름 y 를 같게. `flex: 1 1 0` · 최대 `calc(--seed-dimension-x16 × 3)` · 최소 x14 · 크기 컨테이너. 사진 너비 `min(88cqw, 100cqh − x12)`(기울인 바깥 상자가 표 너비 안에 든다, pv-fr-22) | 영수증 너비 `min(80cqw, (100cqh − x12) × 0.79)`(사진과 높이가 비슷하게) |
| 이름 | `input-photo` `t2Medium` muted · 재료 바로 아래 가운데 | `input-receipt` 같음 |
| 잇는 화살표 | 세로 선 `--seed-dimension-x0_5` × x3 · `--op-brand` · 위아래 x2 | 같음 |
| 채운 칸 머리 | `input-photo-result` `t3Bold` **가운데** + 아래 먹선 x0_5 | `input-receipt-result` 같음 |
| 채운 줄(3) | 후보 2줄 = **빈 동그라미**(x2_5 · 선 1px) + 가상 식당 이름 `t3Regular`, 셋째 줄 날짜 `t3Bold`. 어느 동그라미도 채우지 않는다(정해진 것처럼 읽히지 않게) | 메뉴 · 가격 2줄 `t3Regular` + 합계 `t3Bold`. 이름 왼쪽 · 금액 오른쪽, 모자라면 줄바꿈 |
| 줄 | 최소 `--seed-dimension-x8` + 위아래 안쪽 `--seed-dimension-x1_5`(배율과 함께 자란다, pv-fr-05) · 아래 1px `--op-line`(**마지막 줄은 선 없음**, pv-fr-21). 줄은 왼쪽 정렬 그대로 | 같음 |

**시안과 다르게 구현한다(pv-fr-26 · 27):** 2쪽의 세로 배치 · 간격은 `src/preview/fr-a` 캡처(위로 처진 그림 · 높이 819 이하 간격 축소)를 베끼지 않고 아래 값을 따른다. 시안의 높이 819 이하 규칙은 폐기한다.

**세로 가운데 (pv-fr-26 · ui-detail:B · M):** 「위 여백」 = 종이 윗면 → 두 재료 바깥 상자(기울임 포함) 중 더 높은 윗면, 「아래 여백」 = 두 열의 마지막 줄 중 더 낮은 아랫면 → 종이 아랫면. **두 값의 차이 ≤ `--seed-dimension-x2`** (390×844 · 360×800 · 글씨 1.0 · 1.3 모두). 재료 칸은 재료 + 이름에 필요한 높이보다 크게 늘리지 않는다(남는 높이를 칸 안 재료 위에 두지 않는다). 남는 높이는 열 묶음(재료 칸 → 마지막 줄)의 위 · 아래로 똑같이 나눈다. 두 열의 재료 칸 높이는 같게 두어 이름 y 가 같다.

**간격 하한 (pv-fr-27 · ui-detail:B · law:근접의 법칙):**

| 자리 | 기본 (390 · 360 공통) | 줄일 때의 하한 |
|---|---|---|
| 재료 ↔ 이름표 — **눈에 보이는 간격**(기울인 바깥 상자 아랫면 → 이름 줄 윗면) | ≥ `--seed-dimension-x1_5` (칸 안 간격 x2 에 기울임으로 튀어나온 만큼을 더해 맞춘다) | ≥ `--seed-dimension-x1` |
| 화살표 위 · 아래 (이름 줄 → 선 → 머리글) | 각 `--seed-dimension-x2` · 선 높이 x3 | 각 ≥ `--seed-dimension-x1_5` · 선 높이 x2_5 |

**줄이는 조건 (셋 다일 때만):** 360×800 급 화면이고, 글씨 배율이 1.0 보다 크고, 기본 간격으로 놓으면 재료 칸 높이가 `calc(--seed-dimension-x16 × 2)` 아래가 될 때. 화면 높이만 보는 조건(`max-height`)으로 걸지 않는다. **기본 글씨에서는 줄이지 않는다.** 줄여도 모자라면 간격은 하한에 두고 재료를 줄인다(칸 최소 x14), 그다음은 30-1 의 순서다. 줄 수 · 줄 안쪽 여백 · 글 크기는 그대로다.

**머리글 두 칸 (fr-r5-01 · ui-detail:G · D):** `input-photo-result` · `input-receipt-result` 칸은 **두 열이 같은 높이**(더 높은 쪽에 맞춤)이고 글은 칸의 아래에 붙인다 — 아래 먹선과 첫 줄 y 가 두 열에서 같다. 가운뎃점은 앞말에 붙는다(그릴 때 「·」 앞 공백을 줄바꿈 없는 공백으로 · 문구 값은 그대로): 「식당 후보 · / 날짜」. 338×734 · 1.3배는 왼쪽 열이 이미 두 줄로 가장 높아 오른쪽이 따라 늘어도 필요 높이(내용 172 · 종이 안쪽 175 · 여유 3 — `first-run-low-screen.json` · build-log)는 그대로이고 그림은 빠지지 않는다. 한 줄로 드는 390 · 360 은 지금 모습 그대로다.

**낮은 화면 (gx-01 · 30-1 「낮은 화면」에 들어갔고 그림 틀이 위의 배치보다 낮을 때):** 위 「줄이는 조건」의 화면 급 · 배율과 상관없이, 들지 않는 만큼만 차례로 뺀다. ① 간격 하한(위 표) ② 재료 그림(인화 · 영수증)과 재료 칸 — **재료 칸이 x14 를 못 채울 때**. 이름(`input-photo` · `input-receipt`)은 두 열의 첫 줄로 남는다(무엇에서 무엇이 나오는지의 뜻) ③ 화살표(이름 ↔ 머리글 `--seed-dimension-x1`) ④ 셋째 줄(날짜 · 합계)을 두 열 함께. 줄 안쪽 여백은 x1_5 → x1 까지 ⑤ **종이 위아래 안쪽 여백**(두 열 묶음의 위 · 아래) `--seed-dimension-x2` → `--seed-dimension-x1` ⑥ **그림 틀 위아래 안쪽**(2쪽 틀 ↔ 종이) `--seed-dimension-x2_5` → `--seed-dimension-x1_5`(좌우는 그대로). ⑤ · ⑥ 은 ①~④ 로 모자랄 때만 한 단계씩이며, 30-1 ② 뒤 다시 맞출 때도 여기까지 쓴다. 글자 크기는 그대로이고 이름 · 머리글 · 후보 2줄 · 메뉴 2줄은 늘 온전히 보인다(반쪽 줄 0). ①~⑥ 으로도 안 들면 30-1 순서 ② 부터. `intro-visual-alt` 는 그대로다. 30-4 「세로 가운데」의 위 여백 · 아래 여백 정의는 재료를 뺀 때 종이 윗면 → 이름 줄 윗면으로 읽는다.

그림은 `role="img"` + `intro-visual-alt` 이고 누를 수 없다(버튼 모양 금지). 사진 열에서 메뉴가 나오는 선 · 화살표를 긋지 않는다. 샘플 값은 가상이며 `common.onboarding-sample.*` 키를 읽는다(코드에 직접 쓰지 않는다).

### 30-5. 3쪽 — `JournalSheet variant=blank` (FRA · pv-fr-01 · 02 · 07)
같은 종이 한 장에 **시작 재료 둘을 나란히**, 서로 가리지 않게 놓는다. 종이 안(안쪽 x3)에 가로:세로 0.82 의 묶음을 `min(100cqw, 82cqh)` 로 맞춰 가운데에 둔다(네 화면 조합에서 함께 커지고 준다).

| 요소 | 값(묶음 너비 기준 비율) |
|---|---|
| 사진 묶음(크게) | 인화 셋, 각 너비 55%, 위에서 아래로 어긋나게: 만두 left 3% · top 2% · -6° / 떡볶이 left 8% · top 25% · +5° / 곰탕(맨 앞 · 테이프) left 3% · top 49% · -3° |
| 영수증(작게) | 너비 29% · right 2% · top 34% · +3° · 테이프. 사진과 겹치지 않는다 |

빈 줄 · 빈 도장 자리는 **두지 않는다**(뜻이 보이지 않는다). 제목 아래 `permission-note` 하나(`Callout tone=neutral` · 면 `--op-paper-weak` · r3 · 문장마다 줄). 체크 표시는 두지 않는다.

### 30-6. 모션 (6절 기존 토큰 · 새 시간 단계 없음)
2쪽이 처음 보일 때 한 번: 화살표가 `--seed-duration-d4`(지연 d6) → 채운 칸 두 열이 `--seed-duration-d6`(지연 d6 + d4). 투명도 + 위에서 x1, 이징 `--seed-timing-function-enter`. 사진 · 영수증 · 버튼은 움직이지 않고 입력을 막지 않는다. `prefers-reduced-motion: reduce` 면 연출 없이 끝 모양.

### 30-7. 빈 홈 (home.empty · policy-notice-empty · fr-01 · pyramid-3 · ui-detail:F)
| 위 → 아래 | 값 |
|---|---|
| 머리 · 제목 줄 | 27-1 · 23-6 그대로 |
| 그림 `empty-art` = `JournalSheet variant=first` | 종이 카드 최대 너비 `calc(--seed-dimension-x16 × 4.5)` · 1px `--op-line` · r3 · s2. 인화 1(x16×1.5) + 영수증 1(x16×1.25) 나란히. 빈 줄 · 도장 자리 없음(pv-fr-07) · 글자 없음 · `aria-hidden` |
| 제목 | `empty-title` `t6Bold` 가운데 · 그림 아래 x6 |
| 입력 안내 | `empty-inputs-line` `t4Regular` muted 가운데 · 제목 아래 x2 |
| 하단 바(`bottom-bar`) | `empty-photo-note`(`t3Regular` muted · 가운데 · 문장마다 줄) → x2 → `start-photo-pick` → x2 → `start-receipt` + x1 + `receipt-login-hint` (모양 30-2) |
| 높이가 모자랄 때 — **그림은 들 때만** (gx-02 · 30-10 `empty-recent` 와 같은 문법) | 그림을 둔 짜임이 첫 화면에 다 들면 그대로, 넘치면 **`empty-art` 만 통째로 생략**한다(줄여서 두지 않는다). 「다 든다」 = 본문 스크롤 영역 `scrollHeight − clientHeight` ≤ 1px, 곧 `empty-inputs-line` 아랫면이 하단 바 윗면 위(겹침 · 흐림 0). 실제로 재서 정하고(배율 값 · 화면 이름 · 미디어 쿼리 금지), 첫 그리기 전에 판정하며, 글꼴을 기다리는 동안은 자리를 둔 채 `visibility: hidden`. 한 번 생략하면 같은 방문 중에 다시 켜지 않는다(창 크기 · 띠 상태가 바뀐 때만 다시 잰다). 띠가 선 상태 · policy-notice-empty 도 같다. 그림을 빼고도 넘치면 ① 본문 위아래 · 묶음 사이를 `--seed-dimension-x3` 까지 ② 본문 스크롤(하단 바 고정). 글 · 버튼은 줄이거나 숨기지 않는다 |
| logged-out · 띠가 선 상태 | 23-6 의 띠 자리 · 큰 안내 규칙 그대로. logged-out 에는 `start-receipt` 를 두지 않는다(계약이 정한 상태만) |

### 30-8. 위치 안내 시트 `photo-location-sheet` (F27 · ux-01 · usability:사용자 주도권)
| 요소 | 값 |
|---|---|
| 틀 | `BottomSheet`(Root · Positioner · Backdrop · Content · Header · Title · Body · Footer). 최대 높이 92dvh. 핸들 · 닫기 X 는 두지 않고 뒤로 · 바깥 누름 = 고르기 그만 |
| 제목 | `common.photo-location-sheet.title` (SEED Title 그대로) |
| 본문 | `body-location` → `body-picked` 각 `t4Regular` · 문장마다 줄 · 문단 사이 x3 |
| 줄바꿈 (pv-fr-16 · 17 · 문구 값은 그대로) | 낱말 경계(`keep-all`). 제목은 `text-wrap: balance`(1.3배 = 「사진 속 위치로 / 식당을 찾아요」). 본문 · 셋째 문장은 의미 덩어리를 `inline-block` 으로 묶어 그 사이에서 먼저 꺾는다: 쉼표 뒤 · 「-아도」 뒤 · 「휴대폰이」 뒤 |
| 셋째 문장 `body-optional` | `t4Bold` · 위 1px `--op-line` + 안쪽 x3. **버튼 바로 위**(본문의 마지막) |
| 두 버튼 | Footer 에 세로로 x2: `continue`(`brandSolid large`) · `skip`(`neutralOutline large`). **너비 · 높이 같음**. 작은 글씨 · 링크 모양 금지 |
| 1.3배 | Body 만 세로 스크롤, 두 버튼은 늘 보인다 |
| 결과 화면에서 열 때 | 둘째 버튼 글만 `later` |

**위치 고지 줄의 「자세히」 자리 (`location-send-notice` · 줄형 · 상자형 · 23-10 보완 · usability:이해가능성):** 지금처럼 요약 오른쪽에 나란히 둔다. **나란히 둔 상태에서 「먹었지」와 「서버에」가 다른 줄로 갈릴 때만** 「자세히」를 요약 **아래 오른쪽 끝**으로 내리고 요약이 전체 폭을 쓴다. 내린 토글 줄은 상자 높이를 `t3` 한 줄만 차지하고 눌림 영역 x12 는 안쪽 여백 · 음수 여백으로 채운다(13-6 · 펼침 칸은 토글 줄 아래). 전체 폭에서도 갈리지 않게 「먹었지 서버에」는 한 덩어리(줄바꿈 금지)로 둔다. 실제 줄을 재서 정하고 첫 그리기 전에 판정한다. 기본 글씨 390 · 360 은 갈리지 않으므로 지금 모습 그대로다. 문구 값은 바꾸지 않는다.

**「자세히」 화살표 (fr-r4-04 · ui-detail:D · `PrivacyNote` 모든 모양):** 화살표의 세로 중심 = 「자세히」 글자 줄의 세로 중심(±1, 나란히 · 아래 내림 모두). 크기는 글씨 배율을 따라 커진다 — 가로 · 세로 `calc(var(--seed-line-height-t3) - var(--seed-dimension-x0_5))`(기본 글씨 16 = 지금 크기 · 1.3배 ≈ 21). 고정 `--seed-dimension-x4` 를 쓰지 않는다.

### 30-9. 머리 아랫줄의 큰 글씨 (27-1 「360 넘침 사다리」 보완)
넘침 판정은 화면 너비가 아니라 **실제로 넘치는지**로 한다. 글씨 배율 때문에 `head-button-row` 가 화면 밖으로 나가면 사다리의 짧은 말(`nearby-entry-short`)을 쓴다. 줄바꿈 · 가로 스크롤은 하지 않는다(제목 줄과 겹친다).

### 30-10. register-confirm — 위치 안 읽음 · 읽기 실패 (F27 · F28 · usability:정확성 · 오류회복성)
| 상태 | 구성 |
|---|---|
| `photo-location-off` | `empty` 와 같은 짜임: 상단 바 → 올린 사진 인화(`PhotoSlot`) → 안내 `photo-location-note`(`empty-title` `t5Bold` + `empty-body` `t4Regular` muted, 가운데) → 하단 바: `search-place`(brandSolid large) + `repick-with-location`(neutralOutline large). 위치 없음 그림은 생략한다(원인을 그림으로 단정하지 않는다) |
| 〃 `blocked` | 둘째 버튼이 `open-location-settings`(neutralOutline). `blocked-note`(`t3Regular` muted)를 하단 바 버튼 위 x2 |
| 〃 허용하고 돌아옴 `location-allowed` (F27 「허용을 다시 읽기」 · fr-r1-04) | `empty-title` 은 그대로 두고, `empty-body` 와 `blocked-note` **자리에** `location-allowed-note` 하나(`empty-body` 모양: `t4Regular` muted · 가운데). 하단 바 `blocked-note` 는 없다. 둘째 버튼 자리(`open-location-settings` · 처음의 `repick-with-location`)는 `repick-with-location`(글 키 `repick-after-allow` 「사진 다시 고르기」 · neutralOutline large · 시트 없음)이 된다. 주 `search-place` 는 그대로 — 버튼 위계는 바뀌지 않는다. 새 상태가 아니다 |
| `empty-recent` 기본 갈래(위치 안 읽음 아님) — **그림은 들 때만** (fr-r3-01 · usability:이해가능성 · 정확성) | 그림(`no-location`, compact — 18-3 ⑩)을 둔 짜임이 **첫 화면에 다 들면 그대로 두고, 넘치면 그림만 생략**한다(위치 안 읽음 갈래와 같은 처리). 「다 든다」 = 고지를 접은 상태에서 본문 스크롤 영역의 `scrollHeight − clientHeight` ≤ 1px(반올림 여유), 곧 **고지 아랫면 + `--seed-dimension-x3` ≤ 하단 바 윗면**. 글씨 배율 값 · 화면 크기 이름 · 미디어 쿼리로 정하지 않고 그림을 둔 채 실제로 재서 정한다. **깜박임 없음**: 첫 그리기 전(레이아웃 단계)에 판정하고, 글꼴처럼 높이가 늦게 정해지는 것이 있으면 그때까지 그림은 자리를 둔 채 보이지 않는다(`visibility: hidden`). 한 번 생략한 그림은 같은 방문 중에 다시 켜지 않는다(창 크기가 바뀐 때만 다시 잰다). 「자세히」를 펼쳐 넘치는 것은 판정에 넣지 않는다(누른 자리 위 내용이 사라지지 않게 — 펼친 뒤는 본문 스크롤). 고지 문장 · 제목 · 본문 · 버튼(최소 `--seed-dimension-x12`) · 글 크기는 줄이거나 숨기지 않는다. **그림을 빼고도 넘치면** 아래 「첫 화면 맞춤 순서」 ② 부터 |
| `empty-recent` + 허용 안 함 | 제목 · 본문을 `empty-title-location-off` · `empty-body-location-off` 로. 하단: `use-current-location`(주) → `search-place`(neutralOutline) → `repick-with-location`(ghost medium · 눌림 x12). 위치 전송 고지는 지금 자리 그대로. **위치 없음 그림은 생략한다**(fr-r1-12 · 360×800 에서 고지가 하단 바에 가린다) |
| 〃 허용하고 돌아옴 `photo-location-off-allowed` | 제목 `empty-title-location-off` 는 그대로, 본문 `empty-body-location-off` **자리에** `location-allowed-note`(`blocked-note` 는 없다). `use-current-location`(주) · `search-place` 그대로, 셋째는 `repick-with-location`(글 키 `repick-after-allow` 「사진 다시 고르기」 · ghost medium · `open-location-settings` 였어도 이것으로 바뀐다). 그림은 계속 생략 |
| `photo-location-off` · `empty-recent`(위치 안 읽음)에서 다시 고른 사진을 모두 못 읽음 `repick-failed-again` (pc-275) | 화면과 먼저 사진은 그대로. 본문 안내 글(`empty-body` · `location-allowed-note`) 아래 x4 에 `repick-failed-again-note`(`Callout tone=neutral` · `role=status`) 하나. 하단 바 버튼 · `blocked-note` · 위계는 그대로 |
| `read-failed` | 상단 바 → 사진 자리에 25-2 `no-photo-tile`(x16, 인화를 그리지 않는다) → `read-failed-note` `t5Bold` → `read-failed-kept-note` `t4Regular` muted → 파일 줄(아래 「파일 줄」) → 하단 바: `reread-photo`(brandSolid large) + `repick-photo`(neutralOutline large) |
| 〃 파일 줄 (fr-r1-09 · ui-detail:D) | 화면의 다른 요소처럼 **가운데 정렬**(`text-align: center`) · 테두리 상자 없음 · `failed-item` `t3Regular` tnum · 긴 이름은 줄바꿈(말줄임 금지). **한 장을 골랐을 때**: `failed-item-name`(파일 이름만 · 순서 문장 없음) · 안심 문장 아래 `--seed-dimension-x4` · 구분선 없음 · 이름을 모르면 줄 자체를 두지 않는다. **두 장 이상**: 안심 문장 아래 `--seed-dimension-x6` · 지금 문장(순서 · 이름) · 줄 최소 x10 · 줄 사이에만 1px `--seed-color-stroke-neutral-muted` · 셋까지 + `failed-more`(같이 가운데). 판정은 **고른 장수**다. **다시 고르기에서 새로 못 읽은 사진**도 `failed-item-name`(이름만)이고, 이름을 모르면 목록 · 장수에 넣지 않고 `repick-failed-again-note` 한 줄로만 알린다. **이름 없는 줄은 두지 않는다**(pc-276). 정리 결과 상자 안 파일 줄은 왼쪽 정렬 그대로(이름 규칙은 같다) |
| 〃 읽는 중 | `reread-photo` 에 `loading` + `reread-loading` · 두 번 눌리지 않음 |
| 〃 `reread-failed-again` | `read-failed-again-note`(`Callout tone=neutral`)를 파일 줄 아래 x4. 주 버튼이 `repick-photo`(brandSolid), `reread-photo` 없음 |
| 〃 `repick-failed-again` (pc-279) | `repick-failed-again-note`(`Callout tone=neutral` · `role=status`)를 `read-failed-again-note` 와 같은 자리(파일 줄 아래 x4)에. 주 버튼 `repick-photo`(brandSolid), `reread-photo` 없음. 두 실패 줄은 함께 두지 않고 마지막 시도의 것 하나만 |

**첫 화면 맞춤 순서 (`empty-recent` 모든 갈래 — 「더 묻지 않음」의 `blocked-note` 가 서는 갈래 포함 · `no-candidates` · usability:이해가능성 · 사용자 주도권):** 실제로 재서 넘칠 때만, 한 단계씩, 들면 멈춘다. 첫 그리기 전에 판정하고(위 「그림은 들 때만」과 같은 방식 · 배율 값 · 화면 이름 · 미디어 쿼리 금지), 「자세히」 펼침은 판정에 넣지 않는다.

| 순서 | 줄이는 것 |
|---|---|
| ① | 위치 없음 그림 생략(이미 없는 갈래는 건너뜀) |
| ② | 간격 `--seed-dimension-x3` → `--seed-dimension-x2`(사진 괘선 칸 위아래 · 원장 칸 위 · 본문 묶음 위아래 · 고지 바깥 위아래), 제목 ↔ 본문 `--seed-dimension-x2` → `--seed-dimension-x1`. 고지 상자 안쪽 여백은 그대로 |
| ③ | 올린 사진 인화의 **사진 높이만** 모자란 만큼 줄인다(폭 그대로 · cover 가운데 자르기 · 최소 `calc(--seed-dimension-x16 × 2)`) |
| ④ | 올린 사진 칸(괘선 칸 + 인화)을 통째로 생략. 일시 · 장소 원장 칸은 남긴다 |
| ⑤ | 본문 스크롤(하단 바 고정) |

- **불러오는 동안의 사진 칸 (fr-r4-03 · ui-detail:C):** 사진에 위치가 없어 결과가 위치 없는 갈래(`empty-recent` 등)인 때는 불러오는 동안에도 같은 맞춤을 거친다 — 결과 짜임(고지 · 글 · 하단 바)을 보이지 않게 놓고 재거나 같은 값으로 셈해, 인화가 **처음 보이는 프레임부터 결과의 높이(③) 또는 생략(④)** 이다. 원래 크기로 먼저 보였다가 줄거나 사라지지 않고, 판정 전에는 사진 칸을 `visibility: hidden` 으로 둔다. 결과로 바뀔 때 사진 칸 · 원장의 y · 높이는 같다(±1). 위치가 있는 사진의 불러오기(`default` 는 맞춤이 없다)는 지금 모습 그대로다.
- **다 보여야 하는 것:** `empty-recent` = 위치 고지 아랫면, `no-candidates` = 제목 · 본문 아랫면(위치 고지는 지금 자리인 위쪽)이 하단 바 윗면 − `--seed-dimension-x2` 위.
- 어느 단계에서도 고지 · `blocked-note` · 제목 · 본문 글을 줄이거나 숨기지 않고, 버튼 최소 `--seed-dimension-x12` 와 하단 바 구성 · 위계를 그대로 둔다.
- **셈(어림 · 실측 근거는 build-log 2026-12-28):** `blocked` 1.3배는 390 · 360 에서 고지가 61~64px 가린다. ② 로 약 20~28, ③ 으로 약 70 이 나와 ③ 에서 든다. 338×734(안전 영역 24 · 48)는 1.3배에서 ④ 까지 갈 것으로 보고, 1.15 는 ③ ~ ④. 구현 뒤 measure 로 확인한다. ④ 로도 안 들면 ⑤ 이고 측정값을 보고에 남긴다.

**셈(fr-r3-01 · 360×800 · 글씨 1.3 · 루트 130% 흉내 — 재어 확인한 값이 아니라 `fr-r3-02` 1.0 측정에서 줄 높이를 1.3배로 셈한 것).** 하단 바 윗면 663(두 버튼 52 · 48 은 1.3 에서도 같다) · 원장 아랫면 약 362 → 쓸 수 있는 높이 663 − x3 − 362 ≈ 289. 그림을 뺀 필요 높이 = x3 12 + 제목 28.6 + x2 8 + 본문 두 줄 49.4 + x3 12 + 고지 약 98(세 줄 × 23.4 + 상자 안쪽) ≈ **208 — 약 80 남는다(든다)**. 그림(120 + x4 16)을 두면 ≈ 344 로 약 55 모자란다(지적과 같다). 390×844 · 1.3 도 같은 셈으로 그림 없이 약 85 남고, 두면 약 50 모자란다. 그래서 요구 네 조합에서는 위 ① · ② 간격 줄이기가 걸리지 않는다. 360×800 · 1.0 은 그림을 둔 채 남는 높이가 거의 0 이라 1px 여유를 둔다. 실제 폰은 미확인.

### 30-11. 정리 결과 — 빠진 사진 · 위치 안내 (pc-262 · pc-269 · pc-270)
순서(없으면 당겨 올림):
- `done-read-partial` (fr-r1-02 · F28): 결과 제목 → ① 빠진 사진 묶음(제목 바로 아래) → **카드 목록**(「모두 보기」 포함) → ② `first-save-note` → ③ 위치 안내 → 하단 `go-home`. ① 과 카드 목록 사이는 `--seed-dimension-x6`(fr-r1-12 — 다른 결과 상태의 `--seed-dimension-x12` 로 되돌리지 않는다), ② · ③ 위 간격은 각 `--seed-dimension-x4`.
- 그 밖의 결과 상태: 결과 제목 → ② → ③ → 카드 목록 → 하단 `go-home`(지금 그대로).

| 요소 | 값 |
|---|---|
| `done-read-partial` 그림 | 두지 않는다(첫 화면 확보) |
| `done-all-unmatched` 설명 줄 | 위치 안내 상자가 서면(허용 · 제한 뒤 포함) `unmatched-explain` 대신 `unmatched-explain-location-off`. 모양 · 자리는 그대로 |
| 다시 읽기 · 다시 고르기 뒤 **식당을 찾는 동안** (fr-r3-04 · usability:변화제시성 · 정확성) | 사진 · 위치가 저장되면 사진 수 · 방문 수 · 카드 · 빠진 사진 묶음을 바로 갱신한다. 찾는 중인 방문을 「찾지 못했다」 · 「식당 미정」이라고 확정해 말하지 않는다: 그 카드는 이름 자리에 SEED `Skeleton`(이름 한 줄 높이 · `aria-busy`)을 두고 「식당 미정」 꼬리표를 달지 않는다(6-6 — d4 안에 끝나면 뼈대 없이, 한 번 보이면 d6 이상). `done-all-unmatched` 설명 줄은 그동안 `unmatched-explain-location-off`(「아직」 미정 — 위치 상자가 없어도 쓴다), `needs-check-line` 의 n 에는 찾는 중인 방문을 넣지 않는다. 조회가 끝나면 카드와 그 두 줄만 갱신한다(실패 · 기준 미달은 지금의 식당 미정 카드). **새 문구 · 새 상태 · 새 부품 없음** |
| ① 빠진 사진 묶음 | 상자 하나(1px `--op-line` · r3 · 안쪽 x3): `scan-read-failed-note` `t4Bold` → `read-failed-kept-note` `t3Regular` muted → 요약 한 줄 `failed-summary` + `read-failed-list-toggle`(ghost small · 눌림 x12, 펼치면 셋 + `failed-more`) → `reread-failed`(neutralOutline medium 전폭) → x1 → `repick-failed`(ghost medium 전폭) → `scan-duplicate-note` `t3Regular` muted |
| 〃 다시 읽기 실패 뒤 | `read-failed-again-note` 를 상자 안에, `reread-failed` 를 빼고 `repick-failed` 를 neutralOutline 로 |
| 〃 다시 고른 사진도 못 읽음 `repick-failed-again` (pc-276 · pc-279) | 상자 안 `read-failed-again-note` 와 같은 자리에 `repick-failed-again-note`(`t3Regular` · `role=status` · 두 줄은 함께 두지 않음), `reread-failed` 를 빼고 `repick-failed` 를 neutralOutline 로 |
| ③ 위치 안내 | `Callout tone=neutral`(면 `--op-paper-weak` · r3): `scan-location-note` → `allow-photo-location`(neutralOutline medium). 안 물어보게 됨 = `open-location-settings`. **허용 · 제한 뒤**(앱 안 창이든 휴대폰 설정에서 돌아왔든) 상자에는 **안내 글 하나만** 둔다(2~3문장 · 여러 줄 가능): `scan-location-allowed-note` 또는 `scan-location-limited-note`(`t3Regular` muted · 같은 상자. 휴대폰 설정에서 제한된 접근으로 바꾸고 돌아온 때는 allowed, limited 는 앱 안 창에서 답했을 때만 · pc-278). `scan-location-note` 문장(「허용하면 …」)과 버튼(`allow-photo-location` · `open-location-settings`)은 두지 않는다(fr-r1-06 · usability:변화제시성) |
| 주 행동 | 하단 `go-home` 하나만 채운 버튼. 상자 안 버튼은 모두 그보다 약하다 |

### 30-13. 하단 바가 없는 화면의 아래 안전 영역 (gx-05 · 앱 공통 · pyramid-3 · usability:이해가능성)
앞 절의 안전 영역 규칙은 끝 여백(`--seed-safe-area-bottom`)뿐이라 스크롤 중인 내용이 3버튼 내비게이션 뒤로 비친다. 한 줄을 더한다: **하단 바가 없거나 숨은(28절) 화면은 화면 틀 바닥에 높이 `--seed-safe-area-bottom` 의 불투명한 바탕색 띠(그 화면 바탕과 같은 색 — 기본 `--seed-color-bg-layer-default`)를 두어, 그 아래로 지나가는 글 · 버튼이 보이지도 눌리지도 않게 한다.** 띠는 틀 폭이고 장식(`aria-hidden`)이며, 내용의 끝 안쪽 여백은 안전 영역 이상을 그대로 둔다. 안전 영역이 0 인 브라우저에서는 높이 0 이라 모습이 같다. 하단 바가 있는 화면 · 시트 · 다이얼로그는 지금 그대로다. 28절의 「숨은 상태에서 화면 아래끝까지 목록」은 띠 높이만큼만 가려진다.

### 30-15. 앱 전체 오류 화면 · 사진 없이 열린 `register-confirm` (fr-r4-01 · pyramid-2 · usability:오류회복성)
**사진 없이 열림:** 고른 사진(메모리)도 방문 번호도 없이 `register-confirm` 이 열리면(새로고침 · 바깥에 다녀와 뒤로 · 주소 직접 · `?mode=` 만) **화면을 그리기 전에 홈으로 바꿔 보낸다**(이력 `replace` · 기록이 없으면 빈 홈 · 안내 · 토스트 없음). 개발 서버의 `?state=` 픽스처처럼 보여 줄 사진이 있는 길은 그대로다.

**앱 전체 오류 화면** — 앱 전체를 감싸, 그리다 멈춘 어떤 화면에서도 빈 화면 대신 선다. 새 Custom 없이 SEED `VStack` · `Text` · `ActionButton` 과 화면 틀 · 하단 바로 짠다(SEED 에 결과 화면 부품이 없다). 멈춘 화면의 상태 · 데이터 · 라우터에 기대지 않는다.

| 요소 | 값 |
|---|---|
| 틀 | 높이 `100dvh` · 바탕 `--seed-color-bg-layer-default` · 상단 바 · 그림 · 아이콘 없음. 위 `--seed-safe-area-top` |
| 본문 | 남는 높이 · 좌우 `--seed-dimension-spacing-x-global-gutter` · 위아래 `--seed-dimension-x6` · 묶음은 세로 · 가로 가운데(넘치면 위부터 스크롤, 윗부분이 잘리지 않게) · `role="alert"` |
| 제목 | `common.app-error.title` · `t5Bold` `--seed-color-fg-neutral` · 가운데 |
| 설명 | `common.app-error.description` · 제목 아래 x2 · `t4Regular` `--seed-color-fg-neutral-muted` · 가운데 · 문장마다 줄 |
| 버튼(하나) | 하단 바(`bottom-bar` · 아래 `--seed-safe-area-bottom` 포함) · `common.app-error.home-button` · `ActionButton brandSolid large` 전폭 · 30-2 의 두 줄 버튼 규칙 |
| 동작 | 홈 주소(`/home`)를 **문서째 새로 연다**(`location.replace` — 앱 안 이동이 아니다, 뒤로 가도 멈춘 화면으로 안 돌아간다). **기록 · 저장소를 지우거나 초기화하지 않는다** |
| 글씨 | 글 크기 고정 · `maxLines` · 말줄임 없음. 기술 오류 문장(`Invalid time value` 등)은 보이지 않는다 |

### 30-12. 확인(measure) 항목 (구현 뒤 `design/04-build/evidence/` · 390×844 · 360×800 · 글씨 1.0 · 1.3 + 낮은 화면 338×734 · 안전 영역 위 24 · 아래 48 · 글씨 1.0 · 1.15 · 1.3)
ⓐ 온보딩 세 쪽 그림 틀 y · 높이, 제목 y 가 같고(±1) 1 · 2쪽 주 버튼 y 가 같으며 주 버튼 아래 여백 = x3 + 안전 영역(3쪽은 영수증 묶음 위) ⓑ 잘린 글 0 · 그림(`role="img"`) 안 글자와 이름표가 종이 밖으로 나가거나 잘리지 않음(가운데 영역 `scrollHeight − clientHeight` = 0 을 목표, 스크롤이 생기면 끝까지 닿는다) · 문서 가로 넘침 0 ⓒ 2쪽 두 열 너비 같음 · 열마다 화살표 · 머리글 중심 x 같음 · 두 이름 y 같음 · 동그라미 채움 0 · 금액이 열 밖으로 안 나감 ⓓ 사진 · 영수증 버튼 높이 ≥ x12 · 너비 같음 · 로그인 한 줄이 영수증 버튼 아래 x1 ⓔ 안내 시트 두 버튼 너비 · 높이 같음, 1.3배에서 둘 다 화면 안 · 줄바꿈 자리(30-8) ⓕ 빈 홈 첫 화면 안에 `start-photo-pick` · `start-receipt` · `receipt-login-hint` · 맨 위에서 머리 아랫선 없음(1.3배 포함) ⓖ `done-read-partial` 360×800(픽스처 `crowded`, 기본 픽스처만으로 판정하지 않는다) 첫 화면에 결과 제목 · 빠진 장수와 안심 문장 · 첫 보조 버튼 · 카드 1줄 · 주 버튼, 순서 ① → 카드 목록 → ② → ③, ① 과 목록 사이 x6 ⓗ 머리 아랫줄 가로 넘침 0 ⓘ 실제 폰(글씨 1.3배)은 별도 확인 — 흉내는 SEED 글자 배율 변수라 다를 수 있다. ⓙ 3쪽 그림의 영수증이 사진과 겹치지 않고 좌우 여백이 같다(±4) ⓚ 2쪽 종이의 위 여백과 아래 여백 차이 ≤ x2(정의 30-4 · 네 조합) ⓛ 2쪽 재료↔이름 보이는 간격 ≥ x1_5, 화살표 위 · 아래 = x2(네 조합, 단 360×800 1.3배에서 줄이는 조건이 걸리면 ≥ x1 · ≥ x1_5) · 기본 글씨에서 390 과 360 의 화살표 간격 · 선 높이가 같다 ⓜ 이 묶음의 전폭 `large` · `medium` 버튼 모두(`photo-location-off` · `empty-recent` · `read-failed` · 정리 결과 · 시트 · 온보딩 · 빈 홈, 390 · 360 × 1.0 · 1.3): 글 상자가 버튼 테두리 안 · 버튼 가로 넘침 0 · 두 줄이면 높이가 자람 ⓝ 정리 결과 위치 상자의 허용 · 제한 뒤(픽스처 `location-allowed` · `location-limited`): `scan-location-note` 0 · 상자 안 버튼 0 · 안내 글 1(여러 줄 가능) · 360 × 글씨 1.0 · 1.3 에서 글 · 상자 넘침과 문서 가로 넘침 0 · 360×800 첫 화면에 첫 카드 1줄 · `done-all-unmatched` 설명 줄이 `unmatched-explain-location-off` ⓞ register-confirm 허용 뒤(`location-allowed` · `photo-location-off-allowed`): `location-allowed-note` 1 · `empty-body` · `blocked-note` · `open-location-settings` 0 · `repick-with-location` 글 「사진 다시 고르기」 · 주 버튼 그대로 ⓟ `read-failed` 파일 줄 중심 x = 화면 중심(±1) · 한 장이면 순서 문장 없음 ⓠ `empty-recent` + 위치 안 읽음에 위치 없음 그림 0 ⓡ 픽스처 `repick-failed-again`(네 상태): `repick-failed-again-note` 1 · `read-failed-again-note` 0 · 이름 없는 파일 줄 0 · 360 × 1.0 · 1.3 넘침 0 ⓢ `empty-recent` 기본 갈래(390 · 360 × 1.0 · 1.3): **고지 아랫면 ≤ 하단 바 윗면 − x3**(±1 · 「첫 화면 맞춤 순서」 ② 를 쓴 때는 − x2) · 1.3 두 조합은 그림(`.state-art`) 0 · 1.0 두 조합은 그림 1 이고 제목 · 고지 y 가 `fr-r3-02` 캡처와 같음(±1) · 주 · 보조 버튼 높이 ≥ x12 · 첫 그림부터 마지막까지 1.3 에서 그림이 보인 때 0

**낮은 화면 (338×734 · `--seed-safe-area-top: 24px` · `--seed-safe-area-bottom: 48px` · 루트 글꼴 16 / 18.4 / 20.8px 흉내):** ⓣ 온보딩 세 쪽: 가운데 영역 `scrollHeight − clientHeight` ≤ 1 · 제목 · 본문 · `permission-note` 아랫면이 그 쪽 점 줄 윗면 위 · 그림 틀 y · 높이, 제목 y 세 쪽 같음(±1) · 틀 높이 ≥ x16×2.5(③ 생략 때는 세 쪽 모두 0) · 버튼 · 점 y 는 30-2(1 · 2쪽 같음) ⓤ 2쪽 그림 안 글: 글자 크기 = 같은 배율의 390 과 같음 · 잘린 줄 0 · 이름 · 머리글 · 두 줄씩 보임 ⓥ 빈 홈(띠 없음 · policy-notice-empty): `empty-inputs-line` 아랫면 ≤ 하단 바 윗면 · 1.3 에서 `empty-art` 0 ⓦ 하단 바 없는 스크롤 화면(식당 정하기 목록 · 설정 · 문서)을 중간까지 내렸을 때 아래 48px 띠에 글 · 버튼 픽셀 0 · 맨 끝 항목이 띠 위 ⓧ 기준 390×844 · 360×800 · 1.0 의 온보딩 · 빈 홈은 고치기 전 캡처와 요소 y · 높이 같음(±1) · 그림 있음. 낮은 화면 흉내는 실제 폰과 다를 수 있어 갤럭시에서 다시 본다. ⓨ 「첫 화면 맞춤 순서」(390 · 360 × 1.0 · 1.3 + 338×734 × 1.15 · 1.3): `empty-recent`(기본 · 위치 안 읽음 · 「더 묻지 않음」 픽스처) 고지 아랫면 ≤ 하단 바 윗면 − x2, `no-candidates` 제목 · 본문 아랫면 ≤ 하단 바 윗면 − x2 · `blocked-note` · 고지 글 온전 · 버튼 높이 ≥ x12 · 사진 높이 ≥ x16×2 또는 사진 칸 0(원장 칸 있음) · 1.0 기본 화면은 고치기 전과 같음 ⓩ `location-send-notice`: 어느 조합에서도 「먹었지」 · 「서버에」가 같은 줄 · 390 · 360 × 1.0 은 「자세히」가 요약 오른쪽 · 내린 경우 눌림 영역 ≥ x12.

**수정 라운드 4:** ㉠ 338×734+안전 영역 · 1.3: 온보딩 세 쪽 `.ob-stage` 있음 · 높이 · 제목 y 세 쪽 같음(±1) · 2쪽 그림 안 잘린 줄 0 · 글자 크기 불변 · 남은 여유(종이 안쪽 높이 − 내용)를 값으로 기록 ㉡ 그림이 빠지는 크기(360×600 · 1.3 — 360×640 · 1.3 은 여유 0 으로 그림이 든다): 세 쪽 제목 y 같음(±1) · 글 묶음의 위 여백 = 세 쪽 중 (남는 높이 ÷ 2) 최솟값(±2) ㉢ 390×844 · 360×800 · 1.0 의 온보딩 · register-confirm 요소 y · 높이 불변(±1) ㉣ 위치 없는 사진의 불러오기(338×734 · 1.15 · 1.3): 인화가 보인 첫 프레임의 높이 = 결과 높이, 생략 조합에서는 인화가 보인 프레임 0 ㉤ 「자세히」: 화살표 중심 y = 글자 줄 중심(±1) · 크기 16(1.0) / 1.3배에서 ≥ 20 ㉥ 오류 화면(일부러 던져 확인 · 390×844 · 338×734+안전 영역 × 1.0 · 1.3): 제목 · 설명 · 버튼 1 · 잘림 0 · 버튼 아랫면 ≤ 화면 − 안전 영역 · 누르면 홈 · 저장된 방문 수 그대로 ㉦ 사진을 고른 뒤 새로고침 · `/register-confirm` 직접 열기 → 홈 · 빈 화면 0 · 콘솔 오류 0.

**G5 뒤 작은 묶음:** ㉧ 338×734+안전 영역 · 1.3 온보딩 2쪽: 두 머리글 칸 높이 · 아래 선 y · 첫 줄 y 같음(±1) · 「·」가 줄 머리에 0 · 세 쪽 그림 있음 · 여유 ≥ 0 을 값으로 ㉨ 처리방침 문서(시계 고정 12-29 · 01-02 · 01-09): 요약 상자 수 2 · 2 · 1, 시행일 이른 것부터 · 띠 순서는 21-7 표와 같음 · 약관 시행일 줄에 날짜 있음(`{date}` 글자 0).

### 30-14. 다음 담당 · 사용자 확인 · 변경 기록 (rules-builder 2026-12-27)
- **ux-writer:** 2쪽 그림의 샘플 값 키 `common.onboarding-sample.*` 9개가 content.json 에 생겼고 시안 · seed-map 이 읽는다.
- **prototype-builder:** `onboarding/index.tsx`(겹쳐 재기 골격 · permission-denied 삭제) · `JournalSheet` 새로 · `EmptyHome`(접기 로직 삭제) · 시트 · register-confirm 두 상태 · scan 결과. `ShareCard size=mini` 처리 삭제.
- **사용자 확인(G3):** 새 Custom `JournalSheet` · 그림 틀 높이 규칙(30-1) · 하단 여백 예외(30-2) · 1 · 2쪽과 3쪽의 주 버튼 y 가 다른 것.
- **시안이 없는 것:** 30-10 · 30-11 (구현 뒤 검수에서 확인).
- **변경 (시안 수정 라운드 1 · 2026-12-27):** pv-fr-01 ~ 05 · 07 ~ 18 반영(30-1 ~ 30-5 · 30-7 · 30-8 · 30-12 · 30-13). pv-fr-06 은 structure-builder 몫. pv-fr-18 은 시안 판(iframe 이 창 밖)에서만 생긴 선으로, 화면을 하나씩 열면 1.3배에서도 `data-scrolled=false` 다 — 앱 규칙 변경 없음.
- **변경 (선택 반영 · 시안 수정 라운드 2 · 2026-12-27):** FRA 확정 · 폐기 안의 규칙(옛 30-13) 삭제. pv-fr-21 · 22 반영(30-4), pv-fr-20 은 골격의 결과로 유지(30-1), 누름 무시 기준을 못 박음(30-2). pv-fr-08 · 19 · 23 · 24 · 25 는 폐기로 해소.
- **변경 (규칙 문장만 · 2026-12-27):** pv-fr-26(세로 가운데 · 여백 차이 ≤ x2) · pv-fr-27(간격 하한 · 줄이는 조건, 높이 819 이하 규칙 폐기) 반영(30-4 · 30-12 ⓚ ⓛ · visual-spec `JournalSheet`). 시안 코드는 고치지 않았다(검수 통과 해시 유지) — 구현이 규칙을 따른다. 지적 상태는 ux-auditor 가 구현 검수에서 판단한다.
- **변경 (first-run 수정 라운드 1 · 규칙만 · 2026-12-27):** fr-r1-02(30-11 순서를 F28 에 맞춤) · fr-r1-06(30-11 ③ 허용 · 제한 뒤 안내 한 줄만) · fr-r1-04(30-10 `location-allowed-note` · 「사진 다시 고르기」) · fr-r1-09(30-10 파일 줄 가운데 · 한 장이면 이름만) · fr-r1-12(30-10 그림 생략 · 30-11 목록 위 x6 — 위치 상자가 서는 `done-all-unmatched` 의 목록 위 간격은 x12 그대로) · fr-r1-01(30-2 두 줄 버튼). 30-12 ⓖ 보완 · ⓜ ~ ⓠ 추가. 시안 · status 는 그대로. 지적 상태는 ux-auditor 가 구현 검수에서 판단한다. 구조 점검 pc-275 ~ 279 반영: `repick-failed-again-note`(30-10 · 30-11) · 파일 줄 `failed-item-name`(30-10) · `unmatched-explain-location-off`(30-11) · 허용 안내 글 여러 줄(30-11 ③ · 30-12 ⓝ ⓡ).
- **변경 (first-run 수정 라운드 3 · 규칙만 · 2026-12-28):** fr-r3-01(30-10 `empty-recent` 기본 갈래 「그림은 들 때만」 · 셈 · 30-12 ⓢ) · fr-r3-04(30-11 식당을 찾는 동안의 표시). 지적 상태는 ux-auditor 가 판단한다.
- **변경 (first-run 수정 라운드 3 · 갤럭시 실기 · 규칙만 · 2026-12-28):** gx-01(30-1 「낮은 화면」 — 쪽마다 글 자리 · 그림 최소 x16×2.5 · 순서 / 30-4 「낮은 화면」) · gx-02(30-7 그림은 들 때만) · gx-05(30-13 아래 안전 영역 띠) · 30-12 ⓣ ~ ⓧ. 지적 상태는 ux-auditor 가 판단한다.
- **변경 (first-run 수정 라운드 3 · G3 재승인 전 마지막 묶음 · 규칙만 · 2026-12-28):** 30-10 「첫 화면 맞춤 순서」(`empty-recent` 「더 묻지 않음」 · `no-candidates`) · 30-8 뒤 위치 고지 「자세히」 자리 · 30-12 ⓨ ⓩ · custom-registry `FoundVisitCard` `lookup`. 긴 식당 이름 3~4줄 · 조회 중에 연 상세 화면은 이번에 다루지 않는다.
- **변경 (first-run 수정 라운드 4 · 규칙만 · 2026-12-28):** fr-r4-02(30-1 순서 · 셈 · 세로 가운데 / 30-4 ⑤ ⑥) · fr-r4-01(30-15 오류 화면 · 사진 없이 열리면 홈) · fr-r4-03(30-10 불러오는 동안의 사진 칸) · fr-r4-04(30-8 뒤 화살표) · 30-12 ㉠ ~ ㉦. 새 Custom 없음. 지적 상태는 ux-auditor 가 판단한다.
- **변경 (first-run G5 뒤 작은 묶음 · 규칙만 · 2026-12-28):** 21-6 · 21-7(`privacy-photo-access` 건 · 날짜표 · 겹치면 요약 상자 건마다 · 끝난 건 빼기) · 30-4 머리글 두 칸(fr-r5-01) · 30-12 ㉡ 예시 · ㉧ ㉨. 지적 상태는 ux-auditor 가 판단한다.

## 31. location-tag-guide 「카메라 위치 태그 안내」 규칙 (rules-builder 2027-01-01 · G2 2027-01-01T01:37 · 계약 flows F29 · screens.json register-confirm · scan · onboarding · 방향 A 확정이라 시안 없음)

보일 조건 · 창 안 순서 · 캡처 픽스처의 정본은 flows F29 다. 이 절은 모양 · 자리 · 치수만 정한다. 새 Custom · 새 그림 · 새 아이콘 · 새 시간 단계 없음(`NumberedSteps` 에 번호만 있는 모양 하나를 더한다). 근거 태그: `prd` · `usability:오류회복성` · `usability:정확성` · `law:선택적 주의` · `ref:` 없음.

### 31-1. 안내 묶음 `location-tag-note` + `location-guide-open` (상자 없음)
SEED `Text` + `ActionButton` 조합이고 register-confirm 과 scan 이 한 조각(`src/ui`)을 같이 쓴다. 면 · 테두리 · 아이콘 · 색 강조 · 나타남 모션 없음.

| 요소 | 값 | 근거 |
|---|---|---|
| 글 `location-tag-note` | `t3Regular` `--seed-color-fg-neutral-muted`(종이 위 약 5.7:1) · 문장마다 줄(`Sentences`) · 낱말 경계(`keep-all`) · 가운데 정렬인 곳은 `text-wrap: balance` · 말줄임 · `maxLines` 없음 | ui-detail:A · G |
| 글 버튼 `location-guide-open` | `ActionButton variant=ghost size=small` · 글 `--seed-color-fg-neutral`(약 15.9:1) · 누름 영역 높이 · 너비 ≥ `--seed-dimension-x12` · 밑줄 없음 · 채움 · 선 없음(주 행동 · 보조 버튼보다 약하다) | ui-detail:F · H · law:피츠의 법칙 |
| 글 ↔ 버튼 | 간격 0(누름 영역의 안쪽 여백이 보이는 간격) | law:근접의 법칙 |

| 곳 | 정렬 · 자리 · 간격 |
|---|---|
| register-confirm `empty` · `empty-recent` | **가운데**. **하단 바 다음**(흐름의 맨 끝 · 버튼 묶음 뒤). 위 `--seed-dimension-x3` · 좌우 `--seed-dimension-spacing-x-global-gutter` · 아래 `--seed-dimension-x4` + `--seed-safe-area-bottom` |
| scan 정리 끝 | **왼쪽**(결과 글과 같은 선). `first-save-note` 다음, 없으면 `result-detail` 묶음 다음 · 위 `--seed-dimension-x4` · 좌우 여백은 화면 것 그대로. 버튼은 `margin-inline-start` 를 자기 안쪽 여백만큼 음수로 두어 **글 시작 x = 안내 글 x**(±1) |
| 〃 안내 ↔ 바로 아래 카드 목록 (lt-01 · ui-detail:C · law:근접의 법칙) | 안내가 결과 머리 묶음의 **마지막**이라 `found-list` 가 바로 아래에 올 때만 `found-list` 위 간격을 `--seed-dimension-x12` → **`--seed-dimension-x4`**. 글 버튼의 투명한 누름 여백(기본 글씨 15 · 1.3배 약 12)이 더해져 보이는 간격은 약 31 · 28(카드 사진까지 39 · 40)이다. 음수 여백 · 누름 영역 축소 없음(버튼 아랫면 ↔ 카드 윗면 16, 겹침 0). 안내가 사라지면 x12 로 돌아간다. `done-read-partial` 은 안내가 목록 뒤라 해당 없음 |
| 〃 `done-read-partial` | 카드 목록 → `needs-check-line` → `first-save-note` → 이 안내(F28 순서) · 위 `--seed-dimension-x4` |

`scan-location-note`(권한 안내 상자)와는 F29-a 조건으로 함께 서지 않는다. 조건이 풀리면(미정 0 · 위치 있는 방문 생김) 다른 결과 글과 같은 제자리 갱신(6-7)으로 사라지고 다시 켜지 않는다.

**register-confirm 의 하단 바와 첫 화면 (30-10 · 30-13 보완 — 안내가 서는 화면에서만):**
- 하단 바는 고정 그대로다. 바 뒤에 안내 묶음이 있으므로 바는 `bottom: var(--seed-safe-area-bottom)` 에 붙고 바 아래 안쪽 여백은 `--seed-dimension-x4`(안전 영역을 바에 두 번 더하지 않는다). 안전 영역 자리는 30-13 의 불투명 띠가 덮는다(바가 있어도 이 화면에는 띠를 둔다).
- 다 들면 바는 안내 바로 위에 서고(주 버튼 y 가 다른 화면보다 위 — 허용), 넘치면 바가 아래에 붙고 안내는 스크롤해서 바 밑에 나온다.
- **첫 화면 맞춤(`empty` 도 ① · ② 대상에 더한다):** ① 위치 없음 그림 ② 간격 줄이기는 **안내 묶음까지 포함해** 넘침을 잰다. ③ 사진 높이 ④ 사진 칸 생략은 **안내 묶음 높이를 빼고** 잰다(지금 기준 = 고지 · 제목 · 본문). 안내 때문에 사진 칸을 빼지 않는다(④). 사진 높이는 아래 「첫 줄 걸치기」에서만 줄인다. `empty` 는 ③ · ④ 를 하지 않는다. 불러오는 동안 재는 틀(`rc-ghost`)에도 같은 묶음을 넣는다. 안내가 서지 않는 갈래(위치 안 읽음 등)는 지금 그대로다.

**첫 줄 걸치기 (`empty-recent` 만 · lt-05 · usability:행동유도성 · law:선택적 주의):** 위 ① ~ ④ 를 정한 뒤, 안내 글 첫 줄이 첫 화면(스크롤 0)에 온전히 보이지 않으면 사진 높이(③ 과 같은 방법 · 폭 그대로 · cover 가운데 자르기 · 최소 `--seed-dimension-x16 × 2`)를 더 줄여 첫 줄이 바 아래에 걸치게 한다. 새 표시 · 새 부품 없음. 화면 크기 · 배율 · 미디어 쿼리가 아니라 재서 정하고, 첫 그리기 전에 끝낸다.

| 값 | 셈 |
|---|---|
| `보이는 높이` | 문서 `clientHeight` − `--seed-safe-area-bottom` |
| `안내 윗면` | `.loc-tag` 묶음 윗면(문서 좌표, 스크롤 0 기준 = `rect.top + scrollY`) |
| `필수` | 안내 윗면 + `--seed-dimension-x3`(묶음 위 여백) + `--seed-line-height-t3`(첫 줄) − 보이는 높이. 기본 글씨 30 · 1.3배 35 기준. **0 이하면 아무것도 하지 않는다** |
| `목표` | 필수 + `--seed-dimension-x2` (둘째 줄 윗부분이 살짝 걸려 「더 있음」으로 읽힌다) |
| `여유` | 지금 사진 높이(`offsetHeight`) − 최소 x16×2 |
| 적용 | 사진 칸이 있고 **여유 ≥ 필수**면 사진 높이를 `min(올림(목표), 여유)` 만큼 줄인다. 여유 < 필수이거나 사진 칸이 없으면 **줄이지 않는다**(반쯤 줄이고 안 보이는 모양을 만들지 않는다) |

`empty` · 위치 안 읽음 갈래 · `no-candidates` 에는 하지 않는다. 불러오는 동안 재는 틀(`rc-ghost`)에도 같은 셈을 해 보이는 첫 프레임부터 결과 높이다(30-10). 30-10 의 규칙대로 같은 방문 중에는 다시 키우지 않고, 창 크기 · 글꼴이 바뀔 때만 ① 부터 다시 잰다.

**걸치기 잰 값(개발 서버 · 지금 구현에 브라우저에서 사진 높이만 바꾼 흉내 · `empty-recent`):**

| 화면 | 글씨 1.0: 줄임 · 사진 칸 높이 · 첫 줄 | 글씨 1.3 |
|---|---|---|
| 390×664 | 38 · 169 · 보임 | 여유 26 < 35 → 그대로 |
| 375×667 | 17 · 180 · 보임 | 37 · 128 · 보임 |
| 360×660 | 15 · 173 · 보임 | 여유 30 < 35 → 그대로 |
| 360×640 | 35 · 153 · 보임 | 여유 10 → 그대로 |
| 360×600 | 여유 23 < 30 → 그대로(안내는 첫 화면 밖) | 사진 칸이 이미 없고 안내가 보임 |
| 390×844 · 360×800 · 338×662+안전 48 | 원래 보임 → 변화 없음 | 변화 없음 |

앱 문구(`&platform=app`)도 1.0 에서 같은 값이다. 주 · 보조 버튼과 위치 고지는 모두 첫 화면 안이다. 360×600 · 1.0 과 1.3배의 일부는 걸치지 못하며 F29 가 허용한 스크롤로 남는다.

**잰 값(개발 서버 · 최종 문구 · 안내를 DOM 에 끼워 넣은 흉내 · 구현 뒤 다시 잰다):**

| 화면 · 글씨 1.0 | 그림 둔 채 넘침 | ① 뒤 |
|---|---|---|
| `empty` 390×844 · 360×800 | 104 · 108 (안내가 첫 화면 밖) | 0 · 안내 아랫면 828 · 784 |
| `empty-recent` 390×844 · 360×800 | 127 · 131 | 0 · 사진 높이 그대로 · 고지 아랫면 565 · 521 |

360×640 은 `empty` · `empty-recent` 모두 안내가 첫 화면 밖이고 주 · 보조 버튼은 첫 화면 안이다(F29 허용). 글씨 1.3배 `empty-recent` 390 · 360 은 지금도 그림이 없어 안내가 약 60 아래로 넘친다(스크롤).

### 31-2. 시트 `camera-location-guide` (30-8 시트 틀 재사용 · register-confirm 과 scan 이 함께 씀)
| 요소 | 값 |
|---|---|
| 틀 | SEED `BottomSheet`(Root · Positioner · Backdrop · Content · Handle · Header · Title · Body · Footer) · 최대 높이 92dvh · Body 만 스크롤. 30-8 과 달리 **`Handle` 을 둔다**(끌어 내려 닫기가 계약). 닫기 X 는 두지 않는다(아래 「닫기」 하나) |
| 제목 | `common.camera-location-guide.title` · `BottomSheet.Title` 그대로 · 아래 풀이 줄 없음 |
| 앞글 ① | `after-note` `t4Regular` → `--seed-dimension-x1` → `finish-first` `t4Bold`(register-confirm 에서 연 창만 · 잃을 수 있는 것을 말해 굵게). 둘 다 `--seed-color-fg-neutral` |
| 앞글 ② `location-guide-web-note` | 웹만 · 위 `--seed-dimension-x2` · `t3Regular` muted |
| 기기 묶음 `location-guide-galaxy` · `location-guide-iphone` | 위 `--seed-dimension-x4` · 1px `--op-line` · 안쪽 위 `--seed-dimension-x3` → 머리글 `t4Bold` `--seed-color-fg-neutral` → `--seed-dimension-x2` → 번호 목록. 두 묶음은 같은 모양(먼저 것을 강조하지 않고 순서만 바꾼다). 접기 · 탭 없음 |
| 번호 목록 | `NumberedSteps variant=plain` — `ol` · 2열 [번호 원 `--seed-dimension-x6`(1px `--seed-color-fg-neutral-subtle` · 숫자 `t2Bold` muted tnum) \| 글 `t4Regular` `--seed-color-fg-neutral`] · 열 사이 x3 · 줄 사이 x2 · 글 첫 줄 가운데 = 원 가운데 · 여러 줄은 글 시작선 정렬 · `keep-all` |
| 메뉴 이름 줄바꿈 | 「…」 닫는 낫표와 바로 뒤 조사는 다른 줄로 가르지 않는다(그릴 때 사이에 U+2060 · 문구 값은 그대로) |
| `location-guide-variation-note` | 위 `--seed-dimension-x4` · `t3Regular` muted |
| `camera-location-guide-close` | Footer 고정 · `ActionButton variant=neutralOutline size=large` 전폭 · `--seed-radius-r1` · 높이 ≥ x12. 창 안에 채운 버튼 없음(읽는 창) |
| 정렬 | 모두 왼쪽(제목 시작선) |
| 아래에 더 있음 | 17-3 확인 창과 같은 방식: 내용이 넘칠 때만 Body 에 `data-tall` → 아래 안쪽 여백 `--seed-dimension-x12` + 아래 x12 흐림(mask). 판정은 창 높이와 무관하게 잰 값(여백을 더한 뒤 다시 판정해 출렁이지 않게) |
| 열 때 | 늘 맨 위 · 다시 열어도 맨 위 |

**열림 · 닫힘 · 초점:** 시간 · 이징 · 어둠은 6-5 바텀 시트(d6 · d4), 움직임 줄이기는 6-14 그대로. 초점은 SEED 시트 기본(창 안에 가둠) · 닫히면 `location-guide-open` 으로 돌아간다. 닫기 · 어둠 누르기 · 끌기 · `Esc` · 뒤로 가기는 모두 **창만** 닫고 뒤 화면의 사진 · 후보 길 · 스크롤 · 펼침 · 연출은 그대로다(다시 불러오지 않는다).

**뒤로 가기(6-5 에 더함 — 브라우저 · 휴대폰 제스처 포함):** 창이 열릴 때 같은 주소의 이력 한 칸을 쌓는다(화면을 다시 그리지 않는다). 그 칸이 빠지는 뒤로 가기는 **미저장 이탈 막기(`setBlocker`)보다 먼저** 창 닫기로 처리한다. 다른 방법으로 닫으면 그 칸을 걷어 내고, 걷을 때 이탈 막기가 불리지 않는다. 닫힌 뒤의 다음 뒤로 가기는 지금 규칙대로다.

**잰 값(시안 코드 · 최종 문구 · 뒤 코드는 지움):**

| 크기 · 글씨 | 창 높이 | 먼저 보이는 기기 순서 1번 아랫면 ↔ 흐림 윗면까지 여유 | 내용 넘침(스크롤) |
|---|---|---|---|
| 360×640 · 1.0 | 589 | 225 | 18 |
| 360×640 · 1.3 | 589 | 187 | 102 |
| 360×800 · 1.0 / 1.3 | 607 / 691 | 243 / 289 | 0 / 0 |
| 390×844 · 1.0 / 1.3 | 589 / 668 | 243 / 266 | 0 / 0 |
| 338×662 · 1.3 | 609 | 207 | 82 |

갤럭시 먼저 · 아이폰 먼저 값이 같고, 가로 넘침 0 · 「닫기」 높이 52 · 창 안.

### 31-3. 정리 끝 `scan.done-location-missing`
`done-all-unmatched` 와 같은 짜임이고 다른 것은: 위치 안내 상자 없음 · 설명 줄은 `unmatched-explain` · 31-1 안내 · 안내 아래 목록 위 간격 x4(31-1 lt-01 — 아래 카드 y 는 32 올라간다: 390×844 · 1.0 카드 윗면 497 → 465, 360×800 489 → 457). 주 행동 `go-home` 하나. 26-7 첫 화면(카드 2줄)은 360×800 · 1.0 에서 든다(첫 기록 안내가 함께 서도 두 줄째 아랫면 약 704 ≤ 바 윗면 719). 360×640 은 첫 기록 안내가 함께 서면 첫 카드가 바 아래로 밀린다(스크롤 · 권한 안내 상자가 서는 화면과 같은 수준).

### 31-4. 온보딩 2쪽 — 새 규칙 없음
30-1 · 30-4 그대로다. 최종 `intro-body` 를 `/onboarding?state=page-2` 에서 390×844 · 360×800 · 360×640 · 338×734(안전 영역 24 · 48) · 360×600 × 1.0 · 1.3 으로 재니 본문 1줄 늘어난 곳이 있어도(38 → 57 · 49 → 74) 가운데 스크롤 0 · 가로 넘침 0 이다.

### 31-5. 확인(measure) 항목 (구현 뒤 `design/04-build/evidence/` · 390×844 · 360×800 · 360×640 · 글씨 1.0 · 1.3)
ⓐ `location-guide-open` 누름 높이 · 너비 ≥ 48 · 글 대비 ≥ 4.5 ⓑ register-confirm: 문서 순서 = 주 버튼 → (보조) → `location-tag-note` → `location-guide-open` · 고지와 버튼 사이에 안내 0 · 390×844 · 360×800 · 1.0 에서 스크롤 0 에 안내 · 버튼이 모두 화면 안 · `empty-recent` 는 안내 첫 줄이 원래 보이는 화면에서 사진 높이가 안내 없을 때와 같고, 360×660 · 375×667 · 390×664 · 360×640 × 1.0 에서 첫 줄 아랫면 ≤ 보이는 높이 · 사진 칸 ≥ x16×2 · 모든 크기에서 주 · 보조 버튼이 첫 화면 안 ⓒ 안전 영역 48: 끝까지 내렸을 때 글 버튼 아랫면 ≤ 화면 − 48 · 중간에서 바 아래 띠에 글 픽셀 0 ⓓ scan: 안내 글 x = 버튼 글 x = 화면 좌우 여백선(±1) · 상자 0 · `done-location-missing` 의 버튼 아랫면 → 목록 윗면 = 16(±1) · 버튼 ↔ 첫 카드 누름 영역 겹침 0 ⓔ 창: 31-2 표의 1번 기준 · 「닫기」 창 안 · 1.3 가로 넘침 0 · 넘칠 때만 `data-tall` · 끝까지 내리면 마지막 줄이 흐림 밖 ⓕ 뒤로 가기(브라우저): 창만 닫힘 · register-confirm 에서 식당 미정 방문이 생기지 않음 · scan 결과 화면 유지 · 그다음 뒤로 가기는 지금 규칙 · 「닫기」로 닫은 뒤 뒤로 가기 한 번에 화면이 바뀜

### 31-6. 변경 기록 (rules-builder 2027-01-01 · location-tag-guide)
31절 신설 · seed-map(register-confirm `empty` · `empty-recent` · scan `done-location-missing`(새) · `done-read-partial`) · visual-spec(register-confirm · scan) · custom-registry `NumberedSteps` 에 `variant=plain`. 다른 절의 값은 바꾸지 않았다.

**수정 라운드 1 (rules-builder 2027-01-01 · review.json lt-01 · lt-05 · 사용자 허락):** lt-01 = 31-1 「안내 ↔ 바로 아래 카드 목록」 행 · 31-3. lt-05 = 31-1 「첫 줄 걸치기」(「안내 때문에 사진을 줄이지 않는다」를 「칸을 빼지 않고 첫 줄이 걸칠 만큼만 줄인다」로 바꿈 · F29 구조 변경 없음). 등록 확인의 글 버튼은 아래에 이어지는 내용이 없어 lt-01 과 같은 문제가 없다 — 간격 변경 없음. 지적 상태는 ux-auditor 가 판단한다.
