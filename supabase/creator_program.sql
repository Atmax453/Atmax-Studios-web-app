-- Creator Program: open roles, applications, and film money released in five parts.
create schema if not exists cr_private;
revoke all on schema cr_private from public, anon, authenticated;

create table if not exists public.open_roles(
  id bigint generated always as identity primary key, user_id uuid not null references auth.users(id) on delete cascade,
  film text not null, role text not null, type text not null check(type in('Cast','Crew','Writing')),
  place text not null, duration text not null, pay numeric not null default 0 check(pay>=0), ends date not null, about text not null,
  status text not null default 'pending' check(status in('pending','open','closed','refused')), note text, created_at timestamptz not null default now());
create table if not exists public.role_applications(
  id bigint generated always as identity primary key, role_id bigint not null references public.open_roles(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade, name text not null, phone text not null, town text not null, links text, why text not null,
  status text not null default 'new' check(status in('new','shortlisted','accepted','declined')), created_at timestamptz not null default now(), unique(role_id,user_id));
create index if not exists role_applications_user on public.role_applications(user_id);
create index if not exists open_roles_user on public.open_roles(user_id);
create table if not exists public.film_funds(
  title_id bigint primary key references public.titles(id) on delete cascade, stage int not null default 0 check(stage between 0 and 5),
  stopped boolean not null default false, updated_at timestamptz not null default now());
create table if not exists public.film_fund_log(
  id bigint generated always as identity primary key, title_id bigint not null references public.titles(id) on delete cascade,
  action text not null, stage int not null, note text, by_user uuid, created_at timestamptz not null default now());
create index if not exists film_fund_log_title on public.film_fund_log(title_id);
create table if not exists public.fund_moves(
  donation_id bigint primary key references public.donations(id) on delete cascade, from_title bigint not null, choice text check(choice in('keep','move')),
  to_title bigint, gross numeric not null default 0, amount numeric not null default 0, asked_at timestamptz not null default now(), chosen_at timestamptz);
create index if not exists fund_moves_from on public.fund_moves(from_title);
create index if not exists fund_moves_to on public.fund_moves(to_title);

do $$ declare t text; begin foreach t in array array['open_roles','role_applications','film_funds','film_fund_log','fund_moves'] loop
  execute format('alter table public.%I enable row level security',t);
  execute format('revoke all on public.%I from public,anon,authenticated',t);
  execute format('grant all on public.%I to service_role',t);
end loop; end $$;

-- 20, 30, 20, 20, 10 per cent. This is the running total.
create or replace function cr_private.pct(s int) returns numeric language sql immutable set search_path='' as $$ select (array[0,20,50,70,90,100])[s+1]::numeric/100 $$;
create or replace function cr_private.released(p bigint) returns numeric language sql stable set search_path='' as $$
  select coalesce((select cr_private.pct(f.stage) from public.film_funds f where f.title_id=p),
    case when (select t.in_production from public.titles t where t.id=p) then 0 else 1 end) $$;
create or replace function cr_private.raised(p bigint) returns numeric language sql stable set search_path='' as $$
  select coalesce((select sum(d.amount) from public.donations d where d.title_id=p and d.status='success'),0)
   -coalesce((select sum(m.gross) from public.fund_moves m where m.from_title=p and m.choice='move'),0)
   +coalesce((select sum(m.amount) from public.fund_moves m where m.to_title=p and m.choice='move'),0) $$;
create or replace function cr_private.fee(p bigint) returns numeric language sql stable set search_path='' as $$
  select coalesce((select f.house_pct from public.film_finance f where f.title_id=p),20) $$;
create or replace function cr_private.mail(p_to text,p_subject text,p_body text,p_link text,p_label text) returns void language plpgsql set search_path='' as $$
begin
  if p_to is null or position('@' in p_to)=0 then return; end if;
  insert into public.email_queue(kind,to_email,payload,status) values('note',p_to,jsonb_build_object('subject',p_subject,'body',p_body,'link',p_link,'label',p_label),'note');
  perform net.http_post(url:='https://xzeahvkmvrdpxcfsgwqh.supabase.co/functions/v1/send_notes',headers:=jsonb_build_object('Content-Type','application/json','x-notify-key',(select decrypted_secret from vault.decrypted_secrets where name='notify_key')),body:='{}'::jsonb);
exception when others then null; end $$;
create or replace function cr_private.email_of(u uuid) returns text language sql stable set search_path='' as $$ select email::text from auth.users where id=u $$;
create or replace function cr_private.clean(v text,n int) returns text language sql immutable set search_path='' as $$ select left(btrim(regexp_replace(coalesce(v,''),'[ \t]+',' ','g')),n) $$;

-- what may be paid to the filmmaker out of donations, right now
create or replace function public.film_donations_payable(p_title bigint) returns numeric language sql stable security definer set search_path='' as $$
  select round(coalesce((select sum(least(coalesce(d.owner_amount,0)*r.x, coalesce(d.owner_amount,0)-coalesce(m.amount,0)))
     from public.donations d left join public.fund_moves m on m.donation_id=d.id and m.choice='move' where d.title_id=p_title and d.status='success'),0)
   +coalesce((select sum(m.amount)*r.x from public.fund_moves m where m.to_title=p_title and m.choice='move'),0),2)
  from (select cr_private.released(p_title) x) r $$;
revoke all on function public.film_donations_payable(bigint) from public,anon,authenticated;
grant execute on function public.film_donations_payable(bigint) to service_role;

-- a film marked "still in production" starts at part 0, so nothing can leave by accident
create or replace function public.trg_film_fund() returns trigger language plpgsql security definer set search_path='' as $$
begin
  if new.in_production then insert into public.film_funds(title_id) values(new.id) on conflict do nothing;
  elsif tg_op='UPDATE' and old.in_production and not exists(select 1 from public.donations where title_id=new.id and status='success')
    and not exists(select 1 from public.fund_moves where to_title=new.id) then delete from public.film_funds where title_id=new.id and stage=0; end if;
  return new; end $$;
revoke all on function public.trg_film_fund() from public,anon,authenticated;
drop trigger if exists film_fund on public.titles;
create trigger film_fund after insert or update of in_production on public.titles for each row execute function public.trg_film_fund();
insert into public.film_funds(title_id) select id from public.titles where in_production on conflict do nothing;

create or replace function public.film_funding(p_title bigint) returns jsonb language sql stable security definer set search_path='' as $$
  select jsonb_build_object('raised',cr_private.raised(p_title),
   'donors',(select count(*) from public.donations where title_id=p_title and status='success'),
   'eps',(select count(*) from public.donations where title_id=p_title and status='success' and ep),
   'fee',case when t.in_production then cr_private.fee(p_title) end,
   'stage',(select stage from public.film_funds where title_id=p_title))
  from public.titles t where t.id=p_title and t.status is distinct from 'draft' $$;

create or replace function public.cr_films() returns jsonb language sql stable security definer set search_path='' as $$
  select coalesce(jsonb_agg(jsonb_build_object('id',t.id,'title',t.title,'genre',t.genre,'runtime',t.runtime,'about',t.description,'poster',t.poster_url,
    'goal',t.fund_goal,'raised',cr_private.raised(t.id),'fee',cr_private.fee(t.id),'stage',coalesce(f.stage,0),'ep_price',t.ep_price,
    'ep_left',case when coalesce(t.ep_price,0)>0 then greatest(0,coalesce(t.ep_slots,0)-(select count(*) from public.donations d where d.title_id=t.id and d.ep and d.status='success')) else 0 end,
    'min',greatest(1,coalesce(nullif(regexp_replace(coalesce(s.data->>'donMin',''),'[^0-9.]','','g'),'')::numeric,5))) order by t.id desc),'[]')
  from public.titles t left join public.film_funds f on f.title_id=t.id cross join (select data from public.settings where id=1) s
  where t.in_production and t.status is distinct from 'draft' and t.donate_on is distinct from false and not coalesce(f.stopped,false)
   and (t.publish_at is null or t.publish_at<=now()) and (t.row_id is null or exists(select 1 from public.rows r where r.id=t.row_id and r.active))
   and s.data->>'donate' is distinct from 'false' $$;

create or replace function public.cr_roles() returns jsonb language sql stable security definer set search_path='' as $$
  select coalesce(jsonb_agg(jsonb_build_object('id',id,'film',film,'role',role,'type',type,'place',place,'time',duration,'pay',pay,'end',ends,'about',about) order by created_at desc),'[]')
  from public.open_roles where status='open' and ends>=current_date $$;

create or replace function public.cr_role_post(j jsonb) returns jsonb language plpgsql security definer set search_path='' as $$
declare u uuid:=auth.uid(); f text:=cr_private.clean(j->>'film',80); r text:=cr_private.clean(j->>'role',60); p text:=cr_private.clean(j->>'place',60);
 d text:=cr_private.clean(j->>'time',40); a text:=cr_private.clean(j->>'about',1200); y numeric; e date; n bigint;
begin
  if u is null or not public.is_active() then return jsonb_build_object('error','Sign in to post a role.'); end if;
  if length(f)<2 or length(r)<2 or length(p)<2 or length(d)<1 then return jsonb_build_object('error','Fill in the film, the role, the place and how long.'); end if;
  if length(a)<20 then return jsonb_build_object('error','Say a little more about what the person will do.'); end if;
  if coalesce(j->>'type','') not in('Cast','Crew','Writing') then return jsonb_build_object('error','Choose the type of role.'); end if;
  if coalesce(j->>'pay','0') !~ '^\d{1,7}(\.\d{1,2})?$' then return jsonb_build_object('error','Enter the pay as a number.'); end if;
  y:=coalesce(j->>'pay','0')::numeric;
  begin e:=(j->>'end')::date; exception when others then e:=null; end;
  if e is null or e<current_date or e>current_date+180 then return jsonb_build_object('error','Choose a last day in the next 6 months.'); end if;
  perform pg_advisory_xact_lock(hashtext('cr_post'||u));
  if (select count(*) from public.open_roles where user_id=u and status in('pending','open') and ends>=current_date)>=10 then return jsonb_build_object('error','You already have 10 roles open. Close one first.'); end if;
  insert into public.open_roles(user_id,film,role,type,place,duration,pay,ends,about) values(u,f,r,j->>'type',p,d,y,e,a) returning id into n;
  perform cr_private.mail('atmaxstudios@gmail.com','New role to check: '||r,r||' for '||f||' is waiting for you to check. People cannot see it until you approve it.','https://atmaxstudios.com/admin/creators/','Check the role');
  return jsonb_build_object('ok',true,'id',n); end $$;

create or replace function public.cr_role_apply(p_role bigint,j jsonb) returns jsonb language plpgsql security definer set search_path='' as $$
declare u uuid:=auth.uid(); o public.open_roles; n text:=cr_private.clean(j->>'name',80); ph text:=cr_private.clean(j->>'phone',24); w text:=cr_private.clean(j->>'town',80); y text:=cr_private.clean(j->>'why',1200);
begin
  if u is null or not public.is_active() then return jsonb_build_object('error','Sign in to apply.'); end if;
  select * into o from public.open_roles where id=p_role and status='open' and ends>=current_date;
  if not found then return jsonb_build_object('error','This role is closed.'); end if;
  if o.user_id=u then return jsonb_build_object('error','You posted this role.'); end if;
  if length(n)<2 or length(w)<2 then return jsonb_build_object('error','Enter your name and where you live.'); end if;
  if ph !~ '^\+?[0-9 ()-]{9,20}$' then return jsonb_build_object('error','Check your phone number.'); end if;
  if length(y)<20 then return jsonb_build_object('error','Say a little more about why you are right for this role.'); end if;
  if j->>'age' is distinct from 'true' then return jsonb_build_object('error','Tick the box about your age.'); end if;
  perform pg_advisory_xact_lock(hashtext('cr_apply'||u));
  if (select count(*) from public.role_applications where user_id=u and created_at>now()-interval '1 day')>=20 then return jsonb_build_object('error','You have applied for 20 roles today. Try again tomorrow.'); end if;
  insert into public.role_applications(role_id,user_id,name,phone,town,links,why) values(o.id,u,n,ph,w,nullif(cr_private.clean(j->>'links',300),''),y) on conflict do nothing;
  if not found then return jsonb_build_object('error','You already applied for this role.'); end if;
  perform cr_private.mail(cr_private.email_of(o.user_id),'New application: '||o.role,n||' applied for '||o.role||' in '||o.film||'. Read the application and reply on ATMAX STUDIOS.','https://atmaxstudios.com/filmmakers/roles/#mine','Read the application');
  return jsonb_build_object('ok',true); end $$;

create or replace function public.cr_mine() returns jsonb language plpgsql security definer set search_path='' as $$
declare u uuid:=auth.uid(); begin
  if u is null then return jsonb_build_object('error','Sign in first.'); end if;
  return jsonb_build_object(
   'roles',(select coalesce(jsonb_agg(jsonb_build_object('id',o.id,'film',o.film,'role',o.role,'status',case when o.status='open' and o.ends<current_date then 'closed' else o.status end,'note',o.note,'end',o.ends,
      'apps',(select coalesce(jsonb_agg(jsonb_build_object('id',a.id,'name',a.name,'phone',a.phone,'town',a.town,'links',a.links,'why',a.why,'status',a.status,'at',a.created_at) order by a.created_at),'[]') from public.role_applications a where a.role_id=o.id)) order by o.created_at desc),'[]') from public.open_roles o where o.user_id=u),
   'apps',(select coalesce(jsonb_agg(jsonb_build_object('id',a.id,'role_id',o.id,'role',o.role,'film',o.film,'status',a.status,'at',a.created_at) order by a.created_at desc),'[]') from public.role_applications a join public.open_roles o on o.id=a.role_id where a.user_id=u),
   'admin',public.is_admin()); end $$;

create or replace function public.cr_role_close(p_role bigint) returns jsonb language plpgsql security definer set search_path='' as $$
begin update public.open_roles set status='closed' where id=p_role and user_id=auth.uid() and status in('pending','open');
  return case when found then jsonb_build_object('ok',true) else jsonb_build_object('error','Role not found.') end; end $$;

create or replace function public.cr_app_status(p_app bigint,p_status text) returns jsonb language plpgsql security definer set search_path='' as $$
declare x record; begin
  if p_status not in('shortlisted','accepted','declined') then return jsonb_build_object('error','Unknown answer.'); end if;
  select a.id,a.status,a.user_id,o.role,o.film into x from public.role_applications a join public.open_roles o on o.id=a.role_id where a.id=p_app and (o.user_id=auth.uid() or public.is_admin()) for update of a;
  if not found then return jsonb_build_object('error','Application not found.'); end if;
  if x.status=p_status then return jsonb_build_object('ok',true); end if;
  update public.role_applications set status=p_status where id=p_app;
  perform cr_private.mail(cr_private.email_of(x.user_id),case p_status when 'declined' then 'About your application: ' when 'accepted' then 'You were chosen: ' else 'You are on the shortlist: ' end||x.role,
   case p_status when 'declined' then 'Thank you for applying for '||x.role||' in '||x.film||'. The film team chose someone else this time. More roles are open on ATMAX STUDIOS.'
    when 'accepted' then 'The team for '||x.film||' chose you for '||x.role||'. They will contact you on the phone number you gave. Agree your pay, dates and duties in writing before you start. Never pay anyone to get a role.'
    else 'The team for '||x.film||' put you on the shortlist for '||x.role||'. They may contact you on the phone number you gave. Never pay anyone to get a role or an audition.' end,
   'https://atmaxstudios.com/filmmakers/roles/','See Open Roles');
  return jsonb_build_object('ok',true); end $$;

create or replace function public.cr_app_withdraw(p_app bigint) returns jsonb language plpgsql security definer set search_path='' as $$
begin delete from public.role_applications where id=p_app and user_id=auth.uid();
  return case when found then jsonb_build_object('ok',true) else jsonb_build_object('error','Application not found.') end; end $$;

create or replace function public.cr_my_funding() returns jsonb language sql stable security definer set search_path='' as $$
  select coalesce(jsonb_agg(jsonb_build_object('id',d.id,'title_id',d.title_id,'title',t.title,'amount',d.amount,'choice',m.choice,
    'can_move',round(coalesce(d.owner_amount,0)*(1-cr_private.released(d.title_id)),2),'to',(select title from public.titles where id=m.to_title),'waiting',m.choice is null and f.stopped) order by d.id desc),'[]')
  from public.fund_moves m join public.donations d on d.id=m.donation_id join public.titles t on t.id=d.title_id left join public.film_funds f on f.title_id=d.title_id where d.user_id=auth.uid() $$;

create or replace function public.cr_fund_choose(p_donation bigint,p_choice text,p_to bigint default null) returns jsonb language plpgsql security definer set search_path='' as $$
declare d public.donations; r numeric; ttl text; begin
  if p_choice not in('keep','move') then return jsonb_build_object('error','Choose one of the two.'); end if;
  select * into d from public.donations where id=p_donation and user_id=auth.uid();
  if not found then return jsonb_build_object('error','Funding not found.'); end if;
  perform 1 from public.film_funds where title_id=d.title_id and stopped for update;
  if not found then return jsonb_build_object('error','This film is running again, so there is nothing to choose.'); end if;
  perform 1 from public.fund_moves where donation_id=d.id and choice is null for update;
  if not found then return jsonb_build_object('error','You already made your choice.'); end if;
  if p_choice='keep' then update public.fund_moves set choice='keep',chosen_at=now() where donation_id=d.id; return jsonb_build_object('ok',true); end if;
  if p_to is null or p_to=d.title_id or not exists(select 1 from jsonb_array_elements(public.cr_films()) x where (x->>'id')::bigint=p_to) then return jsonb_build_object('error','Choose a film that is open for funding.'); end if;
  r:=cr_private.released(d.title_id);
  if round(coalesce(d.owner_amount,0)*(1-r),2)<=0 then return jsonb_build_object('error','All of this money has already been used on the film.'); end if;
  update public.fund_moves set choice='move',to_title=p_to,gross=round(d.amount*(1-r),2),amount=round(coalesce(d.owner_amount,0)*(1-r),2),chosen_at=now() where donation_id=d.id;
  select title into ttl from public.titles where id=p_to;
  return jsonb_build_object('ok',true,'to',ttl); end $$;

-- ---------- admin ----------
create or replace function public.cr_admin_load() returns jsonb language plpgsql security definer set search_path='' as $$
begin
  if not public.is_admin() then return jsonb_build_object('error','Admins only.'); end if;
  delete from public.role_applications a using public.open_roles o where o.id=a.role_id and o.ends<current_date-180;
  return jsonb_build_object(
   'roles',(select coalesce(jsonb_agg(to_jsonb(o)||jsonb_build_object('email',cr_private.email_of(o.user_id),'apps',(select count(*) from public.role_applications a where a.role_id=o.id)) order by (o.status='pending') desc,o.created_at desc),'[]') from public.open_roles o),
   'payable',(select coalesce(jsonb_object_agg(t.id,public.film_donations_payable(t.id)),'{}') from public.titles t),
   'funds',(select coalesce(jsonb_agg(jsonb_build_object('id',t.id,'title',t.title,'goal',t.fund_goal,'raised',cr_private.raised(t.id),'fee',cr_private.fee(t.id),'stage',f.stage,'stopped',f.stopped,
      'payable',public.film_donations_payable(t.id),
      'log',(select coalesce(jsonb_agg(jsonb_build_object('a',l.action,'s',l.stage,'n',l.note,'at',l.created_at) order by l.id desc),'[]') from public.film_fund_log l where l.title_id=t.id),
      'eps',(select coalesce(jsonb_agg(jsonb_build_object('name',d.credit_name,'email',d.email,'amount',d.amount,'asked',m.asked_at,'choice',m.choice,'to',(select title from public.titles where id=m.to_title)) order by d.id),'[]') from public.donations d left join public.fund_moves m on m.donation_id=d.id where d.title_id=t.id and d.ep and d.status='success')) order by t.id desc),'[]')
     from public.film_funds f join public.titles t on t.id=f.title_id)); end $$;

create or replace function public.cr_admin_role(p_role bigint,p_status text,p_note text default null) returns jsonb language plpgsql security definer set search_path='' as $$
declare o public.open_roles; begin
  if not public.is_admin() then return jsonb_build_object('error','Admins only.'); end if;
  if p_status not in('open','refused','closed') then return jsonb_build_object('error','Unknown answer.'); end if;
  update public.open_roles set status=p_status,note=nullif(cr_private.clean(p_note,300),'') where id=p_role returning * into o;
  if not found then return jsonb_build_object('error','Role not found.'); end if;
  if p_status in('open','refused') then perform cr_private.mail(cr_private.email_of(o.user_id),case p_status when 'open' then 'Your role is live: ' else 'Your role was not approved: ' end||o.role,
    case p_status when 'open' then o.role||' for '||o.film||' is now on Open Roles. We email you when someone applies.' else 'We did not approve '||o.role||' for '||o.film||'.'||coalesce(' Reason: '||o.note,'')||' You can post it again after fixing this.' end,
    'https://atmaxstudios.com/filmmakers/roles/#mine','See your roles'); end if;
  return jsonb_build_object('ok',true); end $$;

create or replace function public.cr_admin_release(p_title bigint,p_stage int,p_note text) returns jsonb language plpgsql security definer set search_path='' as $$
declare f public.film_funds; g numeric; n text:=cr_private.clean(p_note,1000); begin
  if not public.is_admin() then return jsonb_build_object('error','Admins only.'); end if;
  select * into f from public.film_funds where title_id=p_title for update;
  if not found then return jsonb_build_object('error','This film is not open for funding.'); end if;
  if f.stopped then return jsonb_build_object('error','This film is flagged as stopped. Clear the flag first.'); end if;
  if p_stage is distinct from f.stage+1 or p_stage>5 then return jsonb_build_object('error','Release the parts in order.'); end if;
  if length(n)<10 then return jsonb_build_object('error','Write what you checked before releasing this part.'); end if;
  if p_stage=1 then select fund_goal into g from public.titles where id=p_title;
    if coalesce(g,0)<=0 then return jsonb_build_object('error','Set the funding goal first, in Films, Edit.'); end if;
    if cr_private.raised(p_title)<g then return jsonb_build_object('error','The funding goal has not been reached yet.'); end if; end if;
  update public.film_funds set stage=p_stage,updated_at=now() where title_id=p_title;
  insert into public.film_fund_log(title_id,action,stage,note,by_user) values(p_title,'released',p_stage,n,auth.uid());
  return jsonb_build_object('ok',true); end $$;

create or replace function public.cr_admin_stop(p_title bigint,p_stop boolean,p_note text) returns jsonb language plpgsql security definer set search_path='' as $$
declare f public.film_funds; t text; x record; k int:=0; n text:=cr_private.clean(p_note,1000); begin
  if not public.is_admin() then return jsonb_build_object('error','Admins only.'); end if;
  select * into f from public.film_funds where title_id=p_title for update;
  if not found then return jsonb_build_object('error','This film is not open for funding.'); end if;
  if f.stopped=p_stop then return jsonb_build_object('error','Already done.'); end if;
  if length(n)<10 then return jsonb_build_object('error','Write the reason.'); end if;
  select title into t from public.titles where id=p_title;
  update public.film_funds set stopped=p_stop,updated_at=now() where title_id=p_title;
  update public.titles set donate_on=not p_stop where id=p_title;
  insert into public.film_fund_log(title_id,action,stage,note,by_user) values(p_title,case when p_stop then 'stopped' else 'running again' end,f.stage,n,auth.uid());
  if p_stop then
    for x in select d.id,coalesce(nullif(d.email,''),cr_private.email_of(d.user_id)) e from public.donations d where d.title_id=p_title and d.ep and d.status='success' loop
      insert into public.fund_moves(donation_id,from_title) values(x.id,p_title) on conflict(donation_id) do update set asked_at=now(),choice=null,chosen_at=null where public.fund_moves.choice='keep';
      if exists(select 1 from public.fund_moves where donation_id=x.id and choice is null) then k:=k+1;
        perform cr_private.mail(x.e,'Your funding for '||t||': please choose','Work on '||t||' has stopped and we have not received an explanation. You are an Executive Producer on it, so you decide. You can move the part of your funding that has not been released to a different film, or keep it with '||t||'.','https://atmaxstudios.com/filmmakers/fund/#mine','Make your choice'); end if;
    end loop;
  else delete from public.fund_moves where from_title=p_title and choice is null; end if;
  return jsonb_build_object('ok',true,'emailed',k); end $$;

do $$ declare f record; begin
  for f in select p.oid::regprocedure s,p.proname n from pg_proc p where p.pronamespace='public'::regnamespace and p.proname like 'cr\_%' loop
    execute 'revoke all on function '||f.s||' from public,anon,authenticated';
    execute 'grant execute on function '||f.s||' to authenticated,service_role'||case when f.n in('cr_films','cr_roles') then ',anon' else '' end;
  end loop; end $$;
revoke all on all functions in schema cr_private from public,anon,authenticated;
