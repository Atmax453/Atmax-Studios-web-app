-- ===== booking_alert_emails =====
-- Emails to the owner about bookings. If anything here fails, the booking itself is still saved.
create or replace function bk_private.card(r public.bk_bookings) returns text language plpgsql stable security definer set search_path='' as $$
declare d jsonb:=r.data; t text; s text; m jsonb:=d->'meet'->(r.days[1]::text);
begin
  t:='Client: '||r.name||case when coalesce(d->>'org','')<>'' then ' ('||(d->>'org')||')' else '' end;
  if coalesce(d->>'home','')<>'' then t:=t||E'\nFrom: '||(d->>'home'); end if;
  t:=t||E'\nWhatsApp: +'||r.phone_key||' (https://wa.me/'||r.phone_key||')';
  select string_agg(l->>'t',', ') into s from jsonb_array_elements(case when jsonb_typeof(d->'lines')='array' then d->'lines' else '[]' end) l where coalesce(l->>'t','')<>'';
  t:=t||E'\nService: '||coalesce(s,bk_private.svc(d->>'pk')->>'name','');
  select string_agg(bk_private.nice(x),', ' order by x) into s from (select x from unnest(r.days) x order by x limit 14) q;
  t:=t||E'\nDate: '||coalesce(s,'')||case when cardinality(r.days)>14 then ' and more' else '' end;
  if coalesce(m->>'t','')<>'' then t:=t||E'\nTime: '||(m->>'t'); end if;
  if coalesce(d->>'place','')<>'' then t:=t||E'\nPlace: '||(d->>'place'); end if;
  if coalesce(d->>'people','') not in ('','0') then t:=t||E'\nPeople: '||(d->>'people')||case when coalesce(d->>'who','')<>'' then ', '||lower(d->>'who') else '' end; end if;
  select string_agg(distinct z,', ') into s from jsonb_array_elements(case when jsonb_typeof(d->'legs')='array' then d->'legs' else '[]' end) l, jsonb_array_elements_text(case when jsonb_typeof(l->'stops')='array' then l->'stops' else '[]' end) z;
  if s is not null then t:=t||E'\nStops: '||replace(s,'/',': '); end if;
  if d->>'travel'='quote' then t:=t||E'\nTravel: they want your price for team transport'; end if;
  if coalesce(d->>'note','')<>'' then t:=t||E'\nNote: '||left(d->>'note',600); end if;
  return t||E'\nBooking number: '||r.ref;
end $$;

create or replace function bk_private.alert(p_subject text, p_body text) returns void language plpgsql security definer set search_path='' as $$
declare e text;
begin
  for e in select distinct lower(btrim(email)) from public.bk_staff where active and role='owner' and email like '%@%' loop
    perform cr_private.mail(e,p_subject,p_body,'https://atmaxstudios.com/book/admin/#bookings','Open bookings');
  end loop;
end $$;

create or replace function bk_private.on_booking() returns trigger language plpgsql security definer set search_path='' as $$
begin
  begin
    if new.source='client' then
      perform bk_private.alert('New booking: '||left(new.name,60)||', '||bk_private.nice(new.days[1]), E'Someone has booked and is waiting for your answer.\n\n'||bk_private.card(new));
    end if;
  exception when others then null; end;
  return null;
end $$;

create or replace function bk_private.on_booking_change() returns trigger language plpgsql security definer set search_path='' as $$
declare w text:='';
begin
  begin
    if new.updated_by is not null or new.version=old.version then return null; end if;   -- only changes made by the client
    if new.data->'meet' is distinct from old.data->'meet' or new.data->'place' is distinct from old.data->'place' then w:=w||E'\nThey changed the meeting time or place.'; end if;
    if new.data->'op' is distinct from old.data->'op' or new.data->'opName' is distinct from old.data->'opName' then w:=w||E'\nThey told you about their tour operator'||case when coalesce(new.data->>'opName','')<>'' then ': '||(new.data->>'opName') else '' end||'.'; end if;
    if new.data->'lines' is distinct from old.data->'lines' then w:=w||E'\nThey said yes to your travel price.';
    elsif new.data->'travel' is distinct from old.data->'travel' then w:=w||E'\nThey said they will arrange the team''s transport themselves.'; end if;
    if w='' then return null; end if;
    -- several small changes in a row send one email, not many
    if exists(select 1 from public.email_queue where kind='note' and payload->>'subject'='Booking changed: '||new.ref and created_at>now()-interval '5 minutes') then return null; end if;
    perform bk_private.alert('Booking changed: '||new.ref, ltrim(w,E'\n')||E'\n\nOpen the booking to see the latest details.\n\n'||bk_private.card(new));
  exception when others then null; end;
  return null;
end $$;

create or replace function bk_private.on_booking_pay() returns trigger language plpgsql security definer set search_path='' as $$
declare r public.bk_bookings;
begin
  begin
    if new.ok or new.created_by is not null then return null; end if;   -- only payments the client reports
    select * into r from public.bk_bookings where id=new.booking_id;
    perform bk_private.alert('Check your MoMo: '||left(r.name,60)||' says they paid GHS '||to_char(new.amt,'FM999,999,990.00'),
      E'This is what the client says. Check your MoMo first, then confirm it in your bookings.\n\nAmount: GHS '||to_char(new.amt,'FM999,999,990.00')||E'\nTransaction ID: '||coalesce(new.code,'')||E'\n\n'||bk_private.card(r));
  exception when others then null; end;
  return null;
end $$;

revoke all on function bk_private.card(public.bk_bookings), bk_private.alert(text,text), bk_private.on_booking(), bk_private.on_booking_change(), bk_private.on_booking_pay() from public, anon, authenticated;
create or replace trigger bk_alert_new after insert on public.bk_bookings for each row execute function bk_private.on_booking();
create or replace trigger bk_alert_change after update on public.bk_bookings for each row execute function bk_private.on_booking_change();
create or replace trigger bk_alert_pay after insert on public.bk_payments for each row execute function bk_private.on_booking_pay();

-- ===== booking_alert_layout =====
-- The same booking details, in parts, so the email can lay them out nicely. The plain text version stays as it was.
create or replace function bk_private.card_j(r public.bk_bookings) returns jsonb language sql stable security definer set search_path='' as $$
  select jsonb_build_object('ref',r.ref,'name',r.name,'org',coalesce(r.data->>'org',''),'home',coalesce(r.data->>'home',''),'phone',r.phone_key,
    'service',coalesce(k->>'name','Booking'),'cat',coalesce(k->>'cat','other'),'kind',coalesce(r.data->>'kind',''),
    'days',(select jsonb_agg(x order by x) from unnest(r.days) x),'time',coalesce(r.data->'meet'->(r.days[1]::text)->>'t',''),'place',coalesce(r.data->>'place',''),
    'people',coalesce(nullif(r.data->>'people','0'),''),'who',coalesce(r.data->>'who',''),
    'stops',(select coalesce(jsonb_agg(z),'[]') from jsonb_array_elements(case when jsonb_typeof(r.data->'legs')='array' then r.data->'legs' else '[]' end) l, jsonb_array_elements_text(case when jsonb_typeof(l->'stops')='array' then l->'stops' else '[]' end) z),
    'quote',r.data->>'travel'='quote','note',left(coalesce(r.data->>'note',''),600))
  from (select bk_private.svc(r.data->>'pk') k) q
$$;
drop function if exists bk_private.alert(text,text);
create or replace function bk_private.alert(p_subject text, p_body text, p_data jsonb default null) returns void language plpgsql security definer set search_path='' as $$
declare e text; n int:=0;
begin
  for e in select distinct lower(btrim(email)) from public.bk_staff where active and role='owner' and email like '%@%' loop
    insert into public.email_queue(kind,to_email,payload,status) values('note',e,jsonb_build_object('subject',p_subject,'body',p_body,'link','https://atmaxstudios.com/book/admin/#bookings','label','Open bookings','data',p_data),'note');
    n:=n+1;
  end loop;
  if n>0 then
    perform net.http_post(url:='https://xzeahvkmvrdpxcfsgwqh.supabase.co/functions/v1/send_notes',headers:=jsonb_build_object('Content-Type','application/json','x-notify-key',(select decrypted_secret from vault.decrypted_secrets where name='notify_key')),body:='{}'::jsonb);
  end if;
end $$;
create or replace function bk_private.on_booking() returns trigger language plpgsql security definer set search_path='' as $$
begin
  begin
    if new.source='client' then
      perform bk_private.alert('New booking: '||left(new.name,60)||', '||bk_private.nice(new.days[1]), E'Someone has booked and is waiting for your answer.\n\n'||bk_private.card(new), jsonb_build_object('t','new','b',jsonb_build_array(bk_private.card_j(new))));
    end if;
  exception when others then null; end;
  return null;
end $$;
create or replace function bk_private.on_booking_change() returns trigger language plpgsql security definer set search_path='' as $$
declare w text[]:='{}';
begin
  begin
    if new.updated_by is not null or new.version=old.version then return null; end if;   -- only changes made by the client
    if new.data->'meet' is distinct from old.data->'meet' or new.data->'place' is distinct from old.data->'place' then w:=w||'They changed the meeting time or place.'::text; end if;
    if new.data->'op' is distinct from old.data->'op' or new.data->'opName' is distinct from old.data->'opName' then w:=w||('They told you about their tour operator'||case when coalesce(new.data->>'opName','')<>'' then ': '||(new.data->>'opName') else '' end||'.')::text; end if;
    if new.data->'lines' is distinct from old.data->'lines' then w:=w||'They said yes to your travel price.'::text;
    elsif new.data->'travel' is distinct from old.data->'travel' then w:=w||'They will arrange the team''s transport themselves.'::text; end if;
    if cardinality(w)=0 then return null; end if;
    if exists(select 1 from public.email_queue where kind='note' and payload->>'subject'='Booking changed: '||new.ref and created_at>now()-interval '5 minutes') then return null; end if;
    perform bk_private.alert('Booking changed: '||new.ref, array_to_string(w,E'\n')||E'\n\nOpen the booking to see the latest details.\n\n'||bk_private.card(new), jsonb_build_object('t','change','changes',to_jsonb(w),'b',jsonb_build_array(bk_private.card_j(new))));
  exception when others then null; end;
  return null;
end $$;
create or replace function bk_private.on_booking_pay() returns trigger language plpgsql security definer set search_path='' as $$
declare r public.bk_bookings; a text;
begin
  begin
    if new.ok or new.created_by is not null then return null; end if;   -- only payments the client reports
    select * into r from public.bk_bookings where id=new.booking_id; a:=to_char(new.amt,'FM999,999,990.00');
    perform bk_private.alert('Check your MoMo: '||left(r.name,60)||' says they paid GHS '||a,
      E'This is what the client says. Check your MoMo first, then confirm it in your bookings.\n\nAmount: GHS '||a||E'\nTransaction ID: '||coalesce(new.code,'')||E'\n\n'||bk_private.card(r),
      jsonb_build_object('t','pay','amt',a,'code',coalesce(new.code,''),'b',jsonb_build_array(bk_private.card_j(r))));
  exception when others then null; end;
  return null;
end $$;
revoke all on function bk_private.card_j(public.bk_bookings), bk_private.alert(text,text,jsonb), bk_private.on_booking(), bk_private.on_booking_change(), bk_private.on_booking_pay() from public, anon, authenticated;

-- ===== client_booking_emails =====
create extension if not exists pg_cron;

create or replace function bk_private.mail_ok(t text) returns text language sql immutable set search_path='' as $$
  select case when x ~ '^[^\s@<>"'',;:\\()]{1,64}@[a-z0-9.-]{1,180}\.[a-z]{2,24}$' then x end from (select lower(btrim(coalesce(t,''))) x) q $$;

-- what the client was last told about, and what is waiting to be told
create table if not exists bk_private.notice(
  booking_id uuid primary key references public.bk_bookings(id) on delete cascade,
  seen jsonb not null default '{}', due timestamptz, sent jsonb not null default '{}');
revoke all on bk_private.notice from public, anon, authenticated;

create or replace function bk_private.state(b public.bk_bookings) returns jsonb language sql stable security definer set search_path='' as $$
  select jsonb_build_object('status',b.status,'email',coalesce(bk_private.mail_ok(b.data->>'email'),''),'days',to_jsonb(b.days),
    'meet',coalesce(b.data->'meet','{}'),'place',coalesce(b.data->>'place',''),
    'lines',(select coalesce(jsonb_agg(jsonb_build_array(l->>'t',coalesce(l->>'a','0'))),'[]') from jsonb_array_elements(case when jsonb_typeof(b.data->'lines')='array' then b.data->'lines' else '[]' end) l),
    'disc',coalesce(b.data->>'disc','0'),'vat',coalesce(b.data->>'vat','false'),'done',coalesce(b.data->>'done','false')='true',
    'rej',coalesce(nullif(b.data->'rej','null'),'{}'),'tq',coalesce(nullif(b.data->'tq','null'),'{}'),
    'oks',(select coalesce(jsonb_agg(id order by id),'[]') from public.bk_payments where booking_id=b.id and ok and void_at is null)) $$;

create or replace function bk_private.ping_mail() returns void language sql security definer set search_path='' as $$
  select net.http_post(url:='https://xzeahvkmvrdpxcfsgwqh.supabase.co/functions/v1/send_notes',headers:=jsonb_build_object('Content-Type','application/json','x-notify-key',(select decrypted_secret from vault.decrypted_secrets where name='notify_key')),body:='{}'::jsonb) $$;

-- puts one client email in the queue. The email itself is written by send_notes from the booking as it is at that moment
create or replace function bk_private.tell(b public.bk_bookings, p jsonb) returns void language plpgsql security definer set search_path='' as $$
declare e text:=bk_private.mail_ok(b.data->>'email');
begin
  if e is null then return; end if;
  insert into public.email_queue(kind,to_email,payload,status) values('note',e,jsonb_build_object('subject','Your booking '||b.ref,'bk',p||jsonb_build_object('id',b.id)),'note');
  insert into bk_private.notice(booking_id,seen,sent) values(b.id,bk_private.state(b),jsonb_build_object(p->>'t',now())) on conflict(booking_id) do update set sent=bk_private.notice.sent||jsonb_build_object(p->>'t',now());
  perform bk_private.ping_mail();
end $$;

-- compares the booking with what the client last heard, and sends one email about it
create or replace function bk_private.tell_changes(i uuid) returns void language plpgsql security definer set search_path='' as $$
declare b public.bk_bookings; o jsonb; n jsonb; w text[]:='{}'; a numeric; p jsonb; past boolean;
begin
  select * into b from public.bk_bookings where id=i; if not found then return; end if;
  select seen into o from bk_private.notice where booking_id=i for update; n:=bk_private.state(b);
  update bk_private.notice set seen=n,due=null where booking_id=i;
  if n->>'email'='' then return; end if;
  past:=b.days[cardinality(b.days)]<bk_private.today();
  if n->>'status'<>o->>'status' then
    if n->>'status'='accepted' then p:='{"t":"accepted"}'; elsif n->>'status' in ('declined','cancelled') and not past then p:=jsonb_build_object('t',n->>'status'); end if;
  elsif n->>'email'<>o->>'email' then
    p:=case n->>'status' when 'new' then '{"t":"got"}'::jsonb when 'accepted' then '{"t":"copy"}'::jsonb end;
  elsif n->>'status'='accepted' then
    select sum(amt) into a from public.bk_payments where booking_id=i and ok and void_at is null and not (o->'oks' ? id);
    if n->'lines'<>o->'lines' or n->'disc'<>o->'disc' or n->'vat'<>o->'vat' then w:=w||'The price or services have changed.'::text; end if;
    if n->'days'<>o->'days' then w:=w||'The date has changed.'::text; end if;
    if n->'meet'<>o->'meet' or n->'place'<>o->'place' then w:=w||'The place or time has changed.'::text; end if;
    if a>0 then p:=jsonb_build_object('t','paid','amt',to_char(a,'FM999,999,990.00'));
    elsif a<0 then p:=jsonb_build_object('t','refund','amt',to_char(-a,'FM999,999,990.00'));
    elsif n->'done'='true' and o->'done'<>'true' then p:='{"t":"delivered"}';
    elsif n->'rej'<>o->'rej' and n->'rej'<>'{}' then p:='{"t":"notfound"}';
    elsif cardinality(w)>0 and not past then p:=jsonb_build_object('t','updated','changes',to_jsonb(w));
    elsif n->'tq'<>o->'tq' and n->'tq'<>'{}' and not past then p:='{"t":"travel"}'; end if;
  end if;
  if p is not null then perform bk_private.tell(b,p); end if;
end $$;

-- every minute: send what has settled, try failed emails again, and in the daytime send reminders
create or replace function bk_private.mail_tick() returns void language plpgsql security definer set search_path='' as $$
declare r record; b public.bk_bookings; h int:=extract(hour from now() at time zone 'UTC');
begin
  for r in select booking_id from bk_private.notice where due<=now() order by due limit 20 loop
    begin perform bk_private.tell_changes(r.booking_id); exception when others then update bk_private.notice set due=null where booking_id=r.booking_id; raise warning 'booking email: %',sqlerrm; end;
  end loop;
  if exists(select 1 from public.email_queue where kind='note' and status='note' and attempts between 1 and 4 and created_at<now()-interval '3 minutes') and extract(minute from now())::int%10=0 then perform bk_private.ping_mail(); end if;
  if h between 8 and 17 then
    for b in select x.* from public.bk_bookings x join bk_private.notice z on z.booking_id=x.id where x.status='accepted' and bk_private.mail_ok(x.data->>'email') is not null
        and x.days[1] between bk_private.today()+1 and bk_private.today()+2 and z.sent->>'soon' is null and z.due is null
        and coalesce((z.sent->>'accepted')::timestamptz,'epoch')<now()-interval '18 hours' limit 10 loop
      perform bk_private.tell(b,'{"t":"soon"}');
    end loop;
    for b in select x.* from public.bk_bookings x join bk_private.notice z on z.booking_id=x.id where x.status='accepted' and bk_private.mail_ok(x.data->>'email') is not null
        and x.days[1]>bk_private.today()+2 and z.sent->>'due' is null and z.due is null and (z.sent->>'accepted')::timestamptz<now()-interval '2 days'
        and not exists(select 1 from public.bk_payments y where y.booking_id=x.id and y.void_at is null) limit 10 loop
      perform bk_private.tell(b,'{"t":"due"}');
    end loop;
  end if;
end $$;

-- a new or changed booking waits two minutes, so an undone tap or several quick edits become one correct email or none
create or replace function bk_private.watch() returns trigger language plpgsql security definer set search_path='' as $$
declare s jsonb;
begin
  begin
    if tg_op='INSERT' then
      s:=bk_private.state(new);
      if new.source='client' then insert into bk_private.notice(booking_id,seen) values(new.id,s) on conflict do nothing; perform bk_private.tell(new,'{"t":"got"}');
      else insert into bk_private.notice(booking_id,seen,due) values(new.id,s||'{"status":"","oks":[]}',now()+interval '2 minutes') on conflict do nothing; end if;
      return null;
    end if;
    if new.version=old.version then return null; end if;
    s:=bk_private.state(old);
    insert into bk_private.notice(booking_id,seen) values(new.id,s) on conflict do nothing;
    if new.updated_by is null then   -- the client moved the place or time themselves, so they do not need an email about it
      s:=bk_private.state(new); update bk_private.notice set seen=seen||jsonb_build_object('meet',s->'meet','place',s->'place') where booking_id=new.id;
    end if;
    update bk_private.notice set due=now()+case when new.updated_by is null then interval '0' else interval '2 minutes' end where booking_id=new.id;
    if new.days<>old.days then update bk_private.notice set sent=sent-'soon' where booking_id=new.id; end if;
  exception when others then raise warning 'booking email: %',sqlerrm; end;
  return null;
end $$;
drop trigger if exists bk_client_mail on public.bk_bookings;
create trigger bk_client_mail after insert or update on public.bk_bookings for each row execute function bk_private.watch();

-- the client says they paid: tell them we are checking
create or replace function bk_private.watch_pay() returns trigger language plpgsql security definer set search_path='' as $$
declare b public.bk_bookings;
begin
  begin
    if not new.ok and new.created_by is null then select * into b from public.bk_bookings where id=new.booking_id;
      perform bk_private.tell(b,jsonb_build_object('t','checking','amt',to_char(new.amt,'FM999,999,990.00'),'code',coalesce(new.code,''))); end if;
  exception when others then raise warning 'booking email: %',sqlerrm; end;
  return null;
end $$;
drop trigger if exists bk_client_pay on public.bk_payments;
create trigger bk_client_pay after insert on public.bk_payments for each row execute function bk_private.watch_pay();

-- everything send_notes needs to write a client email. Only the server can call it
create or replace function public.bk_mail_data(i uuid) returns jsonb language sql stable security definer set search_path='' as $$
  select jsonb_build_object('b',(b.data-'rej'-'tq')||jsonb_strip_nulls(jsonb_build_object('rej',b.data->'rej','tq',b.data->'tq'))||jsonb_build_object('ref',b.ref,'status',b.status,'pays',bk_private.pays(b.id)),
    'pub',bk_private.cfg(),'momo',(select data->>'momo' from public.bk_settings where id='private'),'momoName',(select data->>'momoName' from public.bk_settings where id='private'))
  from public.bk_bookings b where b.id=i $$;
revoke all on function public.bk_mail_data(uuid) from public, anon, authenticated;
grant execute on function public.bk_mail_data(uuid) to service_role;

-- the "Email the invoice now" button
create or replace function public.bk_staff_mail(r text) returns jsonb language plpgsql security definer set search_path='' as $$
declare b public.bk_bookings; k text;
begin
  if not bk_private.is_staff() then return bk_private.oops('Please sign in again.'); end if;
  select * into b from public.bk_bookings where ref=upper(btrim(r)); if not found then return bk_private.oops('No booking has that number.'); end if;
  if bk_private.mail_ok(b.data->>'email') is null then return bk_private.oops('Add the client''s email first, in Clients.'); end if;
  if b.status<>'accepted' then return bk_private.oops('Accept the booking first.'); end if;
  k:='copy '||b.ref; if bk_private.tries('copy',k,2)>=1 then return bk_private.oops('It was just sent. Wait two minutes before sending it again.'); end if;
  perform bk_private.note_try('copy',k); perform bk_private.tell(b,'{"t":"copy"}'); perform bk_private.log('invoice emailed',b.ref,'{}');
  return jsonb_build_object('ok',true,'to',bk_private.mail_ok(b.data->>'email'));
end $$;
revoke all on function public.bk_staff_mail(text) from public, anon; grant execute on function public.bk_staff_mail(text) to authenticated;

-- small additions to the existing booking functions
do $do$
declare d text;
  procedure_missing constant text:='booking function has changed, nothing was edited';
begin
  d:=pg_get_functiondef('public.bk_request(jsonb)'::regprocedure);
  if position('c-email' in d)>0 or position('  k:=bk_private.svc(p->>''pk'');' in d)=0 or position('''home'',bk_private.txt(p->>''home'',60),' in d)=0 then raise exception '%',procedure_missing; end if;
  d:=replace(d,'  k:=bk_private.svc(p->>''pk'');','  if bk_private.txt(p->>''email'',250)<>'''' and bk_private.mail_ok(p->>''email'') is null then return bk_private.oops(''Check your email address, or leave it empty.''); end if;'||chr(10)||'  k:=bk_private.svc(p->>''pk'');');
  d:=replace(d,'''home'',bk_private.txt(p->>''home'',60),','''home'',bk_private.txt(p->>''home'',60),''email'',coalesce(bk_private.mail_ok(p->>''email''),''''),');
  execute d;
  d:=pg_get_functiondef('public.bk_my_change(text,text,jsonb)'::regprocedure);
  if position('  if w is null then return' in d)=0 then raise exception '%',procedure_missing; end if;
  d:=replace(d,'  if w is null then return','  if change ? ''email'' then
    if bk_private.txt(change->>''email'',250)<>'''' and bk_private.mail_ok(change->>''email'') is null then return bk_private.oops(''Check your email address.'')||bk_private.client_view(b); end if;
    if bk_private.tries(''mail'',b.ref,60)>=4 then return bk_private.oops(''You changed your email several times. Please wait an hour.'')||bk_private.client_view(b); end if;
    perform bk_private.note_try(''mail'',b.ref); d:=d||jsonb_build_object(''email'',coalesce(bk_private.mail_ok(change->>''email''),'''')); w:=coalesce(w,''email''); end if;'||chr(10)||'  if w is null then return');
  execute d;
  d:=pg_get_functiondef('public.bk_staff_save(jsonb)'::regprocedure);
  if position('  np:=coalesce((k->>''p'')::boolean,b.need_p,false);' in d)=0 then raise exception '%',procedure_missing; end if;
  d:=replace(d,'  np:=coalesce((k->>''p'')::boolean,b.need_p,false);','  if bk_private.txt(p->>''email'',250)<>'''' and bk_private.mail_ok(p->>''email'') is null then return bk_private.oops(''Check the email address.''); end if;'||chr(10)||'  np:=coalesce((k->>''p'')::boolean,b.need_p,false);');
  execute d;
  d:=pg_get_functiondef('public.bk_forget(text)'::regprocedure);
  if position('array[''org'',' in d)=0 or position('  if not exists(select 1 from public.bk_bookings where phone_key=b.phone_key)' in d)=0 then raise exception '%',procedure_missing; end if;
  d:=replace(d,'array[''org'',','array[''email'',''org'',');
  d:=replace(d,'  if not exists(select 1 from public.bk_bookings where phone_key=b.phone_key)','  delete from public.email_queue where payload->''bk''->>''id''=b.id::text or payload->''data''->''b''->0->>''ref''=b.ref;'||chr(10)||'  if not exists(select 1 from public.bk_bookings where phone_key=b.phone_key)');
  execute d;
  d:=pg_get_functiondef('bk_private.card_j(public.bk_bookings)'::regprocedure);
  d:=replace(d,'''phone'',r.phone_key,','''phone'',r.phone_key,''email'',coalesce(r.data->>''email'',''''),'); execute d;
  d:=pg_get_functiondef('bk_private.card(public.bk_bookings)'::regprocedure);
  d:=replace(d,'  select string_agg(l->>''t'','', '')','  if coalesce(d->>''email'','''')<>'''' then t:=t||E''\nEmail: ''||(d->>''email''); end if;'||chr(10)||'  select string_agg(l->>''t'','', '')'); execute d;
end $do$;

insert into bk_private.notice(booking_id,seen) select id,bk_private.state(b) from public.bk_bookings b on conflict do nothing;
revoke all on function bk_private.mail_ok(text), bk_private.state(public.bk_bookings), bk_private.ping_mail(), bk_private.tell(public.bk_bookings,jsonb), bk_private.tell_changes(uuid), bk_private.mail_tick(), bk_private.watch(), bk_private.watch_pay() from public, anon, authenticated;

-- ===== quote_request_alerts =====
-- a service without a price is a quote request. Tours keep the normal booking wording
create or replace function bk_private.is_ask(r public.bk_bookings) returns boolean language sql stable security definer set search_path='' as $$
  select coalesce(bk_private.svc(r.data->>'pk')->>'cat','other')<>'tour' and exists(select 1 from jsonb_array_elements(case when jsonb_typeof(r.data->'lines')='array' then r.data->'lines' else '[]' end) l where l ? 'm' and coalesce(bk_private.num(l->>'a'),0)<=0) $$;
revoke all on function bk_private.is_ask(public.bk_bookings) from public, anon, authenticated;
do $do$ declare d text; begin
  d:=pg_get_functiondef('bk_private.card_j(public.bk_bookings)'::regprocedure);
  if position('''ref'',r.ref,' in d)=0 then raise exception 'card_j has changed'; end if;
  execute replace(d,'''ref'',r.ref,','''ref'',r.ref,''ask'',bk_private.is_ask(r),');
  d:=pg_get_functiondef('bk_private.on_booking()'::regprocedure);
  if position('''New booking: ''||' in d)=0 or position('E''Someone has booked and is waiting for your answer.\n\n''' in d)=0 then raise exception 'on_booking has changed'; end if;
  d:=replace(d,'''New booking: ''||','case when bk_private.is_ask(new) then ''Quote request: '' else ''New booking: '' end||');
  execute replace(d,'E''Someone has booked and is waiting for your answer.\n\n''','case when bk_private.is_ask(new) then E''Someone is asking for a price. Message them on WhatsApp to start.\n\n'' else E''Someone has booked and is waiting for your answer.\n\n'' end');
end $do$;