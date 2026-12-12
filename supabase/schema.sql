-- Valtara website leads + Valt chat log.
-- Run in the Valtara Supabase project (the one fo.valtara.ai uses; keep
-- Chessmass separate). Safe to run more than once: it creates the tables if
-- they don't exist and adds the website's columns to the portfolio's tables
-- if they do.
--
-- Writers: api/lead.js and api/chat.js, using the service-role key (bypasses RLS).
-- Readers: the owner only, through RLS.

create extension if not exists pgcrypto;

-- Leads from /contact (source 'contact') and from Valt's contact card (source 'chat').
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  org text,
  topic text,
  profile text,
  source text,
  consent boolean not null default false,
  ip_hash text
);
alter table public.leads add column if not exists phone text;
alter table public.leads add column if not exists message text;
alter table public.leads add column if not exists site text;      -- valtara | omni | legaly | lms | fleet | intellidoc | realtor | onboarding
alter table public.leads add column if not exists budget text;
alter table public.leads add column if not exists timeline text;
create index if not exists leads_created_at_idx on public.leads (created_at desc);

-- Every Valt question and answer. Also drives the shared daily cap.
create table if not exists public.assistant_log (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  profile text,
  question text,
  answer text,
  ip_hash text
);
alter table public.assistant_log add column if not exists site text;
create index if not exists assistant_log_created_at_idx on public.assistant_log (created_at desc);

-- RLS on, no write policies: only the service role can insert.
alter table public.leads enable row level security;
alter table public.assistant_log enable row level security;

drop policy if exists "owner reads leads" on public.leads;
create policy "owner reads leads" on public.leads
  for select to authenticated using ((auth.jwt() ->> 'email') = 'fo@valtara.ai');

drop policy if exists "owner reads assistant_log" on public.assistant_log;
create policy "owner reads assistant_log" on public.assistant_log
  for select to authenticated using ((auth.jwt() ->> 'email') = 'fo@valtara.ai');

-- Retention: the chat widget promises nothing specific, but keep the log lean.
-- Schedule with pg_cron, or run by hand:
-- delete from public.assistant_log where created_at < now() - interval '90 days';
