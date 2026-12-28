// 시안용 임시 문구 — 버리는 코드다.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@seed-design/css/all.css";
import "../../styles/brand.css";
import "../../styles/app.css";
import "../../styles/topbar.css";
import "../../styles/intro.css";
import "../fr/fr.css";
import { FrPreview } from "../fr/FrPreview.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <FrPreview variant="b" />
  </StrictMode>,
);
