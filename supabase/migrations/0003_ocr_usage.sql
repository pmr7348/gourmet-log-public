-- =====================================================================
-- 0003_ocr_usage.sql — 영수증 글자 읽기 월 호출 수 세기 (4단계 F 묶음 · F-4)
--
-- 사용법: 수퍼베이스 콘솔 → SQL Editor → New query → 이 파일 전체를 붙여 넣고 Run (한 번).
--         다시 실행해도 안전하게 짰다(if not exists · create or replace).
--
-- 왜 필요한가: 네이버 CLOVA OCR 영수증(Basic)은 월 300건까지가 기본 요금이고 넘으면 건당 100원이 더 붙는다.
--   서버 함수 receipt-ocr 는 네이버로 사진을 보내기 **전에** 이번 달 수를 1 올리고, 300을 넘으면 보내지 않는다(이유 코드 service-limit).
--   보낸 호출은 성공 · 실패 · 그만둠 모두 센다(결정 5). 「한 달」 = 한국 시각 달력 월(매달 1일 0시) — 네이버 청구 기간과 같다.
--
-- 만드는 것
--  1) 표 ocr_usage        달(YYYY-MM · 한국 시각)마다 한 줄 — 호출 수 · 240건 · 300건 알림을 보낸 때(한 번만 보내려는 표시)
--  2) 줄 단위 접근 규칙(RLS): 켜 두고 규칙(policy)을 하나도 만들지 않는다 + anon · authenticated 권한 회수 → 일반 사용자(앱)는 읽지도 쓰지도 못한다
--  3) 함수 ocr_count_call(limit)        이번 달 수를 원자적으로(동시에 불러도 어긋나지 않게) 1 올린다. 한도에 닿았으면 올리지 않고 allowed=false
--  4) 함수 ocr_release_alert(month, kind) 메일 보내기에 실패했을 때 「보냈다」 표시를 되돌려 다음 호출이 다시 시도하게 한다
--  모두 service_role(서버 함수만 가진 비밀 키)만 부를 수 있다. 사용자 · 사진 정보는 이 표에 없다 — 달 · 건수 · 시각뿐.
-- =====================================================================

create table if not exists public.ocr_usage (
  month        text        primary key,            -- 'YYYY-MM' (한국 시각 기준)
  calls        integer     not null default 0,     -- 네이버로 보낸 호출 수
  alert_240_at timestamptz,                         -- 240건 알림 메일을 보낸(보내기로 한) 때
  alert_300_at timestamptz,                         -- 300건 알림 메일을 보낸(보내기로 한) 때
  updated_at   timestamptz not null default now()
);

alter table public.ocr_usage enable row level security;
-- 규칙(policy)을 만들지 않는다 = service_role 말고는 아무도 접근할 수 없다
revoke all on table public.ocr_usage from public, anon, authenticated;

-- 이번 달 호출 수를 1 올린다. 돌려주는 값(jsonb):
--   allowed  true 면 보내도 된다(수를 이미 올렸다) · false 면 한도(p_limit)에 닿아 보내지 않는다(수는 그대로)
--   month    'YYYY-MM' · calls 올린 뒤(또는 한도에 닿은) 수
--   alert    이 호출이 처음으로 240건 · 300건에 닿게 했으면 '240' · '300'(둘 다면 '300'), 아니면 null
--            — 메일은 이 값이 있을 때만 보낸다. 표시는 여기서 먼저 남기므로 동시에 두 번 보내지 않는다
create or replace function public.ocr_count_call(p_limit integer default 300)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  m        text := to_char(now() at time zone 'Asia/Seoul', 'YYYY-MM');
  cur      integer;
  a240     timestamptz;
  a300     timestamptz;
  alert    text := null;
begin
  insert into public.ocr_usage (month, calls) values (m, 0) on conflict (month) do nothing;

  -- 같은 달 줄을 잠가 두 호출이 동시에 와도 차례로 센다
  select calls, alert_240_at, alert_300_at into cur, a240, a300
    from public.ocr_usage where month = m for update;

  if cur >= p_limit then
    return jsonb_build_object('allowed', false, 'month', m, 'calls', cur, 'alert', null);
  end if;

  cur := cur + 1;
  if cur >= 300 and a300 is null then
    a300 := now();
    alert := '300';
  end if;
  if cur >= 240 and a240 is null then
    a240 := now();
    if alert is null then alert := '240'; end if;
  end if;

  update public.ocr_usage
     set calls = cur, alert_240_at = a240, alert_300_at = a300, updated_at = now()
   where month = m;

  return jsonb_build_object('allowed', true, 'month', m, 'calls', cur, 'alert', alert);
end;
$$;

-- 메일을 보내지 못했을 때 표시를 되돌린다 — 다음 호출이 다시 보내 본다
create or replace function public.ocr_release_alert(p_month text, p_kind text)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if p_kind = '240' then
    update public.ocr_usage set alert_240_at = null where month = p_month;
  elsif p_kind = '300' then
    update public.ocr_usage set alert_300_at = null where month = p_month;
  end if;
end;
$$;

revoke all on function public.ocr_count_call(integer) from public, anon, authenticated;
revoke all on function public.ocr_release_alert(text, text) from public, anon, authenticated;
grant execute on function public.ocr_count_call(integer) to service_role;
grant execute on function public.ocr_release_alert(text, text) to service_role;
grant select, insert, update on table public.ocr_usage to service_role;

-- ---------------------------------------------------------------------
-- 확인(선택): 이번 달 수 보기 — SQL Editor 에서   select * from public.ocr_usage order by month desc;
-- 새 달이 되면 줄이 새로 생기고 0 에서 다시 센다(지난 달 줄은 기록으로 남는다).
-- ---------------------------------------------------------------------
