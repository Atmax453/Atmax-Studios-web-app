-- Delivery round 4: cash or MoMo. The rider confirms the money before the package is taken (sender pays) or before it is handed over (recipient pays).
alter table public.dl_accounts add momo_no text not null default '', add momo_net text not null default '', add momo_name text not null default '';
alter table public.dl_stops add pay_how jsonb not null default '{"pickup":"cash","door":"cash"}', add paid jsonb not null default '{}';
create function dl_private.owed(s public.dl_stops,e text) returns numeric language sql immutable set search_path to '' as $f$
  select case when e='pickup' then case when s.pay_by='sender' then s.fee else 0 end else coalesce(s.cash,0)+case when s.fee_paid then 0 else s.fee end end $f$;
create function public.dl_rider_momo(no text,net text,name text) returns jsonb language plpgsql security definer set search_path to '' as $f$
declare n text:=regexp_replace(coalesce(no,''),'\D','','g');
begin
  if n!~'^233\d{9}$' then raise exception 'Check the MoMo number. It should have 10 digits.'; end if;
  if net is null or net not in('MTN','Telecel','AT') then raise exception 'Choose the network.'; end if;
  if btrim(coalesce(dl_rider_momo.name,''))='' then raise exception 'Enter the name on the MoMo account.'; end if;
  update public.dl_accounts set momo_no=n,momo_net=net,momo_name=left(btrim(dl_rider_momo.name),60) where user_id=auth.uid() and rider_state is not null; if not found then raise exception 'Sign in as a rider first.'; end if;
  return '{"ok":true}';
end $f$;
do $m$ declare x record; d text; begin
  for x in select * from (values
    ('public.dl_order(jsonb)'::regprocedure,1,$a$fee,pay_by,fee_paid)$a$,$b$fee,pay_by,fee_paid,pay_how)$b$),
    ('public.dl_order(jsonb)',2,$a$coalesce(p->>'pay_by','')<>'recipient') returning$a$,$b$coalesce(p->>'pay_by','')<>'recipient',case when p->>'pay_how'='momo' then '{"pickup":"momo","door":"momo"}'::jsonb else '{"pickup":"cash","door":"cash"}'::jsonb end) returning$b$),
    ('public.dl_customer(text,bigint)',3,$a$'pay_by',s.pay_by,$a$,$b$'pay_by',s.pay_by,'pay_how',s.pay_how,'paid',s.paid,$b$),
    ('public.dl_customer(text,bigint)',4,$a$'now',now(),'mine',me,$a$,$b$'now',now(),'mine',me,'momo',case when s.status='arrived' or (me and s.pay_by='sender' and s.status='next' and s.at_pickup is not null and s.picked_at is null) then (select jsonb_build_object('no',momo_no,'net',momo_net,'name',momo_name) from public.dl_accounts where user_id=r.rider and momo_no<>'') end,$b$),
    ('public.dl_customer_act(text,text,jsonb)',5,$a$  if s.run_id is null then raise$a$,$b$  if act='how' then
    if d->>'how' is null or d->>'how' not in('cash','momo') or d->>'end' is null or d->>'end' not in('pickup','door') then raise exception 'Choose cash or MoMo.'; end if;
    if d->>'end'='pickup' and s.sender is distinct from auth.uid() then raise exception 'Only the sender can change this.'; end if;
    if s.paid ? (d->>'end') or s.status in('done','failed','cancelled') then raise exception 'This is already paid or closed.'; end if;
    update public.dl_stops set pay_how=pay_how||jsonb_build_object(d->>'end',d->>'how') where id=s.id; return '{"ok":true}';
  end if;
  if s.run_id is null then raise$b$),
    ('public.dl_rider(text,bigint,jsonb)',6,$a$'today',(select$a$,$b$'momo',(select jsonb_build_object('no',momo_no,'net',momo_net,'name',momo_name) from public.dl_accounts where user_id=r.rider and momo_no<>''),'today',(select$b$),
    ('public.dl_rider(text,bigint,jsonb)',7,$a$'pay_by',pay_by,$a$,$b$'pay_by',pay_by,'pay_how',pay_how,$b$),
    ('public.dl_rider_act(text,uuid,text,jsonb)',8,$a$  elsif act='release' then$a$,$b$  elsif act='paid' then
    declare e text:=case when s.picked_at is null then 'pickup' else 'door' end; begin
      if d->>'how' is null or d->>'how' not in('cash','momo') then raise exception 'Choose cash or MoMo.'; end if;
      if dl_private.owed(s,e)<=0 then raise exception 'There is nothing to collect here.'; end if;
      if (e='pickup' and s.at_pickup is null) or (e='door' and s.status<>'arrived') then raise exception 'Mark that you have arrived first.'; end if;
      if s.paid ? e then return '{"ok":true}'; end if;
      update public.dl_stops set paid=paid||jsonb_build_object(e,jsonb_build_object('how',d->>'how','amt',dl_private.owed(s,e),'at',now())) where id=s.id;
      perform dl_private.add(s,'rider','event','Rider confirmed GH₵'||trim_scale(dl_private.owed(s,e))||' received '||case when d->>'how'='momo' then 'by MoMo' else 'in cash' end||late,la,lo);
    end;
  elsif act='release' then$b$),
    ('public.dl_rider_act(text,uuid,text,jsonb)',9,$a$'Rider gave up this delivery: '||dl_private.words(d)$a$,$b$'Rider gave up this delivery: '||dl_private.words(d)||case when s.paid ? 'pickup' then '. Rider says the fee was given back' else '' end$b$),
    ('public.dl_rider_act(text,uuid,text,jsonb)',10,$a$accepted_at=null,at_pickup=null$a$,$b$accepted_at=null,at_pickup=null,paid='{}'$b$),
    ('public.dl_rider_act(text,uuid,text,jsonb)',11,$a$  if act='movepin' and$a$,$b$  if act='done' and dl_private.owed(s,'door')>0 and not s.paid ? 'door' then raise exception 'Confirm the payment first.'; end if;
  if act='movepin' and$b$),
    ('public.dl_rider_photo(text,uuid,text,jsonb)',12,$a$  if kind='delivery' and$a$,$b$  if kind='pickup' and s.picked_at is null and dl_private.owed(s,'pickup')>0 and not s.paid ? 'pickup' then raise exception 'Confirm the delivery fee first.'; end if;
  if kind='delivery' and$b$)
  ) v(f,n,a,b) order by n loop
    d:=pg_get_functiondef(x.f); if length(d)-length(replace(d,x.a,''))<>length(x.a) then raise exception 'step % does not match',x.n; end if; execute replace(d,x.a,x.b);
  end loop; end $m$;
revoke all on function dl_private.owed(public.dl_stops,text) from public,anon,authenticated;
revoke all on function public.dl_rider_momo(text,text,text) from public,anon;
grant execute on function public.dl_rider_momo(text,text,text) to authenticated;
