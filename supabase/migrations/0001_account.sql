-- =====================================================================
-- 0001_account.sql — 계정 · 기록 서버 저장 (백엔드 1단계 B 묶음)
--
-- 사용법: 수퍼베이스 콘솔 → SQL Editor → New query → 이 파일 전체를 붙여 넣고 Run (한 번).
--         다시 실행해도 안전하게 짰다(if not exists · create or replace · drop policy if exists).
--
-- 만드는 것
--  1) 표 visits         방문 기록 한 건 = 한 줄 (기록 본문은 body jsonb, 지운 표시는 deleted_at)
--  2) 표 places         내 식당 목록 — 다른 기기에서 식당 이름이 보이게 (사용자마다 따로, 사진 · 지도 좌표는 없음)
--  3) 표 account_tombs  지워진 계정 표지 — 「이 계정은 지워졌다」 · 「같은 카카오의 옛 계정」을 알려 주는 용도. 앱에서 직접 읽기 · 쓰기 불가
--  4) 줄 단위 접근 규칙(RLS): visits · places 는 로그인한 본인 줄만 읽기 · 쓰기 · 지우기, account_tombs 는 아무도 직접 접근 불가
--  5) 함수 delete_my_account()  본인 기록 · 식당을 지우고 표지를 남긴 뒤 로그인 계정까지 완전 삭제 (로그인한 사용자만 부를 수 있음)
--  6) 함수 my_account_state()   「지금 이 계정이 지워졌나」 + 「같은 카카오의 지워진 옛 계정 id 들」 (로그인한 사용자만)
--  7) 함수 purge_old_deleted()  지운 표시(deleted_at)가 30일 지난 줄을 완전히 지우는 정리 함수 (자동 실행은 켜지 않음 — 맨 아래 안내)
--
-- id 칸은 text 이고 기본키는 (user_id, id) 다.
--  - 기록 id 는 기기가 만든 uuid(crypto.randomUUID)지만, 식당 id 는 앱의 식당 번호(예: p-eulji)라 uuid 가 아니다.
--  - 사용자마다 따로 두므로 다른 사용자가 같은 id 를 써도 서로 덮어쓰지 않는다(남의 id 를 선점해 막는 일도 없다).
--  - 앱은 upsert(onConflict: user_id,id) 로 같은 id 를 덮어쓴다 — 두 번 올려도 둘이 되지 않는다.
-- 비밀 키(service_role)는 쓰지 않는다 — 계정 지우기도 아래 함수(security definer)가 한다.
-- =====================================================================

-- ---------- 표 ----------
create table if not exists public.visits (
  id         text        not null,
  user_id    uuid        not null references auth.users (id) on delete cascade,
  body       jsonb       not null default '{}'::jsonb,
  deleted_at timestamptz,
  updated_at timestamptz not null default now(),
  primary key (user_id, id)
);

create table if not exists public.places (
  id         text        not null,
  user_id    uuid        not null references auth.users (id) on delete cascade,
  body       jsonb       not null default '{}'::jsonb,
  deleted_at timestamptz,
  updated_at timestamptz not null default now(),
  primary key (user_id, id)
);

-- 지워진 계정 표지 — auth.users 를 가리키지 않는다(계정이 지워져도 남아야 하므로)
create table if not exists public.account_tombs (
  user_id      uuid        primary key,
  provider_sub text,
  deleted_at   timestamptz not null default now()
);

create index if not exists visits_user_updated_idx on public.visits (user_id, updated_at);
create index if not exists places_user_updated_idx on public.places (user_id, updated_at);
create index if not exists visits_deleted_at_idx   on public.visits (deleted_at) where deleted_at is not null;
create index if not exists account_tombs_sub_idx   on public.account_tombs (provider_sub);

-- 고친 때 자동 갱신 (다른 기기가 「바뀐 것」을 알아보는 기준)
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists visits_set_updated_at on public.visits;
create trigger visits_set_updated_at before update on public.visits
  for each row execute function public.set_updated_at();

drop trigger if exists places_set_updated_at on public.places;
create trigger places_set_updated_at before update on public.places
  for each row execute function public.set_updated_at();

-- ---------- 줄 단위 접근 규칙 (RLS) ----------
alter table public.visits        enable row level security;
alter table public.places        enable row level security;
alter table public.account_tombs enable row level security;

-- visits : 본인 줄만 (읽기 · 넣기 · 고치기 · 지우기)
drop policy if exists visits_select_own on public.visits;
drop policy if exists visits_insert_own on public.visits;
drop policy if exists visits_update_own on public.visits;
drop policy if exists visits_delete_own on public.visits;
create policy visits_select_own on public.visits for select to authenticated using (user_id = (select auth.uid()));
create policy visits_insert_own on public.visits for insert to authenticated with check (user_id = (select auth.uid()));
create policy visits_update_own on public.visits for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy visits_delete_own on public.visits for delete to authenticated using (user_id = (select auth.uid()));

-- places : 본인 줄만
drop policy if exists places_select_own on public.places;
drop policy if exists places_insert_own on public.places;
drop policy if exists places_update_own on public.places;
drop policy if exists places_delete_own on public.places;
create policy places_select_own on public.places for select to authenticated using (user_id = (select auth.uid()));
create policy places_insert_own on public.places for insert to authenticated with check (user_id = (select auth.uid()));
create policy places_update_own on public.places for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy places_delete_own on public.places for delete to authenticated using (user_id = (select auth.uid()));

-- account_tombs : 정책 없음 = 앱(anon · authenticated)은 직접 접근 불가. 아래 함수로만 읽고 쓴다.
revoke all on public.account_tombs from anon, authenticated;
-- 로그인하지 않은 사용자는 기록 표에 아예 닿지 않는다
revoke all on public.visits from anon;
revoke all on public.places from anon;
grant select, insert, update, delete on public.visits to authenticated;
grant select, insert, update, delete on public.places to authenticated;

-- ---------- 함수 ----------
-- 계정 지우기 — 비밀 키 없이 한다(security definer). 로그인한 본인만 부를 수 있고, 지우는 대상은 언제나 호출한 본인이다.
create or replace function public.delete_my_account()
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  sub text;
begin
  if uid is null then
    raise exception 'not authenticated' using errcode = '28000';
  end if;

  -- 같은 카카오로 다시 가입해도 「옛 계정이 지워졌다」를 알 수 있게 카카오 사용자 번호를 남긴다
  select i.provider_id into sub
    from auth.identities i
   where i.user_id = uid and i.provider = 'kakao'
   limit 1;

  insert into public.account_tombs (user_id, provider_sub, deleted_at)
  values (uid, sub, now())
  on conflict (user_id) do update set provider_sub = excluded.provider_sub, deleted_at = excluded.deleted_at;

  delete from public.visits where user_id = uid;
  delete from public.places where user_id = uid;
  delete from auth.users    where id = uid;
end;
$$;

-- 지금 계정 상태 — {"deleted": true|false, "oldAccountIds": [같은 카카오의 지워진 옛 계정 id…]}
-- 계정이 지워진 뒤에도 (아직 끝나지 않은 로그인 표로) 부르면 deleted: true 를 돌려준다.
create or replace function public.my_account_state()
returns jsonb
language plpgsql
security definer
stable
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  sub text;
  is_deleted boolean;
  olds jsonb;
begin
  if uid is null then
    raise exception 'not authenticated' using errcode = '28000';
  end if;

  select exists (select 1 from public.account_tombs t where t.user_id = uid) into is_deleted;

  select i.provider_id into sub
    from auth.identities i
   where i.user_id = uid and i.provider = 'kakao'
   limit 1;
  if sub is null then
    select t.provider_sub into sub from public.account_tombs t where t.user_id = uid;
  end if;

  select coalesce(jsonb_agg(t.user_id order by t.deleted_at), '[]'::jsonb) into olds
    from public.account_tombs t
   where sub is not null and t.provider_sub = sub and t.user_id <> uid;

  return jsonb_build_object('deleted', is_deleted, 'oldAccountIds', olds);
end;
$$;

-- 30일 지난 지운 표시 줄 정리 — 앱이 부르는 함수가 아니다(사용자 권한으로는 실행 불가, 콘솔 · 예약 실행에서만).
-- 계정 지움 표지(account_tombs)는 지우지 않는다(작고, 「계정이 지워졌어요」 안내에 필요하다).
create or replace function public.purge_old_deleted(retention interval default interval '30 days')
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  n integer;
begin
  delete from public.visits where deleted_at is not null and deleted_at < now() - retention;
  get diagnostics n = row_count;
  return n;
end;
$$;

-- 실행 권한 — 기본으로 누구나(anon 포함)에게 열려 있는 것을 닫고 필요한 쪽만 연다
revoke all on function public.delete_my_account()        from public, anon, authenticated;
revoke all on function public.my_account_state()         from public, anon, authenticated;
revoke all on function public.purge_old_deleted(interval) from public, anon, authenticated;
revoke all on function public.set_updated_at()           from public, anon, authenticated;
grant execute on function public.delete_my_account() to authenticated;
grant execute on function public.my_account_state()  to authenticated;

-- ---------------------------------------------------------------------
-- (선택) 자동 정리 예약 — 지금은 켜지 않는다. 사용자 수가 생기면 켠다.
--   수퍼베이스 콘솔 → Database → Extensions 에서 pg_cron 을 켠 뒤 아래 한 줄을 실행:
--     select cron.schedule('purge-old-deleted', '17 3 * * *', $$select public.purge_old_deleted()$$);
--   (매일 새벽 3시 17분에 30일 지난 지운 표시를 지운다. 끄기: select cron.unschedule('purge-old-deleted');)
--   지금 한 번 직접 돌리려면 SQL Editor 에서: select public.purge_old_deleted();
-- ---------------------------------------------------------------------
