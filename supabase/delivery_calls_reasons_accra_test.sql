-- Delivery round 6: in-app voice calls, a reason for every cancellation, and Accra opened for testing.
insert into public.dl_areas(name,lat,lng,km,seq) values('Accra',5.6037,-0.2300,30,3) on conflict(name) do nothing; -- testing only: delete this row to close Accra again
create table public.dl_calls(id uuid primary key default gen_random_uuid(),stop_id uuid not null references public.dl_stops(id) on delete cascade,frm text not null check(frm in('rider','sender','recipient')),dest text not null check(dest in('rider','sender','recipient')),
  state text not null default 'ringing' check(state in('ringing','live','ended','missed','declined')),offer text,answer text,at timestamptz not null default now(),live_at timestamptz,ended_at timestamptz);
create index on public.dl_calls(stop_id,at desc); alter table public.dl_calls enable row level security; revoke all on public.dl_calls from anon,authenticated;

-- one door for both sides: the rider link proves the rider, the tracking link proves the customer. Call details are wiped when the call ends.
create function public.dl_call(token text,who text,act text,stop uuid default null,call uuid default null,sdp text default null) returns jsonb language plpgsql security definer set search_path to '' as $f$
declare s public.dl_stops; c public.dl_calls; me text; dst text; n int;
begin
  if who='rider' then select x.* into s from public.dl_stops x join public.dl_runs r on r.id=x.run_id where r.rider_token=token and x.id=coalesce(dl_call.stop,(select stop_id from public.dl_calls where id=dl_call.call)); me:='rider';
  else select * into s from public.dl_stops where track_token=token; me:=case when s.sender=auth.uid() then 'sender' else 'recipient' end; end if;
  if s.id is null then raise exception 'This link is not valid.'; end if;
  if s.kind='ride' and me='recipient' then raise exception 'Only the passenger can call the driver.'; end if;
  if length(coalesce(sdp,''))>30000 then raise exception 'This call could not start.'; end if;
  if act='start' then
    if s.run_id is null or s.status not in('waiting','next','arrived') then raise exception 'You can call only during a delivery or ride.'; end if;
    if sdp is null then raise exception 'This call could not start.'; end if;
    if (select count(*) from public.dl_calls where stop_id=s.id and at>now()-interval '10 minutes')>=12 then raise exception 'Too many calls. Wait a few minutes.'; end if;
    dst:=case when me<>'rider' then 'rider' when s.kind='ride' or s.picked_at is null then 'sender' else 'recipient' end;
    if exists(select 1 from public.dl_calls where stop_id=s.id and ((state='ringing' and at>now()-interval '45 seconds') or (state='live' and live_at>now()-interval '1 minute' and answer is not null and frm<>me))) then raise exception 'The line is busy. Try again in a moment.'; end if;
    update public.dl_calls set state='missed',offer=null,answer=null,ended_at=now() where stop_id=s.id and state in('ringing','live');
    insert into public.dl_calls(stop_id,frm,dest,offer) values(s.id,me,dst,sdp) returning * into c; return jsonb_build_object('id',c.id);
  end if;
  select * into c from public.dl_calls where id=dl_call.call and stop_id=s.id and me in(frm,dest) for update; if not found then raise exception 'This call has ended.'; end if;
  if act='get' then return jsonb_build_object('state',case when c.state='ringing' and c.at<now()-interval '50 seconds' then 'missed' else c.state end,'offer',case when me=c.dest and c.state='ringing' then c.offer end,'answer',case when me=c.frm then c.answer end);
  elsif act='answer' then if c.state<>'ringing' or me<>c.dest or sdp is null then raise exception 'This call has ended.'; end if;
    update public.dl_calls set state='live',answer=sdp,live_at=now() where id=c.id;
  elsif act='end' then if c.state in('ringing','live') then
      update public.dl_calls set state=case when c.state='live' then 'ended' when me=c.frm then 'missed' else 'declined' end,offer=null,answer=null,ended_at=now() where id=c.id;
      n:=extract(epoch from now()-c.live_at)::int;
      perform dl_private.add(s,case when c.frm='rider' then 'rider' else 'customer' end,'event',case when c.state='live' then 'In-app call, '||case when n<60 then n||' seconds' else round(n/60.0)||' min' end else 'Missed in-app call from the '||case when c.frm='rider' then 'rider' when s.kind='ride' then 'passenger' else c.frm end end); end if;
  else raise exception 'Unknown action.'; end if;
  return '{"ok":true}';
end $f$;
do $m$ declare x record; d text; begin
  for x in select * from (values
    ('public.dl_rider(text,bigint,jsonb)'::regprocedure,1,$a$'today',(select$a$,$b$'call',(select jsonb_build_object('id',c.id,'stop',c.stop_id) from public.dl_calls c join public.dl_stops z on z.id=c.stop_id where z.run_id=r.id and c.dest='rider' and c.state='ringing' and c.at>now()-interval '45 seconds' order by c.at desc limit 1),'today',(select$b$),
    ('public.dl_customer(text,bigint)',2,$a$'mine',me,'kind',s.kind,$a$,$b$'mine',me,'kind',s.kind,'call',(select jsonb_build_object('id',c.id) from public.dl_calls c where c.stop_id=s.id and c.dest=case when me then 'sender' else 'recipient' end and c.state='ringing' and c.at>now()-interval '45 seconds' order by c.at desc limit 1),$b$),
    ('public.dl_customer_act(text,text,jsonb)',3,$a$else 'The sender cancelled this delivery' end); update public.dl_stops set status='cancelled',closed_at=now() where id=s.id;$a$,$b$else 'The sender cancelled this delivery' end||case when btrim(coalesce(d->>'body',''))<>'' then ': '||dl_private.words(d) else '' end); update public.dl_stops set status='cancelled',closed_at=now(),reason=left(btrim(coalesce(d->>'body','')),80) where id=s.id;$b$),
    ('public.dl_rider_act(text,uuid,text,jsonb)',4,$a$at_pickup=null,paid='{}'$a$,$b$at_pickup=null,paid='{}',reason=left(dl_private.words(d),80)$b$),
    ('public.dl_rider_accept(text,uuid)',5,$a$seen_rider=0 where$a$,$b$seen_rider=0,reason='' where$b$),
    ('public.dl_order(jsonb)',6,$a$The pickup point must be in Winneba or Swedru.$a$,$b$The pickup point is outside our area.$b$),
    ('public.dl_order(jsonb)',7,$a$The drop-off must be in Winneba or Swedru.$a$,$b$The drop-off is outside our area.$b$),
    ('public.dl_rider_act(text,uuid,text,jsonb)',8,$a$That spot is outside Winneba and Swedru.$a$,$b$That spot is outside our area.$b$)
  ) v(f,n,a,b) order by n loop
    d:=pg_get_functiondef(x.f); if length(d)-length(replace(d,x.a,''))<>length(x.a) then raise exception 'step % does not match',x.n; end if; execute replace(d,x.a,x.b);
  end loop; end $m$;
revoke all on function public.dl_call(text,text,text,uuid,uuid,text) from public; grant execute on function public.dl_call(text,text,text,uuid,uuid,text) to anon,authenticated;
