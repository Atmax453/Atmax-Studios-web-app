-- Email is required on the booking form and the WhatsApp number is optional.
-- bk_bookings.phone_key is the client's key: the WhatsApp number in digits, or the email address when there is no number.
create or replace function bk_private.contact(t text) returns text language sql immutable set search_path to '' as $f$
  select coalesce(bk_private.mail_ok(t),bk_private.phone_key(t)) $f$;
revoke all on function bk_private.contact(text) from public, anon, authenticated;

do $m$
declare x record; d text;
begin
  for x in select * from (values
    ('public.bk_request(jsonb)'::regprocedure, 1, $a$ph:=bk_private.phone_key(p->>'phone');$a$, $b$ph:=case when bk_private.txt(p->>'phone',30)='' then coalesce(bk_private.mail_ok(p->>'email'),'') else bk_private.phone_key(p->>'phone') end;$b$),
    ('public.bk_request(jsonb)', 2, $a$if ph !~ '^233\d{9}$|^[1-9]\d{9,14}$' then return bk_private.oops('Enter a full WhatsApp number, such as 024 000 0000.'); end if;$a$, $b$if bk_private.mail_ok(p->>'email') is null then return bk_private.oops('Enter your full email address, such as you@example.com.'); end if;$b$),
    ('public.bk_request(jsonb)', 3, $a$if bk_private.txt(p->>'email',250)<>'' and bk_private.mail_ok(p->>'email') is null then return bk_private.oops('Check your email address, or leave it empty.'); end if;$a$, $b$if bk_private.txt(p->>'phone',30)<>'' and ph !~ '^233\d{9}$|^[1-9]\d{9,14}$' then return bk_private.oops('Enter a full WhatsApp number, such as 024 000 0000, or leave it empty.'); end if;$b$),
    ('bk_private.mine(text,text)', 4, $a$x.phone_key=bk_private.phone_key(phone);$a$, $b$(x.phone_key=bk_private.contact(phone) or lower(x.data->>'email')=bk_private.mail_ok(phone));$b$),
    ('bk_private.mine(text,text)', 5, $a$No booking matches that number and phone. Check both and try again.$a$, $b$No booking matches those details. Check both and try again.$b$),
    ('public.bk_my_change(text,text,jsonb)', 6, $a$if bk_private.txt(change->>'email',250)<>'' and bk_private.mail_ok(change->>'email') is null then return bk_private.oops('Check your email address.')$a$, $b$if bk_private.mail_ok(change->>'email') is null then return bk_private.oops('Enter your full email address, such as you@example.com.')$b$),
    ('public.bk_my_change(text,text,jsonb)', 7, $a$update public.bk_bookings set data=d,version=version+1$a$, $b$if change ? 'email' and b.phone_key like '%@%' then
    insert into public.bk_clients(phone_key,note) select d->>'email',note from public.bk_clients where phone_key=b.phone_key on conflict do nothing;
    b.phone_key:=d->>'email';
  end if;
  update public.bk_bookings set data=d,phone_key=b.phone_key,version=version+1$b$),
    ('public.bk_staff_save(jsonb)', 8, $a$ph:=bk_private.phone_key(p->>'phone');$a$, $b$ph:=case when bk_private.txt(p->>'phone',30)='' then coalesce(bk_private.mail_ok(p->>'email'),'') else bk_private.phone_key(p->>'phone') end;$b$),
    ('public.bk_staff_save(jsonb)', 9, $a$or ph !~ '^\d{10,15}$' then return bk_private.oops('Check the name and phone number.'); end if;$a$, $b$or ph !~ '^\d{10,15}$|@' then return bk_private.oops('Check the name, and add an email address or a full phone number.'); end if;$b$),
    ('public.bk_staff_client(text,text)', 10, $a$if k !~ '^\d{8,15}$' then$a$, $b$if k !~ '^\d{8,15}$' and bk_private.mail_ok(k) is distinct from k then$b$),
    ('bk_private.card(bk_bookings)', 11, $a$t:=t||E'\nWhatsApp: +'||r.phone_key||' (https://wa.me/'||r.phone_key||')';$a$, $b$if r.phone_key not like '%@%' then t:=t||E'\nWhatsApp: +'||r.phone_key||' (https://wa.me/'||r.phone_key||')'; end if;$b$),
    ('bk_private.card_j(bk_bookings)', 12, $a$'phone',r.phone_key,$a$, $b$'phone',case when r.phone_key like '%@%' then '' else r.phone_key end,$b$),
    ('bk_private.on_booking()', 13, $a$Message them on WhatsApp to start.$a$, $b$Write to them to start.$b$)
  ) v(f,n,a,b) order by n loop
    d:=pg_get_functiondef(x.f);
    if (length(d)-length(replace(d,x.a,'')))<>length(x.a) then raise exception 'step % does not match', x.n; end if;
    execute replace(d,x.a,x.b);
  end loop;
end $m$;
