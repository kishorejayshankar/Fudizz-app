-- Fudizz MVP database blueprint (Supabase / PostgreSQL)
-- HOW TO USE (free, 5 minutes):
--   1. Create a free project at https://supabase.com
--   2. Open SQL Editor -> New query -> paste this whole file -> Run
--   3. Copy Project URL + anon key into .env.local (see .env.local.example)
-- Then the app moves from on-device demo storage to the cloud.

-- ---------- Profiles (one per signed-up user) ----------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null,
  handle text unique not null,
  neighbourhood text,
  -- Food DNA chosen by the member (editable, explainable)
  spice_level int check (spice_level between 1 and 5),
  textures text[] default '{}',
  favourite_cuisines text[] default '{}',
  diet text check (diet in ('Veg', 'Non-Veg', 'Both')),
  adventurous text check (adventurous in ('Low', 'Medium', 'High')),
  budget text,
  created_at timestamptz not null default now()
);

-- ---------- Communities ----------
create table if not exists public.communities (
  id text primary key,
  name text not null,
  description text,
  created_at timestamptz not null default now()
);

insert into public.communities (id, name, description) values
  ('biryani',    'Biryani Lovers — Chennai',    'Seeraga samba, dum, Madurai, Hyderabadi — every style, honest opinions.'),
  ('dosa',       'Dosa & Tiffin Trails',        'Crispy kari dosas, soft idlis and filter coffee mornings.'),
  ('chicken',    'Chicken Dish Society',        'Fry, roast, gravy, Chettinad — for people who judge by the chicken.'),
  ('streetfood', 'Chennai Street Food',         'Kothu parotta carts, evening snacks and neighbourhood legends.'),
  ('regional',   'Tamil Regional Kitchens',     'Chettinad, Madurai, Kongu and home-style cooking stories.')
on conflict (id) do nothing;

create table if not exists public.community_members (
  community_id text not null references public.communities (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (community_id, user_id)
);

-- ---------- Dish experience posts + questions ----------
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references public.profiles (id) on delete cascade,
  type text not null check (type in ('dish', 'question')),
  community_id text references public.communities (id),
  dish_name text,
  question text,
  place_name text,
  neighbourhood text,
  cuisine text,
  spice_level int check (spice_level between 1 and 5),
  textures text[] default '{}',
  flavours text[] default '{}',
  portion text,
  price_range text,
  liked text,
  would_change text,
  would_order_again boolean,
  photo_url text,
  is_sponsored boolean not null default false, -- sponsored must always be labelled
  created_at timestamptz not null default now()
);

-- ---------- Comments, follows, reactions, saves ----------
create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts (id) on delete cascade,
  author_id uuid not null references public.profiles (id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.follows (
  follower_id uuid not null references public.profiles (id) on delete cascade,
  following_id uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (follower_id, following_id),
  check (follower_id <> following_id)
);

create table if not exists public.likes (
  user_id uuid not null references public.profiles (id) on delete cascade,
  post_id uuid not null references public.posts (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, post_id)
);

create table if not exists public.saves (
  user_id uuid not null references public.profiles (id) on delete cascade,
  post_id uuid not null references public.posts (id) on delete cascade,
  status text not null default 'saved' check (status in ('saved', 'tried', 'notforme')),
  created_at timestamptz not null default now(),
  primary key (user_id, post_id)
);

-- ---------- Trust & safety ----------
create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  post_id uuid references public.posts (id) on delete cascade,
  reporter_id uuid not null references public.profiles (id) on delete cascade,
  reason text,
  status text not null default 'pending' check (status in ('pending', 'reviewed', 'dismissed')),
  created_at timestamptz not null default now()
);

-- ---------- Table permissions for the Data API (anon/authenticated roles) ----------
-- New Supabase projects do NOT grant these automatically to SQL-created tables.
grant usage on schema public to anon, authenticated;
grant select on public.profiles, public.communities, public.community_members,
  public.posts, public.comments, public.follows, public.likes, public.saves, public.reports
  to anon, authenticated;
grant insert, update, delete on public.profiles, public.community_members, public.posts,
  public.comments, public.follows, public.likes, public.saves, public.reports
  to authenticated;

-- ---------- Row Level Security (who can see/change what) ----------
alter table public.profiles enable row level security;
alter table public.communities enable row level security;
alter table public.community_members enable row level security;
alter table public.posts enable row level security;
alter table public.comments enable row level security;
alter table public.follows enable row level security;
alter table public.likes enable row level security;
alter table public.saves enable row level security;
alter table public.reports enable row level security;

-- Profiles: public to read, only owner can edit
create policy "profiles readable" on public.profiles
  for select using (true);
create policy "profiles insert own" on public.profiles
  for insert with check (auth.uid() = id);
create policy "profiles update own" on public.profiles
  for update using (auth.uid() = id);

-- Communities: readable by everyone, membership managed by owners of the row
create policy "communities readable" on public.communities
  for select using (true);
create policy "members readable" on public.community_members
  for select using (true);
create policy "members join leave own" on public.community_members
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Posts & comments: readable by everyone, signed-in members can create, authors edit theirs
create policy "posts readable" on public.posts
  for select using (true);
create policy "posts create signed in" on public.posts
  for insert with check (auth.uid() = author_id);
create policy "posts edit own" on public.posts
  for update using (auth.uid() = author_id);
create policy "posts delete own" on public.posts
  for delete using (auth.uid() = author_id);

create policy "comments readable" on public.comments
  for select using (true);
create policy "comments create signed in" on public.comments
  for insert with check (auth.uid() = author_id);
create policy "comments delete own" on public.comments
  for delete using (auth.uid() = author_id);

-- Likes / saves / follows: your own rows only
create policy "likes readable" on public.likes for select using (true);
create policy "likes own" on public.likes
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "saves own only" on public.saves
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "follows readable" on public.follows for select using (true);
create policy "follows own" on public.follows
  for all using (auth.uid() = follower_id) with check (auth.uid() = follower_id);

-- Reports: signed-in members can file; reviewed later from the admin screen
create policy "reports create signed in" on public.reports
  for insert with check (auth.uid() = reporter_id);
