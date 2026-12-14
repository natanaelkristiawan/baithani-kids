-- Sunday School schema. Apply once: supabase db push, or paste into the SQL editor.

create table public.parents (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text,
  avatar_url text,
  created_at timestamptz not null default now()
);

create table public.kids (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  nickname text,
  age int check (age is null or age between 0 and 18),
  birth_date date,
  class text not null check (class in ('Toddlers', 'Primary', 'Juniors')),
  avatar_url text,
  parent_id uuid references public.parents (id) on delete set null,
  notes text,
  sort int not null default 0,
  in_attendance boolean not null default true,
  created_at timestamptz not null default now()
);

-- Lets a parent account see kids it did not register itself (Amara has two guardians).
create table public.parent_links (
  parent_id uuid not null references public.parents (id) on delete cascade,
  kid_id uuid not null references public.kids (id) on delete cascade,
  primary key (parent_id, kid_id)
);

create table public.teachers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  class text not null check (class in ('Toddlers', 'Primary', 'Juniors')),
  avatar_url text,
  phone text,
  on_duty boolean not null default false,
  sort int not null default 0,
  created_at timestamptz not null default now()
);

create table public.lessons (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  reference text not null,
  verse text,
  date_label text,
  tag text,
  month text,
  day text,
  pastel text,
  theme text,
  summary text[] not null default '{}',
  memory_verse text,
  memory_ref text,
  attachment_name text,
  attachment_size text,
  is_featured boolean not null default false,
  sort int not null default 0,
  created_at timestamptz not null default now()
);

create table public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  month text,
  day text,
  when_label text,
  tag text,
  pastel text,
  is_featured boolean not null default false,
  sort int not null default 0,
  created_at timestamptz not null default now()
);

create table public.attendance (
  id uuid primary key default gen_random_uuid(),
  kid_id uuid not null references public.kids (id) on delete cascade,
  service_date date not null,
  status text not null check (status in ('present', 'absent')),
  recorded_by text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (kid_id, service_date)
);

alter table public.parents enable row level security;
alter table public.kids enable row level security;
alter table public.parent_links enable row level security;
alter table public.teachers enable row level security;
alter table public.lessons enable row level security;
alter table public.events enable row level security;
alter table public.attendance enable row level security;

-- The app has no sign-in yet, so the publishable key reads class content.
create policy "public read parents" on public.parents for select to anon, authenticated using (true);
create policy "public read kids" on public.kids for select to anon, authenticated using (true);
create policy "public read parent links" on public.parent_links for select to anon, authenticated using (true);
create policy "public read teachers" on public.teachers for select to anon, authenticated using (true);
create policy "public read lessons" on public.lessons for select to anon, authenticated using (true);
create policy "public read events" on public.events for select to anon, authenticated using (true);
create policy "public read attendance" on public.attendance for select to anon, authenticated using (true);

create policy "register a child" on public.kids for insert to anon, authenticated with check (true);
create policy "link a child" on public.parent_links for insert to anon, authenticated with check (true);
create policy "record attendance" on public.attendance for insert to anon, authenticated with check (true);
create policy "update attendance" on public.attendance for update to anon, authenticated using (true) with check (true);

grant select on public.parents, public.kids, public.parent_links, public.teachers,
  public.lessons, public.events, public.attendance to anon, authenticated;
grant insert on public.kids, public.parent_links, public.attendance to anon, authenticated;
grant update on public.attendance to anon, authenticated;
