// @ts-nocheck
const SITE="https://atmaxstudios.com";
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const money=(a,c)=>{const n=Number(a||0);const sym=!c||c==="GHS"?"GH₵":c+" ";return sym+n.toLocaleString("en-GB",{minimumFractionDigits:2,maximumFractionDigits:2})};
const dateOf=d=>{try{return new Date(d).toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"})}catch(e){return ""}};
const RED="#c8101e";
const btn=(href,label)=>`<table role="presentation" cellpadding="0" cellspacing="0" style="margin:22px 0 4px"><tr><td style="background:${RED};border-radius:8px"><a href="${href}" style="display:inline-block;padding:13px 26px;color:#ffffff;font:600 15px Arial,Helvetica,sans-serif;text-decoration:none">${esc(label)}</a></td></tr></table>`;
const wrap=(preheader,inner)=>`<!doctype html><html><body style="margin:0;padding:0;background:#f4eff1"><span style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(preheader)}</span>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4eff1"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:14px;overflow:hidden;font-family:Arial,Helvetica,sans-serif;color:#141012">
<tr><td style="background:${RED};padding:20px 28px"><a href="${SITE}" style="color:#ffffff;font:800 18px Arial,Helvetica,sans-serif;letter-spacing:.22em;text-decoration:none">YAABA</a></td></tr>
<tr><td style="padding:28px 28px 30px;font-size:15px;line-height:1.6">${inner}</td></tr>
<tr><td style="padding:16px 28px 24px;border-top:1px solid #eadde1;color:#6f6368;font-size:12px;line-height:1.5">You are getting this email because of activity on your YAABA account. Questions? Just reply to this email.<br>YAABA is owned by ATMAX STUDIOS, Ghana · <a href="${SITE}" style="color:#6f6368">atmaxstudios.com</a></td></tr>
</table></td></tr></table></body></html>`;
const filmCard=t=>`<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:18px 0;background:#faf6f7;border:1px solid #eadde1;border-radius:12px"><tr>${t.poster_url?`<td width="120" valign="top" style="padding:14px"><img src="${esc(t.poster_url)}" width="104" alt="${esc(t.title)} poster" style="display:block;width:104px;border-radius:8px"></td>`:""}<td valign="middle" style="padding:14px ${t.poster_url?"14px 14px 0":"14px"}"><div style="font:700 18px Arial,Helvetica,sans-serif">${esc(t.title)}</div><div style="color:#6f6368;font-size:13px;margin-top:4px">${esc([t.year,t.genre].filter(Boolean).join(" · "))}</div></td></tr></table>`;
const filmUrl=t=>`${SITE}/?film=${t.id}`;
const claimLine=(email)=>`<p style="margin:18px 0 0;padding:12px 14px;background:#fff6e0;border:1px solid #f0d58a;border-radius:8px;font-size:14px">You do not have an account yet. <a href="${SITE}/login/?m=up" style="color:#9a6a00;font-weight:600">Create one with this email address (${esc(email)})</a> and tap "This is me" on your profile to claim it.</p>`;

function build(kind,row,t,S){
  const p=row.payload||{},to=row.to_email;
  if(kind==="purchase"){
    return {subject:`Your receipt: ${t?t.title:"your film"}`,html:wrap(`You can watch ${t?t.title:"your film"} now.`,`<h1 style="margin:0 0 6px;font:700 22px Arial,Helvetica,sans-serif">${p.renewal?"Your access was renewed":"Thank you, your payment went through"}</h1><p style="margin:0;color:#6f6368">Here is your receipt.</p>${t?filmCard(t):""}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;border-top:1px solid #eadde1"><tr><td style="padding:10px 0;color:#6f6368">Amount paid</td><td align="right" style="padding:10px 0;font-weight:700">${money(p.amount,p.currency)}</td></tr>${p.label||p.days?`<tr><td style="padding:10px 0;color:#6f6368;border-top:1px solid #eadde1">Plan</td><td align="right" style="padding:10px 0;border-top:1px solid #eadde1">${esc(p.label||p.days+" days")}</td></tr>`:""}${p.expires_at?`<tr><td style="padding:10px 0;color:#6f6368;border-top:1px solid #eadde1">Access until</td><td align="right" style="padding:10px 0;border-top:1px solid #eadde1">${esc(dateOf(p.expires_at))}</td></tr>`:""}${p.reference?`<tr><td style="padding:10px 0;color:#6f6368;border-top:1px solid #eadde1">Reference</td><td align="right" style="padding:10px 0;border-top:1px solid #eadde1;font-size:12px">${esc(p.reference)}</td></tr>`:""}</table>${t?btn(filmUrl(t),"Watch now"):""}`)};
  }
  if(kind==="donation"){
    return {subject:p.ep?`You are an Executive Producer${t?" on "+t.title:""}`:`Thank you for supporting ${t?t.title:"this film"}`,html:wrap("Thank you for backing this film.",`<h1 style="margin:0 0 6px;font:700 22px Arial,Helvetica,sans-serif">${p.ep?"You are now an Executive Producer":"Thank you for your support"}</h1><p style="margin:0;color:#6f6368">${money(p.amount,p.currency)} received${p.ep&&p.credit_name?`. Your credit will read <b>${esc(p.credit_name)}</b>.`:"."}</p>${t?filmCard(t):""}<p style="margin:0">Your support goes to the film and its makers. We appreciate you.</p>${t?btn(filmUrl(t),"See the film"):""}`)};
  }
  if(kind==="credit"){
    return {subject:`You have been added to ${t?t.title:"a film"}`,html:wrap(`You are credited${p.role?" as "+p.role:""}.`,`<h1 style="margin:0 0 6px;font:700 22px Arial,Helvetica,sans-serif">You have been added to a film</h1><p style="margin:0">${esc(p.name||"You")} is now credited${p.role?` as <b>${esc(p.role)}</b>`:""} on <b>${t?esc(t.title):"a film"}</b>.</p>${t?filmCard(t):""}${t?btn(filmUrl(t),"See the film"):""}${p.claimed?`<p style="margin:14px 0 0;color:#6f6368;font-size:14px">The film now appears on your profile.</p>`:claimLine(to)}`)};
  }
  if(kind==="verified"){
    const photo=p.photo_url?`<img src="${esc(p.photo_url)}" width="96" height="96" alt="${esc(p.name)}" style="display:block;margin:0 auto;width:96px;height:96px;border-radius:48px;border:4px solid #e7b94a;object-fit:cover">`:`<div style="margin:0 auto;width:96px;height:96px;line-height:96px;border-radius:48px;border:4px solid #e7b94a;background:#efe6e9;color:#6f6368;font:800 38px Arial,Helvetica,sans-serif;text-align:center">${esc((p.name||"?").charAt(0).toUpperCase())}</div>`;
    return {subject:"You are now verified on YAABA",html:wrap("Your profile now carries the gold verified badge.",`<h1 style="margin:0 0 6px;font:700 22px Arial,Helvetica,sans-serif;text-align:center">Congratulations, you are verified</h1><p style="margin:0 0 18px;color:#6f6368;text-align:center">Your profile now carries the gold verified badge.</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#e7b94a;background:linear-gradient(145deg,#ffe58f,#d4981b);border-radius:16px"><tr><td style="padding:3px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#1a1013;border-radius:14px"><tr><td align="center" style="padding:28px 20px"><div style="margin:0 auto 14px">${photo}</div><div style="color:#ffffff;font:700 22px Arial,Helvetica,sans-serif">${esc(p.name||"")}</div><div style="margin-top:12px"><span style="display:inline-block;background:#e7b94a;background:linear-gradient(145deg,#ffe58f,#d4981b);color:#2b1c02;border-radius:999px;padding:6px 16px;font:700 13px Arial,Helvetica,sans-serif;letter-spacing:.04em">&#10003; Verified on YAABA</span></div></td></tr></table></td></tr></table>
<p style="margin:20px 0 0">The badge shows next to your name in search, on film pages and on your profile, so viewers know it is really you.</p>${btn(`${SITE}/?person=${p.person_id}`,"View your profile")}${p.claimed?"":claimLine(to)}`)};
  }
  if(kind==="profile"){
    return {subject:"Your profile was updated",html:wrap("Your changes are saved.",`<h1 style="margin:0 0 6px;font:700 22px Arial,Helvetica,sans-serif">Your profile was updated</h1><p style="margin:0">The changes to <b>${esc(p.name||"your profile")}</b> are saved and now show on YAABA.</p>${btn(`${SITE}/?person=${p.person_id}`,"View your profile")}<p style="margin:16px 0 0;color:#6f6368;font-size:13px">Did not make this change? Reset your password right away: open the sign in page and tap Forgot password.</p>`)};
  }
  return null;
}

import { createClient } from "npm:@supabase/supabase-js@2";
import nodemailer from "npm:nodemailer@6.9.14";

const SWITCH={purchase:"em_purchase",donation:"em_purchase",verified:"em_verified",credit:"em_credit",profile:"em_profile"};

Deno.serve(async (req) => {
  const key = req.headers.get("x-notify-key") || "";
  const sb = createClient(Deno.env.get("SUPABASE_URL"), Deno.env.get("SUPABASE_SERVICE_ROLE_KEY"));
  const ok = key ? await sb.rpc("check_notify_key", { k: key }) : { data: false };
  if (ok.data !== true) return new Response("not allowed", { status: 401 });
  const pass = Deno.env.get("SMTP_PASS");
  const user = Deno.env.get("SMTP_USER") || "atmaxstudios@gmail.com";
  if (!pass) return new Response(JSON.stringify({ waiting: "SMTP_PASS is not set yet" }), { status: 200 });

  const { data: st } = await sb.from("settings").select("data").eq("id", 1).single();
  const S = (st && st.data) || {};
  const { data: rows } = await sb.from("email_queue").select("*")
    .or("status.eq.pending,and(status.eq.failed,attempts.lt.5)").order("id").limit(20);
  if (!rows || !rows.length) return new Response(JSON.stringify({ sent: 0 }), { status: 200 });

  const tx = nodemailer.createTransport({ host: "smtp.gmail.com", port: 465, secure: true, auth: { user, pass } });
  const from = `"${(S.brand || "YAABA")}" <${user}>`;
  let sent = 0;
  for (const row of rows) {
    const sw = SWITCH[row.kind];
    if (sw && (S[sw] === false || S[sw] === "false")) {
      await sb.from("email_queue").update({ status: "skipped", error: "switched off in admin" }).eq("id", row.id);
      continue;
    }
    try {
      let t = null;
      const tid = row.payload && row.payload.title_id;
      if (tid) {
        const r = await sb.from("titles").select("id,title,year,genre,poster_url").eq("id", tid).single();
        t = r.data || null;
      }
      const m = build(row.kind, row, t, S);
      if (!m) { await sb.from("email_queue").update({ status: "skipped", error: "unknown kind" }).eq("id", row.id); continue; }
      await tx.sendMail({ from, to: row.to_email, subject: m.subject, html: m.html });
      await sb.from("email_queue").update({ status: "sent", sent_at: new Date().toISOString(), error: null, attempts: row.attempts + 1 }).eq("id", row.id);
      sent++;
    } catch (e) {
      await sb.from("email_queue").update({ status: "failed", error: String((e && e.message) || e).slice(0, 300), attempts: row.attempts + 1 }).eq("id", row.id);
    }
  }
  return new Response(JSON.stringify({ sent }), { status: 200 });
});
