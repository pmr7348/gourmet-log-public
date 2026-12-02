import { useEffect, useState } from "react";

const cache = new Map<string, Promise<boolean>>();

/** 그림 파일이 실제로 불러와지는지 한 번 확인한다 (개발 서버는 없는 파일에도 HTML 로 답하므로 이미지로 읽어 본다) */
function probe(src: string): Promise<boolean> {
  let p = cache.get(src);
  if (!p) {
    p = new Promise<boolean>((resolve) => {
      const img = new Image();
      img.onload = () => resolve(img.naturalWidth > 0);
      img.onerror = () => resolve(false);
      img.src = src;
    });
    cache.set(src, p);
  }
  return p;
}

/** 모든 파일이 있으면 true, 하나라도 없으면 false, 확인 중이면 null (13-3 소셜 로고 대체 규칙) */
export function useAllAssets(srcs: string[]): boolean | null {
  const [ok, setOk] = useState<boolean | null>(null);
  const key = srcs.join("|");
  useEffect(() => {
    let alive = true;
    void Promise.all(srcs.map(probe)).then((r) => alive && setOk(r.every(Boolean)));
    return () => {
      alive = false;
    };
  }, [key]);
  return ok;
}
