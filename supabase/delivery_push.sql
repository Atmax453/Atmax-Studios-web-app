-- Dropin phone notifications (web push). Every alert is worked out here; the edge function send_push only delivers.
-- A mistake in an alert must never stop a trip, so each trigger swallows its own errors.
create table public.dl_push_devs(endpoint text primary key check(length(endpoint)<1000 and endpoint~'^https://(fcm\.googleapis\.com|([a-z0-9-]+\.)*push\.apple\.com|([a-z0-9-]+\.)*push\.services\.mozilla\.com|([a-z0-9-]+\.)*notify\.windows\.com)/'),
  p256dh text not null check(p256dh~'^[A-Za-z0-9_-]{80,100}$'), auth text not null check(auth~'^[A-Za-z0-9_-]{16,40}$'), at timestamptz not null default now(), tested_at timestamptz);
create table public.dl_push_for(endpoint text not null references public.dl_push_devs on delete cascade, page text not null check(page in('customer','rider','office')), user_id uuid not null references auth.users on delete cascade, at timestamptz not null default now(), primary key(endpoint,page));
create index on public.dl_push_for(user_id);
create table public.dl_push_links(endpoint text not null references public.dl_push_devs on delete cascade, stop_id uuid not null references public.dl_stops on delete cascade, at timestamptz not null default now(), primary key(endpoint,stop_id)); -- people who follow a package by its link, without an account
create index on public.dl_push_links(stop_id);
create table public.dl_push_out(id bigint generated always as identity primary key, endpoint text not null references public.dl_push_devs on delete cascade, msg jsonb not null, ttl int not null, high boolean not null default true, at timestamptz not null default now(), taken_at timestamptz);
create table public.dl_push_once(k text primary key, at timestamptz not null default now());
alter table public.dl_push_devs enable row level security; alter table public.dl_push_for enable row level security; alter table public.dl_push_links enable row level security; alter table public.dl_push_out enable row level security; alter table public.dl_push_once enable row level security;
revoke all on public.dl_push_devs,public.dl_push_for,public.dl_push_links,public.dl_push_out,public.dl_push_once from anon,authenticated;

-- queue one alert for some phones, then wake the sender
create function dl_private.push(eps text[],title text,body text,url text,tag text,ttl int default 3600,high boolean default true,stay boolean default false) returns void language plpgsql security definer set search_path to '' as $f$
begin
  insert into public.dl_push_out(endpoint,msg,ttl,high) select distinct e,jsonb_build_object('t',left(title,80),'b',left(coalesce(body,''),180),'u',url,'g',tag,'s',stay),push.ttl,push.high from unnest(eps) e where e is not null;
  if not found then return; end if;
  perform net.http_post(url:='https://xzeahvkmvrdpxcfsgwqh.supabase.co/functions/v1/send_push',headers:=jsonb_build_object('Content-Type','application/json','x-notify-key',(select decrypted_secret from vault.decrypted_secrets where name='notify_key')),body:='{}'::jsonb);
end $f$;
create function dl_private.phones(p text,u uuid) returns text[] language sql stable security definer set search_path to '' as $f$ select coalesce(array_agg(endpoint),'{}') from public.dl_push_for where page=p and (user_id=u or (u is null and p='office')) $f$;
create function dl_private.phones_link(s uuid) returns text[] language sql stable security definer set search_path to '' as $f$ select coalesce(array_agg(endpoint),'{}') from public.dl_push_links where stop_id=s $f$;
create function dl_private.phones_cust(s public.dl_stops,all_ boolean) returns text[] language sql stable security definer set search_path to '' as $f$
  select dl_private.phones('customer',s.sender)||case when all_ and s.kind='package' then dl_private.phones_link(s.id) else '{}'::text[] end $f$;
create function dl_private.push_once(key text) returns boolean language plpgsql security definer set search_path to '' as $f$ begin insert into public.dl_push_once(k) values(key) on conflict do nothing; return found; end $f$;
create function dl_private.after_colon(b text) returns text language sql immutable set search_path to '' as $f$ select regexp_replace(regexp_replace(substr(b,strpos(b,': ')+2),'\. (Rider was|Rider says) .*$',''),' \(sent later;.*$','') $f$;

-- every step and chat line of a trip already lands in dl_msgs
create function dl_private.push_msg() returns trigger language plpgsql security definer set search_path to '' as $f$
declare s public.dl_stops; r public.dl_runs; a record; b text:=new.body; ride boolean; drv text; cus text; cu text; ru text:='rider/'; tg text; to_ text; amt text; cp text[]; sp text[]; rp text[];
begin
  select * into s from public.dl_stops where id=new.stop_id; select * into r from public.dl_runs where id=new.run_id; select plate,look into a from public.dl_accounts where user_id=r.rider;
  ride:=s.kind='ride'; drv:=coalesce(nullif(split_part(btrim(r.rider_name),' ',1),''),case when ride then 'Your driver' else 'The rider' end); cus:=coalesce(nullif(split_part(btrim(s.from_name),' ',1),''),case when ride then 'Your passenger' else 'The customer' end);
  cu:='./#t='||s.track_token; tg:='s'||s.id; to_:=coalesce(nullif(s.place,''),'the drop-off'); amt:=substring(b from 'GH₵[0-9.]*[0-9]');
  sp:=dl_private.phones_cust(s,false); cp:=dl_private.phones_cust(s,true); rp:=dl_private.phones('rider',r.rider);
  if new.kind='msg' then
    if new.who='customer' then perform dl_private.push(rp,case when ride then cus else 'Customer' end||' sent a message',b,ru,'chat'||s.id,1800);
    else perform dl_private.push(cp,case when new.who='office' then 'Dropin office' else drv end||' sent a message',b,cu,'chat'||s.id,1800);
      if new.who='office' then perform dl_private.push(rp,'Dropin office sent a message',b,ru,'chat'||s.id,1800); end if; end if;
  elsif new.who='rider' then
    if b like '% accepted this %' then perform dl_private.push(sp,drv||case when ride then ' is coming for you' else ' is coming for your package' end,case when coalesce(a.plate,'')<>'' then 'Plate '||a.plate||coalesce(', '||nullif(a.look,''),'')||'. Check it before you '||case when ride then 'get on.' else 'hand anything over.' end else 'Follow the trip on the map.' end,cu,tg,1800);
    elsif b like 'Rider is at the pickup point%' then perform dl_private.push(sp,drv||' is at the pickup point',coalesce(nullif(s.from_place,'')||'. ','')||case when coalesce(a.plate,'')<>'' then 'Look for plate '||a.plate||'.' else 'Go out and meet them.' end,cu,tg,900,true,true);
    elsif b like 'Trip started%' then perform dl_private.push(sp,'Your trip has started','On the way to '||to_||'.',cu,tg,1800);
    elsif b like 'Package picked up%' then perform dl_private.push(cp,'Package picked up','On the way to '||to_||'. Tap to see the photo and follow it.',cu,tg,3600);
    elsif b like 'Rider arrived%' or b like 'Rider says the pin was wrong%' then perform dl_private.push(cp,case when ride then 'You have arrived' else drv||' is at the drop-off' end,case when ride then 'Pay '||drv||' and check that you have all your things.' else 'The person receiving needs the delivery code. Tap to see it.' end,cu,tg,1800,true,not ride);
    elsif b like 'Trip finished%' then perform dl_private.push(sp,'Trip finished','Thank you for riding with Dropin. Check that you have all your things.',cu,tg,3600,false);
    elsif b like 'Delivered.%' then perform dl_private.push(cp,'Package delivered','Delivered at '||to_||'. The code was correct.',cu,tg,86400);
    elsif b like 'Marked delivered without the code%' then perform dl_private.push(cp,'Did the package arrive?',drv||' marked it delivered without the code. Tap to confirm or report a problem.',cu,tg,86400);
    elsif b like 'Not delivered:%' or b like 'Trip stopped:%' then perform dl_private.push(cp,case when ride then 'Your trip was stopped' else 'Package not delivered' end,'Reason: '||dl_private.after_colon(b)||'.',cu,tg,86400);
    elsif b like 'Rider gave up this%' then perform dl_private.push(cp,drv||' had to cancel','We are finding you another '||case when ride then 'driver.' else 'rider.' end,cu,tg,1800);
    elsif b like 'Rider confirmed GH₵%' then perform dl_private.push(cp,'Payment confirmed',drv||' received '||amt||case when b like '%by MoMo%' then ' by MoMo.' else ' in cash.' end,cu,'pay'||s.id,3600,false);
    elsif b like 'Driver agreed to the stop%' then perform dl_private.push(sp,drv||' agreed to your stop','The price is now '||amt||'.',cu,tg,900);
    elsif b like 'Driver did not agree to the stop%' then perform dl_private.push(sp,drv||' cannot make that stop','The trip and price stay the same.',cu,tg,900);
    elsif b like 'Driver asked to end the trip here%' then perform dl_private.push(sp,drv||' asks to end the trip here','Agree only if you want to get down here. Tap to answer.',cu,tg,600,true,true);
    elsif b like 'Trip ended early%' then perform dl_private.push(sp,'Trip ended here','The price stays '||amt||'.',cu,tg,1800);
    elsif b like 'Missed in-app call%' then perform dl_private.push(case when ride or s.picked_at is null then sp else dl_private.phones_link(s.id) end,'Missed call from '||drv,'Tap to call back or chat.',cu,'call'||s.id,1800);
    end if;
  elsif new.who='customer' then
    if b like '%cancelled this%' then perform dl_private.push(rp,case when ride then 'Ride cancelled' else 'Delivery cancelled' end,cus||' cancelled'||case when strpos(b,': ')>0 then ': '||dl_private.after_colon(b) else '' end||'. You can take a new request.',ru,tg,1800);
    elsif b like 'Passenger asked for a stop%' then perform dl_private.push(rp,cus||' asks for an extra stop',substr(b,strpos(b,' stop at ')+9)||'. Stop safely, then answer.',ru,tg,600,true,true);
    elsif b like 'Passenger asked to end the trip%' then perform dl_private.push(rp,cus||' wants to get down here','Stop where it is safe. You are paid the full '||amt||'.',ru,tg,600,true,true);
    elsif b like 'Passenger agreed to end%' then perform dl_private.push(rp,cus||' agreed to end the trip','Collect '||amt||'.',ru,tg,900);
    elsif b like 'Passenger did not agree%' or b like 'Passenger wants to continue%' then perform dl_private.push(rp,'Continue the trip',cus||' wants to go on to '||to_||'.',ru,tg,600);
    elsif b like 'Passenger took back%' then perform dl_private.push(rp,'Extra stop cancelled','Go on as before.',ru,tg,600);
    elsif b like 'Passenger skipped the stop%' then perform dl_private.push(rp,'Stop skipped','Go on to '||to_||'. The price stays the same.',ru,tg,600);
    elsif b like 'Missed in-app call%' then perform dl_private.push(rp,'Missed call','Your '||case when ride then 'passenger' else 'customer' end||' tried to call. Call back when it is safe.',ru,'call'||s.id,1800);
    end if;
  elsif b like 'The office closed this%' then
    perform dl_private.push(cp,'The office closed this '||case when ride then 'ride' else 'delivery' end,case when strpos(b,': ')>0 then dl_private.after_colon(b) else 'Tap to see it.' end,cu,tg,86400); perform dl_private.push(rp,'The office closed this '||case when ride then 'ride' else 'delivery' end,'You can take a new request.',ru,tg,3600);
  elsif b like 'Problem settled%' then
    perform dl_private.push(cp,'Your problem is settled',dl_private.after_colon(b),cu,'prob'||s.id,86400); perform dl_private.push(rp,'A reported problem is settled',dl_private.after_colon(b),ru,'prob'||s.id,86400);
  end if;
  if new.kind='event' and b like '% reported a problem: %' then perform dl_private.push(dl_private.phones('office',null),case when new.who='rider' then 'Driver' else 'Customer' end||' reported a problem',dl_private.after_colon(b),'office/','prob'||s.id,86400); end if;
  return null;
exception when others then raise warning 'dropin push: %',sqlerrm; return null; end $f$;
create trigger dl_msgs_push after insert on public.dl_msgs for each row execute function dl_private.push_msg();

-- a new request, or one that is open again: tell the free drivers nearby. If nobody is online, tell the ones who could go online
create function dl_private.push_request() returns trigger language plpgsql security definer set search_path to '' as $f$
declare e text[]; was uuid; ttl int:=extract(epoch from dl_private.wait_for(new.kind))::int; h text; n int; x record;
begin
  if tg_op='UPDATE' then if old.status='searching' and old.created_at=new.created_at then return null; end if; select rider into was from public.dl_runs where id=old.run_id; end if;
  h:=case when new.kind='ride' then 'New ride: ' else 'New package: ' end||'GH₵'||trim_scale(new.fee);
  select count(*),coalesce(array_agg(f.endpoint) filter(where f.endpoint is not null),'{}') into n,e from public.dl_runs r join public.dl_accounts a on a.user_id=r.rider left join public.dl_push_for f on f.user_id=r.rider and f.page='rider'
    where r.online and r.vehicle=new.vehicle and a.rider_state='ok' and (new.kind='package' or a.ride_state='ok') and r.rider is distinct from new.sender and r.rider is distinct from was and r.pos_at>now()-interval '3 hours'
      and coalesce(dl_private.metres(new.from_lat,new.from_lng,r.lat,r.lng),0)<12000 and not exists(select 1 from public.dl_stops z join public.dl_runs y on y.id=z.run_id where y.rider=r.rider and z.status in('waiting','next','arrived'));
  if n>0 then perform dl_private.push(e,h,'From '||coalesce(nullif(new.from_place,''),'the pickup')||' to '||coalesce(nullif(new.place,''),'the drop-off')||', '||trim_scale(new.km)||' km.','rider/','req'||new.id,ttl,true,true);
  else for x in select a.user_id from public.dl_accounts a where a.vehicle=new.vehicle and a.rider_state='ok' and (new.kind='package' or a.ride_state='ok') and a.user_id is distinct from new.sender and a.user_id is distinct from was and exists(select 1 from public.dl_push_for where user_id=a.user_id and page='rider')
        and not exists(select 1 from public.dl_stops z join public.dl_runs y on y.id=z.run_id where y.rider=a.user_id and z.status in('waiting','next','arrived')) loop
      if dl_private.push_once('wake'||x.user_id||floor(extract(epoch from now())/3600)) then perform dl_private.push(dl_private.phones('rider',x.user_id),'A customer is waiting','No driver is online now. Go online to take '||case when new.kind='ride' then 'a ride' else 'a delivery' end||' from '||coalesce(nullif(new.from_place,''),'nearby')||'.','rider/','wake',ttl); end if; end loop; end if;
  return null;
exception when others then raise warning 'dropin push: %',sqlerrm; return null; end $f$;
create trigger dl_stops_push after insert or update of status,created_at on public.dl_stops for each row when(new.status='searching') execute function dl_private.push_request();

create function dl_private.push_call() returns trigger language plpgsql security definer set search_path to '' as $f$
declare s public.dl_stops; r public.dl_runs;
begin
  select * into s from public.dl_stops where id=new.stop_id; select * into r from public.dl_runs where id=s.run_id;
  if new.dest='rider' then perform dl_private.push(dl_private.phones('rider',r.rider),case when s.kind='ride' then coalesce(nullif(split_part(btrim(s.from_name),' ',1),''),'Your passenger') else 'Your customer' end||' is calling','Stop where it is safe, then tap to answer.','rider/','call'||s.id,45,true,true);
  else perform dl_private.push(case when new.dest='sender' then dl_private.phones_cust(s,false) else dl_private.phones_link(s.id) end,coalesce(nullif(split_part(btrim(r.rider_name),' ',1),''),'Your driver')||' is calling','Tap to answer.','./#t='||s.track_token,'call'||s.id,45,true,true); end if;
  return null;
exception when others then raise warning 'dropin push: %',sqlerrm; return null; end $f$;
create trigger dl_calls_push after insert on public.dl_calls for each row when(new.state='ringing') execute function dl_private.push_call();

create function dl_private.push_docs() returns trigger language plpgsql security definer set search_path to '' as $f$
begin
  if new.state='sent' and (tg_op='INSERT' or old.sent_at is distinct from new.sent_at) then perform dl_private.push(dl_private.phones('office',null),'Driver photos to check',(select coalesce(nullif(name,''),'A driver') from public.dl_accounts where user_id=new.user_id)||', '||case when new.vehicle='car' then 'car ' else 'motorbike ' end||new.plate||'.','office/','app'||new.user_id,86400);
  elsif tg_op='UPDATE' and new.state='fix' and (old.state<>'fix' or old.note is distinct from new.note) then perform dl_private.push(dl_private.phones('rider',new.user_id),'Your photos need a change',coalesce(new.note,'Tap to see what to send again.'),'rider/','state',86400); end if;
  return null;
exception when others then raise warning 'dropin push: %',sqlerrm; return null; end $f$;
create trigger dl_driver_docs_push after insert or update on public.dl_driver_docs for each row execute function dl_private.push_docs();

create function dl_private.push_account() returns trigger language plpgsql security definer set search_path to '' as $f$
declare e text[]:=dl_private.phones('rider',new.user_id);
begin
  if old.rider_state is distinct from new.rider_state and new.rider_state='ok' then perform dl_private.push(e,'You are approved',case when old.rider_state='off' then 'Your account is active again. ' else '' end||'Go online to get '||case when new.ride_state='ok' then 'rides and packages.' else 'packages.' end,'rider/','state',86400);
  elsif old.rider_state is distinct from new.rider_state and new.rider_state='off' then perform dl_private.push(e,'Your account is paused','Call the office to find out why.','rider/','state',86400);
  elsif old.ride_state is distinct from new.ride_state and new.ride_state='ok' then perform dl_private.push(e,'You can carry passengers now','Go online to get rides.','rider/','state',86400);
  elsif old.ride_state is distinct from new.ride_state and new.ride_state='off' then perform dl_private.push(e,'Passenger rides are paused','You can still deliver packages. Call the office to find out why.','rider/','state',86400); end if;
  if old.ride_state is distinct from new.ride_state and new.ride_state='pending' then perform dl_private.push(dl_private.phones('office',null),coalesce(nullif(new.name,''),'A driver')||' wants to carry passengers','Plate '||new.plate||'. Tap to check and approve.','office/','app'||new.user_id,86400); end if;
  return null;
exception when others then raise warning 'dropin push: %',sqlerrm; return null; end $f$;
create trigger dl_accounts_push after update of rider_state,ride_state on public.dl_accounts for each row execute function dl_private.push_account();

-- things that happen because time passed. Runs every minute
create function dl_private.push_clock() returns void language plpgsql security definer set search_path to '' as $f$
declare s public.dl_stops; x record;
begin
  for s in select * from public.dl_stops z where z.status='searching' and z.created_at+dl_private.wait_for(z.kind) between now()-interval '10 minutes' and now() loop
    if dl_private.push_once('late'||s.id||extract(epoch from s.created_at)) then
      perform dl_private.push(dl_private.phones_cust(s,false),case when s.kind='ride' then 'No driver yet' else 'No rider yet' end,'All of them were busy. Tap to try again.','./#t='||s.track_token,'s'||s.id,7200);
      perform dl_private.push(dl_private.phones('office',null),'Nobody took a '||case when s.kind='ride' then 'ride' else 'delivery' end,coalesce(nullif(s.from_place,''),'Pickup')||' to '||coalesce(nullif(s.place,''),'drop-off')||'.','office/','late'||s.id,7200); end if; end loop;
  for x in select z.id,z.place,z.kind,r.rider from public.dl_stops z join public.dl_runs r on r.id=z.run_id where z.status in('waiting','next','arrived') and z.accepted_at between now()-interval '110 minutes' and now()-interval '90 minutes' loop
    if dl_private.push_once('open'||x.id) then perform dl_private.push(dl_private.phones('rider',x.rider),'You still have an open trip','End the '||case when x.kind='ride' then 'ride' else 'delivery' end||' to '||x.place||' to get new requests.','rider/','s'||x.id,3600); end if; end loop;
  if extract(hour from now() at time zone 'Africa/Accra') between 8 and 18 then
    for x in select d.user_id,d.licence_to from public.dl_driver_docs d where d.state='ok' and d.licence_to between current_date and current_date+7 loop
      if dl_private.push_once('lic'||x.user_id||x.licence_to) then perform dl_private.push(dl_private.phones('rider',x.user_id),'Your licence expires soon','It expires on '||to_char(x.licence_to,'FMDD FMMonth')||'. Renew it and send a new photo.','rider/','lic',86400); end if; end loop; end if;
  delete from public.dl_push_once where at<now()-interval '30 days'; delete from public.dl_push_out where at<now()-interval '1 day';
end $f$;

-- what the app calls
create function public.dl_push_key() returns text language sql stable security definer set search_path to '' as $f$ select decrypted_secret::jsonb->>'pub' from vault.decrypted_secrets where name='dl_vapid' $f$;
create function public.dl_push_on(p jsonb) returns jsonb language plpgsql security definer set search_path to '' as $f$
declare u uuid:=auth.uid(); e text:=p->>'endpoint'; g text:=p->>'page'; t public.dl_stops;
begin
  if e is null or g is null or g not in('customer','rider','office') then raise exception 'Notifications could not be turned on.'; end if;
  if p->>'token' is not null then select * into t from public.dl_stops where track_token=p->>'token'; end if;
  if g='office' then perform dl_private.boss(); elsif g='rider' then if u is null or not exists(select 1 from public.dl_accounts where user_id=u and 'rider'=any(roles)) then raise exception 'Sign in as a driver first.'; end if;
  elsif u is null and t.id is null then raise exception 'Sign in first.'; end if;
  insert into public.dl_push_devs(endpoint,p256dh,auth) values(e,p->>'p256dh',p->>'auth') on conflict(endpoint) do update set p256dh=excluded.p256dh,auth=excluded.auth,at=now();
  if u is not null then insert into public.dl_push_for(endpoint,page,user_id) values(e,g,u) on conflict(endpoint,page) do update set user_id=excluded.user_id,at=now();
    delete from public.dl_push_for f where f.user_id=u and f.page=g and f.endpoint not in(select endpoint from public.dl_push_for where user_id=u and page=g order by at desc limit 8); end if;
  if t.id is not null and t.kind='package' and t.sender is distinct from u then insert into public.dl_push_links(endpoint,stop_id) values(e,t.id) on conflict do nothing; end if;
  return '{"ok":true}';
end $f$;
create function public.dl_push_off(endpoint text,pages text[]) returns jsonb language plpgsql security definer set search_path to '' as $f$
begin
  delete from public.dl_push_for f where f.endpoint=dl_push_off.endpoint and f.page=any(pages); if 'customer'=any(pages) then delete from public.dl_push_links l where l.endpoint=dl_push_off.endpoint; end if;
  delete from public.dl_push_devs d where d.endpoint=dl_push_off.endpoint and not exists(select 1 from public.dl_push_for f where f.endpoint=d.endpoint) and not exists(select 1 from public.dl_push_links l where l.endpoint=d.endpoint); return '{"ok":true}';
end $f$;
create function public.dl_push_test(endpoint text,page text) returns jsonb language plpgsql security definer set search_path to '' as $f$
begin
  update public.dl_push_devs d set tested_at=now() where d.endpoint=dl_push_test.endpoint and (tested_at is null or tested_at<now()-interval '15 seconds'); if not found then raise exception 'Wait a few seconds and try again.'; end if;
  perform dl_private.push(array[endpoint],'Dropin notifications work','You will get your alerts here.',case page when 'rider' then 'rider/' when 'office' then 'office/' else './' end,'test',120); return '{"ok":true}';
end $f$;

-- for the sender only
create function public.dl_push_vapid(v jsonb default null) returns jsonb language plpgsql security definer set search_path to '' as $f$
declare x text;
begin
  perform pg_advisory_xact_lock(771204); select decrypted_secret into x from vault.decrypted_secrets where name='dl_vapid';
  if x is null and v is not null then perform vault.create_secret(v::text,'dl_vapid'); x:=v::text; end if; return x::jsonb;
end $f$;
create function public.dl_push_take() returns jsonb language sql security definer set search_path to '' as $f$
  with q as(select id from public.dl_push_out where taken_at is null and at+make_interval(secs=>ttl)>now() order by id limit 200 for update skip locked), t as(update public.dl_push_out o set taken_at=now() from q where o.id=q.id returning o.*)
  select coalesce(jsonb_agg(jsonb_build_object('id',t.id,'e',t.endpoint,'k',d.p256dh,'a',d.auth,'m',t.msg,'ttl',t.ttl,'high',t.high) order by t.id),'[]') from t join public.dl_push_devs d on d.endpoint=t.endpoint $f$;
create function public.dl_push_done(sent bigint[],gone text[]) returns void language sql security definer set search_path to '' as $f$ delete from public.dl_push_devs where endpoint=any(gone); delete from public.dl_push_out where id=any(sent) $f$;

revoke all on function dl_private.push(text[],text,text,text,text,int,boolean,boolean),dl_private.phones(text,uuid),dl_private.phones_link(uuid),dl_private.phones_cust(public.dl_stops,boolean),dl_private.push_once(text),dl_private.after_colon(text),dl_private.push_msg(),dl_private.push_request(),dl_private.push_call(),dl_private.push_docs(),dl_private.push_account(),dl_private.push_clock() from public,anon,authenticated;
revoke all on function public.dl_push_key(),public.dl_push_on(jsonb),public.dl_push_off(text,text[]),public.dl_push_test(text,text),public.dl_push_vapid(jsonb),public.dl_push_take(),public.dl_push_done(bigint[],text[]) from public,anon,authenticated;
grant execute on function public.dl_push_key(),public.dl_push_on(jsonb),public.dl_push_off(text,text[]),public.dl_push_test(text,text) to anon,authenticated;
grant execute on function public.dl_push_vapid(jsonb),public.dl_push_take(),public.dl_push_done(bigint[],text[]) to service_role;
select cron.schedule('dropin-push','* * * * *','select dl_private.push_clock()');
