-- Quotes: staff send a price for a new request, the client accepts it on their booking page.
-- data->'qt' = {id, a: total sent, d: dates, n: what it covers, at: day sent, ok: day the client said yes}
create or replace function bk_private.total(d jsonb) returns numeric language sql stable set search_path to '' as $f$
  select round(n+case when coalesce(d->>'vat','')='true' then round(n*.15,2)+2*round(n*.025,2) else 0 end,2) from
    (select s-least(coalesce(bk_private.num(d->>'disc'),0),s) n from (select coalesce(sum(bk_private.num(l->>'a')),0) s from jsonb_array_elements(case when jsonb_typeof(d->'lines')='array' then d->'lines' else '[]' end) l) x) y $f$;
revoke all on function bk_private.total(jsonb) from public, anon, authenticated;

do $m$
declare x record; d text;
begin
  for x in select * from (values
    ('bk_private.state(bk_bookings)'::regprocedure, 1, $a$select jsonb_build_object('status',b.status,$a$, $b$select jsonb_build_object('status',b.status,'qt',coalesce(b.data->'qt'->>'id',''),$b$),
    ('bk_private.tell_changes(uuid)', 2, $a$elsif n->>'email'<>o->>'email' then$a$, $b$elsif n->>'status'='new' and n->>'qt'<>'' and n->>'qt' is distinct from o->>'qt' and not past then p:='{"t":"quote"}';
  elsif n->>'email'<>o->>'email' then$b$),
    ('public.bk_my_change(text,text,jsonb)', 3, $a$if change ? 'op' and tour$a$, $b$if change ? 'quote' then
    if b.status<>'new' or d->'qt'->>'id' is distinct from change->>'quote' or bk_private.total(d) is distinct from bk_private.num(d->'qt'->>'a') or (select string_agg(q0::text,',' order by q0) from unnest(b.days) q0) is distinct from d->'qt'->>'d'
      then return bk_private.oops('The price has changed. Please check it again.')||bk_private.client_view(b); end if;
    if d->'qt' ? 'ok' then return bk_private.client_view(b); end if;
    d:=jsonb_set(d,'{qt,ok}',to_jsonb(bk_private.today())); w:='quote accepted';
  end if;
  if change ? 'op' and tour$b$),
    ('public.bk_my_change(text,text,jsonb)', 4, $a$perform bk_private.log('client: '||w,b.ref,case$a$, $b$if change ? 'quote' then
    begin
      perform bk_private.alert('Price accepted: '||left(b.name,60)||', '||bk_private.nice(b.days[1]),E'They said yes to your price. Accept the booking now, and the invoice goes out by itself.\n\nPrice: GHS '||to_char(bk_private.total(d),'FM999,999,990.00')||E'\n\n'||bk_private.card(b),
        jsonb_build_object('t','yes','amt',to_char(bk_private.total(d),'FM999,999,990.00'),'b',jsonb_build_array(bk_private.card_j(b))));
      perform bk_private.tell(b,'{"t":"agreed"}');
    exception when others then raise warning 'quote email: %',sqlerrm; end;
  end if;
  perform bk_private.log('client: '||w,b.ref,case$b$)
  ) v(f,n,a,b) order by n loop
    d:=pg_get_functiondef(x.f);
    if (length(d)-length(replace(d,x.a,'')))<>length(x.a) then raise exception 'step % does not match', x.n; end if;
    execute replace(d,x.a,x.b);
  end loop;
end $m$;
