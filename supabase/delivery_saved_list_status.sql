do $m$ declare d text; a text:=$a$when 'next' then 'On the way' else 'Waiting' end$a$; begin
  d:=pg_get_functiondef('public.dl_kept(text)'::regprocedure);
  if length(d)-length(replace(d,a,''))<>length(a) then raise exception 'does not match'; end if;
  execute replace(d,a,$b$else case when s.status='next' and r.started_at is not null then 'On the way' when s.picked_at is not null then 'Picked up' else 'Getting ready' end end$b$);
end $m$;
