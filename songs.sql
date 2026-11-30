-- Run once in Supabase SQL Editor (safe to run again).
create table if not exists public.songs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 80),
  artist text not null default '' check (char_length(artist) <= 80),
  url text not null default '' check (url = '' or url ~* '^https?://'),
  created_at timestamptz not null default now()
);
create index if not exists songs_user_idx on public.songs (user_id);
alter table public.songs enable row level security;

drop policy if exists "songs: owner all" on public.songs;
create policy "songs: owner all" on public.songs for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "songs: read visible universes" on public.songs;
create policy "songs: read visible universes" on public.songs for select
  using (exists (select 1 from public.profiles p
                 where p.id = songs.user_id and p.visibility in ('public','unlisted')));

grant select on public.songs to anon;
grant select, insert, update, delete on public.songs to authenticated;
