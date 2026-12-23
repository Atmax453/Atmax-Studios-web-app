// @ts-nocheck
// Sends Creator Program and booking emails. Reads email_queue rows with kind and status 'note'.
import { createClient } from "npm:@supabase/supabase-js@2";
import nodemailer from "npm:nodemailer@6.9.14";
import { Buffer } from "node:buffer";
import { make } from "https://atmaxstudios.com/assets/mail/notes.mjs";

Deno.serve(async (req) => {
  const key = req.headers.get("x-notify-key") || "";
  const sb = createClient(Deno.env.get("SUPABASE_URL"), Deno.env.get("SUPABASE_SERVICE_ROLE_KEY"));
  const ok = key ? await sb.rpc("check_notify_key", { k: key }) : { data: false };
  if (ok.data !== true) return new Response("not allowed", { status: 401 });
  const pass = Deno.env.get("SMTP_PASS"), user = Deno.env.get("SMTP_USER") || "atmaxstudios@gmail.com";
  if (!pass) return new Response(JSON.stringify({ waiting: "SMTP_PASS is not set" }), { status: 200 });
  const { data: rows } = await sb.from("email_queue").select("*").eq("kind", "note").eq("status", "note").lt("attempts", 5).order("id").limit(20);
  if (!rows || !rows.length) return new Response(JSON.stringify({ sent: 0 }), { status: 200 });
  const tx = nodemailer.createTransport({ host: "smtp.gmail.com", port: 465, secure: true, auth: { user, pass } });
  let sent = 0;
  for (const row of rows) {
    // claim the row first, so two runs at once never send the same email twice
    const c = await sb.from("email_queue").update({ status: "sending", attempts: row.attempts + 1 }).eq("id", row.id).eq("status", "note").select("id");
    if (!c.data || !c.data.length) continue;
    const p = row.payload || {};
    try {
      let src = null;
      if (p.bk) { const r = await sb.rpc("bk_mail_data", { i: p.bk.id }); if (r.error) throw r.error; src = r.data; }
      const m = await make(p, src, new Date().toISOString().slice(0, 10));
      if (!m) { await sb.from("email_queue").update({ status: "skipped", error: "nothing to send for this booking now" }).eq("id", row.id); continue; }
      await tx.sendMail({ from: `"ATMAX STUDIOS" <${user}>`, to: row.to_email, subject: m.subject.replace(/[\r\n]+/g, " "), text: m.text, html: m.html, attachments: m.files.map((f) => ({ ...f, content: Buffer.from(f.content) })) });
      await sb.from("email_queue").update({ status: "sent", sent_at: new Date().toISOString(), error: null }).eq("id", row.id);
      sent++;
    } catch (e) {
      await sb.from("email_queue").update({ status: "note", error: String((e && e.message) || e).slice(0, 300) }).eq("id", row.id);
    }
  }
  return new Response(JSON.stringify({ sent }), { status: 200 });
});
