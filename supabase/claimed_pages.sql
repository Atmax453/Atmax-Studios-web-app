-- Which public pages already have an owner: page numbers only, never who owns them. Used by the "This is me" buttons.
create or replace function public.claimed_pages() returns jsonb language sql stable security definer set search_path to 'public' as $f$
  select jsonb_build_object(
    'p',(select coalesce(jsonb_agg(id),'[]'::jsonb) from people where user_id is not null),
    'h',(select coalesce(jsonb_agg(id),'[]'::jsonb) from houses where user_id is not null));
$f$;
revoke all on function public.claimed_pages() from public;
grant execute on function public.claimed_pages() to anon, authenticated;
