-- Delivery round 3: works like a ride app. A sender requests, an approved rider who is online accepts, the office only oversees.
drop function public.dl_office_create(jsonb); drop function public.dl_office_runs(); drop function public.dl_office_run(uuid,bigint);
alter table public.dl_accounts add rider_state text check(rider_state in('pending','ok','off')), add vehicle text check(vehicle in('bike','car'));
alter table public.dl_runs add rider uuid, add online boolean not null default false;
create index on public.dl_runs(rider);
alter table public.dl_stops alter run_id drop not null, drop constraint dl_stops_status_check,
  add constraint dl_stops_status_check check(status in('searching','waiting','next','arrived','done','failed','cancelled')),
  add sender uuid, add vehicle text not null default 'bike' check(vehicle in('bike','car')), add item text not null default '', add place text not null default '',
  add from_lat float8, add from_lng float8, add from_place text not null default '', add from_name text not null default '', add from_phone text not null default '', add from_note text not null default '',
  add pay_by text not null default 'sender' check(pay_by in('sender','recipient')), add created_at timestamptz not null default now(), add accepted_at timestamptz, add at_pickup timestamptz;
create index on public.dl_stops(sender); create index on public.dl_stops(status) where status='searching';

create function dl_private.boss() returns void language plpgsql stable set search_path to '' as $f$
begin if not exists(select 1 from public.dl_accounts where user_id=auth.uid() and 'admin'=any(roles)) and not public.is_admin() then raise exception 'This page is for the office only.'; end if; end $f$;
create or replace function dl_private.settle_run(r uuid) returns void language sql set search_path to '' as $f$ select null::void $f$;
create or replace function dl_private.add(s public.dl_stops,w text,k text,b text,la double precision default null,lo double precision default null) returns void language plpgsql set search_path to '' as $f$
begin
  if s.run_id is null then return; end if;
  if k='msg' and (select count(*) from public.dl_msgs where stop_id=s.id and who=w and kind='msg' and at>now()-interval '1 minute')>=20 then raise exception 'Too many messages. Wait a minute.'; end if;
  insert into public.dl_msgs(stop_id,run_id,who,kind,body,lat,lng) values(s.id,s.run_id,w,k,left(b,600),la,lo);
end $f$;
create or replace function public.dl_me() returns jsonb language sql stable security definer set search_path to '' as $f$
  select jsonb_build_object('open',(select signup_open from public.dl_settings),'office',public.is_admin(),'me',(select jsonb_build_object('name',name,'phone',phone,'roles',roles,'rider',rider_state,'vehicle',vehicle) from public.dl_accounts where user_id=auth.uid())) $f$;

-- SENDER
create function public.dl_order(p jsonb) returns jsonb language plpgsql security definer set search_path to '' as $f$
declare a float8:=(p->'from'->>'lat')::float8; b float8:=(p->'from'->>'lng')::float8; c float8:=(p->'to'->>'lat')::float8; d float8:=(p->'to'->>'lng')::float8; k numeric:=round((p->>'km')::numeric,1); ph text; rp text; s public.dl_stops;
begin
  if auth.uid() is null or not exists(select 1 from public.dl_accounts where user_id=auth.uid()) then raise exception 'Sign in first.'; end if;
  if a is null or b is null or dl_private.area(a,b) is null then raise exception 'The pickup point must be in Winneba or Swedru.'; end if;
  if c is null or d is null or dl_private.area(c,d) is null then raise exception 'The drop-off must be in Winneba or Swedru.'; end if;
  if dl_private.metres(a,b,c,d)<50 then raise exception 'Pickup and drop-off are the same place.'; end if;
  if k is null or k*1000<dl_private.metres(a,b,c,d)*0.9-100 or k>80 then raise exception 'The distance does not look right. Choose the places again.'; end if;
  ph:=left(regexp_replace(coalesce(p->>'my_phone',''),'\D','','g'),15); rp:=left(regexp_replace(coalesce(p->>'phone',''),'\D','','g'),15);
  if length(ph)<9 then raise exception 'Add your phone number.'; end if; if length(rp)<9 then raise exception 'Add the recipient''s phone number.'; end if;
  if (select count(*) from public.dl_stops where sender=auth.uid() and created_at>now()-interval '1 day')>=40 or (select count(*) from public.dl_stops where sender=auth.uid() and status='searching' and created_at>now()-interval '1 hour')>=6 then raise exception 'You have too many open requests. Wait for a rider or cancel one.'; end if;
  update public.dl_accounts set phone=ph where user_id=auth.uid();
  insert into public.dl_stops(seq,track_token,code,status,sender,vehicle,item,from_lat,from_lng,from_place,from_name,from_phone,from_note,lat,lng,place,name,phone,landmark,cash,km,fee,pay_by,fee_paid)
  values(0,dl_private.token(),dl_private.code(),'searching',auth.uid(),case when p->>'vehicle'='car' then 'car' else 'bike' end,left(coalesce(p->>'item',''),120),a,b,left(coalesce(p->'from'->>'place',''),120),
    (select name from public.dl_accounts where user_id=auth.uid()),ph,left(coalesce(p->>'from_note',''),300),c,d,left(coalesce(p->'to'->>'place',''),120),left(coalesce(p->>'name',''),80),rp,left(coalesce(p->>'landmark',''),300),
    least(20000,greatest(0,coalesce(nullif(p->>'cash','')::numeric,0))),k,dl_private.fee(k),case when p->>'pay_by'='recipient' then 'recipient' else 'sender' end,coalesce(p->>'pay_by','')<>'recipient') returning * into s;
  return jsonb_build_object('token',s.track_token);
end $f$;
create function dl_private.state(s public.dl_stops) returns text language sql stable set search_path to '' as $f$
  select case s.status when 'searching' then case when s.created_at<now()-interval '1 hour' then 'No rider found' else 'Finding a rider' end when 'cancelled' then 'Cancelled' when 'done' then 'Delivered' when 'failed' then 'Not delivered' when 'arrived' then 'At the drop-off'
    else case when s.picked_at is null then 'Rider coming to pickup' else 'On the way' end end $f$;
create function public.dl_orders() returns jsonb language sql stable security definer set search_path to '' as $f$
  select coalesce(jsonb_agg(jsonb_build_object('token',s.track_token,'at',s.created_at,'from',s.from_place,'to',s.place,'name',s.name,'state',dl_private.state(s),'mine',s.sender=auth.uid(),'fee',s.fee,
      'a',jsonb_build_object('lat',s.from_lat,'lng',s.from_lng),'b',jsonb_build_object('lat',s.lat,'lng',s.lng)) order by s.created_at desc),'[]')
  from (select * from public.dl_stops where auth.uid() is not null and (sender=auth.uid() or id in(select ref from public.dl_saved where user_id=auth.uid() and kind='customer')) order by created_at desc limit 40) s $f$;
create or replace function public.dl_customer(token text,since bigint default 0) returns jsonb language plpgsql stable security definer set search_path to '' as $f$
declare s public.dl_stops; r public.dl_runs; near boolean; me boolean;
begin
  select * into s from public.dl_stops where track_token=token; if not found then return null; end if;
  select * into r from public.dl_runs where id=s.run_id; near:=s.status in('next','arrived'); me:=s.sender is not distinct from auth.uid() and auth.uid() is not null;
  return jsonb_build_object('vehicle',coalesce(r.vehicle,s.vehicle),'rider',coalesce(r.rider_name,''),'rider_phone',case when s.status in('waiting','next','arrived') then coalesce(r.rider_phone,'') else '' end,'now',now(),'mine',me,
    'stop',jsonb_build_object('id',s.id,'name',s.name,'phone',case when me then s.phone else '' end,'sender',s.from_name,'lat',s.lat,'lng',s.lng,'place',s.place,'landmark',s.landmark,'item',s.item,'cash',s.cash,'km',s.km,'fee',s.fee,'fee_paid',s.fee_paid,'pay_by',s.pay_by,
      'from',jsonb_build_object('lat',s.from_lat,'lng',s.from_lng,'place',s.from_place),'picked',s.picked_at,'at_pickup',s.at_pickup,'status',s.status,'old',s.created_at<now()-interval '1 hour','reason',s.reason,'created',s.created_at,
      'code',case when s.status in('done','failed','cancelled') then null else s.code end,'code_ok',s.code_ok,'arrived',s.arrived_at,'closed',s.closed_at,'dispute',s.dispute,'seen_rider',s.seen_rider),
    'photos',case when s.run_id is null then '[]'::jsonb else dl_private.photos(s.run_id,s.id) end,
    'pos',case when near and r.pos_at>now()-interval '30 minutes' then jsonb_build_object('lat',r.lat,'lng',r.lng,'acc',r.acc,'at',r.pos_at,'eta',r.eta_s) end,
    'msgs',case when s.run_id is null then '[]'::jsonb else dl_private.msgs(s.run_id,s.id,since) end);
end $f$;
create or replace function public.dl_customer_act(token text,act text,d jsonb default '{}') returns jsonb language plpgsql security definer set search_path to '' as $f$
declare s public.dl_stops;
begin
  select * into s from public.dl_stops where track_token=token for update; if not found then raise exception 'This link is not valid.'; end if;
  if act='cancel' then
    if s.sender is null or s.sender is distinct from auth.uid() then raise exception 'Only the sender can cancel.'; end if;
    if s.picked_at is not null or s.status not in('searching','waiting','next') then raise exception 'The rider already has the package, so it cannot be cancelled. Use the chat.'; end if;
    perform dl_private.add(s,'customer','event','The sender cancelled this delivery'); update public.dl_stops set status='cancelled',closed_at=now() where id=s.id; return '{"ok":true}';
  elsif act='again' then
    if s.sender is null or s.sender is distinct from auth.uid() or s.status<>'searching' then raise exception 'This request cannot be repeated.'; end if; update public.dl_stops set created_at=now() where id=s.id; return '{"ok":true}';
  end if;
  if s.run_id is null then raise exception 'You can chat once a rider accepts.'; end if;
  if act='say' then perform dl_private.add(s,'customer','msg',dl_private.words(d));
  elsif act='problem' then perform dl_private.add(s,'customer','event','Customer reported a problem: '||dl_private.words(d)); update public.dl_stops set dispute='open' where id=s.id;
  else raise exception 'Unknown action.'; end if;
  return '{"ok":true}';
end $f$;

-- RIDER
create function public.dl_rider_apply(name text,phone text,vehicle text) returns jsonb language plpgsql security definer set search_path to '' as $f$
declare p text:=left(regexp_replace(coalesce(dl_rider_apply.phone,''),'\D','','g'),15);
begin
  if btrim(coalesce(dl_rider_apply.name,''))='' then raise exception 'Enter your full name.'; end if; if length(p)<9 then raise exception 'Enter your phone number.'; end if;
  if dl_rider_apply.vehicle is null or dl_rider_apply.vehicle not in('bike','car') then raise exception 'Choose your vehicle.'; end if;
  perform public.dl_join('rider',dl_rider_apply.name,p);
  update public.dl_accounts a set vehicle=dl_rider_apply.vehicle,rider_state=coalesce(a.rider_state,'pending') where a.user_id=auth.uid();
  return public.dl_me();
end $f$;
create function public.dl_rider_shift() returns jsonb language plpgsql security definer set search_path to '' as $f$
declare a public.dl_accounts; r public.dl_runs;
begin
  select * into a from public.dl_accounts where user_id=auth.uid(); if not found or a.rider_state is distinct from 'ok' then raise exception 'The office has not approved you as a rider yet.'; end if;
  perform 1 from public.dl_accounts where user_id=auth.uid() for update;
  select * into r from public.dl_runs x where x.rider=auth.uid() and (x.created_at>now()-interval '16 hours' or exists(select 1 from public.dl_stops s where s.run_id=x.id and s.status in('waiting','next','arrived'))) order by created_at desc limit 1;
  if r.id is null then insert into public.dl_runs(office,rider,rider_token,rider_name,rider_phone,vehicle,opened_at,started_at) values(auth.uid(),auth.uid(),dl_private.token(),a.name,a.phone,a.vehicle,now(),now()) returning * into r;
  else update public.dl_runs set rider_name=a.name,rider_phone=a.phone,vehicle=a.vehicle where id=r.id; end if;
  return jsonb_build_object('token',r.rider_token);
end $f$;
create or replace function public.dl_rider(token text,since bigint default 0,pos jsonb default null) returns jsonb language plpgsql security definer set search_path to '' as $f$
declare r public.dl_runs; la float8; lo float8; ac int; last public.dl_track; n int; ok boolean;
begin
  select * into r from public.dl_runs where rider_token=token; if not found then return null; end if;
  if pos is not null then
    la:=(pos->>'lat')::float8; lo:=(pos->>'lng')::float8; ac:=least((pos->>'acc')::float8,100000)::int;
    if la between -90 and 90 and lo between -180 and 180 then
      update public.dl_runs set lat=la,lng=lo,acc=ac,eta_s=case when pos->>'eta' is not null then least((pos->>'eta')::float8,86400)::int end,pos_at=now() where id=r.id returning * into r;
      select * into last from public.dl_track where run_id=r.id order by id desc limit 1;
      if last.id is null or (last.at<now()-interval '20 seconds' and (dl_private.metres(last.lat,last.lng,la,lo)>25 or last.at<now()-interval '5 minutes')) then insert into public.dl_track(run_id,lat,lng,acc) values(r.id,la,lo,ac); end if;
    end if;
  end if;
  select count(*) into n from public.dl_stops where run_id=r.id and status in('waiting','next','arrived'); ok:=exists(select 1 from public.dl_accounts where user_id=r.rider and rider_state='ok');
  return jsonb_build_object('vehicle',r.vehicle,'name',r.rider_name,'online',r.online and ok,'ok',ok,'now',now(),
    'today',(select jsonb_build_object('n',count(*),'fees',coalesce(sum(fee),0),'items',coalesce(sum(cash),0)) from public.dl_stops where run_id=r.id and status='done'),
    'offers',case when r.online and ok and n<4 then (select coalesce(jsonb_agg(o),'[]') from (select jsonb_build_object('id',id,'from',from_place,'to',place,'item',item,'km',km,'fee',fee,'cash',cash,'pay_by',pay_by,'at',created_at,'a',jsonb_build_object('lat',from_lat,'lng',from_lng),'b',jsonb_build_object('lat',lat,'lng',lng),
        'away',dl_private.metres(from_lat,from_lng,r.lat,r.lng)) o from public.dl_stops where status='searching' and vehicle=r.vehicle and created_at>now()-interval '1 hour' order by dl_private.metres(from_lat,from_lng,r.lat,r.lng) nulls last,created_at limit 8) q) else '[]'::jsonb end,
    'stops',(select coalesce(jsonb_agg(to_jsonb(s)-array['run_id','track_token','code','code_tries','sender'] order by accepted_at),'[]') from public.dl_stops s where s.run_id=r.id and (s.status in('waiting','next','arrived') or s.closed_at>now()-interval '12 hours')),
    'photos',dl_private.photos(r.id,null),'msgs',dl_private.msgs(r.id,null,since));
end $f$;
create function public.dl_rider_online(token text,up boolean) returns jsonb language plpgsql security definer set search_path to '' as $f$
begin update public.dl_runs set online=up where rider_token=token and rider is not null; if not found then raise exception 'This rider link is not valid.'; end if; return '{"ok":true}'; end $f$;
create function public.dl_rider_accept(token text,stop uuid) returns jsonb language plpgsql security definer set search_path to '' as $f$
declare r public.dl_runs; s public.dl_stops;
begin
  select * into r from public.dl_runs where rider_token=token for update; if not found or not r.online or not exists(select 1 from public.dl_accounts where user_id=r.rider and rider_state='ok') then raise exception 'Go online first.'; end if;
  if (select count(*) from public.dl_stops where run_id=r.id and status in('waiting','next','arrived'))>=4 then raise exception 'You already have 4 deliveries. Finish one first.'; end if;
  update public.dl_stops set run_id=r.id,seq=(select coalesce(max(seq),0)+1 from public.dl_stops where run_id=r.id),status='waiting',accepted_at=now(),at_pickup=null,seen_rider=0 where id=stop and status='searching' and vehicle=r.vehicle and created_at>now()-interval '1 hour' returning * into s;
  if s.id is null then raise exception 'Another rider took this one.'; end if;
  perform dl_private.add(s,'rider','event',coalesce(nullif(r.rider_name,''),'A rider')||' accepted this delivery'); return '{"ok":true}';
end $f$;

-- OFFICE
create function public.dl_boss_load() returns jsonb language plpgsql stable security definer set search_path to '' as $f$
begin
  perform dl_private.boss();
  return jsonb_build_object('now',now(),'open',(select signup_open from public.dl_settings),
    'riders',(select coalesce(jsonb_agg(jsonb_build_object('id',a.user_id,'name',a.name,'phone',a.phone,'state',a.rider_state,'vehicle',a.vehicle,'online',coalesce(r.online,false),'lat',r.lat,'lng',r.lng,'pos_at',r.pos_at,'busy',(select count(*) from public.dl_stops where run_id=r.id and status in('waiting','next','arrived'))) order by a.rider_state='pending' desc,a.name),'[]')
      from public.dl_accounts a left join lateral(select * from public.dl_runs where rider=a.user_id order by created_at desc limit 1) r on true where a.rider_state is not null),
    'orders',(select coalesce(jsonb_agg(jsonb_build_object('id',s.id,'at',s.created_at,'state',dl_private.state(s),'status',s.status,'from',s.from_place,'to',s.place,'name',s.name,'fee',s.fee,'km',s.km,'dispute',s.dispute,'rider',r.rider_name,'a',jsonb_build_object('lat',s.from_lat,'lng',s.from_lng),'b',jsonb_build_object('lat',s.lat,'lng',s.lng)) order by s.dispute='open' desc nulls last,s.created_at desc),'[]')
      from (select * from public.dl_stops where created_at>now()-interval '7 days' or dispute='open' or status in('waiting','next','arrived') order by created_at desc limit 200) s left join public.dl_runs r on r.id=s.run_id));
end $f$;
create function public.dl_boss_order(stop uuid) returns jsonb language plpgsql stable security definer set search_path to '' as $f$
declare s public.dl_stops;
begin
  perform dl_private.boss(); select * into s from public.dl_stops where id=stop; if not found then return null; end if;
  return jsonb_build_object('stop',to_jsonb(s)-array['track_token','sender'],'state',dl_private.state(s),'run',(select jsonb_build_object('name',rider_name,'phone',rider_phone,'vehicle',vehicle,'lat',lat,'lng',lng,'pos_at',pos_at) from public.dl_runs where id=s.run_id),
    'photos',case when s.run_id is null then '[]'::jsonb else dl_private.photos(s.run_id,s.id) end,'msgs',(select coalesce(jsonb_agg(jsonb_build_object('id',id,'s',stop_id,'w',who,'k',kind,'b',body,'at',at,'la',lat,'lo',lng) order by id),'[]') from public.dl_msgs where stop_id=s.id),
    'track',(select coalesce(jsonb_agg(jsonb_build_array(lat,lng,at) order by id),'[]') from public.dl_track where run_id=s.run_id and at between s.accepted_at and coalesce(s.closed_at,now())));
end $f$;
create function public.dl_boss_rider(who uuid,state text) returns jsonb language plpgsql security definer set search_path to '' as $f$
begin
  perform dl_private.boss(); if state not in('ok','off') then raise exception 'Unknown action.'; end if;
  update public.dl_accounts set rider_state=state where user_id=who and rider_state is not null; if not found then raise exception 'Rider not found.'; end if;
  if state='off' then update public.dl_runs set online=false where rider=who; end if; return '{"ok":true}';
end $f$;
create or replace function public.dl_office_act(stop uuid,act text,d jsonb default '{}') returns jsonb language plpgsql security definer set search_path to '' as $f$
declare s public.dl_stops;
begin
  perform dl_private.boss(); select * into s from public.dl_stops where id=stop for update; if not found then raise exception 'Delivery not found.'; end if;
  if act='say' then if s.run_id is null then raise exception 'No rider has this yet.'; end if; perform dl_private.add(s,'office','msg',dl_private.words(d));
  elsif act='settle' then if s.dispute is distinct from 'open' then raise exception 'There is no open problem here.'; end if;
    perform dl_private.add(s,'office','event','Problem settled: '||dl_private.words(d)); update public.dl_stops set dispute='settled' where id=s.id;
  elsif act='cancel' then if s.status in('done','failed','cancelled') then raise exception 'This delivery is already closed.'; end if;
    perform dl_private.add(s,'office','event','The office cancelled this delivery'); update public.dl_stops set status='cancelled',closed_at=now() where id=s.id;
  else raise exception 'Unknown action.'; end if; return '{"ok":true}';
end $f$;

do $m$ declare x record; d text; begin
  for x in select * from (values
    ('public.dl_rider_act(text,uuid,text,jsonb)'::regprocedure,1,$a$act in('next','arrived','movepin','done') and s.picked_at$a$,$b$act in('arrived','movepin','done') and s.picked_at$b$),
    ('public.dl_rider_act(text,uuid,text,jsonb)',2,$a$'Rider is on the way to this stop'||late$a$,$b$case when s.picked_at is null then 'Rider is coming to the pickup point' else 'Rider is on the way with the package' end||late$b$),
    ('public.dl_rider_act(text,uuid,text,jsonb)',3,$a$if s.status in('done','failed') then raise exception 'This stop$a$,$b$if s.status in('done','failed','cancelled') then raise exception 'This stop$b$),
    ('public.dl_rider_act(text,uuid,text,jsonb)',4,$a$  if act='next' then$a$,$b$  if act in('atpickup','release') and s.picked_at is not null then raise exception 'You already have this package.'; end if;
  if act='atpickup' then
    if la is null then raise exception 'Turn on location to mark arrival.'; end if; m:=dl_private.metres(la,lo,s.from_lat,s.from_lng);
    if m>60+least(ac,60) and d->>'sure' is null then return jsonb_build_object('ok',false,'far',m); end if;
    update public.dl_stops set at_pickup=now(),status='next' where id=s.id; update public.dl_stops set status='waiting' where run_id=r.id and status in('next','arrived') and id<>s.id;
    perform dl_private.add(s,'rider','event','Rider is at the pickup point, '||dl_private.far(m)||' from the pin'||late,la,lo);
  elsif act='release' then
    perform dl_private.add(s,'rider','event','Rider gave up this delivery: '||dl_private.words(d),la,lo); update public.dl_stops set run_id=null,status='searching',created_at=now(),accepted_at=null,at_pickup=null where id=s.id;
  elsif act='next' then$b$),
    ('public.dl_rider_act(text,uuid,text,jsonb)',5,$a$and status='waiting' order by picked_at is null,seq$a$,$b$and false$b$),
    ('public.dl_rider_photo(text,uuid,text,jsonb)',6,$a$dl_private.metres(la,lo,r.start_lat,r.start_lng)$a$,$b$dl_private.metres(la,lo,s.from_lat,s.from_lng)$b$),
    ('public.dl_rider_photo(text,uuid,text,jsonb)',7,$a$s.status in('done','failed')$a$,$b$s.status in('done','failed','cancelled')$b$)
  ) v(f,n,a,b) order by n loop
    d:=pg_get_functiondef(x.f); if length(d)-length(replace(d,x.a,''))<>length(x.a) then raise exception 'step % does not match',x.n; end if; execute replace(d,x.a,x.b);
  end loop; end $m$;
revoke all on all functions in schema dl_private from public,anon,authenticated;
revoke all on function public.dl_order(jsonb),public.dl_orders(),public.dl_rider_apply(text,text,text),public.dl_rider_shift(),public.dl_rider_online(text,boolean),public.dl_rider_accept(text,uuid),public.dl_boss_load(),public.dl_boss_order(uuid),public.dl_boss_rider(uuid,text) from public,anon;
grant execute on function public.dl_order(jsonb),public.dl_orders(),public.dl_rider_apply(text,text,text),public.dl_rider_shift(),public.dl_rider_online(text,boolean),public.dl_rider_accept(text,uuid),public.dl_boss_load(),public.dl_boss_order(uuid),public.dl_boss_rider(uuid,text) to authenticated;
