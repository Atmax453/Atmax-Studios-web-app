var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
const TABDIR = { pay: "payments", stats: "analytics", ann: "announcements", rows: "home-layout", look: "look-and-feel", team: "admin-team", pics: "picture-check", site: "site-rules", houses: "production-houses", profit: "film-profit", house: "house-dashboard" };
const ADMIN = (() => {
  const ROOT = window.__ROOT;
  let S = { tab: "films", me: null, set: {}, R: [], T: [], U: [], AE: [], W: {}, edit: null, msg: "" };
  async function load() {
    var _a;
    const [r, t, u, s, ae, sp, wh, po, pu, ff, fi, pa] = await Promise.all([sb.from("rows").select("*").order("position"), sb.from("titles").select("*").order("id", { ascending: false }), sb.from("profiles").select("*").order("created_at"), sb.from("settings").select("data").eq("id", 1).single(), sb.from("admin_emails").select("*").order("email"), sb.from("sub_profiles").select("id,user_id"), sb.from("watch_history").select("sub_id,title_id"), sb.from("price_options").select("*").order("id"), sb.from("purchases").select("*").order("created_at", { ascending: false }), sb.from("film_files").select("*"), sb.from("film_finance").select("*"), sb.from("payouts").select("*").order("created_at", { ascending: false })]);
    S.R = r.data || [];
    S.T = t.data || [];
    S.U = u.data || [];
    S.set = ((_a = s.data) == null ? void 0 : _a.data) || {};
    S.AE = ae.data || [];
    const own = {};
    (sp.data || []).forEach((x) => own[x.id] = x.user_id);
    S.W = {};
    S.V = {};
    (wh.data || []).forEach((x) => {
      S.V[x.title_id] = (S.V[x.title_id] || 0) + 1;
      const k = own[x.sub_id];
      if (k) S.W[k] = (S.W[k] || 0) + 1;
    });
    S.PO = {};
    (po.data || []).forEach((o) => {
      if (o.active) (S.PO[o.title_id] = S.PO[o.title_id] || []).push(o);
    });
    S.PUR = pu.data || [];
    S.FF = !ff.error;
    S.VS = {};
    try {
      const q = await sb.rpc("view_stats");
      S.VS = q.data || {};
    } catch (e) {
    }
    S.PL = [];
    try {
      for (let i = 0; i < 40; i++) {
        const q = await sb.from("play_log").select("title_id,user_id,created_at").order("created_at", { ascending: false }).range(i * 1e3, i * 1e3 + 999);
        S.PL = S.PL.concat(q.data || []);
        if (!q.data || q.data.length < 1e3) break;
      }
    } catch (e) {
    }
    S.FIN = {};
    (fi.data || []).forEach((x) => S.FIN[x.title_id] = x);
    S.POUT = pa.data || [];
    S.FINOK = !fi.error;
    try {
      const c = await sb.rpc("cr_admin_load");
      S.CR = c.error || !c.data || c.data.error ? { roles: [], funds: [], payable: {}, bad: true } : c.data;
    } catch (e) {
      S.CR = { roles: [], funds: [], payable: {}, bad: true };
    }
    try {
      const c = await sb.rpc("cr_admin_apps");
      S.FA = c.error || !Array.isArray(c.data) ? null : c.data;
    } catch (e) {
      S.FA = null;
    }
    /* applications past their time: their private files go first, then the record */
    sb.rpc("cr_admin_old").then(async (r) => {
      for (const x of Array.isArray(r.data) ? r.data : []) {
        const b = sb.storage.from("film-apps"), dir = x.folder + "/" + x.id, l = await b.list(dir, { limit: 100 });
        if (l.error) continue;
        if (l.data && l.data.length && (await b.remove(l.data.map((f) => dir + "/" + f.name))).error) continue;
        await sb.rpc("cr_admin_old", { p_gone: x.id });
      }
    }).catch(() => {
    });
    {
      const dn = await sb.from("donations").select("*").order("created_at", { ascending: false });
      S.DON = dn.data || [];
    }
    await loadPeople();
    await loadPriv();
    {
      const b = await sb.from("film_budget").select("title_id,budget");
      S.BUD = {};
      (b.data || []).forEach((x) => S.BUD[x.title_id] = +x.budget);
    }
    const fm = {};
    (ff.data || []).forEach((x) => fm[x.title_id] = x.video_url);
    if (S.FF) S.T.forEach((t2) => {
      if (fm[t2.id] != null) t2.video_url = fm[t2.id];
    });
    shell();
  }

  function site() {
    const d = S.set;
    return '<form id="sf" class="panel"><h3>Site rules</h3><label class="chk"><input type="checkbox" name="herotr" '.concat(d.heroTr !== false ? "checked" : "", '> Play trailers without sound in the home banner</label><label class="chk"><input type="checkbox" name="maint" ').concat(d.maint ? "checked" : "", '> Maintenance mode (viewers see a "back soon" page, admins still get in)</label><label class="chk"><input type="checkbox" name="norate" ').concat(d.noRate ? "checked" : "", '> Turn off ratings everywhere</label><label class="chk"><input type="checkbox" name="nocr" ').concat(d.noCr ? "checked" : "", '> Turn off rating of cast performances</label><label class="chk"><input type="checkbox" name="nolb" ').concat(d.noLb ? "checked" : "", '> Hide the "Top Performances" board on Home</label><label class="chk"><input type="checkbox" name="nocom" ').concat(d.noCom ? "checked" : "", '> Turn off comments everywhere</label><label class="chk"><input type="checkbox" name="donate" ').concat(d.donate !== false ? "checked" : "", '> Show the green Donate button (turns donations on or off everywhere)</label><label>Smallest donation (GH\u20B5)<input type="number" name="donmin" min="1" max="1000" value="').concat(d.donMin || 5, '"></label><label>Production houses can upload films after they have this many films on the site<input type="number" name="housemin" min="1" max="100" value="').concat(d.houseMin || 3, '"></label><label>Verified badge: films a person must work on<input type="number" name="verfilms" min="1" max="100" value="').concat(d.verFilms || 5, '"></label><label>Verified badge: different production houses they must work with<input type="number" name="verhouses" min="1" max="100" value="').concat(d.verHouses || 5, '"></label><label>Profiles allowed per account<input type="number" name="maxp" min="1" max="10" value="').concat(d.maxp || 5, '"></label><h3 style="margin-top:1.2rem">Emails sent to members</h3><p style="color:var(--mute);font-size:.85rem;margin:0 0 .4rem">Sent from your Gmail. Switch any of them off to stop that email.</p><label class="chk"><input type="checkbox" name="em_purchase" ').concat(d.em_purchase !== false ? "checked" : "", '> Receipt when someone buys a film, donates or becomes an Executive Producer</label><label class="chk"><input type="checkbox" name="em_verified" ').concat(d.em_verified !== false ? "checked" : "", '> "You are verified" card when a person gets the gold badge</label><label class="chk"><input type="checkbox" name="em_credit" ').concat(d.em_credit !== false ? "checked" : "", '> "You have been added to a film" with the poster</label><label class="chk"><input type="checkbox" name="em_profile" ').concat(d.em_profile !== false ? "checked" : "", '> "Your profile was updated" when someone saves their profile</label>\n <div class="acts"><button class="btn">Save site rules</button></div>').concat(note(), '</form><div class="panel" id="elog"><h3>Recent emails</h3><p style="color:var(--mute)">Loading\u2026</p></div>');
  }
  function ann() {
    const d = S.set;
    return '<form id="af" class="panel"><label>Message shown at the top of the viewer site<input name="announce" maxlength="160" value="'.concat(esc(d.announce), '"></label><label class="chk"><input type="checkbox" name="on" ').concat(d.announceOn ? "checked" : "", '> Show the banner</label><div class="acts"><button class="btn">Save announcement</button></div>').concat(note(), "</form>");
  }
  function backup() {
    return '<div class="panel"><p style="color:var(--mute)">Download your data as spreadsheet files.</p><div class="acts"><button class="btn" data-exp="films">Download films</button><button class="btn ghost" data-exp="users">Download users</button></div></div>';
  }
  async function loadPriv() {
    window.PRIV = {};
    window.CLAIMS = [];
    window.CREQ = [];
    window.HPRIV = {};
    window.PROG = {};
    window.HCLAIMS = [];
    window.HSUB = [];
    try {
      {
        const hs = await sb.from("film_submissions").select("*").order("created_at", { ascending: false });
        window.HSUB = hs.data || [];
      }
      {
        const hc = await sb.rpc("admin_house_claims");
        window.HCLAIMS = hc.data || [];
      }
      {
        const cq = await sb.from("credit_requests").select("*").eq("status", "pending").order("created_at");
        window.CREQ = cq.data || [];
      }
      const pg = await sb.rpc("person_progress");
      (pg.data || []).forEach((x) => window.PROG[x.person_id] = x);
      const hp = await sb.rpc("admin_houses_private");
      (hp.data || []).forEach((x) => window.HPRIV[x.id] = x);
      const a = await sb.rpc("admin_people_private");
      (a.data || []).forEach((x) => window.PRIV[x.id] = x);
      const c = await sb.rpc("admin_claims");
      window.CLAIMS = c.data || [];
    } catch (e) {
    }
  }
  function claimsHTML() {
    const l = (window.CLAIMS || []).filter((c) => c.status == "pending");
    if (!l.length) return "";
    return '<div class="panel" style="margin-bottom:.8rem"><h3 style="margin:0 0 .4rem">Claim requests ('.concat(l.length, ')</h3><p style="color:var(--mute);font-size:.85rem;margin:0 0 .5rem">Someone says \u201Cthis profile is me\u201D. Check them (email, social media, a message) before you approve. Approving makes their account a creator account.</p>').concat(l.map((c) => {
      const p = window.PPL[c.person_id];
      return '<div style="display:flex;gap:.5rem;align-items:center;flex-wrap:wrap;padding:.4rem 0;border-top:1px solid var(--line,#8883)"><span style="flex:1"><b>'.concat(esc(p ? p.name : "(deleted)"), '</b><br><small style="color:var(--mute)">').concat(esc(c.email || ""), " \xB7 ").concat(esc(String(c.created_at || "").slice(0, 10)), '</small></span><button class="btn" data-ca="').concat(c.id, '">Approve</button> <button class="btn del" data-cr="').concat(c.id, '">Reject</button></div>');
    }).join(""), "</div>");
  }
  /* characters and other films sent by cast and crew. The film list on Wikidata is checked here, on this device; the admin decides */
  const mark = (ok, t) => '<li class="' + (ok ? "y" : "n") + '">' + t + "</li>";
  function creqHTML() {
    const l = window.CREQ || [];
    if (!l.length) return "";
    return '<div class="panel" style="margin-bottom:.8rem"><h3 style="margin:0 0 .4rem">Film credits to check ('.concat(l.length, ')</h3><p style="color:var(--mute);margin:0 0 .8rem">The system looks first. You make the final choice.</p><div class="crqs">').concat(l.map((c) => {
      const p = window.PPL[c.person_id] || { name: "(deleted)" }, t = S.T.find((x) => +x.id === +c.title_id), as = c.kind === "as";
      return '<section class="crq" data-cq="' + c.id + '"><span class="crt0">' + (as ? "Character name" : "Checking\u2026") + "</span><h4>" + esc(as ? t ? t.title : "(deleted film)" : c.film_name + (c.film_year ? " (" + c.film_year + ")" : "")) + "</h4><p><b>" + esc(p.name) + "</b> says: " + esc([c.part === "extra" ? "" : c.role, partSay(c)].filter(Boolean).join(", ")) + "</p><ul>" + (as ? mark(1, "Already in this film on YAABA") : mark(0, "Looking on Wikidata\u2026")) + "</ul>" + (c.link ? '<p><a href="' + esc(c.link) + '" target="_blank" rel="noopener noreferrer">Open the link (' + esc(linkName(c.link)) + ")</a></p>" : "") + (c.proof_url ? '<p><a href="' + esc(c.proof_url) + '" target="_blank" rel="noopener noreferrer">See the proof photo</a></p>' : "") + '<div class="acts"><button class="btn" data-cqy="' + c.id + '">Approve</button> <button class="btn ghost" data-cqn="' + c.id + '">Reject</button></div></section>';
    }).join(""), "</div></div>");
  }
  async function creqCheck() {
    for (const c of (window.CREQ || []).filter((x) => x.kind === "film")) {
      const box = document.querySelector('[data-cq="' + c.id + '"]');
      if (!box) continue;
      const p = window.PPL[c.person_id] || { name: "" }, tag = box.querySelector(".crt0"), ul = box.querySelector("ul");
      let r = c.__r, L = [];
      try {
        if (r === void 0) {
          let id = c.source_id;
          if (!id) {
            const f = (await wdFind(c.film_name)).filter((x) => pnorm(x.name) === pnorm(c.film_name) && (!c.film_year || !x.year || Math.abs(x.year - c.film_year) < 2));
            if (f.length === 1) id = f[0].id;
          }
          r = c.__r = id ? await wdCheck(id, p.name) : null;
        }
        if (!r) L = [mark(0, "The film is not on Wikidata")];
        else {
          const same = pnorm(r.name) === pnorm(c.film_name), yr = !c.film_year || !r.year || Math.abs(r.year - c.film_year) < 2;
          L = [mark(same && yr, same && yr ? 'The film was found: <a href="https://www.wikidata.org/wiki/' + r.id + '" target="_blank" rel="noopener noreferrer">' + esc(r.name) + (r.year ? " (" + r.year + ")" : "") + "</a>" : "The name or year is different: " + esc(r.name) + (r.year ? " (" + r.year + ")" : "")), mark(r.inIt, r.inIt ? "Their name is in its cast and crew list" : r.listed ? "Their name is not in its list. These lists are often incomplete" : "It has no cast and crew list")];
          if (same && yr && r.inIt) {
            tag.textContent = "Strong match";
            tag.classList.add("g");
            L.push(mark(0, "Two people can share a name, so check it is them"));
          }
        }
      } catch (e) {
        L = [mark(0, "Wikidata did not answer. Check this one yourself")];
      }
      if (!tag.classList.contains("g")) tag.textContent = "Please look";
      L.push(mark(!!c.proof_url, c.proof_url ? "They sent a proof photo" : "No proof photo"));
      ul.innerHTML = L.join("");
    }
  }
  /* the verified badge and its switch, together in one column */
  const vfSw = (p) => {
    const v = window.VER[p.id];
    return '<button type="button" class="vsw" role="switch" aria-checked="' + !!v + '" aria-label="Verified badge for ' + esc(p.name) + '" data-pv="' + p.id + '">' + VBDG.replace(/^\u2060/, "").replace(' role="img" title="Verified" aria-label="Verified"', ' aria-hidden="true"') + '<span class="vst" aria-hidden="true"></span></button><small class="vsl">' + (v ? v === "admin" ? "On" : "On, automatic" : "Off") + "</small>";
  };
  function peopleTab() {
    const all = Object.values(window.PPL || {}), e = S.pedit, mg = S.pmerge;
    const rolesOf = (pid) => {
      const o = /* @__PURE__ */ new Set();
      S.T.forEach((t) => (Array.isArray(t.credits) ? t.credits : []).forEach((x) => {
        if (x && +x.pid === +pid && x.r) o.add(x.r);
      }));
      return [...o].slice(0, 3).join(" \xB7 ");
    };
    const form = e ? '<div class="fov"><form id="pf" class="panel fwin"><div class="fhd"><h3>'.concat(e.id ? "Edit person" : "Add person", '</h3><button type="button" class="fclose" id="pcx" aria-label="Close">\xD7</button></div>\n <div style="display:flex;align-items:center;margin:.6rem 0"><div class="crp" style="width:90px;height:90px;margin-right:1rem;background-image:').concat(e.photo_url ? "url('".concat(esc(e.photo_url), "')") : "none", '">').concat(e.photo_url ? "" : "+", '<input type="file" name="photo" accept="image/*"></div><small style="color:var(--mute)">Tap the circle to ').concat(e.photo_url ? "replace" : "add", ' the photo. It updates everywhere this person appears.</small></div><div class="fpkb" id="fpkb"></div>\n <label>Name<input name="name" required value="').concat(esc(e.name), '"></label><label>Label to tell people with the same name apart (optional)<input name="label" value="').concat(esc(e.label), '"></label><label>Creator login email (optional). When this person signs up or signs in with this email they get a creator account<input name="lemail" type="email" value="').concat(esc(e.id && window.PRIV[e.id] ? window.PRIV[e.id].link_email : ""), '"></label><label>About (public bio, optional)<textarea name="bio" rows="4" maxlength="1200">').concat(esc(e.bio || ""), '</textarea></label><div class="acts"><button class="btn">Save</button><button type="button" class="btn ghost" id="pcx2">Cancel</button></div>').concat(note(), "</form></div>") : "";
    const mgf = mg ? '<div class="fov"><div class="panel fwin"><div class="fhd"><h3>Merge \u201C'.concat(esc(mg.name), '\u201D</h3><button type="button" class="fclose" id="pmx" aria-label="Close">\xD7</button></div><p>Pick the person to keep. All of \u201C').concat(esc(mg.name), "\u201D's films and ratings move to them, then \u201C").concat(esc(mg.name), '\u201D is removed. This cannot be undone.</p><label>Keep this person<select id="pmk"><option value="">Choose\u2026</option>').concat(all.filter((p) => p.id != mg.id).map((p) => '<option value="'.concat(p.id, '">').concat(esc(p.name)).concat(p.label ? " (" + esc(p.label) + ")" : "", " \xB7 ").concat(filmsOf(p.id), " films</option>")).join(""), '</select></label><div class="acts"><button class="btn del" id="pmgo">Merge</button><button class="btn ghost" id="pmx2">Cancel</button></div>').concat(note(), "</div></div>") : "";
    return form + mgf + claimsHTML() + creqHTML() + '<div class="panel scroll"><div style="display:flex;gap:.6rem;align-items:center;flex-wrap:wrap;margin-bottom:.6rem"><h3 style="margin:0;flex:1">People ('.concat(all.length, ')</h3><button class="btn" id="padd">Add person</button></div><p style="color:var(--mute);margin:.2rem 0 .6rem;font-size:.85rem">A person gets the gold tick by themselves after working on ').concat(S.set.verFilms || 5, " films with ").concat(S.set.verHouses || 5, ' different production houses (change these numbers in Site rules), or you can switch it on and off by hand. Everyone listed in Cast &amp; crew. Each person exists once, so their photo and ratings follow them across all films.</p><input id="pq" type="search" placeholder="Search people\u2026" autocomplete="off"><table id="pt"><tr><th></th><th>Name</th><th>Verified badge</th><th>Roles</th><th>Films</th><th></th></tr>').concat(all.map((p) => '<tr data-q="'.concat(esc(pnorm(p.name + " " + (p.label || ""))), '"><td><span class="crp" style="width:38px;height:38px;margin:0;display:inline-flex;font-size:1rem;background-image:').concat(p.photo_url ? "url('".concat(esc(p.photo_url), "')") : "none", '">').concat(p.photo_url ? "" : esc(p.name.charAt(0).toUpperCase()), "</span></td><td>").concat(esc(p.name)).concat(p.label ? '<br><small style="color:var(--mute)">'.concat(esc(p.label), "</small>") : "", '</td><td class="vtd">').concat(vfSw(p), "</td><td>").concat(esc(rolesOf(p.id)), '<br><small style="color:var(--mute)">').concat((window.PROG[p.id] || {}).films || 0, "/").concat(S.set.verFilms || 5, " films \xB7 ").concat((window.PROG[p.id] || {}).houses || 0, "/").concat(S.set.verHouses || 5, " houses</small>").concat(window.PRIV[p.id] && window.PRIV[p.id].user_id ? '<br><small style="color:var(--mute)">Creator \u2713 '.concat(esc(window.PRIV[p.id].user_email || ""), "</small>") : window.PRIV[p.id] && window.PRIV[p.id].link_email ? '<br><small style="color:var(--mute)">Invited: '.concat(esc(window.PRIV[p.id].link_email), "</small>") : "", "</td><td>").concat(filmsOf(p.id), '</td><td><button class="btn ghost" data-pe="').concat(p.id, '">Edit</button> <button class="btn ghost" data-pm="').concat(p.id, '">Merge\u2026</button> <button class="btn del" data-pd="').concat(p.id, '">Delete</button></td></tr>')).join(""), "</table></div>");
  }
  function peopleBind() {
    const go = () => shell();
    {
      const pk = document.getElementById("fpkb");
      if (pk && S.pedit) focusPick(pk, S.pedit.photo_url, S.pedit.photo_focus);
    }
    document.querySelectorAll("[data-pv]").forEach((b) => b.onclick = async () => {
      const id = +b.dataset.pv, on = !!window.VER[id], p = window.PPL[id];
      const lb = b.parentNode.querySelector(".vsl"), say = (v) => {
        b.setAttribute("aria-checked", v);
        lb.textContent = v ? "On" : "Off";
      };
      b.disabled = true;
      say(!on);
      const r = await sb.from("people").update(on ? { verified: false, unverified: true } : { verified: true, unverified: false }).eq("id", id);
      b.disabled = false;
      if (r.error) {
        say(on);
        lb.textContent = "Not saved. Try again.";
        return;
      }
      if (on) delete window.VER[id];
      else window.VER[id] = "admin";
      Object.assign(p, on ? { verified: false, unverified: true } : { verified: true, unverified: false });
      ptoast(p.name + (on ? ": verified badge is off." : ": verified badge is on."));
    });
    document.querySelectorAll("[data-ca]").forEach((b) => b.onclick = async () => {
      if (!confirm("Approve this claim? This person becomes the owner of the profile and gets a creator account.")) return;
      const r = await sb.rpc("approve_claim", { cid: +b.dataset.ca });
      done(r.error ? r.error.message : "Approved.");
    });
    document.querySelectorAll("[data-cr]").forEach((b) => b.onclick = async () => {
      const r = await sb.from("person_claims").update({ status: "rejected" }).eq("id", +b.dataset.cr);
      done(r.error ? r.error.message : "Rejected.");
    });
    [["cqy", true], ["cqn", false]].forEach(([k, ok]) => document.querySelectorAll("[data-" + k + "]").forEach((b) => b.onclick = async () => {
      b.closest(".acts").querySelectorAll("button").forEach((x) => x.disabled = true);
      const r = await sb.rpc("decide_credit", { cid: +b.dataset[k], ok });
      done(r.error ? r.error.message : ok ? "Approved. It shows on their page now." : "Rejected.");
    }));
    creqCheck();
    const a = $("#padd");
    if (a) a.onclick = () => {
      S.pedit = {};
      go();
    };
    document.querySelectorAll("[data-pe]").forEach((b) => b.onclick = () => {
      S.pedit = Object.assign({}, window.PPL[b.dataset.pe]);
      go();
    });
    document.querySelectorAll("[data-pm]").forEach((b) => b.onclick = () => {
      S.pmerge = window.PPL[b.dataset.pm];
      go();
    });
    ["#pcx", "#pcx2"].forEach((i) => {
      const c = $(i);
      if (c) c.onclick = () => {
        S.pedit = null;
        go();
      };
    });
    ["#pmx", "#pmx2"].forEach((i) => {
      const c = $(i);
      if (c) c.onclick = () => {
        S.pmerge = null;
        go();
      };
    });
    const q = $("#pq");
    if (q) {
      const ft = () => {
        const v = q.value.trim().toLowerCase();
        document.querySelectorAll("#pt tr[data-q]").forEach((r) => r.style.display = !v || r.dataset.q.includes(v) ? "" : "none");
      };
      q.oninput = ft;
    }
    const pf = $("#pf");
    if (pf) pf.onsubmit = async (ev) => {
      ev.preventDefault();
      const v = Object.fromEntries(new FormData(pf)), ok = pf.querySelector(".ok"), btn = pf.querySelector("button:not([type=button])");
      btn.disabled = true;
      try {
        const n = (v.name || "").trim(), l = (v.label || "").trim() || null;
        if (!n) throw new Error("Enter a name.");
        if (Object.values(window.PPL).some((p) => p.id != S.pedit.id && pnorm(p.name) === pnorm(n) && pnorm(p.label) === pnorm(l))) throw new Error("Another person already has this exact name and label. Change the label, or merge the two.");
        let photo = S.pedit.photo_url || null;
        if (v.photo && v.photo.size) {
          ok.textContent = "Uploading photo\u2026";
          photo = await upload(v.photo, "people");
        }
        const le = (v.lemail || "").trim().toLowerCase() || null, old = S.pedit.id && window.PRIV[S.pedit.id] ? window.PRIV[S.pedit.id].link_email : null, row = { name: n, label: l, photo_url: photo, photo_focus: photo ? v.focus || null : null, bio: (v.bio || "").trim() || null, link_email: le };
        if (S.pedit.id && (le || null) !== (old || null)) row.user_id = null;
        const r = S.pedit.id ? await sb.from("people").update(row).eq("id", S.pedit.id) : await sb.from("people").insert(row);
        if (r.error) throw new Error(r.error.message);
        S.pedit = null;
        done("Saved.");
      } catch (er) {
        ok.textContent = er.message || "Something went wrong.";
        btn.disabled = false;
      }
    };
    document.querySelectorAll("[data-pd]").forEach((b) => b.onclick = async () => {
      const p = window.PPL[b.dataset.pd], n = filmsOf(p.id);
      if (!confirm(n ? "\u201C".concat(p.name, "\u201D is listed in ").concat(n, " film").concat(n == 1 ? "" : "s", ". Deleting removes them from those films and deletes their ratings. Delete anyway?") : "Delete \u201C".concat(p.name, "\u201D? This cannot be undone."))) return;
      if (n) {
        for (const t of S.T.filter((t2) => Array.isArray(t2.credits) && t2.credits.some((x) => x && +x.pid === +p.id))) {
          await sb.from("titles").update({ credits: t.credits.filter((x) => !(x && +x.pid === +p.id)) }).eq("id", t.id);
        }
      }
      const r = await sb.from("people").delete().eq("id", p.id);
      done(r.error ? r.error.message : "Deleted.");
    });
    const mgo = $("#pmgo");
    if (mgo) mgo.onclick = async () => {
      const k = +$("#pmk").value;
      if (!k) return;
      const keep = window.PPL[k];
      if (!confirm("Merge \u201C".concat(S.pmerge.name, "\u201D into \u201C").concat(keep.name, "\u201D? This cannot be undone."))) return;
      mgo.disabled = true;
      const r = await sb.rpc("merge_people", { keep: k, drop_id: S.pmerge.id });
      S.pmerge = null;
      done(r.error ? r.error.message : "Merged.");
    };
  }
  /* ---------- plain-language admin: menu, overview, film form ---------- */
  const NI = { home: '<path d="M4 11l8-7 8 7v8.200a.8.8 0 01-.8.8H15v-5.500H9V20H4.800a.8.8 0 01-.8-.8z"/>', films: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M8 5v14M16 5v14M3 12h18"/>', rows: '<path d="M4 6h16M4 12h16M4 18h10"/>', pics: '<rect x="3" y="4.500" width="18" height="15" rx="2"/><circle cx="8.500" cy="10" r="1.700"/><path d="M4 18l5.500-5 3.500 3 3-2.500 4.500 4"/>', stats: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', pay: '<rect x="2.500" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.800"/>', house: '<path d="M12 3v18M16.500 7.500c-.8-1.400-2.500-2-4.500-2-2.500 0-4.300 1.100-4.300 3 0 4.200 9 2.200 9 6.700 0 2-2 3.300-4.700 3.300-2.300 0-4.200-.9-5-2.500"/>', profit: '<path d="M3 17l6-6 4 4 8-9M15 6h6v6"/>', people: '<circle cx="9" cy="8" r="3.500"/><path d="M2.500 19.500c.5-3.500 3-5.500 6.500-5.500s6 2 6.500 5.500M16 4.800a3.500 3.500 0 010 6.400M18 14.500c2 .7 3.200 2.500 3.500 5"/>', houses: '<path d="M4 20V8l8-4 8 4v12zM9 20v-5h6v5"/>', creators: '<path d="M12 3l2.600 5.600 6 .8-4.400 4.200 1.100 6L12 16.700 6.700 19.600l1.100-6L3.400 9.400l6-.8z"/>', users: '<circle cx="12" cy="8" r="4"/><path d="M4.500 20c.6-4 3.600-6 7.500-6s6.900 2 7.500 6"/>', team: '<path d="M12 3l7.500 3v5.500c0 4.500-3 8-7.500 9.500-4.500-1.500-7.500-5-7.500-9.500V6z"/>', look: '<path d="M12 3.500a8.500 8.500 0 100 17c1.500 0 2-1 1.500-2.200-.6-1.500.3-2.800 2-2.800h2.200c1.700 0 2.800-1.300 2.800-3.300 0-4.800-3.800-8.700-8.500-8.700z"/><circle cx="8" cy="11" r="1"/><circle cx="12" cy="8" r="1"/><circle cx="16" cy="11" r="1"/>', ann: '<path d="M4 10v4h3l7 4V6l-7 4zM17.500 9a4 4 0 010 6"/>', site: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>', backup: '<path d="M12 4v11M7 10.500l5 5 5-5M4.500 20h15"/>', out: '<path d="M10 4H5v16h5M14 8l4 4-4 4M18 12H9"/>', eye: '<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="3"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>' };
  const ic = (k) => '<svg viewBox="0 0 24 24" aria-hidden="true">' + NI[k] + "</svg>";
  const MENU = [["", ["home", "Overview", "How the site is doing, and what needs you"]], ["Films", ["films", "All films", "Add a film, change its details, pictures and price"], ["rows", "Home page rows", "The rows of films on the home page and their order"], ["pics", "Picture check", "Finds pictures that do not load"]], ["Money", ["stats", "Views and money", "Views and payments across all films"], ["pay", "Payments", "Who paid, and sending money to film owners"], ["house", "What you earn", "The share ATMAX STUDIOS keeps"], ["profit", "Film profit", "What each film cost against what it made"]], ["People", ["people", "Cast and crew", "Photos, names and verified ticks"], ["houses", "Production houses", "Companies behind the films"], ["creators", "Creator Program", "Approve roles and release film money"], ["users", "Viewers", "Accounts on your site"], ["team", "Admin team", "Who can open this admin"]], ["Your site", ["look", "Look and feel", "Logo, colours and animations"], ["ann", "Announcement", "A message at the top of the site"], ["site", "Site rules", "Ratings, comments, donations and emails"], ["backup", "Backup", "Download your films and viewers"]]];
  const tabOf = (k) => MENU.reduce((a, g) => a || g.slice(1).find((x) => x[0] === k), null);
  const adTheme = () => {
    const l = dkey("t", "dark") === "light";
    document.documentElement.classList.toggle("adl", l);
    document.documentElement.classList.add("adon");
    document.querySelectorAll("[data-adl]").forEach((b) => {
      b.setAttribute("aria-label", l ? "Switch to dark" : "Switch to light");
      const s = b.querySelector("span");
      if (s) s.textContent = l ? "Dark screen" : "Light screen";
      b.onclick = () => {
        dset("t", l ? "dark" : "light");
        adTheme();
      };
    });
  };
  const toast = (m, bad) => {
    document.querySelectorAll(".adt").forEach((x) => x.remove());
    const d = document.createElement("div");
    d.className = "adt" + (bad ? " bad" : "");
    d.setAttribute("role", "status");
    d.textContent = m;
    ($("#adm") || document.body).appendChild(d);
    setTimeout(() => d.remove(), bad ? 7e3 : 4e3);
  };
  const missing = (t) => [[!pick(t, "poster").src, "a poster", "pics"], [!t.video_url && !making(t), "the film video", "video"], [!t.trailer_url, "a trailer", "video"], [!(t.credits || []).length, "cast and crew", "cast"], [!t.age_rating, "an age rating", "about"], [!t.hook, "a short line for the banner", "about"], [!(t.stills || []).length, "stills", "pics"]].filter((x) => x[0]);
  const openFilm = (id, tab) => {
    try {
      sessionStorage.setItem("atmax_edit", id + ":" + (tab || "about"));
    } catch (e) {
    }
    navTo("/admin/films/");
  };
  function home() {
    const C = S.CR || {}, L = [], n = (a) => (a || []).filter((x) => x.status === "pending").length, add = (tx, bt, at) => L.push(`<li><span>${tx}</span><button type="button" class="dbn" ${at}>${bt}</button></li>`), many = (k, a, b) => k + " " + (k === 1 ? a : b);
    const r = n(C.roles), cl = n(window.CLAIMS), hc = n(window.HCLAIMS), hs = n(window.HSUB);
    const fa = (S.FA || []).filter((x) => x.status === "sent").length, fs = (S.FA || []).filter((x) => x.status === "signed").length;
    if (fa) add(`<b>${many(fa, "film", "films")}</b> asking to raise money`, "Read", 'data-t="creators"');
    if (fs) add(`<b>${many(fs, "film", "films")}</b> signed and ready to open`, "Open", 'data-t="creators"');
    if (r) add(`<b>${many(r, "new role", "new roles")}</b> waiting for your yes`, "Check", 'data-t="creators"');
    if (cl) add(`<b>${many(cl, "person says", "people say")}</b> a cast profile is theirs`, "Check", 'data-t="people"');
    const cq = (window.CREQ || []).length;
    if (cq) add(`<b>${many(cq, "film credit", "film credits")}</b> to check`, "Check", 'data-t="people"');
    if (hc) add(`<b>${many(hc, "production house", "production houses")}</b> asking for access`, "Check", 'data-t="houses"');
    if (hs) add(`<b>${many(hs, "film", "films")}</b> sent by production houses`, "Check", 'data-t="houses"');
    S.T.filter((t) => t.status !== "draft").map((t) => [t, missing(t)]).filter((x) => x[1].length).slice(0, 6).forEach(([t, m]) => add(`<b>${esc(t.title)}</b> still needs ${esc(m.map((x) => x[1]).join(", ").replace(/, ([^,]*)$/, " and $1"))}`, "Add", `data-ef="${t.id}:${m[0][2]}"`));
    const off = S.R.filter((x) => x.active === false).map((x) => x.name);
    if (off.length) add(`<b>${esc(off.join(", "))}</b> ${off.length === 1 ? "row is" : "rows are"} hidden from viewers`, "Rows", 'data-t="rows"');
    const go = [["new", "films", "Add a film"], ["films", "films", "Change a film"], ["pay", "pay", "See payments"], ["ann", "ann", "Write an announcement"], ["look", "look", "Change logo or colours"], ["people", "people", "Update cast photos"]];
    return `<div class="dgo">${go.map((g) => `<button type="button" ${g[0] === "new" ? "data-nf" : `data-t="${g[0]}"`}>${ic(g[1])}<span>${g[2]}</span></button>`).join("")}</div>${L.length ? `<section class="dcd dtodo"><h4>Needs you</h4><ul>${L.join("")}</ul></section>` : ""}<div data-dall></div>`;
  }
  /* ---------- film form: one short page at a time ---------- */
  const FT = [["about", "About"], ["video", "Video"], ["pics", "Pictures"], ["cast", "Cast"], ["price", "Price"], ["owner", "Owner"], ["more", "More"]], GEN = ["Horror", "Drama", "Comedy", "Action", "Romance", "Thriller", "Documentary", "Family"];
  const SW = { poster: ["Poster", "The tall picture on the film cards.", "1000 \xD7 1500"], pc: ["Wide banner", "The big picture on laptops and TVs.", "1920 \xD7 1080"], phone: ["Phone banner", "The big picture on phones. If empty, the wide banner is used.", "1080 \xD7 1350"], head: ["Film page picture", "Only if you want a different picture on the film page.", "1280 \xD7 720"] };
  const sw = (nm, on, l, h) => `<label class="swl"><input type="checkbox" name="${nm}" ${on ? "checked" : ""}><span><b>${l}</b>${h ? `<small>${h}</small>` : ""}</span></label>`;
  const fld = (l, inp, h) => `<label class="fl"><b>${l}</b>${h ? `<small>${h}</small>` : ""}${inp}</label>`;
  const fbtn = (nm, tx, acc, more) => `<label class="dbn fpkb">${tx}<input type="file" name="${nm}" accept="${acc}" ${more || ""}></label>`;
  const DRV = `<details class="hlp"><summary>How to get a Google Drive link</summary><ol><li>Open the file in Google Drive and tap <b>Share</b>.</li><li>Under General access choose <b>Anyone with the link</b>.</li><li>Tap <b>Copy link</b> and paste it here.</li></ol></details>`;
  /* release time: two boxes, Ghana time (the same as UTC). relAt says when, or what is missing */
  const relOf = (e) => e.publish_at ? [new Date(e.publish_at).toISOString().slice(0, 10), new Date(e.publish_at).toISOString().slice(11, 16)] : ["", ""];
  const relAt = (f) => {
    const d = f.elements.rel_date, t = f.elements.rel_time;
    if (d.validity.badInput) return { bad: "The release date is not complete. Fill in the day, month and year.", el: d };
    if (t.validity.badInput) return { bad: "The release time is not complete. Fill in the hour, the minutes and AM or PM.", el: t };
    if (!d.value && t.value) return { bad: "Choose the release date too.", el: d };
    if (d.value && !t.value) return { bad: "Choose the release time too.", el: t };
    if (!d.value) return { at: null };
    const x = new Date(d.value + "T" + t.value + ":00Z");
    return isNaN(x) || x.getUTCFullYear() < 2000 || x.getUTCFullYear() > 2100 ? { bad: "Check the year in the release date.", el: d } : { at: x };
  };
  const relSay = (f) => {
    const n = f.querySelector("#reln"), x = relAt(f), soon = f.elements.status.value === "soon";
    if (!n) return;
    const w = x.at && x.at.toLocaleString("en-GB", { timeZone: "UTC", weekday: "long", day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" });
    n.classList.toggle("bad", !!x.bad);
    n.textContent = x.bad || (!x.at ? soon ? "No release time yet. The film stays in Coming soon until you change it." : "Optional. Leave empty if it is out now." : x.at <= new Date() ? soon ? "That time has passed, so the film comes out as soon as you save." : "Came out on " + w + "." : "Stays in Coming soon, then comes out by itself on " + w + ", Ghana time.");
  };
  function filmForm(e, opts) {
    const v = (x) => esc(x == null ? "" : x), stv = e.in_production ? "making" : e.status === "draft" || e.status === "soon" ? e.status : "published", AG = ["All ages", "7+", "12+", "16+", "18+"];
    const pz = ([k, , ar, , un, fn]) => `<section class="pz" data-k="${k}"><h4>${SW[k][0]}</h4><p>${SW[k][1]} Best size ${SW[k][2]}.</p><div class="fp" data-slot="${k}" style="aspect-ratio:${ar.replace(":", "/")};max-width:${k === "phone" ? 200 : k === "poster" ? 170 : 360}px"><i></i><span class="pze">${ic("pics")}Add a picture</span></div><small class="pzf">Tap the most important spot, like a face. It will never be cut off.</small><div class="pza">${fbtn(fn, "Choose picture", "image/*")}<button type="button" class="dbn" data-lk>Use a link</button><button type="button" class="dbn quiet" data-rm>Remove</button></div><div class="pzl" hidden><input name="${un}" value="${v(e[un])}" placeholder="Paste the picture link" aria-label="${SW[k][0]} link" inputmode="url"></div><input type="hidden" name="fx_${k}" value="${v(((e.focus || {})[k] || [50, 50]).join(" "))}"></section>`;
    const P = {
      about: `${fld("Main title", `<input name="title" value="${v(e.title)}" autocomplete="off" placeholder="Example: LEFT IN THE DARK">`)}${fld("Supporting title", `<input name="title_sub" maxlength="80" value="${v(e.title_sub)}" autocomplete="off" placeholder="Example: A DAYASAW CRISIS">`, "Optional. Shown smaller, under the main title.")}<div class="f2">${fld("Year", `<input name="year" type="number" inputmode="numeric" value="${v(e.year)}">`)}${fld("Age", `<select name="age_rating"><option value="">Not shown</option>${AG.map((x) => `<option ${e.age_rating === x ? "selected" : ""}>${x}</option>`).join("")}</select>`)}</div>
${fld("Genre", `<input name="genre" value="${v(e.genre)}" placeholder="Tap below or type">`)}<div class="gch">${GEN.map((g) => `<button type="button" data-g="${g}">${g}</button>`).join("")}</div>
${fld("What is it about?", `<textarea name="description" rows="4">${v(e.description)}</textarea>`, "Two or three sentences. People see this first.")}
${fld("Short line for the banner", `<input name="hook" maxlength="60" value="${v(e.hook)}" placeholder="They should have stayed home">`, "Optional, up to 60 letters.")}
<fieldset class="rds"><legend>Who can see it?</legend>${[["published", "Everyone", "People can watch it now."], ["soon", "Coming soon", "Finished, waiting for its date."], ["making", "In the making", "Still being funded or filmed."], ["draft", "Only you", "Hidden until you are ready."]].map((o) => `<label><input type="radio" name="status" value="${o[0]}" ${stv === o[0] ? "checked" : ""}><span><b>${o[1]}</b><small>${o[2]}</small></span></label>`).join("")}</fieldset>
<div data-if="published soon"><div class="f2">${fld("Release date", `<input type="date" name="rel_date" value="${v(relOf(e)[0])}">`)}${fld("Release time", `<input type="time" name="rel_time" value="${v(relOf(e)[1])}">`)}</div><p class="reln" id="reln" role="status"></p></div>`,
      video: `<div class="vnow" id="vnow" role="status"></div>
<section class="fs" id="mxs"><h4>Protected upload <span class="vtag">Best for paid films</span></h4>
<ul class="vnotes"><li><b>Protected:</b> only people YAABA allows can watch it.</li><li>Viewers can choose the picture quality, up to 1080p.</li><li>You choose the film file from your device. No link is needed.</li><li>Use it for full films only, not trailers.</li></ul>
<div id="mxb" role="status">${e.id ? "Loading\u2026" : "<p class='dh0'><b>Save the film first.</b> Then open it again to upload it here.</p>"}</div>
<details class="hlp"><summary>What does protected mean?</summary><ul><li>It does <b>not</b> hide the film. Everyone still sees its page, poster and trailer on YAABA.</li><li>To watch a paid film, a person must sign in, pay, and still have time left.</li><li>To watch a free film, a person only signs in.</li><li>If someone copies the film's address and shares it, it stops working after 6 hours.</li><li>It cannot stop a person from recording their screen.</li></ul></details></section>
<section class="fs" id="lks"><h4>YouTube or Google Drive link <span class="vtag">Best for free films</span></h4>
<ul class="vnotes"><li><b>Not protected:</b> anyone who gets the link can watch and share it, even without paying.</li><li>The film stays on YouTube, Google Drive or Vimeo. You only paste its link here, then press Save.</li></ul>
<div id="vl">${fld("Film link", `<input name="video_url" value="${v(e.video_url)}" placeholder="Paste the link here" inputmode="url">`)}<p class="vwarn" id="vwarn" hidden>This film has a price, but anyone with this link can watch it free. Use Protected upload instead.</p>${DRV}
<details class="hlp"><summary>No link? Add a short video file</summary><p class="dh0">Only for short videos, kept in YAABA's own small storage. Big files may be refused, so use Protected upload for full films.</p>${fbtn("video_file", "Choose a short video", "video/*")}</details></div>
<div id="vlm" hidden><p class="dh0">Not used now, because viewers watch the protected upload.</p><button type="button" class="dbn" id="vlo">Use a link instead</button></div></section>
<section class="fs" id="trs"><h4>The trailer <span class="vtag">YouTube link recommended</span></h4>
<ul class="vnotes"><li>A trailer is free for everyone, so it does not need protecting.</li><li>YouTube is free, and people can also find your film there.</li><li>On YouTube, set the trailer to Public. Then paste its link here and press Save.</li></ul>
${fld("Trailer link", `<input name="trailer_url" value="${v(e.trailer_url)}" placeholder="https://youtu.be/..." inputmode="url">`)}${/^https:\/\/\S+\.(mp4|webm|m4v|mov)([?#]|$)/i.test(e.trailer_url || "") ? `<p class="dh0"><b>This film uses an uploaded trailer now.</b> It plays by itself in the home banner. If you change it to a YouTube link, the banner shows the picture only.</p>` : ""}
<details class="hlp"><summary>Want it to play by itself in the home banner?</summary><p class="dh0">Upload a short trailer file for that. A YouTube trailer plays only when people tap Trailer. Do not use Protected upload for trailers.</p>${fbtn("trailer_file", "Upload a trailer file", "video/*")}</details></section>
<section class="fs"><h4>Subtitles</h4><p class="dh0">Optional. Viewers can turn them on and change the text size. They do not work on Drive or Vimeo links.</p><div class="pza">${fbtn("subtitles_file", "Choose subtitles file", ".vtt,.srt,text/vtt")}<button type="button" class="dbn" data-lk>Use a link</button></div><div class="pzl" ${e.subtitles_url ? "" : "hidden"}><input name="subtitles_url" value="${v(e.subtitles_url)}" placeholder="Paste the subtitles link" aria-label="Subtitles link" inputmode="url"></div></section>`,
      pics: `<section class="pz wide" id="stz"><h4>Stills</h4><p>Photos from the film. They show on the film page, where people can tap to see them big. Choose as many as you like.</p><div class="stl" id="stl"></div><input type="hidden" name="stills_json" value="${v(JSON.stringify(e.stills || []))}"><div class="pza">${fbtn("stills_file", "Add stills", "image/*", "multiple")}<button type="button" class="dbn" data-lk>Use a link</button></div><div class="pzl" hidden><div class="lka"><input id="stu" placeholder="Paste the picture link" aria-label="Still picture link" inputmode="url"><button type="button" class="dbn" id="stadd">Add</button></div></div></section>
<div class="pzg">${SLOTS.map(pz).join("")}<section class="pz" data-k="title"><h4>Title picture</h4><p>Your film's name as artwork. Use a PNG with a see-through background. It replaces the plain letters.</p><div class="tpv" id="tpv"></div><div class="pza">${fbtn("title_file", "Choose PNG", "image/png,image/webp")}<button type="button" class="dbn" data-lk>Use a link</button><button type="button" class="dbn quiet" data-rm>Remove</button></div><div class="pzl" hidden><input name="title_img" value="${v(e.title_img)}" placeholder="Paste the picture link" aria-label="Title picture link" inputmode="url"></div></section></div>
<section class="fs"><h4>How the banner will look</h4><div class="seg"><label><input type="radio" name="_pw" value="pc" checked><span>Laptop</span></label><label><input type="radio" name="_pw" value="ph"><span>Phone</span></label></div><div id="pv"></div></section>`,
      cast: crewEditor(e),
      price: `${poEditor(e)}<section class="fs"><h4>Donations</h4>${sw("donate_on", e.donate_on !== false, "Show the Donate button on this film")}</section><section class="fs" data-if="making"><h4>Raising money for this film</h4>${fld("Goal in GH\u20B5", `<input type="number" name="fund_goal" min="0" step="1" inputmode="numeric" value="${v(e.fund_goal || "")}">`, "Viewers see a bar filling up.")}<div class="f2">${fld("Executive Producer places", `<input type="number" name="ep_slots" min="0" max="100" inputmode="numeric" value="${v(e.ep_slots || 0)}">`)}${fld("Price of one place (GH\u20B5)", `<input type="number" name="ep_price" min="1" step="1" inputmode="numeric" value="${v(e.ep_price || "")}">`)}</div></section>`,
      owner: houseEditor(e) + finEditor(e),
      more: `${fld("Row on the home page", `<select name="row_id"><option value="">None</option>${opts}</select>`)}${sw("featured", e.featured, "Show in the big banner at the top of the home page")}${sw("allow_rate", e.allow_rate !== false, "Let people rate it")}${sw("allow_comment", e.allow_comment !== false, "Let people comment")}
<section class="fs"><h4>Help Google find it</h4>${fld("The longer story", `<textarea name="synopsis" rows="5" maxlength="4000">${v(e.synopsis)}</textarea>`, "Optional. No need to give away the ending.")}${fld("Behind the film", `<textarea name="behind" rows="4" maxlength="4000">${v(e.behind)}</textarea>`, "Optional. Where it was filmed, languages spoken, awards.")}</section>
<section class="fs"><h4>Part of a series?</h4><div class="f2">${fld("Series name", `<input name="series_name" value="${v(e.series_name)}">`, "Spell it the same way on every episode.")}${fld("Episode number", `<input name="episode_no" type="number" min="1" inputmode="numeric" value="${v(e.episode_no)}">`)}</div></section>`
    };
    return `<div class="fov"><form id="f" class="fwin2" novalidate><div class="ffh"><button type="button" class="dib" id="cancel" aria-label="Close without saving">${dIC.back}</button><h3>${e.id ? esc(e.title) : "New film"}</h3></div><div class="fft" role="tablist">${FT.map((t) => `<button type="button" role="tab" id="ft-${t[0]}" data-ft="${t[0]}" aria-controls="fp-${t[0]}">${t[1]}</button>`).join("")}</div><div class="ffb">${FT.map((t) => `<div class="ffp" role="tabpanel" id="fp-${t[0]}" aria-labelledby="ft-${t[0]}" hidden>${P[t[0]]}</div>`).join("")}</div><div class="ffs"><div class="ok" role="status"></div><button type="button" class="dbn" id="fnext">Next</button><button class="dbn pri">${e.id ? "Save" : "Save film"}</button></div></form></div>`;
  }
  /* the private copy on Mux: upload, test, then give it to viewers. An upload goes on when the form is closed, as long as the page stays open */
  const MXU = {};
  addEventListener("beforeunload", (e) => {
    if (Object.values(MXU).some((u) => u.on)) e.preventDefault(), e.returnValue = "";
  });
  async function mxCall(action, id) {
    const r = await sb.functions.invoke("mux", { body: { action, title_id: id } });
    if (!r.error) return r.data;
    let d = {};
    try {
      d = await r.error.context.json();
    } catch (e) {
    }
    throw new Error(d.error || "No answer from the server. Check your internet and try again.");
  }
  /* says in plain words what viewers get now, and shows the link part only when it is used */
  function videoNow(f) {
    const q = (x) => f.querySelector(x), i = f.elements.video_url, was = i.value.trim();
    let open = 0;
    const kind = (u) => /^mux:/.test(u) ? "protected upload" : /^storage:/.test(u) ? "video file on YAABA" : /youtu/.test(u) ? "YouTube link" : /drive\.google/.test(u) ? "Google Drive link" : /vimeo/.test(u) ? "Vimeo link" : "link";
    const paint = f.__now = (saved) => {
      const u = i.value.trim(), s = saved == null ? f.__saved : f.__saved = saved, mux = /^mux:/.test(s);
      if (saved != null) open = 0;
      q("#vnow").innerHTML = s ? `Viewers now watch the <b>${kind(s)}</b>${mux ? "" : /^storage:/.test(s) ? "" : " (not protected)"}.` : "<b>No film added yet.</b> Choose one of the two ways below.";
      q("#vnow").classList.toggle("ok1", mux);
      q("#vl").hidden = mux && !open;
      q("#vlm").hidden = !mux || !!open;
      q("#vwarn").hidden = !u || /^(mux|storage):/.test(u) || !(S.edit && S.edit.id && isPaid(S.edit.id));
    };
    i.addEventListener("input", () => paint());
    q("#vlo").onclick = () => {
      open = 1;
      paint();
      i.focus();
      i.select();
    };
    if (/^mux:/.test(was)) i.value = "";
    paint(was);
  }
  function muxUI(f, film) {
    const id = film.id, box = f.querySelector("#mxb"), live = () => box.isConnected;
    let st = null, err = "", tm = 0;
    const btn = (a, t, c) => `<button type="button" class="dbn ${c || ""}" data-mx="${a}">${t}</button>`, sync = (d) => {
      if (d.live === (st && st.live)) return;
      film.video_url = d.link || "";
      f.elements.video_url.value = /^mux:/.test(d.link || "") ? "" : d.link || "";
      f.__now(d.link || "");
    };
    const draw = () => {
      if (!live()) return;
      const u = MXU[id], say = (t) => `<p class="dh0">${t}</p>`, pick = (t) => `<label class="dbn fpkb">${t}<input type="file" accept="video/*" id="mxf"></label>`;
      let h;
      if (u && u.on) h = say(`<b>Uploading: ${u.pct}%</b><br>${u.net ? "The internet dropped. It goes on by itself when you are back online." : "Keep this page open. You can close this film and work on others."}`) + `<progress max="100" value="${u.pct}" style="width:100%;height:12px;margin:0 0 12px;accent-color:#c8101e" aria-label="Upload"></progress><div class="pza">${btn("stop", "Stop the upload")}</div>`;
      else if (!st) h = say("Loading\u2026");
      else if (st.state === "none") h = `<div class="pza">${pick("Choose the film file")}</div>`;
      else if (st.state === "failed") h = say("<b>The upload did not work.</b> Remove it, then choose the film again.") + `<div class="pza">${btn("remove", "Remove it")}</div>`;
      else if (st.state === "uploading") h = say("<b>The last upload was not finished.</b> Choose the film again to start over. If it reached 100%, wait a minute and press Check.") + `<div class="pza">${pick("Choose the film")}${btn("check", "Check")}</div>`;
      else if (st.state === "processing") h = say("<b>Uploaded. YAABA is getting it ready.</b><br>This page checks by itself. You can leave and come back.");
      else if (st.live) h = say("<b>In use.</b> Viewers watch this upload.") + `<div class="pza">${btn("test", "Watch it")}${st.can_go_back ? btn("back", "Go back to the old link") : ""}</div>`;
      else h = say("<b>Uploaded and ready. Only you can see this upload for now.</b><br>1. Press Test it and watch a little on your phone and laptop.<br>2. If it is good, press Give it to viewers. Until then, nothing changes for them.") + `<div class="pza">${btn("test", "Test it", "pri")}${btn("live", "Give it to viewers")}${btn("remove", "Delete this upload", "quiet")}</div>`;
      box.innerHTML = h + (err || u && u.err ? `<p class="dh0" style="color:var(--dn);margin-top:10px!important">${esc(err || u.err)}</p>` : "");
      const fl = box.querySelector("#mxf");
      if (fl) {
        fl.onclick = (e) => e.stopPropagation();
        fl.onchange = (e) => {
          e.stopPropagation();
          if (fl.files[0]) send(fl.files[0]);
        };
      }
      box.querySelectorAll("[data-mx]").forEach((b) => b.onclick = () => act(b.dataset.mx, b));
    };
    const look = async () => {
      clearTimeout(tm);
      if (!live()) return;
      try {
        const d = await mxCall("status", id);
        err = "";
        if (st) sync(d);
        st = d;
      } catch (e) {
        err = e.message;
        st = st || { state: "wait" };
      }
      draw();
      if (st.state === "processing" || st.state === "wait") tm = setTimeout(look, 8e3);
    };
    const send = async (file) => {
      if (MXU[id] && MXU[id].on) return;
      const u = MXU[id] = { on: 1, pct: 0, draw, done: finished };
      err = "";
      draw();
      const tell = () => u.draw && u.draw();
      try {
        await loadJs("/assets/vendor/upchunk.js?v=1");
        const d = await mxCall("upload", id);
        if (!u.on) return;
        u.up = UpChunk.createUpload({ endpoint: d.url, file, chunkSize: 8192, attempts: 12, delayBeforeAttempt: 4 });
        u.up.on("progress", (e) => {
          const n = Math.floor(e.detail);
          if (n !== u.pct) u.pct = n, tell();
        });
        u.up.on("offline", () => (u.net = 1, tell()));
        u.up.on("online", () => (u.net = 0, tell()));
        u.up.on("error", (e) => {
          u.on = 0;
          u.err = "The upload stopped. Check your internet and choose the film again.";
          console.error(e.detail);
          tell();
        });
        u.up.on("success", () => {
          delete MXU[id];
          if (u.done) u.done();
        });
      } catch (e) {
        u.on = 0;
        u.err = e.message;
        tell();
      }
    };
    const finished = () => {
      st = { state: "processing" };
      draw();
      tm = setTimeout(look, 5e3);
    };
    const act = async (a, b) => {
      if (a === "test") return void window.open("/?testfilm=" + id, "_blank");
      if (a === "stop") {
        if (!confirm("Stop this upload? You will have to start it again from the beginning.")) return;
        const u = MXU[id];
        if (u) {
          u.on = 0;
          if (u.up) u.up.abort();
        }
        delete MXU[id];
        return look();
      }
      if (a === "live" && !confirm("Viewers will watch this protected upload from now on. Have you tested it?")) return;
      if (a === "back" && !confirm("Viewers will watch the old link again. Continue?")) return;
      if (a === "remove" && !confirm("Delete this protected upload? The film on YAABA stays as it is.")) return;
      b.disabled = true;
      err = "";
      try {
        const d = await mxCall(a === "check" ? "status" : a, id);
        sync(d);
        st = d;
      } catch (e) {
        err = e.message;
      }
      draw();
      if (st.state === "processing") tm = setTimeout(look, 8e3);
    };
    /* a form opened again takes over the news about an upload that is still going */
    if (MXU[id]) MXU[id].draw = draw, MXU[id].done = finished;
    draw();
    look();
  }
  function formUI(f, pv) {
    const q = (s) => f.querySelector(s), el = f.elements, fire = () => f.dispatchEvent(new Event("input", { bubbles: true }));
    const tab = f.__tab = (k) => {
      S.ftab = k;
      f.querySelectorAll(".ffp").forEach((p) => p.hidden = p.id !== "fp-" + k);
      f.querySelectorAll("[data-ft]").forEach((b) => {
        b.setAttribute("aria-selected", b.dataset.ft === k);
        if (b.dataset.ft === k) b.parentNode.scrollLeft = b.offsetLeft - 60;
      });
      f.parentNode.scrollTop = 0;
      q("#fnext").hidden = k === FT[FT.length - 1][0];
    };
    f.querySelectorAll("[data-ft]").forEach((b) => b.onclick = () => tab(b.dataset.ft));
    houseUI(f);
    videoNow(f);
    if (S.edit && S.edit.id) muxUI(f, S.edit);
    q("#fnext").onclick = () => tab(FT[FT.findIndex((x) => x[0] === S.ftab) + 1][0]);
    tab(FT.some((x) => x[0] === S.ftab) ? S.ftab : "about");
    if (el.rel_time) {
      el.rel_time.addEventListener("change", () => {
        if (!el.rel_time.value || el.rel_date.value || el.rel_date.validity.badInput) return;
        const n = new Date(), x = new Date(n.toISOString().slice(0, 10) + "T" + el.rel_time.value + ":00Z");
        if (x <= n) x.setUTCDate(x.getUTCDate() + 1);
        el.rel_date.value = x.toISOString().slice(0, 10);
        relSay(f);
      });
      ["input", "change", "blur"].forEach((k) => f.addEventListener(k, () => relSay(f), true));
      relSay(f);
    }
    /* fields that only matter for some choices */
    const show = () => {
      f.querySelectorAll("[data-if]").forEach((x) => x.hidden = !x.dataset.if.split(" ").includes(el.status.value));
      const g = el.genre.value.toLowerCase().split(/[,/|]/).map((x) => x.trim());
      f.querySelectorAll("[data-g]").forEach((b) => b.setAttribute("aria-pressed", g.includes(b.dataset.g.toLowerCase())));
      if (el.fin_type) ["fin_net", "fin_bank"].forEach((n, i) => {
        const l = el[n] && el[n].closest("label");
        if (l) l.style.display = (el.fin_type.value === "bank") === !!i ? "" : "none";
      });
      f.querySelectorAll(".pz[data-k]").forEach((z) => {
        const k = z.dataset.k, d = SLOTS.find((x) => x[0] === k), fl = el[d ? d[5] : "title_file"].files[0], u = el[d ? d[4] : "title_img"].value.trim(), has = !!(fl || u);
        z.classList.toggle("has", has);
        z.classList.toggle("newp", !!fl);
        z.querySelector(".fpkb").firstChild.textContent = has ? k === "title" ? "Change PNG" : "Change picture" : k === "title" ? "Choose PNG" : "Choose picture";
        if (k === "title") {
          const key = fl ? fl.name + fl.size : u;
          if (z.__k !== key) {
            z.__k = key;
            q("#tpv").innerHTML = has ? "<img alt=''>" : "";
            if (has) q("#tpv img").src = fl ? URL.createObjectURL(fl) : dimg(u);
          }
        }
      });
    };
    f.addEventListener("input", show);
    f.querySelectorAll("[data-g]").forEach((b) => b.onclick = () => {
      const a = el.genre.value.split(/[,/|]/).map((x) => x.trim()).filter(Boolean), i = a.findIndex((x) => x.toLowerCase() === b.dataset.g.toLowerCase());
      i > -1 ? a.splice(i, 1) : a.push(b.dataset.g);
      el.genre.value = a.join(", ");
      fire();
    });
    f.querySelectorAll("[data-lk]").forEach((b) => b.onclick = () => {
      const l = b.closest("section").querySelector(".pzl");
      l.hidden = !l.hidden;
      if (!l.hidden) l.querySelector("input").focus();
    });
    f.querySelectorAll("[data-rm]").forEach((b) => b.onclick = () => {
      const k = b.closest(".pz").dataset.k, d = SLOTS.find((x) => x[0] === k);
      el[d ? d[5] : "title_file"].value = "";
      el[d ? d[4] : "title_img"].value = "";
      fire();
    });
    f.querySelectorAll(".fp").forEach((p) => p.addEventListener("click", (ev) => {
      if (!p.closest(".pz").classList.contains("has")) {
        ev.stopImmediatePropagation();
        p.closest(".pz").querySelector("input[type=file]").click();
      }
    }, true));
    /* stills go up as soon as they are chosen, and are kept when Save is pressed */
    let st = JSON.parse(el.stills_json.value || "[]"), busy = 0;
    const box = q("#stl"), draws = () => {
      el.stills_json.value = JSON.stringify(st);
      box.innerHTML = st.map((u, i) => `<figure><img src="${esc(dimg(u))}" alt="Still ${i + 1}" loading="lazy"><div>${i ? `<button type="button" data-sf="${i}">Make first</button>` : "<span>First</span>"}<button type="button" data-sb="${i}">Use as banner</button><button type="button" class="q" data-sx="${i}">Remove</button></div></figure>`).join("") + (busy ? `<figure class="up"><span>Adding ${busy}\u2026</span></figure>` : "");
    };
    box.onclick = (ev) => {
      const b = ev.target.closest("button");
      if (!b) return;
      const d = b.dataset;
      if (d.sx) st.splice(+d.sx, 1);
      else if (d.sf) st.unshift(st.splice(+d.sf, 1)[0]);
      else if (d.sb) {
        el.banner_pc.value = st[+d.sb];
        el.banner_pc_file.value = "";
        el.fx_pc.value = "50 50";
        toast("This still is now the wide banner. Press Save to keep it.");
      }
      draws();
      fire();
    };
    el.stills_file.onchange = async () => {
      const L = [...el.stills_file.files];
      el.stills_file.value = "";
      busy += L.length;
      draws();
      let bad = 0;
      for (const x of L) {
        try {
          st.push(await upload(x, "stills"));
        } catch (err) {
          bad++;
        }
        busy--;
        draws();
      }
      fire();
      toast(bad ? bad + (bad === 1 ? " picture" : " pictures") + " could not be added. Check your internet and try again." : (L.length === 1 ? "Still added." : L.length + " stills added.") + " Press Save to keep " + (L.length === 1 ? "it." : "them."), bad);
    };
    q("#stadd").onclick = () => {
      const u = q("#stu").value.trim();
      if (!/^https?:\/\//i.test(u)) return toast("That is not a web link. It should start with https://", 1);
      st.push(dimg(u));
      q("#stu").value = "";
      draws();
      fire();
    };
    f.__busy = () => busy;
    draws();
    show();
    f.dirty = 0;
    f.addEventListener("input", (ev) => {
      if (ev.isTrusted || ev.target === f) f.dirty = 1;
    });
  }
  /* older screens: tables become cards on a phone, file boxes become buttons, long forms fold */
  function nice(root) {
    root.querySelectorAll("table").forEach((t) => {
      if (t.closest(".dsh,.dcd")) return;
      const h = [...t.querySelectorAll("tr:first-child th")].map((x) => x.textContent.trim());
      if (h.length < 3) return;
      t.classList.add("tcd");
      t.querySelectorAll("tr").forEach((r) => [...r.children].forEach((c, i) => {
        if (c.tagName === "TD" && h[i]) c.dataset.l = h[i];
      }));
    });
    root.querySelectorAll("input[type=file]").forEach((i) => {
      if (i.closest(".crp,.fpkb")) return;
      const w = document.createElement("span"), n = document.createElement("small");
      w.className = "dbn fpkb";
      w.textContent = "Choose file";
      n.className = "fnm";
      i.before(w);
      w.appendChild(i);
      w.after(n);
      const l = w.closest("label");
      if (l && l.firstChild.nodeType === 3) l.firstChild.textContent = l.firstChild.textContent.replace(/^\u2026or upload/, "Or upload");
    });
    root.addEventListener("change", (e) => {
      const i = e.target;
      if (i.type !== "file") return;
      const n = i.closest(".fpkb") && i.closest(".fpkb").parentNode.querySelector(".fnm");
      if (n) n.textContent = i.files[0] ? i.files[0].name : "";
      else if (i.closest(".fpkb") && i.files[0] && !i.closest(".pz")) i.closest(".fpkb").firstChild.textContent = i.files[0].name;
    });
    root.querySelectorAll("#lf,#sf").forEach((f) => {
      const kids = [...f.children], heads = kids.filter((k) => k.tagName === "H3");
      if (heads.length < 2) return;
      let cur = null;
      kids.forEach((k, i) => {
        if (k.tagName === "H3") {
          cur = document.createElement("details");
          cur.className = "fold";
          if (k === heads[0]) cur.open = true;
          k.before(cur);
          const s = document.createElement("summary");
          s.textContent = k === heads[0] ? f.id === "lf" ? "Ready-made themes" : "Viewing and ratings" : k.textContent;
          cur.appendChild(s);
          k.remove();
        } else if (k.classList.contains("lpwrap") || k.querySelector("button:not([type=button])") || k.classList.contains("ok") || k.id === "elog") {
          cur = null;
        } else if (cur) cur.appendChild(k);
      });
    });
  }
  function shell() {
    let de = null;
    if (S.tab === "films" || !tabOf(S.tab)) try {
      de = sessionStorage.getItem("atmax_edit");
      if (de && S.tab === "films") sessionStorage.removeItem("atmax_edit");
    } catch (e) {
    }
    if (de && S.tab === "films") {
      const [i, k] = de.split(":");
      S.edit = S.T.find((t) => t.id == i) || null;
      S.fopen = true;
      S.ftab = k;
    }
    const k0 = tabOf(S.tab) ? S.tab : "home", cur = tabOf(k0), im = S.set.logo ? `<img src="${esc(dimg(S.set.logo))}" alt="">` : "";
    app.innerHTML = `<div id="adm" class="ax"><aside class="axs"><div class="axb">${im}<b>${esc(S.set.brand || "Admin")}<small>Admin</small></b></div><nav aria-label="Admin menu">${MENU.map((g) => {
      const its = g.slice(1).map((x) => `<button type="button" data-t="${x[0]}" ${x[0] === k0 ? 'aria-current="page"' : ""}>${ic(x[0])}<span>${x[1]}</span></button>`).join(""), on = g.slice(1).some((x) => x[0] === k0);
      return g[0] ? `<div class="axg"><button type="button" class="axt" aria-expanded="${on}">${g[0]}</button><div ${on ? "" : "hidden"}>${its}</div></div>` : its;
    }).join("")}</nav><div class="axf"><button type="button" id="vs">${ic("eye")}<span>See the site</span></button><button type="button" data-adl>${dIC.sun}<span></span></button><button type="button" id="out">${ic("out")}<span>Sign out</span></button></div></aside><div class="axv"></div><div class="axm"><div class="axh"><button type="button" class="dib axo" aria-label="Open the menu" aria-expanded="false">${ic("menu")}</button><div><h1>${cur[1]}</h1><p>${cur[2]}</p></div><button type="button" class="ahb" aria-label="Home, see the film site">${ic("home")}<span>Home</span></button></div><main id="pane" class="p-${k0}"></main></div></div>`;
    const U = users().split('<div class="panel scroll">'), P = { home, films, rows, pay: payTab, house: houseTab, people: peopleTab, profit: profitTab, creators: creatorsTab, houses: housesTab, look, users: () => '<div class="panel scroll">' + U[1], team: () => U[0], site, ann, stats, backup, pics };
    $("#pane").innerHTML = (P[k0] || home)();
    const A = $("#adm"), menu = (on) => {
      A.classList.toggle("mo", on);
      A.querySelector(".axo").setAttribute("aria-expanded", on);
    };
    A.querySelector(".axo").onclick = () => menu(!A.classList.contains("mo"));
    A.querySelector(".axv").onclick = () => menu(false);
    /* one group open at a time keeps the menu short */
    A.querySelectorAll(".axt").forEach((b) => b.onclick = () => {
      const was = b.getAttribute("aria-expanded") === "true";
      A.querySelectorAll(".axt").forEach((x) => {
        const on = x === b && !was;
        x.setAttribute("aria-expanded", on);
        x.nextElementSibling.hidden = !on;
      });
    });
    A.onkeydown = (e) => {
      if (e.key === "Escape") menu(false);
    };
    nice($("#pane"));
    document.querySelectorAll("[data-t]").forEach((b) => b.onclick = () => {
      const k = b.dataset.t;
      if (k === k0) {
        S.edit = null;
        S.fopen = false;
        S.pedit = null;
        S.pmerge = null;
        S.msg = "";
        return shell();
      }
      navTo(k === "home" ? "/admin/" : "/admin/" + (TABDIR[k] || k) + "/");
    });
    document.querySelectorAll("[data-ef]").forEach((b) => b.onclick = () => openFilm(...b.dataset.ef.split(":")));
    document.querySelectorAll("[data-nf]").forEach((b) => b.onclick = () => openFilm("new"));
    $("#out").onclick = out;
    document.querySelector(".ahb").onclick = () => $("#vs").click();
    $("#vs").onclick = () => {
      try {
        sessionStorage.setItem("atmax_prev", "1");
        sessionStorage.removeItem("atmax_sub");
      } catch (e) {
      }
      navTo("/profiles/");
    };
    adTheme();
    const da = document.querySelector("[data-dall]");
    if (da) dashMount(da, 0);
    bind();
    if (S.msg) toast(S.msg);
    if (TVO.sync) TVO.sync();
  }
  const note = () => '<div class="ok" role="status">'.concat(esc(S.msg), "</div>");
  const PSL = [["title_img", "Title picture"], ["poster_url", "Tile poster"], ["banner_pc", "PC banner"], ["banner_phone", "Phone banner"], ["header_img", "Details header"]];
  function pics() {
    return '<div class="panel"><p style="color:var(--mute);margin:0 0 .6rem">Loads every picture saved on your films, exactly as viewers\' browsers do, and tells you which ones fail and why.</p><div class="acts"><button class="btn" id="pcheck">Check all pictures</button></div><div id="pcres" style="margin-top:1rem"></div></div>';
  }
  function whyFail(u) {
    if (!/^https?:\/\//i.test(u)) return "Not a web link. It must start with https://";
    if (/^http:\/\//i.test(u)) return "The link starts with http://, which browsers block on a secure site. Use https:// or upload the picture.";
    if (/drive\.google\.com\/drive\/folders/.test(u)) return "This is a folder link. Open the picture file itself, click Share, set General access to Anyone with the link, and paste that.";
    if (/drive\.google\.com|googleusercontent\.com/.test(u)) return "Google refused to show it. Set the file to Anyone with the link, or upload the picture here instead (more reliable).";
    if (/\/object\/public\/films\//.test(u)) return "The file is missing from Supabase storage, or the films storage bucket is not public.";
    if (/(instagram|facebook|pinterest|twitter|x)\.com|imgur\.com\/a\//i.test(u)) return "This is a web page, not the picture file. Upload the picture instead.";
    return "The link is not a direct picture file, or that website blocks other sites from showing it. Upload the picture instead.";
  }
  async function runPicCheck() {
    const out2 = $("#pcres"), jobs = [];
    S.T.forEach((t) => PSL.forEach(([c, l]) => {
      if (t[c]) jobs.push([t, l, t[c]]);
    }));
    [["logo", "Brand logo"], ["icon", "Site icon"], ["bgImage", "Page background"], ["heroImg", "Coming soon banner"]].forEach(([k, l]) => {
      if (S.set[k]) jobs.push([{ title: "Site settings" }, l, S.set[k]]);
    });
    if (!jobs.length) {
      out2.textContent = "No pictures are saved on any film yet.";
      return;
    }
    out2.textContent = "Checking " + jobs.length + " pictures\u2026";
    const res = await Promise.all(jobs.map(([t, l, u]) => new Promise((r) => {
      let d = false;
      const fin = (ok) => {
        if (!d) {
          d = true;
          r([t, l, u, ok]);
        }
      }, im = new Image();
      im.onload = () => fin(true);
      im.onerror = () => fin(false);
      setTimeout(() => fin(false), 12e3);
      im.src = dimg(u);
    })));
    const bad = res.filter((x) => !x[3]);
    out2.innerHTML = "<p><b>".concat(res.length - bad.length, " of ").concat(res.length, "</b> pictures load correctly").concat(bad.length ? '; <b style="color:#c0182f">'.concat(bad.length, " fail</b>") : "", ".</p>") + (bad.length ? '<div class="scroll"><table><tr><th>Film</th><th>Picture</th><th>Why and how to fix</th></tr>'.concat(bad.map(([t, l, u]) => "<tr><td>".concat(esc(t.title), "</td><td>").concat(l, "</td><td>").concat(esc(whyFail(u)), '<br><small style="color:var(--mute);word-break:break-all">').concat(esc(u.slice(0, 90))).concat(u.length > 90 ? "\u2026" : "", "</small></td></tr>")).join(""), "</table></div>") : "<p>If pictures still don't show on the site, the site file is out of date or your browser has an old copy. Reload with Ctrl+Shift+R.</p>");
  }
  const SLOTS = [["poster", "Tile poster", "2:3", "1000\xD71500", "poster_url", "poster_file"], ["pc", "PC banner", "16:9", "1920\xD71080", "banner_pc", "banner_pc_file"], ["phone", "Phone banner", "4:5", "1080\xD71350", "banner_phone", "banner_phone_file"], ["head", "Details header", "16:9", "1280\xD7720", "header_img", "header_file"]];
  function slotInfo(f, k) {
    const d = SLOTS.find((x) => x[0] == k), fl = f.elements[d[5]].files[0], u = f.elements[d[4]].value.trim();
    return { src: fl ? URL.createObjectURL(fl) : dimg(u), pos: (f.elements["fx_" + k].value || "50 50").split(" ").map((n) => n + "%").join(" ") };
  }
  function slotImg(f, k) {
    const ch = { poster: ["poster"], pc: ["pc", "poster"], phone: ["phone", "pc", "poster"], head: ["head", "pc", "poster"] }[k];
    for (const c of ch) {
      const i = slotInfo(f, c);
      if (i.src) return i;
    }
    return { src: "", pos: "center" };
  }
  function initSlots(f, pv) {
    f.querySelectorAll(".fp").forEach((b) => {
      const k = b.dataset.slot, paint = () => {
        const i = slotInfo(f, k), xy = f.elements["fx_" + k].value.split(" ");
        b.style.background = i.src ? "url('".concat(i.src, "') ").concat(i.pos, "/cover") : "#2a2024";
        b.firstChild.style.left = xy[0] + "%";
        b.firstChild.style.top = xy[1] + "%";
      };
      b.onclick = (e) => {
        const r = b.getBoundingClientRect();
        f.elements["fx_" + k].value = Math.round((e.clientX - r.left) / r.width * 100) + " " + Math.round((e.clientY - r.top) / r.height * 100);
        paint();
        pv();
      };
      f.addEventListener("input", paint);
      paint();
    });
  }
  const DAYS = [[7, "1 week"], [14, "2 weeks"], [30, "1 month"], [180, "6 months"], [365, "1 year"]];
  const donPanel = () => {
    const L = (S.DON || []).filter((x) => x.status === "success"), tot = L.reduce((a, x) => a + Number(x.amount), 0), by = {};
    L.forEach((x) => {
      const k = x.title_id || 0;
      (by[k] = by[k] || { n: 0, a: 0 }).n++;
      by[k].a += Number(x.amount);
    });
    return '<div class="panel scroll"><h3>Donations</h3><p>'.concat(gh2(tot), " from ").concat(L.length, " donation").concat(L.length == 1 ? "" : "s", ".</p>").concat(L.length ? "<table><tr><th>Film</th><th>Donations</th><th>Total</th></tr>".concat(Object.keys(by).map((k) => {
      const t = S.T.find((x) => x.id == k);
      return "<tr><td>".concat(esc(t ? t.title : "General (no film)"), "</td><td>").concat(by[k].n, "</td><td>").concat(gh2(by[k].a), "</td></tr>");
    }).join(""), "</table><table><tr><th>When</th><th>Who</th><th>Amount</th></tr>").concat(L.slice(0, 50).map((x) => "<tr><td>".concat(esc(new Date(x.created_at).toLocaleString()), "</td><td>").concat(esc(x.email || ""), "</td><td>").concat(gh2(x.amount), "</td></tr>")).join(""), "</table>") : "<p>No donations yet.</p>", "</div>");
  };
  const gh2 = (n) => "GH\u20B5" + Number(n || 0).toFixed(2);
  const porow = (o) => '<div class="por" data-id="'.concat(o.id || "", '"><select class="pod" aria-label="Access period">').concat(DAYS.map(([d, l]) => '<option value="'.concat(d, '" ').concat(o.days == d ? "selected" : "", ">").concat(l, "</option>")).join(""), '</select><label class="gh">GH\u20B5 <input class="pop" type="number" min="0.1" step="0.01" value="').concat(o.price != null ? o.price : "", '" placeholder="Price" aria-label="Price in cedis"></label><button type="button" class="btn del pox" aria-label="Remove option">\u2715</button></div>');
  const NETS = [["MTN", "MTN MoMo"], ["VOD", "Telecel Cash"], ["ATL", "AirtelTigo Money"]];
  const finEditor = (e) => {
    const f = (S.FIN || {})[e.id] || {}, ty = f.payee_type || "mobile_money";
    return '<fieldset class="slot"><legend>Paying the film owner</legend><p style="color:var(--mute);margin:0 0 .5rem;font-size:.85rem">ATMAX STUDIOS keeps a share of every payment. The rest goes to the film owner, sent from Payments. Only admins see this.'.concat(S.FINOK ? "" : " (Payouts are not set up yet.)", '</p><label>Your share (%)<input name="fin_pct" type="number" min="0" max="100" step="0.5" value="').concat(f.house_pct != null ? f.house_pct : 20, '"></label><label>Owner\'s name, as on the account<input name="fin_name" value="').concat(esc(f.payee_name), '"></label><label>Pay the owner by<select name="fin_type"><option value="mobile_money" ').concat(ty == "mobile_money" ? "selected" : "", '>Mobile Money</option><option value="bank" ').concat(ty == "bank" ? "selected" : "", '>Bank account</option></select></label><label>Mobile Money network<select name="fin_net"><option value="">Choose\u2026</option>').concat(NETS.map(([c, l]) => '<option value="'.concat(c, '" ').concat(f.payee_network == c ? "selected" : "", ">").concat(l, "</option>")).join(""), '</select></label><label>Mobile Money number or bank account number<input name="fin_acct" inputmode="numeric" value="').concat(esc(f.payee_account), '"></label><label>Paystack bank code<input name="fin_bank" value="').concat(esc(f.payee_bank_code), '" placeholder="e.g. 030100"></label></fieldset>');
  };
  const crewRow = (c) => '<div class="crw" data-bg="'.concat(c.bg ? 1 : "", '" data-r0="').concat(esc(c.r || ""), '" data-pid="').concat(c.pid || "", '"><div class="crp" style="background-image:').concat(c.p ? "url('".concat(esc(c.p), "')") : "none", '">').concat(c.p ? "" : "+", '<input type="file" accept="image/*" class="crf" title="Photo"></div><div class="crb"><input class="crn" placeholder="Start typing a name\u2026" autocomplete="off" value="').concat(esc(c.n), '"').concat(c.pid ? " readonly" : "", '><div class="sug" style="display:none"></div><div class="crm"></div><input class="crl" placeholder="Short label to tell them apart (e.g. born 1990, from Kumasi)" style="display:none" value="').concat(esc(c.l), '"><select class="crr"><option value="">Choose a role\u2026</option>').concat(ROLE_OPTS, '<option value="__other">Other (type your own)\u2026</option></select><input class="cro" placeholder="Type the role" aria-label="Role" style="display:none" value=""><label class="cas" hidden>As<input class="craa" maxlength="80" placeholder="Character name, or the part, like Bank guard" value="').concat(esc(c.a || ""), '"></label><small class="cbg" hidden>Shows as Background character</small><input type="hidden" class="crph" value="').concat(esc(c.p), '"><input type="hidden" class="crrv" value="').concat(esc(c.r), '"></div><button type="button" class="btn del crx" title="Remove">\xD7</button></div>');
  /* the production houses to tick, on = the ones already chosen */
  const houseRows = (on) => {
    const hs = Object.values(window.HS || {}).sort((a, b) => a.name.localeCompare(b.name));
    return hs.length ? hs.map((h) => `<label class="hpk"><input type="checkbox" name="hs_${h.id}" ${on.has(+h.id) ? "checked" : ""}><i style="background-image:${h.logo_url ? "url('" + esc(h.logo_url.replace(/'/g, "%27")) + "')" : "none"}">${h.logo_url ? "" : esc(h.name.charAt(0).toUpperCase())}</i><b>${esc(h.name)}</b></label>`).join("") : '<p class="dh0">No production houses yet. Add the first one below.</p>';
  };
  const houseEditor = (e) => `<section class="fs" id="hpick"><h4>Which production house owns this film?</h4><p class="dh0">Tap to choose. Choose more than one if they made it together. Viewers see the name and logo on the film page.</p><div class="hpl" id="hpl" role="group" aria-label="Production houses">${houseRows(new Set((e.id ? window.TH[e.id] || [] : []).map(Number)))}</div><div class="hpn"><input id="hpn" maxlength="120" autocomplete="off" placeholder="Not on the list? Type its name" aria-label="Name of a new production house"><button type="button" class="dbn" id="hpa">Add</button></div><p class="reln bad" id="hpe" role="alert"></p></section>`;
  function houseUI(f) {
    const l = f.querySelector("#hpl"), n = f.querySelector("#hpn"), b = f.querySelector("#hpa"), er = f.querySelector("#hpe");
    if (!l) return;
    const on = () => new Set([...l.querySelectorAll("input:checked")].map((x) => +x.name.slice(3)));
    /* a house added in another tab or window shows up here too */
    const sync = async () => {
      const q = await sb.from("houses").select("id,name,logo_url,about,links").order("name");
      if (q.error || !q.data || !l.isConnected) return;
      const key = (o) => JSON.stringify(Object.values(o).map((h) => [h.id, h.name, h.logo_url]).sort((a, c) => a[0] - c[0])), was = key(window.HS), m = {};
      q.data.forEach((h) => m[h.id] = h);
      if (key(m) === was) return;
      window.HS = m;
      l.innerHTML = houseRows(on());
    };
    f.querySelector('[data-ft="owner"]').addEventListener("click", sync);
    const back = () => f.isConnected ? sync() : removeEventListener("focus", back);
    addEventListener("focus", back);
    sync();
    const add = async () => {
      const t = n.value.trim().replace(/\s+/g, " ");
      er.textContent = "";
      if (!t) return n.focus();
      const old = Object.values(window.HS).find((h) => h.name.trim().toLowerCase() === t.toLowerCase());
      let id = old && +old.id;
      if (!old) {
        b.disabled = true;
        const q = await sb.from("houses").insert({ name: t }).select("id,name,logo_url,about,links").single();
        b.disabled = false;
        if (q.error || !q.data) return er.textContent = "It was not added. Check your internet, then try again.";
        window.HS[q.data.id] = q.data;
        id = +q.data.id;
      }
      l.innerHTML = houseRows(on().add(id));
      n.value = "";
    };
    b.onclick = add;
    n.onkeydown = (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        add();
      }
    };
  }
  async function saveHouses(tid, v) {
    const ids = Object.keys(v).filter((k) => /^hs_\d+$/.test(k)).map((k) => +k.slice(3));
    const d = await sb.from("title_houses").delete().eq("title_id", tid);
    if (d.error) return d.error.message;
    if (!ids.length) {
      window.TH[tid] = [];
      return null;
    }
    const q = await sb.from("title_houses").insert(ids.map((h, i) => ({ title_id: tid, house_id: h, position: i })));
    if (q.error) return q.error.message;
    window.TH[tid] = ids;
    return null;
  }
  const crewEditor = (e) => '<fieldset class="slot"><legend>Cast &amp; crew</legend><div class="hint">Type a name. If they are already on the site, tap them in the list so their photo and tick come along.</div><div id="crew">'.concat((Array.isArray(e.credits) ? e.credits : []).map((x) => {
    const p = x && x.pid ? pOf(x.pid) : null;
    return p ? crewRow({ pid: p.id, n: p.name, l: p.label || "", p: p.photo_url || "", r: x.r || "", a: x.a || "", bg: x.bg }) : x && x.n ? crewRow({ n: x.n, p: x.p || "", r: x.r || "", a: x.a || "", bg: x.bg }) : "";
  }).join(""), '</div><div class="acts"><button type="button" class="btn ghost" id="cradd">Add a person</button></div></fieldset>');
  const filmsOf = (pid) => S.T.filter((t) => Array.isArray(t.credits) && t.credits.some((x) => x && +x.pid === +pid)).length;
  const roleOf = (row) => {
    const v = row.querySelector(".crr").value;
    return v === "__other" ? row.querySelector(".cro").value.trim() : v;
  };
  const extraIn = (row, r) => /^background actor/i.test(r) || !!row.dataset.bg && r === row.dataset.r0;
  function crewBind(f) {
    const box = f.querySelector("#crew");
    if (!box) return;
    const setup = (row) => {
      const sel = row.querySelector(".crr"), oth = row.querySelector(".cro"), rv = row.querySelector(".crrv").value, nm = row.querySelector(".crn"), sg = row.querySelector(".sug"), msg = row.querySelector(".crm"), lab = row.querySelector(".crl"), pp = row.querySelector(".crp"), ph = row.querySelector(".crph"), fi = row.querySelector(".crf");
      if (rv) {
        const has = [...sel.options].some((o) => o.value === rv || o.text === rv);
        if (has) sel.value = rv;
        else {
          sel.value = "__other";
          oth.style.display = "";
          oth.value = rv;
        }
      }
      const asBox = () => {
        const r = roleOf(row), ct = isPart(r), ex = ct && extraIn(row, r);
        row.querySelector(".cas").hidden = !ct || ex;
        row.querySelector(".cbg").hidden = !ex;
      };
      sel.onchange = () => {
        oth.style.display = sel.value === "__other" ? "" : "none";
        asBox();
      };
      oth.oninput = asBox;
      asBox();
      const linked = () => {
        const pid = row.dataset.pid, p = pOf(pid);
        msg.innerHTML = p ? "\u2713 Existing person \xB7 in ".concat(filmsOf(pid), " film").concat(filmsOf(pid) == 1 ? "" : "s", ' \xB7 <a href="#" class="cru">not them? change</a>') : "";
        lab.style.display = "none";
        fi.style.pointerEvents = p && p.photo_url ? "none" : "";
        const a = msg.querySelector(".cru");
        if (a) a.onclick = (ev) => {
          ev.preventDefault();
          row.dataset.pid = "";
          row.dataset.isnew = "";
          nm.readOnly = false;
          nm.value = "";
          ph.value = "";
          pp.style.backgroundImage = "none";
          pp.firstChild.textContent = "+";
          fi.style.pointerEvents = "";
          msg.innerHTML = "";
          nm.focus();
        };
      };
      if (row.dataset.pid) linked();
      const show = () => {
        if (row.dataset.pid || row.dataset.isnew) {
          sg.style.display = "none";
          return;
        }
        const q = pnorm(nm.value);
        if (q.length < 2) {
          sg.style.display = "none";
          return;
        }
        const m = Object.values(window.PPL || {}).filter((p) => pnorm(p.name).includes(q)).sort((a, b) => (pnorm(b.name) === q) - (pnorm(a.name) === q) || pnorm(a.name).localeCompare(pnorm(b.name))).slice(0, 6);
        sg.innerHTML = m.map((p) => '<button type="button" class="sgi" data-p="'.concat(p.id, '"><i style="').concat(p.photo_url ? "background-image:url('".concat(esc(p.photo_url), "')") : "", '">').concat(p.photo_url ? "" : esc(p.name.charAt(0).toUpperCase()), "</i><span><b>").concat(esc(p.name), "</b>").concat(p.label ? " <small>".concat(esc(p.label), "</small>") : "", "<small>in ").concat(filmsOf(p.id), " film").concat(filmsOf(p.id) == 1 ? "" : "s", "</small></span><em>Same person</em></button>")).join("") + '<button type="button" class="sgn"><span>+ Add \u201C'.concat(esc(nm.value.trim()), "\u201D as a new person</span></button>");
        sg.style.display = "";
      };
      nm.oninput = show;
      nm.onfocus = show;
      sg.onclick = (ev) => {
        const b = ev.target.closest("button");
        if (!b) return;
        ev.preventDefault();
        if (b.dataset.p) {
          const p = pOf(b.dataset.p);
          row.dataset.pid = p.id;
          nm.value = p.name;
          nm.readOnly = true;
          ph.value = p.photo_url || "";
          if (p.photo_url) {
            pp.style.backgroundImage = "url('" + p.photo_url + "')";
            pp.firstChild.textContent = "";
          }
          linked();
        } else {
          row.dataset.isnew = "1";
          const dup = Object.values(window.PPL || {}).some((p) => pnorm(p.name) === pnorm(nm.value));
          if (dup) {
            lab.style.display = "";
            msg.textContent = "Someone with this exact name already exists. Add a short label below so people can tell them apart.";
            lab.focus();
          } else msg.textContent = "New person";
        }
        sg.style.display = "none";
      };
      document.addEventListener("click", (ev) => {
        if (!row.contains(ev.target)) sg.style.display = "none";
      });
      fi.onchange = (ev) => {
        const fl = ev.target.files[0];
        if (fl) {
          pp.style.backgroundImage = "url('" + URL.createObjectURL(fl) + "')";
          if (pp.firstChild.nodeType === 3) pp.firstChild.textContent = "";
        }
      };
    };
    box.querySelectorAll(".crw").forEach(setup);
    f.querySelector("#cradd").onclick = () => {
      box.insertAdjacentHTML("beforeend", crewRow({}));
      setup(box.lastElementChild);
    };
    box.onclick = (ev) => {
      const b = ev.target.closest(".crx");
      if (b) b.closest(".crw").remove();
    };
  }
  async function withDirector(f, dir, list) {
    dir = (dir || "").trim();
    if (!dir) return list;
    const same = Object.values(window.PPL || {}).filter((p2) => pnorm(p2.name) === pnorm(dir));
    if (list.some((x) => same.some((p2) => p2.id === x.pid) && /director/i.test(x.r || ""))) return list;
    let p = same.length === 1 ? same[0] : null;
    if (!p && !same.length) {
      const q = await sb.from("people").insert({ name: dir }).select("id,name,label,photo_url").single();
      if (q.error) throw new Error(q.error.message);
      window.PPL[q.data.id] = q.data;
      p = q.data;
    }
    if (!p) return list;
    return list.some((x) => x.pid === p.id) ? list : [{ pid: p.id, r: "Director" }, ...list];
  }
  async function crewCollect(f) {
    const out2 = [], seen = /* @__PURE__ */ new Set();
    for (const row of f.querySelectorAll(".crw")) {
      const n = row.querySelector(".crn").value.trim();
      if (!n) continue;
      const sel = row.querySelector(".crr").value, r = sel === "__other" ? row.querySelector(".cro").value.trim() : sel, fl = row.querySelector(".crf").files[0];
      let pid = +row.dataset.pid || 0;
      if (pid) {
        const p = pOf(pid);
        if (fl && fl.size && p && !p.photo_url) {
          const u = await upload(fl, "people"), q = await sb.from("people").update({ photo_url: u }).eq("id", pid);
          if (q.error) throw new Error(q.error.message);
          p.photo_url = u;
        }
      } else {
        const label = row.querySelector(".crl").value.trim(), dup = Object.values(window.PPL || {}).find((p) => pnorm(p.name) === pnorm(n) && pnorm(p.label) === pnorm(label));
        if (dup && !row.dataset.isnew) throw new Error("\u201C".concat(n, "\u201D already exists. Pick them from the suggestions, or choose \u201CAdd as a new person\u201D and give a short label."));
        if (dup) throw new Error("There is already a person named \u201C".concat(n, "\u201D with ").concat(label ? "the label \u201C".concat(label, "\u201D") : "no label", ". Use a different label, or pick the existing person."));
        if (Object.values(window.PPL || {}).some((p) => pnorm(p.name) === pnorm(n)) && !label) throw new Error("\u201C".concat(n, "\u201D already exists. Add a short label to tell the new person apart, or pick the existing one."));
        let photo = row.querySelector(".crph").value;
        if (fl && fl.size) photo = await upload(fl, "people");
        const q = await sb.from("people").insert({ name: n, label: label || null, photo_url: photo || null }).select("id,name,label,photo_url").single();
        if (q.error) throw new Error(q.error.message);
        window.PPL[q.data.id] = q.data;
        pid = q.data.id;
        row.dataset.pid = pid;
        row.querySelector(".crn").readOnly = true;
      }
      const key = pid + "|" + r;
      if (seen.has(key)) continue;
      seen.add(key);
      const as = row.querySelector(".craa").value.trim().replace(/\s+/g, " "), it = { pid, r };
      if (isPart(r)) {
        if (extraIn(row, r)) it.bg = true;
        else if (as) it.a = as;
      }
      out2.push(it);
    }
    return out2;
  }
  const poEditor = (e) => '<fieldset class="slot"><legend>Price</legend><p style="color:var(--mute);margin:0 0 .5rem;font-size:.85rem">For example: 1 week for GH\u20B53, 1 month for GH\u20B55. Viewers pick one. No price means the film is free.</p><div id="po">'.concat((S.PO[e.id] || []).map(porow).join(""), '</div><div class="acts" style="margin-top:.4rem"><button type="button" class="btn ghost" id="poadd">Add a price</button></div></fieldset>');
  const priceSum = (id) => {
    const o = (S.PO[id] || []).filter((x) => +x.price > 0);
    return o.length ? "from " + gh2(Math.min.apply(null, o.map((x) => +x.price))) + " \xB7 " + o.length + (o.length > 1 ? " options" : " option") : "Free";
  };
  async function savePO(tid) {
    const rows2 = [...document.querySelectorAll("#po .por")].map((x) => ({ id: x.dataset.id ? +x.dataset.id : null, days: +x.querySelector(".pod").value, price: parseFloat(x.querySelector(".pop").value) })).filter((x) => !isNaN(x.price));
    const keep = new Set(rows2.filter((x) => x.id).map((x) => x.id));
    for (const o of S.PO[tid] || []) if (!keep.has(o.id)) {
      const q = await sb.from("price_options").update({ active: false }).eq("id", o.id);
      if (q.error) return q.error.message;
    }
    for (const x of rows2) {
      const lab = (DAYS.find((d) => d[0] == x.days) || [0, x.days + " days"])[1], v = { title_id: tid, days: x.days, price: x.price, label: lab, active: true }, q = x.id ? await sb.from("price_options").update(v).eq("id", x.id) : await sb.from("price_options").insert(v);
      if (q.error) return q.error.message;
    }
    return "";
  }
  function films() {
    const e = S.edit || {}, opts = S.R.map((r) => '<option value="'.concat(r.id, '" ').concat(e.row_id == r.id ? "selected" : "", ">").concat(esc(r.name), "</option>")).join("");
    const form = filmForm(e, opts);
    const now = Date.now(), wk = (a) => a.filter((x) => now - new Date(x.created_at) < 30 * 864e5), sm = (a) => a.reduce((x, y) => x + +y.amount, 0), ST = (t) => t.status === "draft" ? ["Only you", 0] : t.in_production ? ["In the making", 0] : t.status === "soon" ? ["Coming soon", 0] : ["Live", 1];
    return (S.fopen ? form : "") + `<div class="dsh" id="flist"><div class="dfh"><input id="fq" type="search" placeholder="Search your films" aria-label="Search films" autocomplete="off"><button type="button" class="dbn pri" id="fadd">Add film</button></div><div class="dfl" id="ft">${S.T.map((t) => {
      const im = pick(t, "poster"), rw = (S.R.find((r) => r.id == t.row_id) || {}).name, st = ST(t), pr = priceSum(t.id);
      return `<article class="dfi" data-q="${esc([t.title, t.title_sub, t.genre, t.year, t.director, t.series_name, rw].join(" ").toLowerCase())}"><i class="dps" style="background-image:${im.src ? "url('" + esc(im.src.replace(/'/g, "%27")) + "')" : "none"}"></i><div class="dfn"><b>${esc(t.title)}</b>${t.title_sub ? `<small>${esc(t.title_sub)}</small>` : ""}<small>${esc([t.year, t.genre && cap1(t.genre), t.age_rating].filter(Boolean).join(", "))}</small><span class="dst${st[1] ? " ok" : ""}">${st[0]}</span>${t.featured ? ' <span class="dst">In the banner</span>' : ""}</div><div class="dfm"><div><b>${(t.plays || 0).toLocaleString("en-GB")}</b>Views</div><div><b>${GHs(sm(dPays(t.id)))}</b>Revenue</div><div><b>${esc(pr.replace(/ \xB7 .*/, "").replace(/\.00$/, "").replace(/^from /, ""))}</b>${pr.includes("options") ? "Price from" : "Price"}</div></div><div class="dfa"><button type="button" class="dbn" data-edit="${t.id}">Edit</button><button type="button" class="dbn" data-rev="${t.id}">Dashboard</button><button type="button" class="dbn quiet" data-del="${t.id}">Delete</button></div></article>`;
    }).join("")}</div>${S.T.length ? "" : '<p class="dno">No films yet. Add your first one.</p>'}</div>`;
  }
  function rows() {
    return '<div class="panel scroll"><h3>Rows on Home</h3><p style="color:var(--mute);margin:0 0 .6rem">Lower numbers appear higher on the page. Switch Active off to hide a row and its films. Nothing is deleted.</p><table><tr><th>Name</th><th>Order</th><th>Active</th><th></th></tr>\n '.concat(S.R.map((r) => '<tr><td><input data-rn="'.concat(r.id, '" value="').concat(esc(r.name), '" aria-label="Row name"></td><td><input data-rp="').concat(r.id, '" type="number" value="').concat(r.position, '" aria-label="Order" style="width:80px"></td><td><input type="checkbox" data-ra="').concat(r.id, '" ').concat(r.active !== false ? "checked" : "", ' aria-label="Row active"></td><td><button class="btn" data-saverow="').concat(r.id, '">Save</button> <button class="btn del" data-delrow="').concat(r.id, '">Delete</button></td></tr>')).join(""), '</table>\n <div class="acts"><input id="newrow" placeholder="New row name" style="max-width:260px"><button class="btn" id="addrow">Add row</button></div>').concat(note(), "</div>");
  }
  const TH = window.TH = { mid: ["Midnight", { accent: "#9b2c4b", dark: "#0e0b0c", pg: "#0a0809", tx: "#f4ecef" }], crim: ["Crimson", { accent: "#c0182f", dark: "#14070a", pg: "#0d0507", tx: "#f7ecee" }], ocean: ["Ocean", { accent: "#1f8fd1", dark: "#07131d", pg: "#050d14", tx: "#e9f3fa" }], gold: ["Gold", { accent: "#c8932b", dark: "#14100a", pg: "#0b0905", tx: "#f6efe2" }], light: ["Light", { accent: "#9b2c4b", dark: "#0e0b0c", pg: "#f6f1f2", tx: "#141012", mu: "#6f6368" }] };
  Object.assign(TH, THX);
  const FN = { clean: "Clean (built-in)", serif: "Classic serif (built-in)", rounded: "Rounded (built-in)", cond: "Condensed (built-in)", poppins: "Poppins", montserrat: "Montserrat", playfair: "Playfair Display", bebas: "Bebas Neue", oswald: "Oswald", lora: "Lora" };
  const CKEYS = CK;
  /* the look form as it is saved, also used by the preview */
  const lookVals = (v) => {
    ["ht", "hb", "hbt", "qb", "qt", "cb", "ct"].forEach((k) => v[k] = /^#[0-9a-f]{6}$/i.test((v[k] || "").trim()) ? v[k].trim() : "");
    ["noarr", "noanim", "ltg", "nostudio", "nohb", "asOn", "afOn", "atOn", "asSn", "afSn", "atSn", "ppd", "ppx"].forEach((k) => v[k] = !!v[k]);
    return v;
  };
  function initLook(lf) {
    const g = (k) => lf.elements[k] ? lf.elements[k].value : "", cur = () => {
      const o = {};
      CKEYS.forEach((k) => o[k] = g(k));
      return o;
    };
    const L = (h) => {
      h = String(h).replace("#", "");
      if (h.length == 3) h = h.split("").map((c) => c + c).join("");
      const n = [0, 2, 4].map((i) => {
        const v = parseInt(h.substr(i, 2), 16) / 255;
        return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
      });
      return 0.2126 * n[0] + 0.7152 * n[1] + 0.0722 * n[2];
    }, cr = (a, b) => {
      const x = L(a), y = L(b);
      return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
    };
    /* ---- the live preview: the real site in a frame, given the values on this form before they are saved ---- */
    const PVD = { pc: [1280, 720, "tv=0"], ph: [390, 780, "tv=0"], tv: [1920, 1080, "tv=1"] }, box = lf.querySelector(".lpbx"), fr = $("#lpv"), pvS = { show: "top", dev: innerWidth < 700 ? "ph" : "pc" }, pics = {};
    let pvT = 0, pvAt = "";
    const vals = () => {
      const v = lookVals(Object.fromEntries(new FormData(lf)));
      ["logo", "bgImage", "icon", "heroImg"].forEach((k) => {
        const f = v[k + "_file"];
        delete v[k + "_file"];
        if (f && f.size) {
          const n = f.name + f.size;
          if (!pics[k] || pics[k].n !== n) pics[k] = { n, u: URL.createObjectURL(f) };
          v[k] = pics[k].u;
        }
        if (v["rm_" + k]) v[k] = "";
        delete v["rm_" + k];
      });
      return v;
    };
    const pvFit = () => {
      if (!box.isConnected) return removeEventListener("resize", pvFit);
      const d = PVD[pvS.dev], k = Math.min(box.clientWidth / d[0], Math.max(240, innerHeight * 0.5) / d[1]);
      fr.style.width = d[0] + "px";
      fr.style.height = d[1] + "px";
      fr.style.transform = "translateX(-50%) scale(" + k + ")";
      box.style.height = Math.round(d[1] * k) + "px";
    };
    const pvGo = () => {
      if (!box.isConnected) return;
      if (TV && !pvS.ok) return pvFit();   /* a TV has little memory: load the second copy of the site only when asked */
      const v = window.ATMAX_LOOK = vals(), d = PVD[pvS.dev], url = (pvS.show === "login" ? "/login/" : "/") + "?pv=1&" + d[2];
      pvFit();
      if (pvAt !== url) {
        pvAt = url;
        box.classList.remove("on");
        fr.onload = () => {
          let n = 0;
          const t = setInterval(() => {
            let ok = 0;
            try {
              ok = fr.contentDocument.querySelector("#body main,.login");
            } catch (e) {
            }
            if (!ok && ++n < 100) return;
            clearInterval(t);
            if (!ok) return $("#lpld") && ($("#lpld").textContent = "The preview did not load. Check your internet, then open this page again.");
            box.classList.add("on");
            pvGo();
          }, 150);
        };
        fr.contentWindow.location.replace(url);
      } else if (box.classList.contains("on")) try {
        fr.contentWindow.ATMAX_PV(v, pvS.show);
      } catch (e) {
        console.warn(e);
      }
    };
    lf.querySelectorAll(".lpsg button").forEach((b) => b.onclick = () => {
      pvS[b.parentNode.dataset.lpk] = b.dataset.lp;
      pvMark();
      pvGo();
    });
    if (TV) {
      $("#lpld").innerHTML = '<button type="button" class="btn">Show preview</button>';
      $("#lpld button").onclick = () => {
        pvS.ok = 1;
        $("#lpld").textContent = "Loading your site\u2026";
        pvGo();
      };
    }
    const pvMark = () => lf.querySelectorAll(".lpsg button").forEach((x) => x.setAttribute("aria-pressed", pvS[x.parentNode.dataset.lpk] === x.dataset.lp));
    pvMark();
    addEventListener("resize", pvFit);
    lf.addEventListener("change", (e) => e.target.closest(".lpwrap") || pv());
    const pv = () => {
      const o = cur();
      clearTimeout(pvT);
      pvT = setTimeout(pvGo, 120);
      const w = [];
      [["Text on the page", o.tx, o.pg, 4.5], ["Secondary text on the page", o.mu, o.pg, 3], ["Button text on the accent color", o.btx, o.accent, 4.5], ["Top bar text on the top bar", o.nt, o.dark, 4.5], ["Pop-up text on the pop-up background", o.sx, o.sf, 4.5]].forEach(([n, f, b, m]) => {
        const r = cr(f, b);
        if (r < m) w.push("".concat(n, " is hard to read (contrast ").concat(r.toFixed(1), "; aim for ").concat(m, " or more)."));
      });
      $("#lpw").innerHTML = w.length ? w.map((x) => "\u26A0 " + esc(x)).join("<br>") : "\u2713 The main text colors are easy to read.";
      lf.querySelectorAll("[data-o]").forEach((s) => s.textContent = g(s.dataset.o));
    };
    const setAll = (t) => {
      const f = fillTheme(t);
      CKEYS.forEach((k) => {
        if (lf.elements[k]) lf.elements[k].value = f[k];
      });
      pv();
    };
    const store = async (l, msg, extra) => {
      const r = await sb.from("settings").update({ data: __spreadProps(__spreadValues(__spreadValues({}, S.set), extra || {}), { cthemes: l }) }).eq("id", 1);
      done(r.error ? r.error.message : msg);
    };
    lf.addEventListener("input", pv);
    lf.querySelectorAll("[data-th]").forEach((b) => b.onclick = () => setAll(TH[b.dataset.th][1]));
    lf.querySelectorAll("[data-ct]").forEach((b) => b.onclick = () => {
      const t = (S.set.cthemes || []).find((x) => x.n === b.dataset.ct);
      if (t) setAll(t.v);
    });
    lf.querySelectorAll("[data-ctd]").forEach((b) => b.onclick = () => {
      if (confirm('Delete the theme "' + b.dataset.ctd + '"?')) store((S.set.cthemes || []).filter((x) => x.n !== b.dataset.ctd), "Theme deleted.");
    });
    $("#ctsave").onclick = () => {
      const n = ($("#ctname").value || "").replace(/[^\w &.-]/g, "").trim().slice(0, 24);
      if (!n) return alert("Give the theme a name first (letters and numbers).");
      store([...(S.set.cthemes || []).filter((x) => x.n !== n), { n, v: cur() }].slice(-12), "Theme saved and applied.", cur());
    };
    $("#ctexp").onclick = async () => {
      const t = JSON.stringify(cur());
      try {
        await navigator.clipboard.writeText(t);
        alert("Theme code copied.");
      } catch (e) {
        prompt("Copy this theme code", t);
      }
    };
    $("#ctimp").onclick = () => {
      const t = prompt("Paste a theme code");
      if (!t) return;
      try {
        const o = JSON.parse(t);
        if (!o || typeof o !== "object") throw 0;
        const c = {};
        CKEYS.forEach((k) => {
          if (typeof o[k] === "string" && (/^#[0-9a-f]{6}$/i.test(o[k]) || k === "pgd")) c[k] = o[k];
        });
        setAll(c);
      } catch (e) {
        alert("That theme code is not valid.");
      }
    };
    $("#ctreset").onclick = () => setAll(TH.mid[1]);
    pv();
  }
  function look() {
    var _a, _b;
    const d = S.set, c = (k, l, df) => "<label>".concat(l, '<input type="color" name="').concat(k, '" value="').concat(esc(d[k] || df), '"></label>'), t = (k, l) => "<label>".concat(l, '<input name="').concat(k, '" value="').concat(esc(d[k]), '"></label>'), up = (k, l) => "<label>".concat(l, ': paste an open image link<input name="').concat(k, '" value="').concat(esc(d[k]), '"></label><label>\u2026or upload a picture<input type="file" name="').concat(k, '_file" accept="image/*"></label>').concat(d[k] ? '<label class="chk"><input type="checkbox" name="rm_'.concat(k, '"> Remove it</label>') : ""), sel = (k, l, o) => "<label>".concat(l, '<select name="').concat(k, '">').concat(o.map((x) => '<option value="'.concat(x[0], '" ').concat((d[k] || o[0][0]) == x[0] ? "selected" : "", ">").concat(x[1], "</option>")).join(""), "</select></label>"), fo = Object.keys(FN).map((k) => [k, FN[k]]), ck = (k, l) => '<label class="chk"><input type="checkbox" name="'.concat(k, '" ').concat(d[k] ? "checked" : "", "> ").concat(l, "</label>"), ckd = (k, l, df) => '<label class="chk"><input type="checkbox" name="'.concat(k, '" ').concat((d[k] === void 0 ? df : d[k]) ? "checked" : "", "> ").concat(l, "</label>");
    return '<form id="lf" class="panel"><h3>Look & feel</h3><label>Quick themes (fills the colors below; press Save to apply)</label><div class="acts" style="margin-top:0">'.concat(Object.keys(TH).map((k) => '<button type="button" class="btn ghost" data-th="'.concat(k, '">').concat(TH[k][0], "</button>")).join(""), '</div>\n <h3 style="margin-top:1rem">My themes</h3><div class="acts" style="margin-top:0">').concat((d.cthemes || []).map((x) => '<span class="chip"><button type="button" class="btn ghost" data-ct="'.concat(esc(x.n), '">').concat(esc(x.n), '</button><button type="button" class="btn del" data-ctd="').concat(esc(x.n), '" aria-label="Delete theme ').concat(esc(x.n), '" style="padding:.35rem .6rem">\u2715</button></span>')).join("") || '<span style="color:var(--mute)">No saved themes yet.</span>', '</div>\n <div class="acts"><input id="ctname" placeholder="Name for this color set" style="max-width:220px" maxlength="24"><button type="button" class="btn" id="ctsave">Save colors as theme</button><button type="button" class="btn ghost" id="ctexp">Copy theme code</button><button type="button" class="btn ghost" id="ctimp">Paste theme code</button><button type="button" class="btn ghost" id="ctreset">Reset colors</button></div>\n <p style="color:var(--mute);font-size:.85rem;margin:.4rem 0 0">Saving a theme also applies the colors on screen now. Use a theme code to move a design to another site.</p>\n <h3 style="margin-top:1rem">Event theme (switches on and off by itself)</h3>').concat(sel("evt", "Theme to use", [["", "Off"], ...Object.keys(TH).map((k) => [k, TH[k][0]]), ...(d.cthemes || []).map((x) => ["c:" + x.n, "My theme: " + x.n])]), '<div class="cgrid"><label>From<input type="date" name="evf" value="').concat(esc(d.evf), '"></label><label>Until (included)<input type="date" name="evu" value="').concat(esc(d.evu), '"></label></div>\n <h3 style="margin-top:1rem">Brand</h3>').concat(t("brand", "Brand name")).concat(up("logo", "Logo"), '<label>Logo height: <span data-o="lh"></span>px<input type="range" name="lh" min="20" max="80" value="').concat(d.lh || 30, '"></label>').concat(up("icon", "Site icon (browser tab and home screen; square, 512\xD7512 is best)"), '\n <div class="lpwrap"><div class="lphd"><h3>Live preview</h3><div class="lpsg" data-lpk="show" role="group" aria-label="What to show"><button type="button" data-lp="top" aria-pressed="true">Home</button><button type="button" data-lp="rows">Film rows</button><button type="button" data-lp="film">Film page</button><button type="button" data-lp="login">Sign in</button></div><div class="lpsg" data-lpk="dev" role="group" aria-label="Screen"><button type="button" data-lp="pc" aria-pressed="true">Computer</button><button type="button" data-lp="ph">Phone</button><button type="button" data-lp="tv">TV</button></div></div><div class="lpbx"><iframe id="lpv" title="Preview of your site" tabindex="-1" src="about:blank"></iframe><span id="lpld">Loading your site\u2026</span></div><p class="lpnt">This is your real site. Changes show here first. Visitors see them after you press Save look &amp; feel.</p><div id="lpw" class="lpw"></div></div>\n <h3 style="margin-top:1rem">Colors</h3><div class="cgrid">').concat(c("accent", "Accent (buttons, highlights, glow)", "#9b2c4b")).concat(c("ac2", "Second accent (button gradient; same as accent = solid)", d.accent || "#9b2c4b")).concat(c("btx", "Button text", "#ffffff")).concat(c("dark", "Top bar and profile screen", "#0e0b0c")).concat(c("nt", "Top bar text", "#ffffff")).concat(c("pg", "Page background", "#0a0809")).concat(c("pg2", "Page background, second color (for a gradient)", d.pg || "#0a0809")).concat(c("tx", "Text", "#f4ecef")).concat(c("mu", "Secondary text (hints, empty messages)", "#a89aa0")).concat(c("sf", "Pop-up and sign-in card background", "#ffffff")).concat(c("sx", "Pop-up and sign-in card text", "#141012")).concat(c("star", "Rating badge text", "#ffffff"), '</div>\n<p style="color:var(--mute);font-size:.85rem;margin:.6rem 0 0">Tip: pick a light page color and the app switches to its light layout by itself. Any text that would be hard to read on its background is corrected automatically, so you can change one color at a time.</p>\n <h3 style="margin-top:1rem">Fine tuning (type a color code like #141012, or leave empty for automatic)</h3><div class="cgrid">').concat(["ht|Banner text", "hb|Banner button color", "hbt|Banner button text", "qb|Search box color", "qt|Search box text", "cb|Cast and creator cards color", "ct|Cast and creator cards text"].map((x) => {
      const [k, l] = x.split("|");
      return "<label>".concat(l, '<input name="').concat(k, '" value="').concat(esc(d[k] || ""), '" placeholder="automatic" maxlength="7" autocapitalize="off" autocomplete="off"></label>');
    }).join(""), "</div>\n ").concat(sel("pgd", "Page background style", [["none", "Solid color"], ["down", "Gradient, top to bottom"], ["diag", "Gradient, diagonal"], ["radial", "Soft glow from the top"]]), '\n <label>Banner darkness on the left: <span data-o="ho"></span>%<input type="range" name="ho" min="0" max="100" value="').concat((_a = d.ho) != null ? _a : 100, '"></label><label>Glow around tiles on hover: <span data-o="glw"></span>%<input type="range" name="glw" min="0" max="100" value="').concat((_b = d.glw) != null ? _b : 55, '"></label>\n ').concat(up("bgImage", "Page background image (optional, overrides the page color and gradient)"), '\n <h3 style="margin-top:1rem">Fonts</h3>').concat(sel("ft", "Titles and banner font", fo)).concat(sel("fb", "Body font", fo)).concat(sel("fs", "Text size", [["m", "Medium"], ["s", "Small"], ["l", "Large"]]), '\n <h3 style="margin-top:1rem">Tiles</h3>').concat(sel("tsh", "Shape", [["port", "Portrait poster (2:3)"], ["wide", "Wide card (16:9)"], ["sq", "Square"]])).concat(sel("ts", "Size", [["m", "Medium"], ["s", "Small"], ["l", "Large"]])).concat(sel("tr", "Corners", [["12", "Rounded"], ["0", "Square"], ["6", "Slightly rounded"], ["24", "Very round"]])).concat(sel("th", "Hover effect", [["zoom", "Zoom up"], ["glow", "Glow only"], ["none", "None"]])).concat(sel("dn", "Spacing between tiles", [["m", "Normal"], ["c", "Compact"], ["r", "Roomy"]])).concat(sel("br", "Button shape", [["m", "Rounded"], ["sq", "Square"], ["pill", "Pill"]]), '\n <h3 style="margin-top:1rem">Banner</h3>').concat(sel("hh", "Height", [["m", "Medium"], ["s", "Short"], ["l", "Almost full screen"]])).concat(t("heroT", "Coming soon banner: title")).concat(t("heroD", "Coming soon banner: description")).concat(up("heroImg", "Coming soon banner picture (16:9, 1920\xD71080, keep faces and text near the middle)"), '\n <h3 style="margin-top:1rem">Studio name under the logo</h3>').concat(t("studio", "Text shown boldly under the logo (default powered by ATMAX STUDIOS)")).concat(ck("nostudio", "Hide the studio name")).concat(ck("nohb", "Hide the logo block at the top of Home"), '\n <h3 style="margin-top:1rem">Top bar and motion</h3>').concat(sel("nb", "Top bar style", [["glass", "Frosted glass"], ["solid", "Solid"], ["clear", "See-through"]])).concat(sel("look", "Site look", [["classic", "Classic"], ["frosted", "Frosted (moving glass over your red)"]])).concat(sel("fpage", "Film page style", [["py", "PY (full-screen, big title)"], ["lite", "Lite (full-screen, fast, no effects)"], ["classic", "Classic (small sheet)"]])).concat(ck("noarr", "Hide the row arrow buttons")).concat(ck("noanim", "Turn off animations")).concat(ck("ltg", "Let viewers switch between dark and light"), '\n<h3 style="margin-top:1rem">Animations</h3><p class="mut" style="margin:.2rem 0 .6rem">Choose each animation\'s speed and sound. Sound on the opening animation only plays after a viewer has tapped once (browser rule). Changes reach viewers on their next visit.</p>\n ').concat([["as", "Opening the website"], ["af", "Before a film"], ["at", "Before a trailer"]].map(([k, l]) => '<div class="panel" style="padding:.7rem;margin:.4rem 0"><b>'.concat(l, "</b>").concat(ckd(k + "On", "Play this animation", 1)).concat(sel(k + "Sp", "Speed", [["1", "Normal"], ["0.7", "Slower (0.7\xD7)"], ["1.5", "Faster (1.5\xD7)"], ["2", "Very fast (2\xD7)"]])).concat(ckd(k + "Sn", "Play sound", k !== "as"), "</div>")).join(""), '\n <h3 style="margin-top:1rem">Pause screen</h3><p class="mut" style="margin:.2rem 0 .6rem">What slides up from the bottom when a viewer pauses a film.</p>').concat(ckd("ppd", "Show film details and \u201CMore like this\u201D", 1)).concat(ckd("ppx", "Show the director's other films and the next episodes of a series (needs director, series name and episode number on the film)", 1), '\n <h3 style="margin-top:1rem">Advanced</h3><label>Custom CSS (applies to the viewer site; leave empty if unsure)<textarea name="ccss" rows="5" spellcheck="false" style="font-family:monospace">').concat(esc(d.ccss), '</textarea></label>\n <div class="acts"><button class="btn">Save look & feel</button></div>').concat(note(), "</form>");
  }
  function users() {
    return '<div class="panel"><h3>Admin emails</h3><p style="color:var(--mute);margin:0 0 .6rem">Anyone who signs in with one of these emails opens the admin panel.</p>'.concat(S.AE.map((a) => '<div style="display:flex;gap:.6rem;align-items:center;padding:.3rem 0">'.concat(esc(a.email)).concat(a.email.toLowerCase() == (S.me.email || "").toLowerCase() ? " (you)" : ' <button class="btn del" data-rmadm="'.concat(esc(a.email), '" style="padding:.25rem .6rem;font-size:.8rem">Remove</button>'), "</div>")).join(""), '<div class="acts"><input id="newadm" type="email" placeholder="email@example.com" aria-label="New admin email" style="max-width:280px"><button class="btn" id="addadm">Add admin</button></div></div><div class="panel scroll"><h3>Accounts (').concat(S.U.length, ")</h3><table><tr><th>Email</th><th>Role</th><th>Blocked</th><th>Last active</th><th>Films watched</th><th>Signed-in phone</th></tr>").concat(S.U.map((u) => {
      const me = u.id == S.me.id;
      return "<tr><td>".concat(esc(u.email)).concat(me ? " (you)" : "", '</td><td><select data-role="').concat(u.id, '" ').concat(me ? "disabled" : "", ' aria-label="Role"><option value="viewer" ').concat(u.role == "viewer" ? "selected" : "", '>Viewer</option><option value="admin" ').concat(u.role == "admin" ? "selected" : "", '>Admin</option></select></td><td><input type="checkbox" data-block="').concat(u.id, '" ').concat(u.blocked ? "checked" : "", " ").concat(me ? "disabled" : "", ' aria-label="Blocked"></td><td>').concat(u.last_seen ? new Date(u.last_seen).toLocaleDateString() : "\u2014", "</td><td>").concat(S.W[u.id] || 0, '</td><td><button class="btn ghost" data-rd="').concat(u.id, '">Reset</button></td></tr>');
    }).join(""), "</table>").concat(note(), "</div>");
  }
  const dur = (u) => new Promise((r) => {
    const v = document.createElement("video");
    v.preload = "metadata";
    v.onloadedmetadata = () => r(Math.round(v.duration) || null);
    v.onerror = () => r(null);
    v.src = u;
    setTimeout(() => r(null), 8e3);
  });
  async function upload(file, folder) {
    file = await shrinkImg(file, 2e3);
    const ext = (file.name.split(".").pop() || "bin").toLowerCase(), path = "".concat(folder, "/").concat(Date.now(), "-").concat(Math.random().toString(36).slice(2, 8), ".").concat(ext);
    const { error } = await sb.storage.from("films").upload(path, file, { cacheControl: "3600", contentType: file.type || "text/plain" });
    if (error) throw error;
    return sb.storage.from("films").getPublicUrl(path).data.publicUrl;
  }
  /* title pictures keep their see-through background, so they skip the normal upload, which saves JPEGs */
  async function uploadTitle(file) {
    const u = URL.createObjectURL(file), im = new Image();
    im.src = u;
    try {
      await im.decode();
    } catch (e) {
      throw new Error("The title picture could not be opened. Use a PNG file.");
    }
    const k = Math.min(1, 1600 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement("canvas"), x = c.getContext("2d", { willReadFrequently: true });
    c.width = Math.max(1, Math.round(im.naturalWidth * k));
    c.height = Math.max(1, Math.round(im.naturalHeight * k));
    x.drawImage(im, 0, 0, c.width, c.height);
    URL.revokeObjectURL(u);
    const d = x.getImageData(0, 0, c.width, c.height).data, w = c.width;
    let l = w, r = -1, t = c.height, b = -1, clear = 0;
    for (let i = 3, p = 0; i < d.length; i += 4, p++) {
      if (d[i] < 12) {
        clear++;
        continue;
      }
      const X = p % w, Y = (p - X) / w;
      if (X < l) l = X;
      if (X > r) r = X;
      if (Y < t) t = Y;
      if (Y > b) b = Y;
    }
    if (r < 0) throw new Error("The title picture is empty.");
    if (clear < w * c.height * 0.02) throw new Error("The title picture has a solid background. Save it as a PNG with a transparent background, then try again.");
    const o = document.createElement("canvas");
    o.width = r - l + 1;
    o.height = b - t + 1;
    o.getContext("2d").drawImage(c, l, t, o.width, o.height, 0, 0, o.width, o.height);
    const bl = await new Promise((z) => o.toBlob(z, "image/png")), path = "titles/".concat(Date.now(), "-").concat(Math.random().toString(36).slice(2, 8), ".png");
    const { error } = await sb.storage.from("films").upload(path, bl, { cacheControl: "31536000", contentType: "image/png" });
    if (error) throw error;
    return sb.storage.from("films").getPublicUrl(path).data.publicUrl;
  }
  async function uploadPrivate(file) {
    const ext = (file.name.split(".").pop() || "mp4").toLowerCase().replace(/[^a-z0-9]/g, ""), path = "".concat(Date.now(), "-").concat(Math.random().toString(36).slice(2, 10), ".").concat(ext);
    const { error } = await sb.storage.from("videos").upload(path, file, { cacheControl: "3600", contentType: file.type || "text/plain" });
    if (error) throw error;
    return "storage:" + path;
  }
  async function done(m) {
    S.msg = m;
    await load();
  }
  function csvDown(name, rows2) {
    const q = (c) => '"'.concat(String(c == null ? "" : c).replace(/"/g, '""'), '"'), b = new Blob([rows2.map((r) => r.map(q).join(",")).join("\n")], { type: "text/csv" }), a = document.createElement("a");
    a.href = URL.createObjectURL(b);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }
  const okP = () => (S.PUR || []).filter((p) => p.status === "success");
  /* ---------- tracking dashboard: one film, or the whole site (id = 0) ---------- */
  const DC = { 7: "7 days", 30: "30 days", 90: "90 days", all: "All time" }, DN = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], GHs = (n) => "GH\u20B5" + (n % 1 ? n.toFixed(2) : n.toLocaleString("en-GB"));
  const dkey = (k, d) => {
    try {
      return localStorage.getItem("atmax_d_" + k) || d;
    } catch (e) {
      return d;
    }
  }, dset = (k, v) => {
    try {
      localStorage.setItem("atmax_d_" + k, v);
    } catch (e) {
    }
  };
  const dDay = (x) => {
    const d = new Date(x);
    d.setHours(0, 0, 0, 0);
    return d;
  }, dFmt = (d, y) => d.toLocaleDateString("en-GB", y ? { day: "numeric", month: "short", year: "numeric" } : { day: "numeric", month: "short" });
  const dI = (p) => '<svg viewBox="0 0 24 24" aria-hidden="true">' + p + "</svg>", dIC = {
    eye: dI('<path d="M2.5 12S6 5.5 12 5.5 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="3"/>'),
    cash: dI('<rect x="2.500" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.800"/>'),
    ppl: dI('<circle cx="9" cy="8" r="3.500"/><path d="M2.500 19.500c.5-3.500 3-5.500 6.500-5.500s6 2 6.500 5.500M16 4.800a3.500 3.500 0 010 6.400M18 14.500c2 .7 3.200 2.500 3.500 5"/>'),
    key: dI('<circle cx="8" cy="14.500" r="4.500"/><path d="M11.300 11.300L20 3M16.500 6.300l3 3"/>'),
    back: dI('<path d="M20 12H4M10 6l-6 6 6 6"/>'), sun: dI('<circle cx="12" cy="12" r="4"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M18.700 5.300l-1.400 1.400M6.700 17.300l-1.400 1.400"/>'),
    down: dI('<path d="M12 4v11M7 10.500l5 5 5-5M4.500 20h15"/>')
  };
  const dViews = (id) => (S.PL || []).filter((x) => !id || x.title_id == id), dPays = (id) => okP().filter((x) => !id || x.title_id == id);
  /* days up to a month, weeks up to half a year, then months: always enough points to read, never too many */
  function dBuckets(from, to) {
    const n = Math.round((dDay(to) - dDay(from)) / 864e5) + 1, step = n <= 45 ? 1 : n <= 200 ? 7 : 0, out = [];
    let d = dDay(from);
    if (step === 7) d.setDate(d.getDate() - (d.getDay() + 6) % 7);
    if (!step) d.setDate(1);
    while (d <= to) {
      const e = new Date(d);
      step ? e.setDate(e.getDate() + step) : e.setMonth(e.getMonth() + 1);
      out.push({ a: +d, b: +e, l: step ? dFmt(d) : d.toLocaleDateString("en-GB", { month: "short", year: "2-digit" }), t: step === 7 ? "Week of " + dFmt(d) : step ? dFmt(d, 1) : d.toLocaleDateString("en-GB", { month: "long", year: "numeric" }), v: 0 });
      d = e;
    }
    out.unit = step === 1 ? "each day" : step === 7 ? "each week" : "each month";
    return out;
  }
  const dNice = (m) => {
    if (m <= 4) return [4, 1];
    const p = Math.pow(10, Math.floor(Math.log10(m / 4))), s = [1, 2, 2.5, 5, 10].map((x) => x * p).filter((x) => x >= 1 && (p > 1 || x % 1 === 0)).find((x) => x * 5 >= m) || 10 * p;
    return [Math.ceil(m / s) * s, s];
  };
  function dArea(bs, w, money) {
    const h = w < 560 ? 220 : 270, R2 = 14, T2 = 14, B = 28, mx = Math.max(...bs.map((b) => b.v)), [top, st] = dNice(mx), L = 22 + 8 * (top.toLocaleString("en-GB").length + (money ? 1 : 0)), x = (i) => bs.length < 2 ? L + (w - L - R2) / 2 : L + i * (w - L - R2) / (bs.length - 1), y = (v) => T2 + (h - T2 - B) * (1 - v / top);
    let g = "";
    for (let v = 0; v <= top + 1e-9; v += st) g += '<line class="g" x1="'.concat(L, '" x2="').concat(w - R2, '" y1="').concat(y(v), '" y2="').concat(y(v), '"/><text x="').concat(L - 9, '" y="').concat(y(v) + 4, '" text-anchor="end">').concat(money ? "\u20B5" + v.toLocaleString("en-GB") : v.toLocaleString("en-GB"), "</text>");
    const every = Math.ceil(bs.length / Math.max(2, Math.floor((w - L) / 74)));
    bs.forEach((b, i) => {
      if (i % every === 0 && x(i) < w - 24) g += '<text x="'.concat(x(i), '" y="').concat(h - 8, '" text-anchor="').concat(i ? "middle" : "start", '">').concat(b.l, "</text>");
    });
    const pts = bs.map((b, i) => x(i).toFixed(1) + " " + y(b.v).toFixed(1)), ln = "M" + pts.join("L"), pk = mx ? bs.findIndex((b) => b.v === mx) : -1;
    return { h, x, y, L, R: R2, svg: '<svg class="dar" width="'.concat(w, '" height="').concat(h, '" viewBox="0 0 ').concat(w, " ").concat(h, '" role="img" aria-label="Line chart. The same numbers are in the table under the chart.">').concat(g, '<path class="fl" d="').concat(ln, "L").concat(x(bs.length - 1).toFixed(1), " ").concat(y(0), "L").concat(x(0).toFixed(1), " ").concat(y(0), 'z"/><path class="ln" d="').concat(ln, '"/>').concat(pk > -1 ? '<circle class="pk" cx="'.concat(x(pk), '" cy="').concat(y(mx), '" r="4.500"/>') : "", '<g class="cx" style="display:none"><line y1="').concat(T2, '" y2="').concat(y(0), '"/><circle r="5.500"/></g></svg>') };
  }
  const dSpark = (a) => {
    const m = Math.max(1, ...a), n = a.length - 1 || 1, p = a.map((v, i) => (i * 100 / n).toFixed(1) + " " + (26 - v / m * 23).toFixed(1)).join("L");
    return '<svg class="spk" viewBox="0 0 100 28" preserveAspectRatio="none" aria-hidden="true"><path class="fl" d="M'.concat(p, 'L100 28L0 28z"/><path class="ln" d="M').concat(p, '"/></svg>');
  };
  function dashHTML(id, st) {
    const now = Date.now(), V = dViews(id), P = dPays(id), t = id ? S.T.find((x) => x.id == id) : null, first = Math.min(now, ...V.concat(P).map((x) => +new Date(x.created_at))), days = st.p === "all" ? 0 : +st.p, from = days ? +dDay(now) - (days - 1) * 864e5 : +dDay(first), inn = (a, f, to) => a.filter((x) => {
      const c = +new Date(x.created_at);
      return c >= f && c < (to || Infinity);
    }), v = inn(V, from), p = inn(P, from), pv = days ? inn(V, from - days * 864e5, from) : null, pp = days ? inn(P, from - days * 864e5, from) : null, sum = (a) => a.reduce((s, x) => s + +x.amount, 0), uq = (a) => new Set(a.map((x) => x.user_id)).size, bs = dBuckets(from, now), fill2 = (rows2, val) => {
      const o = bs.map((b) => __spreadProps(__spreadValues({}, b), { v: 0 }));
      o.unit = bs.unit;
      rows2.forEach((r) => {
        const c = +new Date(r.created_at), b = o.find((k) => c >= k.a && c < k.b);
        if (b) b.v += val(r);
      });
      return o;
    }, bv = fill2(v, () => 1), br = fill2(p, (x) => +x.amount), old = Math.max(0, (id ? t.plays || 0 : S.T.reduce((s, x) => s + (x.plays || 0), 0)) - V.length), active = new Set(P.filter((x) => new Date(x.expires_at) > now).map((x) => x.user_id + ":" + x.title_id)).size;
    const chg = (a, b, f) => b == null ? "" : a === b ? '<small>Same as the '.concat(days, " days before</small>") : '<small class="'.concat(a > b ? "up" : "dn", '"><i>').concat(a > b ? "\u25B2" : "\u25BC", "</i> ").concat(f(Math.abs(a - b)), a > b ? " more" : " less", " than the ").concat(days, " days before</small>");
    const nf = (n) => n.toLocaleString("en-GB"), tile = (k, ic, lab, val, sub, sp) => "<".concat(sp ? 'button type="button" data-m="' + k + '" aria-pressed="' + (st.m === k) + '"' : "div", ' class="dt1').concat(st.m === k ? " on" : "", '"><span class="tl">').concat(ic).concat(lab, "</span><b>").concat(val, "</b>").concat(sub).concat(sp || "", "</").concat(sp ? "button" : "div", ">");
    /* when people watch */
    const H = [0, 4, 8, 12, 16, 20], HL = ["12am", "4am", "8am", "12pm", "4pm", "8pm"], hm = DN.map(() => H.map(() => 0));
    v.forEach((x) => {
      const d = new Date(x.created_at);
      hm[(d.getDay() + 6) % 7][Math.floor(d.getHours() / 4)]++;
    });
    const hx = Math.max(1, ...hm.map((r) => Math.max(...r))), firsts = new Set(), seen = new Set();
    V.slice().sort((a, b) => a.created_at < b.created_at ? -1 : 1).forEach((x) => {
      const k = x.user_id + ":" + x.title_id;
      if (!seen.has(k)) {
        seen.add(k);
        firsts.add(x);
      }
    });
    const nw = v.filter((x) => firsts.has(x)).length, re = v.length - nw, bar = (rows2, f) => {
      const m = Math.max(1, ...rows2.map((r) => r[1]));
      return '<div class="dbs">'.concat(rows2.map((r) => '<div class="db1"><span>'.concat(esc(r[0]), "</span><b>").concat(f(r[1])).concat(r[2] ? "<small> ".concat(r[2], "</small>") : "", '</b><i><u style="width:').concat(Math.max(r[1] ? 2 : 0, r[1] / m * 100), '%"></u></i></div>')).join(""), "</div>");
    }, grp = (a, k, val) => {
      const o = {};
      a.forEach((x) => {
        const n = k(x);
        o[n] = o[n] || [n, 0, 0];
        o[n][1] += val(x);
        o[n][2]++;
      });
      return Object.values(o).sort((x, y) => y[1] - x[1]);
    }, em = (u) => (S.U.find((x) => x.id === u) || {}).email || "Unknown account", CH = { mobile_money: "Mobile Money", card: "Card", bank: "Bank", bank_transfer: "Bank transfer", ussd: "USSD" }, no = (x) => '<p class="dno">' + x + "</p>", per = days ? "in the last " + days + " days" : "yet";
    const cur = st.m === "rev" ? br : bv, card = (ti, inner, cl, hint) => '<section class="dcd '.concat(cl || "", '"><h4>').concat(ti, "</h4>").concat(hint ? '<p class="dh">' + hint + "</p>" : "").concat(inner, "</section>");
    const tops = grp(v, (x) => em(x.user_id), () => 1).slice(0, 5).map((r) => [r[0], r[1]]), opt = grp(p, (x) => x.option_label || x.days + " days", (x) => +x.amount).map((r) => [r[0], r[1], r[2] + " sold"]), ch = grp(p, (x) => CH[x.channel] || x.channel || "Other", (x) => +x.amount).map((r) => [r[0], r[1], r[2] + (r[2] === 1 ? " payment" : " payments")]), byF = S.T.map((x) => [x.title, inn(dViews(x.id), from).length, GHs(sum(inn(dPays(x.id), from)))]).filter((x) => x[1]).sort((a, b) => b[1] - a[1]).slice(0, 10);
    const unit = bs.unit === "each day" ? "Day" : bs.unit === "each week" ? "Week" : "Month", pl2 = (n, a, b) => nf(n) + " " + (n === 1 ? a : b), none = no("No views " + per + "."), nop = no("No payments " + per + ".");
    const trs = bv.map((b, i) => b.v || br[i].v ? `<tr><td>${b.t}</td><td>${b.v}</td><td>${GHs(br[i].v)}</td></tr>` : "").reverse().join("") || `<tr><td colspan="3">Nothing ${per}.</td></tr>`;
    const heat = `<div class="dhm" role="table" aria-label="Views by day and time"><span></span>${HL.map((x) => `<em>${x}</em>`).join("")}${hm.map((r, i) => `<em>${DN[i]}</em>` + r.map((n, k) => `<i tabindex="0" class="${n ? "v" : ""}" style="--o:${n ? (0.3 + 0.7 * n / hx).toFixed(2) : 0}" data-h="${DN[i]}, ${HL[k]} to ${HL[(k + 1) % 6]}|${pl2(n, "view", "views")}">${n || ""}</i>`).join("")).join("")}</div>`;
    const rowsP = p.slice(0, 100).map((x) => {
      const live = new Date(x.expires_at) > now;
      return `<tr><td>${esc(x.email || "")}<small>${esc(x.option_label || x.days + " days")}, ${esc(CH[x.channel] || x.channel || "")}<span class="ph">, ${dFmt(new Date(x.created_at))}</span></small></td>${id ? "" : `<td>${esc((S.T.find((f) => f.id == x.title_id) || {}).title || "")}</td>`}<td>${GHs(+x.amount)}</td><td class="lg">${dFmt(new Date(x.created_at))}</td><td><span class="dst${live ? " ok" : ""}">${live ? "Until " : "Ended "}${dFmt(new Date(x.expires_at))}</span></td></tr>`;
    }).join("");
    return `<div class="dbar"><div class="dper" role="group" aria-label="Period">${["7", "30", "90", "all"].map((k) => `<button type="button" data-p="${k}" aria-pressed="${st.p === k}">${DC[k]}</button>`).join("")}</div><span class="drg">${dFmt(new Date(from), 1)} to today</span></div>
<div class="dtop"><div class="dts">${tile("views", dIC.eye, "Views", nf(v.length + (days ? 0 : old)), chg(v.length, pv && pv.length, nf) || (old ? `<small>${pl2(old, "older view has", "older views have")} no date</small>` : ""), dSpark(bv.map((b) => b.v)))}${tile("rev", dIC.cash, "Revenue", GHs(sum(p)), chg(sum(p), pp && sum(pp), GHs) || `<small>${pl2(p.length, "payment", "payments")}</small>`, dSpark(br.map((b) => b.v)))}${tile("buy", dIC.ppl, "Paying viewers", nf(uq(p)), chg(uq(p), pp && uq(pp), nf) || `<small>${pl2(uq(v), "account", "accounts")} watched</small>`)}${tile("act", dIC.key, "Can watch now", nf(active), `<small>${active ? "Paid access still running" : "No paid access is running"}</small>`)}</div>
${card((st.m === "rev" ? "Revenue " : "Views ") + bs.unit, `<div class="dch" data-c></div><div class="dtip" hidden></div><details class="dtb"><summary>Show as a table</summary><div class="scroll"><table><tr><th>${unit}</th><th>Views</th><th>Revenue</th></tr>${trs}</table></div></details>`, "big" + (st.m === "rev" ? " rv" : ""))}</div>
<div class="dgr">${id ? "" : card("Most watched films", byF.length ? bar(byF, nf) : none)}${card("When people watch", v.length ? heat : none, "", v.length ? "Stronger colour means more views." : "")}${card("First time or watching again", v.length ? `<div class="dsp"><i style="flex:${nw || 0.001}"></i><i class="b" style="flex:${re || 0.001}"></i></div><div class="dlg"><span><i></i><b>${nf(nw)}</b> first watch</span><span><i class="b"></i><b>${nf(re)}</b> watched again</span></div>` : none)}${card("Top viewers", tops.length ? bar(tops, (n) => pl2(n, "view", "views")) : none)}${card("What people bought", opt.length ? bar(opt, GHs) : nop)}${card("How they paid", ch.length ? bar(ch, GHs) : nop)}</div>
${card("Payments", p.length ? `<div class="scroll"><table class="dpt"><tr><th>Viewer</th>${id ? "" : "<th>Film</th>"}<th>Paid</th><th class="lg">On</th><th>Access</th></tr>${rowsP}</table></div>${p.length > 100 ? '<p class="dh">Showing the newest 100. Download the list for all of them.</p>' : ""}<div class="acts"><button type="button" class="dbn" data-csv>${dIC.down}Download list</button></div>` : nop, "wide")}
<p class="dft">A view counts after 30 seconds of watching, when the viewer is signed in. Admin views are not counted.${old ? ` ${pl2(old, "older view was", "older views were")} counted before dates were saved, so ${old === 1 ? "it is" : "they are"} only in the All time total.` : ""}</p>`;
  }
  function dashMount(box, id) {
    const st = { p: dkey("p", "all"), m: "views" };
    if (!DC[st.p]) st.p = "all";
    const V = dViews(id), P = dPays(id);
    const draw2 = () => {
      const y = document.activeElement && box.contains(document.activeElement) ? document.activeElement.dataset : null;
      box.innerHTML = dashHTML(id, st);
      box.querySelectorAll("[data-p]").forEach((b) => b.onclick = () => {
        st.p = b.dataset.p;
        dset("p", st.p);
        draw2();
      });
      box.querySelectorAll("[data-m]").forEach((b) => b.onclick = () => {
        st.m = b.dataset.m;
        draw2();
      });
      if (y && (y.p || y.m)) {
        const b = box.querySelector(y.p ? '[data-p="' + y.p + '"]' : '[data-m="' + y.m + '"]');
        b && b.focus({ preventScroll: true });
      }
      const cs = box.querySelector("[data-csv]");
      if (cs) cs.onclick = () => csvDown("payments" + (id ? "-" + S.T.find((x) => x.id == id).title.replace(/\W+/g, "-") : "") + ".csv", [["email", "film", "option", "amount_ghs", "paid_on", "access_ends", "channel", "reference"]].concat(P.map((p) => [p.email, (S.T.find((x) => x.id == p.title_id) || {}).title, p.option_label, p.amount, p.created_at, p.expires_at, p.channel, p.reference])));
      chart();
      const tip = box.querySelector(".dtip");
      box.querySelectorAll("[data-h]").forEach((c) => {
        const on = () => {
          const [a, b] = c.dataset.h.split("|"), r = c.getBoundingClientRect(), cr = c.closest(".dcd").getBoundingClientRect();
          c.closest(".dcd").appendChild(tip);
          tipOn(tip, b, a, r.left - cr.left + r.width / 2, r.top - cr.top - 6, cr.width);
        };
        c.onpointerenter = c.onfocus = on;
        c.onpointerleave = c.onblur = () => tip.hidden = true;
      });
    };
    const tipOn = (tip, v, l, x, y, w) => {
      tip.innerHTML = "";
      const b = document.createElement("b"), s = document.createElement("span");
      b.textContent = v;
      s.textContent = l;
      tip.append(b, s);
      tip.hidden = false;
      tip.style.left = Math.max(70, Math.min(w - 70, x)) + "px";
      tip.style.top = y + "px";
    };
    let W = 0;
    const chart = () => {
      const c = box.querySelector("[data-c]");
      if (!c) return;
      W = c.clientWidth;
      if (!W) return;
      const now = Date.now(), all = V.concat(P).map((x) => +new Date(x.created_at)), days = st.p === "all" ? 0 : +st.p, from = days ? +dDay(now) - (days - 1) * 864e5 : +dDay(Math.min(now, ...all)), bs = dBuckets(from, now), rev = st.m === "rev";
      (rev ? P : V).forEach((r) => {
        const k = +new Date(r.created_at), b = bs.find((q) => k >= q.a && k < q.b);
        if (b) b.v += rev ? +r.amount : 1;
      });
      const a = dArea(bs, W, rev), tip = box.querySelector(".dtip");
      c.innerHTML = a.svg + (bs.some((b) => b.v) ? "" : '<p class="dno mid">'.concat(rev ? "No payments" : "No views", " in this period.</p>"));
      c.closest(".dcd").appendChild(tip);
      const svg = c.firstChild, cx = svg.querySelector(".cx");
      c.onpointermove = c.onpointerdown = (e) => {
        const r = svg.getBoundingClientRect(), i = Math.max(0, Math.min(bs.length - 1, Math.round((e.clientX - r.left - a.L) / ((W - a.L - a.R) / Math.max(1, bs.length - 1))))), X = a.x(i), Y = a.y(bs[i].v), cr = c.closest(".dcd").getBoundingClientRect();
        cx.style.display = "";
        cx.firstChild.setAttribute("x1", X);
        cx.firstChild.setAttribute("x2", X);
        cx.lastChild.setAttribute("cx", X);
        cx.lastChild.setAttribute("cy", Y);
        tipOn(tip, rev ? GHs(bs[i].v) : bs[i].v + (bs[i].v === 1 ? " view" : " views"), bs[i].t, r.left - cr.left + X, r.top - cr.top + Y - 12, cr.width);
      };
      c.onpointerleave = () => {
        cx.style.display = "none";
        tip.hidden = true;
      };
    };
    draw2();
    const rz = () => {
      if (!box.isConnected) return removeEventListener("resize", rz);
      const c = box.querySelector("[data-c]");
      if (c && c.clientWidth !== W) chart();
    };
    addEventListener("resize", rz);
  }
  function revDash(id) {
    const t = S.T.find((x) => x.id == id), m = document.createElement("div"), im = pick(t, "poster"), was = document.activeElement;
    m.className = "mod dsh";
    m.setAttribute("role", "dialog");
    m.setAttribute("aria-modal", "true");
    m.setAttribute("aria-label", t.title + " dashboard");
    m.innerHTML = '<div class="dwrap"><div class="dhd"><button type="button" class="dib x" aria-label="Back to films">'.concat(dIC.back, '</button><i class="dps" style="background-image:').concat(im.src ? "url('" + esc(im.src.replace(/'/g, "%27")) + "')" : "none", '"></i><div><h3>').concat(esc(t.title), "</h3><p>").concat(esc([t.year, t.genre, priceSum(id)].filter(Boolean).join(", ").replace(" \xB7 1 option", "").replace(" \xB7 ", ", ")), '</p></div><button type="button" class="dib" data-adl>').concat(dIC.sun, '</button></div><div data-d></div></div>');
    document.body.appendChild(m);
    const y = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const shut = () => {
      document.documentElement.style.overflow = y;
      removeEventListener("keydown", esc2);
      m.remove();
      was && was.focus && was.focus({ preventScroll: true });
    }, esc2 = (e) => {
      if (e.key === "Escape") shut();
    };
    addEventListener("keydown", esc2);
    m.querySelector(".x").onclick = shut;
    adTheme();
    dashMount(m.querySelector("[data-d]"), id);
    m.querySelector(".x").focus();
  }
  function stats() {
    return "<div data-dall></div>";
  }
  const finOf = (id) => (S.FIN || {})[id] || { house_pct: 20 };
  const ownOf = (p) => p.owner_amount != null ? +p.owner_amount : +p.amount * (1 - +finOf(p.title_id).house_pct / 100);
  const houseOf = (p) => p.house_amount != null ? +p.house_amount : +p.amount - ownOf(p);
  const sentOf = (id) => (S.POUT || []).filter((x) => x.title_id == id && ["pending", "otp", "success"].indexOf(x.status) > -1).reduce((s, x) => s + +x.amount, 0);
  const earnedOf = (id) => okP().filter((p) => p.title_id == id).reduce((s, p) => s + ownOf(p), 0) + (+((S.CR || {}).payable || {})[id] || 0);
  const owedOf = (id) => Math.round((earnedOf(id) - sentOf(id)) * 100) / 100;
  const openOf = (id) => (S.POUT || []).some((x) => x.title_id == id && (x.status == "pending" || x.status == "otp"));
  const payeeOk = (id) => {
    const f = (S.FIN || {})[id];
    return !!(f && f.payee_name && f.payee_account && (f.payee_type == "bank" ? f.payee_bank_code : f.payee_network));
  };
  const stLabel = { pending: "Sending\u2026", otp: "Needs approval in Paystack", success: "Paid", failed: "Failed", reversed: "Reversed" };
  function confirmPayout(ids, after) {
    const items = ids.map((id) => ({ id, t: S.T.find((x) => x.id == id), f: (S.FIN || {})[id] || {}, amt: owedOf(id) })), ready = items.filter((x) => x.amt >= 1 && payeeOk(x.id) && !openOf(x.id)), skip = items.filter((x) => ready.indexOf(x) < 0), tot = ready.reduce((s, x) => s + x.amt, 0);
    const m = document.createElement("div");
    m.className = "mod revm";
    m.setAttribute("role", "dialog");
    m.setAttribute("aria-modal", "true");
    m.innerHTML = '<div class="mbox"><div class="mbody"><h3>Confirm payout</h3>'.concat(ready.length ? "<table><tr><th>Film</th><th>Pay to</th><th>Amount</th></tr>".concat(ready.map((x) => "<tr><td>".concat(esc(x.t ? x.t.title : ""), "</td><td>").concat(esc(x.f.payee_name), " (").concat(x.f.payee_type == "bank" ? "bank" : esc(x.f.payee_network), " \u2026").concat(esc(String(x.f.payee_account).slice(-4)), ")</td><td>").concat(gh2(x.amt), "</td></tr>")).join(""), "</table><p><b>Total: ").concat(gh2(tot), "</b> will be sent from your Paystack balance. Real money cannot be taken back once sent.</p>") : "<p>Nothing can be paid out right now.</p>").concat(skip.length ? '<p style="color:var(--mute)">Skipped: '.concat(skip.map((x) => esc(x.t ? x.t.title : "") + " (" + (openOf(x.id) ? "a payout is in progress" : !payeeOk(x.id) ? "payee details missing" : "under GH\u20B51 owed") + ")").join("; "), "</p>") : "", '<p id="pom" style="color:var(--mute)"></p><div class="acts">').concat(ready.length ? '<button class="btn" id="pgo">Send ' + gh2(tot) + " now</button>" : "", '<button class="btn ghost" id="pno">Cancel</button></div></div></div>');
    m.onclick = (e) => {
      if (e.target === m) m.remove();
    };
    document.body.appendChild(m);
    m.querySelector("#pno").onclick = () => m.remove();
    const go = m.querySelector("#pgo");
    if (go) go.onclick = async () => {
      go.disabled = true;
      const o = m.querySelector("#pom");
      o.textContent = "Sending\u2026 please wait, do not close this.";
      const d = await payfn({ action: "payout", confirm: true, title_ids: ready.map((x) => x.id) });
      if (d.error) {
        o.textContent = "Not sent: " + d.error;
        go.disabled = false;
        return;
      }
      m.remove();
      after((d.results || []).map((x) => (x.title || "Film") + ": " + (x.ok ? x.status == "otp" ? "sent, but Paystack needs your approval (see your Paystack dashboard)" : x.status == "success" ? "paid " + gh2(x.amount) : "on its way " + gh2(x.amount) : x.error)).join(" \xB7 "));
    };
  }
  function hsubHTML() {
    const l = (window.HSUB || []).filter((c) => c.status == "pending");
    if (!l.length) return "";
    return '<div class="panel" style="margin-bottom:.8rem"><h3 style="margin:0 0 .4rem">Films sent by production houses ('.concat(l.length, ')</h3><p style="color:var(--mute);font-size:.85rem;margin:0 0 .5rem">Check each film (watch the link, make sure they own the rights). Approve creates a draft film in the Films tab with the house attached. Finish the cast, price and details there, then publish.</p>').concat(l.map((c) => {
      const h = window.HS[c.house_id];
      return '<div style="padding:.6rem 0;border-top:1px solid var(--line,#8883)"><b>'.concat(esc(c.title), '</b> <span style="color:var(--mute)">').concat(esc([c.year, c.genre].filter(Boolean).join(" \xB7 ")), " \xB7 from ").concat(esc(h ? h.name : "(deleted house)"), "</span>").concat(c.description ? '<div style="font-size:.85rem;margin:.2rem 0">'.concat(esc(c.description), "</div>") : "", '<div style="font-size:.82rem"><a href="').concat(esc(c.video_link), '" target="_blank" rel="noopener noreferrer nofollow">Film link</a>').concat(c.trailer_link ? ' \xB7 <a href="'.concat(esc(c.trailer_link), '" target="_blank" rel="noopener noreferrer nofollow">Trailer</a>') : "").concat(c.poster_url ? ' \xB7 <a href="'.concat(esc(c.poster_url), '" target="_blank" rel="noopener">Poster</a>') : "", "</div>").concat(c.cast_note ? '<div style="font-size:.82rem;color:var(--mute);white-space:pre-wrap;margin:.2rem 0">Cast and crew: '.concat(esc(c.cast_note), "</div>") : "", '<div class="acts"><button class="btn" data-sa="').concat(c.id, '">Approve (make draft)</button> <button class="btn del" data-sr="').concat(c.id, '">Reject</button></div></div>');
    }).join(""), "</div>");
  }
  function hclaimsHTML() {
    const l = (window.HCLAIMS || []).filter((c) => c.status == "pending");
    if (!l.length) return "";
    return '<div class="panel" style="margin-bottom:.8rem"><h3 style="margin:0 0 .4rem">Production house claim requests ('.concat(l.length, ')</h3><p style="color:var(--mute);font-size:.85rem;margin:0 0 .5rem">Someone says \u201Cthis is our production house\u201D. Check them (email, website, a call) before you approve. Approving gives their account the Production house screen.</p>').concat(l.map((c) => {
      const h = window.HS[c.house_id];
      return '<div style="display:flex;gap:.5rem;align-items:center;flex-wrap:wrap;padding:.4rem 0;border-top:1px solid var(--line,#8883)"><span style="flex:1"><b>'.concat(esc(h ? h.name : "(deleted)"), '</b><br><small style="color:var(--mute)">').concat(esc(c.email || ""), " \xB7 ").concat(esc(String(c.created_at || "").slice(0, 10)), '</small></span><button class="btn" data-hca="').concat(c.id, '">Approve</button> <button class="btn del" data-hcr="').concat(c.id, '">Reject</button></div>');
    }).join(""), "</div>");
  }
  function housesTab() {
    const all = Object.values(window.HS || {}).sort((a, b) => a.name.localeCompare(b.name)), e = S.hedit, nf = (id) => Object.keys(window.TH).filter((t) => window.TH[t].includes(+id)).length;
    const form = e ? '<div class="fov"><form id="hf" class="panel fwin"><div class="fhd"><h3>'.concat(e.id ? "Edit production house" : "Add production house", '</h3><button type="button" class="fclose" id="hcx" aria-label="Close">\xD7</button></div>\n <div style="display:flex;align-items:center;margin:.6rem 0"><div class="crp" style="width:90px;height:90px;border-radius:18px;margin-right:1rem;background-image:').concat(e.logo_url ? "url('".concat(esc(e.logo_url), "')") : "none", '">').concat(e.logo_url ? "" : "+", '<input type="file" name="logo" accept="image/*"></div><small style="color:var(--mute)">Tap the square to ').concat(e.logo_url ? "replace" : "add", ' the logo. It shows on every film this house worked on.</small></div>\n <label>Name<input name="name" required maxlength="120" value="').concat(esc(e.name), '"></label>\n <label>About (optional)<textarea name="about" rows="4" maxlength="1500">').concat(esc(e.about || ""), '</textarea></label>\n <label>Links, one per line (website, Instagram\u2026)<textarea name="links" rows="3" placeholder="https://">').concat(esc(linksOf(e).join("\n")), '</textarea></label>\n <label class="chk"><input type="checkbox" name="unlocked" ').concat(e.id && window.HPRIV[e.id] && window.HPRIV[e.id].unlocked ? "checked" : "", '> Allow this house to upload films now (skips the film count)</label><label>House login email (optional, used when the house claims its profile)<input name="lemail" type="email" value="').concat(esc(e.id && window.HPRIV[e.id] ? window.HPRIV[e.id].link_email || "" : ""), '"></label>\n <div class="acts"><button class="btn">Save</button><button type="button" class="btn ghost" id="hcx2">Cancel</button></div>').concat(note(), "</form></div>") : "";
    return form + hsubHTML() + hclaimsHTML() + '<div class="panel scroll"><div style="display:flex;gap:.6rem;align-items:center;flex-wrap:wrap;margin-bottom:.6rem"><h3 style="margin:0;flex:1">Production houses ('.concat(all.length, ')</h3><button class="btn" id="hadd">Add production house</button></div><p style="color:var(--mute);margin:.2rem 0 .6rem;font-size:.85rem">Companies that made or co-produced films. A film can have more than one. Choose them in the Owner tab of each film.</p>').concat(all.length ? "<table><tr><th></th><th>Name</th><th>Films</th><th></th></tr>".concat(all.map((h) => '<tr><td><span class="crp" style="width:38px;height:38px;margin:0;border-radius:8px;display:inline-flex;font-size:1rem;background-image:'.concat(h.logo_url ? "url('".concat(esc(h.logo_url), "')") : "none", '">').concat(h.logo_url ? "" : esc(h.name.charAt(0).toUpperCase()), "</span></td><td>").concat(esc(h.name)).concat(window.HPRIV[h.id] && window.HPRIV[h.id].user_id ? '<br><small style="color:var(--mute)">Account linked \u2713 '.concat(esc(window.HPRIV[h.id].user_email || ""), "</small>") : window.HPRIV[h.id] && window.HPRIV[h.id].link_email ? '<br><small style="color:var(--mute)">Invited: '.concat(esc(window.HPRIV[h.id].link_email), "</small>") : "", "</td><td>").concat(nf(h.id), '</td><td><button class="btn ghost" data-he="').concat(h.id, '">Edit</button> <button class="btn del" data-hd="').concat(h.id, '">Delete</button></td></tr>')).join(""), "</table>") : '<p class="empty">No production houses yet. Tap \u201CAdd production house\u201D.</p>', "</div>");
  }
  function housesBind() {
    const go = () => shell();
    document.querySelectorAll("[data-sa]").forEach((b) => b.onclick = async () => {
      if (!confirm("Approve this film? A draft film is created. It is not public until you publish it.")) return;
      const r = await sb.rpc("approve_submission", { sid: +b.dataset.sa });
      done(r.error ? r.error.message : "Approved. A draft film was created: open the Films tab to finish and publish it.");
    });
    document.querySelectorAll("[data-sr]").forEach((b) => b.onclick = async () => {
      const n = prompt("Reason for the house (optional, they will see it):", "");
      if (n === null) return;
      const r = await sb.from("film_submissions").update({ status: "rejected", admin_note: (n || "").trim() || null }).eq("id", +b.dataset.sr);
      done(r.error ? r.error.message : "Rejected.");
    });
    document.querySelectorAll("[data-hca]").forEach((b) => b.onclick = async () => {
      if (!confirm("Approve this claim? This account becomes the owner of the production house.")) return;
      const r = await sb.rpc("approve_house_claim", { cid: +b.dataset.hca });
      done(r.error ? r.error.message : "Approved.");
    });
    document.querySelectorAll("[data-hcr]").forEach((b) => b.onclick = async () => {
      const r = await sb.from("house_claims").update({ status: "rejected" }).eq("id", +b.dataset.hcr);
      done(r.error ? r.error.message : "Rejected.");
    });
    const a = $("#hadd");
    if (a) a.onclick = () => {
      S.hedit = {};
      go();
    };
    document.querySelectorAll("[data-he]").forEach((b) => b.onclick = () => {
      S.hedit = Object.assign({}, window.HS[b.dataset.he]);
      go();
    });
    ["#hcx", "#hcx2"].forEach((i) => {
      const c = $(i);
      if (c) c.onclick = () => {
        S.hedit = null;
        go();
      };
    });
    const hf = $("#hf");
    if (hf) hf.onsubmit = async (ev) => {
      ev.preventDefault();
      const v = Object.fromEntries(new FormData(hf)), ok = hf.querySelector(".ok"), btn = hf.querySelector("button:not([type=button])");
      btn.disabled = true;
      try {
        const n = (v.name || "").trim();
        if (!n) throw new Error("Enter a name.");
        if (Object.values(window.HS).some((h) => h.id != S.hedit.id && h.name.trim().toLowerCase() == n.toLowerCase())) throw new Error("A production house with this name already exists.");
        const ls = (v.links || "").split(/\n+/).map((x) => x.trim()).filter(Boolean);
        if (ls.some((u) => !/^https?:\/\/[^\s]+$/i.test(u))) throw new Error("Each link must start with https://");
        let logo = S.hedit.logo_url || null;
        if (v.logo && v.logo.size) {
          ok.textContent = "Uploading logo\u2026";
          logo = await upload(v.logo, "houses");
        }
        const le = (v.lemail || "").trim().toLowerCase() || null, old = S.hedit.id && window.HPRIV[S.hedit.id] ? window.HPRIV[S.hedit.id].link_email : null, row = { name: n, logo_url: logo, about: (v.about || "").trim() || null, links: ls.length ? ls.slice(0, 5).map((u) => ({ u })) : null, link_email: le, unlocked: !!v.unlocked };
        if (S.hedit.id && (le || null) !== (old || null)) row.user_id = null;
        const r = S.hedit.id ? await sb.from("houses").update(row).eq("id", S.hedit.id) : await sb.from("houses").insert(row);
        if (r.error) throw new Error(r.error.message);
        S.hedit = null;
        done("Saved.");
      } catch (er) {
        ok.textContent = er.message || "Something went wrong.";
        btn.disabled = false;
      }
    };
    document.querySelectorAll("[data-hd]").forEach((b) => b.onclick = async () => {
      const h = window.HS[b.dataset.hd];
      if (!confirm("Delete \u201C".concat(h.name, "\u201D? It is removed from all its films. This cannot be undone."))) return;
      const r = await sb.from("houses").delete().eq("id", h.id);
      done(r.error ? r.error.message : "Deleted.");
    });
  }
  function profitTab() {
    const bud = S.BUD || {}, rows2 = S.T.map((t) => {
      const g = okP().filter((p) => p.title_id == t.id).reduce((a, p) => a + +p.amount, 0), b = bud[t.id] || 0;
      return { t, g, b, n: g - b };
    }), tg = rows2.reduce((a, r) => a + r.g, 0), tb = rows2.reduce((a, r) => a + r.b, 0);
    return '<div class="panel scroll"><p style="color:var(--mute);font-size:.85rem;margin:.2rem 0 .8rem">Private to admins. Money made is the total paid by viewers for each film (before the house cut and payment fees). Enter each film\'s budget to see profit or loss.</p>\n <table><tr><th>Film</th><th>Budget (GH\u20B5)</th><th>Money made</th><th>Profit / loss</th><th>Budget recovered</th><th></th></tr>'.concat(rows2.map(({ t, g, b, n }) => "<tr><td>".concat(esc(t.title), '</td><td><input type="number" min="0" step="0.01" value="').concat(b || "", '" placeholder="0" data-bud="').concat(t.id, '" style="width:110px"></td><td>').concat(GH(g), '</td><td style="font-weight:700;color:').concat(!b ? "inherit" : n >= 0 ? "#2e9e5b" : "#d64545", '">').concat(b ? (n >= 0 ? "+" : "\u2212") + GH(Math.abs(n)) : "\u2013", "</td><td>").concat(b ? Math.round(g / b * 100) + "%" : "\u2013", "</td><td>").concat(b ? n >= 0 ? "In profit" : "Not recovered yet" : "No budget set", "</td></tr>")).join(""), "<tr><td><b>All films</b></td><td><b>").concat(GH(tb), "</b></td><td><b>").concat(GH(tg), "</b></td><td><b>").concat(tb ? (tg - tb >= 0 ? "+" : "\u2212") + GH(Math.abs(tg - tb)) : "\u2013", "</b></td><td>").concat(tb ? Math.round(tg / tb * 100) + "%" : "\u2013", '</td><td></td></tr></table><div class="acts"><button class="btn" id="budsave">Save budgets</button></div>').concat(note(), "</div>");
  }
  const FPART = [["The film is ready to start", 20], ["Filming starts", 30], ["Filming is finished", 20], ["The first full cut is ready", 20], ["The finished film is delivered", 10]];
  function creatorsTab() {
    const C = S.CR || { roles: [], funds: [] }, RS = { pending: "Waiting for you", open: "Live", closed: "Closed", refused: "Not approved" }, d8 = (x) => new Date(x).toLocaleDateString("en-GB");
    if (C.bad) return '<div class="panel"><h3>Creator Program</h3><p>Could not load this. Reload the page.</p></div>';
    return filmAppsHTML() + '<div class="panel"><h3>Roles</h3><p style="color:var(--mute)">People see a role only after you approve it. The person who posted it gets an email.</p>'.concat(C.roles.length ? C.roles.map((r) => '<div class="cprr"><b>'.concat(esc(r.role), "</b> for ").concat(esc(r.film), " <small>(").concat(RS[r.status], ")</small><p>").concat(esc([r.type, r.place, r.duration, +r.pay ? gh2(r.pay) : "Unpaid", "apply by " + d8(r.ends)].join(", ")), '</p><p class="cprt">').concat(esc(r.about), "</p><p><small>").concat(esc(r.email || ""), ", ").concat(r.apps, r.apps == 1 ? " application" : " applications", '</small></p><div class="acts">').concat(r.status !== "open" ? '<button class="btn" data-crr="'.concat(r.id, '" data-to="open">Approve</button>') : "").concat(r.status === "pending" ? '<button class="btn ghost" data-crr="'.concat(r.id, '" data-to="refused">Do not approve</button>') : "").concat(r.status === "open" ? '<button class="btn ghost" data-crr="'.concat(r.id, '" data-to="closed">Take down</button>') : "", "</div></div>")).join("") : "<p>No roles yet.</p>", '</div><div class="panel"><h3>Films raising money</h3><p style="color:var(--mute)">Creators send their own films from the Creator Program page, and you open them above. To add one of yours: <b>All films</b>, <b>Add a film</b>, choose <b>In the making</b>, then set the goal in the <b>Price</b> tab. The money is held until you release each part. Releasing a part does not send it. After that, send it from Payments, Payout.</p>').concat(C.funds.length ? C.funds.map((f) => '<div class="cprr"><b>'.concat(esc(f.title), "</b>").concat(f.stopped ? ' <small style="color:#c01525">(Flagged as stopped)</small>' : "", "<p>").concat(gh2(f.raised), " raised").concat(+f.goal ? " of " + gh2(f.goal) : ", no goal set", ". Released to the film so far: ").concat(gh2(f.payable), "</p><ol>").concat(FPART.map((p, i) => "<li>".concat(p[1], "% ").concat(esc(p[0])).concat(i < f.stage ? " <b>(released)</b>" : "", "</li>")).join(""), "</ol>").concat(f.stage < 5 || f.stopped ? "<label>".concat(f.stopped ? "Why is it running again?" : "What did you check?", '<textarea rows="2" maxlength="1000" data-crn="').concat(f.id, '" placeholder="').concat(f.stopped ? "The filmmaker replied and sent proof" : f.stage ? "Progress report read, receipts for the last part seen" : "Goal reached, agreement signed on (date)", '"></textarea></label><div class="acts">').concat(f.stopped ? '<button class="btn" data-crs="'.concat(f.id, '" data-stop="0">Clear the flag</button>') : '<button class="btn" data-crl="'.concat(f.id, '" data-stage="').concat(f.stage + 1, '">Release ').concat(FPART[f.stage][1], '%</button><button class="btn ghost" data-crs="').concat(f.id, '" data-stop="1">Flag as stopped</button>'), "</div>") : "").concat((f.areas || []).some((x) => +x.got > 0) ? "<p><b>What people chose to support</b></p><ul>".concat(f.areas.filter((x) => +x.got > 0).map((x) => "<li>".concat(esc(x.k), ": ", gh2(x.got), " of ", gh2(x.need), "</li>")).join(""), "</ul><p><small>Check the receipts for these parts before you release money.</small></p>") : "").concat(f.eps.length ? "<p><b>Executive Producers</b></p><ul>".concat(f.eps.map((e) => "<li>".concat(esc(e.name || e.email), ", ").concat(gh2(e.amount)).concat(e.area ? " for " + esc(e.area) : "").concat(e.choice === "move" ? ", moved to " + esc(e.to) : e.choice === "keep" ? ", keeps it here" : e.asked ? ", asked, no answer yet" : "", "</li>")).join(""), "</ul>") : "").concat(f.log.length ? "<details><summary>History</summary><ul>".concat(f.log.map((l) => "<li>".concat(d8(l.at), ": ").concat(l.a === "released" ? "part " + l.s + " released" : esc(l.a), ". ").concat(esc(l.n || ""), "</li>")).join(""), "</ul></details>") : "", "</div>")).join("") : "<p>No film is raising money yet.</p>", "</div>").concat(note());
  }
  /* ---------- films that creators want funded ---------- */
  const FS = { sent: "Waiting for your answer", signed: "Signed, check the ID", approved: "Approved, waiting for them to sign", changes: "They are changing it", live: "Open for funding", refused: "Not approved" };
  function filmAppsHTML() {
    if (S.FA === null) return '<div class="panel"><h3>Films that want funding</h3><p>Could not load this. Reload the page.</p></div>';
    return `<div class="panel"><h3>Films that want funding</h3><p style="color:var(--mute)">Read each film, then say yes, ask for changes or say no. The filmmaker gets an email each time.</p>${(S.FA || []).length ? S.FA.map((a) => `<div class="cprr fapr"><div><b>${esc(a.pub.title || "No title")}</b><p>${esc(a.priv.name || a.email || "")}, wants ${gh2((a.terms || {}).goal || a.priv.goal || 0)}</p><p><small>${a.status === "live" && !a.title_id ? "Film was deleted" : FS[a.status]}</small></p></div><button type="button" class="${/sent|signed/.test(a.status) ? "btn" : "btn ghost"}" data-fap="${a.id}">${a.status === "sent" ? "Read it" : a.status === "signed" ? "Check and open" : "See it"}</button></div>`).join("") : "<p>No films yet. When a creator sends one, it shows here and you get an email.</p>"}</div>`;
  }
  const FB = "film-apps";
  function filmApp(id) {
    const a = (S.FA || []).find((x) => x.id === id);
    if (!a) return;
    const p = a.pub, v = a.priv, need = Math.max(0, +a.total - (+v.have || 0)), d = document.createElement("div"), R = (k, x) => x || x === 0 ? `<div><dt>${k}</dt><dd>${x}</dd></div>` : "", tx = (x) => esc(x || "").replace(/\n/g, "<br>"), dt = (x) => x ? new Date(x + "T12:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : "", doc = (k, l) => v[k] ? `<button type="button" class="dbn" data-fdoc="${esc(v[k])}">${l}</button>` : "", pay = v.pay || {}, live = a.status === "live";
    const own = { mine: "The filmmaker", permission: "Someone else, with written permission", free: "Nobody: " + (v.rights_note || "") }[v.rights], net = { MTN: "MTN MoMo", VOD: "Telecel Cash", ATL: "AirtelTigo Money" }, wa = String(v.phone || "").replace(/\D/g, "").replace(/^0/, "233"), lk = esc(v.links || "").replace(/https?:\/\/[^\s<]+/g, (u) => `<a href="${u}" target="_blank" rel="noopener nofollow">${u}</a>`).replace(/\n/g, "<br>");
    const note = (l, h) => `<label>${l}<textarea rows="3" maxlength="1000" data-fan placeholder="${h}"></textarea></label>`;
    const act = a.status === "sent" ? `<h4>Your answer</h4><div class="f2"><label>Goal in GH\u20B5<input type="number" min="100" step="1" data-fg0="goal" value="${+v.goal || ""}"><small>The film still needs ${gh2(need)}</small></label><label>Executive Producer places<input type="number" min="0" max="100" data-fg0="ep_slots" value="${+v.ep_slots || 0}"></label><label>Price of one place (GH\u20B5)<input type="number" min="1" data-fg0="ep_price" value="${+v.ep_price || ""}"></label></div>${note("Message to the filmmaker", "Needed when you ask for changes or say no")}<div class="acts"><button type="button" class="btn" data-fdo="approve">Approve</button><button type="button" class="btn ghost" data-fdo="changes">Ask for changes</button><button type="button" class="btn ghost" data-fdo="refuse">Say no</button></div>`
      : a.status === "signed" ? `<h4>Check and open</h4><p>1. Look at the ID. The name must match <b>${esc(a.signed_name)}</b>.</p><p>${doc("id_file", "See the ID")}</p><p>2. Check the payment name: <b>${esc(pay.name || "")}</b>, ${pay.type === "bank" ? "bank account at " + esc(pay.bank || "") : esc(net[pay.net] || "")}, ${esc(pay.acct || "")}.</p>${pay.type === "bank" ? "<p>Bank payouts need the Paystack bank code. Add it later in Films, Owner.</p>" : ""}<label class="chk"><input type="checkbox" data-fid> I checked the ID and the names match. Delete the ID photo after opening.</label><div class="acts"><button type="button" class="btn" data-fdo="open">Open for funding</button></div>${note("Something wrong?", "Say what they must fix, or why you say no")}<div class="acts"><button type="button" class="btn ghost" data-fdo="changes">Ask for changes</button><button type="button" class="btn ghost" data-fdo="refuse">Say no</button></div>`
      : /approved|changes/.test(a.status) ? `<h4>${FS[a.status]}</h4>${a.note ? `<p>Your last message: ${tx(a.note)}</p>` : ""}${note(a.status === "approved" ? "Changed your mind?" : "Say no to this film?", "Write the reason")}<div class="acts">${a.status === "approved" ? '<button type="button" class="btn ghost" data-fdo="changes">Ask for changes</button>' : ""}<button type="button" class="btn ghost" data-fdo="refuse">Say no</button></div>`
      : live && a.title_id ? `<p><a class="btn" href="/filmmakers/fund/?film=${a.title_id}" target="_blank" rel="noopener">See its page</a></p>` : a.note ? `<p>Your reason: ${tx(a.note)}</p>` : "";
    d.className = "fov";
    d.innerHTML = `<div class="fwin2 fapw" role="dialog" aria-label="${esc(p.title)}"><div class="ffh"><button type="button" class="dib" data-fx aria-label="Close">${dIC.back}</button><h3>${esc(p.title)}</h3></div><div class="ffb"><div class="fapg"><div>
${p.banner ? `<img class="fapb" data-fsrc="${esc(p.banner)}" alt="Wide picture">` : ""}<p class="lead">${esc(p.pitch)}</p><dl class="fapd">${R("Type", esc(p.kind))}${R("Genre", esc(p.genre))}${R("Length", (p.minutes || 0) + " minutes")}${R("Language", esc(p.lang))}${R("Filming in", esc(p.place))}${R("Filming", dt(p.start) + " to " + dt(p.end))}${R("Film finished", dt(p.done))}</dl>
<h4>The story</h4><p>${tx(p.story)}</p><h4>Why this film</h4><p>${tx(p.why)}</p>${p.who ? `<h4>Who will watch it</h4><p>${tx(p.who)}</p>` : ""}<h4>Pictures</h4><div class="faps">${[p.poster, ...(p.stills || [])].filter(Boolean).map((x) => `<img data-fsrc="${esc(x)}" alt="">`).join("")}</div>${p.video ? `<p><a class="dbn" href="${esc(p.video)}" target="_blank" rel="noopener">Watch the pitch video</a></p>` : "<p>No pitch video.</p>"}
<h4>The team</h4><ul>${(p.team || []).map((x) => `<li><b>${esc(x.n)}</b>, ${esc(x.r)}${x.b ? ". " + esc(x.b) : ""}</li>`).join("")}</ul><h4>What people who give receive</h4><p>${tx(p.give)}</p><h4>What could go wrong</h4><p>${tx(p.risk)}</p></div>
<div><div class="fapa">${act}</div><h4>Only you see this</h4><dl class="fapd">${R("Name", esc(v.name))}${R("Phone", `<a href="https://wa.me/${wa}" target="_blank" rel="noopener">${esc(v.phone)}</a>`)}${R("Lives in", esc(v.town))}${R("Email", esc(a.email || ""))}${R("Story belongs to", esc(own || ""))}${R("Past work", lk)}</dl><h4>Budget</h4><table class="fapt">${(v.budget || []).map((x) => `<tr><td>${esc(x.k)}</td><td>${gh2(x.a)}</td></tr>`).join("")}<tr><th>Total</th><th>${gh2(a.total)}</th></tr><tr><td>Already has${v.have_note ? ": " + esc(v.have_note) : ""}</td><td>${gh2(v.have || 0)}</td></tr><tr><th>Still needs</th><th>${gh2(need)}</th></tr><tr><td>Asked to raise</td><td>${gh2(v.goal || 0)}</td></tr></table><div class="acts">${doc("rights_file", "See the permission letter")}${doc("have_file", "See proof of money")}${doc("budget_file", "See the full budget")}</div>${a.signed_text ? `<details><summary>Signed agreement</summary><p class="cprt">${esc(a.signed_text)}</p></details>` : ""}</div></div></div></div>`;
    $("#adm").appendChild(d);
    const close = () => { d.remove(); const b = document.querySelector(`[data-fap="${id}"]`); if (b) b.focus(); };
    d.querySelector("[data-fx]").onclick = close;
    d.querySelector("[data-fx]").focus();
    const im = [...d.querySelectorAll("[data-fsrc]")];
    if (im.length) sb.storage.from(FB).createSignedUrls(im.map((x) => x.dataset.fsrc), 3600).then((r) => (r.data || []).forEach((x, i) => { if (x.signedUrl) im[i].src = x.signedUrl; })).catch(() => {});
    d.querySelectorAll("[data-fdoc]").forEach((b) => b.onclick = async () => {
      const w = window.open("", "_blank"), r = await sb.storage.from(FB).createSignedUrl(b.dataset.fdoc, 600).catch(() => ({}));
      if (r.data && r.data.signedUrl) { if (w) w.location = r.data.signedUrl; else location.href = r.data.signedUrl; } else { if (w) w.close(); toast("That file could not be opened.", 1); }
    });
    const all = [...d.querySelectorAll("[data-fdo]")];
    all.forEach((b) => b.onclick = async () => {
      const w = b.dataset.fdo, n = d.querySelector("[data-fan]"), j = { note: n ? n.value.trim() : "" }, t0 = b.dataset.t0 || (b.dataset.t0 = b.textContent), back = (m) => { all.forEach((x) => x.disabled = false); b.textContent = t0; delete b.dataset.sure; toast(m, 1); };
      if (/changes|refuse/.test(w) && j.note.length < 10) { if (n) n.focus(); return toast(w === "changes" ? "Write what they should change." : "Write the reason first.", 1); }
      if (w === "approve") d.querySelectorAll("[data-fg0]").forEach((i) => j[i.dataset.fg0] = i.value.trim());
      if (w === "open" && !d.querySelector("[data-fid]").checked) return toast("Check the ID first, then tick the box.", 1);
      if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = "Tap again to " + { approve: "approve", changes: "send it back", refuse: "say no", open: "open it to the public" }[w]; return; }
      all.forEach((x) => x.disabled = true);
      b.textContent = w === "open" ? "Copying the pictures\u2026" : "Saving\u2026";
      try {
        if (w === "open") {
          /* the pictures stay private until this moment, then a public copy is made */
          const cp = async (path, i) => { const q = await sb.storage.from(FB).download(path); if (q.error || !q.data) throw new Error("A picture could not be copied. Try again."); return upload(new File([q.data], "film-" + i + ".jpg", { type: q.data.type || "image/jpeg" }), "funding"); };
          j.pics = { poster: await cp(p.poster, 0), banner: await cp(p.banner, 1), stills: [] };
          for (let i = 0; i < (p.stills || []).length; i++) j.pics.stills.push(await cp(p.stills[i], i + 2));
          j.id_ok = true;
        }
        const r = await sb.rpc("cr_admin_app", { p_app: a.id, p_do: w, j });
        if (r.error || !r.data || r.data.error) return back(r.data && r.data.error ? r.data.error : "Not saved. Check your internet and try again.");
        let x = "";
        if (r.data.id_file) { const z = await sb.storage.from(FB).remove([r.data.id_file]).catch(() => ({ error: 1 })); if (z.error) x = " The ID photo was not deleted. Delete it in Supabase, Storage, film-apps."; }
        d.remove();
        done({ approve: "Approved. We emailed them to sign.", changes: "Sent back with your message.", refuse: "Answer sent.", open: "Open for funding. The filmmaker has been emailed." }[w] + x);
      } catch (e) {
        back(e && e.message || "That did not work. Try again.");
      }
    });
  }
  function bindCreators() {
    document.querySelectorAll("[data-fap]").forEach((b) => b.onclick = () => filmApp(+b.dataset.fap));
    const run = async (b, f, a, ok, sure) => {
      if (sure && !b.dataset.sure) {
        b.dataset.sure = 1;
        b.textContent = sure;
        return;
      }
      b.disabled = true;
      const r = await sb.rpc(f, a);
      done(r.error ? "Not saved: " + r.error.message : r.data.error ? "Not saved: " + r.data.error : ok(r.data));
    }, nt = (id) => (document.querySelector('[data-crn="' + id + '"]') || {}).value || "";
    document.querySelectorAll("[data-crr]").forEach((b) => b.onclick = () => {
      let why = null;
      if (b.dataset.to === "refused") {
        const box = b.parentNode.parentNode;
        let i = box.querySelector("input");
        if (!i) {
          i = document.createElement("input");
          i.placeholder = "Reason (they will read it)";
          i.maxLength = 300;
          i.setAttribute("aria-label", "Reason");
          box.insertBefore(i, b.parentNode);
          i.focus();
          b.textContent = "Send";
          return;
        }
        why = i.value;
      }
      run(b, "cr_admin_role", { p_role: +b.dataset.crr, p_status: b.dataset.to, p_note: why }, () => ({ open: "Approved. It is live.", refused: "Sent back.", closed: "Taken down." })[b.dataset.to]);
    });
    document.querySelectorAll("[data-crl]").forEach((b) => b.onclick = () => run(b, "cr_admin_release", { p_title: +b.dataset.crl, p_stage: +b.dataset.stage, p_note: nt(b.dataset.crl) }, () => "Released. Send it from Payments, Payout.", "Tap again to release it"));
    document.querySelectorAll("[data-crs]").forEach((b) => b.onclick = () => run(b, "cr_admin_stop", { p_title: +b.dataset.crs, p_stop: b.dataset.stop === "1", p_note: nt(b.dataset.crs) }, (d) => b.dataset.stop === "1" ? "Flagged. Executive Producers emailed: " + d.emailed + "." : "Flag cleared.", b.dataset.stop === "1" ? "Tap again: this emails its Executive Producers" : "Tap again to clear it"));
  }
  function houseTab() {
    const ok = okP(), now = /* @__PURE__ */ new Date(), mo = /* @__PURE__ */ new Date();
    mo.setDate(1);
    mo.setHours(0, 0, 0, 0);
    const hs = (a) => a.reduce((s, p) => s + houseOf(p), 0), all = hs(ok), mon = hs(ok.filter((p) => new Date(p.created_at) >= mo)), gross = ok.reduce((s, p) => s + +p.amount, 0), paid = (S.POUT || []).filter((x) => x.status == "success").reduce((s, x) => s + +x.amount, 0), owe = S.T.reduce((s, t) => s + Math.max(0, owedOf(t.id)), 0);
    const per = S.T.map((t) => {
      const ps = ok.filter((p) => p.title_id == t.id);
      return { t, g: ps.reduce((s, p) => s + +p.amount, 0), h: hs(ps), pct: finOf(t.id).house_pct };
    }).filter((x) => x.g > 0).sort((a, b) => b.h - a.h);
    const mm = {};
    ok.forEach((p) => {
      const k = String(p.created_at).slice(0, 7);
      mm[k] = (mm[k] || 0) + houseOf(p);
    });
    return '<div class="panel"><div class="revg"><div class="st"><b>'.concat(gh2(all), '</b>House earnings (all time)</div><div class="st"><b>').concat(gh2(mon), '</b>This month</div><div class="st"><b>').concat(gh2(gross), '</b>Total paid by viewers</div><div class="st"><b>').concat(gh2(paid), '</b>Paid out to owners</div><div class="st"><b>').concat(gh2(owe), '</b>Still owed to owners</div></div><p style="color:var(--mute)">House earnings are the house cut of every payment. Paystack\'s own fees are taken from your Paystack balance separately.</p><div class="acts"><button class="btn ghost" id="hcsv">Download CSV</button></div></div>\n <div class="panel scroll"><h3>By film</h3>').concat(per.length ? "<table><tr><th>Film</th><th>Viewers paid</th><th>House %</th><th>House earns</th></tr>".concat(per.map((x) => "<tr><td>".concat(esc(x.t.title), "</td><td>").concat(gh2(x.g), "</td><td>").concat(x.pct, "%</td><td>").concat(gh2(x.h), "</td></tr>")).join(""), "</table>") : "<p>No payments yet.</p>", '</div>\n <div class="panel scroll"><h3>By month</h3>').concat(Object.keys(mm).length ? "<table><tr><th>Month</th><th>House earns</th></tr>".concat(Object.keys(mm).sort().reverse().map((k) => "<tr><td>".concat(esc(k), "</td><td>").concat(gh2(mm[k]), "</td></tr>")).join(""), "</table>") : "<p>No payments yet.</p>", "</div>");
  }
  function payTab() {
    const ok = okP(), now = Date.now(), mo = /* @__PURE__ */ new Date();
    mo.setDate(1);
    mo.setHours(0, 0, 0, 0);
    const tot = ok.reduce((s, p) => s + Number(p.amount), 0), mtot = ok.filter((p) => new Date(p.created_at) >= mo).reduce((s, p) => s + Number(p.amount), 0), act = new Set(ok.filter((p) => new Date(p.expires_at) > now).map((p) => p.user_id)).size;
    const per = S.T.map((t) => {
      const ps = ok.filter((p) => p.title_id == t.id);
      return { t, n: ps.length, r: ps.reduce((s, p) => s + Number(p.amount), 0) };
    }).sort((a, b) => b.r - a.r);
    return '<div class="panel"><div class="revg"><div class="st"><b>'.concat(gh2(tot), '</b>Total revenue</div><div class="st"><b>').concat(gh2(mtot), '</b>This month</div><div class="st"><b>').concat(ok.length, '</b>Payments</div><div class="st"><b>').concat(act, '</b>Viewers with active access</div></div>\n <div class="acts"><button class="btn" id="pping">Check Paystack connection</button><button class="btn ghost" data-pexp="1">Download all payments (CSV)</button></div><p id="pout" style="color:var(--mute)">').concat(S.FF ? "" : "The video protection step has not been run yet (run 1_pay_setup.sql). ", "Set the price of each film in Films \u2192 Edit.</p></div>\n ").concat(donPanel(), '\n <div class="panel scroll"><h3>Revenue by film</h3><table><tr><th>Film</th><th>Price</th><th>Plays</th><th>Payments</th><th>Revenue</th><th>Owner owed</th><th></th></tr>').concat(per.map((x) => "<tr><td>".concat(esc(x.t.title), "</td><td>").concat(esc(priceSum(x.t.id)), "</td><td>").concat(x.t.plays || 0, "</td><td>").concat(x.n, "</td><td>").concat(gh2(x.r), "</td><td>").concat(gh2(Math.max(0, owedOf(x.t.id))), '</td><td><button class="btn ghost" data-rev="').concat(x.t.id, '">Dashboard</button> <button class="btn" data-pay="').concat(x.t.id, '" ').concat(owedOf(x.t.id) >= 1 && payeeOk(x.t.id) && !openOf(x.t.id) ? "" : "disabled", ' title="').concat(payeeOk(x.t.id) ? "" : "Add payee details in Films \u2192 Edit", '">Payout</button></td></tr>')).join(""), '</table><div class="acts" style="margin-top:.6rem"><button class="btn" id="payall">Pay out all films</button><button class="btn ghost" id="pbal">Check Paystack balance</button></div><p id="pbo" style="color:var(--mute)">Payouts go from your Paystack balance to the payee saved on each film. You will be asked to confirm before any money is sent.</p></div>\n <div class="panel scroll"><h3>Payout history</h3>').concat((S.POUT || []).length ? "<table><tr><th>When</th><th>Film</th><th>To</th><th>Amount</th><th>Status</th></tr>".concat(S.POUT.slice(0, 30).map((x) => "<tr><td>".concat(esc(new Date(x.created_at).toLocaleString()), "</td><td>").concat(esc(x.title_name || ""), "</td><td>").concat(esc(x.payee_name || ""), " ").concat(esc(x.payee_hint || ""), "</td><td>").concat(gh2(x.amount), "</td><td>").concat(esc(stLabel[x.status] || x.status)).concat(x.failure ? " \xB7 " + esc(x.failure) : "", "</td></tr>")).join(""), "</table>") : "<p>No payouts yet.</p>", '</div>\n <div class="panel scroll"><h3>Latest payments</h3>').concat(ok.length ? "<table><tr><th>When</th><th>Viewer</th><th>Film</th><th>Option</th><th>Paid</th></tr>".concat(ok.slice(0, 20).map((p) => "<tr><td>".concat(esc(new Date(p.created_at).toLocaleString()), "</td><td>").concat(esc(p.email || ""), "</td><td>").concat(esc((S.T.find((t) => t.id == p.title_id) || {}).title || ""), "</td><td>").concat(esc(p.option_label || p.days + " days"), "</td><td>").concat(gh2(p.amount), "</td></tr>")).join(""), "</table>") : "<p>No payments yet.</p>", "</div>");
  }
  function bindPay() {
    bindCreators();
    document.querySelectorAll("[data-pay]").forEach((b) => b.onclick = () => confirmPayout([+b.dataset.pay], (m) => done(m)));
    const pa = $("#payall");
    if (pa) pa.onclick = () => confirmPayout(S.T.map((t) => t.id), (m) => done(m));
    const pb = $("#pbal");
    if (pb) pb.onclick = async () => {
      const o = $("#pbo");
      o.textContent = "Checking\u2026";
      const d = await payfn({ action: "balance" });
      o.textContent = d.error ? "Could not read the balance: " + d.error : "Paystack balance available: " + gh2(d.balance);
    };
    const hc = $("#hcsv");
    if (hc) hc.onclick = () => csvDown("house-earnings.csv", [["when", "film", "viewer_paid_ghs", "house_pct", "house_ghs", "owner_ghs", "reference"]].concat(okP().map((p) => [p.created_at, (S.T.find((t) => t.id == p.title_id) || {}).title, p.amount, p.house_pct != null ? p.house_pct : finOf(p.title_id).house_pct, houseOf(p).toFixed(2), ownOf(p).toFixed(2), p.reference])));
    document.querySelectorAll("[data-rev]").forEach((b) => b.onclick = () => revDash(+b.dataset.rev));
    const pp = $("#pping");
    if (pp) pp.onclick = async () => {
      const o = $("#pout");
      o.textContent = "Checking\u2026";
      const d = await payfn({ action: "ping" });
      o.textContent = d.error ? "Not working yet: " + d.error : d.key === "missing" ? "The function is running but PAYSTACK_SECRET_KEY is not set in Supabase secrets." : "Connected. Paystack " + d.key.toUpperCase() + " key found. Automatic renewals: " + (d.cron ? "switched on" : "CRON_KEY not set (renewals off)") + ".";
    };
    const px = document.querySelector("[data-pexp]");
    if (px) px.onclick = () => csvDown("payments.csv", [["when", "email", "film", "option", "amount_ghs", "channel", "starts", "ends", "reference"]].concat(okP().map((p) => [p.created_at, p.email, (S.T.find((t) => t.id == p.title_id) || {}).title, p.option_label, p.amount, p.channel, p.started_at, p.expires_at, p.reference])));
  }
  function bind() {
    bindPay();
    housesBind();
    {
      const bs = $("#budsave");
      if (bs) bs.onclick = async () => {
        bs.disabled = true;
        const rowsx = [...document.querySelectorAll("[data-bud]")].map((i) => ({ title_id: +i.dataset.bud, budget: Math.max(0, parseFloat(i.value) || 0), updated_at: (/* @__PURE__ */ new Date()).toISOString() })), r = await sb.from("film_budget").upsert(rowsx, { onConflict: "title_id" });
        done(r.error ? r.error.message : "Budgets saved.");
      };
    }
    const pcb = $("#pcheck");
    if (pcb) pcb.onclick = runPicCheck;
    const f = $("#f");
    if (f) f.onsubmit = async (e) => {
      e.preventDefault();
      const btn = f.querySelector("button:not([type=button])"), ok = f.querySelector(".ok"), v = Object.fromEntries(new FormData(f));
      if (!v.title.trim()) {
        f.__tab("about");
        f.elements.title.focus();
        return toast("Give the film a title first.", 1);
      }
      const rel = v.status === "published" || v.status === "soon" ? relAt(f) : { at: null };
      if (rel.bad) {
        f.__tab("about");
        rel.el.focus();
        relSay(f);
        return toast(rel.bad, 1);
      }
      if (rel.at) v.status = rel.at > new Date() ? "soon" : "published";
      if (f.__busy()) return toast("Your stills are still being added. Try again in a moment.", 1);
      ok.textContent = "Saving\u2026";
      btn.disabled = true;
      let r;
      v.source = v.video_file && v.video_file.size ? "upload" : "link";
      try {
        let video = (v.video_url || "").trim() || (/^mux:/.test(f.__saved || "") ? f.__saved : ""), poster = (v.poster_url || "").trim();
        if (v.source === "upload") {
          if (!v.video_file || !v.video_file.size) throw new Error("Choose a video file to upload.");
          ok.textContent = "Uploading the video. Keep this page open\u2026";
          video = await uploadPrivate(v.video_file);
        } else if (/drive\.google\.com\/drive\/folders/.test(video)) throw new Error("That is a folder link. Open the film file itself, click Share and copy that link.");
        const imgs = {};
        for (const [k, l, , , un, fn] of SLOTS) {
          let u = dimg(v[un] || "");
          const fl = v[fn];
          if (fl && fl.size) {
            ok.textContent = "Uploading " + l.toLowerCase() + "\u2026";
            u = await upload(fl, "posters");
          }
          imgs[k] = u || null;
        }
        poster = imgs.poster || "";
        let tpic = dimg(v.title_img || "");
        if (v.title_file && v.title_file.size) {
          ok.textContent = "Uploading the title picture\u2026";
          tpic = await uploadTitle(v.title_file);
        }
        const focus = {};
        SLOTS.forEach(([k]) => focus[k] = (v["fx_" + k] || "50 50").split(" ").map(Number));
        let subs = (v.subtitles_url || "").trim();
        if (v.subtitles_file && v.subtitles_file.size) {
          ok.textContent = "Uploading subtitles\u2026";
          subs = await upload(v.subtitles_file, "subs");
        }
        let trailer = (v.trailer_url || "").trim();
        if (v.trailer_file && v.trailer_file.size) {
          ok.textContent = "Uploading the trailer\u2026";
          trailer = await upload(v.trailer_file, "trailers");
        }
        let rt = S.edit && S.edit.video_url === video ? S.edit.runtime : null;
        if (v.source === "upload" && v.video_file && v.video_file.size) rt = await dur(URL.createObjectURL(v.video_file));
        else if (/\.(mp4|webm|mov|m4v)(\?|$)/i.test(video)) rt = await dur(video);
        const cr = await crewCollect(f);
        const had = S.edit && Array.isArray(S.edit.credits) ? S.edit.credits.length : 0;
        if (had && !cr.length && !confirm("This will remove all " + had + " cast and crew from the film. Is that what you want?")) throw new Error("Nothing was saved. The cast and crew are still there.");
        const dp = cr.find((x) => /^director$/i.test(x.r || ""));
        const row = { donate_on: !!v.donate_on, in_production: v.status === "making", fund_goal: v.fund_goal ? +v.fund_goal : null, ep_slots: Math.max(0, Math.min(100, +v.ep_slots || 0)), ep_price: v.ep_price ? +v.ep_price : null, trailer_url: trailer || null, allow_rate: !!v.allow_rate, allow_comment: !!v.allow_comment, runtime: rt, title: v.title.trim(), title_sub: (v.title_sub || "").trim() || null, year: v.year ? +v.year : null, genre: v.genre || null, director: dp && window.PPL[dp.pid] ? window.PPL[dp.pid].name : null, series_name: (v.series_name || "").trim() || null, episode_no: v.episode_no ? +v.episode_no : null, subtitles_url: subs || null, credits: cr, stills: JSON.parse(v.stills_json || "[]"), description: v.description || null, synopsis: (v.synopsis || "").trim() || null, behind: (v.behind || "").trim() || null, poster_url: poster || null, video_url: S.FF ? null : video || null, row_id: v.row_id ? +v.row_id : null, featured: !!v.featured, status: v.status === "making" ? "soon" : v.status || "published", title_img: tpic || null, age_rating: v.age_rating || null, hook: (v.hook || "").trim() || null, banner_pc: imgs.pc, banner_phone: imgs.phone, header_img: imgs.head, focus, publish_at: rel.at ? rel.at.toISOString() : null };
        let tid;
        if (S.edit) {
          r = await sb.from("titles").update(row).eq("id", S.edit.id);
          tid = S.edit.id;
        } else {
          r = await sb.from("titles").insert(row).select("id").single();
          tid = r.data && r.data.id;
        }
        if (!r.error && tid) {
          {
            const hq = await saveHouses(tid, v);
            if (hq) r = { error: { message: hq } };
          }
          if (S.FF) {
            const q = await sb.from("film_files").upsert({ title_id: tid, video_url: video || null }, { onConflict: "title_id" });
            if (q.error) r = q;
          }
          const q2 = await savePO(tid);
          if (q2) r = { error: { message: q2 } };
          else if (S.FINOK) {
            const old = S.FIN[tid] || {}, pct = Math.min(100, Math.max(0, parseFloat(v.fin_pct)));
            const nf = { title_id: tid, house_pct: isNaN(pct) ? 20 : pct, payee_name: (v.fin_name || "").trim() || null, payee_type: v.fin_type || "mobile_money", payee_network: v.fin_net || null, payee_account: (v.fin_acct || "").replace(/\s+/g, "") || null, payee_bank_code: (v.fin_bank || "").trim() || null, updated_at: (/* @__PURE__ */ new Date()).toISOString() };
            if (old.payee_account !== nf.payee_account || old.payee_type !== nf.payee_type || old.payee_network !== nf.payee_network || old.payee_bank_code !== nf.payee_bank_code || old.payee_name !== nf.payee_name) nf.recipient_code = null;
            const q3 = await sb.from("film_finance").upsert(nf, { onConflict: "title_id" });
            if (q3.error) r = q3;
          }
        }
      } catch (err) {
        ok.textContent = err.message || "Something went wrong.";
        btn.disabled = false;
        return;
      }
      S.edit = null;
      S.fopen = false;
      done(r.error ? r.error.message : "Saved.");
    };
    if (f) {
      let mode = "pc", tu = "";
      const tsrc = () => {
        const fl = f.elements.title_file.files[0];
        if (tu) URL.revokeObjectURL(tu);
        tu = fl ? URL.createObjectURL(fl) : "";
        return tu || dimg(f.elements.title_img.value);
      };
      const pv = () => {
        const g = (n) => f.elements[n].value, pc = mode == "pc", si = slotImg(f, pc ? "pc" : "phone"), img = si.src;
        $("#pv").innerHTML = '<div style="margin:.6rem auto;width:'.concat(pc ? "100%" : "230px", ";max-width:100%;aspect-ratio:").concat(pc ? "16/9" : "4/5", ";border-radius:10px;color:#fff;padding:1rem;display:flex;flex-direction:column;justify-content:flex-end;background:linear-gradient(100deg,#0a0809 5%,transparent 90%),").concat(img ? "url('".concat(esc(img), "') ").concat(si.pos, "/cover,") : "", 'linear-gradient(100deg,#0e0b0c,#9b2c4b)"><b style="font-size:').concat(pc ? "1.8rem" : "1.2rem", '">').concat(tsrc() ? '<img src="'.concat(esc(tsrc()), '" alt="" style="display:block;max-width:60%;max-height:90px;margin-bottom:.4rem">') : esc(g("title") || "Film title") + (g("title_sub").trim() ? '<small style="display:block;font-size:.5em;font-weight:600">' + esc(g("title_sub")) + "</small>" : ""), '</b><span style="font-size:.85rem;max-height:3.6em;overflow:hidden">').concat(esc(g("description")), '</span><span><i style="background:#fff;color:#141012;border-radius:6px;padding:.3rem .8rem;font-style:normal;font-weight:600;display:inline-block;margin-top:.5rem">Play</i></span></div>');
      };
      f.addEventListener("input", pv);
      initSlots(f, pv);
      f.querySelectorAll("[name=_pw]").forEach((b) => b.onchange = () => {
        mode = b.value;
        pv();
      });
      pv();
      formUI(f, pv);
    }
    if (f) f.querySelectorAll("[name=source]").forEach((r) => r.onchange = () => {
      const up = f.elements.source.value === "upload";
      $("#vl").style.display = up ? "none" : "";
      $("#vf").style.display = up ? "" : "none";
    });
    if (f) {
      const pa = $("#poadd");
      if (pa) pa.onclick = () => $("#po").insertAdjacentHTML("beforeend", porow({ days: 30 }));
      const pw = $("#po");
      if (pw) pw.onclick = (e) => {
        const b = e.target.closest(".pox");
        if (b) b.parentNode.remove();
      };
    }
    const shut = () => {
      if (f && f.dirty && !confirm("Close without saving? Your changes will be lost.")) return;
      S.edit = null;
      S.fopen = false;
      shell();
    };
    ["#cancel"].forEach((i) => {
      const c = $(i);
      if (c) c.onclick = shut;
    });
    const fa = $("#fadd");
    if (fa) fa.onclick = () => {
      S.ftab = "about";
      S.edit = null;
      S.fopen = true;
      shell();
      scrollTo(0, 0);
    };
    const fq = $("#fq");
    if (fq) {
      fq.value = S.fq || "";
      const ft = () => {
        S.fq = fq.value;
        const q = fq.value.trim().toLowerCase();
        document.querySelectorAll("#ft [data-q]").forEach((r) => r.style.display = !q || r.dataset.q.includes(q) ? "" : "none");
      };
      fq.oninput = ft;
      ft();
    }
    if (f) crewBind(f);
    peopleBind();
    document.querySelectorAll("[data-edit]").forEach((b) => b.onclick = () => {
      S.edit = S.T.find((t) => t.id == b.dataset.edit);
      S.ftab = "about";
      S.fopen = true;
      shell();
      scrollTo(0, 0);
    });
    document.querySelectorAll("[data-del]").forEach((b) => b.onclick = async () => {
      if (confirm("Delete this film? This cannot be undone.")) {
        const t = S.T.find((x) => x.id == b.dataset.del), paths = [t == null ? void 0 : t.video_url, t == null ? void 0 : t.poster_url].map((u) => (u || "").split("/object/public/films/")[1]).filter(Boolean).map(decodeURIComponent);
        if (paths.length) await sb.storage.from("films").remove(paths);
        if (t && /^storage:/.test(t.video_url || "")) await sb.storage.from("videos").remove([t.video_url.slice(8)]);
        await sb.from("titles").delete().eq("id", b.dataset.del);
        done("Film deleted.");
      }
    });
    const a = $("#addrow");
    if (a) a.onclick = async () => {
      const n = $("#newrow").value.trim();
      if (!n) return;
      await sb.from("rows").insert({ name: n, position: S.R.length + 1 });
      done("Row added.");
    };
    document.querySelectorAll("[data-saverow]").forEach((b) => b.onclick = async () => {
      const id = b.dataset.saverow;
      await sb.from("rows").update({ name: $('[data-rn="'.concat(id, '"]')).value.trim(), position: +$('[data-rp="'.concat(id, '"]')).value }).eq("id", id);
      done("Row saved.");
    });
    document.querySelectorAll("[data-delrow]").forEach((b) => b.onclick = async () => {
      if (confirm("Delete this row? Its films stay and move to More to watch.")) {
        await sb.from("rows").delete().eq("id", b.dataset.delrow);
        done("Row deleted.");
      }
    });
    const lf = $("#lf");
    if (lf) {
      initLook(lf);
      lf.onsubmit = async (e) => {
        e.preventDefault();
        const v = Object.fromEntries(new FormData(lf)), ok = $(".ok");
        try {
          for (const k of ["logo", "bgImage", "icon", "heroImg"]) {
            const f2 = v[k + "_file"];
            delete v[k + "_file"];
            if (f2 && f2.size) {
              ok.textContent = "Uploading\u2026";
              v[k] = await upload(f2, "brand");
            }
            if (v["rm_" + k]) v[k] = "";
            delete v["rm_" + k];
          }
        } catch (err) {
          ok.textContent = err.message || "Upload failed.";
          return;
        }
        lookVals(v);
        const r = await sb.from("settings").update({ data: __spreadValues(__spreadValues({}, S.set), v) }).eq("id", 1);
        if (!r.error) {
          S.set = __spreadValues(__spreadValues({}, S.set), v);
          applyAnim(S.set);
        }
        done(r.error ? r.error.message : "Saved. Open the site in a new tab to see the opening animation; films and trailers use it straight away.");
      };
    }
    document.querySelectorAll("[data-role]").forEach((s) => s.onchange = async () => {
      await sb.from("profiles").update({ role: s.value }).eq("id", s.dataset.role);
      done("Role updated.");
    });
    document.querySelectorAll("[data-block]").forEach((s) => s.onchange = async () => {
      await sb.from("profiles").update({ blocked: s.checked }).eq("id", s.dataset.block);
      done(s.checked ? "Account blocked." : "Account unblocked.");
    });
    const aa = $("#addadm");
    if (aa) aa.onclick = async () => {
      const em = $("#newadm").value.trim().toLowerCase();
      if (!em) return;
      const r = await sb.from("admin_emails").insert({ email: em });
      done(r.error ? r.error.message : "Admin added.");
    };
    document.querySelectorAll("[data-rmadm]").forEach((b) => b.onclick = async () => {
      if (confirm("Remove admin access for " + b.dataset.rmadm + "?")) {
        await sb.from("admin_emails").delete().eq("email", b.dataset.rmadm);
        done("Admin removed.");
      }
    });
    const sv = (f2, fn, m) => {
      const x = $(f2);
      if (x) x.onsubmit = async (e) => {
        e.preventDefault();
        const v = new FormData(x), r = await sb.from("settings").update({ data: __spreadValues(__spreadValues({}, S.set), fn(v)) }).eq("id", 1);
        done(r.error ? r.error.message : m);
      };
    };
    sv("#sf", (v) => ({ heroTr: !!v.get("herotr"), maint: !!v.get("maint"), maxp: Math.min(10, Math.max(1, +v.get("maxp") || 5)), noRate: !!v.get("norate"), noCr: !!v.get("nocr"), noLb: !!v.get("nolb"), noCom: !!v.get("nocom"), donate: !!v.get("donate"), donMin: Math.min(1e3, Math.max(1, +v.get("donmin") || 5)), verFilms: Math.min(100, Math.max(1, +v.get("verfilms") || 5)), verHouses: Math.min(100, Math.max(1, +v.get("verhouses") || 5)), houseMin: Math.min(100, Math.max(1, +v.get("housemin") || 3)), em_purchase: !!v.get("em_purchase"), em_verified: !!v.get("em_verified"), em_credit: !!v.get("em_credit"), em_profile: !!v.get("em_profile") }), "Saved.");
    {
      const el = $("#elog");
      if (el) sb.from("email_queue").select("kind,to_email,status,error,created_at").order("id", { ascending: false }).limit(12).then((r) => {
        const l = r.data || [];
        const K = { purchase: "Receipt", donation: "Donation thanks", verified: "Verified", credit: "Added to film", profile: "Profile updated" };
        el.innerHTML = "<h3>Recent emails</h3>".concat(l.length ? '<table class="tb" style="width:100%;font-size:.85rem"><tr><th align="left">When</th><th align="left">Email</th><th align="left">To</th><th align="left">Status</th></tr>'.concat(l.map((x) => "<tr><td>".concat(esc(new Date(x.created_at).toLocaleString()), "</td><td>").concat(esc(K[x.kind] || x.kind), "</td><td>").concat(esc(x.to_email), '</td><td title="').concat(esc(x.error || ""), '">').concat(x.status == "sent" ? "\u2713 sent" : x.status == "failed" ? "\u2717 failed: " + esc((x.error || "").slice(0, 60)) : x.status == "skipped" ? "skipped (switched off)" : "waiting", "</td></tr>")).join(""), "</table>") : '<p style="color:var(--mute)">No emails yet. They appear here when members buy films, get verified, are added to films or save their profile.</p>');
      });
    }
    sv("#af", (v) => ({ announce: v.get("announce") || "", announceOn: !!v.get("on") }), "Saved.");
    document.querySelectorAll("[data-exp]").forEach((b) => b.onclick = () => {
      const k = b.dataset.exp, rows2 = k == "films" ? S.T.map((t) => [t.title, t.year, t.genre, t.status, /^mux:/.test(t.video_url || "") ? "protected upload" : t.video_url]) : S.U.map((u) => [u.email, u.role, u.blocked, u.created_at]), head = k == "films" ? ["title", "year", "genre", "status", "video"] : ["email", "role", "blocked", "joined"], q = (c) => '"'.concat(String(c != null ? c : "").replace(/"/g, '""'), '"'), a2 = document.createElement("a");
      a2.href = URL.createObjectURL(new Blob([[head, ...rows2].map((r) => r.map(q).join(",")).join("\n")], { type: "text/csv" }));
      a2.download = k + ".csv";
      a2.click();
    });
  }
  document.addEventListener("change", async (e) => {
    const c = e.target.closest("[data-ra]");
    if (!c) return;
    await sb.from("rows").update({ active: c.checked }).eq("id", c.dataset.ra);
    done(c.checked ? "Row is visible again." : "Row hidden from viewers.");
  });
  function start() {
    document.body.classList.remove("dk");
    S.me = ROOT.user;
    S.tab = window.ATMAX_TAB || "home";
    S.edit = null;
    S.msg = "";
    load();
  }
  return { start };
})();
/* the dashboard stays open for hours. When a newer version of it is out, say so, because an old page can save over newer details */
(() => {
  const me = [...document.scripts].map((s) => (s.src.match(/admin\.js\?v=(\d+)/) || [])[1]).find(Boolean);
  if (!me || !window.fetch) return;
  let last = 0, shown = 0;
  const look = async () => {
    if (shown || document.hidden || Date.now() - last < 6e4) return;
    last = Date.now();
    try {
      const h = await (await fetch(location.pathname + "?n=" + last, { cache: "no-store" })).text(), v = (h.match(/admin\.js\?v=(\d+)/) || [])[1];
      if (!v || +v <= +me) return;
    } catch (e) {
      return;
    }
    shown = 1;
    const d = document.createElement("div");
    d.className = "newv";
    d.setAttribute("role", "status");
    d.innerHTML = "<span><b>The dashboard has been updated.</b> Refresh before you save anything.</span><button type=\"button\">Refresh</button>";
    d.querySelector("button").onclick = () => location.reload();
    document.body.appendChild(d);
  };
  document.addEventListener("visibilitychange", look);
  addEventListener("focus", look);
  setInterval(look, 3e5);
})();
