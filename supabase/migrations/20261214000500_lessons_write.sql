-- Teachers can create and edit lesson material.

create policy "teachers add lessons" on public.lessons
  for insert to authenticated
  with check (is_teacher());

create policy "teachers edit lessons" on public.lessons
  for update to authenticated
  using (is_teacher())
  with check (is_teacher());

grant insert, update on public.lessons to authenticated;
