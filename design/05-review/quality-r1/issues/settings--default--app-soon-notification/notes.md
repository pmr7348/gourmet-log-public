# settings.default.app-soon-notification — 묶음 C 이슈 (quality-r1)

캡처: settings--default--app-soon-notification@mobile--marked.png · settings--default--app-soon-notification@mobile-min--marked.png · settings--default--app-soon-notification@mobile-min.png · settings--default--app-soon-notification@mobile.png

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| C-050 | settings.default.app-soon-notification | 360 | responsive | Polish | ui-detail:G | 360 에서만 설명이 「알림 기능은 앱 출시 후에 쓸 수 / 있어요」로 끊겨 「있어요」만 둘째 줄에 남는다 (390 은 한 줄) | text-wrap: pretty 적용 또는 「알림은 앱이 나오면 쓸 수 있어요」로 줄인다 | prototype-builder | - |
| C-051 | settings.default.app-soon-notification | both | ux | Polish | usability:서비스 주도권 · llm-inferred | 「앱 출시 준비중이에요」 안내에서 할 수 있는 것이 「닫기」뿐이다. 앱 출시를 기다리는 사람을 붙잡을 다음 행동이 없다 | 앱 출시 소식 받기(이메일·카카오 채널 등) 보조 링크를 둘지 결정한다. 12-1 「버튼 하나」 규칙과 부딪치므로 규칙을 바꿀 때만 | rules-builder | design-rules.md · content.json |
