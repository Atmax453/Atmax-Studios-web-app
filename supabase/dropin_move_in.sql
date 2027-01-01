-- Brings Dropin's people and trips from the old database. Safe to run again: it replaces everything it brought before.
create or replace function dl_private.move_in() returns jsonb language plpgsql security definer set search_path to '' as $f$
declare j jsonb; r record; t text; c text; res jsonb:='{}'; n bigint; s int;
begin
  perform extensions.http_set_curlopt('CURLOPT_TIMEOUT_MS','20000');
  select h.status,h.content::jsonb into s,j from extensions.http(('POST','https://xzeahvkmvrdpxcfsgwqh.supabase.co/rest/v1/rpc/dl_move_out',array[extensions.http_header('apikey','sb_publishable_LCRngOPZzgc6E-QwT6jjZQ_hb0qqLjY')],'application/json',jsonb_build_object('k',(select decrypted_secret from vault.decrypted_secrets where name='move_key'))::text)::extensions.http_request) h;
  if s<>200 then raise exception 'old database said %: %',s,left(j::text,200); end if;
  delete from public.dl_runs; delete from public.dl_stops; delete from public.dl_settings; delete from public.dl_areas; delete from public.dl_staff; delete from auth.users where id in(select (x->>'id')::uuid from jsonb_array_elements(j->'users') x);
  for r in select * from (values('auth','users','users'),('auth','identities','identities'),('public','dl_settings','dl_settings'),('public','dl_areas','dl_areas'),('public','dl_accounts','dl_accounts'),('public','dl_driver_docs','dl_driver_docs'),('public','dl_runs','dl_runs'),('public','dl_stops','dl_stops'),('public','dl_msgs','dl_msgs'),('public','dl_track','dl_track'),('public','dl_photos','dl_photos'),('public','dl_calls','dl_calls'),('public','dl_saved','dl_saved')) v(sch,tab,key) loop
    if jsonb_typeof(j->r.key)<>'array' then res:=res||jsonb_build_object(r.key,0); continue; end if;
    select string_agg(quote_ident(a.attname),',' order by a.attnum) into c from pg_catalog.pg_attribute a where a.attrelid=format('%I.%I',r.sch,r.tab)::regclass and a.attnum>0 and not a.attisdropped and a.attgenerated='' and (j->r.key->0) ? a.attname;
    execute format('insert into %1$I.%2$I(%3$s) overriding system value select %3$s from jsonb_populate_recordset(null::%1$I.%2$I,$1)',r.sch,r.tab,c) using j->r.key; get diagnostics n=row_count; res:=res||jsonb_build_object(r.key,n);
    if n<>jsonb_array_length(j->r.key) then raise exception '% did not all arrive',r.key; end if;
  end loop;
  insert into public.dl_staff(user_id) select value::uuid from jsonb_array_elements_text(j->'staff');
  perform setval(pg_get_serial_sequence('public.dl_msgs','id'),(select coalesce(max(id),1) from public.dl_msgs)); perform setval(pg_get_serial_sequence('public.dl_track','id'),(select coalesce(max(id),1) from public.dl_track));
  return res||jsonb_build_object('staff',(select count(*) from public.dl_staff));
end $f$;
revoke all on function dl_private.move_in() from public,anon,authenticated;
