# 먹었지 (Refeat)

음식 사진과 영수증으로 남기는 개인 미식 기록 앱 — **https://refeat-xi.vercel.app**

사진 속 촬영 시각·위치로 방문을 만들고, 영수증을 찍으면 메뉴·금액·결제 시각과 「영수증 속 식당」을 읽어 기록에 붙입니다. 다녀간 식당은 지도와 「근처에서 가본 곳」으로 다시 찾을 수 있습니다.

## 만든 방식
PRD 한 장에서 동작하는 프로토타입까지, 단계마다 검사(게이트)를 통과하며 진행했습니다.

```
PRD 점검 → 경쟁 앱·레퍼런스 분석 → 화면 구조 → 방향·디자인 규칙 → 구현 → UX 검수 → 승인
```

| 폴더 | 내용 |
|---|---|
| `PRD.md` · `design/00-prd/` | 요구사항 · 단계별 계획과 결정 기록 |
| `design/01-research/` | 경쟁 앱 비교 · 패턴 분석 (원본 캡처 이미지는 저작권 때문에 빼 두었습니다) |
| `design/02-structure/` | 화면 계약(`screens.json` — 화면×상태) · 시나리오(`flows.md`) · 구조 사전 점검 |
| `design/03-rules/` | 디자인 규칙(`design-rules.md`) · SEED 매핑 · 화면 문구(`content.json`) |
| `design/04-build/` | 구현 기록 · 화면×상태 주소(`routes.json`) |
| `design/05-review/` | UX 검수 결과(`review.json`) · 회고(`retro.md`) |
| `design/gate-results/` | 단계별 자동 검사 결과 |

## 기술
- React + Vite + TypeScript · 당근 디자인 시스템 [SEED](https://github.com/daangn/seed-design)
- 수퍼베이스(DB · 인증 · Edge Functions) · 카카오 로그인 · 카카오 로컬(장소 검색) · 카카오맵
- 네이버 CLOVA OCR (영수증 특화 모델) — `supabase/functions/receipt-ocr`
- msw — 모든 화면×상태를 `?state=<상태>` 주소로 열 수 있음(개발 모드)

## 실행
```bash
npm install
cp .env.example .env.local   # 값 채우기 (아래 보안 참고)
npm run dev
```
키가 없으면 가짜 응답(msw)으로 화면을 둘러볼 수 있습니다.

## 보안
- 이 저장소에는 **어떤 비밀 키도 들어 있지 않습니다.** 서버용 키(CLOVA · 카카오 REST · Resend · 수퍼베이스 service_role)는 수퍼베이스 Secrets 에만 있고, 앱용 공개 값은 각자의 `.env.local`(깃허브 제외)에 둡니다. 이름 목록은 `.env.example` 참고.
- 서버 함수는 로그인한 사용자만 받고, 허용한 주소(CORS)만 받으며, 기기별 요청 수와 월 호출 수를 제한합니다.
- 영수증 사진 · 읽은 결과 · 사용자 id 는 서버 로그에 남기지 않습니다.

## 연락
pmr7348@naver.com
