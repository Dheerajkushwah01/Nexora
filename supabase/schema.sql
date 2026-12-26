-- NEXORA – AI Super Universe
-- Run this in your Supabase project: SQL Editor > New query > paste > Run.
-- It creates the tables for real user accounts and turns on Row Level
-- Security so every user can only see and change their own data.

create extension if not exists "pgcrypto";

-- One profile row per registered user.
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  email text,
  created_at timestamptz not null default now()
);

-- Favourite games, tools and software per user.
create table if not exists public.favourites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  kind text not null check (kind in ('game', 'tool', 'software')),
  item_id text not null,
  item_name text not null,
  created_at timestamptz not null default now(),
  unique (user_id, kind, item_id)
);

-- Saved AI projects (websites, apps, presentations, writing...).
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null,
  content text not null,
  created_at timestamptz not null default now()
);

-- Activity: recently used tools and download history.
create table if not exists public.activity (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  action text not null,
  label text not null,
  created_at timestamptz not null default now()
);

-- Row Level Security: users only touch their own rows.
alter table public.profiles   enable row level security;
alter table public.favourites enable row level security;
alter table public.projects   enable row level security;
alter table public.activity   enable row level security;

create policy "own profile"   on public.profiles
  for all using (auth.uid() = id) with check (auth.uid() = id);

create policy "own favourites" on public.favourites
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "own projects" on public.projects
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "own activity" on public.activity
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- NOTE for the site owner (admin):
-- * Manage registered users in Supabase: Authentication > Users.
-- * The SUPABASE_SERVICE_ROLE_KEY bypasses RLS. Keep it secret, server-side
--   only (Vercel Environment Variables), never in browser code or GitHub.
