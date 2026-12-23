-- Package photos are saved only by the delivery-photo function.
drop policy "delivery photos add" on storage.objects;
revoke all on function public.dl_photo_slot(text) from public,anon,authenticated;
grant execute on function public.dl_photo_slot(text) to service_role;
