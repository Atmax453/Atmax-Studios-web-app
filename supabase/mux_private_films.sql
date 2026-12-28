-- Private films on Mux. The film_files table can only be read by admins; viewers go through get_video() and the "mux" function.
alter table public.film_files
  add column if not exists mux_upload text,
  add column if not exists mux_asset text,
  add column if not exists mux_playback text,
  add column if not exists mux_status text,
  add column if not exists mux_seconds integer,
  add column if not exists old_url text;
