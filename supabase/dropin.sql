-- The whole Dropin database, for a new Supabase project. Made from the live rules on 1 January 2027.
-- Before this: turn on pg_cron and pg_net. After this: put 'project_url' and 'notify_key' in the vault and deploy the functions.
create schema if not exists dl_private;
revoke all on schema dl_private from public,anon,authenticated;
set check_function_bodies=off;

create table public.dl_accounts(
  user_id uuid not null,
  name text not null default ''::text,
  phone text not null default ''::text,
  roles text[] not null default '{}'::text[],
  created_at timestamp with time zone not null default now(),
  rider_state text,
  vehicle text,
  momo_no text not null default ''::text,
  momo_net text not null default ''::text,
  momo_name text not null default ''::text,
  plate text not null default ''::text,
  ride_state text,
  look text not null default ''::text
);
create table public.dl_areas(
  name text not null,
  lat double precision not null,
  lng double precision not null,
  km numeric not null,
  seq integer not null default 0
);
create table public.dl_calls(
  id uuid not null default gen_random_uuid(),
  stop_id uuid not null,
  frm text not null,
  dest text not null,
  state text not null default 'ringing'::text,
  offer text,
  answer text,
  at timestamp with time zone not null default now(),
  live_at timestamp with time zone,
  ended_at timestamp with time zone
);
create table public.dl_driver_docs(
  user_id uuid not null,
  face text not null,
  car text not null,
  plate_pic text not null,
  licence text not null,
  licence_to date not null,
  vehicle text not null,
  colour text not null,
  make text not null,
  plate text not null,
  state text not null default 'sent'::text,
  note text,
  sent_at timestamp with time zone not null default now(),
  checked_at timestamp with time zone,
  checked_by uuid,
  badge text,
  badge_at timestamp with time zone
);
create table public.dl_msgs(
  id bigint generated always as identity not null,
  stop_id uuid not null,
  run_id uuid not null,
  who text not null,
  kind text not null default 'msg'::text,
  body text not null,
  lat double precision,
  lng double precision,
  at timestamp with time zone not null default now()
);
create table public.dl_photos(
  id uuid not null default gen_random_uuid(),
  run_id uuid not null,
  stop_id uuid not null,
  kind text not null,
  lat double precision not null,
  lng double precision not null,
  acc integer,
  far_m integer,
  taken_at timestamp with time zone not null default now(),
  at timestamp with time zone not null default now(),
  ready boolean not null default false
);
create table public.dl_push_devs(
  endpoint text not null,
  p256dh text not null,
  auth text not null,
  at timestamp with time zone not null default now(),
  tested_at timestamp with time zone
);
create table public.dl_push_for(
  endpoint text not null,
  page text not null,
  user_id uuid not null,
  at timestamp with time zone not null default now()
);
create table public.dl_push_links(
  endpoint text not null,
  stop_id uuid not null,
  at timestamp with time zone not null default now()
);
create table public.dl_push_once(
  k text not null,
  at timestamp with time zone not null default now()
);
create table public.dl_push_out(
  id bigint generated always as identity not null,
  endpoint text not null,
  msg jsonb not null,
  ttl integer not null,
  high boolean not null default true,
  at timestamp with time zone not null default now(),
  taken_at timestamp with time zone
);
create table public.dl_runs(
  id uuid not null default gen_random_uuid(),
  office uuid not null,
  rider_token text not null,
  biz text not null default ''::text,
  vehicle text not null default 'bike'::text,
  rider_name text not null default ''::text,
  rider_phone text not null default ''::text,
  lat double precision,
  lng double precision,
  acc integer,
  eta_s integer,
  pos_at timestamp with time zone,
  created_at timestamp with time zone not null default now(),
  opened_at timestamp with time zone,
  ended_at timestamp with time zone,
  start_lat double precision,
  start_lng double precision,
  start_name text not null default ''::text,
  started_at timestamp with time zone,
  rider uuid,
  online boolean not null default false
);
create table public.dl_saved(
  user_id uuid not null,
  kind text not null,
  ref uuid not null,
  at timestamp with time zone not null default now()
);
create table public.dl_settings(
  id integer not null default 1,
  signup_open boolean not null default true,
  fee_per_km numeric(10,2) not null default 10,
  wait_free integer not null default 5,
  wait_rate numeric not null default 0.5,
  pack_free integer not null default 10
);
create table public.dl_stops(
  id uuid not null default gen_random_uuid(),
  run_id uuid,
  seq integer not null,
  track_token text not null,
  name text not null default ''::text,
  phone text not null default ''::text,
  lat double precision not null,
  lng double precision not null,
  landmark text not null default ''::text,
  note text not null default ''::text,
  ghpost text not null default ''::text,
  due text not null default ''::text,
  cash numeric(12,2) not null default 0,
  eta_from timestamp with time zone,
  eta_to timestamp with time zone,
  gap integer not null default 0,
  status text not null default 'waiting'::text,
  reason text not null default ''::text,
  code text not null,
  code_tries integer not null default 0,
  code_ok boolean,
  arrived_at timestamp with time zone,
  arrived_m integer,
  closed_at timestamp with time zone,
  closed_m integer,
  moved_m integer not null default 0,
  dispute text,
  seen_rider bigint not null default 0,
  km numeric(6,1) not null default 0,
  fee numeric(10,2) not null default 0,
  fee_paid boolean not null default false,
  picked_at timestamp with time zone,
  sender uuid,
  vehicle text not null default 'bike'::text,
  item text not null default ''::text,
  place text not null default ''::text,
  from_lat double precision,
  from_lng double precision,
  from_place text not null default ''::text,
  from_name text not null default ''::text,
  from_phone text not null default ''::text,
  from_note text not null default ''::text,
  pay_by text not null default 'sender'::text,
  created_at timestamp with time zone not null default now(),
  accepted_at timestamp with time zone,
  at_pickup timestamp with time zone,
  pay_how jsonb not null default '{"door": "cash", "pickup": "cash"}'::jsonb,
  paid jsonb not null default '{}'::jsonb,
  kind text not null default 'package'::text,
  ref uuid,
  via jsonb not null default '[]'::jsonb,
  ask jsonb,
  end_ask text,
  wait_fee numeric not null default 0,
  pick_m integer,
  got_at timestamp with time zone,
  share text
);
create table public.dl_track(
  id bigint generated always as identity not null,
  run_id uuid not null,
  lat double precision not null,
  lng double precision not null,
  acc integer,
  at timestamp with time zone not null default now()
);

-- who runs the office. Add a person here to make them office staff
create table public.dl_staff(user_id uuid primary key references auth.users on delete cascade, at timestamptz not null default now());

alter table public.dl_accounts add constraint dl_accounts_pkey PRIMARY KEY (user_id);
alter table public.dl_areas add constraint dl_areas_pkey PRIMARY KEY (name);
alter table public.dl_calls add constraint dl_calls_pkey PRIMARY KEY (id);
alter table public.dl_driver_docs add constraint dl_driver_docs_pkey PRIMARY KEY (user_id);
alter table public.dl_msgs add constraint dl_msgs_pkey PRIMARY KEY (id);
alter table public.dl_photos add constraint dl_photos_pkey PRIMARY KEY (id);
alter table public.dl_push_devs add constraint dl_push_devs_pkey PRIMARY KEY (endpoint);
alter table public.dl_push_for add constraint dl_push_for_pkey PRIMARY KEY (endpoint, page);
alter table public.dl_push_links add constraint dl_push_links_pkey PRIMARY KEY (endpoint, stop_id);
alter table public.dl_push_once add constraint dl_push_once_pkey PRIMARY KEY (k);
alter table public.dl_push_out add constraint dl_push_out_pkey PRIMARY KEY (id);
alter table public.dl_runs add constraint dl_runs_pkey PRIMARY KEY (id);
alter table public.dl_saved add constraint dl_saved_pkey PRIMARY KEY (user_id, kind, ref);
alter table public.dl_settings add constraint dl_settings_pkey PRIMARY KEY (id);
alter table public.dl_stops add constraint dl_stops_pkey PRIMARY KEY (id);
alter table public.dl_track add constraint dl_track_pkey PRIMARY KEY (id);
alter table public.dl_runs add constraint dl_runs_rider_token_key UNIQUE (rider_token);
alter table public.dl_stops add constraint dl_stops_track_token_key UNIQUE (track_token);
alter table public.dl_stops add constraint dl_stops_share_key UNIQUE (share);
alter table public.dl_accounts add constraint dl_accounts_ride_state_check CHECK ((ride_state = ANY (ARRAY['pending'::text, 'ok'::text, 'off'::text])));
alter table public.dl_accounts add constraint dl_accounts_rider_state_check CHECK ((rider_state = ANY (ARRAY['pending'::text, 'ok'::text, 'off'::text])));
alter table public.dl_accounts add constraint dl_accounts_vehicle_check CHECK ((vehicle = ANY (ARRAY['bike'::text, 'car'::text])));
alter table public.dl_calls add constraint dl_calls_frm_check CHECK ((frm = ANY (ARRAY['rider'::text, 'sender'::text, 'recipient'::text])));
alter table public.dl_calls add constraint dl_calls_state_check CHECK ((state = ANY (ARRAY['ringing'::text, 'live'::text, 'ended'::text, 'missed'::text, 'declined'::text])));
alter table public.dl_calls add constraint dl_calls_dest_check CHECK ((dest = ANY (ARRAY['rider'::text, 'sender'::text, 'recipient'::text])));
alter table public.dl_driver_docs add constraint dl_driver_docs_state_check CHECK ((state = ANY (ARRAY['sent'::text, 'ok'::text, 'fix'::text])));
alter table public.dl_msgs add constraint dl_msgs_body_check CHECK (((length(body) >= 1) AND (length(body) <= 600)));
alter table public.dl_msgs add constraint dl_msgs_who_check CHECK ((who = ANY (ARRAY['customer'::text, 'rider'::text, 'office'::text])));
alter table public.dl_msgs add constraint dl_msgs_kind_check CHECK ((kind = ANY (ARRAY['msg'::text, 'event'::text])));
alter table public.dl_photos add constraint dl_photos_kind_check CHECK ((kind = ANY (ARRAY['pickup'::text, 'delivery'::text])));
alter table public.dl_push_devs add constraint dl_push_devs_p256dh_check CHECK ((p256dh ~ '^[A-Za-z0-9_-]{80,100}$'::text));
alter table public.dl_push_devs add constraint dl_push_devs_auth_check CHECK ((auth ~ '^[A-Za-z0-9_-]{16,40}$'::text));
alter table public.dl_push_devs add constraint dl_push_devs_endpoint_check CHECK (((length(endpoint) < 1000) AND (endpoint ~ '^https://(fcm\.googleapis\.com|([a-z0-9-]+\.)*push\.apple\.com|([a-z0-9-]+\.)*push\.services\.mozilla\.com|([a-z0-9-]+\.)*notify\.windows\.com)/'::text)));
alter table public.dl_push_for add constraint dl_push_for_page_check CHECK ((page = ANY (ARRAY['customer'::text, 'rider'::text, 'office'::text])));
alter table public.dl_runs add constraint dl_runs_vehicle_check CHECK ((vehicle = ANY (ARRAY['bike'::text, 'car'::text])));
alter table public.dl_saved add constraint dl_saved_kind_check CHECK ((kind = ANY (ARRAY['rider'::text, 'customer'::text])));
alter table public.dl_settings add constraint dl_settings_id_check CHECK ((id = 1));
alter table public.dl_stops add constraint dl_stops_end_ask_check CHECK ((end_ask = ANY (ARRAY['passenger'::text, 'driver'::text, 'ended'::text])));
alter table public.dl_stops add constraint dl_stops_status_check CHECK ((status = ANY (ARRAY['searching'::text, 'waiting'::text, 'next'::text, 'arrived'::text, 'done'::text, 'failed'::text, 'cancelled'::text])));
alter table public.dl_stops add constraint dl_stops_pay_by_check CHECK ((pay_by = ANY (ARRAY['sender'::text, 'recipient'::text])));
alter table public.dl_stops add constraint dl_stops_vehicle_check CHECK ((vehicle = ANY (ARRAY['bike'::text, 'car'::text])));
alter table public.dl_stops add constraint dl_stops_dispute_check CHECK ((dispute = ANY (ARRAY['open'::text, 'settled'::text])));
alter table public.dl_stops add constraint dl_stops_kind_check CHECK ((kind = ANY (ARRAY['package'::text, 'ride'::text])));
alter table public.dl_accounts add constraint dl_accounts_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
alter table public.dl_calls add constraint dl_calls_stop_id_fkey FOREIGN KEY (stop_id) REFERENCES dl_stops(id) ON DELETE CASCADE;
alter table public.dl_driver_docs add constraint dl_driver_docs_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
alter table public.dl_msgs add constraint dl_msgs_stop_id_fkey FOREIGN KEY (stop_id) REFERENCES dl_stops(id) ON DELETE CASCADE;
alter table public.dl_msgs add constraint dl_msgs_run_id_fkey FOREIGN KEY (run_id) REFERENCES dl_runs(id) ON DELETE CASCADE;
alter table public.dl_photos add constraint dl_photos_stop_id_fkey FOREIGN KEY (stop_id) REFERENCES dl_stops(id) ON DELETE CASCADE;
alter table public.dl_photos add constraint dl_photos_run_id_fkey FOREIGN KEY (run_id) REFERENCES dl_runs(id) ON DELETE CASCADE;
alter table public.dl_push_for add constraint dl_push_for_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
alter table public.dl_push_for add constraint dl_push_for_endpoint_fkey FOREIGN KEY (endpoint) REFERENCES dl_push_devs(endpoint) ON DELETE CASCADE;
alter table public.dl_push_links add constraint dl_push_links_stop_id_fkey FOREIGN KEY (stop_id) REFERENCES dl_stops(id) ON DELETE CASCADE;
alter table public.dl_push_links add constraint dl_push_links_endpoint_fkey FOREIGN KEY (endpoint) REFERENCES dl_push_devs(endpoint) ON DELETE CASCADE;
alter table public.dl_push_out add constraint dl_push_out_endpoint_fkey FOREIGN KEY (endpoint) REFERENCES dl_push_devs(endpoint) ON DELETE CASCADE;
alter table public.dl_saved add constraint dl_saved_user_id_fkey FOREIGN KEY (user_id) REFERENCES dl_accounts(user_id) ON DELETE CASCADE;
alter table public.dl_stops add constraint dl_stops_run_id_fkey FOREIGN KEY (run_id) REFERENCES dl_runs(id) ON DELETE CASCADE;
alter table public.dl_track add constraint dl_track_run_id_fkey FOREIGN KEY (run_id) REFERENCES dl_runs(id) ON DELETE CASCADE;
CREATE INDEX dl_calls_stop_id_at_idx ON public.dl_calls USING btree (stop_id, at DESC);
CREATE INDEX dl_msgs_run_id_id_idx ON public.dl_msgs USING btree (run_id, id);
CREATE INDEX dl_msgs_stop_id_id_idx ON public.dl_msgs USING btree (stop_id, id);
CREATE INDEX dl_photos_stop_id_idx ON public.dl_photos USING btree (stop_id);
CREATE INDEX dl_photos_run_id_idx ON public.dl_photos USING btree (run_id);
CREATE INDEX dl_push_for_user_id_idx ON public.dl_push_for USING btree (user_id);
CREATE INDEX dl_push_links_stop_id_idx ON public.dl_push_links USING btree (stop_id);
CREATE INDEX dl_runs_rider_idx ON public.dl_runs USING btree (rider);
CREATE INDEX dl_stops_run_id_idx ON public.dl_stops USING btree (run_id);
CREATE INDEX dl_stops_sender_idx ON public.dl_stops USING btree (sender);
CREATE INDEX dl_stops_status_idx ON public.dl_stops USING btree (status) WHERE (status = 'searching'::text);
CREATE UNIQUE INDEX dl_stops_ref ON public.dl_stops USING btree (sender, ref) WHERE (ref IS NOT NULL);
CREATE UNIQUE INDEX dl_stops_one_open ON public.dl_stops USING btree (run_id) WHERE (status = ANY (ARRAY['waiting'::text, 'next'::text, 'arrived'::text]));
CREATE INDEX dl_track_run_id_id_idx ON public.dl_track USING btree (run_id, id);
alter table public.dl_accounts enable row level security; revoke all on public.dl_accounts from anon,authenticated;
alter table public.dl_areas enable row level security; revoke all on public.dl_areas from anon,authenticated;
alter table public.dl_calls enable row level security; revoke all on public.dl_calls from anon,authenticated;
alter table public.dl_driver_docs enable row level security; revoke all on public.dl_driver_docs from anon,authenticated;
alter table public.dl_msgs enable row level security; revoke all on public.dl_msgs from anon,authenticated;
alter table public.dl_photos enable row level security; revoke all on public.dl_photos from anon,authenticated;
alter table public.dl_push_devs enable row level security; revoke all on public.dl_push_devs from anon,authenticated;
alter table public.dl_push_for enable row level security; revoke all on public.dl_push_for from anon,authenticated;
alter table public.dl_push_links enable row level security; revoke all on public.dl_push_links from anon,authenticated;
alter table public.dl_push_once enable row level security; revoke all on public.dl_push_once from anon,authenticated;
alter table public.dl_push_out enable row level security; revoke all on public.dl_push_out from anon,authenticated;
alter table public.dl_runs enable row level security; revoke all on public.dl_runs from anon,authenticated;
alter table public.dl_saved enable row level security; revoke all on public.dl_saved from anon,authenticated;
alter table public.dl_settings enable row level security; revoke all on public.dl_settings from anon,authenticated;
alter table public.dl_stops enable row level security; revoke all on public.dl_stops from anon,authenticated;
alter table public.dl_track enable row level security; revoke all on public.dl_track from anon,authenticated;
alter table public.dl_staff enable row level security; revoke all on public.dl_staff from anon,authenticated;

CREATE OR REPLACE FUNCTION dl_private.add(s dl_stops, w text, k text, b text, la double precision DEFAULT NULL::double precision, lo double precision DEFAULT NULL::double precision)
 RETURNS void
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
begin
  if s.run_id is null then return; end if;
  if k='msg' and (select count(*) from public.dl_msgs where stop_id=s.id and who=w and kind='msg' and at>now()-interval '1 minute')>=20 then raise exception 'Too many messages. Wait a minute.'; end if;
  insert into public.dl_msgs(stop_id,run_id,who,kind,body,lat,lng) values(s.id,s.run_id,w,k,left(b,600),la,lo);
end $function$;
CREATE OR REPLACE FUNCTION dl_private.after_colon(b text)
 RETURNS text
 LANGUAGE sql
 IMMUTABLE
 SET search_path TO ''
AS $function$ select regexp_replace(regexp_replace(substr(b,strpos(b,': ')+2),'\. (Rider was|Rider says) .*$',''),' \(sent later;.*$','') $function$;
CREATE OR REPLACE FUNCTION dl_private.area(la double precision, lo double precision)
 RETURNS text
 LANGUAGE sql
 STABLE
 SET search_path TO ''
AS $function$
  select name from public.dl_areas where dl_private.metres(lat,lng,la,lo)<=km*1000 order by seq limit 1 $function$;
CREATE OR REPLACE FUNCTION dl_private.biz()
 RETURNS uuid
 LANGUAGE plpgsql
 STABLE
 SET search_path TO ''
AS $function$
begin if not exists(select 1 from public.dl_accounts where user_id=auth.uid() and 'business'=any(roles)) then raise exception 'Sign in with a business account.'; end if; return auth.uid(); end $function$;
CREATE OR REPLACE FUNCTION dl_private.boss()
 RETURNS void
 LANGUAGE plpgsql
 STABLE
 SET search_path TO ''
AS $function$
begin if not exists(select 1 from public.dl_accounts where user_id=auth.uid() and 'admin'=any(roles)) and not public.is_admin() then raise exception 'This page is for the office only.'; end if; end $function$;
CREATE OR REPLACE FUNCTION dl_private.code()
 RETURNS text
 LANGUAGE sql
 SET search_path TO ''
AS $function$ select lpad((('x'||substr(md5(gen_random_uuid()::text),1,7))::bit(28)::int%10000)::text,4,'0') $function$;
CREATE OR REPLACE FUNCTION dl_private.docs(u uuid)
 RETURNS jsonb
 LANGUAGE sql
 STABLE
 SET search_path TO ''
AS $function$
  select jsonb_build_object('face',face,'car',car,'plate_pic',plate_pic,'licence',licence,'licence_to',licence_to,'vehicle',vehicle,'colour',colour,'make',make,'plate',plate,'state',state,'note',note,'sent',sent_at,'checked',checked_at) from public.dl_driver_docs where user_id=u $function$;
CREATE OR REPLACE FUNCTION dl_private.far(m integer)
 RETURNS text
 LANGUAGE sql
 IMMUTABLE
 SET search_path TO ''
AS $function$ select case when m is null then 'an unknown distance' when m<1000 then m||' m' else round(m/1000.0,1)||' km' end $function$;
CREATE OR REPLACE FUNCTION dl_private.fee(km numeric)
 RETURNS numeric
 LANGUAGE sql
 STABLE
 SET search_path TO ''
AS $function$
  select round(round(km,1)*fee_per_km,2) from public.dl_settings $function$;
CREATE OR REPLACE FUNCTION dl_private.frozen()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$ begin raise exception 'Delivery records cannot be changed.'; end $function$;
CREATE OR REPLACE FUNCTION dl_private.metres(a double precision, b double precision, c double precision, d double precision)
 RETURNS integer
 LANGUAGE sql
 IMMUTABLE
 SET search_path TO ''
AS $function$
  select round(12742000*asin(least(1,sqrt(power(sin(radians(c-a)/2),2)+cos(radians(a))*cos(radians(c))*power(sin(radians(d-b)/2),2)))))::int $function$;
CREATE OR REPLACE FUNCTION dl_private.msgs(r uuid, s uuid, since bigint)
 RETURNS jsonb
 LANGUAGE sql
 STABLE
 SET search_path TO ''
AS $function$
  select coalesce(jsonb_agg(jsonb_build_object('id',id,'s',stop_id,'w',who,'k',kind,'b',body,'at',at,'la',lat,'lo',lng) order by id),'[]') from
  (select * from public.dl_msgs where run_id=r and (s is null or stop_id=s) and id>coalesce(since,0) order by id limit 1000) m $function$;
CREATE OR REPLACE FUNCTION dl_private.owed(s dl_stops, e text)
 RETURNS numeric
 LANGUAGE sql
 IMMUTABLE
 SET search_path TO ''
AS $function$
  select case when e='pickup' then case when s.pay_by='sender' then s.fee else 0 end+case when s.kind='package' then s.wait_fee else 0 end else coalesce(s.cash,0)+case when s.fee_paid then 0 else s.fee end end $function$;
CREATE OR REPLACE FUNCTION dl_private.phones(p text, u uuid)
 RETURNS text[]
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$ select coalesce(array_agg(endpoint),'{}') from public.dl_push_for where page=p and (user_id=u or (u is null and p='office')) $function$;
CREATE OR REPLACE FUNCTION dl_private.phones_cust(s dl_stops, all_ boolean)
 RETURNS text[]
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  select dl_private.phones('customer',s.sender)||case when all_ and s.kind='package' then dl_private.phones_link(s.id) else '{}'::text[] end $function$;
CREATE OR REPLACE FUNCTION dl_private.phones_link(s uuid)
 RETURNS text[]
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$ select coalesce(array_agg(endpoint),'{}') from public.dl_push_links where stop_id=s $function$;
CREATE OR REPLACE FUNCTION dl_private.photos(r uuid, s uuid)
 RETURNS jsonb
 LANGUAGE sql
 STABLE
 SET search_path TO ''
AS $function$
  select coalesce(jsonb_agg(jsonb_build_object('id',id,'s',stop_id,'k',kind,'la',lat,'lo',lng,'acc',acc,'far',far_m,'at',taken_at) order by at),'[]') from public.dl_photos where run_id=r and ready and (s is null or stop_id=s) $function$;
CREATE OR REPLACE FUNCTION dl_private.proof(u uuid)
 RETURNS jsonb
 LANGUAGE sql
 STABLE
 SET search_path TO ''
AS $function$ select jsonb_build_object('ok',state='ok','face',extract(epoch from badge_at)::bigint) from public.dl_driver_docs where user_id=u $function$;
CREATE OR REPLACE FUNCTION dl_private.push(eps text[], title text, body text, url text, tag text, ttl integer DEFAULT 3600, high boolean DEFAULT true, stay boolean DEFAULT false)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
  insert into public.dl_push_out(endpoint,msg,ttl,high) select distinct e,jsonb_build_object('t',left(title,80),'b',left(coalesce(body,''),180),'u',url,'g',tag,'s',stay),push.ttl,push.high from unnest(eps) e where e is not null;
  if not found then return; end if;
  perform net.http_post(url:=(select decrypted_secret from vault.decrypted_secrets where name='project_url')||'/functions/v1/send_push',headers:=jsonb_build_object('Content-Type','application/json','x-notify-key',(select decrypted_secret from vault.decrypted_secrets where name='notify_key')),body:='{}'::jsonb);
end $function$;
CREATE OR REPLACE FUNCTION dl_private.push_account()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare e text[]:=dl_private.phones('rider',new.user_id);
begin
  if old.rider_state is distinct from new.rider_state and new.rider_state='ok' then perform dl_private.push(e,'You are approved',case when old.rider_state='off' then 'Your account is active again. ' else '' end||'Go online to get '||case when new.ride_state='ok' then 'rides and packages.' else 'packages.' end,'rider/','state',86400);
  elsif old.rider_state is distinct from new.rider_state and new.rider_state='off' then perform dl_private.push(e,'Your account is paused','Call the office to find out why.','rider/','state',86400);
  elsif old.ride_state is distinct from new.ride_state and new.ride_state='ok' then perform dl_private.push(e,'You can carry passengers now','Go online to get rides.','rider/','state',86400);
  elsif old.ride_state is distinct from new.ride_state and new.ride_state='off' then perform dl_private.push(e,'Passenger rides are paused','You can still deliver packages. Call the office to find out why.','rider/','state',86400); end if;
  if old.ride_state is distinct from new.ride_state and new.ride_state='pending' then perform dl_private.push(dl_private.phones('office',null),coalesce(nullif(new.name,''),'A driver')||' wants to carry passengers','Plate '||new.plate||'. Tap to check and approve.','office/','app'||new.user_id,86400); end if;
  return null;
exception when others then raise warning 'dropin push: %',sqlerrm; return null; end $function$;
CREATE OR REPLACE FUNCTION dl_private.push_call()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare s public.dl_stops; r public.dl_runs;
begin
  select * into s from public.dl_stops where id=new.stop_id; select * into r from public.dl_runs where id=s.run_id;
  if new.dest='rider' then perform dl_private.push(dl_private.phones('rider',r.rider),case when s.kind='ride' then coalesce(nullif(split_part(btrim(s.from_name),' ',1),''),'Your passenger') else 'Your customer' end||' is calling','Stop where it is safe, then tap to answer.','rider/','call'||s.id,45,true,true);
  else perform dl_private.push(case when new.dest='sender' then dl_private.phones_cust(s,false) else dl_private.phones_link(s.id) end,coalesce(nullif(split_part(btrim(r.rider_name),' ',1),''),'Your driver')||' is calling','Tap to answer.','./#t='||s.track_token,'call'||s.id,45,true,true); end if;
  return null;
exception when others then raise warning 'dropin push: %',sqlerrm; return null; end $function$;
CREATE OR REPLACE FUNCTION dl_private.push_clock()
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare s public.dl_stops; x record;
begin
  for s in select * from public.dl_stops z where z.status='searching' and z.created_at+dl_private.wait_for(z.kind) between now()-interval '10 minutes' and now() loop
    if dl_private.push_once('late'||s.id||extract(epoch from s.created_at)) then
      perform dl_private.push(dl_private.phones_cust(s,false),case when s.kind='ride' then 'No driver yet' else 'No rider yet' end,'All of them were busy. Tap to try again.','./#t='||s.track_token,'s'||s.id,7200);
      perform dl_private.push(dl_private.phones('office',null),'Nobody took a '||case when s.kind='ride' then 'ride' else 'delivery' end,coalesce(nullif(s.from_place,''),'Pickup')||' to '||coalesce(nullif(s.place,''),'drop-off')||'.','office/','late'||s.id,7200); end if; end loop;
  for x in select z.id,z.place,z.kind,r.rider from public.dl_stops z join public.dl_runs r on r.id=z.run_id where z.status in('waiting','next','arrived') and z.accepted_at between now()-interval '110 minutes' and now()-interval '90 minutes' loop
    if dl_private.push_once('open'||x.id) then perform dl_private.push(dl_private.phones('rider',x.rider),'You still have an open trip','End the '||case when x.kind='ride' then 'ride' else 'delivery' end||' to '||x.place||' to get new requests.','rider/','s'||x.id,3600); end if; end loop;
  if extract(hour from now() at time zone 'Africa/Accra') between 8 and 18 then
    for x in select d.user_id,d.licence_to from public.dl_driver_docs d where d.state='ok' and d.licence_to between current_date and current_date+7 loop
      if dl_private.push_once('lic'||x.user_id||x.licence_to) then perform dl_private.push(dl_private.phones('rider',x.user_id),'Your licence expires soon','It expires on '||to_char(x.licence_to,'FMDD FMMonth')||'. Renew it and send a new photo.','rider/','lic',86400); end if; end loop; end if;
  delete from public.dl_push_once where at<now()-interval '30 days'; delete from public.dl_push_out where at<now()-interval '1 day';
end $function$;
CREATE OR REPLACE FUNCTION dl_private.push_docs()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
  if new.state='sent' and (tg_op='INSERT' or old.sent_at is distinct from new.sent_at) then perform dl_private.push(dl_private.phones('office',null),'Driver photos to check',(select coalesce(nullif(name,''),'A driver') from public.dl_accounts where user_id=new.user_id)||', '||case when new.vehicle='car' then 'car ' else 'motorbike ' end||new.plate||'.','office/','app'||new.user_id,86400);
  elsif tg_op='UPDATE' and new.state='fix' and (old.state<>'fix' or old.note is distinct from new.note) then perform dl_private.push(dl_private.phones('rider',new.user_id),'Your photos need a change',coalesce(new.note,'Tap to see what to send again.'),'rider/','state',86400); end if;
  return null;
exception when others then raise warning 'dropin push: %',sqlerrm; return null; end $function$;
CREATE OR REPLACE FUNCTION dl_private.push_msg()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare s public.dl_stops; r public.dl_runs; a record; b text:=new.body; ride boolean; drv text; cus text; cu text; ru text:='rider/'; tg text; to_ text; amt text; cp text[]; sp text[]; rp text[];
begin
  select * into s from public.dl_stops where id=new.stop_id; select * into r from public.dl_runs where id=new.run_id; select plate,look into a from public.dl_accounts where user_id=r.rider;
  ride:=s.kind='ride'; drv:=coalesce(nullif(split_part(btrim(r.rider_name),' ',1),''),case when ride then 'Your driver' else 'The rider' end); cus:=coalesce(nullif(split_part(btrim(s.from_name),' ',1),''),case when ride then 'Your passenger' else 'The customer' end);
  cu:='./#t='||s.track_token; tg:='s'||s.id; to_:=coalesce(nullif(s.place,''),'the drop-off'); amt:=substring(b from 'GH₵[0-9.]*[0-9]');
  sp:=dl_private.phones_cust(s,false); cp:=dl_private.phones_cust(s,true); rp:=dl_private.phones('rider',r.rider);
  if new.kind='msg' then
    if new.who='customer' then perform dl_private.push(rp,case when ride then cus else 'Customer' end||' sent a message',b,ru,'chat'||s.id,1800);
    else perform dl_private.push(cp,case when new.who='office' then 'Dropin office' else drv end||' sent a message',b,cu,'chat'||s.id,1800);
      if new.who='office' then perform dl_private.push(rp,'Dropin office sent a message',b,ru,'chat'||s.id,1800); end if; end if;
  elsif new.who='rider' then
    if b like '% accepted this %' then perform dl_private.push(sp,drv||case when ride then ' is coming for you' else ' is coming for your package' end,case when coalesce(a.plate,'')<>'' then 'Plate '||a.plate||coalesce(', '||nullif(a.look,''),'')||'. Check it before you '||case when ride then 'get on.' else 'hand anything over.' end else 'Follow the trip on the map.' end,cu,tg,1800);
    elsif b like 'Rider is at the pickup point%' then perform dl_private.push(sp,drv||' is at the pickup point',coalesce(nullif(s.from_place,'')||'. ','')||case when coalesce(a.plate,'')<>'' then 'Look for plate '||a.plate||'.' else 'Go out and meet them.' end,cu,tg,900,true,true);
    elsif b like 'Trip started%' then perform dl_private.push(sp,'Your trip has started','On the way to '||to_||'.',cu,tg,1800);
    elsif b like 'Package picked up%' then perform dl_private.push(cp,'Package picked up','On the way to '||to_||'. Tap to see the photo and follow it.',cu,tg,3600);
    elsif b like 'Rider arrived%' or b like 'Rider says the pin was wrong%' then perform dl_private.push(cp,case when ride then 'You have arrived' else drv||' is at the drop-off' end,case when ride then 'Pay '||drv||' and check that you have all your things.' else 'The person receiving needs the delivery code. Tap to see it.' end,cu,tg,1800,true,not ride);
    elsif b like 'Trip finished%' then perform dl_private.push(sp,'Trip finished','Thank you for riding with Dropin. Check that you have all your things.',cu,tg,3600,false);
    elsif b like 'Delivered.%' then perform dl_private.push(cp,'Package delivered','Delivered at '||to_||'. The code was correct.',cu,tg,86400);
    elsif b like 'Marked delivered without the code%' then perform dl_private.push(cp,'Did the package arrive?',drv||' marked it delivered without the code. Tap to confirm or report a problem.',cu,tg,86400);
    elsif b like 'Not delivered:%' or b like 'Trip stopped:%' then perform dl_private.push(cp,case when ride then 'Your trip was stopped' else 'Package not delivered' end,'Reason: '||dl_private.after_colon(b)||'.',cu,tg,86400);
    elsif b like 'Rider gave up this%' then perform dl_private.push(cp,drv||' had to cancel','We are finding you another '||case when ride then 'driver.' else 'rider.' end,cu,tg,1800);
    elsif b like 'Rider confirmed GH₵%' then perform dl_private.push(cp,'Payment confirmed',drv||' received '||amt||case when b like '%by MoMo%' then ' by MoMo.' else ' in cash.' end,cu,'pay'||s.id,3600,false);
    elsif b like 'Driver agreed to the stop%' then perform dl_private.push(sp,drv||' agreed to your stop','The price is now '||amt||'.',cu,tg,900);
    elsif b like 'Driver did not agree to the stop%' then perform dl_private.push(sp,drv||' cannot make that stop','The trip and price stay the same.',cu,tg,900);
    elsif b like 'Driver asked to end the trip here%' then perform dl_private.push(sp,drv||' asks to end the trip here','Agree only if you want to get down here. Tap to answer.',cu,tg,600,true,true);
    elsif b like 'Trip ended early%' then perform dl_private.push(sp,'Trip ended here','The price stays '||amt||'.',cu,tg,1800);
    elsif b like 'Missed in-app call%' then perform dl_private.push(case when ride or s.picked_at is null then sp else dl_private.phones_link(s.id) end,'Missed call from '||drv,'Tap to call back or chat.',cu,'call'||s.id,1800);
    end if;
  elsif new.who='customer' then
    if b like '%cancelled this%' then perform dl_private.push(rp,case when ride then 'Ride cancelled' else 'Delivery cancelled' end,cus||' cancelled'||case when strpos(b,': ')>0 then ': '||dl_private.after_colon(b) else '' end||'. You can take a new request.',ru,tg,1800);
    elsif b like 'Passenger asked for a stop%' then perform dl_private.push(rp,cus||' asks for an extra stop',substr(b,strpos(b,' stop at ')+9)||'. Stop safely, then answer.',ru,tg,600,true,true);
    elsif b like 'Passenger asked to end the trip%' then perform dl_private.push(rp,cus||' wants to get down here','Stop where it is safe. You are paid the full '||amt||'.',ru,tg,600,true,true);
    elsif b like 'Passenger agreed to end%' then perform dl_private.push(rp,cus||' agreed to end the trip','Collect '||amt||'.',ru,tg,900);
    elsif b like 'Passenger did not agree%' or b like 'Passenger wants to continue%' then perform dl_private.push(rp,'Continue the trip',cus||' wants to go on to '||to_||'.',ru,tg,600);
    elsif b like 'Passenger took back%' then perform dl_private.push(rp,'Extra stop cancelled','Go on as before.',ru,tg,600);
    elsif b like 'Passenger skipped the stop%' then perform dl_private.push(rp,'Stop skipped','Go on to '||to_||'. The price stays the same.',ru,tg,600);
    elsif b like 'Missed in-app call%' then perform dl_private.push(rp,'Missed call','Your '||case when ride then 'passenger' else 'customer' end||' tried to call. Call back when it is safe.',ru,'call'||s.id,1800);
    end if;
  elsif b like 'The office closed this%' then
    perform dl_private.push(cp,'The office closed this '||case when ride then 'ride' else 'delivery' end,case when strpos(b,': ')>0 then dl_private.after_colon(b) else 'Tap to see it.' end,cu,tg,86400); perform dl_private.push(rp,'The office closed this '||case when ride then 'ride' else 'delivery' end,'You can take a new request.',ru,tg,3600);
  elsif b like 'Problem settled%' then
    perform dl_private.push(cp,'Your problem is settled',dl_private.after_colon(b),cu,'prob'||s.id,86400); perform dl_private.push(rp,'A reported problem is settled',dl_private.after_colon(b),ru,'prob'||s.id,86400);
  end if;
  if new.kind='event' and b like '% reported a problem: %' then perform dl_private.push(dl_private.phones('office',null),case when new.who='rider' then 'Driver' else 'Customer' end||' reported a problem',dl_private.after_colon(b),'office/','prob'||s.id,86400); end if;
  return null;
exception when others then raise warning 'dropin push: %',sqlerrm; return null; end $function$;
CREATE OR REPLACE FUNCTION dl_private.push_once(key text)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$ begin insert into public.dl_push_once(k) values(key) on conflict do nothing; return found; end $function$;
CREATE OR REPLACE FUNCTION dl_private.push_request()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare e text[]; was uuid; ttl int:=extract(epoch from dl_private.wait_for(new.kind))::int; h text; n int; x record;
begin
  if tg_op='UPDATE' then if old.status='searching' and old.created_at=new.created_at then return null; end if; select rider into was from public.dl_runs where id=old.run_id; end if;
  h:=case when new.kind='ride' then 'New ride: ' else 'New package: ' end||'GH₵'||trim_scale(new.fee);
  select count(*),coalesce(array_agg(f.endpoint) filter(where f.endpoint is not null),'{}') into n,e from public.dl_runs r join public.dl_accounts a on a.user_id=r.rider left join public.dl_push_for f on f.user_id=r.rider and f.page='rider'
    where r.online and r.vehicle=new.vehicle and a.rider_state='ok' and (new.kind='package' or a.ride_state='ok') and r.rider is distinct from new.sender and r.rider is distinct from was and r.pos_at>now()-interval '3 hours'
      and coalesce(dl_private.metres(new.from_lat,new.from_lng,r.lat,r.lng),0)<12000 and not exists(select 1 from public.dl_stops z join public.dl_runs y on y.id=z.run_id where y.rider=r.rider and z.status in('waiting','next','arrived'));
  if n>0 then perform dl_private.push(e,h,'From '||coalesce(nullif(new.from_place,''),'the pickup')||' to '||coalesce(nullif(new.place,''),'the drop-off')||', '||trim_scale(new.km)||' km.','rider/','req'||new.id,ttl,true,true);
  else for x in select a.user_id from public.dl_accounts a where a.vehicle=new.vehicle and a.rider_state='ok' and (new.kind='package' or a.ride_state='ok') and a.user_id is distinct from new.sender and a.user_id is distinct from was and exists(select 1 from public.dl_push_for where user_id=a.user_id and page='rider')
        and not exists(select 1 from public.dl_stops z join public.dl_runs y on y.id=z.run_id where y.rider=a.user_id and z.status in('waiting','next','arrived')) loop
      if dl_private.push_once('wake'||x.user_id||floor(extract(epoch from now())/3600)) then perform dl_private.push(dl_private.phones('rider',x.user_id),'A customer is waiting','No driver is online now. Go online to take '||case when new.kind='ride' then 'a ride' else 'a delivery' end||' from '||coalesce(nullif(new.from_place,''),'nearby')||'.','rider/','wake',ttl); end if; end loop; end if;
  return null;
exception when others then raise warning 'dropin push: %',sqlerrm; return null; end $function$;
CREATE OR REPLACE FUNCTION dl_private.settle_run(r uuid)
 RETURNS void
 LANGUAGE sql
 SET search_path TO ''
AS $function$ select null::void $function$;
CREATE OR REPLACE FUNCTION dl_private.state(s dl_stops)
 RETURNS text
 LANGUAGE sql
 STABLE
 SET search_path TO ''
AS $function$
  select case s.status when 'searching' then case when s.created_at<now()-case when s.kind='ride' then interval '15 minutes' else interval '1 hour' end then 'No rider found' else 'Finding a rider' end when 'cancelled' then 'Cancelled' when 'done' then 'Delivered' when 'failed' then 'Not delivered' when 'arrived' then 'At the drop-off'
    else case when s.picked_at is null then 'Rider coming to pickup' else 'On the way' end end $function$;
CREATE OR REPLACE FUNCTION dl_private.token()
 RETURNS text
 LANGUAGE sql
 SET search_path TO ''
AS $function$ select replace(gen_random_uuid()::text,'-','') $function$;
CREATE OR REPLACE FUNCTION dl_private.via_i(v jsonb)
 RETURNS integer
 LANGUAGE sql
 IMMUTABLE
 SET search_path TO ''
AS $function$ select min(o)::int-1 from jsonb_array_elements(v) with ordinality x(e,o) where e->>'out' is null $function$;
CREATE OR REPLACE FUNCTION dl_private.wait_for(k text)
 RETURNS interval
 LANGUAGE sql
 IMMUTABLE
 SET search_path TO ''
AS $function$ select case when k='ride' then interval '15 minutes' else interval '1 hour' end $function$;
CREATE OR REPLACE FUNCTION dl_private.waited(since timestamp with time zone)
 RETURNS numeric
 LANGUAGE sql
 STABLE
 SET search_path TO ''
AS $function$
  select round(wait_rate*least(60,greatest(0,floor(extract(epoch from now()-since)/60)-wait_free)),2) from public.dl_settings $function$;
CREATE OR REPLACE FUNCTION dl_private.words(d jsonb)
 RETURNS text
 LANGUAGE plpgsql
 IMMUTABLE
 SET search_path TO ''
AS $function$
declare t text:=btrim(coalesce(d->>'body','')); begin if t='' then raise exception 'Write a message first.'; end if; if length(t)>500 then raise exception 'That message is too long.'; end if; return t; end $function$;
CREATE OR REPLACE FUNCTION public.check_notify_key(k text)
 RETURNS boolean
 LANGUAGE sql
 SECURITY DEFINER
 SET search_path TO 'public', 'vault'
AS $function$
  select exists(select 1 from vault.decrypted_secrets where name='notify_key' and decrypted_secret=k)
$function$;
CREATE OR REPLACE FUNCTION public.dl_boss_docs(who uuid, ok boolean, seen timestamp with time zone, note text DEFAULT NULL::text, badge text DEFAULT NULL::text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
  perform dl_private.boss(); if ok is null then raise exception 'Unknown action.'; end if;
  if not ok and btrim(coalesce(dl_boss_docs.note,''))='' then raise exception 'Write what the driver has to change.'; end if;
  if ok and (coalesce(dl_boss_docs.badge,'')!~'^data:image/jpeg;base64,[A-Za-z0-9+/=]+$' or length(dl_boss_docs.badge)>60000) then raise exception 'The face photo did not load. Open the driver again.'; end if;
  if exists(select 1 from public.dl_driver_docs where user_id=who and sent_at is distinct from seen) then raise exception 'This driver sent new photos just now. Close this and compare again.'; end if;
  update public.dl_driver_docs x set badge=case when ok then dl_boss_docs.badge else x.badge end,badge_at=case when ok then now() else x.badge_at end,state=case when ok then 'ok' else 'fix' end,note=case when ok then null else left(btrim(dl_boss_docs.note),400) end,checked_at=now(),checked_by=auth.uid() where x.user_id=who; if not found then raise exception 'This driver has not sent photos yet.'; end if;
  if ok then update public.dl_accounts set rider_state='ok' where user_id=who and rider_state='pending'; end if; return '{"ok":true}';
end $function$;
CREATE OR REPLACE FUNCTION public.dl_boss_load()
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
  perform dl_private.boss();
  return jsonb_build_object('now',now(),'open',(select signup_open from public.dl_settings),
    'riders',(select coalesce(jsonb_agg(jsonb_build_object('id',a.user_id,'name',a.name,'phone',a.phone,'state',a.rider_state,'ride',a.ride_state,'plate',a.plate,'look',a.look,'docs',dl_private.docs(a.user_id),'twin',(select min(b.name) from public.dl_accounts b where b.user_id<>a.user_id and b.rider_state is not null and a.plate is not null and regexp_replace(b.plate,'[^A-Z0-9]','','g')=regexp_replace(a.plate,'[^A-Z0-9]','','g')),'vehicle',a.vehicle,'online',coalesce(r.online and r.pos_at>now()-interval '5 minutes',false),'lat',r.lat,'lng',r.lng,'pos_at',r.pos_at,'busy',(select count(*) from public.dl_stops where run_id=r.id and status in('waiting','next','arrived'))) order by a.rider_state='pending' desc,a.name),'[]')
      from public.dl_accounts a left join lateral(select * from public.dl_runs where rider=a.user_id order by created_at desc limit 1) r on true where a.rider_state is not null),
    'orders',(select coalesce(jsonb_agg(jsonb_build_object('id',s.id,'at',s.created_at,'state',dl_private.state(s),'status',s.status,'kind',s.kind,'took',s.accepted_at,'from',s.from_place,'to',s.place,'name',s.name,'fee',s.fee,'km',s.km,'dispute',s.dispute,'rider',r.rider_name,'a',jsonb_build_object('lat',s.from_lat,'lng',s.from_lng),'b',jsonb_build_object('lat',s.lat,'lng',s.lng)) order by s.dispute='open' desc nulls last,s.created_at desc),'[]')
      from (select * from public.dl_stops where created_at>now()-interval '7 days' or dispute='open' or status in('waiting','next','arrived') order by created_at desc limit 200) s left join public.dl_runs r on r.id=s.run_id));
end $function$;
CREATE OR REPLACE FUNCTION public.dl_boss_order(stop uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare s public.dl_stops;
begin
  perform dl_private.boss(); select * into s from public.dl_stops where id=stop; if not found then return null; end if;
  return jsonb_build_object('stop',to_jsonb(s)-array['track_token','sender','share'],'state',dl_private.state(s),'run',(select jsonb_build_object('name',rider_name,'phone',rider_phone,'vehicle',vehicle,'lat',lat,'lng',lng,'pos_at',pos_at) from public.dl_runs where id=s.run_id),
    'photos',case when s.run_id is null then '[]'::jsonb else dl_private.photos(s.run_id,s.id) end,'msgs',(select coalesce(jsonb_agg(jsonb_build_object('id',id,'s',stop_id,'w',who,'k',kind,'b',body,'at',at,'la',lat,'lo',lng) order by id),'[]') from public.dl_msgs where stop_id=s.id),
    'track',(select coalesce(jsonb_agg(jsonb_build_array(lat,lng,at) order by id),'[]') from public.dl_track where run_id=s.run_id and at between s.accepted_at and coalesce(s.closed_at,now())));
end $function$;
CREATE OR REPLACE FUNCTION public.dl_boss_ride(who uuid, state text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
  perform dl_private.boss(); if state is null or state not in('ok','off') then raise exception 'Unknown action.'; end if;
  if state='ok' and not exists(select 1 from public.dl_driver_docs d where d.user_id=who and d.state='ok') then raise exception 'Check the photos of this driver first.'; end if;
  update public.dl_accounts set ride_state=state where user_id=who and ride_state is not null; if not found then raise exception 'Rider not found.'; end if; return '{"ok":true}';
end $function$;
CREATE OR REPLACE FUNCTION public.dl_boss_rider(who uuid, state text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare s text; now_ text;
begin
  perform dl_private.boss(); if state is null or state not in('ok','off') then raise exception 'Unknown action.'; end if;
  select rider_state into now_ from public.dl_accounts where user_id=who and rider_state is not null; if not found then raise exception 'Rider not found.'; end if;
  select d.state into s from public.dl_driver_docs d where d.user_id=who;
  if state='ok' and now_='pending' and s is distinct from 'ok' then raise exception '%',case when s is null then 'This driver has not sent photos yet.' else 'Check the photos first.' end; end if;
  update public.dl_accounts set rider_state=case when state='ok' and now_='off' and s is distinct from 'ok' then 'pending' else dl_boss_rider.state end where user_id=who;
  if state='off' then update public.dl_runs set online=false where rider=who; end if; return '{"ok":true}';
end $function$;
CREATE OR REPLACE FUNCTION public.dl_call(token text, who text, act text, stop uuid DEFAULT NULL::uuid, call uuid DEFAULT NULL::uuid, sdp text DEFAULT NULL::text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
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
end $function$;
CREATE OR REPLACE FUNCTION public.dl_customer(token text, since bigint DEFAULT 0)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare s public.dl_stops; r public.dl_runs; near boolean; me boolean;
begin
  select * into s from public.dl_stops where track_token=token; if not found then return null; end if;
  select * into r from public.dl_runs where id=s.run_id; near:=s.status in('next','arrived'); me:=s.sender is not distinct from auth.uid() and auth.uid() is not null;
  return jsonb_build_object('vehicle',coalesce(r.vehicle,s.vehicle),'rider',coalesce(r.rider_name,''),'rider_phone',case when s.status in('waiting','next','arrived') and (me or s.kind='package') then coalesce(r.rider_phone,'') else '' end,'now',now(),'mine',me,'kind',s.kind,'call',(select jsonb_build_object('id',c.id) from public.dl_calls c where c.stop_id=s.id and c.dest=case when me then 'sender' else 'recipient' end and c.state='ringing' and c.at>now()-interval '45 seconds' order by c.at desc limit 1),'proof',case when s.status in('waiting','next','arrived') then dl_private.proof(r.rider) end,'look',case when s.status in('waiting','next','arrived') then (select look from public.dl_accounts where user_id=r.rider) end,'plate',case when s.status in('waiting','next','arrived') then (select plate from public.dl_accounts where user_id=r.rider) end,'momo',case when s.status='arrived' or (me and (s.pay_by='sender' or s.wait_fee>0) and s.status='next' and s.at_pickup is not null and s.picked_at is null) then (select jsonb_build_object('no',momo_no,'net',momo_net,'name',momo_name) from public.dl_accounts where user_id=r.rider and momo_no<>'') end,
    'stop',jsonb_build_object('id',s.id,'name',s.name,'phone',case when me then s.phone else '' end,'sender',s.from_name,'lat',s.lat,'lng',s.lng,'place',s.place,'landmark',s.landmark,'item',s.item,'cash',s.cash,'km',s.km,'fee',s.fee,'fee_paid',s.fee_paid,'pay_by',s.pay_by,'pay_how',s.pay_how,'paid',s.paid,
      'from',jsonb_build_object('lat',s.from_lat,'lng',s.from_lng,'place',s.from_place),'picked',s.picked_at,'at_pickup',s.at_pickup,'status',s.status,'old',s.created_at<now()-dl_private.wait_for(s.kind),'reason',s.reason,'via',s.via,'ask',s.ask,'end_ask',s.end_ask,'wait_fee',s.wait_fee,'pick_m',s.pick_m,'got',s.got_at,'share',case when me then s.share end,'created',s.created_at,
      'code',case when s.status in('done','failed','cancelled') or (s.kind='ride' and (not me or s.picked_at is not null)) then null else s.code end,'code_ok',s.code_ok,'arrived',s.arrived_at,'closed',s.closed_at,'dispute',s.dispute,'seen_rider',s.seen_rider),
    'photos',case when s.run_id is null then '[]'::jsonb else dl_private.photos(s.run_id,s.id) end,
    'pos',case when near and r.pos_at>now()-interval '30 minutes' then jsonb_build_object('lat',r.lat,'lng',r.lng,'acc',r.acc,'at',r.pos_at,'eta',r.eta_s) end,
    'msgs',case when s.run_id is null or (s.kind='ride' and not me) then '[]'::jsonb else dl_private.msgs(s.run_id,s.id,since) end);
end $function$;
CREATE OR REPLACE FUNCTION public.dl_customer_act(token text, act text, d jsonb DEFAULT '{}'::jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare s public.dl_stops;
begin
  select * into s from public.dl_stops where track_token=token for update; if not found then raise exception 'This link is not valid.'; end if;
  if s.kind='ride' and s.sender is distinct from auth.uid() then raise exception 'Only the passenger can do this.'; end if;
  if act='cancel' then
    if s.sender is null or s.sender is distinct from auth.uid() then raise exception 'Only the sender can cancel.'; end if;
    if s.picked_at is not null or s.status not in('searching','waiting','next') then raise exception '%',case when s.kind='ride' then 'The trip has started, so it cannot be cancelled. Use the chat.' else 'The rider already has the package, so it cannot be cancelled. Use the chat.' end; end if;
    perform dl_private.add(s,'customer','event',case when s.kind='ride' then 'The passenger cancelled this ride' else 'The sender cancelled this delivery' end||case when btrim(coalesce(d->>'body',''))<>'' then ': '||dl_private.words(d) else '' end); update public.dl_stops set status='cancelled',closed_at=now(),reason=left(btrim(coalesce(d->>'body','')),80) where id=s.id; return '{"ok":true}';
  elsif act='again' then
    if s.sender is null or s.sender is distinct from auth.uid() or s.status<>'searching' then raise exception 'This request cannot be repeated.'; end if; update public.dl_stops set created_at=now() where id=s.id; return '{"ok":true}';
  end if;
  if act='how' then
    if d->>'how' is null or d->>'how' not in('cash','momo') or d->>'end' is null or d->>'end' not in('pickup','door') then raise exception 'Choose cash or MoMo.'; end if;
    if d->>'end'='pickup' and s.sender is distinct from auth.uid() then raise exception 'Only the sender can change this.'; end if;
    if s.paid ? (d->>'end') or s.status in('done','failed','cancelled') then raise exception 'This is already paid or closed.'; end if;
    update public.dl_stops set pay_how=pay_how||jsonb_build_object(d->>'end',d->>'how') where id=s.id; return '{"ok":true}';
  end if;
  if act in('askstop','unask','skip','end','unend','endyes','endno') then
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
  if s.run_id is null then raise exception 'You can chat once a rider accepts.'; end if;
  if act='say' then perform dl_private.add(s,'customer','msg',dl_private.words(d));
  elsif act='problem' then perform dl_private.add(s,'customer','event','Customer reported a problem: '||dl_private.words(d)); update public.dl_stops set dispute='open' where id=s.id;
  else raise exception 'Unknown action.'; end if;
  return '{"ok":true}';
end $function$;
CREATE OR REPLACE FUNCTION public.dl_doc_file(n text, op text)
 RETURNS boolean
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare u text:=auth.uid()::text;
begin
  if u is null then return false; end if;
  if op='read' and (public.is_admin() or exists(select 1 from public.dl_accounts where user_id=auth.uid() and 'admin'=any(roles))) then return true; end if;
  if split_part(n,'/',1)<>u then return false; end if; if op='read' then return true; end if;
  if op='add' then return n~('^'||u||'/(face|car|plate|licence)-[0-9a-f-]{36}\.jpg$') and (select count(*) from storage.objects where bucket_id='driver-docs' and name like u||'/%')<40; end if;
  return op='del' and not exists(select 1 from public.dl_driver_docs where user_id=auth.uid() and n in(face,car,plate_pic,licence));
end $function$;
CREATE OR REPLACE FUNCTION public.dl_face(t text)
 RETURNS text
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  select d.badge from public.dl_stops s join public.dl_runs r on r.id=s.run_id join public.dl_driver_docs d on d.user_id=r.rider where length(t)>10 and (s.track_token=t or s.share=t) and s.status in('waiting','next','arrived') limit 1 $function$;
CREATE OR REPLACE FUNCTION public.dl_join(role text, name text DEFAULT ''::text, phone text DEFAULT ''::text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
  if auth.uid() is null then raise exception 'Sign in first.'; end if;
  if role not in('business','rider','customer') then raise exception 'Unknown account type.'; end if;
  if not (select signup_open from public.dl_settings) and not exists(select 1 from public.dl_accounts a where a.user_id=auth.uid() and role=any(a.roles)) then raise exception 'New accounts are closed for now.'; end if;
  insert into public.dl_accounts as a(user_id,name,phone,roles) values(auth.uid(),left(btrim(coalesce(dl_join.name,'')),60),left(regexp_replace(coalesce(dl_join.phone,''),'\D','','g'),15),array[role])
    on conflict(user_id) do update set roles=case when role=any(a.roles) then a.roles else a.roles||role end,name=coalesce(nullif(excluded.name,''),a.name),phone=coalesce(nullif(excluded.phone,''),a.phone);
  return public.dl_me();
end $function$;
CREATE OR REPLACE FUNCTION public.dl_keep(kind text, token text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare x uuid;
begin
  if not exists(select 1 from public.dl_accounts where user_id=auth.uid() and kind=any(roles)) then raise exception 'Sign in first.'; end if;
  if kind='rider' then select id into x from public.dl_runs where rider_token=token; else select id into x from public.dl_stops where track_token=token; end if;
  if x is null then raise exception 'This link is not valid.'; end if;
  insert into public.dl_saved(user_id,kind,ref) values(auth.uid(),dl_keep.kind,x) on conflict do nothing; return '{"ok":true}';
end $function$;
CREATE OR REPLACE FUNCTION public.dl_kept(kind text)
 RETURNS jsonb
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  select coalesce(jsonb_agg(j),'[]') from (
    select jsonb_build_object('token',r.rider_token,'at',r.created_at,'title',coalesce(nullif(r.biz,''),'Delivery run'),'state',case when r.ended_at is null then 'Open' else 'Finished' end) j,v.at
      from public.dl_saved v join public.dl_runs r on r.id=v.ref where dl_kept.kind='rider' and v.kind='rider' and v.user_id=auth.uid()
    union all select jsonb_build_object('token',s.track_token,'at',r.created_at,'title',coalesce(nullif(r.biz,''),'Delivery'),'state',case s.status when 'done' then 'Delivered' when 'failed' then 'Not delivered' when 'arrived' then 'Rider at your gate' else case when s.status='next' and r.started_at is not null then 'On the way' when s.picked_at is not null then 'Picked up' else 'Getting ready' end end),v.at
      from public.dl_saved v join public.dl_stops s on s.id=v.ref join public.dl_runs r on r.id=s.run_id where dl_kept.kind='customer' and v.kind='customer' and v.user_id=auth.uid()
    order by at desc limit 50) q $function$;
CREATE OR REPLACE FUNCTION public.dl_me()
 RETURNS jsonb
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  select jsonb_build_object('open',(select signup_open from public.dl_settings),'office',public.is_admin(),'me',(select jsonb_build_object('id',user_id,'name',name,'phone',phone,'roles',roles,'rider',rider_state,'vehicle',vehicle,'docs',dl_private.docs(user_id)) from public.dl_accounts where user_id=auth.uid())) $function$;
CREATE OR REPLACE FUNCTION public.dl_nearby(kind text)
 RETURNS jsonb
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  select coalesce(jsonb_agg(distinct jsonb_build_object('v',r.vehicle,'lat',round(r.lat::numeric,3),'lng',round(r.lng::numeric,3))),'[]') from public.dl_runs r join public.dl_accounts a on a.user_id=r.rider
  where r.online and a.rider_state='ok' and r.pos_at>now()-interval '2 minutes' and dl_private.area(r.lat,r.lng) is not null and (dl_nearby.kind is distinct from 'ride' or a.ride_state='ok')
    and not exists(select 1 from public.dl_stops s where s.run_id=r.id and s.status in('waiting','next','arrived')) $function$;
CREATE OR REPLACE FUNCTION public.dl_office_act(stop uuid, act text, d jsonb DEFAULT '{}'::jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare s public.dl_stops;
begin
  perform dl_private.boss(); select * into s from public.dl_stops where id=stop for update; if not found then raise exception 'Trip not found.'; end if;
  if act='say' then if s.run_id is null then raise exception 'No rider has this yet.'; end if; perform dl_private.add(s,'office','msg',dl_private.words(d));
  elsif act='settle' then if s.dispute is distinct from 'open' then raise exception 'There is no open problem here.'; end if;
    perform dl_private.add(s,'office','event','Problem settled: '||dl_private.words(d)); update public.dl_stops set dispute='settled' where id=s.id;
  elsif act='cancel' then if s.status in('done','failed','cancelled') then raise exception 'This is already closed.'; end if;
    perform dl_private.add(s,'office','event','The office closed this '||case when s.kind='ride' then 'ride' else 'delivery' end||case when btrim(coalesce(d->>'body',''))<>'' then ': '||dl_private.words(d) else '' end);
    update public.dl_stops set status='cancelled',closed_at=now(),reason=left('Closed by the office'||case when btrim(coalesce(d->>'body',''))<>'' then ': '||btrim(d->>'body') else '' end,80) where id=s.id;
  else raise exception 'Unknown action.'; end if; return '{"ok":true}';
end $function$;
CREATE OR REPLACE FUNCTION public.dl_order(p jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare a float8:=(p->'from'->>'lat')::float8; b float8:=(p->'from'->>'lng')::float8; c float8:=(p->'to'->>'lat')::float8; d float8:=(p->'to'->>'lng')::float8; k numeric:=round((p->>'km')::numeric,1); ph text; rp text; s public.dl_stops;
begin
  if auth.uid() is null or not exists(select 1 from public.dl_accounts where user_id=auth.uid()) then raise exception 'Sign in first.'; end if;
  if p->>'ref' is not null then select * into s from public.dl_stops where sender=auth.uid() and ref=(p->>'ref')::uuid; if found then return jsonb_build_object('token',s.track_token); end if; end if; -- the same request sent twice is one order
  if p->>'kind'='ride' then
    if exists(select 1 from public.dl_stops where sender=auth.uid() and kind='ride' and (status in('waiting','next','arrived') or (status='searching' and created_at>now()-interval '15 minutes'))) then raise exception 'You already have a ride. Finish or cancel it first.'; end if;
    p:=p||jsonb_build_object('pay_by','recipient','cash',null,'phone',p->>'my_phone','name',(select name from public.dl_accounts where user_id=auth.uid()),'item',case when p->>'vehicle'='car' and p->>'people' in('2','3','4') then (p->>'people')||' passengers' else '1 passenger' end);
  end if;
  if a is null or b is null or dl_private.area(a,b) is null then raise exception 'The pickup point is outside our area.'; end if;
  if c is null or d is null or dl_private.area(c,d) is null then raise exception 'The drop-off is outside our area.'; end if;
  if dl_private.metres(a,b,c,d)<50 then raise exception 'Pickup and drop-off are the same place.'; end if;
  if k is null or k*1000<dl_private.metres(a,b,c,d)*0.9-100 or k>80 then raise exception 'The distance does not look right. Choose the places again.'; end if;
  ph:=left(regexp_replace(coalesce(p->>'my_phone',''),'\D','','g'),15); rp:=left(regexp_replace(coalesce(p->>'phone',''),'\D','','g'),15);
  if length(ph)<9 then raise exception 'Add your phone number.'; end if; if length(rp)<9 then raise exception 'Add the recipient''s phone number.'; end if;
  if (select count(*) from public.dl_stops where sender=auth.uid() and created_at>now()-interval '1 day')>=40 or (select count(*) from public.dl_stops where sender=auth.uid() and status='searching' and created_at>now()-interval '1 hour')>=6 then raise exception 'You have too many open requests. Wait for a rider or cancel one.'; end if;
  update public.dl_accounts set phone=ph where user_id=auth.uid();
  insert into public.dl_stops(seq,track_token,code,status,sender,vehicle,item,from_lat,from_lng,from_place,from_name,from_phone,from_note,lat,lng,place,name,phone,landmark,cash,km,fee,pay_by,fee_paid,pay_how,kind,ref)
  values(0,dl_private.token(),dl_private.code(),'searching',auth.uid(),case when p->>'vehicle'='car' then 'car' else 'bike' end,left(coalesce(p->>'item',''),120),a,b,left(coalesce(p->'from'->>'place',''),120),
    (select name from public.dl_accounts where user_id=auth.uid()),ph,left(coalesce(p->>'from_note',''),300),c,d,left(coalesce(p->'to'->>'place',''),120),left(coalesce(p->>'name',''),80),rp,left(coalesce(p->>'landmark',''),300),
    least(20000,greatest(0,coalesce(nullif(p->>'cash','')::numeric,0))),k,dl_private.fee(k),case when p->>'pay_by'='recipient' then 'recipient' else 'sender' end,coalesce(p->>'pay_by','')<>'recipient',case when p->>'pay_how'='momo' then '{"pickup":"momo","door":"momo"}'::jsonb else '{"pickup":"cash","door":"cash"}'::jsonb end,case when p->>'kind'='ride' then 'ride' else 'package' end,(p->>'ref')::uuid) returning * into s;
  return jsonb_build_object('token',s.track_token);
end $function$;
CREATE OR REPLACE FUNCTION public.dl_orders()
 RETURNS jsonb
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  select coalesce(jsonb_agg(jsonb_build_object('token',s.track_token,'at',s.created_at,'from',s.from_place,'to',s.place,'name',s.name,'state',dl_private.state(s),'mine',s.sender=auth.uid(),'kind',s.kind,'vehicle',s.vehicle,'fee',s.fee,
      'a',jsonb_build_object('lat',s.from_lat,'lng',s.from_lng),'b',jsonb_build_object('lat',s.lat,'lng',s.lng)) order by s.created_at desc),'[]')
  from (select * from public.dl_stops where auth.uid() is not null and (sender=auth.uid() or id in(select ref from public.dl_saved where user_id=auth.uid() and kind='customer')) order by created_at desc limit 40) s $function$;
CREATE OR REPLACE FUNCTION public.dl_photo_slot(n text)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  select exists(select 1 from public.dl_photos where id::text||'.jpg'=n and not ready and at>now()-interval '30 minutes') $function$;
CREATE OR REPLACE FUNCTION public.dl_push_done(sent bigint[], gone text[])
 RETURNS void
 LANGUAGE sql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$ delete from public.dl_push_devs where endpoint=any(gone); delete from public.dl_push_out where id=any(sent) $function$;
CREATE OR REPLACE FUNCTION public.dl_push_key()
 RETURNS text
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$ select decrypted_secret::jsonb->>'pub' from vault.decrypted_secrets where name='dl_vapid' $function$;
CREATE OR REPLACE FUNCTION public.dl_push_off(endpoint text, pages text[])
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
  delete from public.dl_push_for f where f.endpoint=dl_push_off.endpoint and f.page=any(pages); if 'customer'=any(pages) then delete from public.dl_push_links l where l.endpoint=dl_push_off.endpoint; end if;
  delete from public.dl_push_devs d where d.endpoint=dl_push_off.endpoint and not exists(select 1 from public.dl_push_for f where f.endpoint=d.endpoint) and not exists(select 1 from public.dl_push_links l where l.endpoint=d.endpoint); return '{"ok":true}';
end $function$;
CREATE OR REPLACE FUNCTION public.dl_push_on(p jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare u uuid:=auth.uid(); e text:=p->>'endpoint'; g text:=p->>'page'; t public.dl_stops;
begin
  if e is null or g is null or g not in('customer','rider','office') then raise exception 'Notifications could not be turned on.'; end if;
  if p->>'token' is not null then select * into t from public.dl_stops where track_token=p->>'token'; end if;
  if g='office' then perform dl_private.boss(); elsif g='rider' then if u is null or not exists(select 1 from public.dl_accounts where user_id=u and 'rider'=any(roles)) then raise exception 'Sign in as a driver first.'; end if;
  elsif u is null and t.id is null then raise exception 'Sign in first.'; end if;
  insert into public.dl_push_devs(endpoint,p256dh,auth) values(e,p->>'p256dh',p->>'auth') on conflict(endpoint) do update set p256dh=excluded.p256dh,auth=excluded.auth,at=now();
  if u is not null then insert into public.dl_push_for(endpoint,page,user_id) values(e,g,u) on conflict(endpoint,page) do update set user_id=excluded.user_id,at=now();
    delete from public.dl_push_for f where f.user_id=u and f.page=g and f.endpoint not in(select endpoint from public.dl_push_for where user_id=u and page=g order by at desc limit 8); end if;
  if t.id is not null and t.kind='package' and t.sender is distinct from u then insert into public.dl_push_links(endpoint,stop_id) values(e,t.id) on conflict do nothing; end if;
  return '{"ok":true}';
end $function$;
CREATE OR REPLACE FUNCTION public.dl_push_take()
 RETURNS jsonb
 LANGUAGE sql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
  with q as(select id from public.dl_push_out where taken_at is null and at+make_interval(secs=>ttl)>now() order by id limit 200 for update skip locked), t as(update public.dl_push_out o set taken_at=now() from q where o.id=q.id returning o.*)
  select coalesce(jsonb_agg(jsonb_build_object('id',t.id,'e',t.endpoint,'k',d.p256dh,'a',d.auth,'m',t.msg,'ttl',t.ttl,'high',t.high) order by t.id),'[]') from t join public.dl_push_devs d on d.endpoint=t.endpoint $function$;
CREATE OR REPLACE FUNCTION public.dl_push_test(endpoint text, page text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
  update public.dl_push_devs d set tested_at=now() where d.endpoint=dl_push_test.endpoint and (tested_at is null or tested_at<now()-interval '15 seconds'); if not found then raise exception 'Wait a few seconds and try again.'; end if;
  perform dl_private.push(array[endpoint],'Dropin notifications work','You will get your alerts here.',case page when 'rider' then 'rider/' when 'office' then 'office/' else './' end,'test',120); return '{"ok":true}';
end $function$;
CREATE OR REPLACE FUNCTION public.dl_push_vapid(v jsonb DEFAULT NULL::jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare x text;
begin
  perform pg_advisory_xact_lock(771204); select decrypted_secret into x from vault.decrypted_secrets where name='dl_vapid';
  if x is null and v is not null then perform vault.create_secret(v::text,'dl_vapid'); x:=v::text; end if; return x::jsonb;
end $function$;
CREATE OR REPLACE FUNCTION public.dl_rider(token text, since bigint DEFAULT 0, pos jsonb DEFAULT NULL::jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare r public.dl_runs; la float8; lo float8; ac int; last public.dl_track; n int; ok boolean;
begin
  select * into r from public.dl_runs where rider_token=token; if not found then return null; end if;
  if pos is not null then
    la:=(pos->>'lat')::float8; lo:=(pos->>'lng')::float8; ac:=least((pos->>'acc')::float8,100000)::int;
    if la between -90 and 90 and lo between -180 and 180 then
      update public.dl_runs set lat=la,lng=lo,acc=ac,eta_s=case when pos->>'eta' is not null then least((pos->>'eta')::float8,86400)::int end,pos_at=now() where id=r.id returning * into r;
      select * into last from public.dl_track where run_id=r.id order by id desc limit 1;
      if last.id is null or (last.at<now()-interval '20 seconds' and (dl_private.metres(last.lat,last.lng,la,lo)>25 or last.at<now()-interval '5 minutes')) then insert into public.dl_track(run_id,lat,lng,acc) values(r.id,la,lo,ac); end if;
    end if;
  end if;
  select count(*) into n from public.dl_stops where run_id in(select id from public.dl_runs where rider=r.rider) and status in('waiting','next','arrived'); ok:=exists(select 1 from public.dl_accounts where user_id=r.rider and rider_state='ok');
  return jsonb_build_object('vehicle',r.vehicle,'name',r.rider_name,'online',r.online and ok,'ok',ok,'now',now(),
    'ride',(select jsonb_build_object('state',ride_state,'plate',plate,'look',look) from public.dl_accounts where user_id=r.rider),'momo',(select jsonb_build_object('no',momo_no,'net',momo_net,'name',momo_name) from public.dl_accounts where user_id=r.rider and momo_no<>''),'call',(select jsonb_build_object('id',c.id,'stop',c.stop_id) from public.dl_calls c join public.dl_stops z on z.id=c.stop_id where z.run_id=r.id and c.dest='rider' and c.state='ringing' and c.at>now()-interval '45 seconds' order by c.at desc limit 1),'today',(select jsonb_build_object('n',count(*),'fees',coalesce(sum(fee+case when kind='package' then wait_fee else 0 end),0),'items',coalesce(sum(cash),0)) from public.dl_stops where run_id=r.id and status='done'),
    'locked',n>0,'offers',case when r.online and ok and r.pos_at>now()-interval '10 minutes' then (select coalesce(jsonb_agg(o),'[]') from (select jsonb_build_object('id',id,'kind',kind,'from',from_place,'to',place,'via',(select coalesce(jsonb_agg(e->>'place' order by o),'[]') from jsonb_array_elements(via) with ordinality v(e,o)),'item',item,'km',km,'fee',fee,'cash',cash,'pay_by',pay_by,'pay_how',pay_how,'at',created_at,'a',jsonb_build_object('lat',from_lat,'lng',from_lng),'b',jsonb_build_object('lat',lat,'lng',lng),
        'away',dl_private.metres(from_lat,from_lng,r.lat,r.lng)) o from public.dl_stops where status='searching' and vehicle=r.vehicle and created_at>now()-dl_private.wait_for(kind) and (kind='package' or exists(select 1 from public.dl_accounts where user_id=r.rider and ride_state='ok')) and sender is distinct from r.rider and dl_private.metres(from_lat,from_lng,r.lat,r.lng)<12000 order by dl_private.metres(from_lat,from_lng,r.lat,r.lng) nulls last,created_at limit 8) q) else '[]'::jsonb end,
    'stops',(select coalesce(jsonb_agg(to_jsonb(s)-array['run_id','track_token','code','code_tries','sender','ref','share']-case when s.status in('done','cancelled') then array['phone','from_phone'] else array[]::text[] end order by accepted_at),'[]') from public.dl_stops s where s.run_id=r.id and (s.status in('waiting','next','arrived') or s.closed_at>now()-interval '12 hours')),
    'photos',dl_private.photos(r.id,null),'msgs',dl_private.msgs(r.id,null,since));
end $function$;
CREATE OR REPLACE FUNCTION public.dl_rider_accept(token text, stop uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare r public.dl_runs; s public.dl_stops; a public.dl_accounts;
begin
  select * into r from public.dl_runs where rider_token=token for update; if not found then raise exception 'This rider link is not valid.'; end if;
  select * into a from public.dl_accounts where user_id=r.rider for update; -- one accept at a time for each rider, on every phone
  if exists(select 1 from public.dl_stops where id=stop and run_id=r.id and status in('waiting','next','arrived')) then return '{"ok":true}'; end if; -- the first answer got lost; it is already theirs
  if not r.online or a.rider_state is distinct from 'ok' then raise exception 'Go online first.'; end if;
  if exists(select 1 from public.dl_stops x join public.dl_runs y on y.id=x.run_id where y.rider=r.rider and x.status in('waiting','next','arrived')) then raise exception 'End your current trip before you accept another.'; end if;
  if exists(select 1 from public.dl_stops where id=stop and sender=r.rider) then raise exception 'You cannot accept your own request.'; end if;
  if a.ride_state is distinct from 'ok' and exists(select 1 from public.dl_stops where id=stop and kind='ride') then raise exception 'The office has not approved you to carry passengers.'; end if;
  update public.dl_stops set run_id=r.id,seq=(select coalesce(max(seq),0)+1 from public.dl_stops where run_id=r.id),status='waiting',accepted_at=now(),at_pickup=null,seen_rider=0,reason=''
    where id=stop and status='searching' and vehicle=r.vehicle and created_at>now()-dl_private.wait_for(kind) returning * into s;
  if s.id is null then raise exception 'This request is no longer available.'; end if;
  perform dl_private.add(s,'rider','event',coalesce(nullif(r.rider_name,''),'A rider')||case when s.kind='ride' then ' accepted this ride' else ' accepted this delivery' end); return '{"ok":true}';
end $function$;
CREATE OR REPLACE FUNCTION public.dl_rider_act(token text, stop uuid, act text, d jsonb DEFAULT '{}'::jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare r public.dl_runs; s public.dl_stops; la float8:=(d->>'lat')::float8; lo float8:=(d->>'lng')::float8; ac float8:=coalesce((d->>'acc')::float8,9999); m int; late text:='';
begin
  select * into r from public.dl_runs where rider_token=token; if not found then raise exception 'This rider link is not valid.'; end if;
  select * into s from public.dl_stops where id=stop and run_id=r.id for update; if not found then raise exception 'Stop not found.'; end if;
  if la is not null and not(la between -90 and 90 and lo between -180 and 180) then la:=null; end if;
  if la is not null then m:=dl_private.metres(la,lo,s.lat,s.lng); end if;
  if d->>'offline' is not null then late:=' (sent later; the phone had no signal at '||left(d->>'offline',5)||')'; end if;
  if act='say' then perform dl_private.add(s,'rider','msg',dl_private.words(d)); return '{"ok":true}'; end if;
  if act='seen' then update public.dl_stops set seen_rider=greatest(seen_rider,(d->>'id')::bigint) where id=s.id; return '{"ok":true}'; end if;
  if act='problem' then perform dl_private.add(s,'rider','event','Rider reported a problem: '||dl_private.words(d),la,lo); update public.dl_stops set dispute='open' where id=s.id; return '{"ok":true}'; end if;
  if s.status in('done','failed','cancelled') then raise exception 'This stop is already closed.'; end if;
  if s.kind='ride' and act in('arrived','movepin','done') and s.picked_at is null then raise exception 'Start the trip first.'; end if;
  if act in('arrived','movepin','done') and s.picked_at is null then raise exception 'Take the pickup photo of this package first.'; end if;
  if act='done' and s.kind='package' and not exists(select 1 from public.dl_photos where stop_id=s.id and kind='delivery' and ready) then raise exception 'Take the delivery photo first.'; end if;
  if act='done' and dl_private.owed(s,'door')>0 and not s.paid ? 'door' then raise exception 'Confirm the payment first.'; end if;
  if s.kind='ride' and act in('arrived','movepin') and s.status<>'arrived' and dl_private.via_i(s.via) is not null then raise exception 'There is still a stop to make first.'; end if;
  if s.kind='ride' and act='movepin' and coalesce(m,9999)>300 then raise exception 'Ask the passenger to agree to end the trip here.'; end if;
  if act='movepin' and dl_private.area(la,lo) is null then raise exception 'That spot is outside our area.'; end if;
  if act in('atpickup','release') and s.picked_at is not null then raise exception 'You already have this package.'; end if;
  if act='atpickup' then
    if la is null then raise exception 'Turn on location to mark arrival.'; end if; m:=dl_private.metres(la,lo,s.from_lat,s.from_lng);
    if m>60+least(ac,60) and d->>'sure' is null then return jsonb_build_object('ok',false,'far',m); end if;
    update public.dl_stops set at_pickup=coalesce(at_pickup,now()),pick_m=coalesce(pick_m,m),status='next' where id=s.id; update public.dl_stops set status='waiting' where run_id=r.id and status in('next','arrived') and id<>s.id;
    perform dl_private.add(s,'rider','event','Rider is at the pickup point, '||dl_private.far(m)||' from the pin'||late,la,lo);
  elsif act='start' then
    if s.kind<>'ride' then raise exception 'This is not a ride.'; end if; if s.at_pickup is null then raise exception 'Mark that you have arrived first.'; end if; if s.picked_at is not null then return '{"ok":true}'; end if;
    if s.code_tries>=5 then raise exception 'Too many wrong codes. Check that this is the right passenger, then call the office.'; end if;
    if d->>'code' is distinct from s.code then update public.dl_stops set code_tries=code_tries+1 where id=s.id; return jsonb_build_object('ok',false,'wrong',true,'left',4-s.code_tries); end if;
    declare w numeric:=case when s.pick_m<=150 then dl_private.waited(s.at_pickup) else 0 end; begin
      update public.dl_stops set picked_at=now(),code_ok=true,wait_fee=wait_fee+w,fee=fee+w where id=s.id;
      perform dl_private.add(s,'rider','event','Trip started. The passenger''s code was correct'||case when w>0 then '. Waiting at pickup: GH₵'||trim_scale(w) else '' end,la,lo); end;
  elsif act='got' then
    if s.kind<>'package' then raise exception 'This is only for packages.'; end if; if s.at_pickup is null then raise exception 'Mark that you have arrived first.'; end if; if s.got_at is not null then return '{"ok":true}'; end if;
    declare w numeric:=0; begin
      if late='' and s.pick_m<=150 then select round(wait_rate*least(60,greatest(0,floor(extract(epoch from now()-s.at_pickup)/60)-pack_free)),2) into w from public.dl_settings; end if;
      update public.dl_stops set got_at=now(),wait_fee=w where id=s.id;
      perform dl_private.add(s,'rider','event','Rider has the package'||case when w>0 then '. Waiting at pickup: GH₵'||trim_scale(w)||', paid by the sender' else '' end||late,la,lo); end;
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
      end if; end;
  elsif act='paid' then
    declare e text:=case when s.picked_at is null then 'pickup' else 'door' end; begin
      if d->>'how' is null or d->>'how' not in('cash','momo') then raise exception 'Choose cash or MoMo.'; end if;
      if dl_private.owed(s,e)<=0 then raise exception 'There is nothing to collect here.'; end if;
      if (e='pickup' and s.at_pickup is null) or (e='door' and s.status<>'arrived') then raise exception 'Mark that you have arrived first.'; end if;
      if s.paid ? e then return '{"ok":true}'; end if;
      update public.dl_stops set paid=paid||jsonb_build_object(e,jsonb_build_object('how',d->>'how','amt',dl_private.owed(s,e),'at',now())) where id=s.id;
      perform dl_private.add(s,'rider','event','Rider confirmed GH₵'||trim_scale(dl_private.owed(s,e))||' received '||case when d->>'how'='momo' then 'by MoMo' else 'in cash' end||late,la,lo);
    end;
  elsif act='release' then
    perform dl_private.add(s,'rider','event',case when s.kind='ride' then 'Rider gave up this ride: ' else 'Rider gave up this delivery: ' end||dl_private.words(d)||case when s.paid ? 'pickup' then '. Rider says the fee was given back' else '' end,la,lo); update public.dl_stops set run_id=null,status='searching',created_at=now(),accepted_at=null,at_pickup=null,pick_m=null,ask=null,got_at=null,wait_fee=0,share=null,paid='{}',reason=left(dl_private.words(d),80) where id=s.id;
  elsif act='next' then
    update public.dl_runs set started_at=coalesce(started_at,now()) where id=r.id;
    update public.dl_stops set status='waiting' where run_id=r.id and status in('next','arrived') and id<>s.id;
    update public.dl_stops set status='next' where id=s.id;
    perform dl_private.add(s,'rider','event',case when s.picked_at is null then 'Rider is coming to the pickup point' when s.kind='ride' then 'Trip is on the way' else 'Rider is on the way with the package' end||late);
  elsif act='arrived' then
    if m is null then raise exception 'Turn on location to mark arrival.'; end if;
    if m>60+least(ac,60) then
      perform dl_private.add(s,'rider','event','Rider pressed arrived, but was '||dl_private.far(m)||' from the pin'||late,la,lo); return jsonb_build_object('ok',false,'far',m); end if;
    update public.dl_stops set status='waiting' where run_id=r.id and status in('next','arrived') and id<>s.id;
    update public.dl_stops set status='arrived',arrived_at=coalesce(arrived_at,now()),arrived_m=m where id=s.id;
    perform dl_private.add(s,'rider','event','Rider arrived, '||dl_private.far(m)||' from the pin'||late,la,lo);
  elsif act='movepin' then
    if m is null or ac>40 then raise exception 'Your position is not exact enough. Step into the open and try again.'; end if;
    update public.dl_stops set lat=la,lng=lo,moved_m=moved_m+m,gap=0,status='arrived',arrived_at=coalesce(arrived_at,now()),arrived_m=0 where id=s.id;
    perform dl_private.add(s,'rider','event','Rider says the pin was wrong and moved it '||dl_private.far(m)||late,la,lo);
  elsif act='done' then
    if d->>'code' is not null then
      if s.code_tries>=5 then raise exception 'Too many wrong codes. Deliver without the code and give the reason.'; end if;
      if d->>'code'<>s.code then
        update public.dl_stops set code_tries=code_tries+1 where id=s.id;
        if late='' then return jsonb_build_object('ok',false,'wrong',true,'left',4-s.code_tries); end if;
        d:=d-'code'||'{"body":"the code typed without signal did not match"}';
      end if;
    end if;
    update public.dl_stops set status='done',code_ok=(s.kind='ride' or d->>'code' is not null),closed_at=now(),closed_m=m where id=s.id;
    perform dl_private.add(s,'rider','event',case when s.kind='ride' then 'Trip finished' when d->>'code' is not null then 'Delivered. The customer''s code was correct' else 'Marked delivered without the code: '||dl_private.words(d) end||'. Rider was '||dl_private.far(m)||' from the pin'||late,la,lo);
  elsif act='failed' then
    update public.dl_stops set status='failed',reason=left(dl_private.words(d),80),closed_at=now(),closed_m=m where id=s.id;
    perform dl_private.add(s,'rider','event',case when s.kind='ride' then 'Trip stopped: ' else 'Not delivered: ' end||dl_private.words(d)||'. Rider was '||dl_private.far(m)||' from the pin'||late,la,lo);
  else raise exception 'Unknown action.'; end if;
  if act in('done','failed') then
    update public.dl_stops set status='next' where id=(select id from public.dl_stops where run_id=r.id and false limit 1) and not exists(select 1 from public.dl_stops where run_id=r.id and status in('next','arrived'));
    perform dl_private.settle_run(r.id);
  end if;
  return '{"ok":true}';
end $function$;
CREATE OR REPLACE FUNCTION public.dl_rider_apply(name text, phone text, vehicle text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare p text:=left(regexp_replace(coalesce(dl_rider_apply.phone,''),'\D','','g'),15);
begin
  if btrim(coalesce(dl_rider_apply.name,''))='' then raise exception 'Enter your full name.'; end if; if length(p)<9 then raise exception 'Enter your phone number.'; end if;
  if dl_rider_apply.vehicle is null or dl_rider_apply.vehicle not in('bike','car') then raise exception 'Choose your vehicle.'; end if;
  perform public.dl_join('rider',dl_rider_apply.name,p);
  update public.dl_accounts a set vehicle=dl_rider_apply.vehicle,rider_state=coalesce(a.rider_state,'pending') where a.user_id=auth.uid();
  return public.dl_me();
end $function$;
CREATE OR REPLACE FUNCTION public.dl_rider_docs(d jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare u uuid:=auth.uid(); a public.dl_accounts; v text:=d->>'vehicle'; k text; f text; l text;
  nm text:=left(btrim(coalesce(d->>'name','')),60); ph text:=left(regexp_replace(coalesce(d->>'phone',''),'\D','','g'),15);
  pl text:=upper(btrim(regexp_replace(coalesce(d->>'plate',''),'\s+',' ','g'))); mk text:=left(btrim(regexp_replace(coalesce(d->>'make',''),'\s+',' ','g')),40); co text:=left(btrim(coalesce(d->>'colour','')),18); lt date;
begin
  if u is null then raise exception 'Sign in first.'; end if;
  if nm='' then raise exception 'Enter your full name.'; end if; if length(ph)<9 then raise exception 'Enter your phone number.'; end if;
  if v is null or v not in('bike','car') then raise exception 'Choose your vehicle.'; end if;
  if length(mk)<3 then raise exception 'Enter the make and model, for example Toyota Vitz.'; end if; if length(co)<3 then raise exception 'Choose the colour.'; end if;
  if pl!~'^[A-Z0-9][A-Z0-9 -]{3,14}$' then raise exception 'Check the number plate.'; end if;
  begin lt:=(d->>'licence_to')::date; exception when others then lt:=null; end; if lt is null then raise exception 'Enter the date your licence expires.'; end if; if lt<=current_date then raise exception 'Your licence has expired. Renew it first.'; end if; if lt>current_date+interval '15 years' then raise exception 'Check the expiry date of your licence.'; end if;
  foreach k in array array['face','licence','car','plate'] loop f:=d->>(case k when 'plate' then 'plate_pic' else k end);
    if f is null or f!~('^'||u||'/'||k||'-[0-9a-f-]{36}\.jpg$') or not exists(select 1 from storage.objects where bucket_id='driver-docs' and name=f) then
      raise exception '%',case k when 'face' then 'Add the photo of your face.' when 'licence' then 'Add the photo of your driver''s licence.' when 'car' then 'Add the photo of your vehicle.' else 'Add the photo of your number plate.' end; end if; end loop;
  perform public.dl_join('rider',nm,ph); select * into a from public.dl_accounts where user_id=u for update;
  if a.rider_state='off' then raise exception 'The office has paused your account. Call them first.'; end if;
  if exists(select 1 from public.dl_stops s join public.dl_runs r on r.id=s.run_id where r.rider=u and s.status in('waiting','next','arrived')) then raise exception 'Finish your trip first, then change your vehicle.'; end if;
  l:=co||' '||mk;
  insert into public.dl_driver_docs(user_id,face,car,plate_pic,licence,licence_to,vehicle,colour,make,plate) values(u,d->>'face',d->>'car',d->>'plate_pic',d->>'licence',lt,v,co,mk,pl)
    on conflict(user_id) do update set face=excluded.face,car=excluded.car,plate_pic=excluded.plate_pic,licence=excluded.licence,licence_to=excluded.licence_to,vehicle=excluded.vehicle,colour=excluded.colour,make=excluded.make,plate=excluded.plate,state='sent',note=null,sent_at=now(),checked_at=null,checked_by=null;
  -- another vehicle means the office has to approve passengers again
  update public.dl_accounts x set name=nm,phone=ph,rider_state=coalesce(x.rider_state,'pending'),
    ride_state=case when x.ride_state='ok' and (x.plate is distinct from pl or x.vehicle is distinct from v) then 'pending' else x.ride_state end,vehicle=v,plate=pl,look=l where x.user_id=u;
  return public.dl_me();
end $function$;
CREATE OR REPLACE FUNCTION public.dl_rider_momo(no text, net text, name text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare n text:=regexp_replace(coalesce(no,''),'\D','','g');
begin
  if n!~'^233\d{9}$' then raise exception 'Check the MoMo number. It should have 10 digits.'; end if;
  if net is null or net not in('MTN','Telecel','AT') then raise exception 'Choose the network.'; end if;
  if btrim(coalesce(dl_rider_momo.name,''))='' then raise exception 'Enter the name on the MoMo account.'; end if;
  update public.dl_accounts set momo_no=n,momo_net=net,momo_name=left(btrim(dl_rider_momo.name),60) where user_id=auth.uid() and rider_state is not null; if not found then raise exception 'Sign in as a rider first.'; end if;
  return '{"ok":true}';
end $function$;
CREATE OR REPLACE FUNCTION public.dl_rider_online(token text, up boolean)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin update public.dl_runs set online=up where rider_token=token and rider is not null; if not found then raise exception 'This rider link is not valid.'; end if; return '{"ok":true}'; end $function$;
CREATE OR REPLACE FUNCTION public.dl_rider_photo(token text, stop uuid, kind text, d jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare r public.dl_runs; s public.dl_stops; la float8:=(d->>'lat')::float8; lo float8:=(d->>'lng')::float8; i uuid;
begin
  select * into r from public.dl_runs where rider_token=token; if not found then raise exception 'This rider link is not valid.'; end if;
  select * into s from public.dl_stops where id=stop and run_id=r.id; if not found then raise exception 'Stop not found.'; end if;
  if s.status in('done','failed','cancelled') then raise exception 'This stop is already closed.'; end if;
  if s.kind='ride' then raise exception 'Rides do not need photos.'; end if;
  if kind not in('pickup','delivery') then raise exception 'Unknown photo.'; end if;
  if kind='pickup' and s.picked_at is null and dl_private.owed(s,'pickup')>0 and not s.paid ? 'pickup' then raise exception 'Confirm the delivery fee first.'; end if;
  if kind='delivery' and s.picked_at is null then raise exception 'Take the pickup photo first.'; end if;
  if la is null or lo is null or not(la between -90 and 90 and lo between -180 and 180) then raise exception 'Turn on location. Every photo needs the place it was taken.'; end if;
  if (select count(*) from public.dl_photos where stop_id=s.id)>=12 then raise exception 'Too many photos for this package.'; end if;
  insert into public.dl_photos(run_id,stop_id,kind,lat,lng,acc,far_m,taken_at) values(r.id,s.id,kind,la,lo,least((d->>'acc')::float8,100000)::int,
    case when kind='pickup' then dl_private.metres(la,lo,s.from_lat,s.from_lng) else dl_private.metres(la,lo,s.lat,s.lng) end,
    greatest(r.created_at,least(now(),coalesce((d->>'taken')::timestamptz,now())))) returning id into i;
  return jsonb_build_object('id',i);
end $function$;
CREATE OR REPLACE FUNCTION public.dl_rider_photo_done(token text, photo uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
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
end $function$;
CREATE OR REPLACE FUNCTION public.dl_rider_plate(plate text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare p text:=upper(btrim(regexp_replace(coalesce(dl_rider_plate.plate,''),'\s+',' ','g')));
begin
  if p!~'^[A-Z0-9][A-Z0-9 -]{3,14}$' then raise exception 'Check the number plate.'; end if;
  update public.dl_accounts a set ride_state=case when a.ride_state='off' then 'off' when a.ride_state='ok' and a.plate=p then 'ok' else 'pending' end,plate=p where a.user_id=auth.uid() and a.rider_state='ok'; if not found then raise exception 'The office has to approve you as a rider first.'; end if;
  return '{"ok":true}';
end $function$;
CREATE OR REPLACE FUNCTION public.dl_rider_shift()
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare a public.dl_accounts; r public.dl_runs;
begin
  select * into a from public.dl_accounts where user_id=auth.uid() for update; if not found or a.rider_state is distinct from 'ok' then raise exception 'The office has not approved you as a rider yet.'; end if;
  select x.* into r from public.dl_runs x where x.rider=auth.uid() and (x.created_at>now()-interval '16 hours' or exists(select 1 from public.dl_stops s where s.run_id=x.id and s.status in('waiting','next','arrived')))
    order by exists(select 1 from public.dl_stops s where s.run_id=x.id and s.status in('waiting','next','arrived')) desc,x.created_at desc limit 1;
  if r.id is null then insert into public.dl_runs(office,rider,rider_token,rider_name,rider_phone,vehicle,opened_at,started_at) values(auth.uid(),auth.uid(),dl_private.token(),a.name,a.phone,a.vehicle,now(),now()) returning * into r;
  else update public.dl_runs set rider_name=a.name,rider_phone=a.phone,vehicle=a.vehicle where id=r.id; end if;
  update public.dl_runs set online=false where rider=auth.uid() and id<>r.id and online;
  return jsonb_build_object('token',r.rider_token);
end $function$;
CREATE OR REPLACE FUNCTION public.dl_rider_vehicle(plate text, look text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare d public.dl_driver_docs;
begin
  select * into d from public.dl_driver_docs where user_id=auth.uid(); if not found then raise exception 'Add the photos of you and your vehicle first. Refresh this page to see where.'; end if;
  if regexp_replace(upper(coalesce(dl_rider_vehicle.plate,'')),'[^A-Z0-9]','','g')<>regexp_replace(d.plate,'[^A-Z0-9]','','g') then raise exception 'For another vehicle, send new photos first.'; end if;
  perform public.dl_rider_plate(d.plate); return '{"ok":true}';
end $function$;
CREATE OR REPLACE FUNCTION public.dl_rules()
 RETURNS jsonb
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  select jsonb_build_object('fee',(select fee_per_km from public.dl_settings),'wait_free',(select wait_free from public.dl_settings),'wait_rate',(select wait_rate from public.dl_settings),'pack_free',(select pack_free from public.dl_settings),'areas',(select jsonb_agg(jsonb_build_object('name',name,'lat',lat,'lng',lng,'km',km) order by seq) from public.dl_areas)) $function$;
CREATE OR REPLACE FUNCTION public.dl_share(token text, turn boolean)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare s public.dl_stops;
begin
  select * into s from public.dl_stops where track_token=token for update; if not found or auth.uid() is null or s.sender is distinct from auth.uid() then raise exception 'Only the passenger can share this trip.'; end if;
  if s.kind<>'ride' then raise exception 'This is only for rides.'; end if;
  if not turn then update public.dl_stops set share=null where id=s.id; return jsonb_build_object('share',null); end if;
  if s.status not in('waiting','next','arrived') then raise exception 'There is no trip to share now.'; end if;
  if s.share is null then update public.dl_stops set share=dl_private.token() where id=s.id returning * into s; end if;
  return jsonb_build_object('share',s.share);
end $function$;
CREATE OR REPLACE FUNCTION public.dl_shared(link text)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare s public.dl_stops; r public.dl_runs; live boolean;
begin
  select * into s from public.dl_stops where share=link and link is not null; if not found then return null; end if; live:=s.status in('waiting','next','arrived');
  if not live and (s.closed_at is null or s.closed_at<now()-interval '1 hour') then return '{"over":true}'; end if;
  select * into r from public.dl_runs where id=s.run_id;
  return jsonb_build_object('now',now(),'name',split_part(btrim(s.from_name),' ',1),'driver',split_part(btrim(coalesce(r.rider_name,'')),' ',1),'vehicle',s.vehicle,'status',s.status,'picked',s.picked_at,'at_pickup',s.at_pickup,'arrived',s.arrived_at,'closed',s.closed_at,'end_ask',s.end_ask,
    'from',jsonb_build_object('lat',s.from_lat,'lng',s.from_lng,'place',s.from_place),'to',jsonb_build_object('lat',s.lat,'lng',s.lng,'place',s.place),
    'via',(select coalesce(jsonb_agg(jsonb_build_object('lat',e->'lat','lng',e->'lng','place',e->'place','at',e->'at','out',e->'out') order by o),'[]') from jsonb_array_elements(s.via) with ordinality v(e,o) where e->>'skip' is null),
    'proof',case when live then dl_private.proof(r.rider) end,'look',(select look from public.dl_accounts where user_id=r.rider),'plate',(select plate from public.dl_accounts where user_id=r.rider),
    'pos',case when live and r.pos_at is not null then jsonb_build_object('lat',r.lat,'lng',r.lng,'at',r.pos_at) end);
end $function$;
CREATE OR REPLACE FUNCTION public.is_admin()
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $f$ select exists(select 1 from public.dl_staff where user_id=auth.uid()) $f$;

-- who may call what: nobody by default, then exactly what the app needs
revoke all on function dl_private.add(dl_stops,text,text,text,double precision,double precision) from public,anon,authenticated;
revoke all on function dl_private.after_colon(text) from public,anon,authenticated;
revoke all on function dl_private.area(double precision,double precision) from public,anon,authenticated;
revoke all on function dl_private.biz() from public,anon,authenticated;
revoke all on function dl_private.boss() from public,anon,authenticated;
revoke all on function dl_private.code() from public,anon,authenticated;
revoke all on function dl_private.docs(uuid) from public,anon,authenticated;
revoke all on function dl_private.far(integer) from public,anon,authenticated;
revoke all on function dl_private.fee(numeric) from public,anon,authenticated;
revoke all on function dl_private.frozen() from public,anon,authenticated;
revoke all on function dl_private.metres(double precision,double precision,double precision,double precision) from public,anon,authenticated;
revoke all on function dl_private.msgs(uuid,uuid,bigint) from public,anon,authenticated;
revoke all on function dl_private.owed(dl_stops,text) from public,anon,authenticated;
revoke all on function dl_private.phones(text,uuid) from public,anon,authenticated;
revoke all on function dl_private.phones_cust(dl_stops,boolean) from public,anon,authenticated;
revoke all on function dl_private.phones_link(uuid) from public,anon,authenticated;
revoke all on function dl_private.photos(uuid,uuid) from public,anon,authenticated;
revoke all on function dl_private.proof(uuid) from public,anon,authenticated;
revoke all on function dl_private.push(text[],text,text,text,text,integer,boolean,boolean) from public,anon,authenticated;
revoke all on function dl_private.push_account() from public,anon,authenticated;
revoke all on function dl_private.push_call() from public,anon,authenticated;
revoke all on function dl_private.push_clock() from public,anon,authenticated;
revoke all on function dl_private.push_docs() from public,anon,authenticated;
revoke all on function dl_private.push_msg() from public,anon,authenticated;
revoke all on function dl_private.push_once(text) from public,anon,authenticated;
revoke all on function dl_private.push_request() from public,anon,authenticated;
revoke all on function dl_private.settle_run(uuid) from public,anon,authenticated;
revoke all on function dl_private.state(dl_stops) from public,anon,authenticated;
revoke all on function dl_private.token() from public,anon,authenticated;
revoke all on function dl_private.via_i(jsonb) from public,anon,authenticated;
revoke all on function dl_private.wait_for(text) from public,anon,authenticated;
revoke all on function dl_private.waited(timestamp with time zone) from public,anon,authenticated;
revoke all on function dl_private.words(jsonb) from public,anon,authenticated;
revoke all on function public.check_notify_key(text) from public,anon,authenticated;
grant execute on function public.check_notify_key(text) to service_role;
revoke all on function public.dl_boss_docs(uuid,boolean,timestamp with time zone,text,text) from public,anon,authenticated;
grant execute on function public.dl_boss_docs(uuid,boolean,timestamp with time zone,text,text) to authenticated;
grant execute on function public.dl_boss_docs(uuid,boolean,timestamp with time zone,text,text) to service_role;
revoke all on function public.dl_boss_load() from public,anon,authenticated;
grant execute on function public.dl_boss_load() to authenticated;
grant execute on function public.dl_boss_load() to service_role;
revoke all on function public.dl_boss_order(uuid) from public,anon,authenticated;
grant execute on function public.dl_boss_order(uuid) to authenticated;
grant execute on function public.dl_boss_order(uuid) to service_role;
revoke all on function public.dl_boss_ride(uuid,text) from public,anon,authenticated;
grant execute on function public.dl_boss_ride(uuid,text) to authenticated;
grant execute on function public.dl_boss_ride(uuid,text) to service_role;
revoke all on function public.dl_boss_rider(uuid,text) from public,anon,authenticated;
grant execute on function public.dl_boss_rider(uuid,text) to authenticated;
grant execute on function public.dl_boss_rider(uuid,text) to service_role;
revoke all on function public.dl_call(text,text,text,uuid,uuid,text) from public,anon,authenticated;
grant execute on function public.dl_call(text,text,text,uuid,uuid,text) to anon;
grant execute on function public.dl_call(text,text,text,uuid,uuid,text) to authenticated;
grant execute on function public.dl_call(text,text,text,uuid,uuid,text) to service_role;
revoke all on function public.dl_customer(text,bigint) from public,anon,authenticated;
grant execute on function public.dl_customer(text,bigint) to anon;
grant execute on function public.dl_customer(text,bigint) to authenticated;
grant execute on function public.dl_customer(text,bigint) to service_role;
revoke all on function public.dl_customer_act(text,text,jsonb) from public,anon,authenticated;
grant execute on function public.dl_customer_act(text,text,jsonb) to anon;
grant execute on function public.dl_customer_act(text,text,jsonb) to authenticated;
grant execute on function public.dl_customer_act(text,text,jsonb) to service_role;
revoke all on function public.dl_doc_file(text,text) from public,anon,authenticated;
grant execute on function public.dl_doc_file(text,text) to authenticated;
grant execute on function public.dl_doc_file(text,text) to service_role;
revoke all on function public.dl_face(text) from public,anon,authenticated;
grant execute on function public.dl_face(text) to anon;
grant execute on function public.dl_face(text) to authenticated;
grant execute on function public.dl_face(text) to service_role;
revoke all on function public.dl_join(text,text,text) from public,anon,authenticated;
grant execute on function public.dl_join(text,text,text) to authenticated;
grant execute on function public.dl_join(text,text,text) to service_role;
revoke all on function public.dl_keep(text,text) from public,anon,authenticated;
grant execute on function public.dl_keep(text,text) to authenticated;
grant execute on function public.dl_keep(text,text) to service_role;
revoke all on function public.dl_kept(text) from public,anon,authenticated;
grant execute on function public.dl_kept(text) to service_role;
revoke all on function public.dl_me() from public,anon,authenticated;
grant execute on function public.dl_me() to anon;
grant execute on function public.dl_me() to authenticated;
grant execute on function public.dl_me() to service_role;
revoke all on function public.dl_nearby(text) from public,anon,authenticated;
grant execute on function public.dl_nearby(text) to anon;
grant execute on function public.dl_nearby(text) to authenticated;
grant execute on function public.dl_nearby(text) to service_role;
revoke all on function public.dl_office_act(uuid,text,jsonb) from public,anon,authenticated;
grant execute on function public.dl_office_act(uuid,text,jsonb) to authenticated;
grant execute on function public.dl_office_act(uuid,text,jsonb) to service_role;
revoke all on function public.dl_order(jsonb) from public,anon,authenticated;
grant execute on function public.dl_order(jsonb) to authenticated;
grant execute on function public.dl_order(jsonb) to service_role;
revoke all on function public.dl_orders() from public,anon,authenticated;
grant execute on function public.dl_orders() to authenticated;
grant execute on function public.dl_orders() to service_role;
revoke all on function public.dl_photo_slot(text) from public,anon,authenticated;
grant execute on function public.dl_photo_slot(text) to service_role;
revoke all on function public.dl_push_done(bigint[],text[]) from public,anon,authenticated;
grant execute on function public.dl_push_done(bigint[],text[]) to service_role;
revoke all on function public.dl_push_key() from public,anon,authenticated;
grant execute on function public.dl_push_key() to anon;
grant execute on function public.dl_push_key() to authenticated;
grant execute on function public.dl_push_key() to service_role;
revoke all on function public.dl_push_off(text,text[]) from public,anon,authenticated;
grant execute on function public.dl_push_off(text,text[]) to anon;
grant execute on function public.dl_push_off(text,text[]) to authenticated;
grant execute on function public.dl_push_off(text,text[]) to service_role;
revoke all on function public.dl_push_on(jsonb) from public,anon,authenticated;
grant execute on function public.dl_push_on(jsonb) to anon;
grant execute on function public.dl_push_on(jsonb) to authenticated;
grant execute on function public.dl_push_on(jsonb) to service_role;
revoke all on function public.dl_push_take() from public,anon,authenticated;
grant execute on function public.dl_push_take() to service_role;
revoke all on function public.dl_push_test(text,text) from public,anon,authenticated;
grant execute on function public.dl_push_test(text,text) to anon;
grant execute on function public.dl_push_test(text,text) to authenticated;
grant execute on function public.dl_push_test(text,text) to service_role;
revoke all on function public.dl_push_vapid(jsonb) from public,anon,authenticated;
grant execute on function public.dl_push_vapid(jsonb) to service_role;
revoke all on function public.dl_rider(text,bigint,jsonb) from public,anon,authenticated;
grant execute on function public.dl_rider(text,bigint,jsonb) to anon;
grant execute on function public.dl_rider(text,bigint,jsonb) to authenticated;
grant execute on function public.dl_rider(text,bigint,jsonb) to service_role;
revoke all on function public.dl_rider_accept(text,uuid) from public,anon,authenticated;
grant execute on function public.dl_rider_accept(text,uuid) to authenticated;
grant execute on function public.dl_rider_accept(text,uuid) to service_role;
revoke all on function public.dl_rider_act(text,uuid,text,jsonb) from public,anon,authenticated;
grant execute on function public.dl_rider_act(text,uuid,text,jsonb) to anon;
grant execute on function public.dl_rider_act(text,uuid,text,jsonb) to authenticated;
grant execute on function public.dl_rider_act(text,uuid,text,jsonb) to service_role;
revoke all on function public.dl_rider_apply(text,text,text) from public,anon,authenticated;
grant execute on function public.dl_rider_apply(text,text,text) to authenticated;
grant execute on function public.dl_rider_apply(text,text,text) to service_role;
revoke all on function public.dl_rider_docs(jsonb) from public,anon,authenticated;
grant execute on function public.dl_rider_docs(jsonb) to authenticated;
grant execute on function public.dl_rider_docs(jsonb) to service_role;
revoke all on function public.dl_rider_momo(text,text,text) from public,anon,authenticated;
grant execute on function public.dl_rider_momo(text,text,text) to authenticated;
grant execute on function public.dl_rider_momo(text,text,text) to service_role;
revoke all on function public.dl_rider_online(text,boolean) from public,anon,authenticated;
grant execute on function public.dl_rider_online(text,boolean) to authenticated;
grant execute on function public.dl_rider_online(text,boolean) to service_role;
revoke all on function public.dl_rider_photo(text,uuid,text,jsonb) from public,anon,authenticated;
grant execute on function public.dl_rider_photo(text,uuid,text,jsonb) to anon;
grant execute on function public.dl_rider_photo(text,uuid,text,jsonb) to authenticated;
grant execute on function public.dl_rider_photo(text,uuid,text,jsonb) to service_role;
revoke all on function public.dl_rider_photo_done(text,uuid) from public,anon,authenticated;
grant execute on function public.dl_rider_photo_done(text,uuid) to anon;
grant execute on function public.dl_rider_photo_done(text,uuid) to authenticated;
grant execute on function public.dl_rider_photo_done(text,uuid) to service_role;
revoke all on function public.dl_rider_plate(text) from public,anon,authenticated;
grant execute on function public.dl_rider_plate(text) to service_role;
revoke all on function public.dl_rider_shift() from public,anon,authenticated;
grant execute on function public.dl_rider_shift() to authenticated;
grant execute on function public.dl_rider_shift() to service_role;
revoke all on function public.dl_rider_vehicle(text,text) from public,anon,authenticated;
grant execute on function public.dl_rider_vehicle(text,text) to authenticated;
grant execute on function public.dl_rider_vehicle(text,text) to service_role;
revoke all on function public.dl_rules() from public,anon,authenticated;
grant execute on function public.dl_rules() to anon;
grant execute on function public.dl_rules() to authenticated;
grant execute on function public.dl_rules() to service_role;
revoke all on function public.dl_share(text,boolean) from public,anon,authenticated;
grant execute on function public.dl_share(text,boolean) to authenticated;
grant execute on function public.dl_share(text,boolean) to service_role;
revoke all on function public.dl_shared(text) from public,anon,authenticated;
grant execute on function public.dl_shared(text) to anon;
grant execute on function public.dl_shared(text) to authenticated;
grant execute on function public.dl_shared(text) to service_role;
revoke all on function public.is_admin() from public,anon,authenticated;
grant execute on function public.is_admin() to anon;
grant execute on function public.is_admin() to authenticated;
grant execute on function public.is_admin() to service_role;

CREATE TRIGGER dl_msgs_frozen BEFORE UPDATE ON public.dl_msgs FOR EACH ROW EXECUTE FUNCTION dl_private.frozen();
CREATE TRIGGER dl_track_frozen BEFORE UPDATE ON public.dl_track FOR EACH ROW EXECUTE FUNCTION dl_private.frozen();
CREATE TRIGGER dl_msgs_push AFTER INSERT ON public.dl_msgs FOR EACH ROW EXECUTE FUNCTION dl_private.push_msg();
CREATE TRIGGER dl_stops_push AFTER INSERT OR UPDATE OF status, created_at ON public.dl_stops FOR EACH ROW WHEN ((new.status = 'searching'::text)) EXECUTE FUNCTION dl_private.push_request();
CREATE TRIGGER dl_calls_push AFTER INSERT ON public.dl_calls FOR EACH ROW WHEN ((new.state = 'ringing'::text)) EXECUTE FUNCTION dl_private.push_call();
CREATE TRIGGER dl_driver_docs_push AFTER INSERT OR UPDATE ON public.dl_driver_docs FOR EACH ROW EXECUTE FUNCTION dl_private.push_docs();
CREATE TRIGGER dl_accounts_push AFTER UPDATE OF rider_state, ride_state ON public.dl_accounts FOR EACH ROW EXECUTE FUNCTION dl_private.push_account();

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('delivery-proof','delivery-proof',true,800000,array['image/jpeg']),('driver-docs','driver-docs',false,1500000,array['image/jpeg']);
create policy "driver photos add" on storage.objects for insert to authenticated with check (((bucket_id = 'driver-docs'::text) AND dl_doc_file(name, 'add'::text)));
create policy "driver photos open" on storage.objects for select to authenticated using (((bucket_id = 'driver-docs'::text) AND dl_doc_file(name, 'read'::text)));
create policy "driver photos remove" on storage.objects for delete to authenticated using (((bucket_id = 'driver-docs'::text) AND dl_doc_file(name, 'del'::text)));

select cron.schedule('dropin-push','* * * * *','select dl_private.push_clock()');
select cron.schedule('cron-log','17 3 * * *','delete from cron.job_run_details where end_time<now()-interval ''2 days''');
