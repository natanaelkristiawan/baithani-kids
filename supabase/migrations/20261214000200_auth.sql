-- Auth: link Supabase users to teacher/parent rows and scope RLS by role.

alter table public.parents
  add column user_id uuid unique references auth.users (id) on delete cascade;
alter table public.teachers
  add column user_id uuid unique references auth.users (id) on delete cascade;
create index parents_user_id_idx on public.parents (user_id);
create index teachers_user_id_idx on public.teachers (user_id);

create or replace function public.current_parent_id()
returns uuid
language sql stable security definer set search_path = public
as $$ select id from public.parents where user_id = auth.uid() limit 1 $$;

create or replace function public.is_teacher()
returns boolean
language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.teachers where user_id = auth.uid()) $$;

create or replace function public.can_view_kid(kid uuid)
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (select 1 from public.kids where id = kid and parent_id = current_parent_id())
      or exists (select 1 from public.parent_links where kid_id = kid and parent_id = current_parent_id())
$$;

drop policy if exists "public read parents" on public.parents;
drop policy if exists "public read kids" on public.kids;
drop policy if exists "public read parent links" on public.parent_links;
drop policy if exists "public read teachers" on public.teachers;
drop policy if exists "public read attendance" on public.attendance;
drop policy if exists "register a child" on public.kids;
drop policy if exists "link a child" on public.parent_links;
drop policy if exists "record attendance" on public.attendance;
drop policy if exists "update attendance" on public.attendance;

-- Lessons and events stay public for the guest home/events/materi screens.

create policy "read own parent or teacher" on public.parents
  for select to authenticated
  using (user_id = auth.uid() or is_teacher());

create policy "read kids" on public.kids
  for select to authenticated
  using (is_teacher() or can_view_kid(id));

create policy "read parent links" on public.parent_links
  for select to authenticated
  using (is_teacher() or parent_id = current_parent_id());

create policy "read teachers" on public.teachers
  for select to authenticated
  using (true);

create policy "read attendance" on public.attendance
  for select to authenticated
  using (is_teacher() or can_view_kid(kid_id));

create policy "register a child" on public.kids
  for insert to authenticated
  with check (current_parent_id() is not null);

create policy "link a child" on public.parent_links
  for insert to authenticated
  with check (parent_id = current_parent_id() or is_teacher());

create policy "record attendance" on public.attendance
  for insert to authenticated
  with check (is_teacher());

create policy "update attendance" on public.attendance
  for update to authenticated
  using (is_teacher())
  with check (is_teacher());

create policy "create own parent row" on public.parents
  for insert to authenticated
  with check (user_id = auth.uid());

create policy "create own teacher row" on public.teachers
  for insert to authenticated
  with check (user_id = auth.uid());
