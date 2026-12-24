-- Delivery round 7: one trip at a time, no double orders, nearby requests only, clearer office closing, vehicle description.
alter table public.dl_accounts add look text not null default '';
alter table public.dl_stops add ref uuid;
create unique index dl_stops_ref on public.dl_stops(sender,ref) where ref is not null;
create unique index dl_stops_one_open on public.dl_stops(run_id) where status in('waiting','next','arrived'); -- the database itself refuses a second open trip

-- the shift with an unfinished trip always comes back first, and older shifts go offline
create or replace function public.dl_rider_shift() returns jsonb language plpgsql security definer set search_path to '' as $f$
declare a public.dl_accounts; r public.dl_runs;
begin
  select * into a from public.dl_accounts where user_id=auth.uid() for update; if not found or a.rider_state is distinct from 'ok' then raise exception 'The office has not approved you as a rider yet.'; end if;
  select x.* into r from public.dl_runs x where x.rider=auth.uid() and (x.created_at>now()-interval '16 hours' or exists(select 1 from public.dl_stops s where s.run_id=x.id and s.status in('waiting','next','arrived')))
    order by exists(select 1 from public.dl_stops s where s.run_id=x.id and s.status in('waiting','next','arrived')) desc,x.created_at desc limit 1;
  if r.id is null then insert into public.dl_runs(office,rider,rider_token,rider_name,rider_phone,vehicle,opened_at,started_at) values(auth.uid(),auth.uid(),dl_private.token(),a.name,a.phone,a.vehicle,now(),now()) returning * into r;
  else update public.dl_runs set rider_name=a.name,rider_phone=a.phone,vehicle=a.vehicle where id=r.id; end if;
  update public.dl_runs set online=false where rider=auth.uid() and id<>r.id and online;
  return jsonb_build_object('token',r.rider_token);
end $f$;

create or replace function public.dl_rider_accept(token text,stop uuid) returns jsonb language plpgsql security definer set search_path to '' as $f$
declare r public.dl_runs; s public.dl_stops; a public.dl_accounts;
begin
  select * into r from public.dl_runs where rider_token=token for update; if not found then raise exception 'This rider link is not valid.'; end if;
  select * into a from public.dl_accounts where user_id=r.rider for update; -- one accept at a time for each rider, on every phone
  if exists(select 1 from public.dl_stops where id=stop and run_id=r.id and status in('waiting','next','arrived')) then return '{"ok":true}'; end if; -- the first answer got lost; it is already theirs
  if not r.online or a.rider_state is distinct from 'ok' then raise exception 'Go online first.'; end if;
  if exists(select 1 from public.dl_stops x join public.dl_runs y on y.id=x.run_id where y.rider=r.rider and x.status in('waiting','next','arrived')) then raise exception 'End your current trip before you accept another.'; end if;
  if exists(select 1 from public.dl_stops where id=stop and sender=r.rider) then raise exception 'You cannot accept your own request.'; end if;
  if a.ride_state is distinct from 'ok' and exists(select 1 from public.dl_stops where id=stop and kind='ride') then raise exception 'The office has not approved you to carry passengers.'; end if;
  update public.dl_stops set run_id=r.id,seq=(select coalesce(max(seq),0)+1 from public.dl_stops where run_id=r.id),status='waiting',accepted_at=now(),at_pickup=null,seen_rider=0,reason=''
    where id=stop and status='searching' and vehicle=r.vehicle and created_at>now()-dl_private.wait_for(kind) returning * into s;
  if s.id is null then raise exception 'This request is no longer available.'; end if;
  perform dl_private.add(s,'rider','event',coalesce(nullif(r.rider_name,''),'A rider')||case when s.kind='ride' then ' accepted this ride' else ' accepted this delivery' end); return '{"ok":true}';
end $f$;

create function public.dl_rider_vehicle(plate text,look text) returns jsonb language plpgsql security definer set search_path to '' as $f$
begin
  if length(btrim(coalesce(dl_rider_vehicle.look,'')))<4 then raise exception 'Describe your vehicle, for example: black Toyota Vitz.'; end if;
  perform public.dl_rider_plate(dl_rider_vehicle.plate); update public.dl_accounts set look=left(btrim(dl_rider_vehicle.look),60) where user_id=auth.uid(); return '{"ok":true}';
end $f$;

create or replace function public.dl_office_act(stop uuid,act text,d jsonb default '{}') returns jsonb language plpgsql security definer set search_path to '' as $f$
declare s public.dl_stops;
begin
  perform dl_private.boss(); select * into s from public.dl_stops where id=stop for update; if not found then raise exception 'Trip not found.'; end if;
  if act='say' then if s.run_id is null then raise exception 'No rider has this yet.'; end if; perform dl_private.add(s,'office','msg',dl_private.words(d));
  elsif act='settle' then if s.dispute is distinct from 'open' then raise exception 'There is no open problem here.'; end if;
    perform dl_private.add(s,'office','event','Problem settled: '||dl_private.words(d)); update public.dl_stops set dispute='settled' where id=s.id;
  elsif act='cancel' then if s.status in('done','failed','cancelled') then raise exception 'This is already closed.'; end if;
    perform dl_private.add(s,'office','event','The office closed this '||case when s.kind='ride' then 'ride' else 'delivery' end||case when btrim(coalesce(d->>'body',''))<>'' then ': '||dl_private.words(d) else '' end);
    update public.dl_stops set status='cancelled',closed_at=now(),reason=left('Closed by the office'||case when btrim(coalesce(d->>'body',''))<>'' then ': '||btrim(d->>'body') else '' end,80) where id=s.id;
  else raise exception 'Unknown action.'; end if; return '{"ok":true}';
end $f$;

do $m$ declare x record; d text; begin
  for x in select * from (values
    ('public.dl_order(jsonb)'::regprocedure,1,$a$  if p->>'kind'='ride' then$a$,$b$  if p->>'ref' is not null then select * into s from public.dl_stops where sender=auth.uid() and ref=(p->>'ref')::uuid; if found then return jsonb_build_object('token',s.track_token); end if; end if; -- the same request sent twice is one order
  if p->>'kind'='ride' then$b$),
    ('public.dl_order(jsonb)',2,$a$pay_by,fee_paid,pay_how,kind)$a$,$b$pay_by,fee_paid,pay_how,kind,ref)$b$),
    ('public.dl_order(jsonb)',3,$a$then 'ride' else 'package' end) returning$a$,$b$then 'ride' else 'package' end,(p->>'ref')::uuid) returning$b$),
    ('public.dl_rider(text,bigint,jsonb)',4,$a$select count(*) into n from public.dl_stops where run_id=r.id and status in$a$,$b$select count(*) into n from public.dl_stops where run_id in(select id from public.dl_runs where rider=r.rider) and status in$b$),
    ('public.dl_rider(text,bigint,jsonb)',5,$a$'offers',case when r.online and ok and n<4 and not exists(select 1 from public.dl_stops where run_id=r.id and kind='ride' and status in('waiting','next','arrived')) then$a$,$b$'locked',n>0,'offers',case when r.online and ok and r.pos_at>now()-interval '10 minutes' then$b$),
    ('public.dl_rider(text,bigint,jsonb)',6,$a$(kind='package' or (n=0 and exists(select 1 from public.dl_accounts where user_id=r.rider and ride_state='ok'))) order by$a$,$b$(kind='package' or exists(select 1 from public.dl_accounts where user_id=r.rider and ride_state='ok')) and sender is distinct from r.rider and dl_private.metres(from_lat,from_lng,r.lat,r.lng)<12000 order by$b$),
    ('public.dl_rider(text,bigint,jsonb)',7,$a$jsonb_agg(to_jsonb(s)-array['run_id','track_token','code','code_tries','sender'] order by$a$,$b$jsonb_agg(to_jsonb(s)-array['run_id','track_token','code','code_tries','sender','ref']-case when s.status in('done','cancelled') then array['phone','from_phone'] else array[]::text[] end order by$b$),
    ('public.dl_rider(text,bigint,jsonb)',8,$a$jsonb_build_object('state',ride_state,'plate',plate)$a$,$b$jsonb_build_object('state',ride_state,'plate',plate,'look',look)$b$),
    ('public.dl_customer(text,bigint)',9,$a$'plate',case when$a$,$b$'look',case when s.status in('waiting','next','arrived') then (select look from public.dl_accounts where user_id=r.rider) end,'plate',case when$b$),
    ('public.dl_boss_load()',10,$a$'plate',a.plate,$a$,$b$'plate',a.plate,'look',a.look,$b$),
    ('public.dl_boss_load()',11,$a$'online',coalesce(r.online,false)$a$,$b$'online',coalesce(r.online and r.pos_at>now()-interval '5 minutes',false)$b$),
    ('public.dl_boss_load()',12,$a$'kind',s.kind,$a$,$b$'kind',s.kind,'took',s.accepted_at,$b$)
  ) v(f,n,a,b) order by n loop
    d:=pg_get_functiondef(x.f); if length(d)-length(replace(d,x.a,''))<>length(x.a) then raise exception 'step % does not match',x.n; end if; execute replace(d,x.a,x.b);
  end loop; end $m$;
revoke all on function public.dl_rider_vehicle(text,text) from public,anon; grant execute on function public.dl_rider_vehicle(text,text) to authenticated;
revoke execute on function public.dl_kept(text) from authenticated; -- no page uses it any more
