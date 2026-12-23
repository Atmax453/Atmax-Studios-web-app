/* Open Roles and Fund a film. Every rule is checked again in the database, so nothing here has to be trusted. */
(() => {
const URL_ = "https://xzeahvkmvrdpxcfsgwqh.supabase.co", KEY = "sb_publishable_LCRngOPZzgc6E-QwT6jjZQ_hb0qqLjY";
const $ = (i) => document.getElementById(i), esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const G = (n) => "GH₵" + Number(n || 0).toLocaleString("en-GH", { maximumFractionDigits: 2 });
const nice = (s) => new Date(s.length > 10 ? s : s + "T12:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
const PAGE = document.body.dataset.page;
let sb, user = null;
const FAIL = "We could not reach ATMAX STUDIOS. Check your internet and try again.";
const rpc = async (f, a) => { try { const r = await sb.rpc(f, a); return r.error ? { error: FAIL } : r.data; } catch (e) { return { error: FAIL }; } };
const dlg = (html) => { const d = document.createElement("dialog"); d.className = "d"; d.innerHTML = html; document.body.append(d); d.addEventListener("close", () => d.remove()); d.addEventListener("click", (e) => { if (e.target === d || e.target.closest("[data-x]")) d.close(); }); const h = d.querySelector("h2"); if (h) { h.id = "dt"; d.setAttribute("aria-labelledby", "dt"); } d.showModal(); return d; };
const say = (h, p) => dlg(`<h2>${esc(h)}</h2><p>${esc(p)}</p><div class="row" style="margin-top:20px"><button class="btn" type="button" data-x>Close</button></div>`);
const signIn = (why, hash) => {
  const d = dlg(`<h2>Sign in to ${esc(why)}</h2><p>You need a free account, so we can send you the reply and keep your details private. We bring you back here after.</p><div class="row" style="margin-top:20px"><button class="btn" type="button" data-go="/login/?m=up">Create an account</button><button class="btn o" type="button" data-go="/login/">Sign in</button></div>`);
  d.addEventListener("click", (e) => { const b = e.target.closest("[data-go]"); if (!b) return; try { localStorage.setItem("atmax_back", JSON.stringify({ u: location.pathname + (hash || ""), t: Date.now() })); } catch (x) {} location.href = b.dataset.go; });
};
const busy = (f, on) => { const b = f.querySelector("[type=submit]"); b.disabled = on; if (on) { b.dataset.t = b.textContent; b.textContent = "Sending…"; } else b.textContent = b.dataset.t || b.textContent; };
const vals = (f) => Object.fromEntries([...new FormData(f)].map(([k, v]) => [k, String(v).trim()]));
const acts = (t) => `<p class="err" role="alert"></p><div class="row"><button class="btn" type="submit">${t}</button><button class="btn o" type="button" data-x>Cancel</button></div>`;

/* ---------- Open Roles ---------- */
let R = [], t = "All", M = null;
const T = ["All", "Cast", "Crew", "Writing", "Paid only"], pay = (r) => +r.pay ? G(r.pay) : "Unpaid";
const links = (s) => esc(s).replace(/https?:\/\/[^\s<]+/g, (u) => `<a href="${u}" target="_blank" rel="noopener nofollow ugc">${u}</a>`);
const wa = (p) => { let d = p.replace(/\D/g, ""); if (d[0] === "0" && d.length === 10) d = "233" + d.slice(1); return "https://wa.me/" + d; };
function draw() {
  const q = $("q").value.trim().toLowerCase(), open = [...document.querySelectorAll("#list details[open]")].map((d) => d.dataset.i), mine = new Set((M?.apps || []).map((a) => a.role_id));
  $("chips").innerHTML = T.map((x) => `<button type="button" data-t="${x}" aria-pressed="${x === t}">${x}</button>`).join("");
  const l = R.filter((r) => (t === "All" || (t === "Paid only" ? +r.pay : r.type === t)) && (!q || [r.role, r.film, r.type, r.place, r.about].join(" ").toLowerCase().includes(q)));
  $("tools").hidden = !R.length;
  $("count").textContent = R.length ? (l.length ? `${l.length} ${l.length === 1 ? "role" : "roles"}` : "No roles match. Try another word or tap All.") : "";
  $("list").hidden = !l.length;
  $("empty").hidden = !!R.length;
  $("list").innerHTML = l.map((r) => `<li><details data-i="${r.id}" id="role-${r.id}" ${open.includes(String(r.id)) || location.hash === "#role-" + r.id ? "open" : ""}><summary><h2>${esc(r.role)}</h2><span>${esc(r.film)}, ${esc(r.place)}</span><span class="pay">${pay(r)}<small>${esc(r.time)}</small></span></summary><div class="more"><p>${esc(r.about)}</p><p class="note" style="margin-top:12px">${esc(r.type)}. ${+r.pay ? pay(r) + " in total" : "Unpaid, credit only"}. Apply by ${esc(nice(r.end))}.</p>${mine.has(r.id) ? "<p><b>You applied for this role.</b></p>" : `<button class="btn" type="button" data-a="${r.id}">Apply for this role</button>`}</div></details></li>`).join("");
}
const ST = { pending: ["Waiting for ATMAX to check", "amber"], open: ["Open", "green"], closed: ["Closed", "none"], refused: ["Not approved", "red"], new: ["Sent", "none"], shortlisted: ["Shortlisted", "amber"], accepted: ["Chosen", "green"], declined: ["Not chosen", "none"] };
const chip = (s) => `<span class="st ${ST[s][1]}">${ST[s][0]}</span>`;
async function mine() {
  if (!user) return;
  M = await rpc("cr_mine"); if (M.error) { M = null; return; }
  const has = M.roles.length || M.apps.length; $("mine").hidden = !has; if (!has) return;
  $("mybox").innerHTML = (M.roles.length ? `<h2>Your roles</h2><ul class="my">${M.roles.map((r) => `<li><h3>${esc(r.role)}</h3><p>${esc(r.film)} ${chip(r.status)}</p>${r.note ? `<p>ATMAX: ${esc(r.note)}</p>` : ""}${r.apps.map((a) => `<div class="ap"><b>${esc(a.name)}</b> ${a.status === "new" ? '<span class="st amber">New</span>' : chip(a.status)}<p>${esc(a.town)}. <a href="${esc(wa(a.phone))}" target="_blank" rel="noopener">${esc(a.phone)}</a></p><p class="q">${esc(a.why)}</p>${a.links ? `<p>${links(a.links)}</p>` : ""}<div class="row">${a.status !== "accepted" ? `<button class="btn" type="button" data-s="accepted" data-app="${a.id}">Choose</button>` : ""}${a.status === "new" ? `<button class="btn o" type="button" data-s="shortlisted" data-app="${a.id}">Shortlist</button>` : ""}${a.status !== "declined" ? `<button class="btn o" type="button" data-s="declined" data-app="${a.id}">Say no</button>` : ""}</div></div>`).join("") || (r.status === "open" ? "<p>No one has applied yet.</p>" : "")}${["open", "pending"].includes(r.status) ? `<p><button class="lk" type="button" data-close="${r.id}">Close this role</button></p>` : ""}</li>`).join("")}</ul>` : "")
   + (M.apps.length ? `<h2 style="margin-top:${M.roles.length ? 48 : 0}px">Your applications</h2><ul class="my">${M.apps.map((a) => `<li><h3>${esc(a.role)}</h3><p>${esc(a.film)} ${chip(a.status)}</p><p><button class="lk" type="button" data-w="${a.id}">Withdraw and delete my details</button></p></li>`).join("")}</ul>` : "");
}
function apply(id) {
  const r = R.find((x) => x.id == id); if (!r) return;
  if (!user) return signIn("apply", "#role-" + id);
  const d = dlg(`<form novalidate><h2>Apply: ${esc(r.role)}</h2><p class="soft">${esc(r.film)}, ${esc(r.place)}. ${+r.pay ? pay(r) + " in total" : "Unpaid, credit only"}.</p><label>Your name<input name="name" maxlength="80" autocomplete="name"></label><div class="g2"><label>Phone or WhatsApp<input name="phone" type="tel" maxlength="20" autocomplete="tel"></label><label>Where you live<input name="town" maxlength="80"></label></div><label>Links to your work <span>(optional)</span><input name="links" maxlength="300" placeholder="https://"></label><label>Why you are right for this role<textarea name="why" maxlength="1200"></textarea></label><label class="ck"><input name="age" type="checkbox" value="true"><span>I am 18 or older, or my parent or guardian is applying for me.</span></label><p class="note">Only the person who posted this role and ATMAX STUDIOS see your details. We delete them 6 months after the role ends.</p>${acts("Send application")}</form>`);
  const f = d.querySelector("form"); f.onsubmit = async (e) => { e.preventDefault(); const v = vals(f); v.age = !!v.age; busy(f, 1); const x = await rpc("cr_role_apply", { p_role: r.id, j: v }); if (x.error) { f.querySelector(".err").textContent = x.error; busy(f, 0); return; } d.close(); say("Application sent", "The film team has been emailed. You can see the answer on this page, and we email you when they reply."); await mine(); draw(); };
}
function post() {
  if (!user) return signIn("post a role", "#post-a-role");
  const iso = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  const d = dlg(`<form novalidate><h2>Post a role</h2><p class="soft">ATMAX checks every role before people can see it.</p><label>Film or project name<input name="film" maxlength="80"></label><div class="g2"><label>Role<input name="role" maxlength="60" placeholder="Lead actress, editor"></label><label>Type<select name="type"><option>Cast</option><option>Crew</option><option>Writing</option></select></label></div><div class="g2"><label>Place<input name="place" maxlength="60" placeholder="Accra, or from anywhere"></label><label>How long<input name="time" maxlength="40" placeholder="5 days"></label></div><div class="g2"><label>Pay<select name="kind"><option value="paid">Paid</option><option value="unpaid">Unpaid, credit only</option></select></label><label id="amtl">Total pay in GH₵<input name="pay" type="number" min="1" step="1" inputmode="numeric"></label></div><label>Last day to apply<input name="end" type="date" min="${iso(0)}" max="${iso(180)}"></label><label>What the person will do <span>(don’t give away your story)</span><textarea name="about" maxlength="1200"></textarea></label>${acts("Send for checking")}</form>`);
  const f = d.querySelector("form"); f.kind.onchange = () => { $("amtl").hidden = f.kind.value === "unpaid"; };
  f.onsubmit = async (e) => { e.preventDefault(); const v = vals(f), er = f.querySelector(".err"); if (v.kind === "unpaid") v.pay = "0"; else if (!(+v.pay >= 1)) { er.textContent = "Enter the pay, or choose Unpaid."; f.pay.focus(); return; } delete v.kind; busy(f, 1); const x = await rpc("cr_role_post", { j: v }); if (x.error) { er.textContent = x.error; busy(f, 0); return; } d.close(); say("Your role is waiting for a check", "We email you when it goes live. You can see it under Your roles on this page."); await mine(); };
}
async function rolesPage() {
  $("q").oninput = draw;
  $("chips").onclick = (e) => { const b = e.target.closest("[data-t]"); if (b) { t = b.dataset.t; draw(); $("chips").querySelector("[aria-pressed=true]").focus(); } };
  $("list").onclick = (e) => { const b = e.target.closest("[data-a]"); if (b) apply(b.dataset.a); };
  document.querySelectorAll("[data-post]").forEach((b) => b.onclick = post);
  $("mybox").onclick = async (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.w && !b.dataset.sure) { b.dataset.sure = 1; b.textContent = "Tap again to withdraw"; return; }
    if (b.dataset.close && !b.dataset.sure) { b.dataset.sure = 1; b.textContent = "Tap again to close it"; return; }
    b.disabled = true; const x = b.dataset.app ? await rpc("cr_app_status", { p_app: +b.dataset.app, p_status: b.dataset.s }) : b.dataset.w ? await rpc("cr_app_withdraw", { p_app: +b.dataset.w }) : await rpc("cr_role_close", { p_role: +b.dataset.close });
    if (x.error) { b.disabled = false; return say("That did not work", x.error); }
    await load(); };
  const load = async () => { const x = await rpc("cr_roles"); if (x.error) { $("count").textContent = x.error; return; } R = x; await mine(); draw(); };
  await load(); const h = location.hash.slice(1); if (h === "post-a-role" && user) { history.replaceState(null, "", location.pathname); post(); } else if (h && $(h)) $(h).scrollIntoView();
}

/* ---------- Fund a film ---------- */
let F = [];
const NEXT = ["Raising money", "Getting ready to film", "Filming", "Editing", "First full cut ready", "Finished"];
/* one film, with everything a person should know before giving */
const vid = (u) => { let m = /(?:youtu\.be\/|[?&]v=|shorts\/|embed\/)([\w-]{11})/.exec(u || ""); if (m) return "https://www.youtube-nocookie.com/embed/" + m[1] + "?rel=0"; m = /vimeo\.com\/(?:video\/)?(\d+)/.exec(u || ""); return m ? "https://player.vimeo.com/video/" + m[1] : ""; };
const safe = (u) => /^(https:\/\/|\/)/.test(u || "") ? esc(u) : "", para = (t) => esc(t).split(/\n\s*\n/).map((x) => `<p>${x.replace(/\n/g, "<br>")}</p>`).join("");
const PT = [["The film is ready to start", 20], ["Filming starts", 30], ["Filming is finished", 20], ["The first full cut is ready", 20], ["The finished film is delivered", 10]];
async function filmPage(id) {
  const f = await rpc("cr_film", { p_id: id }), box = $("films"); document.querySelector(".hd").hidden = true;
  if (!f || f.error) { box.innerHTML = `<div class="nil"><h1>${f ? "This page did not load" : "This film is not here"}</h1><p>${f ? f.error : "It may have been taken down, or the link is wrong."}</p><p class="abb"><a class="btn" href="/filmmakers/fund/">See all films</a></p></div>`; return; }
  const p = f.pitch || {}, x = f.give, g = +f.goal, c = g > 0 ? Math.min(100, Math.floor(f.raised / g * 100)) : 0, S = (h, b) => b ? `<section><h2>${h}</h2>${b}</section>` : "", v = vid(p.video), done = !f.making, link = location.origin + "/filmmakers/fund/?film=" + f.id;
  F = x ? [x] : []; document.title = `${f.title}, fund this film | ATMAX`;
  const st = (f.stills || []).map(safe).filter(Boolean), ban = safe(f.banner) || safe(f.poster), panel = done ? `<p><b>This film is finished.</b></p><div class="row"><a class="btn" href="/?film=${f.id}">See the film</a></div>` : f.stopped ? "<p><b>This film has stopped.</b> It cannot take money right now.</p>" : x ? `<div class="row"><button class="btn" type="button" data-f="${f.id}">Fund this film</button></div>${x.ep_left > 0 ? `<p>Executive Producer from ${G(x.ep_price)}. ${x.ep_left} ${x.ep_left == 1 ? "place" : "places"} left.</p>` : ""}` : "<p>This film is not taking money right now.</p>";
  box.innerHTML = `<article class="fpg"><a class="bck" href="/filmmakers/fund/">All films</a>${ban ? `<img class="fbn" src="${ban}" alt="">` : ""}<div class="ftp"><div><h1>${esc(f.title)}</h1><p class="soft">${esc([p.kind, f.genre, f.runtime ? f.runtime + " minutes" : "", p.lang, p.place && "filming in " + p.place].filter(Boolean).join(", "))}</p><p class="ab1">${esc(p.pitch || f.about)}</p></div><aside class="fgv">${g > 0 ? `<b class="fbig">${G(f.raised)}</b><p>raised of ${G(g)}</p><div class="bar" role="img" aria-label="${c}% raised"><i style="width:${c}%"></i></div><p>${c}%, from ${f.donors} ${f.donors === 1 ? "person" : "people"}</p>` : `<b class="fbig">${G(f.raised)}</b><p>raised so far</p>`}${panel}<button class="lk" type="button" data-share="1">Share this film</button></aside></div>
${v ? `<section><h2>Hear from the filmmaker</h2><div class="vid"><iframe src="${v}" title="Pitch video for ${esc(f.title)}" loading="lazy" allow="fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div></section>` : ""}${S("The story", f.synopsis ? `<div class="txt">${para(f.synopsis)}</div>` : "")}${S("Why this film", (p.why || f.why) ? `<div class="txt">${para(p.why || f.why)}</div>` : "")}${st.length ? `<section><h2>Pictures</h2><div class="gal">${st.map((u, i) => `<a href="${u}" target="_blank" rel="noopener"><img src="${u}" alt="Picture ${i + 1} from ${esc(f.title)}" loading="lazy"></a>`).join("")}</div></section>` : ""}${S("Who is making it", p.team?.length ? `<ul class="tm1">${p.team.map((m) => `<li><b>${esc(m.n)}</b><span>${esc(m.r)}</span>${m.b ? `<p>${esc(m.b)}</p>` : ""}</li>`).join("")}</ul>` : "")}${S("Where the money goes", p.split?.length ? `<ul class="spl">${p.split.map((m) => `<li><span>${esc(m.k)}</span><i><em style="width:${Math.max(1, +m.p || 0)}%"></em></i><b>${+m.p < 1 ? "under 1" : +m.p}%</b></li>`).join("")}</ul>` : "")}${S("What you receive", p.give ? `<div class="txt">${para(p.give)}</div>` : "")}${S("The plan", p.start ? `<dl class="pln"><div><dt>Filming starts</dt><dd>${nice(p.start)}</dd></div><div><dt>Filming ends</dt><dd>${nice(p.end)}</dd></div><div><dt>Film finished</dt><dd>${nice(p.done)}</dd></div></dl>` : "")}${S("What could go wrong", p.risk ? `<div class="txt">${para(p.risk)}</div>` : "")}
<section><h2>When the money is released</h2><p class="txt">ATMAX keeps the money and gives it to the film in five parts, after checking each one.</p><ol class="rel">${PT.map(([t, n], i) => { const r = (f.parts || []).find((q) => q.s === i + 1); return `<li><b>${n}%</b><div><h3>${t}</h3><p>${r ? "Released on " + nice(r.at) : "Not released yet"}</p></div></li>`; }).join("")}</ol></section></article>`;
  box.onclick = async (e) => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.f) return give(+b.dataset.f); if (b.dataset.share) { try { if (navigator.share) { await navigator.share({ title: f.title, text: p.pitch || f.about, url: link }); return; } await navigator.clipboard.writeText(link); b.textContent = "Link copied"; } catch (z) { if (!navigator.share) say("Share this link", link); } } };
}
async function fundPage() {
  const one = /[?&]film=(\d{1,12})/.exec(location.search); if (one) return filmPage(+one[1]);
  const x = await rpc("cr_films"); if (x.error) { $("films").innerHTML = `<div class="nil"><p>${x.error}</p></div>`; return; } F = x;
  $("films").innerHTML = F.length ? F.map((f) => { const g = +f.goal, p = g > 0 ? Math.min(100, Math.floor(f.raised / g * 100)) : 0; return `<article class="fm" id="film-${f.id}">${f.poster ? `<img src="${esc(f.poster)}" alt="Poster for ${esc(f.title)}" loading="lazy">` : `<div class="po">${esc(f.title)}</div>`}<div><h2>${esc(f.title)}</h2><p class="soft">${esc([f.genre ? f.genre[0].toUpperCase() + f.genre.slice(1) : "", f.runtime ? f.runtime + " minutes" : ""].filter(Boolean).join(", "))}</p><p>${esc(f.about)}</p>${g > 0 ? `<div class="bar" role="img" aria-label="${p}% raised"><i style="width:${p}%"></i></div><b>${G(f.raised)} raised</b> of ${G(g)} (${p}%)` : `<p><b>${G(f.raised)} raised</b></p>`}<dl><div><dt>Stage</dt><dd>${NEXT[f.stage]}</dd></div><div><dt>Executive Producer</dt><dd>${f.ep_left > 0 ? `from ${G(f.ep_price)}, ${f.ep_left} ${f.ep_left == 1 ? "spot" : "spots"} left` : "Donations only"}</dd></div><div><dt>ATMAX takes</dt><dd>Nothing</dd></div></dl><div class="row"><button class="btn" type="button" data-f="${f.id}">Fund this film</button><a class="btn o" href="/filmmakers/fund/?film=${f.id}">See the whole story</a></div></div></article>`; }).join("") : `<div class="nil"><h2>No film is raising money right now</h2><p>When a film opens for funding, it shows here with its goal and how much it has raised. Are you making one? You can raise money for it here.</p><p class="abb"><a class="btn" href="/filmmakers/raise/">Raise money for your film</a><a class="btn o" href="/films/">Watch films</a></p></div>`;
  $("films").onclick = (e) => { const b = e.target.closest("[data-f]"); if (b) give(+b.dataset.f); };
  choices(); const h = location.hash.slice(1); if (h && $(h)) { $(h).scrollIntoView(); if (user && h.startsWith("film-")) give(+h.slice(5)); }
}
function give(id) {
  const f = F.find((x) => x.id === id); if (!f) return; if (!user) return signIn("fund this film", "#film-" + id);
  const ep = f.ep_left > 0;
  const d = dlg(`<form novalidate><h2>Fund ${esc(f.title)}</h2>${ep ? `<fieldset><legend><b>How do you want to help?</b></legend><label class="pick"><input type="radio" name="k" value="ep" checked><span style="color:#000"><b>Become an Executive Producer</b>${G(f.ep_price)} or more. Your name goes in the credits.</span></label><label class="pick"><input type="radio" name="k" value="do"><span style="color:#000"><b>Donate</b>Any amount from ${G(f.min)}.</span></label></fieldset>` : ""}<label>Amount in GH₵<input name="amount" type="number" inputmode="decimal" min="1" step="1"></label><label id="crl" ${ep ? "" : "hidden"}>Name to show in the credits<input name="cr" maxlength="60" autocomplete="name"></label><p class="note">This is a gift. It is not refundable and you are not paid back from the film’s earnings. ATMAX STUDIOS takes nothing from it. Paystack charges 1.95% for the payment, and the rest is released to the film in five parts as it is made.</p>${acts("Continue to payment")}</form>`);
  const q = d.querySelector("form"), isEp = () => ep && q.k.value === "ep"; if (ep) { q.amount.value = +f.ep_price; q.querySelectorAll("[name=k]").forEach((i) => i.onchange = () => { $("crl").hidden = !isEp(); q.amount.value = isEp() ? +f.ep_price : ""; q.querySelector(".err").textContent = ""; }); }
  q.onsubmit = async (e) => { e.preventDefault(); const a = +q.amount.value, m = isEp() ? +f.ep_price : +f.min, er = q.querySelector(".err"); if (!(a >= m)) { er.textContent = `Enter ${G(m)} or more.`; q.amount.focus(); return; } if (isEp() && q.cr.value.trim().length < 2) { er.textContent = "Enter the name to show in the credits."; q.cr.focus(); return; }
    er.textContent = ""; busy(q, 1); let x = {}; try { const r = await sb.functions.invoke("paystack", { body: { action: "donate", title_id: f.id, amount: a, ep: isEp(), credit_name: isEp() ? q.cr.value.trim() : null } }); x = r.data || {}; if (r.error) { x = {}; try { x = await r.error.context.json(); } catch (z) {} } } catch (z) {}
    if (/^https:\/\/([a-z0-9-]+\.)*paystack\.(com|co)\//.test(x.url || "")) { location.href = x.url; return; } er.textContent = x.error || FAIL; busy(q, 0); };
}
async function choices() {
  if (!user) { if (location.hash === "#mine") signIn("make your choice", "#mine"); return; }
  const x = await rpc("cr_my_funding"); if (x.error || !x.length) return; $("mine").hidden = false;
  $("mybox").innerHTML = `<h2>Your funding</h2><ul class="my">${x.map((d) => { const to = F.filter((f) => f.id !== d.title_id); return `<li><h3>${esc(d.title)}</h3>${d.waiting ? `<p>This film has stopped. You gave ${G(d.amount)}, and ${G(d.can_move)} of it has not been released. Choose what happens to that part. You can choose once.</p><div class="row" style="margin-top:14px"><button class="btn o" type="button" data-keep="${d.id}">Keep it on ${esc(d.title)}</button></div>${+d.can_move > 0 && to.length ? `<div class="row" style="margin-top:12px"><label>Or move it to<select id="to-${d.id}">${to.map((f) => `<option value="${f.id}">${esc(f.title)}</option>`).join("")}</select></label><button class="btn" type="button" data-move="${d.id}">Move my funding</button></div>` : +d.can_move > 0 ? "<p>No other film is open for funding right now. You can wait and move it later.</p>" : ""}` : `<p>${d.choice === "move" ? `You moved your funding to ${esc(d.to)}.` : d.choice === "keep" ? "You kept your funding on this film." : "This film is running again."}</p>`}</li>`; }).join("")}</ul>`;
  $("mybox").onclick = async (e) => { const b = e.target.closest("button"); if (!b) return; if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = "Tap again to confirm"; return; } const id = +(b.dataset.keep || b.dataset.move); b.disabled = true; const y = await rpc("cr_fund_choose", { p_donation: id, p_choice: b.dataset.keep ? "keep" : "move", p_to: b.dataset.move ? +$("to-" + id).value : null }); if (y.error) { b.disabled = false; say("That did not work", y.error); } else { say("Your choice is saved", y.to ? "Your funding now goes to " + y.to + "." : "Your funding stays on this film."); fundPage(); } };
  if (location.hash === "#mine") $("mine").scrollIntoView();
}
(async () => {
  try { sb = supabase.createClient(URL_, KEY); user = (await sb.auth.getSession()).data.session?.user || null; } catch (e) { const m = $("count") || $("films"); m.textContent = FAIL; return; }
  PAGE === "roles" ? rolesPage() : fundPage();
})();
})();
