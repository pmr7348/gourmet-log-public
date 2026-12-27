import { readFileSync } from "node:fs";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import type { Plugin } from "vite";

// 문서 제목 · 설명은 문구 정본(design/03-rules/content.json 의 common.meta.*)에서 빌드·개발 때 index.html 에 넣는다
// — 화면 코드와 index.html 에 문구를 직접 쓰지 않는다 (lint-code-copy)
type Content = { common: Record<string, unknown> };
const content = JSON.parse(readFileSync(new URL("./design/03-rules/content.json", import.meta.url), "utf8")) as Content;
const meta = (key: string) => {
  const found = content.common[key];
  if (typeof found !== "string") throw new Error(`content.json 에 ${key} 가 없습니다`);
  return found.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
};

const metaFromContent: Plugin = {
  name: "meta-from-content",
  // 같은 자리가 여러 번(og 태그) 나오므로 모두 바꾼다 · 함수로 넘겨 문구 속 $ 가 치환 기호로 읽히지 않게
  transformIndexHtml: (html) => {
    const title = meta("meta.title");
    const description = meta("meta.description");
    return html.replaceAll("__META_TITLE__", () => title).replaceAll("__META_DESCRIPTION__", () => description);
  },
};

// 개발 포트는 design/config.json 의 devPort 다 — /init(또는 scaffold --migrate-port)이 server.port 에 넣는다.
// strictPort: 다른 프로젝트가 그 포트를 쓰고 있으면 다른 번호로 옮기지 않고 오류 (capture 가 이 포트로 연다)
export default defineConfig({
  server: { port: 5279, strictPort: true },
  plugins: [react(), metaFromContent],
});
