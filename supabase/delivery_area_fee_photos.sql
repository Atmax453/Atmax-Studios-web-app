-- Delivery round 2: area lock, distance fee, package photos with location, pickup stage.
create table public.dl_areas(name text primary key, lat float8 not null, lng float8 not null, km numeric not null, seq int not null default 0);
insert into public.dl_areas values('Winneba',5.355,-0.628,6,1),('Swedru',5.534,-0.700,6,2);
alter table public.dl_areas enable row level security; revoke all on public.dl_areas from anon,authenticated;
alter table public.dl_settings add fee_per_km numeric(10,2) not null default 10;
alter table public.dl_runs add start_lat float8, add start_lng float8, add start_name text not null default '', add started_at timestamptz;
alter table public.dl_stops add km numeric(6,1) not null default 0, add fee numeric(10,2) not null default 0, add fee_paid boolean not null default false, add picked_at timestamptz;
create table public.dl_photos(
  id uuid primary key default gen_random_uuid(), run_id uuid not null references public.dl_runs on delete cascade, stop_id uuid not null references public.dl_stops on delete cascade,
  kind text not null check(kind in('pickup','delivery')), lat float8 not null, lng float8 not null, acc int, far_m int, taken_at timestamptz not null default now(), at timestamptz not null default now(), ready boolean not null default false);
create index on public.dl_photos(stop_id); create index on public.dl_photos(run_id);
alter table public.dl_photos enable row level security; revoke all on public.dl_photos from anon,authenticated;

create function dl_private.area(la float8,lo float8) returns text language sql stable set search_path to '' as $f$
  select name from public.dl_areas where dl_private.metres(lat,lng,la,lo)<=km*1000 order by seq limit 1 $f$;
-- the one place that decides the price; later rules go here
create function dl_private.fee(km numeric) returns numeric language sql stable set search_path to '' as $f$
  select round(round(km,1)*fee_per_km,2) from public.dl_settings $f$;
create function dl_private.photos(r uuid,s uuid) returns jsonb language sql stable set search_path to '' as $f$
  select coalesce(jsonb_agg(jsonb_build_object('id',id,'s',stop_id,'k',kind,'la',lat,'lo',lng,'acc',acc,'far',far_m,'at',taken_at) order by at),'[]') from public.dl_photos where run_id=r and ready and (s is null or stop_id=s) $f$;
create function public.dl_rules() returns jsonb language sql stable security definer set search_path to '' as $f$
  select jsonb_build_object('fee',(select fee_per_km from public.dl_settings),'areas',(select jsonb_agg(jsonb_build_object('name',name,'lat',lat,'lng',lng,'km',km) order by seq) from public.dl_areas)) $f$;

-- photos: the rider's link reserves a name, the file can be added once within 30 minutes, and never replaced
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('delivery-proof','delivery-proof',true,800000,array['image/jpeg']);
create function public.dl_photo_slot(n text) returns boolean language sql stable security definer set search_path to '' as $f$
  select exists(select 1 from public.dl_photos where id::text||'.jpg'=n and not ready and at>now()-interval '30 minutes') $f$;
create policy "delivery photos add" on storage.objects for insert to anon,authenticated with check(bucket_id='delivery-proof' and public.dl_photo_slot(name));
create function public.dl_rider_photo(token text,stop uuid,kind text,d jsonb) returns jsonb language plpgsql security definer set search_path to '' as $f$
declare r public.dl_runs; s public.dl_stops; la float8:=(d->>'lat')::float8; lo float8:=(d->>'lng')::float8; i uuid;
begin
  select * into r from public.dl_runs where rider_token=token; if not found then raise exception 'This rider link is not valid.'; end if;
  select * into s from public.dl_stops where id=stop and run_id=r.id; if not found then raise exception 'Stop not found.'; end if;
  if s.status in('done','failed') then raise exception 'This stop is already closed.'; end if;
  if kind not in('pickup','delivery') then raise exception 'Unknown photo.'; end if;
  if kind='delivery' and s.picked_at is null then raise exception 'Take the pickup photo first.'; end if;
  if la is null or lo is null or not(la between -90 and 90 and lo between -180 and 180) then raise exception 'Turn on location. Every photo needs the place it was taken.'; end if;
  if (select count(*) from public.dl_photos where stop_id=s.id)>=12 then raise exception 'Too many photos for this package.'; end if;
  insert into public.dl_photos(run_id,stop_id,kind,lat,lng,acc,far_m,taken_at) values(r.id,s.id,kind,la,lo,least((d->>'acc')::float8,100000)::int,
    case when kind='pickup' then dl_private.metres(la,lo,r.start_lat,r.start_lng) else dl_private.metres(la,lo,s.lat,s.lng) end,
    greatest(r.created_at,least(now(),coalesce((d->>'taken')::timestamptz,now())))) returning id into i;
  return jsonb_build_object('id',i);
end $f$;
create function public.dl_rider_photo_done(token text,photo uuid) returns jsonb language plpgsql security definer set search_path to '' as $f$
declare p public.dl_photos; s public.dl_stops;
begin
  select x.* into p from public.dl_photos x join public.dl_runs r on r.id=x.run_id where x.id=photo and r.rider_token=token for update of x; if not found then raise exception 'Photo not found.'; end if;
  if p.ready then return '{"ok":true}'; end if;
  if not exists(select 1 from storage.objects where bucket_id='delivery-proof' and name=p.id::text||'.jpg') then raise exception 'The photo did not finish uploading.'; end if;
  update public.dl_photos set ready=true where id=p.id; select * into s from public.dl_stops where id=p.stop_id;
  if p.kind='pickup' then update public.dl_stops set picked_at=coalesce(picked_at,p.taken_at) where id=s.id; end if;
  perform dl_private.add(s,'rider','event',case when p.kind='pickup' then 'Package picked up. Photo taken '||dl_private.far(p.far_m)||' from the pickup point' else 'Package photo taken at delivery, '||dl_private.far(p.far_m)||' from the pin' end
    ||case when p.at-p.taken_at>interval '2 minutes' then ' (sent later; taken at '||to_char(p.taken_at at time zone 'Africa/Accra','HH24:MI')||')' else '' end,p.lat,p.lng);
  return '{"ok":true}';
end $f$;

create or replace function public.dl_office_create(p jsonb) returns jsonb language plpgsql security definer set search_path to '' as $f$
declare r public.dl_runs; x jsonb; n int:=0; s public.dl_stops; o jsonb:='[]'; la float8; lo float8; k numeric; f numeric;
begin
  perform dl_private.biz();
  if (select count(*) from public.dl_runs where office=auth.uid() and created_at>now()-interval '1 day')>=40 then raise exception 'You have reached 40 runs in one day.'; end if;
  if jsonb_typeof(p->'stops')<>'array' or jsonb_array_length(p->'stops') not between 1 and 24 then raise exception 'A run needs 1 to 24 stops.'; end if;
  la:=(p->'start'->>'lat')::float8; lo:=(p->'start'->>'lng')::float8;
  if la is null or lo is null or dl_private.area(la,lo) is null then raise exception 'The pickup point must be in Winneba or Swedru.'; end if;
  insert into public.dl_runs(office,rider_token,biz,vehicle,rider_name,rider_phone,start_lat,start_lng,start_name) values(auth.uid(),dl_private.token(),left(coalesce(p->>'biz',''),60),
    case when p->>'vehicle'='car' then 'car' else 'bike' end,left(coalesce(p->>'rider_name',''),60),left(regexp_replace(coalesce(p->>'rider_phone',''),'\D','','g'),15),la,lo,left(coalesce(p->'start'->>'name',''),60)) returning * into r;
  for x in select * from jsonb_array_elements(p->'stops') loop
    n:=n+1; la:=(x->>'lat')::float8; lo:=(x->>'lng')::float8; k:=round((x->>'km')::numeric,1);
    if la is null or lo is null or dl_private.area(la,lo) is null then raise exception 'Stop % is outside Winneba and Swedru.',n; end if;
    if k is null or k*1000<dl_private.metres(r.start_lat,r.start_lng,la,lo)*0.9-100 or k>80 then raise exception 'The distance for stop % does not look right. Plan the route again.',n; end if;
    f:=dl_private.fee(k);
    insert into public.dl_stops(run_id,seq,track_token,name,phone,lat,lng,landmark,note,ghpost,due,cash,eta_from,eta_to,gap,code,status,km,fee,fee_paid) values(r.id,n,dl_private.token(),
      left(coalesce(x->>'name',''),80),left(regexp_replace(coalesce(x->>'phone',''),'\D','','g'),15),la,lo,left(coalesce(x->>'landmark',''),400),
      left(coalesce(x->>'note',''),400),left(coalesce(x->>'ghpost',''),20),left(coalesce(x->>'by',''),5),greatest(0,coalesce(nullif(x->>'cash','')::numeric,0)),
      (x->>'from')::timestamptz,(x->>'to')::timestamptz,coalesce((x->>'gap')::int,0),dl_private.code(),case when n=1 then 'next' else 'waiting' end,k,f,coalesce((x->>'fee_paid')::boolean,false)) returning * into s;
    o:=o||jsonb_build_object('ref',x->>'id','id',s.id,'track',s.track_token);
  end loop;
  return jsonb_build_object('run',r.id,'rider',r.rider_token,'stops',o);
end $f$;

do $m$ declare x record; d text; begin
  for x in select * from (values
    ('public.dl_office_run(uuid,bigint)'::regprocedure,1,$a$'msgs',dl_private.msgs(r.id,null,since))$a$,$b$'photos',dl_private.photos(r.id,null),'msgs',dl_private.msgs(r.id,null,since))$b$),
    ('public.dl_rider(text,bigint,jsonb)',2,$a$'ended',r.ended_at,$a$,$b$'ended',r.ended_at,'started',r.started_at,'start',jsonb_build_object('lat',r.start_lat,'lng',r.start_lng,'name',r.start_name),'photos',dl_private.photos(r.id,null),$b$),
    ('public.dl_rider(text,bigint,jsonb)',2,$a$eta_s=least((pos->>'eta')::float8,86400)::int$a$,$b$eta_s=case when pos->>'eta' is not null then least((pos->>'eta')::float8,86400)::int end$b$),
    ('public.dl_rider_act(text,uuid,text,jsonb)',3,$a$if act='next' then$a$,$b$if act in('next','arrived','movepin','done') and s.picked_at is null then raise exception 'Take the pickup photo of this package first.'; end if;
  if act='done' and not exists(select 1 from public.dl_photos where stop_id=s.id and kind='delivery' and ready) then raise exception 'Take the delivery photo first.'; end if;
  if act='movepin' and dl_private.area(la,lo) is null then raise exception 'That spot is outside Winneba and Swedru.'; end if;
  if act='next' then
    update public.dl_runs set started_at=coalesce(started_at,now()) where id=r.id;$b$),
    ('public.dl_rider_act(text,uuid,text,jsonb)',4,$a$and status='waiting' order by seq$a$,$b$and status='waiting' order by picked_at is null,seq$b$),
    ('public.dl_customer(text,bigint)',5,$a$and r.opened_at is not null;$a$,$b$and r.started_at is not null;$b$),
    ('public.dl_customer(text,bigint)',6,$a$r.opened_at is not null,'now'$a$,$b$r.started_at is not null,'now'$b$),
    ('public.dl_customer(text,bigint)',7,$a$'cash',s.cash,$a$,$b$'cash',s.cash,'km',s.km,'fee',s.fee,'fee_paid',s.fee_paid,'picked',s.picked_at,$b$),
    ('public.dl_customer(text,bigint)',8,$a$'ahead',(select count(*) from public.dl_stops where run_id=r.id and status not in('done','failed') and id<>s.id and (status in('next','arrived') or seq<s.seq)),$a$,$b$'photos',dl_private.photos(r.id,s.id),$b$)
  ) v(f,n,a,b) order by n loop
    d:=pg_get_functiondef(x.f); if length(d)-length(replace(d,x.a,''))<>length(x.a) then raise exception 'step % does not match',x.n; end if; execute replace(d,x.a,x.b);
  end loop; end $m$;
revoke all on all functions in schema dl_private from public,anon,authenticated;
revoke all on function public.dl_rules(),public.dl_photo_slot(text),public.dl_rider_photo(text,uuid,text,jsonb),public.dl_rider_photo_done(text,uuid) from public;
grant execute on function public.dl_rules(),public.dl_photo_slot(text),public.dl_rider_photo(text,uuid,text,jsonb),public.dl_rider_photo_done(text,uuid) to anon,authenticated;
