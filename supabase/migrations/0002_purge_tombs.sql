-- =====================================================================
-- 먹었지 (Gourmet Log) — 0002 정리 함수 확장
-- 0001 은 이미 실서버에 적용됐으므로 고치지 않고, 이 파일로 덧붙인다. 여러 번 실행해도 안전하다
-- (함수는 create or replace, 색인은 if not exists, 권한 닫기는 몇 번을 해도 같은 결과).
--
-- purge_old_deleted(retention) 가 아래 세 가지를 지우고 지운 줄 수의 합을 돌려준다 (기본 30일).
--   (a) visits 중 deleted_at 이 30일 지난 줄      — 처리방침 §3 「지운 표시 30일」
--   (b) places 중 deleted_at 이 30일 지난 줄      — 같은 항목
--   (c) account_tombs 중 deleted_at 이 30일 지난 줄 — 처리방침 §3 「계정을 지운 뒤 남기는 정보 30일 보관 뒤 파기」
-- 0001 은 (c) 를 지우지 않았다. 이제 같은 카카오로 다시 가입한 뒤 「지워진 옛 계정」 안내는
-- 30일 안에만 나온다 (그 뒤로는 새 계정으로 시작).
-- =====================================================================

create index if not exists places_deleted_at_idx
  on public.places (deleted_at) where deleted_at is not null;
create index if not exists account_tombs_deleted_at_idx
  on public.account_tombs (deleted_at);

create or replace function public.purge_old_deleted(retention interval default interval '30 days')
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  n_visits integer;
  n_places integer;
  n_tombs  integer;
begin
  delete from public.visits
   where deleted_at is not null and deleted_at < now() - retention;
  get diagnostics n_visits = row_count;

  delete from public.places
   where deleted_at is not null and deleted_at < now() - retention;
  get diagnostics n_places = row_count;

  delete from public.account_tombs
   where deleted_at < now() - retention;
  get diagnostics n_tombs = row_count;

  return n_visits + n_places + n_tombs;
end;
$$;

-- 실행 권한 — 0001 과 같이 누구에게도 열지 않는다 (콘솔 · 예약 실행에서만)
revoke all on function public.purge_old_deleted(interval) from public, anon, authenticated;

-- ---------------------------------------------------------------------
-- (선택) 자동 정리 예약 — 지금은 켜지 않는다. 켜려면:
--   1) 수퍼베이스 콘솔 → Database → Extensions 에서 pg_cron 을 켠다.
--   2) SQL Editor 에서 아래 두 줄을 차례로 실행한다 (이미 예약돼 있으면 지우고 다시 만든다):
--     select cron.unschedule(jobid) from cron.job where jobname = 'purge-old-deleted';
--     select cron.schedule('purge-old-deleted', '17 3 * * *', $$select public.purge_old_deleted()$$);
--   (매일 새벽 3시 17분 · 끄기: 위 첫 줄만 실행)
--   지금 한 번 직접 돌리려면 SQL Editor 에서: select public.purge_old_deleted();
-- ---------------------------------------------------------------------
