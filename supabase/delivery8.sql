-- Delivery round 8: waiting time, extra stops the driver agrees to, and ending a ride early at the same price.
alter table public.dl_settings add wait_free int not null default 5, add wait_rate numeric not null default 0.5; -- free minutes, then the price of each full minute after that
alter table public.dl_stops add via jsonb not null default '[]', add ask jsonb, add end_ask text check(end_ask in('passenger','driver','ended')), add wait_fee numeric not null default 0, add pick_m int;
-- full minutes after the free ones, one hour at most
create function dl_private.waited(since timestamptz) returns numeric language sql stable set search_path to '' as $f$
  select round(wait_rate*least(60,greatest(0,floor(extract(epoch from now()-since)/60)-wait_free)),2) from public.dl_settings $f$;
-- the stop the driver is going to, or standing at
create function dl_private.via_i(v jsonb) returns int language sql immutable set search_path to '' as $f$ select min(o)::int-1 from jsonb_array_elements(v) with ordinality x(e,o) where e->>'out' is null $f$;
do $m$ declare x record; d text; begin
  for x in select * from (values
    ('public.dl_rules()'::regprocedure,1,$a$jsonb_build_object('fee',(select fee_per_km from public.dl_settings),$a$,$b$jsonb_build_object('fee',(select fee_per_km from public.dl_settings),'wait_free',(select wait_free from public.dl_settings),'wait_rate',(select wait_rate from public.dl_settings),$b$),
    ('public.dl_customer(text,bigint)',2,$a$'reason',s.reason,$a$,$b$'reason',s.reason,'via',s.via,'ask',s.ask,'end_ask',s.end_ask,'wait_fee',s.wait_fee,'pick_m',s.pick_m,$b$),
    ('public.dl_customer_act(text,text,jsonb)',3,$a$  if s.run_id is null then raise exception 'You can chat once a rider accepts.'; end if;$a$,$b$  if act in('askstop','unask','skip','end','unend','endyes','endno') then
    if s.kind<>'ride' then raise exception 'This is only for rides.'; end if;
    if s.run_id is null or s.status not in('waiting','next') then raise exception 'This is possible only while a driver is on the trip.'; end if;
    if act='askstop' then declare la float8:=(d->>'lat')::float8; lo float8:=(d->>'lng')::float8; k numeric:=round((d->>'km')::numeric,1); far float8:=0; p record; a float8:=s.from_lat; b float8:=s.from_lng; f numeric; begin
      if jsonb_array_length(s.via)>=3 then raise exception 'A ride can have 3 extra stops at most.'; end if; if s.end_ask is not null then raise exception 'You are already ending this trip.'; end if;
      if la is null or lo is null or dl_private.area(la,lo) is null then raise exception 'That stop is outside our area.'; end if;
      if dl_private.metres(la,lo,s.lat,s.lng)<50 then raise exception 'That is already your destination.'; end if;
      for p in select (e->>'lat')::float8 y,(e->>'lng')::float8 x from jsonb_array_elements(s.via) with ordinality v(e,o) order by o loop far:=far+dl_private.metres(a,b,p.y,p.x); a:=p.y; b:=p.x; end loop;
      far:=far+dl_private.metres(a,b,la,lo)+dl_private.metres(la,lo,s.lat,s.lng);
      if k is null or k<s.km or k>80 or k*1000<far*0.8-200 then raise exception 'The distance does not look right. Choose the stop again.'; end if;
      f:=s.fee+dl_private.fee(k)-dl_private.fee(s.km);
      update public.dl_stops set ask=jsonb_build_object('n',dl_private.token(),'lat',la,'lng',lo,'place',left(coalesce(d->>'place',''),120),'km',k,'fee',f) where id=s.id;
      perform dl_private.add(s,'customer','event','Passenger asked for a stop at '||left(coalesce(d->>'place',''),120)||'. The price would be GH₵'||trim_scale(f)); end;
    elsif act='unask' then if s.ask is not null then update public.dl_stops set ask=null where id=s.id; perform dl_private.add(s,'customer','event','Passenger took back the extra stop'); end if;
    elsif act='skip' then declare i int:=dl_private.via_i(s.via); begin
      if i is null or s.via->i->>'at' is not null then raise exception 'There is no stop to skip.'; end if;
      update public.dl_stops set via=jsonb_set(via,array[i::text],(via->i)||jsonb_build_object('out',now(),'skip',true)) where id=s.id; perform dl_private.add(s,'customer','event','Passenger skipped the stop at '||(s.via->i->>'place')||'. The price stays the same'); end;
    elsif s.picked_at is null then raise exception 'The trip has not started. You can cancel it.';
    elsif act='end' then if s.end_ask is distinct from 'passenger' then update public.dl_stops set end_ask='passenger',ask=null where id=s.id; perform dl_private.add(s,'customer','event','Passenger asked to end the trip here and pay the full GH₵'||trim_scale(s.fee)); end if;
    elsif act='unend' then if s.end_ask='passenger' then update public.dl_stops set end_ask=null where id=s.id; perform dl_private.add(s,'customer','event','Passenger wants to continue the trip'); end if;
    elsif s.end_ask is distinct from 'driver' then raise exception 'The driver is no longer asking to end the trip.';
    elsif act='endno' then update public.dl_stops set end_ask=null where id=s.id; perform dl_private.add(s,'customer','event','Passenger did not agree to end the trip');
    else update public.dl_stops set end_ask='ended',ask=null,status='arrived',arrived_at=now(),arrived_m=(select dl_private.metres(lat,lng,s.lat,s.lng) from public.dl_runs where id=s.run_id) where id=s.id; perform dl_private.add(s,'customer','event','Passenger agreed to end the trip here and pay GH₵'||trim_scale(s.fee));
    end if;
    return '{"ok":true}';
  end if;
  if s.run_id is null then raise exception 'You can chat once a rider accepts.'; end if;$b$),
    ('public.dl_rider_act(text,uuid,text,jsonb)',4,$a$set at_pickup=now(),status='next' where$a$,$b$set at_pickup=coalesce(at_pickup,now()),pick_m=coalesce(pick_m,m),status='next' where$b$),
    ('public.dl_rider_act(text,uuid,text,jsonb)',5,$a$    update public.dl_stops set picked_at=now(),code_ok=true where id=s.id; perform dl_private.add(s,'rider','event','Trip started. The passenger''s code was correct',la,lo);$a$,$b$    declare w numeric:=case when s.pick_m<=150 then dl_private.waited(s.at_pickup) else 0 end; begin
      update public.dl_stops set picked_at=now(),code_ok=true,wait_fee=wait_fee+w,fee=fee+w where id=s.id;
      perform dl_private.add(s,'rider','event','Trip started. The passenger''s code was correct'||case when w>0 then '. Waiting at pickup: GH₵'||trim_scale(w) else '' end,la,lo); end;
  elsif act in('stopyes','stopno','via','viago','askend','unend','endhere') then
    if s.kind<>'ride' or s.status not in('waiting','next') then raise exception 'This is not possible now.'; end if;
    declare i int:=dl_private.via_i(s.via); w numeric:=0; begin
      if act in('stopyes','stopno') then
        if s.ask is null or s.ask->>'n' is distinct from d->>'n' then raise exception 'The passenger changed this request. Look at it again.'; end if;
        if act='stopno' then update public.dl_stops set ask=null where id=s.id; perform dl_private.add(s,'rider','event','Driver did not agree to the stop at '||(s.ask->>'place'));
        else update public.dl_stops set via=via||jsonb_build_array(jsonb_build_object('lat',s.ask->'lat','lng',s.ask->'lng','place',s.ask->'place')),km=(s.ask->>'km')::numeric,fee=(s.ask->>'fee')::numeric,ask=null where id=s.id;
          perform dl_private.add(s,'rider','event','Driver agreed to the stop at '||(s.ask->>'place')||'. The price is now GH₵'||trim_scale((s.ask->>'fee')::numeric)); end if;
      elsif s.picked_at is null then raise exception 'Start the trip first.';
      elsif act='via' then
        if i is null or s.via->i->>'at' is not null then return '{"ok":true}'; end if; if la is null then raise exception 'Turn on location to mark arrival.'; end if;
        m:=dl_private.metres(la,lo,(s.via->i->>'lat')::float8,(s.via->i->>'lng')::float8); if m>60+least(ac,60) and d->>'sure' is null then return jsonb_build_object('ok',false,'far',m); end if;
        update public.dl_stops set via=jsonb_set(via,array[i::text],(via->i)||jsonb_build_object('at',now(),'m',m)) where id=s.id;
        perform dl_private.add(s,'rider','event','At the stop '||(s.via->i->>'place')||', '||dl_private.far(m)||' from the pin'||late,la,lo);
      elsif act='viago' then
        if i is null or s.via->i->>'at' is null then return '{"ok":true}'; end if;
        if late='' and (s.via->i->>'m')::int<=150 then w:=dl_private.waited((s.via->i->>'at')::timestamptz); end if;
        update public.dl_stops set via=jsonb_set(via,array[i::text],(via->i)||jsonb_build_object('out',now())),wait_fee=wait_fee+w,fee=fee+w where id=s.id;
        perform dl_private.add(s,'rider','event','Left the stop '||(s.via->i->>'place')||case when w>0 then '. Waiting: GH₵'||trim_scale(w) else '' end||late,la,lo);
      elsif act='askend' then if s.end_ask is null then update public.dl_stops set end_ask='driver' where id=s.id; perform dl_private.add(s,'rider','event','Driver asked to end the trip here',la,lo); end if;
      elsif act='unend' then if s.end_ask='driver' then update public.dl_stops set end_ask=null where id=s.id; perform dl_private.add(s,'rider','event','Driver is continuing the trip',la,lo); end if;
      else if s.end_ask is distinct from 'passenger' then raise exception 'The passenger has not agreed to end the trip here.'; end if;
        update public.dl_stops set end_ask='ended',status='arrived',arrived_at=now(),arrived_m=m where id=s.id; perform dl_private.add(s,'rider','event','Trip ended early, '||dl_private.far(m)||' from the destination. The price stays GH₵'||trim_scale(s.fee)||late,la,lo);
      end if; end;$b$),
    ('public.dl_rider_act(text,uuid,text,jsonb)',6,$a$  if act='movepin' and dl_private.area(la,lo) is null$a$,$b$  if s.kind='ride' and act in('arrived','movepin') and s.status<>'arrived' and dl_private.via_i(s.via) is not null then raise exception 'There is still a stop to make first.'; end if;
  if s.kind='ride' and act='movepin' and coalesce(m,9999)>300 then raise exception 'Ask the passenger to agree to end the trip here.'; end if;
  if act='movepin' and dl_private.area(la,lo) is null$b$),
    ('public.dl_rider_act(text,uuid,text,jsonb)',7,$a$accepted_at=null,at_pickup=null,$a$,$b$accepted_at=null,at_pickup=null,pick_m=null,ask=null,$b$),
    ('public.dl_rider(text,bigint,jsonb)',8,$a$'to',place,'item',item,$a$,$b$'to',place,'via',(select coalesce(jsonb_agg(e->>'place' order by o),'[]') from jsonb_array_elements(via) with ordinality v(e,o)),'item',item,$b$)
  ) v(f,n,a,b) order by n loop
    d:=pg_get_functiondef(x.f); if length(d)-length(replace(d,x.a,''))<>length(x.a) then raise exception 'step % does not match',x.n; end if; execute replace(d,x.a,x.b);
  end loop; end $m$;
revoke all on function dl_private.waited(timestamptz),dl_private.via_i(jsonb) from public,anon,authenticated;
