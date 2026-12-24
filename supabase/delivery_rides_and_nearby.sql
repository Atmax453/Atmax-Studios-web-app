-- Delivery round 5: rides (okada and car) next to packages, and free vehicles shown on the map.
alter table public.dl_accounts add plate text not null default '', add ride_state text check(ride_state in('pending','ok','off'));
alter table public.dl_stops add kind text not null default 'package' check(kind in('package','ride'));
create function dl_private.wait_for(k text) returns interval language sql immutable set search_path to '' as $f$ select case when k='ride' then interval '15 minutes' else interval '1 hour' end $f$;

-- free riders, seen in the last 2 minutes, about 100 m from their true position, no names
create function public.dl_nearby(kind text) returns jsonb language sql stable security definer set search_path to '' as $f$
  select coalesce(jsonb_agg(distinct jsonb_build_object('v',r.vehicle,'lat',round(r.lat::numeric,3),'lng',round(r.lng::numeric,3))),'[]') from public.dl_runs r join public.dl_accounts a on a.user_id=r.rider
  where r.online and a.rider_state='ok' and r.pos_at>now()-interval '2 minutes' and dl_private.area(r.lat,r.lng) is not null and (dl_nearby.kind is distinct from 'ride' or a.ride_state='ok')
    and not exists(select 1 from public.dl_stops s where s.run_id=r.id and s.status in('waiting','next','arrived')) $f$;
create function public.dl_rider_plate(plate text) returns jsonb language plpgsql security definer set search_path to '' as $f$
declare p text:=upper(btrim(regexp_replace(coalesce(dl_rider_plate.plate,''),'\s+',' ','g')));
begin
  if p!~'^[A-Z0-9][A-Z0-9 -]{3,14}$' then raise exception 'Check the number plate.'; end if;
  update public.dl_accounts a set ride_state=case when a.ride_state='off' then 'off' when a.ride_state='ok' and a.plate=p then 'ok' else 'pending' end,plate=p where a.user_id=auth.uid() and a.rider_state='ok'; if not found then raise exception 'The office has to approve you as a rider first.'; end if;
  return '{"ok":true}';
end $f$;
create function public.dl_boss_ride(who uuid,state text) returns jsonb language plpgsql security definer set search_path to '' as $f$
begin
  perform dl_private.boss(); if state is null or state not in('ok','off') then raise exception 'Unknown action.'; end if;
  update public.dl_accounts set ride_state=state where user_id=who and ride_state is not null; if not found then raise exception 'Rider not found.'; end if; return '{"ok":true}';
end $f$;
do $m$ declare x record; d text; begin
  for x in select * from (values
    ('public.dl_order(jsonb)'::regprocedure,1,$a$  if a is null or b is null or dl_private.area$a$,$b$  if p->>'kind'='ride' then
    if exists(select 1 from public.dl_stops where sender=auth.uid() and kind='ride' and (status in('waiting','next','arrived') or (status='searching' and created_at>now()-interval '15 minutes'))) then raise exception 'You already have a ride. Finish or cancel it first.'; end if;
    p:=p||jsonb_build_object('pay_by','recipient','cash',null,'phone',p->>'my_phone','name',(select name from public.dl_accounts where user_id=auth.uid()),'item',case when p->>'vehicle'='car' and p->>'people' in('2','3','4') then (p->>'people')||' passengers' else '1 passenger' end);
  end if;
  if a is null or b is null or dl_private.area$b$),
    ('public.dl_order(jsonb)',2,$a$fee,pay_by,fee_paid,pay_how)$a$,$b$fee,pay_by,fee_paid,pay_how,kind)$b$),
    ('public.dl_order(jsonb)',3,$a$::jsonb end) returning$a$,$b$::jsonb end,case when p->>'kind'='ride' then 'ride' else 'package' end) returning$b$),
    ('dl_private.state(public.dl_stops)',4,$a$now()-interval '1 hour'$a$,$b$now()-case when s.kind='ride' then interval '15 minutes' else interval '1 hour' end$b$),
    ('public.dl_orders()',5,$a$'mine',s.sender=auth.uid(),$a$,$b$'mine',s.sender=auth.uid(),'kind',s.kind,'vehicle',s.vehicle,$b$),
    ('public.dl_customer(text,bigint)',6,$a$'mine',me,'momo',$a$,$b$'mine',me,'kind',s.kind,'plate',case when s.status in('waiting','next','arrived') then (select plate from public.dl_accounts where user_id=r.rider) end,'momo',$b$),
    ('public.dl_customer(text,bigint)',7,$a$now()-interval '1 hour'$a$,$b$now()-dl_private.wait_for(s.kind)$b$),
    ('public.dl_customer(text,bigint)',8,$a$'code',case when s.status in('done','failed','cancelled') then null$a$,$b$'code',case when s.status in('done','failed','cancelled') or (s.kind='ride' and (not me or s.picked_at is not null)) then null$b$),
    ('public.dl_customer_act(text,text,jsonb)',9,$a$  if act='cancel' then$a$,$b$  if s.kind='ride' and s.sender is distinct from auth.uid() then raise exception 'Only the passenger can do this.'; end if;
  if act='cancel' then$b$),
    ('public.dl_customer_act(text,text,jsonb)',10,$a$'The sender cancelled this delivery'$a$,$b$case when s.kind='ride' then 'The passenger cancelled this ride' else 'The sender cancelled this delivery' end$b$),
    ('public.dl_customer_act(text,text,jsonb)',11,$a$raise exception 'The rider already has the package, so it cannot be cancelled. Use the chat.'$a$,$b$raise exception '%',case when s.kind='ride' then 'The trip has started, so it cannot be cancelled. Use the chat.' else 'The rider already has the package, so it cannot be cancelled. Use the chat.' end$b$),
    ('public.dl_rider(text,bigint,jsonb)',12,$a$'momo',(select$a$,$b$'ride',(select jsonb_build_object('state',ride_state,'plate',plate) from public.dl_accounts where user_id=r.rider),'momo',(select$b$),
    ('public.dl_rider(text,bigint,jsonb)',13,$a$jsonb_build_object('id',id,'from',$a$,$b$jsonb_build_object('id',id,'kind',kind,'from',$b$),
    ('public.dl_rider(text,bigint,jsonb)',14,$a$'offers',case when r.online and ok and n<4 then$a$,$b$'offers',case when r.online and ok and n<4 and not exists(select 1 from public.dl_stops where run_id=r.id and kind='ride' and status in('waiting','next','arrived')) then$b$),
    ('public.dl_rider(text,bigint,jsonb)',15,$a$created_at>now()-interval '1 hour' order by$a$,$b$created_at>now()-dl_private.wait_for(kind) and (kind='package' or (n=0 and exists(select 1 from public.dl_accounts where user_id=r.rider and ride_state='ok'))) order by$b$),
    ('public.dl_rider_accept(text,uuid)',16,$a$  update public.dl_stops set run_id=r.id$a$,$b$  if exists(select 1 from public.dl_stops where run_id=r.id and kind='ride' and status in('waiting','next','arrived')) then raise exception 'Finish your trip first.'; end if;
  if exists(select 1 from public.dl_stops where id=stop and kind='ride') then
    if not exists(select 1 from public.dl_accounts where user_id=r.rider and ride_state='ok') then raise exception 'The office has not approved you to carry passengers.'; end if;
    if exists(select 1 from public.dl_stops where run_id=r.id and status in('waiting','next','arrived')) then raise exception 'Finish your deliveries before you take a passenger.'; end if;
  end if;
  update public.dl_stops set run_id=r.id$b$),
    ('public.dl_rider_accept(text,uuid)',17,$a$now()-interval '1 hour'$a$,$b$now()-dl_private.wait_for(kind)$b$),
    ('public.dl_rider_accept(text,uuid)',18,$a$' accepted this delivery'$a$,$b$case when s.kind='ride' then ' accepted this ride' else ' accepted this delivery' end$b$),
    ('public.dl_rider_act(text,uuid,text,jsonb)',19,$a$if act='done' and not exists(select 1 from public.dl_photos$a$,$b$if act='done' and s.kind='package' and not exists(select 1 from public.dl_photos$b$),
    ('public.dl_rider_act(text,uuid,text,jsonb)',20,$a$  if act in('arrived','movepin','done') and s.picked_at$a$,$b$  if s.kind='ride' and act in('arrived','movepin','done') and s.picked_at is null then raise exception 'Start the trip first.'; end if;
  if act in('arrived','movepin','done') and s.picked_at$b$),
    ('public.dl_rider_act(text,uuid,text,jsonb)',21,$a$  elsif act='paid' then$a$,$b$  elsif act='start' then
    if s.kind<>'ride' then raise exception 'This is not a ride.'; end if; if s.at_pickup is null then raise exception 'Mark that you have arrived first.'; end if; if s.picked_at is not null then return '{"ok":true}'; end if;
    if s.code_tries>=5 then raise exception 'Too many wrong codes. Check that this is the right passenger, then call the office.'; end if;
    if d->>'code' is distinct from s.code then update public.dl_stops set code_tries=code_tries+1 where id=s.id; return jsonb_build_object('ok',false,'wrong',true,'left',4-s.code_tries); end if;
    update public.dl_stops set picked_at=now(),code_ok=true where id=s.id; perform dl_private.add(s,'rider','event','Trip started. The passenger''s code was correct',la,lo);
  elsif act='paid' then$b$),
    ('public.dl_rider_act(text,uuid,text,jsonb)',22,$a$code_ok=(d->>'code' is not null)$a$,$b$code_ok=(s.kind='ride' or d->>'code' is not null)$b$),
    ('public.dl_rider_act(text,uuid,text,jsonb)',23,$a$case when d->>'code' is not null then 'Delivered.$a$,$b$case when s.kind='ride' then 'Trip finished' when d->>'code' is not null then 'Delivered.$b$),
    ('public.dl_rider_act(text,uuid,text,jsonb)',24,$a$'Not delivered: '||$a$,$b$case when s.kind='ride' then 'Trip stopped: ' else 'Not delivered: ' end||$b$),
    ('public.dl_rider_act(text,uuid,text,jsonb)',25,$a$else 'Rider is on the way with the package' end$a$,$b$when s.kind='ride' then 'Trip is on the way' else 'Rider is on the way with the package' end$b$),
    ('public.dl_rider_act(text,uuid,text,jsonb)',26,$a$'Rider gave up this delivery: '$a$,$b$case when s.kind='ride' then 'Rider gave up this ride: ' else 'Rider gave up this delivery: ' end$b$),
    ('public.dl_rider_photo(text,uuid,text,jsonb)',27,$a$  if kind not in('pickup','delivery') then$a$,$b$  if s.kind='ride' then raise exception 'Rides do not need photos.'; end if;
  if kind not in('pickup','delivery') then$b$),
    ('public.dl_boss_load()',28,$a$'state',a.rider_state,$a$,$b$'state',a.rider_state,'ride',a.ride_state,'plate',a.plate,$b$),
    ('public.dl_boss_load()',29,$a$'status',s.status,$a$,$b$'status',s.status,'kind',s.kind,$b$)
  ) v(f,n,a,b) order by n loop
    d:=pg_get_functiondef(x.f); if length(d)-length(replace(d,x.a,''))<>length(x.a) then raise exception 'step % does not match',x.n; end if; execute replace(d,x.a,x.b);
  end loop; end $m$;
revoke all on function dl_private.wait_for(text) from public,anon,authenticated;
revoke all on function public.dl_nearby(text),public.dl_rider_plate(text),public.dl_boss_ride(uuid,text) from public,anon;
grant execute on function public.dl_nearby(text) to anon,authenticated;
grant execute on function public.dl_rider_plate(text),public.dl_boss_ride(uuid,text) to authenticated;
