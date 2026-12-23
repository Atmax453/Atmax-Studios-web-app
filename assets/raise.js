/* Raise money for a film: the creator's own films, the step-by-step form and signing.
   Every rule is checked again in the database, so nothing here has to be trusted. */
(() => {
const URL_ = "https://xzeahvkmvrdpxcfsgwqh.supabase.co", KEY = "sb_publishable_LCRngOPZzgc6E-QwT6jjZQ_hb0qqLjY", BK = "film-apps";
const $ = (i) => document.getElementById(i), esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const G = (n) => "GH₵" + Number(n || 0).toLocaleString("en-GH", { maximumFractionDigits: 2 });
const day = (s) => s ? new Date(s + "T12:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : "";
const FAIL = "We could not reach ATMAX STUDIOS. Check your internet and try again.", WA = "https://wa.me/233545031981?text=";
let sb, user = null, A = [], cur = null, J = null, step = 1, timer = 0, chain = Promise.resolve(), dirty = false, urls = {};
const rpc = async (f, a) => { try { const r = await sb.rpc(f, a); return r.error ? { error: FAIL, net: 1 } : r.data; } catch (e) { return { error: FAIL, net: 1 }; } };
const dlg = (html) => { const d = document.createElement("dialog"); d.className = "d"; d.innerHTML = html; document.body.append(d); d.addEventListener("close", () => d.remove()); d.addEventListener("click", (e) => { if (e.target.closest("[data-x]")) d.close(); }); const h = d.querySelector("h2"); if (h) { h.id = "dt"; d.setAttribute("aria-labelledby", "dt"); } d.showModal(); return d; };
const say = (h, p) => dlg(`<h2>${esc(h)}</h2><p>${esc(p)}</p><div class="row" style="margin-top:20px"><button class="btn" type="button" data-x>Close</button></div>`);
const sure = (b, t) => { if (b.dataset.sure) return true; b.dataset.sure = 1; b.textContent = t; return false; };
const go = (h) => { if (location.hash === h) route(); else location.hash = h; };
const need = () => {
  const d = dlg(`<h2>Sign in to start</h2><p>You need a free account, so your film is saved and only you can change it. We bring you back here after.</p><div class="row" style="margin-top:20px"><button class="btn" type="button" data-go="/login/?m=up">Create an account</button><button class="btn o" type="button" data-go="/login/">Sign in</button></div>`);
  d.addEventListener("click", (e) => { const b = e.target.closest("[data-go]"); if (!b) return; try { localStorage.setItem("atmax_back", JSON.stringify({ u: "/filmmakers/raise/#new", t: Date.now() })); } catch (x) {} location.href = b.dataset.go; });
};

/* ---------- the list of your films ---------- */
const ST = { draft: ["Not sent yet", "none"], sent: ["ATMAX is reading it", "amber"], changes: ["Needs changes", "amber"], approved: ["Approved, sign to open", "green"], signed: ["Checking your ID", "amber"], live: ["Open for funding", "green"], refused: ["Not approved", "red"] };
const card = (a) => {
  const p = a.pub, f = a.fund, name = esc(p.title || "Film without a title"), B = (t, d, o) => `<button class="btn${o ? " o" : ""}" type="button" data-do="${d}" data-id="${a.id}">${t}</button>`, L = (t, d) => `<button class="lk" type="button" data-do="${d}" data-id="${a.id}">${t}</button>`;
  let s = ST[a.status], x = "";
  if (a.status === "live" && !f) { s = ["Closed", "none"]; x = "<p>This film is no longer on ATMAX.</p>"; }
  else if (a.status === "draft") x = `<p>${a.missing.length ? `${a.missing.length} ${a.missing.length === 1 ? "thing" : "things"} left to fill in.` : "Everything is filled in. Check it and send it."}</p><div class="row">${B("Continue", "edit")}</div><p>${L("Delete this film", "del")}</p>`;
  else if (a.status === "changes") x = `${a.note ? `<div class="ap"><b>ATMAX asked for this</b><p class="q">${esc(a.note)}</p></div>` : "<p>You can change your film. Send it again when you are ready.</p>"}<div class="row" style="margin-top:14px">${B("Change your film", "edit")}</div><p>${L("Delete this film", "del")}</p>`;
  else if (a.status === "sent") x = `<p>We email you when we answer.</p><p>${L("Take it back to change it", "back")}</p>`;
  else if (a.status === "approved") x = `<p>You can raise <b>${G(a.terms.goal)}</b>${+a.terms.ep_slots ? `, with up to ${a.terms.ep_slots} Executive Producers at ${G(a.terms.ep_price)} or more` : ""}.</p>${a.note ? `<div class="ap"><b>ATMAX says</b><p class="q">${esc(a.note)}</p></div>` : ""}<div class="row" style="margin-top:14px">${B("Read and sign", "sign")}</div><p>${L("Change something first", "back")}</p>`;
  else if (a.status === "signed") x = `<p>You signed on ${day(a.signed_at.slice(0, 10))}. We check your ID, then open your film. We email you when it is open.</p><p>${L("Read the agreement", "read")}</p>`;
  else if (a.status === "live") { const g = +f.goal, c = g > 0 ? Math.min(100, Math.floor(f.raised / g * 100)) : 0; x = `<div class="bar" role="img" aria-label="${c}% raised"><i style="width:${c}%"></i></div><p><b>${G(f.raised)} raised</b> of ${G(g)}, from ${f.donors} ${f.donors === 1 ? "person" : "people"}</p>${f.stopped ? "<p><b>This film is flagged as stopped.</b> Message ATMAX to explain.</p>" : ""}<div class="row" style="margin-top:14px"><a class="btn" href="/filmmakers/fund/?film=${a.title_id}">See your page</a><a class="btn o" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(`Help us make ${p.title}. ${p.pitch}\nhttps://atmaxstudios.com/filmmakers/fund/?film=${a.title_id}`)}">Share on WhatsApp</a></div><p class="note">To get each part of the money, email your progress report and receipts to <a href="mailto:atmaxstudios@gmail.com?subject=${encodeURIComponent("Progress report: " + p.title)}">atmaxstudios@gmail.com</a>.</p><p>${L("Read the agreement", "read")}</p>`; }
  else if (a.status === "refused") x = `<div class="ap"><b>Reason</b><p class="q">${esc(a.note)}</p></div><p>${L("Delete this film", "del")}</p>`;
  return `<li><h3>${name}</h3><p><span class="st ${s[1]}">${s[0]}</span></p>${x}</li>`;
};
const list = () => { $("mine").hidden = !A.length; $("mybox").innerHTML = A.length ? `<h2>Your films</h2><ul class="my">${A.map(card).join("")}</ul>` : ""; };
const put = (a) => { const i = A.findIndex((x) => x.id === a.id); if (i < 0) A.unshift(a); else A[i] = a; };
async function load() { if (!user) return; const x = await rpc("cr_apps_mine"); if (x.error) { $("mine").hidden = false; $("mybox").innerHTML = `<p class="err">${esc(x.error)}</p>`; return false; } A = x; list(); return true; }
const wipe = async (a) => { try { const F = await sb.storage.from(BK).list(`${user.id}/${a.id}`, { limit: 100 }); if (F.data?.length) await sb.storage.from(BK).remove(F.data.map((f) => `${user.id}/${a.id}/${f.name}`)); } catch (e) {} };

/* ---------- the form ---------- */
const STEPS = ["The film", "The story", "Pictures", "The team", "The money", "Dates", "You and the rights", "Check and send"];
const BUD = [["Story and script", "Writing, script printing"], ["Actors", ""], ["Crew", "Director, camera, sound, make-up"], ["Camera, light and sound equipment", "Hire or buy"], ["Places to film", "Location fees, permits"], ["Travel, food and rooms", ""], ["Costumes, make-up and props", ""], ["Editing, sound and music", ""], ["Posters, festivals and launch", ""], ["Emergency money", "About 10% of the rest is normal"], ["Other", ""]];
const flat = (a) => ({ ...a.pub, ...a.priv, budget: Object.fromEntries((a.priv.budget || []).map((x) => [x.k, x.a])), stills: a.pub.stills || [], team: a.pub.team?.length ? a.pub.team : [{ n: "", r: "Director", b: "" }], ep_on: +a.priv.ep_slots > 0 });
const fresh = () => ({ stills: [], team: [{ n: "", r: "Director", b: "" }], budget: {}, have: 0 });
const total = () => Object.values(J.budget).reduce((s, x) => s + (+x || 0), 0), left = () => Math.max(0, total() - (+J.have || 0));
const inp = (k, label, o = {}) => `<label${o.wide ? ' class="wd"' : ""}>${label}${o.opt ? " <span>(optional)</span>" : ""}<input name="${k}" value="${esc(J[k] ?? "")}" ${o.type ? `type="${o.type}"` : ""} ${o.max ? `maxlength="${o.max}"` : ""} ${o.num ? 'inputmode="decimal" min="0" step="1"' : ""} ${o.ph ? `placeholder="${esc(o.ph)}"` : ""} ${o.at || ""}>${o.help ? `<small>${o.help}</small>` : ""}</label>`;
const area = (k, label, max, o = {}) => `<label class="wd">${label}${o.opt ? " <span>(optional)</span>" : ""}${o.help ? `<small>${o.help}</small>` : ""}<textarea name="${k}" maxlength="${max}" rows="${o.rows || 5}" ${o.ph ? `placeholder="${esc(o.ph)}"` : ""}>${esc(J[k] ?? "")}</textarea><small class="ct" data-ct="${k}" data-max="${max}"></small></label>`;
const pick = (k, label, L) => `<fieldset class="wd"><legend>${label}</legend>${L.map(([v, t, d]) => `<label class="pick"><input type="radio" name="${k}" value="${v}" ${J[k] === v ? "checked" : ""}><span><b>${t}</b>${d || ""}</span></label>`).join("")}</fieldset>`;
const tick = (k, t) => `<label class="ck wd"><input type="checkbox" name="${k}" ${J[k] ? "checked" : ""}><span>${t}</span></label>`;
const file = (k, label, o) => `<div class="wd up" data-up="${k}"><b>${label}${o.opt ? ' <span class="soft" style="font-weight:400">(optional)</span>' : ""}</b>${o.help ? `<p class="soft">${o.help}</p>` : ""}<div class="upv ${o.shape || ""}">${o.pdf ? (J[k] ? `<p class="fo">File added. <button class="lk" type="button" data-see="${esc(J[k])}">Open it</button></p>` : "") : J[k] ? `<img data-src="${esc(J[k])}" alt="${esc(label)}">` : ""}</div><div class="row"><label class="btn o fb">${J[k] ? "Change" : o.btn}<input type="file" data-file="${k}" accept="${o.pdf ? "image/*,application/pdf" : "image/*"}"></label>${J[k] ? `<button class="lk" type="button" data-rmf="${k}">Remove</button>` : ""}</div><p class="err" role="alert"></p></div>`;
const V = {
  1: () => `<div class="fg">${inp("title", "Film title", { max: 80 })}${`<label>Type<select name="kind"><option value="">Choose</option>${["Short film", "Feature film", "Series", "Documentary"].map((x) => `<option ${J.kind === x ? "selected" : ""}>${x}</option>`).join("")}</select></label>`}${inp("genre", "Genre", { max: 60, ph: "Drama, horror, comedy" })}${inp("minutes", "Length in minutes", { type: "number", num: 1, help: "Your best guess. For a series, the whole series." })}${inp("lang", "Language", { max: 80, ph: "Twi, English" })}${inp("place", "Where you will film", { max: 80, ph: "Winneba, Ghana" })}${area("pitch", "Your film in one sentence", 160, { rows: 2, help: "Who is it about, what do they want, and what stands in the way? People read this first." })}</div>`,
  2: () => `<p class="lead">Everyone can read this page, so <b>do not give away the ending</b>, and do not paste your script.</p><div class="fg">${area("story", "The story", 2000, { rows: 9, help: "Up to 300 words. Say how it starts and what goes wrong." })}${area("why", "Why this film, and why now?", 1200, { help: "Why does it matter to you, and to the people who will watch it?" })}${area("who", "Who will watch it?", 400, { rows: 3, opt: 1, ph: "Young people in Ghana, Ghanaians abroad, church groups" })}</div>`,
  3: () => `<div class="fg">${file("poster", "Poster", { btn: "Add a poster", shape: "v23", help: "Tall, like a film poster. A strong photo with the title is fine for now." })}${file("banner", "Wide picture", { btn: "Add a wide picture", shape: "v169", help: "Shows across the top of your page. No text needed." })}<div class="wd up" data-up="stills"><b>More pictures <span class="soft" style="font-weight:400">(3 or more is best, up to 8)</span></b><p class="soft">Your actors, your places, a test shoot, or drawings of scenes.</p><div class="stg2">${J.stills.map((s, i) => `<figure><img data-src="${esc(s)}" alt="Picture ${i + 1}"><button type="button" class="lk" data-rms="${i}">Remove</button></figure>`).join("")}</div>${J.stills.length < 8 ? `<label class="btn o fb">Add pictures<input type="file" data-file="stills" accept="image/*" multiple></label>` : ""}<p class="err" role="alert"></p></div>${inp("video", "Pitch video link", { wide: 1, opt: 1, type: "url", max: 160, ph: "https://youtu.be/", help: "YouTube or Vimeo. 2 to 3 minutes of you saying who you are, what the film is and why it matters. A phone video is fine. This helps more than anything else." })}</div>`,
  4: () => `<p class="lead">Add the director first, then the producer and the main actors. Everyone can see these names.</p><div id="team">${J.team.map((x, i) => `<div class="tmr"><div class="fg"><label>Name<input data-tm="${i}" data-k="n" maxlength="60" value="${esc(x.n)}"></label><label>Role<input data-tm="${i}" data-k="r" maxlength="40" list="rl" value="${esc(x.r)}" placeholder="Producer, lead actress"></label><label class="wd">About them <span>(optional)</span><input data-tm="${i}" data-k="b" maxlength="240" value="${esc(x.b)}" placeholder="One line about their work"></label></div>${J.team.length > 1 ? `<button class="lk" type="button" data-rmt="${i}">Remove${x.n ? " " + esc(x.n) : ""}</button>` : ""}</div>`).join("")}</div><datalist id="rl">${["Director", "Writer and director", "Producer", "Writer", "Lead actor", "Lead actress", "Camera", "Editor", "Sound", "Music"].map((x) => `<option value="${x}">`).join("")}</datalist>${J.team.length < 15 ? '<button class="btn o" type="button" data-addt="1">Add another person</button>' : ""}<div class="fg" style="margin-top:26px">${area("links", "Links to past work", 500, { rows: 3, opt: 1, help: "Only ATMAX sees these. First film? Leave it empty." })}${tick("ok_team", "Everyone I listed has agreed to be named here.")}</div>`,
  5: () => `<h3>What will the film cost?</h3><p class="soft">Fill in only what you need. People can choose which part they want to support, and you agree to spend their gift on it.</p><div class="bud">${BUD.map(([k, d]) => `<label><span>${k}${d ? `<small>${d}</small>` : ""}</span><span class="ghc"><i>GH₵</i><input type="number" inputmode="decimal" min="0" step="1" data-bd="${esc(k)}" value="${esc(J.budget[k] ?? "")}"></span></label>`).join("")}<p class="tot"><b>Total</b><b id="bt"></b></p></div>
<h3>Money you already have</h3><div class="fg">${inp("have", "How much, in GH₵", { type: "number", num: 1, help: "Write 0 if you have none. That is fine." })}${inp("have_note", "Where is it from?", { max: 300, opt: 1, ph: "My savings, a sponsor" })}${file("have_file", "Proof", { opt: 1, pdf: 1, btn: "Add proof", help: "A letter or statement. Only ATMAX sees it." })}</div>
<h3>What you want to raise</h3><div class="fg">${inp("goal", "Your goal, in GH₵", { type: "number", num: 1, help: '<span id="gl"></span>' })}${file("budget_file", "Full budget", { opt: 1, pdf: 1, btn: "Add a file", help: "A PDF or a photo, if you have one." })}<label class="ck wd"><input type="checkbox" name="ep_on" ${J.ep_on ? "checked" : ""}><span>Offer Executive Producer places. They give more, and their name goes in the credits.</span></label>${J.ep_on ? inp("ep_slots", "How many places", { type: "number", num: 1, at: 'max="100"' }) + inp("ep_price", "Price of one place, in GH₵", { type: "number", num: 1 }) : ""}${area("give", "What people who give will receive", 700, { rows: 4, help: "Thank-yous, not profit. Never promise money back or a share of the earnings.", ph: "Everyone: a thank-you in the credits. Executive Producers: name in the opening credits and an invite to the first screening." })}</div>`,
  6: () => `<div class="fg">${inp("start", "Filming starts", { type: "date" })}${inp("end", "Filming ends", { type: "date" })}${inp("done", "Film finished", { type: "date", help: "Edited and ready to watch." })}${area("risk", "What could go wrong, and what will you do?", 900, { help: "Every film has risks. People trust you more when you say them.", ph: "Rain may stop us, so we have 3 spare days. If our lead actor falls sick, we have a second choice ready." })}</div>`,
  7: () => `<p class="lead">Only ATMAX sees this step.</p><div class="fg">${pick("rights", "Who owns the story?", [["mine", "I do", "I wrote it, or it belongs to me."], ["permission", "Someone else, and I have written permission", "Add the signed letter below."], ["free", "Nobody", "A folk tale, history, or a very old book."]])}${J.rights === "permission" ? file("rights_file", "Signed permission", { pdf: 1, btn: "Add the letter" }) : ""}${J.rights === "free" ? inp("rights_note", "What is it based on?", { wide: 1, max: 500 }) : ""}${inp("name", "Your full legal name", { max: 80, at: 'autocomplete="name"', help: "As on your ID. It goes on the agreement." })}${inp("phone", "Phone or WhatsApp", { type: "tel", max: 24, at: 'autocomplete="tel"' })}${inp("town", "Where you live", { max: 80 })}${tick("ok_true", "Everything I wrote is true, and I have the right to make this film.")}</div>`,
  8: () => { const M = cur ? cur.missing : []; return M.length ? `<p class="lead">Almost there. These are still missing:</p><ul class="miss">${M.map(([s, t]) => `<li><span>${esc(t)}</span><button class="lk" type="button" data-step="${s}">Fix it</button></li>`).join("")}</ul>` : `<p class="lead">Everything is filled in. This is what people will see:</p><div class="pvw">${J.banner ? `<img data-src="${esc(J.banner)}" alt="">` : ""}<div><h3>${esc(J.title)}</h3><p class="soft">${esc([J.kind, J.genre, J.minutes + " minutes", J.lang].join(", "))}</p><p>${esc(J.pitch)}</p><p><b>Goal: ${G(J.goal)}</b></p></div></div><ul class="two1"><li>We read your film and email you our answer.</li><li>If we say yes, you sign the agreement and add your ID.</li><li>Then your page opens and people can start giving.</li></ul>`; }
};
const stepsBar = () => { const bad = new Set((cur?.missing || []).map((m) => m[0])); $("sb").innerHTML = STEPS.map((t, i) => { const n = i + 1; return `<button type="button" data-step="${n}" ${n === step ? 'aria-current="step"' : ""} class="${cur && n < 8 && !bad.has(n) ? "ok" : ""}"><i>${cur && n < 8 && !bad.has(n) ? "✓" : n}</i><span>${t}</span></button>`; }).join(""); const c = $("sb").querySelector("[aria-current]"); if (c) $("sb").scrollLeft = c.offsetLeft - 20; };
const pics = async () => {
  const E = [...document.querySelectorAll("[data-src]")], W = [...new Set(E.map((e) => e.dataset.src).filter((p) => p && !urls[p]))];
  if (W.length) { const r = await sb.storage.from(BK).createSignedUrls(W, 3600).catch(() => ({})); (r.data || []).forEach((x) => { if (x.signedUrl) urls[x.path] = x.signedUrl; }); }
  E.forEach((e) => { if (urls[e.dataset.src]) e.src = urls[e.dataset.src]; });
};
const sums = () => { const b = $("bt"); if (!b) return; b.textContent = G(total()); $("gl").textContent = total() ? `Your film still needs ${G(left())}. Your goal cannot be more than that.` : "Fill in the budget first."; };
const counts = () => document.querySelectorAll("[data-ct]").forEach((c) => { const v = String(J[c.dataset.ct] || ""); c.textContent = +c.dataset.max > 1500 ? `${v.trim() ? v.trim().split(/\s+/).length : 0} words, 300 at most` : `${v.length} of ${c.dataset.max} letters`; });
function draw(focus) {
  $("fh").textContent = J.title || "Your film"; $("fs").innerHTML = `<h2 tabindex="-1" id="fst">${STEPS[step - 1]}</h2>${V[step]()}`;
  $("bk").hidden = step === 1; $("nx").textContent = step === 8 ? "Send to ATMAX" : "Next"; $("nx").disabled = step === 8 && !!(cur ? cur.missing.length : 1); $("fe").textContent = "";
  stepsBar(); sums(); counts(); pics(); if (focus) { scrollTo(0, 0); $("fst").focus({ preventScroll: true }); }
}
const state = (t, bad) => { $("sv").textContent = t; $("sv").className = bad ? "err" : "soft"; };
/* saves one at a time, in order, so an older save can never land on top of a newer one */
const save = (send) => {
  clearTimeout(timer); const mine_ = J;
  return chain = chain.then(async () => {
    if (J !== mine_ || (!dirty && !send && cur)) return { ok: true };
    dirty = false; state("Saving…"); const body = { ...J }; if (!J.ep_on) { body.ep_slots = 0; body.ep_price = ""; }
    const x = await rpc("cr_app_save", { p_id: cur ? cur.id : null, j: body, p_send: !!send });
    if (x.app) { const isNew = !cur; cur = x.app; put(cur); if (isNew) history.replaceState(null, "", `#e${cur.id}-${step}`); }
    if (x.error) { if (x.net) dirty = true; state(x.net ? "Not saved yet. Check your internet." : x.error, 1); if (x.net) timer = setTimeout(() => J === mine_ && save(), 8000); }
    else state("Saved");
    if (J === mine_ && !$("ed").hidden) { if (step === 8 && !send) draw(); else stepsBar(); }
    return x;
  });
};
const touch = () => { dirty = true; state(""); clearTimeout(timer); timer = setTimeout(() => J && save(), 1800); };
const shrink = (f, max) => new Promise((res) => {
  if (f.type === "application/pdf") return res(f);
  const u = URL.createObjectURL(f), im = new Image(); im.onerror = () => { URL.revokeObjectURL(u); res(null); };
  im.onload = () => { const k = Math.min(1, max / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement("canvas"); c.width = Math.max(1, Math.round(im.naturalWidth * k)); c.height = Math.max(1, Math.round(im.naturalHeight * k)); const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); c.toBlob((b) => res(b), "image/jpeg", 0.86); };
  im.src = u;
});
async function send1(f, kind, id) {
  if (f.size > 30e6) throw "This file is too big.";
  const b = await shrink(f, 2000); if (!b) throw "This picture could not be opened. Use a JPG or PNG photo."; if (b.size > 10e6) throw "This file is too big. Use one under 10 MB.";
  const p = `${user.id}/${id}/${kind.replace(/_/g, "-")}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${f.type === "application/pdf" ? "pdf" : "jpg"}`;
  const r = await sb.storage.from(BK).upload(p, b, { contentType: f.type === "application/pdf" ? "application/pdf" : "image/jpeg" }).catch(() => ({ error: 1 })); if (r.error) throw "The file did not upload. Check your internet and try again.";
  if (f.type !== "application/pdf") urls[p] = URL.createObjectURL(b); return p;
}
const drop = (p) => p && sb.storage.from(BK).remove([p]).catch(() => {});
async function take(i) {
  const k = i.dataset.file, F = [...i.files]; if (!F.length) return; const w = i.closest("[data-up]"), er = w.querySelector(".err"), b = i.closest(".fb"), who = J; er.textContent = ""; b.firstChild.textContent = "Adding…"; i.disabled = true; b.classList.add("off");
  try {
    if (!cur) { dirty = true; const x = await save(); if (!cur) throw x.error || FAIL; }
    if (k === "stills") { for (const f of F.slice(0, 8 - J.stills.length)) J.stills = [...J.stills, await send1(f, "still", cur.id)]; }
    else { const old = J[k], p = await send1(F[0], k, cur.id); if (J !== who) return; J[k] = p; dirty = true; const x = await save(); if (!x.error) drop(old); }
    if (J !== who) return; dirty = true; await save(); draw();
  } catch (e) { if (J !== who) return; const m = typeof e === "string" ? e : FAIL; if (k === "stills") { dirty = true; save(); } draw(); const z = document.querySelector(`[data-up="${k}"] .err`); if (z) z.textContent = m; }
}
function edit(id, n) {
  const a = id ? A.find((x) => x.id === id) : null; if (id && (!a || !["draft", "changes"].includes(a.status))) return go("#mine");
  if (!J || (cur ? cur.id : null) !== (id || null)) { cur = a; J = a ? flat(a) : fresh(); dirty = false; state(""); }
  step = Math.min(8, Math.max(1, n || 1)); $("home").hidden = true; $("ed").hidden = false; document.title = "Raise money for your film | ATMAX"; draw(1);
}
const home = async () => { $("ed").hidden = true; $("home").hidden = false; J = null; cur = null; list(); };
async function route() {
  const h = location.hash, m = h.match(/^#e(\d+)-(\d)$/), n = h.match(/^#new(?:-(\d))?$/);
  if ((m || n) && !user) { home(); return need(); }
  if (J && dirty) { const w = J; if (!(m && cur && +m[1] === cur.id)) await save(); else save(); if (J !== w) return; }
  if (m) return edit(+m[1], +m[2]); if (n) return edit(null, +n[1] || 1);
  await home(); if (h === "#mine" && A.length) $("mine").scrollIntoView();
}
const to = (n) => go(cur ? `#e${cur.id}-${n}` : `#new-${n}`);

/* ---------- signing ---------- */
const paper = (t) => { const L = t.split("\n\n"); return `<div class="agt" tabindex="0" role="region" aria-label="Agreement"><b>${esc(L[0])}</b>${L.slice(1).map((x) => { const m = x.match(/^(\d+\. [^.]+\.)\s([\s\S]*)$/); return m ? `<p><b>${esc(m[1])}</b> ${esc(m[2])}</p>` : `<p>${esc(x)}</p>`; }).join("")}</div>`; };
function sign(a) {
  const d = dlg(`<form novalidate><h2>Read and sign</h2>${paper(a.agreement)}<h3>Where should the money go?</h3><div class="g2"><label>Receive by<select name="type"><option value="mobile_money">Mobile Money</option><option value="bank">Bank account</option></select></label><label data-m>Network<select name="net"><option value="MTN">MTN MoMo</option><option value="VOD">Telecel Cash</option><option value="ATL">AirtelTigo Money</option></select></label><label data-b hidden>Bank<input name="bank" maxlength="80"></label></div><div class="g2"><label><span data-al style="font-weight:600;color:#000">Mobile Money number</span><input name="acct" inputmode="numeric" maxlength="24"></label><label>Name on the account<input name="acct_name" maxlength="80"></label></div><h3>Your ID</h3><p>A clear photo of your Ghana Card, passport, voter ID or driver’s licence. Only ATMAX sees it. We delete it after we check it.</p><label class="btn o fb">Add a photo of your ID<input type="file" accept="image/*"></label><p id="idn" class="soft"></p><h3>Sign</h3><label>Type your full name<input name="name" maxlength="80" autocomplete="off" placeholder="${esc(a.priv.name)}"></label><label class="ck"><input type="checkbox" name="adult"><span>I am 18 or older.</span></label><label class="ck"><input type="checkbox" name="agree"><span>I have read this agreement and I agree. My typed name is my signature.</span></label><p class="err" role="alert"></p><div class="row"><button class="btn" type="submit">Sign the agreement</button><button class="btn o" type="button" data-x>Not now</button></div></form>`);
  const f = d.querySelector("form"), er = f.querySelector(".err"), fi = f.querySelector("[type=file]"), bt = f.querySelector("[type=submit]"); let up = null;
  f.type.onchange = () => { const b = f.type.value === "bank"; f.querySelector("[data-m]").hidden = b; f.querySelector("[data-b]").hidden = !b; f.querySelector("[data-al]").textContent = b ? "Account number" : "Mobile Money number"; };
  fi.onchange = () => { $("idn").textContent = fi.files[0] ? fi.files[0].name : ""; up = null; };
  f.onsubmit = async (e) => {
    e.preventDefault(); er.textContent = "";
    const v = { type: f.type.value, net: f.net.value, bank: f.bank.value, acct: f.acct.value, acct_name: f.acct_name.value, name: f.elements.name.value, adult: f.adult.checked, agree: f.agree.checked };
    if (!v.acct.trim() || !v.acct_name.trim()) { er.textContent = "Tell us where to send the money."; f.acct.focus(); return; }
    if (!fi.files[0]) { er.textContent = "Add a photo of your ID."; return; } if (!v.name.trim()) { er.textContent = "Type your full name to sign."; f.elements.name.focus(); return; }
    if (!v.adult || !v.agree) { er.textContent = v.adult ? "Tick the box to agree." : "Tick the box about your age."; return; }
    bt.disabled = true; bt.textContent = "Signing…"; let x;
    try { if (!up) up = await send1(fi.files[0], "id", a.id); x = await rpc("cr_app_sign", { p_id: a.id, j: { ...v, id_file: up } }); } catch (z) { x = { error: typeof z === "string" ? z : FAIL }; }
    if (x.error) { er.textContent = x.error; bt.disabled = false; bt.textContent = "Sign the agreement"; return; }
    put(x.app); list(); d.close(); say("Signed. Thank you", "We check your ID, then open your film for funding. We email you when it is open.");
  };
}

/* ---------- wiring ---------- */
$("ed").addEventListener("input", (e) => {
  const i = e.target, k = i.name; if (i.type === "file" || !J) return;
  if (i.dataset.tm) J.team = J.team.map((x, n) => n === +i.dataset.tm ? { ...x, [i.dataset.k]: i.value } : x);
  else if (i.dataset.bd) { J.budget = { ...J.budget, [i.dataset.bd]: i.value }; sums(); }
  else if (k) { J[k] = i.type === "checkbox" ? i.checked : i.value; if (k === "have") sums(); if (k === "title") $("fh").textContent = i.value || "Your film"; if (k === "rights" || k === "ep_on") { draw(); const z = document.querySelector(i.type === "radio" ? `[name=rights][value=${i.value}]` : "[name=ep_on]"); if (z) z.focus({ preventScroll: true }); } }
  counts(); touch();
});
$("ed").addEventListener("change", (e) => { if (e.target.dataset.file) take(e.target); });
$("ed").addEventListener("click", async (e) => {
  const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
  if (d.step) return to(+d.step);
  if (d.addt) { J.team = [...J.team, { n: "", r: "", b: "" }]; draw(); const L = document.querySelectorAll('[data-k="n"]'); L[L.length - 1].focus(); return touch(); }
  if (d.rmt) { J.team = J.team.filter((x, i) => i !== +d.rmt); draw(); return touch(); }
  if (d.rms) { const p = J.stills[+d.rms]; J.stills = J.stills.filter((x, i) => i !== +d.rms); draw(); dirty = true; const x = await save(); if (!x.error) drop(p); return; }
  if (d.rmf) { const p = J[d.rmf]; J[d.rmf] = null; draw(); dirty = true; const x = await save(); if (!x.error) drop(p); return; }
  if (d.see) { const w = open("", "_blank"), r = await sb.storage.from(BK).createSignedUrl(d.see, 600).catch(() => ({})); if (r.data && w) w.location = r.data.signedUrl; else if (w) w.close(); return; }
  if (b.id === "bk") return to(step - 1);
  if (b.id === "cl") { const x = await save(); if (x.net) return; return go("#mine"); }
  if (b.id === "nx") {
    b.disabled = true;
    if (step < 8) { if (!cur) dirty = true; const x = await save(); b.disabled = false; if (x.net || (x.error && !cur)) { $("fe").textContent = x.error; return; } return to(step + 1); }
    b.textContent = "Sending…"; const x = await save(true); if (x.error) { draw(); $("fe").textContent = x.error; return; }
    J = null; go("#mine"); say("Your film is with ATMAX", "We read everything and email you our answer. Until then you can take it back and change it.");
  }
});
$("mybox").addEventListener("click", async (e) => {
  const b = e.target.closest("[data-do]"); if (!b) return; const a = A.find((x) => x.id === +b.dataset.id), w = b.dataset.do; if (!a) return;
  if (w === "edit") return go(`#e${a.id}-${a.missing.length && a.status === "changes" ? a.missing[0][0] : a.status === "draft" && a.missing.length ? a.missing[0][0] : 1}`);
  if (w === "sign") return sign(a); if (w === "read") return dlg(`<h2>Your agreement</h2>${paper(a.agreement)}<div class="row" style="margin-top:20px"><button class="btn" type="button" data-x>Close</button></div>`);
  if (!sure(b, w === "del" ? "Tap again to delete it for good" : "Tap again to take it back")) return; b.disabled = true;
  if (w === "del") await wipe(a);
  const x = await rpc(w === "del" ? "cr_app_delete" : "cr_app_back", { p_id: a.id }); if (x.error) { await load(); return say("That did not work", x.error); }
  if (w === "del") { A = A.filter((y) => y.id !== a.id); list(); } else { put(x.app); go(`#e${a.id}-1`); }
});
document.querySelectorAll("[data-start]").forEach((b) => b.onclick = () => user ? go("#new") : need());
addEventListener("hashchange", route); addEventListener("beforeunload", (e) => { if (dirty) e.preventDefault(); });
document.addEventListener("visibilitychange", () => { if (document.hidden && J && dirty) save(); });
(async () => {
  try { sb = supabase.createClient(URL_, KEY); user = (await sb.auth.getSession()).data.session?.user || null; } catch (e) { $("mine").hidden = false; $("mybox").innerHTML = `<p class="err">${FAIL}</p>`; return; }
  await load(); route();
})();
})();
