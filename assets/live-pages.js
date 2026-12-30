/* Person, production house and film pages are ready-made files, so Google and slow phones get them at once.
   This script then asks the database for the newest films and people and refreshes the page, so a new film or
   a new cast member shows straight away. It is made for long lists: filters, search and Show more. */
(() => {
  const M = location.pathname.match(/^\/(people|production-houses|films)\/[^/]*?-(\d+)\/?(?:index\.html)?$/), main = document.querySelector("main");
  if (!M || !main || !window.fetch) return;
  const KIND = M[1], ID = +M[2], STEP = 12;
  const URL0 = "https://xzeahvkmvrdpxcfsgwqh.supabase.co/rest/v1/", KEY = "sb_publishable_LCRngOPZzgc6E-QwT6jjZQ_hb0qqLjY";
  const get = (q, body) => fetch(URL0 + q, { method: body ? "POST" : "GET", headers: { apikey: KEY, "content-type": "application/json" }, body: body ? JSON.stringify(body) : void 0 }).then((r) => {
    if (!r.ok) throw new Error(r.status);
    return r.json();
  });
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const slug = (x) => String(x || "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "item";
  const cap = (s) => s.replace(/^./, (c) => c.toUpperCase());
  const pic = (u) => {
    const m = String(u || "").match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:[^#]*&)?id=)([\w-]+)/);
    return m ? "https://lh3.googleusercontent.com/d/" + m[1] + "=w600" : /^(https?:\/\/|\/)/.test(u || "") ? u : "";
  };
  const TICK = '<i class="vfy" role="img" title="Verified" aria-label="Verified"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="vs" d="M12.00 1.90A3.35 3.35 0 0 1 17.94 3.83A3.35 3.35 0 0 1 21.61 8.88A3.35 3.35 0 0 1 21.61 15.12A3.35 3.35 0 0 1 17.94 20.17A3.35 3.35 0 0 1 12.00 22.10A3.35 3.35 0 0 1 6.06 20.17A3.35 3.35 0 0 1 2.39 15.12A3.35 3.35 0 0 1 2.39 8.88A3.35 3.35 0 0 1 6.06 3.83A3.35 3.35 0 0 1 12.00 1.90z"/><path class="vc" d="M7.7 12.4l3 3 5.7-6.2"/></svg></i>';
  const many = (n, a, b) => n + " " + (n === 1 ? a : b), short = (r) => String(r || "").replace(/\s*\([^)]*\)\s*$/, "");
  const list = (a) => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1];
  const creds = (t) => Array.isArray(t.credits) ? t.credits.filter((c) => c && c.pid) : [];
  /* every role a person has in one film, once each */
  const partsIn = (t, id) => {
    const o = [];
    creds(t).filter((c) => +c.pid === id).forEach((c) => {
      const ex = c.bg || /^background actor/i.test(c.r || "");
      (ex ? ["Background character"] : [short(c.r), c.a ? "as " + c.a : ""]).forEach((x) => x && !o.includes(x) && o.push(x));
    });
    return o.join(", ");
  };
  const rolesIn = (t, id) => [...new Set(creds(t).filter((c) => +c.pid === id).map((c) => short(c.r)).filter(Boolean))];
  const genres = (t) => String(t.genre || "").split(/[,/|]/).map((x) => x.trim().toLowerCase()).filter(Boolean);
  const soon = (t) => t.status === "soon" && !(t.publish_at && !t.in_production && new Date(t.publish_at) <= new Date());
  const years = (t) => +t.year || 0;
  const count = (a) => {
    const m = new Map();
    a.forEach((x) => m.set(x, (m.get(x) || 0) + 1));
    return [...m].sort((x, y) => y[1] - x[1] || x[0].localeCompare(y[0]));
  };
  const flat = (a, f) => [].concat(...a.map(f));
  const card = (t, note) => {
    const h = "/films/" + slug(t.title) + "-" + t.id + "/", p = pic(t.poster_url), f = (t.focus || {}).poster;
    return '<li class="fc"><a class="fp" href="' + h + '" tabindex="-1" aria-hidden="true">' + (p ? '<img src="' + esc(p) + '" alt="" loading="lazy" decoding="async" width="200" height="300"' + (Array.isArray(f) ? ' style="object-position:' + +f[0] + "% " + +f[1] + '%"' : "") + ">" : '<span class="ph">' + esc(String(t.title).charAt(0)) + "</span>") + '</a><div class="fb"><a class="ft" href="' + h + '">' + esc(t.title) + "</a>" + (t.title_sub ? '<span class="fsub">' + esc(t.title_sub) + "</span>" : "") + "<small>" + esc([t.year, note].filter(Boolean).join(" \u00b7 ")) + "</small>" + (soon(t) ? '<span class="fsoon">' + (t.in_production ? "In the making" : "Coming soon") + "</span>" : '<a class="btn sm" href="/?film=' + t.id + '" aria-label="Watch ' + esc(t.title) + '"><svg class="ypi" viewBox="0 0 24 24" aria-hidden="true" style="width:1.05em;height:1.05em;fill:currentColor;vertical-align:-.17em;margin:0 .3em 0 -.15em"><path d="M7 4.5L20.1 12 7 19.5v-4.43L12.37 12 7 8.93z"/></svg>Watch</a>') + "</div></li>";
  };
  const face = (p, note, v) => {
    const u = pic(p.photo_url), f = p.photo_focus, w = String(p.name).trim().split(/\s+/), last = w.pop(), at = typeof f === "string" && /^[\d.]+%? [\d.]+%?$/.test(f) ? f.replace(/(\d)(?= |$)/g, "$1%") : Array.isArray(f) ? +f[0] + "% " + +f[1] + "%" : "";
    return '<li><a href="/people/' + slug(p.name) + "-" + p.id + '/">' + (u ? '<img src="' + esc(u) + '" alt="" loading="lazy" decoding="async" width="200" height="300"' + (at ? ' style="object-position:' + at + '"' : "") + ">" : '<span class="ph" aria-hidden="true">' + esc(String(p.name).charAt(0)) + "</span>") + "<span>" + esc(w.join(" ")) + (w.length ? " " : "") + '<span class="nw">' + esc(last) + (v ? TICK : "") + "</span><small>" + esc(note) + "</small></span></a></li>";
  };
  /* a section that starts with 12 and grows. tabs: [name, test]; items: { html, text } */
  function section(el, o) {
    let tab = 0, q = "", shown = STEP;
    const tools = document.createElement("div"), ul = document.createElement("ul"), more = document.createElement("button"), say = document.createElement("p");
    el.innerHTML = '<h2 class="sec"' + (o.id ? ' id="' + o.id + '"' : "") + ">" + esc(o.title) + ' <span class="nn">' + o.items.length + "</span></h2>";
    tools.className = "ltools";
    ul.className = o.cls;
    say.className = "mut lsay";
    say.setAttribute("role", "status");
    more.type = "button";
    more.className = "lmore";
    if (o.tabs && o.tabs.length > 1) {
      const g = document.createElement("div");
      g.className = "ltabs";
      g.setAttribute("role", "group");
      g.setAttribute("aria-label", o.label);
      g.innerHTML = [["All", o.items.length]].concat(o.tabs).map((t, i) => '<button type="button" aria-pressed="' + !i + '">' + esc(t[0]) + " <small>" + t[1] + "</small></button>").join("");
      [...g.children].forEach((b, i) => b.onclick = () => {
        tab = i;
        shown = STEP;
        [...g.children].forEach((x) => x.setAttribute("aria-pressed", x === b));
        draw();
      });
      tools.append(g);
    }
    if (o.items.length > STEP) {
      const i = document.createElement("input");
      i.type = "search";
      i.placeholder = o.find;
      i.setAttribute("aria-label", o.find);
      i.oninput = () => {
        q = i.value.trim().toLowerCase();
        shown = STEP;
        draw();
      };
      tools.append(i);
    }
    const draw = (from) => {
      const a = o.items.filter((x) => (!tab || x.tabs.includes(o.tabs[tab - 1][0])) && (!q || x.text.includes(q)));
      ul.innerHTML = a.slice(0, shown).map((x) => x.html).join("");
      say.textContent = a.length ? a.length > STEP ? "Showing " + Math.min(shown, a.length) + " of " + a.length : "" : "Nothing found.";
      more.hidden = a.length <= shown;
      more.textContent = "Show more";
      if (from != null) {
        const n = ul.children[from] && ul.children[from].querySelector("a:not([tabindex])");
        if (n) n.focus({ preventScroll: true });
      }
    };
    more.onclick = () => {
      const n = shown;
      shown += STEP * 2;
      draw(n);
    };
    if (tools.children.length) el.append(tools);
    el.append(ul, say, more);
    draw();
  }
  const sect = (id) => {
    let s = document.getElementById(id);
    if (!s) {
      s = document.createElement("section");
      s.className = "pn";
      s.id = id;
    }
    return s;
  };
  const filmItems = (F, note, tabs) => F.map((t) => ({ html: card(t, note(t)), text: (t.title + " " + (t.title_sub || "") + " " + (t.year || "") + " " + (t.genre || "") + " " + note(t)).toLowerCase(), tabs: tabs(t) }));
  const newest = (a) => a.sort((x, y) => years(y) - years(x) || y.id - x.id);

  async function person() {
    const [T, P, V] = await Promise.all([get("titles?select=id,title,title_sub,year,genre,status,publish_at,in_production,poster_url,focus,credits&status=neq.draft&order=id.desc"), get("people?select=id,name,photo_url,photo_focus,bio"), get("rpc/verified_people", {}).catch(() => [])]);
    const me = P.find((p) => +p.id === ID), F = newest(T.filter((t) => creds(t).some((c) => +c.pid === ID))), ver = new Set(V.map((x) => +x.id)), by = new Map(P.map((p) => [+p.id, p]));
    if (!me) return;
    const roles = count(flat(F, (t) => rolesIn(t, ID))), info = main.querySelector(".pinfo"), old = [...main.querySelectorAll("section.pn")];
    if (info) {
      const ch = info.querySelector(".chips"), st = info.querySelector(".stat"), bio = info.querySelector(".bio"), ac = info.querySelector(".acts");
      if (ch && roles.length) ch.innerHTML = roles.slice(0, 5).map((r) => "<span>" + esc(r[0]) + "</span>").join("") + (roles.length > 5 ? "<span>+" + (roles.length - 5) + " more</span>" : "");
      if (st) st.innerHTML = (/viewer rating/.test(st.innerHTML) ? st.innerHTML.replace(/\s*\u00b7[^\u00b7]*$/, "") + " \u00b7 " : "") + many(F.length, "film", "films") + " on YAABA";
      if (bio && !(me.bio || "").trim()) bio.textContent = F.length ? me.name + " is credited as " + list(roles.slice(0, 3).map((r) => r[0])) + " in " + (F.length < 4 ? list(F.map((t) => t.title)) : F.slice(0, 3).map((t) => t.title).join(", ") + " and " + (F.length - 3) + " more films") + " on YAABA." : me.name + " is part of the YAABA cast and crew.";
      const b = ac && ac.querySelector(".btn:not(.g)"), out = F.filter((t) => !soon(t));
      if (b) {
        b.href = F.length > 1 || !out.length ? "#watch" : "/?film=" + out[0].id;
        b.innerHTML = F.length > 1 || !out.length ? "See all films" : '<svg class="ypi" viewBox="0 0 24 24" aria-hidden="true" style="width:1.05em;height:1.05em;fill:currentColor;vertical-align:-.17em;margin:0 .3em 0 -.15em"><path d="M7 4.5L20.1 12 7 19.5v-4.43L12.37 12 7 8.93z"/></svg>Watch film';
        b.hidden = !F.length;
      }
    }
    const a = sect("lp-films"), w = sect("lp-people");
    old.forEach((x) => x.remove());
    if (F.length) {
      section(a, { id: "watch", title: "Films", cls: "fgrid", label: "Role", find: "Find a film", tabs: roles, items: filmItems(F, (t) => partsIn(t, ID), (t) => rolesIn(t, ID)) });
      main.append(a);
    }
    /* films from elsewhere, approved by the YAABA team */
    const O = await get("other_films?select=name,year,role,part,as_name,link&order=year.desc.nullslast,id.desc&person_id=eq." + ID).catch(() => []);
    if (O.length) {
      const o = sect("lp-other"), place = (u) => {
        let h = "";
        try {
          h = new URL(u).hostname.replace(/^www\./, "");
        } catch (e) {
        }
        const k = [[/(^|\.)netflix\.com$/, "Netflix"], [/(^|\.)primevideo\.com$|(^|\.)amazon\./, "Prime Video"], [/(^|\.)youtube\.com$|^youtu\.be$/, "YouTube"], [/(^|\.)showmax\.com$/, "Showmax"], [/(^|\.)apple\.com$/, "Apple TV"], [/(^|\.)disneyplus\.com$/, "Disney+"], [/(^|\.)vimeo\.com$/, "Vimeo"], [/(^|\.)irokotv\.com$/, "iROKOtv"]].find((x) => x[0].test(h));
        return k ? k[1] : h;
      };
      section(o, { title: "Other films", cls: "ofl", find: "Find a film", items: O.map((x) => {
        const w = [x.year, x.part === "extra" ? "" : short(x.role), x.part === "extra" ? "Background character" : x.as_name ? "as " + x.as_name : ""].filter(Boolean).join(", ");
        return { html: "<li><b>" + esc(x.name) + "</b><span>" + esc(w) + "</span>" + (/^https:\/\//i.test(x.link || "") ? '<a href="' + esc(x.link) + '" target="_blank" rel="noopener noreferrer nofollow">Watch on ' + esc(place(x.link)) + "</a>" : "") + "</li>", text: (x.name + " " + w).toLowerCase(), tabs: [] };
      }) });
      o.insertAdjacentHTML("beforeend", '<p class="mut">These films are not on YAABA. Links open another service. Something wrong? <a href="/about.html">Tell us</a>.</p>');
      main.append(o);
    }
    const mates = new Map();
    F.forEach((t) => new Set(creds(t).map((c) => +c.pid)).forEach((id) => {
      if (id !== ID && by.has(id)) mates.set(id, (mates.get(id) || []).concat(t));
    }));
    const L = [...mates].sort((x, y) => y[1].length - x[1].length || String(by.get(x[0]).name).localeCompare(by.get(y[0]).name));
    if (L.length) {
      section(w, { title: "Worked with", cls: "grid", find: "Find a person", items: L.map(([id, f]) => {
        const p = by.get(id), r = count(flat(f, (t) => rolesIn(t, id))).slice(0, 2).map((x) => x[0]).join(", ") + (f.length > 1 ? " \u00b7 " + f.length + " films together" : "");
        return { html: face(p, r, ver.has(id)), text: (p.name + " " + r).toLowerCase(), tabs: [] };
      }) });
      main.append(w);
    }
  }
  async function house() {
    const [T, X] = await Promise.all([get("titles?select=id,title,title_sub,year,genre,status,publish_at,in_production,poster_url,focus&status=neq.draft&order=id.desc"), get("title_houses?select=title_id&house_id=eq." + ID)]);
    const on = new Set(X.map((x) => +x.title_id)), F = newest(T.filter((t) => on.has(+t.id))), a = sect("lp-films");
    main.querySelectorAll("section.pn").forEach((x) => x.remove());
    if (!F.length) return;
    section(a, { id: "watch", title: "Films", cls: "fgrid", label: "Type of film", find: "Find a film", tabs: count(flat(F, (t) => genres(t).map(cap))), items: filmItems(F, (t) => genres(t).map(cap).join(", "), (t) => genres(t).map(cap)) });
    main.append(a);
  }
  async function film() {
    const [T, P, V] = await Promise.all([get("titles?select=id,title_sub,credits&id=eq." + ID), get("people?select=id,name,photo_url,photo_focus"), get("rpc/verified_people", {}).catch(() => [])]);
    if (!T[0]) return;
    const h = main.querySelector("h1");
    if (h && T[0].title_sub && !main.querySelector(".hsub")) {
      const x = document.createElement("p");
      x.className = "hsub";
      x.textContent = T[0].title_sub;
      h.after(x);
    }
    const ver = new Set(V.map((x) => +x.id)), by = new Map(P.map((p) => [+p.id, p])), ids = [...new Set(creds(T[0]).map((c) => +c.pid))].filter((i) => by.has(i));
    const old = [...main.querySelectorAll("section.pn")].find((s) => /^\s*Cast/.test((s.querySelector("h2") || {}).textContent || "")), a = sect("lp-people");
    if (!ids.length) return old && old.remove();
    section(a, { title: "Cast & crew", cls: "grid", find: "Find a person", items: ids.map((i) => ({ html: face(by.get(i), partsIn(T[0], i), ver.has(i)), text: (by.get(i).name + " " + partsIn(T[0], i)).toLowerCase(), tabs: [] })) });
    if (old) old.replaceWith(a);
    else (main.querySelector(".hero") || main.firstElementChild).after(a);
  }
  (KIND === "people" ? person : KIND === "films" ? film : house)().catch(() => {
  });
  /* the owner's button: "Edit my page" on their own page, "This is me" on a page nobody has linked yet */
  async function owner() {
    const ppl = KIND === "people", hero = main.querySelector(".phero,.hero"), name = ((main.querySelector("h1") || {}).textContent || "").replace(/\s+/g, " ").trim();
    if (KIND === "films" || !hero || !name) return;
    let my = {};
    try {
      my = JSON.parse(localStorage.getItem("yaaba_mine") || "{}") || {};
    } catch (e) {
    }
    const own = +(ppl ? my.p : my.h) || 0, to = ppl ? "/creator/" : "/house/", box = document.createElement("section");
    let t = [ppl ? "This is your page" : "This is your production house", ppl ? "Change your photo, your story and your links, and see your views." : "Change your logo, your story and your links, and see your views.", ppl ? "Edit my page" : "Edit our page", to + "#edit"];
    if (own && own !== ID) return;
    if (!own) {
      const r = await get("rpc/claimed_pages", {}).catch(() => null);
      if (!r) return;
      t = (r[ppl ? "p" : "h"] || []).map(Number).includes(ID) ? [ppl ? "Is this your page?" : "Is this your production house?", "Sign in with your own account to edit it.", "Sign in to edit", to + "#edit"] : [ppl ? "Are you " + name + "?" : "Do you represent " + name + "?", ppl ? "Link this page to your account, then change your photo, your story and your links." : "Link this page to your account, then change your logo, your story and your links.", ppl ? "This is me" : "This is our production house", to + "?claim=" + ID];
    }
    box.className = "ownr";
    box.innerHTML = "<div><h2>" + esc(t[0]) + "</h2><p>" + esc(t[1]) + '</p></div><a href="' + t[3] + '">' + esc(t[2]) + "</a>";
    if (own) hero.before(box);
    else hero.after(box);
  }
  owner().catch(() => {
  });
})();
