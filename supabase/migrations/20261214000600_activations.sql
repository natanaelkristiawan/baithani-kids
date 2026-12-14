-- Single-use activation links. Written and read only with the service role.

create table public.account_activations (
  token uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  expires_at timestamptz not null default now() + interval '24 hours',
  used_at timestamptz
);

alter table public.account_activations enable row level security;
revoke all on public.account_activations from anon, authenticated;
