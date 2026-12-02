import { Text } from "@seed-design/react";
import { Art, art } from "../../../ui/Art.tsx";
import { useAllAssets } from "../../../lib/useAssets.ts";

const SYMBOL = art("logo/login-social-kakao-mark.svg");

/**
 * 카카오 로그인 버튼 (design-rules 17-1) — 카카오 공식 규격: 노랑 면 · 검정 85% 글자 · 반경 12 · 테두리 · 그림자 없음.
 * 심볼 파일이 없으면 글자만 가운데에 둔다(빈 칸을 남기지 않는다) — 파일이 생기면 코드 변경 없이 나타난다.
 * 카카오 노랑은 이 버튼 안에서만 쓴다(4절 예외). 공급자를 더할 때는 provider prop 을 늘리지 않고 Custom 을 따로 등록한다.
 */
export function KakaoLoginButton({ label, onPress, navigating = false, testId = "login-kakao" }: { label: string; onPress: () => void; navigating?: boolean; testId?: string }) {
  const hasSymbol = useAllAssets([SYMBOL]) === true;
  return (
    <button type="button" className="kakao-login focusable" data-testid={testId} data-navigating={navigating ? "" : undefined} data-symbol={hasSymbol ? "" : undefined} aria-busy={navigating || undefined} aria-disabled={navigating || undefined} onClick={navigating ? undefined : onPress}>
      {hasSymbol ? (
        <span aria-hidden className="kakao-login__symbol">
          <Art src={SYMBOL} style={{ display: "block", width: "100%", height: "auto" }} />
        </span>
      ) : null}
      <Text textStyle="t4Bold" className="kakao-login__label nowrap">
        {label}
      </Text>
    </button>
  );
}
