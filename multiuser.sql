-- Safe to run more than once. SQL Editor -> New query -> paste all -> Run.

-- 1. profiles: one row per universe
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique check (username ~ '^[a-z0-9_]{3,20}$'),
  universe_name text not null default 'my little universe',
  tagline text not null default '',
  about text not null default '',
  visibility text not null default 'unlisted' check (visibility in ('private','unlisted','public')),
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;

drop policy if exists "profiles: read visible or own" on public.profiles;
create policy "profiles: read visible or own" on public.profiles for select
  using (visibility in ('public','unlisted') or auth.uid() = id);
drop policy if exists "profiles: update own" on public.profiles;
create policy "profiles: update own" on public.profiles for update
  using (auth.uid() = id) with check (auth.uid() = id);

-- 2. auto-create a profile when someone signs up
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, username)
  values (new.id, coalesce(lower(new.raw_user_meta_data->>'username'),
                           'user_' || substr(replace(new.id::text,'-',''),1,8)));
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- 3. username availability check (works even for private profiles)
create or replace function public.username_taken(name text) returns boolean
language sql security definer set search_path = public stable as
$$ select exists (select 1 from public.profiles where username = lower(name)) $$;
grant execute on function public.username_taken(text) to anon, authenticated;

-- 4. memories: every row belongs to its owner
alter table public.memories alter column user_id set default auth.uid();
alter table public.memories enable row level security;
drop policy if exists "memories: owner all" on public.memories;
create policy "memories: owner all" on public.memories for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "memories: read visible universes" on public.memories;
create policy "memories: read visible universes" on public.memories for select
  using (exists (select 1 from public.profiles p
                 where p.id = memories.user_id and p.visibility in ('public','unlisted')));

-- 5. photos bucket (files live in {user_id}/{file})
drop policy if exists "photos: owner upload" on storage.objects;
create policy "photos: owner upload" on storage.objects for insert to authenticated
  with check (bucket_id = 'photos' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "photos: owner delete" on storage.objects;
create policy "photos: owner delete" on storage.objects for delete to authenticated
  using (bucket_id = 'photos' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "photos: owner read" on storage.objects;
create policy "photos: owner read" on storage.objects for select to authenticated
  using (bucket_id = 'photos' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "photos: read visible universes" on storage.objects;
create policy "photos: read visible universes" on storage.objects for select
  using (bucket_id = 'photos' and exists (
    select 1 from public.profiles p
    where p.id::text = (storage.foldername(name))[1] and p.visibility in ('public','unlisted')));

-- 6. YOUR existing account needs a profile (trigger only covers new signups).
--    Change YOUR_EMAIL and the username, then run this part too:
insert into public.profiles (id, username, tagline, about)
select id, 'ash', 'its all about ashhhhh~',
  'Computer engineering student. Builder of odd little worlds. Cute on the outside, dangerous with a laptop.'
from auth.users where email = 'YOUR_EMAIL'
on conflict (id) do nothing;
