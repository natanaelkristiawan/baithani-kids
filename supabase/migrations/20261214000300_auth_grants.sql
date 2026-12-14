-- Grants needed by the sign-up flow to create the signed-in user's profile row.

grant insert on public.parents, public.teachers to authenticated;
