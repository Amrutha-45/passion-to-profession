-- =============================================================================
-- Passion to Profession (P2P) — Complete Supabase PostgreSQL Schema & RLS
-- =============================================================================
-- Run this entire script in your Supabase Dashboard -> SQL Editor -> New query.
-- Never expose your Supabase service_role key in frontend code.

create extension if not exists "pgcrypto";

-- Helper trigger function for updated_at timestamps
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- =============================================================================
-- 1. profiles (linked 1:1 with auth.users)
-- =============================================================================
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  user_id uuid not null unique references auth.users(id) on delete cascade,
  full_name text not null default '',
  email text not null default '',
  phone text not null default '',
  college_name text not null default '',
  identified_passion text not null default '',
  interests text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_profiles_updated on public.profiles;
create trigger trg_profiles_updated
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- Automatically create a profile row when a new student signs up in Supabase Auth
create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  meta_name text;
  meta_phone text;
  meta_college text;
begin
  meta_name := coalesce(nullif(trim(new.raw_user_meta_data->>'full_name'), ''), nullif(trim(new.raw_user_meta_data->>'name'), ''), 'Student');
  meta_phone := coalesce(trim(new.raw_user_meta_data->>'phone'), '');
  meta_college := coalesce(trim(new.raw_user_meta_data->>'college_name'), '');

  insert into public.profiles (id, user_id, full_name, email, phone, college_name)
  values (new.id, new.id, meta_name, coalesce(new.email, ''), meta_phone, meta_college)
  on conflict (id) do update
    set full_name = coalesce(nullif(excluded.full_name, ''), public.profiles.full_name),
        email = coalesce(nullif(excluded.email, ''), public.profiles.email),
        phone = coalesce(nullif(excluded.phone, ''), public.profiles.phone),
        college_name = coalesce(nullif(excluded.college_name, ''), public.profiles.college_name);

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_auth_user();

-- =============================================================================
-- 2. passion_test_responses (stores every completed test submission's answers)
-- =============================================================================
create table if not exists public.passion_test_responses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  answers jsonb not null default '{}'::jsonb,
  question_count integer not null default 0,
  created_at timestamptz not null default now()
);

-- =============================================================================
-- 3. passion_results (stores computed passion category, careers, and roles)
-- =============================================================================
create table if not exists public.passion_results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  response_id uuid references public.passion_test_responses(id) on delete set null,
  passion_category text not null,
  top_categories text[] not null default '{}',
  scores jsonb not null default '{}'::jsonb,
  suitable_careers text[] not null default '{}',
  recommended_roles text[] not null default '{}',
  created_at timestamptz not null default now()
);

-- =============================================================================
-- 4. companies & jobs (optional catalog for live employer listings)
-- =============================================================================
create table if not exists public.companies (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  logo_text text not null default 'CO',
  logo_color text not null default '#2563EB',
  created_at timestamptz not null default now()
);

create table if not exists public.jobs (
  id uuid primary key default gen_random_uuid(),
  company_id uuid references public.companies(id) on delete cascade,
  title text not null,
  description text not null,
  required_skills text[] not null default '{}',
  passion_tags text[] not null default '{}',
  location text not null default 'Remote',
  job_type text not null default 'Full-time' check (job_type in ('Full-time', 'Part-time', 'Internship', 'Remote', 'Freelance')),
  experience_level text not null default 'Entry Level',
  salary_min integer not null default 0,
  salary_display text not null default 'Competitive',
  status text not null default 'open' check (status in ('open', 'closed')),
  is_demo boolean not null default false,
  created_at timestamptz not null default now()
);

-- =============================================================================
-- 5. job_matches (stores matched jobs, saved state, and applications per student)
-- =============================================================================
create table if not exists public.job_matches (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  passion_result_id uuid references public.passion_results(id) on delete set null,
  job_id text not null,
  job_title text not null,
  company_name text not null,
  passion_category text not null default '',
  match_reason text not null default '',
  is_saved boolean not null default false,
  is_applied boolean not null default false,
  applied_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, job_id)
);

drop trigger if exists trg_job_matches_updated on public.job_matches;
create trigger trg_job_matches_updated
  before update on public.job_matches
  for each row execute function public.set_updated_at();

-- Indexes for common user queries
create index if not exists idx_passion_responses_user on public.passion_test_responses(user_id, created_at desc);
create index if not exists idx_passion_results_user on public.passion_results(user_id, created_at desc);
create index if not exists idx_job_matches_user on public.job_matches(user_id, created_at desc);

-- =============================================================================
-- Grants & Row Level Security (RLS)
-- =============================================================================
grant usage on schema public to anon, authenticated;

-- Restrict user-owned tables strictly to authenticated users (RLS enforces per-row ownership)
revoke all on table public.profiles from anon;
revoke all on table public.passion_test_responses from anon;
revoke all on table public.passion_results from anon;
revoke all on table public.job_matches from anon;

grant select, insert, update on table public.profiles to authenticated;
grant select, insert on table public.passion_test_responses to authenticated;
grant select, insert on table public.passion_results to authenticated;
grant select, insert, update, delete on table public.job_matches to authenticated;
grant select on table public.companies, public.jobs to anon, authenticated;

alter table public.profiles enable row level security;
alter table public.passion_test_responses enable row level security;
alter table public.passion_results enable row level security;
alter table public.companies enable row level security;
alter table public.jobs enable row level security;
alter table public.job_matches enable row level security;

-- profiles: students can only read, insert, and update their own profile
drop policy if exists "students read own profile" on public.profiles;
create policy "students read own profile"
  on public.profiles for select
  using (auth.uid() = id and auth.uid() = user_id);

drop policy if exists "students insert own profile" on public.profiles;
create policy "students insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id and auth.uid() = user_id);

drop policy if exists "students update own profile" on public.profiles;
create policy "students update own profile"
  on public.profiles for update
  using (auth.uid() = id and auth.uid() = user_id)
  with check (auth.uid() = id and auth.uid() = user_id);

-- passion_test_responses: students can only read/insert their own test responses
drop policy if exists "students read own responses" on public.passion_test_responses;
create policy "students read own responses"
  on public.passion_test_responses for select
  using (auth.uid() = user_id);

drop policy if exists "students insert own responses" on public.passion_test_responses;
create policy "students insert own responses"
  on public.passion_test_responses for insert
  with check (auth.uid() = user_id);

-- passion_results: students can only read/insert their own test results
drop policy if exists "students read own results" on public.passion_results;
create policy "students read own results"
  on public.passion_results for select
  using (auth.uid() = user_id);

drop policy if exists "students insert own results" on public.passion_results;
create policy "students insert own results"
  on public.passion_results for insert
  with check (auth.uid() = user_id);

-- job_matches: students can only access and update their own matched/saved/applied jobs
drop policy if exists "students read own job matches" on public.job_matches;
create policy "students read own job matches"
  on public.job_matches for select
  using (auth.uid() = user_id);

drop policy if exists "students insert own job matches" on public.job_matches;
create policy "students insert own job matches"
  on public.job_matches for insert
  with check (auth.uid() = user_id);

drop policy if exists "students update own job matches" on public.job_matches;
create policy "students update own job matches"
  on public.job_matches for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "students delete own job matches" on public.job_matches;
create policy "students delete own job matches"
  on public.job_matches for delete
  using (auth.uid() = user_id);

-- companies & jobs: authenticated/public read access to open listings
drop policy if exists "read companies" on public.companies;
create policy "read companies"
  on public.companies for select
  using (true);

drop policy if exists "read open jobs" on public.jobs;
create policy "read open jobs"
  on public.jobs for select
  using (status = 'open');
