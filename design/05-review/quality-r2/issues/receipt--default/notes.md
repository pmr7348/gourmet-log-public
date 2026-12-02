# receipt--default — quality-r2 이슈 폴더

<!-- f-rec:start -->
## F-REC — 영수증 찍기 (사용자 확정 기능 추가 · PRD 대비 누락 보완)

- 출처: `design/05-review/quality-r2/decisions.md` 「영수증 찍기」 (2026-11-08 사용자 결정) — 검수 지적이 아니라 이미 정한 기능 추가라 결정 칸은 「확정」
- 근거: PRD 성공 시나리오 3 「사용자는 영수증을 **찍어** 메뉴·수량·단가 표를 방문에 붙인다 (UF-03)」 · 화면 SCR-06 「영수증 **촬영**·결과」 (PRD.md 25 · 43행)
- 현재 캡처: `receipt--default@mobile.png` (390×844) · `receipt--default@mobile-min.png` (360×800) — design/04-build/captures 에서 복사, 코드 해시 sha256:d0f4cb81caca…
- 지금 보이는 것: 상단 「영수증」 바 → 영수증 + 돋보기 그림 상자 → 「영수증이 한 장 가득 나온 사진을 골라 주세요」 · 「밝은 곳에서 평평하게 찍은 사진일수록 잘 읽어요」 → 외부 전송 고지 상자 → 하단 버튼 **「영수증 사진 고르기」 하나뿐**. 앱 안 촬영으로 가는 길이 없다.

| id | 대상 | 심각도 | 영역 | 근거 태그 | 현상 | 확정된 방향 | 담당 | 바뀌는 설계 파일 | 결정 |
|---|---|---|---|---|---|---|---|---|---|
| F-REC | receipt.default · receipt.error · visit-detail 「영수증 추가」 진입 | Major | ux/flow | prd | PRD 는 영수증 「촬영」(가이드 프레임 · 찍기 → 확인 · 다시 찍기 안내)을 정했는데 프로토타입은 사진 파일 고르기만 있다. r1 범위(있는 화면의 디테일)에서 빠졌던 기능 누락 | 앱 안 촬영 화면(getUserMedia + 영수증 가이드 프레임 + 안내 한 줄) → 찍은 사진 확인(「다시 찍기」/「이 사진 쓰기」) → 기존 읽는 중 → 결과. 읽기 실패면 「다시 찍기」로 촬영 화면. 카메라 거부 · 없음 · 미지원이면 안내 한 줄과 함께 기본 카메라(`capture`) 또는 사진 고르기로(막다른 길 없음). 하단 바: 「사진에서 고르기」(테두리, 왼쪽) · 「영수증 찍기」(채운 버튼, 오른쪽, 메인) 같은 폭 나란히 — 주 행동 정책 「같은 목적의 두 경로」. 방문 상세 「영수증 추가」로 들어와도 같은 화면. 검수 · 캡처는 가짜 카메라 영상 | structure-builder → rules-builder → ux-writer → prototype-builder | screens.json · flows.md · design-rules.md · seed-map.json · content.json (· custom-registry.json — 촬영 화면 부품이 SEED 에 없을 때) | 확정 |

- 반영 순서: quality-r2 설계 수정 묶음 (계약 → 규칙 → 문구 → 👤 재승인 → 구현 → 검수). 셔터 누름 · 프레임 안내 움직임은 모션 체계(`motion-system-proposal.md`)와 함께.
- r1 관련: Q-032(「찍기」/「고르기」 섞임 — 촬영이 생기면 「찍기」가 실제 동작 이름이 된다) · Q-027(점선 상자 뜻 섞임)
<!-- f-rec:end -->
