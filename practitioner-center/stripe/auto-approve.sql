-- Practitioner Center: automatic approval from Stripe (added 2026-12-03)
-- Stripe events are recorded here. Only the server (service role) can read or write it.
create table if not exists public.pc_stripe_subs (
  subscription text primary key,
  customer     text,
  email        text,
  user_id      uuid references auth.users(id) on delete set null,
  status       text,
  updated_at   timestamptz not null default now()
);
alter table public.pc_stripe_subs enable row level security;
revoke all on public.pc_stripe_subs from anon, authenticated;

-- Called by the stripe-webhook function after it verifies Stripe's signature.
create or replace function public.pc_apply_stripe(p_sub text, p_customer text, p_email text, p_user text, p_status text)
returns text language plpgsql security definer set search_path = public, auth as $$
declare
  uid uuid;
  is_on boolean := p_status in ('active', 'trialing', 'past_due');
begin
  if p_sub is null or p_sub = '' then return 'skipped: no subscription'; end if;
  begin uid := nullif(p_user, '')::uuid; exception when others then uid := null; end;
  if uid is not null and not exists (select 1 from auth.users u where u.id = uid) then uid := null; end if;
  if uid is null then select s.user_id into uid from pc_stripe_subs s where s.subscription = p_sub; end if;
  if uid is null and coalesce(p_email, '') <> '' then
    select u.id into uid from auth.users u where lower(u.email) = lower(p_email) limit 1;
  end if;

  insert into pc_stripe_subs as s (subscription, customer, email, user_id, status, updated_at)
  values (p_sub, nullif(p_customer, ''), lower(nullif(p_email, '')), uid, p_status, now())
  on conflict (subscription) do update set
    customer   = coalesce(excluded.customer, s.customer),
    email      = coalesce(excluded.email, s.email),
    user_id    = coalesce(excluded.user_id, s.user_id),
    status     = excluded.status,
    updated_at = now();

  if uid is null then select s.user_id into uid from pc_stripe_subs s where s.subscription = p_sub; end if;
  if uid is null then return 'recorded: no account yet'; end if;

  if is_on then
    update pc_practitioners set approved = true where id = uid and approved = false;
    return 'approved';
  end if;

  -- Turn off only accounts that have no other live subscription. Admins and hand-approved free passes are never touched.
  if not exists (select 1 from pc_stripe_subs s where s.user_id = uid and s.subscription <> p_sub and s.status in ('active', 'trialing', 'past_due')) then
    update pc_practitioners set approved = false where id = uid and coalesce(is_admin, false) = false;
    return 'paused';
  end if;
  return 'kept: another live subscription';
end $$;
revoke all on function public.pc_apply_stripe(text, text, text, text, text) from public, anon, authenticated;
grant execute on function public.pc_apply_stripe(text, text, text, text, text) to service_role;

-- If someone pays before their account exists, approve them as soon as it is created.
create or replace function public.pc_approve_if_paid()
returns trigger language plpgsql security definer set search_path = public, auth as $$
declare em text;
begin
  select lower(u.email) into em from auth.users u where u.id = new.id;
  update pc_stripe_subs s set user_id = new.id where s.user_id is null and s.email = em;
  if exists (select 1 from pc_stripe_subs s where s.user_id = new.id and s.status in ('active', 'trialing', 'past_due')) then
    update pc_practitioners set approved = true where id = new.id;
  end if;
  return null;
end $$;
revoke all on function public.pc_approve_if_paid() from public, anon, authenticated;
drop trigger if exists pc_approve_if_paid on public.pc_practitioners;
create trigger pc_approve_if_paid after insert on public.pc_practitioners
  for each row execute function public.pc_approve_if_paid();
