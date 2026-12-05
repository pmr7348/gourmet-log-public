// 시안용 임시 문구 — 버리는 코드다. (문구는 content.json 의 screens.onboarding.* 를 그대로 읽는다)
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@seed-design/css/all.css";
import "../../styles/brand.css";
import "../../styles/app.css";
import "../../styles/intro.css";
import "../ov/ov.css";
import { OvPreview } from "../ov/OvPreview.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <OvPreview variant="a" />
  </StrictMode>,
);
