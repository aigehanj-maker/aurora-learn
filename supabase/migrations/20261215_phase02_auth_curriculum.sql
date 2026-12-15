-- Aurora Learn Phase 02: execute ONCE in Supabase SQL Editor.
-- No service-role credentials or application passwords should be used in frontend.
-- Every account gets a student profile by default. Admin role is set ONLY in SQL Editor.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default '',
  role text not null default 'student' check (role in ('student', 'admin')),
  created_at timestamptz not null default now()
);

create or replace function public.make_aurora_profile()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles(id, display_name, role)
  values (new.id, left(coalesce(new.raw_user_meta_data ->> 'display_name', ''), 80), 'student')
  on conflict (id) do nothing;
  return new;
end;
$$;

-- Ensure accounts registered before the migration also receive a profile.
insert into public.profiles(id, display_name, role)
select id, left(coalesce(raw_user_meta_data ->> 'display_name', ''), 80), 'student'
from auth.users
on conflict (id) do nothing;

drop trigger if exists on_aurora_auth_user_created on auth.users;
create trigger on_aurora_auth_user_created
  after insert on auth.users
  for each row execute function public.make_aurora_profile();

create or replace function public.aurora_is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid()) and p.role = 'admin'
  );
$$;
revoke all on function public.aurora_is_admin() from public;
grant execute on function public.aurora_is_admin() to authenticated;

alter table public.profiles enable row level security;
revoke all on public.profiles from anon, authenticated;
grant select on public.profiles to authenticated;
-- Role and ID cannot be changed from browser; no INSERT / UPDATE / DELETE grants on profiles.
drop policy if exists "Aurora profile self read" on public.profiles;
create policy "Aurora profile self read" on public.profiles for select to authenticated
using (id = (select auth.uid()) or (select public.aurora_is_admin()));

create table if not exists public.grades (
  id uuid primary key default gen_random_uuid(),
  name text not null unique check (char_length(trim(name)) between 1 and 70),
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.subjects (
  id uuid primary key default gen_random_uuid(),
  grade_id uuid not null references public.grades(id) on delete cascade,
  name text not null check (char_length(trim(name)) between 1 and 120),
  medium text not null default 'en' check (medium in ('en','si','bilingual')),
  description text not null default '' check (char_length(description) <= 240),
  created_at timestamptz not null default now(),
  unique (grade_id, name, medium)
);

create index if not exists aurora_subject_grade on public.subjects(grade_id);

alter table public.grades enable row level security;
alter table public.subjects enable row level security;
revoke all on public.grades, public.subjects from anon, authenticated;
grant select, insert, update, delete on public.grades, public.subjects to authenticated;

drop policy if exists "Aurora grades read" on public.grades;
drop policy if exists "Aurora grades admin insert" on public.grades;
drop policy if exists "Aurora grades admin update" on public.grades;
drop policy if exists "Aurora grades admin delete" on public.grades;
create policy "Aurora grades read" on public.grades for select to authenticated using (true);
create policy "Aurora grades admin insert" on public.grades for insert to authenticated with check ((select public.aurora_is_admin()));
create policy "Aurora grades admin update" on public.grades for update to authenticated using ((select public.aurora_is_admin())) with check ((select public.aurora_is_admin()));
create policy "Aurora grades admin delete" on public.grades for delete to authenticated using ((select public.aurora_is_admin()));

drop policy if exists "Aurora subjects read" on public.subjects;
drop policy if exists "Aurora subjects admin insert" on public.subjects;
drop policy if exists "Aurora subjects admin update" on public.subjects;
drop policy if exists "Aurora subjects admin delete" on public.subjects;
create policy "Aurora subjects read" on public.subjects for select to authenticated using (true);
create policy "Aurora subjects admin insert" on public.subjects for insert to authenticated with check ((select public.aurora_is_admin()));
create policy "Aurora subjects admin update" on public.subjects for update to authenticated using ((select public.aurora_is_admin())) with check ((select public.aurora_is_admin()));
create policy "Aurora subjects admin delete" on public.subjects for delete to authenticated using ((select public.aurora_is_admin()));

-- AFTER registering your intended admin user, run this manually in SQL Editor,
-- replacing the placeholder with the exact admin email. Do not put this SQL in the browser.
-- update public.profiles set role = 'admin'
-- where id = (select id from auth.users where email = 'YOUR-ADMIN-EMAIL@example.com');
