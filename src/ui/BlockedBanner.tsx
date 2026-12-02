import { HStack, InlineBanner, Text, VStack } from "@seed-design/react";
import { Ico, svgs } from "./icons.tsx";
import { Sentences } from "./Copy.tsx";
import { exportWithToast } from "./ResultToast.tsx";

/**
 * 저장 불가 안내 ① (design-rules 13-5) — 경고 아이콘 + 글 칸: 제목 → 본문 → 도움 줄 → 「지금 내보내기」 링크, 모든 줄이 같은 시작선.
 * 위계: 제목(경고색 · 굵게) > 링크(굵은 밑줄) > 본문 > 도움 줄(muted). 경고색은 제목 + 아이콘만.
 * 링크는 설정으로 가지 않고 그 자리에서 기록 파일을 내려받은 뒤 내보내기 토스트를 띄운다.
 */
export function BlockedBanner({ title, body, help, link, linkTestId }: { title: string; body: string; help: string; link: string; linkTestId: string }) {
  const exportNow = () => exportWithToast();
  return (
    <InlineBanner.Root variant="neutralWeak" data-testid="blocked-banner" style={{ borderRadius: "var(--seed-radius-r3)" }}>
      <InlineBanner.Content>
        <HStack gap="x2" align="flex-start">
          <Ico svg={svgs.warning} size="x5" color="fg.critical" />
          <VStack style={{ minWidth: 0, flex: "1 1 0" }}>
            <Text textStyle="t4Bold" color="fg.critical" className="copy" data-testid="blocked-title">
              {title}
            </Text>
            <Text textStyle="t3Regular" color="fg.neutral" className="copy" style={{ paddingTop: "var(--seed-dimension-x1)" }} data-testid="blocked-body">
              <Sentences text={body} />
            </Text>
            <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy" style={{ paddingTop: "var(--seed-dimension-x2)" }} data-testid="blocked-help">
              <Sentences text={help} />
            </Text>
            <InlineBanner.Link className="blocked-link" data-testid={linkTestId} data-hit="x12" onClick={() => void exportNow()}>
              {link}
            </InlineBanner.Link>
          </VStack>
        </HStack>
      </InlineBanner.Content>
    </InlineBanner.Root>
  );
}
