import { ActionButton, HStack, Skeleton, VStack } from "@seed-design/react";
import { useEffect, useRef, useState } from "react";
import { api } from "../../lib/api.ts";
import { t } from "../../lib/content.ts";
import { leaveBlocked, navigate } from "../../lib/router.tsx";
import type { VisitDetail, VisitView } from "../../lib/types.ts";
import { useRemote } from "../../lib/useApi.ts";
import { ScreenTopBar } from "../../components/custom/ScreenTopBar/index.tsx";
import { Frame, Gutter } from "../../ui/Frame.tsx";
import { EmptyState } from "../../ui/States.tsx";
import { useInit } from "../../ui/lists.tsx";
import { Editor } from "./Editor.tsx";
import type { EditInit } from "./Editor.tsx";
import { Reader } from "./Reader.tsx";
import type { ReadInit } from "./Reader.tsx";

type Init = ReadInit & EditInit & { mode?: "editing" };
type Body = { visit: VisitDetail; history: VisitView[]; signedIn?: boolean };

const k = "screens.visit-detail";

export default function VisitDetailScreen({ id }: { id?: string }) {
  const init = useInit<Init>("visit-detail");
  if (!init) return null;
  return <Inner id={id} init={init} />;
}

function Inner({ id, init }: { id?: string; init: Init }) {
  const [reload, setReload] = useState(0);
  // 영수증에서 「메뉴 직접 적기」로 온 길은 고치기로 바로 열린다(?edit=1). ?fresh=1 이면 방금 만든 빈 방문 — 아무것도 저장하지 않고 나가면 남기지 않는다 (flows F3-g · pc-124)
  const query = new URLSearchParams(window.location.search);
  const fresh = query.get("fresh") === "1";
  const [editing, setEditing] = useState(init.mode === "editing" || query.get("edit") === "1");
  const kept = useRef(false);
  const alive = useRef(false);
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      // 저장하지 않고 이 화면을 떠났다 — 다시 마운트되는 경우(개발 모드의 이중 실행)는 지우지 않게 한 박자 기다린다
      if (fresh && id && !kept.current) window.setTimeout(() => (alive.current ? undefined : void api(`/api/visits/${id}`, { method: "DELETE" }).catch(() => undefined)), 300);
    };
  }, []);
  const data = useRemote<Body>(`/api/visits/${id ?? "default"}`, reload, { swapWhen: (a, b) => Boolean(a.visit.kept) !== Boolean(b.visit.kept) || a.visit.placeId !== b.visit.placeId });
  const again = () => setReload((n) => n + 1);

  // 로딩 뼈대는 실제 화면과 같은 자리 · 같은 크기 (13-7): 사진(맨 위에서 시작 · 4:3, 360 에서 16:10) → 배지 → 제목 → 일시 → 평가 줄(머리 + 칩 셋) → 메뉴 머리 + 버튼 → 표 3줄 → 하단 「기록함으로」 바 · 글 줄 없음(aria-label 로만)
  if (data.status === "loading")
    return (
      <Frame
        bottom={
          <div className="bottom-bar" aria-hidden>
            <Skeleton width="100%" height="x13" radius="8" />
          </div>
        }
      >
        <ScreenTopBar variant="photo-detail" backLabel={t(`${k}.loading.back-button`)} />
        <div className="photo-responsive" style={{ width: "100%", aspectRatio: "4 / 3" }}>
          <Skeleton width="100%" height="100%" radius="0" />
        </div>
        <Gutter>
          <VStack role="status" aria-busy="true" aria-label={t(`${k}.loading.loading-text`)} style={{ paddingTop: "var(--seed-dimension-x5)" }}>
            <VStack gap="x2">
              <Skeleton width="x16" height="x6" radius="8" />
              <Skeleton width="calc(var(--seed-dimension-x16) * 3.5)" height="x8" radius="8" />
              <Skeleton width="calc(var(--seed-dimension-x16) * 2)" height="x4" radius="8" />
              <VStack gap="x2" style={{ paddingTop: "var(--seed-dimension-x2)" }}>
                <Skeleton width="calc(var(--seed-dimension-x16) * 2.5)" height="x4" radius="8" />
                <HStack gap="x2">
                  {[0, 1, 2].map((i) => (
                    <div key={i} style={{ flex: 1 }}>
                      <Skeleton width="100%" height="x12" radius="full" />
                    </div>
                  ))}
                </HStack>
              </VStack>
            </VStack>
            <VStack gap="x3" style={{ paddingTop: "var(--seed-dimension-x8)" }}>
              <HStack justify="space-between" align="center">
                <Skeleton width="x16" height="x6" radius="8" />
                <Skeleton width="calc(var(--seed-dimension-x16) * 2)" height="x12" radius="8" />
              </HStack>
              <Skeleton width="100%" height="x12" radius="8" />
              <Skeleton width="100%" height="x12" radius="8" />
              <Skeleton width="100%" height="x12" radius="8" />
            </VStack>
          </VStack>
        </Gutter>
      </Frame>
    );

  if (data.status !== "ready")
    return (
      <Frame>
        <ScreenTopBar variant="plain" backLabel={t(`${k}.empty.back-button`)} />
        <EmptyState
          art="empty-records"
          image="illustrations/visit-detail-empty-blank-page.svg"
          title={t(`${k}.empty.empty-title`)}
          body={t(`${k}.empty.empty-body`)}
          action={
            <ActionButton variant="brandSolid" size="large" data-testid="go-home" onClick={() => void navigate("/home", { replace: true })} style={{ width: "100%", borderRadius: "var(--seed-radius-r1)" }}>
              {t(`${k}.empty.go-home`)}
            </ActionButton>
          }
        />
      </Frame>
    );

  const { visit, history, signedIn } = data.data;
  if (editing)
    return (
      <Editor
        visit={visit}
        init={init}
        onClose={() => {
          if (fresh) leaveBlocked(); // 방금 만든 빈 방문 — 이 화면을 떠나면 아래 정리가 지운다
          else setEditing(false);
        }}
        onSaved={() => {
          kept.current = true;
          setEditing(false);
          again();
        }}
      />
    );
  return <Reader key={visit.id} visit={visit} history={history} init={init} onEdit={() => setEditing(true)} reload={again} signedIn={signedIn} />;
}
