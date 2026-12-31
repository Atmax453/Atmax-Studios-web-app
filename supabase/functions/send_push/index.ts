// @ts-nocheck
// Delivers Dropin alerts from dl_push_out to phones. The database decides who gets what (delivery_push.sql).
import { createClient } from "npm:@supabase/supabase-js@2";
import { newKeys, send } from "./webpush.js";

Deno.serve(async (req) => {
  const key = req.headers.get("x-notify-key") || "";
  const sb = createClient(Deno.env.get("SUPABASE_URL"), Deno.env.get("SUPABASE_SERVICE_ROLE_KEY"));
  const ok = key ? await sb.rpc("check_notify_key", { k: key }) : { data: false };
  if (ok.data !== true) return new Response("not allowed", { status: 401 });
  // the keys are made here once and kept in the vault, so nobody ever has to copy them
  let v = await sb.rpc("dl_push_vapid", {});
  if (!v.error && !v.data) v = await sb.rpc("dl_push_vapid", { v: await newKeys() });
  if (v.error || !v.data) return new Response(JSON.stringify({ error: "no keys" }), { status: 500 });
  const { data: rows, error } = await sb.rpc("dl_push_take");
  if (error) return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  const seen = {}, sent = [], gone = [], bad = [];
  await Promise.all((rows || []).map(async (r) => {
    for (let i = 0; i < 3; i++) {
      try {
        const a = await send(r, v.data, seen);
        await a.body?.cancel();
        if (a.ok) return void sent.push(r.id);
        if (a.status === 404 || a.status === 410) return void gone.push(r.e);
        if (a.status < 500 && a.status !== 429) return void bad.push(a.status);
      } catch (_) {
        // no answer: try again below
      }
      await new Promise((k) => setTimeout(k, 700 * (i + 1)));
    }
    bad.push(0);
  }));
  await sb.rpc("dl_push_done", { sent, gone });
  return new Response(JSON.stringify({ sent: sent.length, gone: gone.length, bad }), { status: 200 });
});
