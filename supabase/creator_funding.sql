-- ===== creator_film_funding =====
-- Creators apply to raise money for a film. Steps: draft, sent, (changes), approved, signed, live, or refused.
create table if not exists public.film_apps(
  id bigint generated always as identity primary key, user_id uuid references auth.users(id) on delete set null,
  status text not null default 'draft' check(status in('draft','sent','changes','approved','signed','live','refused')),
  pub jsonb not null default '{}', priv jsonb not null default '{}', terms jsonb not null default '{}', note text,
  signed_name text, signed_at timestamptz, signed_text text, id_checked_at timestamptz,
  title_id bigint references public.titles(id) on delete set null,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now(), sent_at timestamptz, by_admin uuid);
create index if not exists film_apps_user on public.film_apps(user_id);
create index if not exists film_apps_title on public.film_apps(title_id);
-- what the public sees about a film that is raising money. Copied here only when ATMAX opens the film
create table if not exists public.film_pitch(title_id bigint primary key references public.titles(id) on delete cascade, pub jsonb not null, opened_at timestamptz not null default now());
do $$ declare t text; begin foreach t in array array['film_apps','film_pitch'] loop
  execute format('alter table public.%I enable row level security',t); execute format('revoke all on public.%I from public,anon,authenticated',t); execute format('grant all on public.%I to service_role',t);
end loop; end $$;

create or replace function cr_private.numr(v text,mx numeric) returns numeric language sql immutable set search_path='' as $$
  select case when btrim(coalesce(v,'')) ~ '^\d{1,9}(\.\d{1,2})?$' and btrim(v)::numeric<=mx then btrim(v)::numeric end $$;
create or replace function cr_private.dt(v text) returns text language plpgsql immutable set search_path='' as $$
begin if coalesce(v,'') !~ '^\d{4}-\d\d-\d\d$' then return null; end if; return (v::date)::text; exception when others then return null; end $$;
create or replace function cr_private.para(v text,n int) returns text language sql immutable set search_path='' as $$
  select left(btrim(regexp_replace(regexp_replace(regexp_replace(coalesce(v,''),'\r','','g'),'[ \t]+',' ','g'),'\n{3,}',E'\n\n','g')),n) $$;
-- a file counts only if it sits in this person's own folder for this film
create or replace function cr_private.own_file(v text,u uuid,i bigint) returns text language sql immutable set search_path='' as $$
  select case when v ~ ('^'||u::text||'/'||i::text||'/[a-z0-9-]{3,80}\.(jpg|jpeg|png|webp|pdf)$') then v end $$;

-- keeps only known fields, at a sensible length. Drafts may be incomplete
create or replace function cr_private.app_clean(j jsonb,u uuid,i bigint,out pub jsonb,out priv jsonb) language plpgsql immutable set search_path='' as $$
declare arr jsonb;
begin
  arr:=case when jsonb_typeof(j->'team')='array' then j->'team' else '[]' end;
  pub:=jsonb_build_object(
    'title',cr_private.clean(j->>'title',80),'kind',case when j->>'kind' in('Short film','Feature film','Series','Documentary') then j->>'kind' else '' end,
    'genre',cr_private.clean(j->>'genre',60),'minutes',floor(cr_private.numr(j->>'minutes',900)),'lang',cr_private.clean(j->>'lang',80),'place',cr_private.clean(j->>'place',80),
    'pitch',cr_private.clean(replace(coalesce(j->>'pitch',''),E'\n',' '),160),'story',cr_private.para(j->>'story',2200),'why',cr_private.para(j->>'why',1200),'who',cr_private.para(j->>'who',400),
    'poster',cr_private.own_file(j->>'poster',u,i),'banner',cr_private.own_file(j->>'banner',u,i),
    'stills',(select coalesce(jsonb_agg(f order by o),'[]') from (select cr_private.own_file(x,u,i) f,o from jsonb_array_elements_text(case when jsonb_typeof(j->'stills')='array' then j->'stills' else '[]' end) with ordinality z(x,o) limit 8) q where f is not null),
    'video',case when j->>'video' ~* '^https://(www\.|m\.)?(youtube\.com/(watch\?v=|shorts/|embed/)|youtu\.be/|vimeo\.com/|player\.vimeo\.com/video/)[\w?=&./-]{5,120}$' then btrim(j->>'video') else '' end,
    'team',(select coalesce(jsonb_agg(jsonb_build_object('n',cr_private.clean(x->>'n',60),'r',cr_private.clean(x->>'r',40),'b',cr_private.clean(x->>'b',240)) order by o),'[]') from (select x,o from jsonb_array_elements(arr) with ordinality z(x,o) limit 15) q where cr_private.clean(x->>'n',60)<>''),
    'give',cr_private.para(j->>'give',700),'start',cr_private.dt(j->>'start'),'end',cr_private.dt(j->>'end'),'done',cr_private.dt(j->>'done'),'risk',cr_private.para(j->>'risk',900));
  priv:=jsonb_build_object(
    'budget',(select coalesce(jsonb_agg(jsonb_build_object('k',k,'a',a) order by o),'[]') from (select k,o,cr_private.numr(j->'budget'->>k,50000000) a from unnest(array['Story and script','Actors','Crew','Camera, light and sound equipment','Places to film','Travel, food and rooms','Costumes, make-up and props','Editing, sound and music','Posters, festivals and launch','Emergency money','Other']) with ordinality z(k,o)) q where a>0),
    'budget_file',cr_private.own_file(j->>'budget_file',u,i),'have',coalesce(cr_private.numr(j->>'have',50000000),0),'have_note',cr_private.clean(j->>'have_note',300),'have_file',cr_private.own_file(j->>'have_file',u,i),
    'goal',cr_private.numr(j->>'goal',50000000),'ep_slots',least(100,coalesce(floor(cr_private.numr(j->>'ep_slots',100)),0)),'ep_price',cr_private.numr(j->>'ep_price',100000),
    'rights',case when j->>'rights' in('mine','permission','free') then j->>'rights' else '' end,'rights_note',cr_private.para(j->>'rights_note',500),'rights_file',cr_private.own_file(j->>'rights_file',u,i),
    'name',cr_private.clean(j->>'name',80),'phone',cr_private.clean(j->>'phone',24),'town',cr_private.clean(j->>'town',80),'links',cr_private.para(j->>'links',500),
    'ok_team',j->>'ok_team'='true','ok_true',j->>'ok_true'='true');
end $$;
create or replace function cr_private.budget_total(p jsonb) returns numeric language sql immutable set search_path='' as $$ select coalesce(sum((x->>'a')::numeric),0) from jsonb_array_elements(coalesce(p->'budget','[]')) x $$;

-- everything still missing, with the step it belongs to. The page shows this list and sending needs it empty
create or replace function cr_private.app_missing(a public.film_apps) returns jsonb language plpgsql stable set search_path='' as $$
declare p jsonb:=a.pub; v jsonb:=a.priv; o jsonb:='[]'; t numeric:=cr_private.budget_total(a.priv); g numeric:=(a.priv->>'goal')::numeric; h numeric:=coalesce((a.priv->>'have')::numeric,0);
begin
  if length(coalesce(p->>'title',''))<2 then o:=o||'[[1,"Add the film title"]]'; end if;
  if coalesce(p->>'kind','')='' then o:=o||'[[1,"Choose the type of film"]]'; end if;
  if length(coalesce(p->>'genre',''))<3 then o:=o||'[[1,"Add the genre"]]'; end if;
  if coalesce((p->>'minutes')::numeric,0)<1 then o:=o||'[[1,"Add how many minutes long it will be"]]'; end if;
  if length(coalesce(p->>'lang',''))<2 then o:=o||'[[1,"Add the language"]]'; end if;
  if length(coalesce(p->>'place',''))<2 then o:=o||'[[1,"Add where you will film"]]'; end if;
  if length(coalesce(p->>'pitch',''))<20 then o:=o||'[[1,"Write your film in one sentence"]]'; end if;
  if length(coalesce(p->>'story',''))<150 then o:=o||'[[2,"Write the story, at least three or four sentences"]]'; end if;
  if length(coalesce(p->>'why',''))<60 then o:=o||'[[2,"Say why this film matters now"]]'; end if;
  if p->>'poster' is null then o:=o||'[[3,"Add a poster"]]'; end if;
  if p->>'banner' is null then o:=o||'[[3,"Add a wide picture"]]'; end if;
  if not exists(select 1 from jsonb_array_elements(coalesce(p->'team','[]')) x where x->>'r' ~* 'director') then o:=o||'[[4,"Add the director"]]'; end if;
  if exists(select 1 from jsonb_array_elements(coalesce(p->'team','[]')) x where length(x->>'r')<2) then o:=o||'[[4,"Add a role for every person"]]'; end if;
  if v->>'ok_team' is distinct from 'true' then o:=o||'[[4,"Confirm that your team agreed to be named"]]'; end if;
  if t<=0 then o:=o||'[[5,"Fill in the budget"]]'; end if;
  if g is null or g<100 then o:=o||'[[5,"Set how much you want to raise, GH₵100 or more"]]';
  elsif t>0 and g>t-h then o:=o||jsonb_build_array(jsonb_build_array(5,'You want to raise more than the film still needs. Your budget minus the money you have is GH₵'||to_char(greatest(t-h,0),'FM999,999,990'))); end if;
  if h>0 and length(coalesce(v->>'have_note',''))<5 then o:=o||'[[5,"Say where the money you already have came from"]]'; end if;
  if coalesce((v->>'ep_slots')::numeric,0)>0 and coalesce((v->>'ep_price')::numeric,0)<1 then o:=o||'[[5,"Set the price of one Executive Producer place"]]'; end if;
  if length(coalesce(p->>'give',''))<10 then o:=o||'[[5,"Say what people who give will receive"]]'; end if;
  if p->>'start' is null or p->>'end' is null or p->>'done' is null then o:=o||'[[6,"Add all three dates"]]';
  else
    if a.status in('draft','changes') and (p->>'start')::date<current_date then o:=o||'[[6,"Filming cannot start in the past"]]'; end if;
    if (p->>'end')::date<(p->>'start')::date then o:=o||'[[6,"Filming must finish after it starts"]]'; end if;
    if (p->>'done')::date<(p->>'end')::date then o:=o||'[[6,"The film must be finished after filming ends"]]'; end if;
    if (p->>'done')::date>current_date+1825 then o:=o||'[[6,"The film must be finished within 5 years"]]'; end if;
  end if;
  if length(coalesce(p->>'risk',''))<30 then o:=o||'[[6,"Say what could go wrong and what you will do"]]'; end if;
  if coalesce(v->>'rights','')='' then o:=o||'[[7,"Say who owns the story"]]'; end if;
  if v->>'rights'='permission' and v->>'rights_file' is null then o:=o||'[[7,"Add the signed permission to use the story"]]'; end if;
  if v->>'rights'='free' and length(coalesce(v->>'rights_note',''))<10 then o:=o||'[[7,"Say what the story is based on"]]'; end if;
  if length(coalesce(v->>'name',''))<4 then o:=o||'[[7,"Add your full legal name"]]'; end if;
  if coalesce(v->>'phone','') !~ '^\+?[0-9 ()-]{9,20}$' then o:=o||'[[7,"Add your phone or WhatsApp number"]]'; end if;
  if length(coalesce(v->>'town',''))<2 then o:=o||'[[7,"Add where you live"]]'; end if;
  if v->>'ok_true' is distinct from 'true' then o:=o||'[[7,"Confirm that everything is true"]]'; end if;
  return o;
end $$;

create or replace function cr_private.agreement(a public.film_apps) returns text language sql stable set search_path='' as $$
  select 'FILM FUNDING AGREEMENT'||E'\n\nBetween ATMAX STUDIOS, Ghana, and '||(a.priv->>'name')||', the filmmaker, about the film "'||(a.pub->>'title')||'".'
  ||E'\n\n1. The goal. The film may raise GH₵'||to_char((a.terms->>'goal')::numeric,'FM999,999,990')||' from the public on atmaxstudios.com.'
   ||case when coalesce((a.terms->>'ep_slots')::int,0)>0 then ' It may have up to '||(a.terms->>'ep_slots')||' Executive Producers, at GH₵'||to_char((a.terms->>'ep_price')::numeric,'FM999,999,990')||' or more each.' else '' end
  ||E'\n\n2. Gifts, not loans. The money people give is a gift to the film. The filmmaker must not promise anyone a profit, a share of the earnings or their money back.'
  ||E'\n\n3. What the money is for. The filmmaker uses it only to make this film, following the budget sent to ATMAX.'
  ||E'\n\n4. Five parts. ATMAX releases the money in five parts: 20% when the goal is reached, 30% when filming starts, 20% when filming is finished, 20% at the first full cut, and 10% when the finished film is delivered.'
  ||E'\n\n5. Proof before each part. The filmmaker sends ATMAX a progress report and shows how the last part was spent, with receipts where possible. ATMAX may wait to release a part until it has this.'
  ||E'\n\n6. No cut for ATMAX. ATMAX takes nothing from this money. The payment company takes its own charge.'
  ||E'\n\n7. Changes and delays. The filmmaker tells ATMAX as soon as the dates, the main team or the budget change.'
  ||E'\n\n8. If the film stops. If work stops and the filmmaker does not explain, ATMAX may flag the film, stop taking money for it and email its Executive Producers. They may move the part that has not been released to a different film.'
  ||E'\n\n9. Credits. Every Executive Producer is named in the credits of the finished film, using the name they gave.'
  ||E'\n\n10. The story and the rights. The filmmaker owns the story or has written permission to use it. The film stays the property of the filmmaker. This agreement gives ATMAX no ownership of it.'
  ||E'\n\n11. Showing the film. The filmmaker''s share when people pay to watch the film on ATMAX is agreed separately in writing before the film opens to viewers.'
  ||E'\n\n12. True information. Everything the filmmaker sent to ATMAX about the film is true.' $$;

-- what the filmmaker sees about their own application. Payment and ID details never come back out
create or replace function cr_private.app_view(a public.film_apps) returns jsonb language sql stable set search_path='' as $$
  select jsonb_build_object('id',a.id,'status',a.status,'pub',a.pub,'priv',a.priv-'pay'-'id_file','terms',a.terms,'note',a.note,'updated',a.updated_at,'signed_at',a.signed_at,'signed_name',a.signed_name,
    'missing',case when a.status in('draft','changes') then cr_private.app_missing(a) else '[]' end,
    'agreement',case when a.status='approved' then cr_private.agreement(a) else a.signed_text end,'title_id',a.title_id,
    'fund',case when a.title_id is not null then (select jsonb_build_object('raised',cr_private.raised(t.id),'goal',t.fund_goal,'stage',coalesce(f.stage,0),'stopped',coalesce(f.stopped,false),
       'donors',(select count(*) from public.donations d where d.title_id=t.id and d.status='success')) from public.titles t left join public.film_funds f on f.title_id=t.id where t.id=a.title_id) end) $$;

create or replace function public.cr_apps_mine() returns jsonb language plpgsql stable security definer set search_path='' as $$
begin
  if auth.uid() is null or not public.is_active() then return jsonb_build_object('error','Please sign in.'); end if;
  return (select coalesce(jsonb_agg(cr_private.app_view(a) order by a.updated_at desc),'[]') from public.film_apps a where a.user_id=auth.uid());
end $$;

create or replace function public.cr_app_save(p_id bigint,j jsonb,p_send boolean default false) returns jsonb language plpgsql security definer set search_path='' as $$
declare u uuid:=auth.uid(); a public.film_apps; c record; m jsonb;
begin
  if u is null or not public.is_active() then return jsonb_build_object('error','Sign in to save your film.'); end if;
  if j is null or jsonb_typeof(j)<>'object' or length(j::text)>60000 then return jsonb_build_object('error','This is too long to save. Shorten your text.'); end if;
  perform pg_advisory_xact_lock(hashtext('cr_film'||u));
  if p_id is null then
    if (select count(*) from public.film_apps where user_id=u and status not in('live','refused'))>=5 then return jsonb_build_object('error','You already have 5 films in progress. Finish or delete one first.'); end if;
    insert into public.film_apps(user_id) values(u) returning * into a;
  else
    select * into a from public.film_apps where id=p_id and user_id=u for update;
    if not found then return jsonb_build_object('error','We could not find this film in your account.'); end if;
  end if;
  if a.status not in('draft','changes') then return jsonb_build_object('error','This film was already sent. Take it back to change it.','app',cr_private.app_view(a)); end if;
  select * into c from cr_private.app_clean(j,u,a.id);
  update public.film_apps set pub=c.pub,priv=c.priv,updated_at=now() where id=a.id returning * into a;
  if p_send then
    m:=cr_private.app_missing(a);
    if m<>'[]'::jsonb then return jsonb_build_object('error','Some things are still missing.','app',cr_private.app_view(a)); end if;
    if (select count(*) from public.email_queue where kind='note' and payload->>'subject' like 'Film to check: %' and payload->>'by'=u::text and created_at>now()-interval '1 day')>=1 then null; end if;
    update public.film_apps set status='sent',sent_at=now(),note=null,updated_at=now() where id=a.id returning * into a;
    perform cr_private.mail('atmaxstudios@gmail.com','Film to check: '||(a.pub->>'title'),(a.priv->>'name')||' wants to raise GH₵'||to_char((a.priv->>'goal')::numeric,'FM999,999,990')||' for '||(a.pub->>'title')||'.'||E'\n\n'||(a.pub->>'pitch')||E'\n\nNobody can see it until you approve it.','https://atmaxstudios.com/admin/creators/','Check the film');
    perform cr_private.mail(cr_private.email_of(u),'We have your film: '||(a.pub->>'title'),'Thank you. We will read everything and email you our answer. You can take your film back and change it at any time before we answer.','https://atmaxstudios.com/filmmakers/raise/#mine','See your film');
  end if;
  return jsonb_build_object('ok',true,'app',cr_private.app_view(a));
end $$;

create or replace function public.cr_app_back(p_id bigint) returns jsonb language plpgsql security definer set search_path='' as $$
declare a public.film_apps; begin
  if auth.uid() is null or not public.is_active() then return jsonb_build_object('error','Please sign in.'); end if;
  update public.film_apps set status='changes',terms='{}',note=null,updated_at=now() where id=p_id and user_id=auth.uid() and status in('sent','approved') returning * into a;
  if not found then return jsonb_build_object('error','This film can no longer be changed here. Message ATMAX on WhatsApp.'); end if;
  return jsonb_build_object('ok',true,'app',cr_private.app_view(a)); end $$;

create or replace function public.cr_app_delete(p_id bigint) returns jsonb language plpgsql security definer set search_path='' as $$
begin
  if auth.uid() is null then return jsonb_build_object('error','Please sign in.'); end if;
  delete from public.film_apps where id=p_id and user_id=auth.uid() and status not in('signed','live');
  if not found then return jsonb_build_object('error','This film cannot be deleted now. Message ATMAX on WhatsApp.'); end if;
  return jsonb_build_object('ok',true); end $$;

create or replace function public.cr_app_sign(p_id bigint,j jsonb) returns jsonb language plpgsql security definer set search_path='' as $$
declare a public.film_apps; u uuid:=auth.uid(); n text:=cr_private.clean(j->>'name',80); f text; ty text:=j->>'type'; ac text:=regexp_replace(coalesce(j->>'acct',''),'[ -]','','g'); an text:=cr_private.clean(j->>'acct_name',80);
begin
  if u is null or not public.is_active() then return jsonb_build_object('error','Please sign in.'); end if;
  select * into a from public.film_apps where id=p_id and user_id=u for update;
  if not found then return jsonb_build_object('error','We could not find this film in your account.'); end if;
  if a.status in('signed','live') then return jsonb_build_object('ok',true,'app',cr_private.app_view(a)); end if;
  if a.status<>'approved' then return jsonb_build_object('error','This film is not ready to sign yet.'); end if;
  if lower(n)<>lower(a.priv->>'name') then return jsonb_build_object('error','Type your full name exactly as you gave it: '||(a.priv->>'name')||'.'); end if;
  if j->>'adult' is distinct from 'true' then return jsonb_build_object('error','You must be 18 or older to sign. A parent or guardian can apply for you.'); end if;
  if j->>'agree' is distinct from 'true' then return jsonb_build_object('error','Tick the box to agree.'); end if;
  f:=cr_private.own_file(j->>'id_file',u,a.id); if f is null then return jsonb_build_object('error','Add a photo of your ID.'); end if;
  if ty='mobile_money' then
    if coalesce(j->>'net','') not in('MTN','VOD','ATL') then return jsonb_build_object('error','Choose your Mobile Money network.'); end if;
    if ac !~ '^0\d{9}$' then return jsonb_build_object('error','Enter a 10-digit Mobile Money number, such as 024 000 0000.'); end if;
  elsif ty='bank' then
    if length(cr_private.clean(j->>'bank',80))<2 then return jsonb_build_object('error','Enter the name of your bank.'); end if;
    if ac !~ '^\d{8,20}$' then return jsonb_build_object('error','Check your bank account number.'); end if;
  else return jsonb_build_object('error','Choose how you want to receive the money.'); end if;
  if length(an)<3 then return jsonb_build_object('error','Enter the name on the account.'); end if;
  update public.film_apps set status='signed',signed_name=n,signed_at=now(),
    signed_text=cr_private.agreement(a)||E'\n\nSigned online by '||n||' on '||to_char(now() at time zone 'UTC','FMDD Month YYYY, HH24:MI')||' (Ghana time).',
    priv=priv||jsonb_build_object('id_file',f,'pay',jsonb_build_object('type',ty,'net',case when ty='bank' then null else j->>'net' end,'acct',ac,'name',an,'bank',case when ty='bank' then cr_private.clean(j->>'bank',80) end)),updated_at=now()
    where id=a.id returning * into a;
  perform cr_private.mail('atmaxstudios@gmail.com','Signed and ready to open: '||(a.pub->>'title'),n||' signed the funding agreement for '||(a.pub->>'title')||'. Check the ID, then open the film for funding.','https://atmaxstudios.com/admin/creators/','Open the film');
  return jsonb_build_object('ok',true,'app',cr_private.app_view(a));
end $$;

-- ---------- admin ----------
create or replace function public.cr_admin_apps() returns jsonb language plpgsql security definer set search_path='' as $$
begin
  if not public.is_admin() then return jsonb_build_object('error','Admins only.'); end if;
  delete from public.film_apps where (status='draft' and updated_at<now()-interval '1 year') or (user_id is null and status not in('signed','live')) or (status='refused' and updated_at<now()-interval '6 months');
  return (select coalesce(jsonb_agg(to_jsonb(a)-'by_admin'||jsonb_build_object('email',cr_private.email_of(a.user_id),'total',cr_private.budget_total(a.priv)) order by array_position(array['signed','sent','approved','changes','live','refused'],a.status),a.updated_at desc),'[]') from public.film_apps a where a.status<>'draft');
end $$;

create or replace function public.cr_admin_app(p_app bigint,p_do text,j jsonb default '{}') returns jsonb language plpgsql security definer set search_path='' as $$
declare a public.film_apps; n text:=cr_private.para(j->>'note',1000); g numeric; es int; ep numeric; t bigint; pics jsonb; idf text; mail_to text; b numeric; pub_ jsonb;
  ok_url constant text:='^https://xzeahvkmvrdpxcfsgwqh\.supabase\.co/storage/v1/object/public/films/[\w./-]+$';
begin
  if not public.is_admin() then return jsonb_build_object('error','Admins only.'); end if;
  select * into a from public.film_apps where id=p_app for update;
  if not found then return jsonb_build_object('error','This film was deleted by the filmmaker.'); end if;
  mail_to:=cr_private.email_of(a.user_id); b:=cr_private.budget_total(a.priv);
  if p_do='approve' then
    if a.status<>'sent' then return jsonb_build_object('error','This film has changed since you opened the page. Reload it.'); end if;
    g:=cr_private.numr(j->>'goal',50000000); es:=coalesce(cr_private.numr(j->>'ep_slots',100),0); ep:=cr_private.numr(j->>'ep_price',100000);
    if g is null or g<100 then return jsonb_build_object('error','Set the goal, GH₵100 or more.'); end if;
    if g>b-coalesce((a.priv->>'have')::numeric,0) then return jsonb_build_object('error','The goal is more than the film still needs.'); end if;
    if es>0 and coalesce(ep,0)<1 then return jsonb_build_object('error','Set the price of one Executive Producer place.'); end if;
    update public.film_apps set status='approved',terms=jsonb_build_object('goal',g,'ep_slots',es,'ep_price',case when es>0 then ep end),note=nullif(n,''),by_admin=auth.uid(),updated_at=now() where id=a.id;
    perform cr_private.mail(mail_to,'Your film is approved: '||(a.pub->>'title'),'Good news. '||(a.pub->>'title')||' can raise GH₵'||to_char(g,'FM999,999,990')||' on ATMAX.'||case when n<>'' then E'\n\nATMAX says: '||n else '' end||E'\n\nNext: read and sign the agreement, add your ID and tell us where to send the money. Then we open it to the public.','https://atmaxstudios.com/filmmakers/raise/#mine','Read and sign');
  elsif p_do='changes' then
    if a.status not in('sent','approved','signed') then return jsonb_build_object('error','This film has changed since you opened the page. Reload it.'); end if;
    if length(n)<10 then return jsonb_build_object('error','Write what the filmmaker should change.'); end if;
    update public.film_apps set status='changes',terms='{}',note=n,signed_at=null,signed_name=null,signed_text=null,by_admin=auth.uid(),updated_at=now() where id=a.id;
    perform cr_private.mail(mail_to,'Please change a few things: '||(a.pub->>'title'),'We read '||(a.pub->>'title')||' and we need some changes before we can say yes.'||E'\n\n'||n||E'\n\nYour answers are saved. Change what is needed and send it again.','https://atmaxstudios.com/filmmakers/raise/#mine','Change your film');
  elsif p_do='refuse' then
    if a.status not in('sent','changes','approved','signed') then return jsonb_build_object('error','This film has changed since you opened the page. Reload it.'); end if;
    if length(n)<10 then return jsonb_build_object('error','Write the reason, so the filmmaker understands.'); end if;
    idf:=a.priv->>'id_file';
    update public.film_apps set status='refused',note=n,priv=priv-'pay'-'id_file',by_admin=auth.uid(),updated_at=now() where id=a.id;
    perform cr_private.mail(mail_to,'About your film: '||(a.pub->>'title'),'Thank you for sending '||(a.pub->>'title')||'. We are not able to open it for funding.'||E'\n\nReason: '||n||E'\n\nYou can send a different film at any time.','https://atmaxstudios.com/filmmakers/raise/#mine','See your films');
    return jsonb_build_object('ok',true,'id_file',idf);
  elsif p_do='open' then
    if a.status='live' then return jsonb_build_object('error','This film is already open.'); end if;
    if a.status<>'signed' then return jsonb_build_object('error','The filmmaker has not signed yet.'); end if;
    if j->>'id_ok' is distinct from 'true' then return jsonb_build_object('error','Check the ID first, then tick the box.'); end if;
    pics:=j->'pics';
    if coalesce(pics->>'poster','') !~ ok_url or coalesce(pics->>'banner','') !~ ok_url or jsonb_typeof(pics->'stills') is distinct from 'array' or exists(select 1 from jsonb_array_elements_text(pics->'stills') x where x !~ ok_url) then return jsonb_build_object('error','The pictures did not copy. Try again.'); end if;
    idf:=a.priv->>'id_file';
    insert into public.titles(title,genre,year,runtime,description,synopsis,behind,director,poster_url,banner_pc,stills,status,in_production,donate_on,fund_goal,ep_slots,ep_price)
      values(a.pub->>'title',a.pub->>'genre',extract(year from (a.pub->>'done')::date)::int,(a.pub->>'minutes')::int,a.pub->>'pitch',a.pub->>'story',a.pub->>'why',
       (select x->>'n' from jsonb_array_elements(a.pub->'team') x where x->>'r' ~* 'director' limit 1),pics->>'poster',pics->>'banner',pics->'stills','soon',true,true,(a.terms->>'goal')::numeric,coalesce((a.terms->>'ep_slots')::int,0),(a.terms->>'ep_price')::numeric) returning id into t;
    pub_:=a.pub||jsonb_build_object('poster',pics->>'poster','banner',pics->>'banner','stills',pics->'stills','have',a.priv->'have','total',b,
      'split',(select jsonb_agg(jsonb_build_object('k',x->>'k','p',round((x->>'a')::numeric*100/b)) order by (x->>'a')::numeric desc) from jsonb_array_elements(a.priv->'budget') x));
    insert into public.film_pitch(title_id,pub) values(t,pub_);
    insert into public.film_finance(title_id,payee_name,payee_type,payee_network,payee_account,updated_at) values(t,a.priv->'pay'->>'name',a.priv->'pay'->>'type',a.priv->'pay'->>'net',a.priv->'pay'->>'acct',now());
    insert into public.film_budget(title_id,budget) values(t,b) on conflict(title_id) do update set budget=excluded.budget;
    update public.film_apps set status='live',title_id=t,id_checked_at=now(),priv=priv-'id_file',by_admin=auth.uid(),updated_at=now() where id=a.id;
    perform cr_private.mail(mail_to,'Your film is open for funding: '||(a.pub->>'title'),'People can now fund '||(a.pub->>'title')||'. Share your page with everyone you know. Films that share early raise the most of their money from their own people.','https://atmaxstudios.com/filmmakers/fund/?film='||t,'See your page');
    return jsonb_build_object('ok',true,'title_id',t,'id_file',idf);
  else return jsonb_build_object('error','Unknown answer.'); end if;
  return jsonb_build_object('ok',true);
end $$;

-- ---------- the public page of one film ----------
create or replace function public.cr_film(p_id bigint) returns jsonb language sql stable security definer set search_path='' as $$
  select jsonb_build_object('id',t.id,'title',t.title,'genre',t.genre,'runtime',t.runtime,'about',t.description,'synopsis',t.synopsis,'why',t.behind,'poster',t.poster_url,'banner',coalesce(t.banner_pc,t.header_img),'stills',t.stills,
    'making',t.in_production,'goal',t.fund_goal,'raised',cr_private.raised(t.id),'stage',coalesce(f.stage,0),'stopped',coalesce(f.stopped,false),
    'donors',(select count(*) from public.donations d where d.title_id=t.id and d.status='success'),
    'parts',(select coalesce(jsonb_agg(jsonb_build_object('s',l.stage,'at',l.created_at) order by l.id),'[]') from public.film_fund_log l where l.title_id=t.id and l.action='released'),
    'give',(select x from jsonb_array_elements(public.cr_films()) x where (x->>'id')::bigint=t.id),'pitch',(select pub from public.film_pitch where title_id=t.id))
  from public.titles t left join public.film_funds f on f.title_id=t.id
  where t.id=p_id and t.status is distinct from 'draft' and (t.publish_at is null or t.publish_at<=now()) and (t.row_id is null or exists(select 1 from public.rows r where r.id=t.row_id and r.active))
    and (t.in_production or exists(select 1 from public.film_pitch where title_id=t.id)) $$;

-- ---------- private files: posters before approval, proof of rights, ID ----------
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('film-apps','film-apps',false,10485760,array['image/jpeg','image/png','image/webp','application/pdf']) on conflict(id) do update set public=false,file_size_limit=excluded.file_size_limit,allowed_mime_types=excluded.allowed_mime_types;
create or replace function public.cr_file_ok(p text,p_do text) returns boolean language plpgsql stable security definer set search_path='' as $$
declare x text[]:=string_to_array(p,'/'); u uuid:=auth.uid(); s text;
begin
  if u is null or cardinality(x)<>3 or x[1]<>u::text or x[2] !~ '^\d{1,12}$' or x[3] !~ '^[a-z0-9-]{3,80}\.(jpg|jpeg|png|webp|pdf)$' then return false; end if;
  select status into s from public.film_apps where id=x[2]::bigint and user_id=u; if s is null then return false; end if;
  if p_do='del' then return s not in('signed','live'); end if;
  return public.is_active() and s in('draft','changes','approved') and (select count(*) from storage.objects where bucket_id='film-apps' and name like x[1]||'/'||x[2]||'/%')<60;
end $$;
drop policy if exists "film apps add" on storage.objects; drop policy if exists "film apps read" on storage.objects; drop policy if exists "film apps remove" on storage.objects;
create policy "film apps add" on storage.objects for insert to authenticated with check(bucket_id='film-apps' and public.cr_file_ok(name,'add'));
create policy "film apps read" on storage.objects for select to authenticated using(bucket_id='film-apps' and ((storage.foldername(name))[1]=(select auth.uid())::text or (select public.is_admin())));
create policy "film apps remove" on storage.objects for delete to authenticated using(bucket_id='film-apps' and (public.cr_file_ok(name,'del') or (select public.is_admin())));

do $$ declare f text; begin
  foreach f in array array['cr_apps_mine()','cr_app_save(bigint,jsonb,boolean)','cr_app_back(bigint)','cr_app_delete(bigint)','cr_app_sign(bigint,jsonb)','cr_admin_apps()','cr_admin_app(bigint,text,jsonb)','cr_file_ok(text,text)'] loop
    execute 'revoke all on function public.'||f||' from public,anon'; execute 'grant execute on function public.'||f||' to authenticated'; end loop;
  revoke all on function public.cr_film(bigint) from public; grant execute on function public.cr_film(bigint) to anon,authenticated;
end $$;

-- ===== creator_film_funding_fix =====
do $do$ declare d text; a text; begin
  d:=pg_get_functiondef('public.cr_app_save(bigint,jsonb,boolean)'::regprocedure);
  a:=substring(d from '    if \(select count\(\*\) from public\.email_queue[^\n]*\n'); if a is null then raise exception 'save changed'; end if;
  d:=replace(d,a,'');
  -- sending, taking back and sending again within 10 minutes does not email ATMAX each time
  if position('    update public.film_apps set status=''sent'',sent_at=now()' in d)=0 or position('    perform cr_private.mail(''atmaxstudios@gmail.com''' in d)=0 then raise exception 'save changed 2'; end if;
  d:=replace(d,'    update public.film_apps set status=''sent'',sent_at=now()','    c:=row(a.sent_at is null or a.sent_at<now()-interval ''10 minutes''); quiet:=not (a.sent_at is null or a.sent_at<now()-interval ''10 minutes'');'||chr(10)||'    update public.film_apps set status=''sent'',sent_at=now()');
  d:=replace(d,'    c:=row(a.sent_at is null or a.sent_at<now()-interval ''10 minutes'');','   ');
  d:=replace(d,'    perform cr_private.mail(''atmaxstudios@gmail.com''','    if quiet then return jsonb_build_object(''ok'',true,''app'',cr_private.app_view(a)); end if;'||chr(10)||'    perform cr_private.mail(''atmaxstudios@gmail.com''');
  d:=replace(d,'c record; m jsonb;','c record; m jsonb; quiet boolean:=false;'); execute d;
  d:=pg_get_functiondef('public.cr_admin_app(bigint,text,jsonb)'::regprocedure);
  a:='update public.film_apps set status=''changes'',terms=''{}'',note=n,'; if position(a in d)=0 then raise exception 'admin changed'; end if;
  d:=replace(d,a,'idf:=a.priv->>''id_file'';'||chr(10)||'    update public.film_apps set status=''changes'',terms=''{}'',priv=priv-''pay''-''id_file'',note=n,');
  a:='''Change your film'');'; if position(a in d)=0 then raise exception 'admin changed 2'; end if;
  d:=replace(d,a,a||chr(10)||'    return jsonb_build_object(''ok'',true,''id_file'',idf);'); execute d;
end $do$;

-- ===== creator_film_funding_private_amounts =====
do $do$ declare d text; begin
  d:=pg_get_functiondef('public.cr_admin_app(bigint,text,jsonb)'::regprocedure);
  if position(',''have'',a.priv->''have'',''total'',b,' in d)=0 then raise exception 'changed'; end if;
  execute replace(d,',''have'',a.priv->''have'',''total'',b,',',');
  d:=pg_get_functiondef('public.cr_app_sign(bigint,jsonb)'::regprocedure);
  if position('FMDD Month YYYY' in d)=0 then raise exception 'changed'; end if;
  execute replace(d,'FMDD Month YYYY','FMDD FMMonth YYYY');
end $do$;
-- later: creator_film_funding_cleanup (see the migrations in Supabase)
