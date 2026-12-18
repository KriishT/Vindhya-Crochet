-- Run in the Supabase SQL Editor. Only the server-side key can access this table.
create table if not exists public.crochet_catalog (
  id integer primary key check (id = 1),
  revision integer not null default 0,
  state jsonb not null default '{"entries":{},"receipts":{},"drafts":{}}'::jsonb
);

alter table public.crochet_catalog enable row level security;
revoke all on public.crochet_catalog from anon, authenticated;
grant select, update on public.crochet_catalog to service_role;

insert into public.crochet_catalog (id) values (1) on conflict do nothing;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('crochet-photos', 'crochet-photos', true, 5242880, array['image/jpeg', 'image/png'])
on conflict (id) do nothing;
