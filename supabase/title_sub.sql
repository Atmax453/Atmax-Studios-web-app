alter table public.titles add column if not exists title_sub text check (char_length(title_sub) <= 80);
