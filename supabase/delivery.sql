-- ATMAX delivery: runs, stops, chat, rider positions and dispute records.
-- Tables are closed to everyone; pages can only use the dl_ functions below.
create table public.dl_runs(
  id uuid primary key default gen_random_uuid(), office uuid not null, rider_token text not null unique,
  biz text not null default '', vehicle text not null default 'bike' check(vehicle in('bike','car')),
  rider_name text not null default '', rider_phone text not null default '',
  lat double precision, lng double precision, acc int, eta_s int, pos_at timestamptz,
  created_at timestamptz not null default now(), opened_at timestamptz, ended_at timestamptz);
create table public.dl_stops(
  id uuid primary key default gen_random_uuid(), run_id uuid not null references public.dl_runs on delete cascade,
  seq int not null, track_token text not null unique, name text not null default '', phone text not null default '',
  lat double precision not null, lng double precision not null, landmark text not null default '', note text not null default '',
  ghpost text not null default '', due text not null default '', cash numeric(12,2) not null default 0,
  eta_from timestamptz, eta_to timestamptz, gap int not null default 0,
  status text not null default 'waiting' check(status in('waiting','next','arrived','done','failed')), reason text not null default '',
  code text not null, code_tries int not null default 0, code_ok boolean,
  arrived_at timestamptz, arrived_m int, closed_at timestamptz, closed_m int, moved_m int not null default 0,
  dispute text check(dispute in('open','settled')), seen_rider bigint not null default 0);
create index on public.dl_stops(run_id);
create table public.dl_msgs(
  id bigint generated always as identity primary key, stop_id uuid not null references public.dl_stops on delete cascade,
  run_id uuid not null references public.dl_runs on delete cascade, who text not null check(who in('customer','rider','office')),
  kind text not null default 'msg' check(kind in('msg','event')), body text not null check(length(body) between 1 and 600),
  lat double precision, lng double precision, at timestamptz not null default now());
create index on public.dl_msgs(run_id,id); create index on public.dl_msgs(stop_id,id);
create table public.dl_track(
  id bigint generated always as identity primary key, run_id uuid not null references public.dl_runs on delete cascade,
  lat double precision not null, lng double precision not null, acc int, at timestamptz not null default now());
create index on public.dl_track(run_id,id);
alter table public.dl_runs enable row level security; alter table public.dl_stops enable row level security;
alter table public.dl_msgs enable row level security; alter table public.dl_track enable row level security;
revoke all on public.dl_runs,public.dl_stops,public.dl_msgs,public.dl_track from anon,authenticated;

-- accounts belong to the delivery app only; signup_open turns new accounts on or off
create table public.dl_settings(id int primary key default 1 check(id=1), signup_open boolean not null default true);
insert into public.dl_settings default values;
create table public.dl_accounts(user_id uuid primary key references auth.users on delete cascade, name text not null default '', phone text not null default '',
  roles text[] not null default '{}', created_at timestamptz not null default now());
create table public.dl_saved(user_id uuid not null references public.dl_accounts on delete cascade, kind text not null check(kind in('rider','customer')),
  ref uuid not null, at timestamptz not null default now(), primary key(user_id,kind,ref));
alter table public.dl_settings enable row level security; alter table public.dl_accounts enable row level security; alter table public.dl_saved enable row level security;
revoke all on public.dl_settings,public.dl_accounts,public.dl_saved from anon,authenticated;

create schema if not exists dl_private;
revoke all on schema dl_private from public,anon,authenticated;
-- chat and position records can be added but never edited
create function dl_private.frozen() returns trigger language plpgsql set search_path to '' as $f$ begin raise exception 'Delivery records cannot be changed.'; end $f$;
create trigger dl_msgs_frozen before update on public.dl_msgs for each row execute function dl_private.frozen();
create trigger dl_track_frozen before update on public.dl_track for each row execute function dl_private.frozen();

create function dl_private.metres(a double precision,b double precision,c double precision,d double precision) returns int language sql immutable set search_path to '' as $f$
  select round(12742000*asin(least(1,sqrt(power(sin(radians(c-a)/2),2)+cos(radians(a))*cos(radians(c))*power(sin(radians(d-b)/2),2)))))::int $f$;
create function dl_private.token() returns text language sql volatile set search_path to '' as $f$ select replace(gen_random_uuid()::text,'-','') $f$;
create function dl_private.code() returns text language sql volatile set search_path to '' as $f$ select lpad((('x'||substr(md5(gen_random_uuid()::text),1,7))::bit(28)::int%10000)::text,4,'0') $f$;
create function dl_private.far(m int) returns text language sql immutable set search_path to '' as $f$ select case when m is null then 'an unknown distance' when m<1000 then m||' m' else round(m/1000.0,1)||' km' end $f$;
create function dl_private.add(s public.dl_stops,w text,k text,b text,la double precision default null,lo double precision default null) returns void language plpgsql set search_path to '' as $f$
begin
  if k='msg' and (select count(*) from public.dl_msgs where stop_id=s.id and who=w and kind='msg' and at>now()-interval '1 minute')>=20 then raise exception 'Too many messages. Wait a minute.'; end if;
  insert into public.dl_msgs(stop_id,run_id,who,kind,body,lat,lng) values(s.id,s.run_id,w,k,left(b,600),la,lo);
end $f$;
create function dl_private.msgs(r uuid,s uuid,since bigint) returns jsonb language sql stable set search_path to '' as $f$
  select coalesce(jsonb_agg(jsonb_build_object('id',id,'s',stop_id,'w',who,'k',kind,'b',body,'at',at,'la',lat,'lo',lng) order by id),'[]') from
  (select * from public.dl_msgs where run_id=r and (s is null or stop_id=s) and id>coalesce(since,0) order by id limit 1000) m $f$;
create function dl_private.settle_run(r uuid) returns void language sql set search_path to '' as $f$
  update public.dl_runs set ended_at=case when exists(select 1 from public.dl_stops where run_id=r and status not in('done','failed')) then null else coalesce(ended_at,now()) end where id=r $f$;
create function dl_private.words(d jsonb) returns text language plpgsql immutable set search_path to '' as $f$
declare t text:=btrim(coalesce(d->>'body','')); begin if t='' then raise exception 'Write a message first.'; end if; if length(t)>500 then raise exception 'That message is too long.'; end if; return t; end $f$;

create function dl_private.biz() returns uuid language plpgsql stable set search_path to '' as $f$
begin if not exists(select 1 from public.dl_accounts where user_id=auth.uid() and 'business'=any(roles)) then raise exception 'Sign in with a business account.'; end if; return auth.uid(); end $f$;

-- ACCOUNTS
create function public.dl_me() returns jsonb language sql stable security definer set search_path to '' as $f$
  select jsonb_build_object('open',(select signup_open from public.dl_settings),'me',(select jsonb_build_object('name',name,'phone',phone,'roles',roles) from public.dl_accounts where user_id=auth.uid())) $f$;
create function public.dl_join(role text,name text default '',phone text default '') returns jsonb language plpgsql security definer set search_path to '' as $f$
begin
  if auth.uid() is null then raise exception 'Sign in first.'; end if;
  if role not in('business','rider','customer') then raise exception 'Unknown account type.'; end if;
  if not (select signup_open from public.dl_settings) and not exists(select 1 from public.dl_accounts a where a.user_id=auth.uid() and role=any(a.roles)) then raise exception 'New accounts are closed for now.'; end if;
  insert into public.dl_accounts as a(user_id,name,phone,roles) values(auth.uid(),left(btrim(coalesce(dl_join.name,'')),60),left(regexp_replace(coalesce(dl_join.phone,''),'\D','','g'),15),array[role])
    on conflict(user_id) do update set roles=case when role=any(a.roles) then a.roles else a.roles||role end,name=coalesce(nullif(excluded.name,''),a.name),phone=coalesce(nullif(excluded.phone,''),a.phone);
  return public.dl_me();
end $f$;
create function public.dl_keep(kind text,token text) returns jsonb language plpgsql security definer set search_path to '' as $f$
declare x uuid;
begin
  if not exists(select 1 from public.dl_accounts where user_id=auth.uid() and kind=any(roles)) then raise exception 'Sign in first.'; end if;
  if kind='rider' then select id into x from public.dl_runs where rider_token=token; else select id into x from public.dl_stops where track_token=token; end if;
  if x is null then raise exception 'This link is not valid.'; end if;
  insert into public.dl_saved(user_id,kind,ref) values(auth.uid(),dl_keep.kind,x) on conflict do nothing; return '{"ok":true}';
end $f$;
create function public.dl_kept(kind text) returns jsonb language sql stable security definer set search_path to '' as $f$
  select coalesce(jsonb_agg(j),'[]') from (
    select jsonb_build_object('token',r.rider_token,'at',r.created_at,'title',coalesce(nullif(r.biz,''),'Delivery run'),'state',case when r.ended_at is null then 'Open' else 'Finished' end) j,v.at
      from public.dl_saved v join public.dl_runs r on r.id=v.ref where dl_kept.kind='rider' and v.kind='rider' and v.user_id=auth.uid()
    union all select jsonb_build_object('token',s.track_token,'at',r.created_at,'title',coalesce(nullif(r.biz,''),'Delivery'),'state',case s.status when 'done' then 'Delivered' when 'failed' then 'Not delivered' when 'arrived' then 'Rider at your gate' when 'next' then 'On the way' else 'Waiting' end),v.at
      from public.dl_saved v join public.dl_stops s on s.id=v.ref join public.dl_runs r on r.id=s.run_id where dl_kept.kind='customer' and v.kind='customer' and v.user_id=auth.uid()
    order by at desc limit 50) q $f$;

-- OFFICE (business accounts; each sees only its own runs)
create function public.dl_office_create(p jsonb) returns jsonb language plpgsql security definer set search_path to '' as $f$
declare r public.dl_runs; x jsonb; n int:=0; s public.dl_stops; o jsonb:='[]';
begin
  perform dl_private.biz();
  if (select count(*) from public.dl_runs where office=auth.uid() and created_at>now()-interval '1 day')>=40 then raise exception 'You have reached 40 runs in one day.'; end if;
  if jsonb_typeof(p->'stops')<>'array' or jsonb_array_length(p->'stops') not between 1 and 24 then raise exception 'A run needs 1 to 24 stops.'; end if;
  insert into public.dl_runs(office,rider_token,biz,vehicle,rider_name,rider_phone) values(auth.uid(),dl_private.token(),left(coalesce(p->>'biz',''),60),
    case when p->>'vehicle'='car' then 'car' else 'bike' end,left(coalesce(p->>'rider_name',''),60),left(regexp_replace(coalesce(p->>'rider_phone',''),'\D','','g'),15)) returning * into r;
  for x in select * from jsonb_array_elements(p->'stops') loop
    n:=n+1;
    if not((x->>'lat')::float8 between -90 and 90 and (x->>'lng')::float8 between -180 and 180) then raise exception 'Stop % has no pin.',n; end if;
    insert into public.dl_stops(run_id,seq,track_token,name,phone,lat,lng,landmark,note,ghpost,due,cash,eta_from,eta_to,gap,code,status) values(r.id,n,dl_private.token(),
      left(coalesce(x->>'name',''),80),left(regexp_replace(coalesce(x->>'phone',''),'\D','','g'),15),(x->>'lat')::float8,(x->>'lng')::float8,left(coalesce(x->>'landmark',''),400),
      left(coalesce(x->>'note',''),400),left(coalesce(x->>'ghpost',''),20),left(coalesce(x->>'by',''),5),greatest(0,coalesce(nullif(x->>'cash','')::numeric,0)),
      (x->>'from')::timestamptz,(x->>'to')::timestamptz,coalesce((x->>'gap')::int,0),dl_private.code(),case when n=1 then 'next' else 'waiting' end) returning * into s;
    o:=o||jsonb_build_object('ref',x->>'id','id',s.id,'track',s.track_token);
  end loop;
  return jsonb_build_object('run',r.id,'rider',r.rider_token,'stops',o);
end $f$;
create function public.dl_office_runs() returns jsonb language plpgsql stable security definer set search_path to '' as $f$
begin
  perform dl_private.biz();
  return (select coalesce(jsonb_agg(j),'[]') from (select jsonb_build_object('id',r.id,'at',r.created_at,'rider',r.rider_name,'vehicle',r.vehicle,'ended',r.ended_at,'n',count(s.*),
    'done',count(*) filter(where s.status='done'),'failed',count(*) filter(where s.status='failed'),'open',count(*) filter(where s.dispute='open')) j
    from public.dl_runs r join public.dl_stops s on s.run_id=r.id where r.office=auth.uid() group by r.id order by count(*) filter(where s.dispute='open')>0 desc,r.created_at desc limit 50) q);
end $f$;
create function public.dl_office_run(run uuid,since bigint default 0) returns jsonb language plpgsql stable security definer set search_path to '' as $f$
begin
  perform dl_private.biz();
  return (select jsonb_build_object('run',to_jsonb(r)-'office','now',now(),
    'stops',(select jsonb_agg(to_jsonb(s)-'run_id' order by seq) from public.dl_stops s where s.run_id=r.id),
    'track',(select coalesce(jsonb_agg(jsonb_build_array(lat,lng,at) order by id),'[]') from (select * from public.dl_track where run_id=r.id order by id desc limit 2000) t),
    'msgs',dl_private.msgs(r.id,null,since)) from public.dl_runs r where r.id=run and r.office=auth.uid());
end $f$;
create function public.dl_office_act(stop uuid,act text,d jsonb default '{}') returns jsonb language plpgsql security definer set search_path to '' as $f$
declare s public.dl_stops;
begin
  perform dl_private.biz();
  select x.* into s from public.dl_stops x join public.dl_runs r on r.id=x.run_id where x.id=stop and r.office=auth.uid() for update of x; if not found then raise exception 'Stop not found.'; end if;
  if act='say' then perform dl_private.add(s,'office','msg',dl_private.words(d));
  elsif act='settle' then
    if s.dispute is distinct from 'open' then raise exception 'There is no open problem on this stop.'; end if;
    perform dl_private.add(s,'office','event','Problem settled: '||dl_private.words(d)); update public.dl_stops set dispute='settled' where id=s.id;
  else raise exception 'Unknown action.'; end if;
  return '{"ok":true}';
end $f$;

-- RIDER (private link). Never returns the customer's code.
create function public.dl_rider(token text,since bigint default 0,pos jsonb default null) returns jsonb language plpgsql security definer set search_path to '' as $f$
declare r public.dl_runs; la float8; lo float8; ac int; last public.dl_track;
begin
  select * into r from public.dl_runs where rider_token=token; if not found then return null; end if;
  if r.opened_at is null then update public.dl_runs set opened_at=now() where id=r.id; end if;
  if pos is not null and r.ended_at is null then
    la:=(pos->>'lat')::float8; lo:=(pos->>'lng')::float8; ac:=least((pos->>'acc')::float8,100000)::int;
    if la between -90 and 90 and lo between -180 and 180 then
      update public.dl_runs set lat=la,lng=lo,acc=ac,eta_s=least((pos->>'eta')::float8,86400)::int,pos_at=now() where id=r.id;
      select * into last from public.dl_track where run_id=r.id order by id desc limit 1;
      if last.id is null or (last.at<now()-interval '20 seconds' and (dl_private.metres(last.lat,last.lng,la,lo)>25 or last.at<now()-interval '5 minutes')) then
        insert into public.dl_track(run_id,lat,lng,acc) values(r.id,la,lo,ac); end if;
    end if;
  end if;
  return jsonb_build_object('biz',r.biz,'vehicle',r.vehicle,'name',r.rider_name,'ended',r.ended_at,'now',now(),
    'stops',(select jsonb_agg(to_jsonb(s)-array['run_id','track_token','code','code_tries'] order by seq) from public.dl_stops s where s.run_id=r.id),
    'msgs',dl_private.msgs(r.id,null,since));
end $f$;
create function public.dl_rider_act(token text,stop uuid,act text,d jsonb default '{}') returns jsonb language plpgsql security definer set search_path to '' as $f$
declare r public.dl_runs; s public.dl_stops; la float8:=(d->>'lat')::float8; lo float8:=(d->>'lng')::float8; ac float8:=coalesce((d->>'acc')::float8,9999); m int; late text:='';
begin
  select * into r from public.dl_runs where rider_token=token; if not found then raise exception 'This rider link is not valid.'; end if;
  select * into s from public.dl_stops where id=stop and run_id=r.id for update; if not found then raise exception 'Stop not found.'; end if;
  if la is not null and not(la between -90 and 90 and lo between -180 and 180) then la:=null; end if;
  if la is not null then m:=dl_private.metres(la,lo,s.lat,s.lng); end if;
  if d->>'offline' is not null then late:=' (sent later; the phone had no signal at '||left(d->>'offline',5)||')'; end if;
  if act='say' then perform dl_private.add(s,'rider','msg',dl_private.words(d)); return '{"ok":true}'; end if;
  if act='seen' then update public.dl_stops set seen_rider=greatest(seen_rider,(d->>'id')::bigint) where id=s.id; return '{"ok":true}'; end if;
  if act='problem' then perform dl_private.add(s,'rider','event','Rider reported a problem: '||dl_private.words(d),la,lo); update public.dl_stops set dispute='open' where id=s.id; return '{"ok":true}'; end if;
  if s.status in('done','failed') then raise exception 'This stop is already closed.'; end if;
  if act='next' then
    update public.dl_stops set status='waiting' where run_id=r.id and status in('next','arrived') and id<>s.id;
    update public.dl_stops set status='next' where id=s.id;
    perform dl_private.add(s,'rider','event','Rider is on the way to this stop'||late);
  elsif act='arrived' then
    if m is null then raise exception 'Turn on location to mark arrival.'; end if;
    if m>60+least(ac,60) then
      perform dl_private.add(s,'rider','event','Rider pressed arrived, but was '||dl_private.far(m)||' from the pin'||late,la,lo); return jsonb_build_object('ok',false,'far',m); end if;
    update public.dl_stops set status='waiting' where run_id=r.id and status in('next','arrived') and id<>s.id;
    update public.dl_stops set status='arrived',arrived_at=coalesce(arrived_at,now()),arrived_m=m where id=s.id;
    perform dl_private.add(s,'rider','event','Rider arrived, '||dl_private.far(m)||' from the pin'||late,la,lo);
  elsif act='movepin' then
    if m is null or ac>40 then raise exception 'Your position is not exact enough. Step into the open and try again.'; end if;
    update public.dl_stops set lat=la,lng=lo,moved_m=moved_m+m,gap=0,status='arrived',arrived_at=coalesce(arrived_at,now()),arrived_m=0 where id=s.id;
    perform dl_private.add(s,'rider','event','Rider says the pin was wrong and moved it '||dl_private.far(m)||late,la,lo);
  elsif act='done' then
    if d->>'code' is not null then
      if s.code_tries>=5 then raise exception 'Too many wrong codes. Deliver without the code and give the reason.'; end if;
      if d->>'code'<>s.code then
        update public.dl_stops set code_tries=code_tries+1 where id=s.id;
        if late='' then return jsonb_build_object('ok',false,'wrong',true,'left',4-s.code_tries); end if;
        d:=d-'code'||'{"body":"the code typed without signal did not match"}';
      end if;
    end if;
    update public.dl_stops set status='done',code_ok=(d->>'code' is not null),closed_at=now(),closed_m=m where id=s.id;
    perform dl_private.add(s,'rider','event',case when d->>'code' is not null then 'Delivered. The customer''s code was correct' else 'Marked delivered without the code: '||dl_private.words(d) end||'. Rider was '||dl_private.far(m)||' from the pin'||late,la,lo);
  elsif act='failed' then
    update public.dl_stops set status='failed',reason=left(dl_private.words(d),80),closed_at=now(),closed_m=m where id=s.id;
    perform dl_private.add(s,'rider','event','Not delivered: '||dl_private.words(d)||'. Rider was '||dl_private.far(m)||' from the pin'||late,la,lo);
  else raise exception 'Unknown action.'; end if;
  if act in('done','failed') then
    update public.dl_stops set status='next' where id=(select id from public.dl_stops where run_id=r.id and status='waiting' order by seq limit 1) and not exists(select 1 from public.dl_stops where run_id=r.id and status in('next','arrived'));
    perform dl_private.settle_run(r.id);
  end if;
  return '{"ok":true}';
end $f$;

-- CUSTOMER (private link). Sees only their own stop, and the rider only when the rider is coming to them.
create function public.dl_customer(token text,since bigint default 0) returns jsonb language plpgsql stable security definer set search_path to '' as $f$
declare s public.dl_stops; r public.dl_runs; mine boolean;
begin
  select * into s from public.dl_stops where track_token=token; if not found then return null; end if;
  select * into r from public.dl_runs where id=s.run_id; mine:=s.status in('next','arrived') and r.opened_at is not null;
  return jsonb_build_object('biz',r.biz,'vehicle',r.vehicle,'rider',r.rider_name,'rider_phone',case when mine then r.rider_phone else '' end,'started',r.opened_at is not null,'now',now(),
    'stop',jsonb_build_object('id',s.id,'name',s.name,'lat',s.lat,'lng',s.lng,'landmark',s.landmark,'cash',s.cash,'from',s.eta_from,'to',s.eta_to,'status',s.status,'reason',s.reason,
      'code',case when s.status in('done','failed') then null else s.code end,'code_ok',s.code_ok,'arrived',s.arrived_at,'closed',s.closed_at,'dispute',s.dispute,'seen_rider',s.seen_rider),
    'ahead',(select count(*) from public.dl_stops where run_id=r.id and status not in('done','failed') and id<>s.id and (status in('next','arrived') or seq<s.seq)),
    'pos',case when mine and r.pos_at>now()-interval '30 minutes' then jsonb_build_object('lat',r.lat,'lng',r.lng,'acc',r.acc,'at',r.pos_at,'eta',r.eta_s) end,
    'msgs',dl_private.msgs(r.id,s.id,since));
end $f$;
create function public.dl_customer_act(token text,act text,d jsonb default '{}') returns jsonb language plpgsql security definer set search_path to '' as $f$
declare s public.dl_stops;
begin
  select * into s from public.dl_stops where track_token=token for update; if not found then raise exception 'This link is not valid.'; end if;
  if act='say' then perform dl_private.add(s,'customer','msg',dl_private.words(d));
  elsif act='problem' then perform dl_private.add(s,'customer','event','Customer reported a problem: '||dl_private.words(d)); update public.dl_stops set dispute='open' where id=s.id;
  else raise exception 'Unknown action.'; end if;
  return '{"ok":true}';
end $f$;
revoke all on all functions in schema dl_private from public,anon,authenticated;
revoke all on function public.dl_office_create(jsonb),public.dl_office_runs(),public.dl_office_run(uuid,bigint),public.dl_office_act(uuid,text,jsonb) from public,anon;
grant execute on function public.dl_office_create(jsonb),public.dl_office_runs(),public.dl_office_run(uuid,bigint),public.dl_office_act(uuid,text,jsonb) to authenticated;
revoke all on function public.dl_join(text,text,text),public.dl_keep(text,text),public.dl_kept(text),public.dl_me() from public,anon;
grant execute on function public.dl_join(text,text,text),public.dl_keep(text,text),public.dl_kept(text) to authenticated;
grant execute on function public.dl_me() to anon,authenticated;
revoke all on function public.dl_rider(text,bigint,jsonb),public.dl_rider_act(text,uuid,text,jsonb),public.dl_customer(text,bigint),public.dl_customer_act(text,text,jsonb) from public;
grant execute on function public.dl_rider(text,bigint,jsonb),public.dl_rider_act(text,uuid,text,jsonb),public.dl_customer(text,bigint),public.dl_customer_act(text,text,jsonb) to anon,authenticated;
