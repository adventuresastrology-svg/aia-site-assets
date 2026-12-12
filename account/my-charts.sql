-- My Charts (added 2026-12-04)
-- Free visitor accounts that keep My Sky Passport charts on every device.
-- Reuses the earlier Chart Vault table public.charts (one row per saved chart, owner-only RLS already in place).

-- Passport keeps a manual UTC offset for old or unusual time zones.
alter table public.charts add column if not exists utc_offset text;

-- Keep accounts a healthy size on the free database: at most 300 charts per person.
create or replace function public.charts_limit()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from public.charts c where c.owner_id = new.owner_id) >= 300 then
    raise exception 'chart limit reached';
  end if;
  return new;
end $$;
drop trigger if exists charts_limit on public.charts;
create trigger charts_limit before insert on public.charts for each row execute function public.charts_limit();

-- One small row per visitor: which chart is their main one, and their Adventure Passport stamps.
create table if not exists public.aia_sky (
  user_id    uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  active_id  uuid,
  stamps     jsonb,
  updated_at timestamptz not null default now()
);
alter table public.aia_sky enable row level security;
revoke all on public.aia_sky from anon;
grant select, insert, update, delete on public.aia_sky to authenticated;
alter table public.aia_sky drop constraint if exists aia_sky_size;
alter table public.aia_sky add constraint aia_sky_size check (coalesce(pg_column_size(stamps), 0) < 60000);

drop policy if exists aia_sky_own_select on public.aia_sky;
drop policy if exists aia_sky_own_insert on public.aia_sky;
drop policy if exists aia_sky_own_update on public.aia_sky;
drop policy if exists aia_sky_own_delete on public.aia_sky;
create policy aia_sky_own_select on public.aia_sky for select to authenticated using (user_id = auth.uid());
create policy aia_sky_own_insert on public.aia_sky for insert to authenticated with check (user_id = auth.uid());
create policy aia_sky_own_update on public.aia_sky for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy aia_sky_own_delete on public.aia_sky for delete to authenticated using (user_id = auth.uid());

-- Lets a visitor delete their own account and every saved chart.
create or replace function public.aia_delete_me()
returns void language plpgsql security definer set search_path = public, auth as $$
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  -- Practitioner Center accounts hold client files, so they are never deleted from this button.
  if exists (select 1 from pc_practitioners p where p.id = auth.uid()) then
    raise exception 'practitioner account';
  end if;
  delete from public.charts where owner_id = auth.uid();
  delete from auth.users where id = auth.uid();
end $$;
revoke all on function public.aia_delete_me() from public, anon;
grant execute on function public.aia_delete_me() to authenticated;

select 'ok' as result;

-- Saved work (added 2026-12-11)
-- One row per visitor per tool: Rectification Station saved cases and work in progress.
create table if not exists public.aia_saves (
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  skey       text not null,
  data       jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, skey)
);
alter table public.aia_saves enable row level security;
revoke all on public.aia_saves from anon;
grant select, insert, update, delete on public.aia_saves to authenticated;
alter table public.aia_saves drop constraint if exists aia_saves_key;
alter table public.aia_saves add constraint aia_saves_key check (skey in ('rts-cases'));
alter table public.aia_saves drop constraint if exists aia_saves_size;
alter table public.aia_saves add constraint aia_saves_size check (pg_column_size(data) < 1500000);

drop policy if exists aia_saves_own_select on public.aia_saves;
drop policy if exists aia_saves_own_insert on public.aia_saves;
drop policy if exists aia_saves_own_update on public.aia_saves;
drop policy if exists aia_saves_own_delete on public.aia_saves;
create policy aia_saves_own_select on public.aia_saves for select to authenticated using (user_id = auth.uid());
create policy aia_saves_own_insert on public.aia_saves for insert to authenticated with check (user_id = auth.uid());
create policy aia_saves_own_update on public.aia_saves for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy aia_saves_own_delete on public.aia_saves for delete to authenticated using (user_id = auth.uid());

select 'ok' as result;
