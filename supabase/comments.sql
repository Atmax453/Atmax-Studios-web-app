-- Comments with a name, a picture and replies. Only people who can_rate() a film (paid or watched) can write.
alter table public.comments add column if not exists parent_id bigint references public.comments(id) on delete cascade;
create index if not exists comments_title_idx on public.comments(title_id, id desc);
create index if not exists comments_parent_idx on public.comments(parent_id);
create index if not exists comments_user_idx on public.comments(user_id, created_at desc);

-- the name and small picture a viewer shows beside comments. Read and written only through the functions below
create table if not exists public.commenters(
  user_id uuid primary key references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 2 and 30),
  photo text check (photo is null or (length(photo) < 40000 and photo ~ '^data:image/jpeg;base64,[A-Za-z0-9+/=]+$')),
  updated_at timestamptz not null default now());
alter table public.commenters enable row level security;
revoke all on public.commenters from anon, authenticated;

create or replace function public.cm_name_error(p text) returns text language plpgsql stable security definer set search_path to '' as $$
begin
  if p is null or char_length(p) < 2 then return 'Write a name with at least 2 letters.'; end if;
  if char_length(p) > 30 then return 'Use 30 letters or fewer for your name.'; end if;
  if p ~ '@|https?:|www\.' then return 'Use a name, not an email or a link.'; end if;
  if not public.is_admin() and (regexp_replace(lower(p), '[^a-z0-9]', '', 'g') like 'atmax%'
     or exists(select 1 from public.people q where regexp_replace(lower(q.name), '[^a-z0-9]', '', 'g') = regexp_replace(lower(p), '[^a-z0-9]', '', 'g')
               and regexp_replace(lower(p), '[^a-z0-9]', '', 'g') <> '' and q.user_id is distinct from auth.uid()))
  then return 'That name belongs to someone on ATMAX STUDIOS. Choose another one.'; end if;
  return null;
end $$;
revoke all on function public.cm_name_error(text) from public, anon, authenticated;

create or replace function public.cm_clean(p text) returns text language sql immutable set search_path to '' as $$
  select nullif(btrim(regexp_replace(regexp_replace(coalesce(p,''), U&'[\200B-\200F\202A-\202E\2060-\2069\FEFF]', '', 'g'), '\s+', ' ', 'g')), '') $$;
revoke all on function public.cm_clean(text) from public, anon, authenticated;

-- every new comment passes here, whichever way it comes in
create or replace function public.cm_check() returns trigger language plpgsql security definer set search_path to '' as $$
declare r record;
begin
  if auth.uid() is not null then new.user_id := auth.uid(); new.created_at := now(); end if;
  new.body := btrim(new.body);
  new.name := left(split_part(coalesce(public.cm_clean(new.name), 'Viewer'), '@', 1), 30);
  if new.body = '' then raise exception 'cm:Write something first.'; end if;
  if exists(select 1 from public.titles t where t.id = new.title_id and t.allow_comment is false) then raise exception 'cm:Comments are closed for this film.'; end if;
  if new.parent_id is not null then
    select c.id, c.title_id, c.parent_id into r from public.comments c where c.id = new.parent_id;
    if r.id is null or r.title_id is distinct from new.title_id then raise exception 'cm:That comment was deleted.'; end if;
    new.parent_id := coalesce(r.parent_id, r.id);
  end if;
  if (select count(*) from public.comments c where c.user_id = new.user_id and c.created_at > now() - interval '1 minute') >= 5 then raise exception 'cm:Please wait a minute before you comment again.'; end if;
  return new;
end $$;
revoke all on function public.cm_check() from public, anon, authenticated;

create or replace trigger cm_check before insert on public.comments for each row execute function public.cm_check();

create or replace function public.cm_list(p_title bigint) returns json language sql stable security definer set search_path to '' as $$
  with roots as (select id from public.comments where title_id = p_title and parent_id is null order by id desc limit 200),
  l as (select c.id, c.parent_id, c.user_id, c.name, c.body, c.created_at, dense_rank() over (order by c.user_id) k
        from public.comments c where c.title_id = p_title and (c.id in (select id from roots) or c.parent_id in (select id from roots))),
  u as (select distinct on (l.k) l.k, l.user_id, coalesce(p.name, m.name, l.name) n, case when p.id is not null then p.photo_url else m.photo end ph, p.id pid, p.photo_focus pf
        from l left join public.commenters m on m.user_id = l.user_id
        left join lateral (select q.id, q.name, q.photo_url, q.photo_focus from public.people q where q.user_id = l.user_id order by q.id limit 1) p on true
        order by l.k, l.id desc)
  select json_build_object(
    'can', public.can_rate(p_title),
    'me', (select json_build_object('n', coalesce(p.name, m.name), 'ph', case when p.id is not null then p.photo_url else m.photo end, 'pid', p.id)
           from (select auth.uid() id) a left join public.commenters m on m.user_id = a.id
           left join lateral (select q.id, q.name, q.photo_url from public.people q where q.user_id = a.id order by q.id limit 1) p on true where a.id is not null),
    'u', coalesce((select json_object_agg(u.k, json_build_object('n', u.n, 'ph', u.ph, 'pid', u.pid, 'pf', u.pf)) from u), '{}'::json),
    'l', coalesce((select json_agg(json_build_object('id', l.id, 'pa', l.parent_id, 'u', l.k, 'b', l.body, 'at', l.created_at,
         'del', l.user_id = auth.uid() or public.is_admin()) order by l.id) from l), '[]'::json)) $$;

create or replace function public.cm_me(p_name text, p_photo text default null) returns json language plpgsql security definer set search_path to '' as $$
declare n text := public.cm_clean(p_name); e text;
begin
  if auth.uid() is null or not public.is_active() then return json_build_object('error', 'Please sign in.'); end if;
  e := public.cm_name_error(n);
  if e is not null then return json_build_object('error', e); end if;
  if coalesce(p_photo, '') <> '' and (length(p_photo) >= 40000 or p_photo !~ '^data:image/jpeg;base64,[A-Za-z0-9+/=]+$') then return json_build_object('error', 'That picture could not be used. Try another one.'); end if;
  insert into public.commenters(user_id, name, photo) values (auth.uid(), n, nullif(p_photo, ''))
  on conflict (user_id) do update set name = excluded.name, updated_at = now(), photo = case when p_photo is null then public.commenters.photo else nullif(p_photo, '') end;
  return json_build_object('ok', true);
end $$;

create or replace function public.cm_post(p_title bigint, p_body text, p_parent bigint default null, p_name text default null) returns json language plpgsql security definer set search_path to '' as $$
declare i bigint; r json; n text;
begin
  if auth.uid() is null then return json_build_object('error', 'Please sign in.'); end if;
  if not public.can_rate(p_title) then return json_build_object('error', 'lock'); end if;
  if char_length(btrim(coalesce(p_body, ''))) not between 1 and 500 then return json_build_object('error', 'Write between 1 and 500 letters.'); end if;
  select coalesce((select q.name from public.people q where q.user_id = auth.uid() order by q.id limit 1), (select m.name from public.commenters m where m.user_id = auth.uid())) into n;
  if n is null then
    r := public.cm_me(p_name, null);
    if r->>'error' is not null then return json_build_object('error', r->>'error', 'name', true); end if;
    n := public.cm_clean(p_name);
  end if;
  begin
    insert into public.comments(title_id, user_id, name, body, parent_id) values (p_title, auth.uid(), n, p_body, p_parent) returning id into i;
  exception when raise_exception then
    if sqlerrm like 'cm:%' then return json_build_object('error', substr(sqlerrm, 4)); end if; raise;
  end;
  return json_build_object('ok', true, 'id', i);
end $$;

create or replace function public.cm_delete(p_id bigint) returns json language plpgsql security definer set search_path to '' as $$
begin
  if auth.uid() is null then return json_build_object('error', 'Please sign in.'); end if;
  delete from public.comments c where c.id = p_id and (c.user_id = auth.uid() or public.is_admin());
  return json_build_object('ok', found);
end $$;

revoke all on function public.cm_list(bigint), public.cm_me(text, text), public.cm_post(bigint, text, bigint, text), public.cm_delete(bigint) from public;
grant execute on function public.cm_list(bigint) to anon, authenticated;
grant execute on function public.cm_me(text, text), public.cm_post(bigint, text, bigint, text), public.cm_delete(bigint) to authenticated;
revoke execute on function public.cm_me(text, text), public.cm_post(bigint, text, bigint, text), public.cm_delete(bigint) from anon;
