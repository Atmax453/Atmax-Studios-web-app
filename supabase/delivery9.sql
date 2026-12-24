-- Delivery round 9: a follow-only link for rides, and waiting time when a package is not ready.
alter table public.dl_settings add pack_free int not null default 10; -- free minutes at the pickup of a package; after that wait_rate applies
alter table public.dl_stops add got_at timestamptz, add share text unique; -- got_at: the package is in the rider's hands and the clock stops

-- package waiting is owed by the sender at the pickup, so a recipient never pays for it. (A ride's waiting is already inside its fee.)
create or replace function dl_private.owed(s public.dl_stops,e text) returns numeric language sql immutable set search_path to '' as $f$
  select case when e='pickup' then case when s.pay_by='sender' then s.fee else 0 end+case when s.kind='package' then s.wait_fee else 0 end else coalesce(s.cash,0)+case when s.fee_paid then 0 else s.fee end end $f$;

-- the passenger turns the link on or off; a new link is made each time
create function public.dl_share(token text,turn boolean) returns jsonb language plpgsql security definer set search_path to '' as $f$
declare s public.dl_stops;
begin
  select * into s from public.dl_stops where track_token=token for update; if not found or auth.uid() is null or s.sender is distinct from auth.uid() then raise exception 'Only the passenger can share this trip.'; end if;
  if s.kind<>'ride' then raise exception 'This is only for rides.'; end if;
  if not turn then update public.dl_stops set share=null where id=s.id; return jsonb_build_object('share',null); end if;
  if s.status not in('waiting','next','arrived') then raise exception 'There is no trip to share now.'; end if;
  if s.share is null then update public.dl_stops set share=dl_private.token() where id=s.id returning * into s; end if;
  return jsonb_build_object('share',s.share);
end $f$;

-- what anyone with that link sees: who drives, the plate, the places and the live position. No phone numbers, chat, price or codes
create function public.dl_shared(link text) returns jsonb language plpgsql stable security definer set search_path to '' as $f$
declare s public.dl_stops; r public.dl_runs; live boolean;
begin
  select * into s from public.dl_stops where share=link and link is not null; if not found then return null; end if; live:=s.status in('waiting','next','arrived');
  if not live and (s.closed_at is null or s.closed_at<now()-interval '1 hour') then return '{"over":true}'; end if;
  select * into r from public.dl_runs where id=s.run_id;
  return jsonb_build_object('now',now(),'name',split_part(btrim(s.from_name),' ',1),'driver',split_part(btrim(coalesce(r.rider_name,'')),' ',1),'vehicle',s.vehicle,'status',s.status,'picked',s.picked_at,'at_pickup',s.at_pickup,'arrived',s.arrived_at,'closed',s.closed_at,'end_ask',s.end_ask,
    'from',jsonb_build_object('lat',s.from_lat,'lng',s.from_lng,'place',s.from_place),'to',jsonb_build_object('lat',s.lat,'lng',s.lng,'place',s.place),
    'via',(select coalesce(jsonb_agg(jsonb_build_object('lat',e->'lat','lng',e->'lng','place',e->'place','at',e->'at','out',e->'out') order by o),'[]') from jsonb_array_elements(s.via) with ordinality v(e,o) where e->>'skip' is null),
    'look',(select look from public.dl_accounts where user_id=r.rider),'plate',(select plate from public.dl_accounts where user_id=r.rider),
    'pos',case when live and r.pos_at is not null then jsonb_build_object('lat',r.lat,'lng',r.lng,'at',r.pos_at) end);
end $f$;

do $m$ declare x record; d text; begin
  for x in select * from (values
    ('public.dl_rules()'::regprocedure,1,$a$'wait_rate',(select wait_rate from public.dl_settings),$a$,$b$'wait_rate',(select wait_rate from public.dl_settings),'pack_free',(select pack_free from public.dl_settings),$b$),
    ('public.dl_customer(text,bigint)',2,$a$'pick_m',s.pick_m,$a$,$b$'pick_m',s.pick_m,'got',s.got_at,'share',case when me then s.share end,$b$),
    ('public.dl_customer(text,bigint)',3,$a$'rider_phone',case when s.status in('waiting','next','arrived') then$a$,$b$'rider_phone',case when s.status in('waiting','next','arrived') and (me or s.kind='package') then$b$),
    ('public.dl_customer(text,bigint)',4,$a$'msgs',case when s.run_id is null then$a$,$b$'msgs',case when s.run_id is null or (s.kind='ride' and not me) then$b$),
    ('public.dl_customer(text,bigint)',5,$a$(me and s.pay_by='sender' and$a$,$b$(me and (s.pay_by='sender' or s.wait_fee>0) and$b$),
    ('public.dl_rider_act(text,uuid,text,jsonb)',6,$a$  elsif act in('stopyes',$a$,$b$  elsif act='got' then
    if s.kind<>'package' then raise exception 'This is only for packages.'; end if; if s.at_pickup is null then raise exception 'Mark that you have arrived first.'; end if; if s.got_at is not null then return '{"ok":true}'; end if;
    declare w numeric:=0; begin
      if late='' and s.pick_m<=150 then select round(wait_rate*least(60,greatest(0,floor(extract(epoch from now()-s.at_pickup)/60)-pack_free)),2) into w from public.dl_settings; end if;
      update public.dl_stops set got_at=now(),wait_fee=w where id=s.id;
      perform dl_private.add(s,'rider','event','Rider has the package'||case when w>0 then '. Waiting at pickup: GH₵'||trim_scale(w)||', paid by the sender' else '' end||late,la,lo); end;
  elsif act in('stopyes',$b$),
    ('public.dl_rider_act(text,uuid,text,jsonb)',7,$a$pick_m=null,ask=null,$a$,$b$pick_m=null,ask=null,got_at=null,wait_fee=0,share=null,$b$),
    ('public.dl_rider(text,bigint,jsonb)',8,$a$'sender','ref']$a$,$b$'sender','ref','share']$b$),
    ('public.dl_rider(text,bigint,jsonb)',9,$a$coalesce(sum(fee),0)$a$,$b$coalesce(sum(fee+case when kind='package' then wait_fee else 0 end),0)$b$),
    ('public.dl_boss_order(uuid)',10,$a$array['track_token','sender']$a$,$b$array['track_token','sender','share']$b$)
  ) v(f,n,a,b) order by n loop
    d:=pg_get_functiondef(x.f); if length(d)-length(replace(d,x.a,''))<>length(x.a) then raise exception 'step % does not match',x.n; end if; execute replace(d,x.a,x.b);
  end loop; end $m$;
revoke all on function public.dl_share(text,boolean),public.dl_shared(text) from public,anon,authenticated; grant execute on function public.dl_share(text,boolean) to authenticated; grant execute on function public.dl_shared(text) to anon,authenticated;
