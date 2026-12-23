alter table public.titles add column if not exists stills jsonb not null default '[]'::jsonb;
