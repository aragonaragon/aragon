-- ═══════════════════════════════════════════════════════
-- Aragon's Paradox Box — Supabase Schema
-- Run this once in your Supabase SQL Editor.
-- ═══════════════════════════════════════════════════════

-- ─── Extensions ─────────────────────────────────────────
create extension if not exists "pgcrypto";

-- ─── game_reviews ────────────────────────────────────────
create table if not exists game_reviews (
  id            uuid primary key default gen_random_uuid(),
  title         text not null,
  title_ar      text not null,
  cover_image   text not null default '',
  score         numeric(3,1) not null check (score between 1 and 10),
  genre         text not null default '',
  platform      text not null default '',
  content       text not null default '',
  content_ar    text not null default '',
  verdict       text not null default '',
  verdict_ar    text not null default '',
  pros          text[] not null default '{}',
  cons          text[] not null default '{}',
  created_at    timestamptz not null default now()
);

alter table game_reviews enable row level security;

-- anyone can read
create policy "public read reviews"
  on game_reviews for select using (true);

-- only authenticated users (your admin session) can write
-- NOTE: since the site uses a simple password (not Supabase Auth),
-- insert/update/delete are locked here. For a single-author site,
-- the easiest approach is to use the service-role key only in a
-- server-side function, OR to temporarily disable RLS while seeding.
-- For now, allow all writes (tighten later with Supabase Auth):
create policy "allow all writes reviews"
  on game_reviews for all using (true) with check (true);

-- ─── novels ──────────────────────────────────────────────
create table if not exists novels (
  id            uuid primary key default gen_random_uuid(),
  title         text not null,
  description   text not null default '',
  cover_image   text not null default '',
  created_at    timestamptz not null default now()
);

alter table novels enable row level security;

create policy "public read novels"
  on novels for select using (true);

create policy "allow all writes novels"
  on novels for all using (true) with check (true);

-- ─── novel_chapters ──────────────────────────────────────
create table if not exists novel_chapters (
  id             uuid primary key default gen_random_uuid(),
  novel_id       uuid not null references novels(id) on delete cascade,
  chapter_number integer not null,
  title          text not null,
  content        text not null default '',
  created_at     timestamptz not null default now(),
  unique (novel_id, chapter_number)
);

alter table novel_chapters enable row level security;

create policy "public read chapters"
  on novel_chapters for select using (true);

create policy "allow all writes chapters"
  on novel_chapters for all using (true) with check (true);

-- ─── articles ────────────────────────────────────────────
create table if not exists articles (
  id            uuid primary key default gen_random_uuid(),
  title         text not null,
  title_ar      text not null,
  excerpt       text not null default '',
  excerpt_ar    text not null default '',
  content       text not null default '',
  content_ar    text not null default '',
  cover_image   text not null default '',
  author        text not null default 'Aragon',
  tags          text[] not null default '{}',
  created_at    timestamptz not null default now()
);

alter table articles enable row level security;

create policy "public read articles"
  on articles for select using (true);

create policy "allow all writes articles"
  on articles for all using (true) with check (true);

-- ─── Storage bucket: covers ──────────────────────────────
-- Run this in Supabase dashboard → Storage, OR via the API.
-- The SQL below uses the storage helper (available in Supabase):
insert into storage.buckets (id, name, public)
values ('covers', 'covers', true)
on conflict (id) do nothing;

-- Allow anyone to read files in the covers bucket
create policy "public read covers"
  on storage.objects for select
  using (bucket_id = 'covers');

-- Allow uploads (tighten with Supabase Auth later)
create policy "allow upload covers"
  on storage.objects for insert
  with check (bucket_id = 'covers');

create policy "allow delete covers"
  on storage.objects for delete
  using (bucket_id = 'covers');
