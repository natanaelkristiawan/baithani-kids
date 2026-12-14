-- RETURNING on a fresh kids row cannot see itself through a subquery, so check
-- parent_id directly before falling back to the parent_links lookup.

drop policy if exists "read kids" on public.kids;

create policy "read kids" on public.kids
  for select to authenticated
  using (
    is_teacher()
    or parent_id = current_parent_id()
    or exists (
      select 1 from public.parent_links
      where parent_links.kid_id = kids.id
        and parent_links.parent_id = current_parent_id()
    )
  );
