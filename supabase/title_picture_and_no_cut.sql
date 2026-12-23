alter table public.titles add column if not exists title_img text;
create or replace function public.trg_donation_split() returns trigger language plpgsql security definer set search_path='' as $$
begin
  if new.title_id is not null then new.house_pct:=0; new.house_amount:=0; new.owner_amount:=round(new.amount*0.9805,2); end if;
  return new; end $$;
revoke all on function public.trg_donation_split() from public,anon,authenticated;
create or replace trigger donation_split before insert on public.donations for each row execute function public.trg_donation_split();
create or replace function cr_private.fee(p bigint) returns numeric language sql stable set search_path='' as $$ select 0::numeric $$;
