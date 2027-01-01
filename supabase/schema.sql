-- Supabase schema for MYSTIOS blog articles
-- Run this in your Supabase Dashboard -> SQL Editor

create extension if not exists "pgcrypto";

create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  excerpt text not null default '',
  content text not null default '',
  locale text not null default 'en' check (locale in ('en', 'fr')),
  tags text[] not null default '{}',
  cover_image text,
  published boolean not null default false,
  published_at timestamptz,
  author_id uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists articles_published_locale_idx
  on public.articles (published, locale, published_at desc);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists articles_set_updated_at on public.articles;
create trigger articles_set_updated_at
  before update on public.articles
  for each row
  execute function public.set_updated_at();

alter table public.articles enable row level security;

-- Public visitors can read only published articles
drop policy if exists "Public can read published articles" on public.articles;
create policy "Public can read published articles"
  on public.articles
  for select
  using (published = true);

-- Authenticated admin users can manage all articles
-- Optional: to restrict to a single admin email, replace `auth.role() = 'authenticated'`
-- with `auth.jwt() ->> 'email' = 'you@example.com'` in the policies below.
drop policy if exists "Authenticated users can read all articles" on public.articles;
create policy "Authenticated users can read all articles"
  on public.articles
  for select
  using (auth.role() = 'authenticated');

drop policy if exists "Authenticated users can insert articles" on public.articles;
create policy "Authenticated users can insert articles"
  on public.articles
  for insert
  with check (auth.role() = 'authenticated');

drop policy if exists "Authenticated users can update articles" on public.articles;
create policy "Authenticated users can update articles"
  on public.articles
  for update
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

drop policy if exists "Authenticated users can delete articles" on public.articles;
create policy "Authenticated users can delete articles"
  on public.articles
  for delete
  using (auth.role() = 'authenticated');

-- Explicit table grants (RLS policies still control row-level access)
grant usage on schema public to anon, authenticated;
grant select on public.articles to anon;
grant select, insert, update, delete on public.articles to authenticated;
