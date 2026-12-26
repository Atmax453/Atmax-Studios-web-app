-- One account, one phone. The viewer can move the account to the phone in their hand; the old one is then logged out by the page.
create or replace function public.switch_device(d text) returns boolean
language plpgsql security definer set search_path to 'public' as $$
begin
  if auth.uid() is null or d is null or length(d) not between 8 and 80 then return false; end if;
  update profiles set device_id = d where id = auth.uid();
  return found;
end $$;
revoke all on function public.switch_device(text) from public, anon;
grant execute on function public.switch_device(text) to authenticated;
