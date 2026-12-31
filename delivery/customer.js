"use strict";
const FRESH = { kind: "package", people: "1", ref: "", from: null, to: null, vehicle: "bike", step: 1, name: "", phone: "", item: "", landmark: "", from_note: "", cash: "", pay_by: "sender", pay_how: "cash", my_phone: "" };
async function home() {
  const D = Object.assign({}, FRESH, store.get("draft", {})), keep = () => store.set("draft", D);
  let quote = null, orders = null, map = null, asking = 0, drawn = null, live = true, free = null;
  const ride = () => D.kind === "ride";
  const sh = shell(0.6);
  $("#app").replaceChildren(sh.root);
  sh.over.style.justifyItems = "start";
  const mark = logo(), locme = meButton(() => map);
  locme.dataset.center = D.from ? "" : "1";
  const mode = modeBtn();
  sh.over.append(mark, mode, locme);
  const closest = (v) => {
    if (!free || !D.from) return null;
    const l = free.filter((x) => x.v === v).map((x) => metres(x, D.from)).filter((m) => m < 8e3).sort((a, b) => a - b);
    return l.length ? Math.max(60, l[0] * 1.35 / (v === "bike" ? 7.5 : 6.5)) : 0;
  };
  const nearLine = () => {
    if (!free) return null;
    const n = (v) => free.filter((x) => x.v === v).length, b = n("bike"), c = n("car"), w = ride() ? ["okada", "okadas"] : ["motorbike", "motorbikes"], t = [b && b + " " + w[b > 1 ? 1 : 0], c && c + " " + (c > 1 ? "cars" : "car")].filter(Boolean).join(" and ");
    return el("p", { class: "near" + (t ? "" : " none") }, el("i", {}), t ? t + " free nearby" : "No " + (ride() ? "drivers" : "riders") + " free right now. You can still request.");
  };
  const freePins = () => (free || []).map((x) => ({ key: "f" + x.v + x.lat + x.lng, lat: x.lat, lng: x.lng, vehicle: x.v, kind: "free", title: "Free " + vehName(x.v, D.kind).toLowerCase() }));
  const looks = async () => {
    try {
      const k = D.kind, l = await rpc("dl_nearby", { kind: k });
      if (k !== D.kind || !live) return;
      const s = JSON.stringify(l);
      if (s === looks.s && free) return;
      looks.s = s;
      free = l;
      if (D.step === 1) draw();
      pin(true);
    } catch (e) {
    }
  };
  const pin = (quiet) => {
    if (!map) return;
    const m = [];
    if (D.from) m.push({ key: "a", ...D.from, icon: ride() ? "user" : "package", kind: "now", title: "Pickup" });
    if (D.to) m.push({ key: "b", ...D.to, icon: "map-pin", kind: "gate", title: "Drop-off" });
    map.marks([...freePins(), ...m]);
    if (quiet) return;
    const L = quote && quote[D.vehicle] && quote[D.vehicle].path || null;
    if (L !== drawn) {
      map.line(L, [], !calm(), ROUTE.trip);
      drawn = L;
    }
    if (m.length) map.fit(L ? [...L, ...m] : m);
  };
  async function price() {
    if (!D.from || !D.to) return;
    const n = ++asking;
    quote = null;
    draw();
    pin();
    const one = (v) => drive([D.from, D.to], Date.now(), v).then((r) => ({ s: r.legs[0].s, m: r.legs[0].m, path: r.path, km: Math.round(r.legs[0].m / 100) / 10, fee: feeFor(r.legs[0].m) }));
    try {
      const [bike, car] = await Promise.all([one("bike"), one("car").catch(() => null)]);
      if (n !== asking) return;
      quote = { bike, car };
      if (!quote[D.vehicle]) D.vehicle = "bike";
    } catch (e) {
      if (n !== asking) return;
      quote = { error: e.message };
    }
    draw();
    pin();
  }
  const choose = async (k) => {
    const p = await pickPlace(k, k === "from" ? D.to : D.from);
    if (!p) return;
    if (D[k === "from" ? "to" : "from"] && metres(p, D[k === "from" ? "to" : "from"]) < 50) return toast("Pickup and drop-off are the same place.", { kind: "bad" });
    D[k] = p;
    D.ref = "";
    keep();
    if (D.from && D.to) sh.set(0.66);
    draw();
    pin();
    if (D.from && D.to) price();
    else choose(k === "from" ? "to" : "from");
  };
  const ab = () => el("div", { class: "ab" }, el("button", { type: "button", onclick: () => choose("from") }, el("i", { class: "dot a" }), el("span", { class: "grow" }, el("small", {}, ride() ? "Pick me up at" : "Pick up from"), el("b", { class: "cut" + (D.from ? "" : " ph") }, D.from ? D.from.place : ride() ? "Where are you?" : "Where is the package?"))), el("button", { type: "button", onclick: () => choose("to") }, el("i", { class: "dot b" }), el("span", { class: "grow" }, el("small", {}, ride() ? "Take me to" : "Deliver to"), el("b", { class: "cut" + (D.to ? "" : " ph") }, D.to ? D.to.place : ride() ? "Where to?" : "Where is it going?"))));
  let seen = false;
  const peek = el("div", { class: "peekbar", role: "region", "aria-label": "Your trip on the map", hidden: true }), seeBtn = () => el("button", { class: "seemap", type: "button", onclick: () => see(true) }, ic("map"), "See map");
  function see(on) {
    var _a;
    seen = on;
    if (on && document.activeElement) document.activeElement.blur();
    if (!peek.isConnected) sh.root.append(peek);
    sh.root.classList.toggle("peek", on);
    peek.hidden = !on;
    locme.hidden = !on && D.step === 2;
    if (on) peekDraw();
    pin();
    (_a = on ? peek.querySelector("button") : sh.panel.querySelector(".seemap")) == null ? void 0 : _a.focus({ preventScroll: true });
  }
  function peekDraw() {
    const q = quote && !quote.error && quote[D.vehicle];
    peek.replaceChildren(el("div", { class: "pr_" }, el("p", {}, el("i", { class: "dot a" }), el("b", { class: "cut" }, D.from.place)), el("p", {}, el("i", { class: "dot b" }), el("b", { class: "cut" }, D.to.place))), el("p", { class: "facts num" }, q ? [el("span", {}, q.km.toFixed(1) + " km"), el("span", {}, "About " + fmtT(Math.max(60, q.s))), el("b", {}, money(q.fee))] : el("span", {}, quote && quote.error ? "The route did not load. Go back to your booking to try again." : "Finding the route…")), el("button", { class: "primary big1", type: "button", onclick: () => see(false) }, "Continue booking"));
  }
  function draw(force) {
    if (!live) return;
    if (seen) {
      if (D.from && D.to) {
        const t = peek.contains(document.activeElement);
        peekDraw();
        if (t) peek.querySelector("button").focus({ preventScroll: true });
      } else see(false);
    }
    if (tab === "account" && !force && !(D.from && D.to)) return;
    if (!back.isConnected) sh.over.append(back);
    back.hidden = !(D.from && D.to);
    mode.hidden = mark.hidden = !back.hidden;
    locme.hidden = !seen && D.step === 2 && D.from && D.to;
    const at = sh.panel.scrollTop;
    (D.step === 2 && D.from && D.to ? ride() ? rideDetails : details : where_)();
    sh.panel.scrollTop = at;
  }
  let tab = "home";
  const go = (t) => {
    tab = t;
    sh.set(t === "home" ? 0.6 : 0.93);
    draw(true);
    sh.panel.scrollTop = 0;
    if (t === "activity") load();
  };
  const OPEN = (o) => !["Delivered", "Not delivered", "Cancelled"].includes(o.state);
  const card = (o) => el("a", { class: "btn card" + (OPEN(o) ? " live_" : ""), href: "#t=" + o.token }, el("span", { class: "post " + (o.state === "Delivered" ? "done" : ["Not delivered", "Cancelled"].includes(o.state) ? "failed" : "now") }, o.state === "Delivered" ? ic("check") : ["Not delivered", "Cancelled"].includes(o.state) ? ic("x") : o.kind === "ride" ? vehicleIcon(o.vehicle) : ic("package")), el("span", { class: "grow" }, el("b", { class: "cut" }, o.kind === "ride" ? "Ride to " + o.to : o.mine ? o.name ? "To " + o.name : o.to : "Coming to you"), el("span", { class: "hint cut" }, stateOf(o.state, o.kind) + (o.kind === "ride" ? ", from " + o.from : o.mine ? ", " + o.to : ""))), ic("chevron-right"));
  const nav = () => el("nav", { class: "nav", "aria-label": "Main" }, [["home", "Home", "house"], ["activity", "Activity", "list"], ["account", "Account", "user"]].map(([k, t, i]) => el("button", { type: "button", "aria-current": tab === k ? "page" : null, onclick: () => tab !== k && go(k) }, ic(i), t, k === "activity" && (orders || []).some(OPEN) && el("span", { class: "badge" }, String(orders.filter(OPEN).length)))));
  function activity() {
    const l = orders || [], a = l.filter(OPEN), b = l.filter((o) => !OPEN(o)), in_ = store.has("g2g-account");
    sh.panel.replaceChildren(el(
      "div",
      { class: "body stack", style: "align-content:start" },
      el("h1", {}, "Activity"),
      !in_ ? el("div", { class: "stack" }, el("p", {}, "Sign in to see your rides and packages."), el("button", { class: "primary", type: "button", onclick: () => needAccount("customer", "Sign in").then((m) => m && load()) }, "Sign in")) : orders === null ? el("p", { class: "row hint" }, el("span", { class: "spin" }), "Loading…") : !l.length ? el("div", { class: "stack" }, el("p", {}, "Nothing here yet. Your rides and packages will show here."), el("button", { class: "primary", type: "button", onclick: () => go("home") }, "Book a ride or send a package")) : null,
      a.length > 0 && el("div", {}, el("h2", { style: "margin-bottom:8px" }, "In progress"), a.map(card)),
      b.length > 0 && el("div", {}, el("h2", { style: "margin-bottom:8px" }, "Finished"), b.slice(0, 25).map(card))
    ), nav());
  }
  async function account() {
    const box = el("div", { class: "stack" });
    const row = (i, t, p) => el(p.href ? "a" : "button", { class: "btn", type: p.href ? null : "button", ...p }, ic(i), t, ic("chevron-right"));
    sh.panel.replaceChildren(el("div", { class: "body stack", style: "align-content:start" }, el("h1", {}, "Account"), box, store.has("g2g-account") && alerts.row(), modeRow(), el("div", { class: "links" }, ...[row("search", "Track with a link", { onclick: openLink }), row("route", "Drive with us", { href: appUrl("rider/") }), LEGAL && row("shield-check", "Privacy", { href: SITE_ + "privacy/", target: "_blank", rel: "noopener" }), LEGAL && store.has("g2g-account") && row("user", "Delete my account", { onclick: deleteAccount })].filter(Boolean))), nav());
    let me = null, err = "";
    if (store.has("g2g-account")) {
      box.replaceChildren(el("p", { class: "row hint" }, el("span", { class: "spin" }), "Loading your account…"));
      try {
        me = await signedIn("customer");
      } catch (e) {
        err = e.message;
      }
    }
    if (!box.isConnected) return;
    if (err) return box.replaceChildren(el("p", { class: "msg" }, err), el("button", { type: "button", onclick: account }, "Try again"));
    box.replaceChildren(...me ? [el("div", { class: "row nowrap" }, el("div", { class: "face" }, (me.name || "?").charAt(0).toUpperCase()), el("div", { class: "grow" }, el("b", { class: "cut" }, me.name || "No name"), el("span", { class: "hint" }, me.phone ? local0(me.phone) : ""))), el("button", { type: "button", onclick: async () => {
      await auth.out();
      location.replace(pageUrl());
      location.reload();
    } }, "Sign out")] : [el("p", {}, "Sign in to request rides and keep your trips."), el("button", { class: "primary", type: "button", onclick: () => needAccount("customer", "Sign in").then((m) => m && account()) }, "Sign in")]);
  }
  const quick = (x) => {
    if (D.from && metres(D.from, x) < 50) return toast("That is your pickup point.", { kind: "bad" });
    D.to = x;
    D.ref = "";
    keep();
    if (D.from) {
      sh.set(0.66);
      draw();
      pin();
      price();
    } else {
      draw();
      choose("from");
    }
  };
  const back = el("button", { class: "round", type: "button", "aria-label": "Back", hidden: true, onclick: () => {
    if (seen) return see(false);
    if (D.step === 2) {
      D.step = 1;
      keep();
      sh.set(0.66);
      draw();
      pin();
      return;
    }
    D.to = null;
    quote = null;
    asking++;
    keep();
    sh.set(0.6);
    draw();
    map && map.line(null, []);
    drawn = null;
    pin();
  } }, ic("arrow-left"));
  function where_() {
    const both = D.from && D.to, q = quote && !quote.error && quote[D.vehicle], open = (orders || []).filter(OPEN);
    if (!both && tab !== "home") return tab === "activity" ? activity() : account();
    if (both) {
      const opts = ride() ? [["bike", "Okada", "1 person"], ["car", "Car", "Up to 4 people"]] : [["bike", "Motorbike", "Fits a backpack"], ["car", "Car", "Bigger or fragile"]];
      return sh.panel.replaceChildren(
        el(
          "div",
          { class: "body stack", style: "align-content:start" },
          ab(),
          quote ? quote.error ? el("p", { class: "msg bad" }, quote.error, el("br"), el("button", { class: "quiet", type: "button", onclick: price }, "Try again")) : el("div", { class: "rides", role: "radiogroup", "aria-label": "Vehicle" }, opts.filter((v) => quote[v[0]]).map(([v, t, h]) => el("button", { type: "button", role: "radio", "aria-checked": String(D.vehicle === v), class: "ride", onclick: () => {
            D.vehicle = v;
            keep();
            draw();
            pin();
          } }, art(v), el("span", {}, el("b", { class: "nm_" }, t), el("span", { class: "hint" }, h), el("span", { class: "hint" }, closest(v) == null ? "" : closest(v) ? fmtT(closest(v)) + " away" : "None free now")), el("b", { class: "disp num" }, money(quote[v].fee))))) : el("div", { class: "rides" }, el("div", { class: "ride wait" }), el("div", { class: "ride wait" })),
          el("div", { class: "facts num" }, el("span", { class: "grow" }, q ? q.km.toFixed(1) + " km, about " + fmtT(Math.max(60, q.s)) : ""), seeBtn())
        ),
        el("div", { class: "foot" }, el("button", { class: "primary big1", type: "button", disabled: !q, onclick: () => {
          D.step = 2;
          keep();
          sh.set(0.93);
          draw();
          sh.panel.scrollTop = 0;
        } }, q ? "Continue with " + (D.vehicle === "car" ? "car" : ride() ? "okada" : "motorbike") : el("span", { class: "spin" })))
      );
    }
    const rec = recents().filter((x) => !D.from || metres(x, D.from) > 50).slice(0, 3);
    sh.panel.replaceChildren(el(
      "div",
      { class: "body stack", style: "align-content:start" },
      el("div", { class: "tabs", role: "group", "aria-label": "What do you need" }, [["ride", "Ride"], ["package", "Package"]].map(([k, t]) => el("button", { type: "button", "aria-pressed": String(D.kind === k), onclick: () => {
        if (D.kind === k) return;
        D.kind = k;
        free = null;
        looks.s = "";
        keep();
        draw();
        pin(true);
        looks();
      } }, t))),
      open.length > 0 && el("div", {}, open.map(card)),
      ab(),
      nearLine(),
      rec.length > 0 && el("div", { class: "recent" }, el("h2", {}, "Recent places"), rec.map((x) => el("button", { class: "hit", type: "button", onclick: () => quick(x) }, el("span", { class: "hi" }, ic("clock")), el("span", { class: "grow" }, el("b", { class: "cut" }, x.place), el("span", { class: "hint cut" }, (areaOf(x) || {}).name)))))
    ), nav());
  }
  function rideDetails() {
    const q = quote && !quote.error && quote[D.vehicle], msg = el("div", { "aria-live": "polite" }), fee = q ? q.fee : 0, name = vehName(D.vehicle, "ride"), label = "Request " + name.toLowerCase() + ", " + money(fee);
    const f = (k, t, p = {}, hint) => {
      var _a;
      return el("label", {}, t, el("input", { value: (_a = D[k]) != null ? _a : "", ...p, oninput: (e) => {
        D[k] = e.target.value;
        keep();
      } }), hint && el("span", { class: "hint" }, hint));
    };
    const go2 = el("button", { class: "primary big1", type: "button", disabled: !q }, q ? label : el("span", { class: "spin" }));
    go2.onclick = async () => {
      const bad = (t) => msg.replaceChildren(el("p", { class: "msg" }, t));
      if (phoneIntl(D.my_phone).length < 11) return bad("Check your phone number.");
      go2.disabled = true;
      auth.then = "order";
      const me = await needAccount("customer", "Sign in to request a ride");
      auth.then = "";
      if (!me) {
        go2.disabled = false;
        return;
      }
      go2.replaceChildren(el("span", { class: "spin" }), "Requesting…");
      if (!D.ref) {
        D.ref = crypto.randomUUID();
        keep();
      }
      try {
        const r = await rpc("dl_order", { p: { ref: D.ref, kind: "ride", people: D.people, from: D.from, to: D.to, km: q.km, vehicle: D.vehicle, my_phone: phoneIntl(D.my_phone), from_note: D.from_note.trim(), pay_how: D.pay_how } }, true);
        live = false;
        store.set("draft", { my_phone: D.my_phone, kind: "ride" });
        history.pushState(null, "", pageUrl() + "#t=" + r.token);
        track(r.token);
      } catch (e) {
        bad(e.message);
        go2.disabled = false;
        go2.textContent = label;
      }
    };
    sh.panel.replaceChildren(el(
      "div",
      { class: "body stack", style: "align-content:start" },
      el("h1", {}, "Confirm your ride"),
      el("p", { class: "trip" }, art(D.vehicle, "sm"), el("span", { class: "cut grow" }, D.from.place + " to " + D.to.place), seeBtn()),
      D.vehicle === "car" && el("h2", {}, "How many people?"),
      D.vehicle === "car" && el("div", { class: "chipsrow" }, ["1", "2", "3", "4"].map((n) => el("button", { type: "button", "aria-pressed": String(D.people === n), onclick: () => {
        D.people = n;
        keep();
        draw();
      } }, n))),
      el("h2", {}, "How will you pay?"),
      howSeg(D.pay_how, "Cash or MoMo", (v) => {
        D.pay_how = v;
        keep();
        draw();
      }),
      el("p", { class: "hint num" }, "You pay the driver " + money(fee) + " " + byHow(D.pay_how) + " at the end of the trip."),
      f("my_phone", "Your phone", { type: "tel", autocomplete: "tel" }, "The driver calls this at the pickup."),
      f("from_note", "Where will the driver find you?", { placeholder: "In front of the pharmacy, red shirt" }),
      D.vehicle === "bike" && el("p", { class: "msg" }, "Okada carries one person. Wear the helmet the rider gives you, and do not ride without one."),
      msg
    ), el("div", { class: "foot" }, go2));
  }
  function details() {
    const q = quote && !quote.error && quote[D.vehicle], msg = el("div", { "aria-live": "polite" }), fee = q ? q.fee : 0;
    const f = (k, label, p = {}, tag = "input", hint) => {
      var _a;
      return el("label", {}, label, el(tag, { value: (_a = D[k]) != null ? _a : "", ...p, oninput: (e) => {
        D[k] = e.target.value;
        keep();
        if (k === "cash" || k === "name") sums();
      } }), hint && el("span", { class: "hint" }, hint));
    };
    const pay = el("div", { class: "seg", role: "group", "aria-label": "Who pays for delivery" }, [["sender", "I pay"], ["recipient", "They pay"]].map(([v, t]) => el("button", { type: "button", "aria-pressed": String(D.pay_by === v), onclick: () => {
      D.pay_by = v;
      keep();
      draw();
    } }, t))), sum = el("p", { class: "hint num" });
    const sums = () => {
      const c = +D.cash || 0, n = D.name || "the recipient";
      const h = byHow(D.pay_how);
      sum.textContent = D.pay_by === "sender" ? "You pay the rider " + money(fee) + " " + h + " at pickup." + (c ? " The rider collects " + money(c) + " from " + n + "." : "") : n.charAt(0).toUpperCase() + n.slice(1) + " pays the rider " + money(fee + c) + " " + h + " at the door.";
    };
    const kinds = ["Food", "Documents", "Clothes", "Electronics", "Other"], item = el("input", { value: D.item, placeholder: "What is inside?", "aria-label": "What is inside", oninput: (e) => {
      D.item = e.target.value;
      keep();
    } });
    const go2 = el("button", { class: "primary big1", type: "button", disabled: !q }, q ? "Request rider, " + money(fee) : el("span", { class: "spin" }));
    go2.onclick = async () => {
      const bad = (t) => msg.replaceChildren(el("p", { class: "msg" }, t));
      if (!D.name.trim()) return bad("Add the recipient's name.");
      if (phoneIntl(D.phone).length < 11) return bad("Check the recipient's phone number.");
      if (!D.item.trim()) return bad("Say what is inside, so the rider knows how to carry it.");
      if (phoneIntl(D.my_phone).length < 11) return bad("Check your phone number.");
      go2.disabled = true;
      auth.then = "order";
      const me = await needAccount("customer", "Sign in to request a rider");
      auth.then = "";
      if (!me) {
        go2.disabled = false;
        return;
      }
      go2.replaceChildren(el("span", { class: "spin" }), "Requesting…");
      if (!D.ref) {
        D.ref = crypto.randomUUID();
        keep();
      }
      try {
        const r = await rpc("dl_order", { p: { ref: D.ref, from: D.from, to: D.to, km: q.km, vehicle: D.vehicle, name: D.name.trim(), phone: phoneIntl(D.phone), my_phone: phoneIntl(D.my_phone), item: D.item.trim(), landmark: D.landmark.trim(), from_note: D.from_note.trim(), cash: D.cash === "" ? null : D.cash, pay_by: D.pay_by, pay_how: D.pay_how } }, true);
        live = false;
        store.set("draft", { my_phone: D.my_phone, kind: "package" });
        history.pushState(null, "", pageUrl() + "#t=" + r.token);
        track(r.token);
      } catch (e) {
        bad(e.message);
        go2.disabled = false;
        go2.textContent = "Request rider, " + money(fee);
      }
    };
    sums();
    sh.panel.replaceChildren(el(
      "div",
      { class: "body stack", style: "align-content:start" },
      el("h1", {}, "Package details"),
      el("p", { class: "trip" }, art(D.vehicle, "sm"), el("span", { class: "cut grow" }, D.from.place + " to " + D.to.place), seeBtn()),
      el("h2", {}, "Who receives it?"),
      el("div", { class: "two" }, f("name", "Name", { autocomplete: "off" }), f("phone", "Phone", { type: "tel", autocomplete: "off" })),
      f("landmark", "What will the rider see there?", { placeholder: "Blue gate, opposite the pharmacy" }),
      el("h2", {}, "What is it?"),
      el("div", { class: "chipsrow" }, kinds.map((k) => el("button", { type: "button", "aria-pressed": String(D.item === k), onclick: () => {
        D.item = k === "Other" ? "" : k;
        keep();
        draw();
        if (k === "Other") sh.panel.querySelector("[aria-label='What is inside']").focus();
      } }, k))),
      item,
      el("h2", {}, "Who pays for delivery?"),
      pay,
      el("h2", {}, D.pay_by === "sender" ? "How will you pay?" : "How will they pay?"),
      howSeg(D.pay_how, "Cash or MoMo", (v) => {
        D.pay_how = v;
        keep();
        draw();
      }),
      sum,
      el("details", { open: !!D.cash || !!D.from_note }, el("summary", {}, "More options"), el("div", { class: "stack", style: "padding-top:8px" }, f("cash", "Collect money for the item (GH₵)", { type: "number", min: "0", step: "0.01", inputMode: "decimal" }, "input", "Leave empty if it is already paid for."), f("from_note", "Note for pickup", { placeholder: "Ask for Kojo at the front desk" }))),
      f("my_phone", "Your phone", { type: "tel", autocomplete: "tel" }, "input", "The rider calls this at pickup."),
      msg
    ), el("div", { class: "foot" }, go2));
  }
  function openLink() {
    const i = el("input", { placeholder: "Paste the link or the whole message", "aria-label": "Tracking link" }), m = el("div");
    const d = openDialog("Track a package", el("div", { class: "db stack" }, i, m), el("div", { class: "foot" }, el("button", { class: "primary", type: "button", onclick: () => {
      const t = i.value.match(/#t=(\w{32})(?!\w)/);
      if (!t) return m.replaceChildren(el("p", { class: "msg" }, "That is not a complete tracking link. Copy the whole message you were sent."));
      location.hash = "t=" + t[1];
    } }, "Open")));
  }
  const load = async () => {
    if (!live || !store.has("g2g-account")) return;
    try {
      const o = await rpc("dl_orders", {}, true);
      const k = JSON.stringify(o);
      if (k !== load.k) {
        load.k = k;
        orders = o;
        if (D.step === 1 && !(D.from && D.to)) draw();
      }
      if (!D.my_phone) {
        const me = (await rpc("dl_me", {}, true)).me;
        if (me && me.phone) {
          D.my_phone = "0" + me.phone.replace(/^233/, "");
          keep();
        }
      }
    } catch (e) {
      if (orders === null) {
        orders = [];
        draw();
      }
    }
  };
  if (D.from && D.to) sh.set(D.step === 2 ? 0.93 : 0.66);
  draw();
  const P = poll(async () => {
    if (!live || !sh.root.isConnected) return P.end();
    looks();
    await load();
  }, 12e3);
  map = await makeMap(sh.host, { center: D.from || GH });
  map.pad = sh.pad;
  if (!D.from || !D.to) map.areas();
  if (D.from && D.to) price();
  else if (D.from || D.to) pin();
  else map.focus(HERE && areaOf(HERE) ? HERE : GH, 14);
  placesReady().catch(() => {
  });
}
async function track(token) {
  const box = inbox();
  let data = null, sig = "", first = true, off = false, map = null, talk = null, readTo = 0, prev = null, near = false, had = "";
  const load = el("main", { class: "home" }, el("p", { class: "row hint" }, el("span", { class: "spin" }), "Finding the package…"));
  $("#app").replaceChildren(load);
  const call = (f, a) => rpc(f, a, store.has("g2g-account")).catch((e) => {
    if (e.signin) return rpc(f, a);
    throw e;
  });
  const sh = shell(0.56), hero = el("div", { class: "hero" }), rest = el("div", { class: "stack", style: "padding-top:20px" });
  sh.panel.append(el("div", { class: "body", style: "padding-top:0" }, hero, rest));
  sh.over.style.justifyItems = "start";
  sh.root.classList.add("trk");
  sh.over.append(el("button", { class: "round", type: "button", "aria-label": "Back to home", onclick: () => {
    location.href = pageUrl();
  } }, ic("arrow-left")), meButton(() => map));
  const who = () => data.rider || "The rider", me = () => data.mine, to = () => data.stop.name || "the recipient", stage = () => {
    const s = data.stop;
    return s.status === "done" ? 4 : s.status === "arrived" ? 3 : s.status === "searching" ? 0 : s.picked ? 2 : 1;
  };
  const R = () => data.kind === "ride", D_ = () => data.stop.place || "your stop";
  const say = (v) => call("dl_customer_act", { token, act: "say", d: { body: v } }).then(() => P.now()).catch((e) => toast(e.message, { kind: "bad" }));
  const problem = () => {
    const t = el("textarea", { placeholder: "Tell us what happened" }), m = el("div");
    const send = async (v) => {
      try {
        await call("dl_customer_act", { token, act: "problem", d: { body: v } });
        d.close();
        popup({ icon: "shield-check", title: "We have your report", text: "The office can see this chat" + (R() ? "" : ", both photos") + " and the rider's record. They will reply in the chat." + (R() ? " In danger, call 112 now." : "") });
        P.now();
      } catch (e) {
        m.replaceChildren(el("p", { class: "msg bad" }, e.message));
      }
    };
    const d = openDialog("Report a problem", el("div", { class: "db stack" }, (R() ? ["I do not feel safe", "The driver or vehicle is not the one shown", "No helmet was given", "The amount asked is wrong"] : ["The package did not arrive", "Something is missing or damaged", "The amount asked is wrong"]).map((r) => el("button", { type: "button", onclick: () => send(r) }, r)), el("label", {}, "Something else", t), m), el("div", { class: "foot" }, el("button", { class: "primary", type: "button", onclick: () => send(t.value) }, "Send report")));
  };
  const cancel = () => {
    const t = el("input", { placeholder: "Something else", "aria-label": "Another reason", maxLength: 80 }), m = el("div"), early = !data.rider;
    const l = early ? ["It is taking too long", "I changed my mind", "Wrong pickup or destination", "I found another way"] : R() ? ["The driver is taking too long", "The driver asked me to cancel", "The driver is going the wrong way", "I changed my plans", "Wrong pickup or destination"] : ["The rider is taking too long", "The rider asked me to cancel", "The package is not ready", "Wrong pickup or drop-off", "I changed my mind"];
    const send = async (v) => {
      v = v.trim();
      if (!v) return m.replaceChildren(el("p", { class: "msg" }, "Choose or type a reason."));
      try {
        await rpc("dl_customer_act", { token, act: "cancel", d: { body: v } }, true);
        d.close();
        P.now();
      } catch (e) {
        m.replaceChildren(el("p", { class: "msg bad" }, e.message));
      }
    };
    const d = openDialog(R() ? "Cancel this ride?" : "Cancel this delivery?", el("div", { class: "db stack" }, el("p", { class: "hint" }, (data.rider ? who() + " will see your reason. " : "") + "You do not pay anything."), el("div", { class: "links" }, l.map((x) => el("button", { class: "btn", type: "button", onclick: () => send(x) }, x, ic("chevron-right")))), t, m), el("div", { class: "foot" }, el("button", { type: "button", onclick: () => d.close() }, R() ? "Keep my ride" : "Keep it"), el("button", { class: "primary", type: "button", onclick: () => send(t.value) }, "Send reason")));
  };
  const act_ = (act, d) => rpc("dl_customer_act", { token, act, d: d || {} }, true).then(() => P.now()).catch((e) => toast(e.message, { kind: "bad" }));
  async function addStop() {
    const s = data.stop, x = await pickPlace("stop", s);
    if (!x) return;
    const wait = toast("Working out the price…", { ms: 15e3 });
    let k;
    try {
      const base = data.pos && s.picked ? data.pos : s.from, left = (s.via || []).filter((v) => !v.out), sum = (r) => r.legs.reduce((a2, l) => a2 + l.m, 0);
      const [a, b] = await Promise.all([drive([base, ...left, s], Date.now(), data.vehicle), drive([base, ...left, x, s], Date.now(), data.vehicle)]);
      k = Math.round((+s.km + Math.max(0, sum(b) - sum(a)) / 1e3) * 10) / 10;
    } catch (e) {
      wait && wait();
      return toast("The road service did not answer. Try again.", { kind: "bad" });
    }
    wait && wait();
    const now = data.stop, fee = +now.fee + feeFor(k * 1e3) - feeFor(now.km * 1e3);
    popup({ title: "Add this stop?", body: el("div", { class: "stack" }, el("div", { class: "route" }, el("p", {}, el("i", { class: "dot v" }), el("span", {}, x.place))), el("p", {}, el("span", { class: "disp num", style: "font-size:26px" }, money(fee)), el("span", { class: "hint" }, " instead of " + money(+now.fee))), el("p", { class: "hint" }, who() + " must agree first." + (RULES.wait_rate > 0 ? " Waiting at the stop is free for " + RULES.wait_free + " minutes, then " + money(RULES.wait_rate) + " a minute." : ""))), actions: [{ label: "Ask " + who(), primary: true, on: () => act_("askstop", { lat: x.lat, lng: x.lng, place: x.place, km: k }) }, { label: "No, go back", quiet: true }] });
  }
  const endTrip = () => popup({ title: "End the trip here?", text: "You still pay the full " + money(toPay(data.stop)) + ", the same as going to " + D_() + ". " + who() + " stops where it is safe.", actions: [{ label: "End trip, pay " + money(toPay(data.stop)), primary: true, on: () => act_("end") }, { label: "Keep going", quiet: true }] });
  const asks = () => {
    const s = data.stop;
    if (!R() || !me() || !["waiting", "next"].includes(s.status) || !data.rider) return [];
    const i = viaAt(s), v = i >= 0 ? s.via[i] : null;
    return [
      s.end_ask === "driver" && el("div", { class: "askbox" }, el("b", {}, who() + " asks to end the trip here"), el("p", {}, "You pay " + money(toPay(s)) + ", the same price. Agree only if you want to get down here."), el("div", { class: "row fill" }, el("button", { type: "button", onclick: () => act_("endno") }, "No, continue"), el("button", { class: "primary", type: "button", onclick: () => act_("endyes") }, "I agree"))),
      s.end_ask === "passenger" && el("div", { class: "askbox" }, el("b", {}, "Ending the trip here"), el("p", {}, who() + " has been told and will stop where it is safe. You pay " + money(toPay(s)) + "."), el("button", { type: "button", onclick: () => act_("unend") }, "Continue the trip instead")),
      s.ask && el("div", { class: "askbox" }, el("b", {}, "Waiting for " + who() + " to agree"), el("p", {}, "Stop at " + s.ask.place + ", new price " + money(s.ask.fee)), el("button", { type: "button", onclick: () => act_("unask") }, "Take it back")),
      v && v.at && s.picked && waitBox(v.at, v.m <= 150),
      s.at_pickup && !s.picked && waitBox(s.at_pickup, s.pick_m <= 150),
      !s.end_ask && !s.ask && el("div", { class: "row fill" }, (s.via || []).length < 3 && el("button", { type: "button", onclick: addStop }, "Add a stop"), s.picked && el("button", { type: "button", onclick: endTrip }, "End trip here")),
      v && !v.at && s.picked && !s.end_ask && el("button", { class: "quiet", type: "button", style: "justify-self:start", onclick: () => popup({ title: "Skip this stop?", text: "The price stays " + money(toPay(s)) + ".", actions: [{ label: "Skip " + v.place, primary: true, on: () => act_("skip") }, { label: "Keep the stop", quiet: true }] }) }, "Skip the stop at " + v.place)
    ];
  };
  const ringer = (act, a) => call("dl_call", { token, who: "customer", act, ...a }), dial = () => callMenu(who(), data.rider_phone, () => makeCall({ api: ringer, name: who(), phone: data.rider_phone }));
  function openChat() {
    const v = chatView({ me: "customer", quick: R() ? ["I am at the pickup", "I am coming out now", "Please call me"] : me() ? ["I am ready at the pickup", "Please call me", "Please handle it with care"] : ["I am coming out now", "Please call me", "Give it to the security", "I am not home yet"], send: async (t) => {
      await call("dl_customer_act", { token, act: "say", d: { body: t } });
      await P.now();
    } });
    const d = openDialog("Chat with " + (data.rider || "the rider"), el("div", { class: "db" }, v.node), "", "talk");
    chatHead(d, who(), vehName(data.vehicle, data.kind) + (data.plate ? ", " + data.plate : ""), data.rider_phone && dial);
    talk = v;
    d.addEventListener("close", () => {
      talk = null;
      sig = "";
      draw();
    });
    read();
    sig = "";
    draw();
  }
  const read = () => {
    if (!talk) return;
    const l = box.of();
    talk.set(l, data.stop.seen_rider);
    if (l.length) readTo = l[l.length - 1].id;
  };
  const due = () => {
    const s = data.stop;
    return R() ? me() ? { end: "door", amt: toPay(s) } : null : me() ? atPick(s) > 0 ? { end: "pickup", amt: atPick(s) } : null : toPay(s) > 0 ? { end: "door", amt: toPay(s) } : null;
  };
  const payCard = () => {
    const s = data.stop, u = due();
    if (!u) return null;
    const p = paidOf(s, u.end), h = howOf(s, u.end);
    if (p) return el("p", { class: "msg ok" }, "You paid " + money(+p.amt) + " " + byHow(p.how) + ". " + who() + " confirmed it at " + clock(p.at) + ".");
    if (["done", "failed", "cancelled"].includes(s.status)) return null;
    const now = u.end === "door" ? s.status === "arrived" : !!s.at_pickup && s.status === "next";
    return el(
      "div",
      { class: "paybox" },
      el("h2", {}, "Pay " + money(u.amt) + (R() ? " at the end" : u.end === "pickup" ? " at pickup" : " at the door")),
      howSeg(h, "Cash or MoMo", (v) => call("dl_customer_act", { token, act: "how", d: { end: u.end, how: v } }).then(() => P.now()).catch((e) => toast(e.message, { kind: "bad" }))),
      h === "momo" ? now ? data.momo ? el("div", { class: "stack" }, momoCard(data.momo), el("button", { type: "button", onclick: (e) => {
        const b = e.currentTarget;
        navigator.clipboard.writeText(local0(data.momo.no)).then(() => {
          b.textContent = "Copied";
        }).catch(() => {
        });
      } }, "Copy number")) : el("p", { class: "hint" }, "Ask " + who() + " for their MoMo number.") : el("p", { class: "hint" }, R() ? "The driver's MoMo number shows here when you arrive. Do not send money before that." : "The rider's MoMo number shows here when they are with you. Do not send money before that.") : el("p", { class: "hint" }, now ? "Give the money to " + who() + "." : R() ? "Have the money ready when you arrive." : "Have the money ready when the rider comes.")
    );
  };
  let framed = null;
  const up = () => {
    sh.set(0.62);
    sh.panel.scrollTop = 0;
    if (map && framed) map.fit(framed);
  };
  const idCard = () => {
    var _a, _b;
    return el("div", { class: "idcard" }, el("div", { class: "row nowrap", style: "width:100%" }, faceOf(token, data.proof, data.rider, "big"), el("div", { class: "grow" }, el("b", {}, ((_a = data.proof) == null ? void 0 : _a.face) ? "Get in only if the face and plate match" : "Get in only if the plate matches"), el("span", { style: "display:block" }, data.rider), el("span", { class: "hint", style: "display:block" }, data.look || vehName(data.vehicle, data.kind)), checked_(data.proof)), !((_b = data.proof) == null ? void 0 : _b.face) && art(data.vehicle)), plate_(data.plate, true), data.stop.code && startBox());
  };
  const startBox = () => el("div", { class: "codebox", style: "width:100%" }, el("span", { style: "text-align:left" }, el("b", {}, "Start code"), el("br"), el("span", { class: "hint" }, "Tell " + who() + " this when you are with them.")), el("span", { class: "disp num" }, data.stop.code));
  async function shareTrip() {
    const m = el("div", { class: "stack" }, el("p", { class: "row hint" }, el("span", { class: "spin" }), "Making the link…")), d = openDialog("Share my trip", el("div", { class: "db stack" }, el("p", {}, "Anyone with this link can follow your trip live. They see the driver's first name and photo, the vehicle, the plate, the route and where you are."), el("p", { class: "hint" }, "They cannot see your chat, phone numbers or price. Live tracking stops when the trip ends."), m));
    try {
      const r = await rpc("dl_share", { token, turn: true }, true), url = webUrl() + "#s=" + r.share, words = "I am taking " + (data.vehicle === "car" ? "a car" : "an okada") + " to " + D_() + (data.plate ? ", plate " + data.plate : "") + ". Follow my trip live: ", copy = el("button", { type: "button", onclick: () => navigator.clipboard.writeText(url).then(() => {
        copy.textContent = "Copied";
      }).catch(() => {
        m.append(el("input", { value: url, readOnly: true, "aria-label": "Trip link" }));
      }) }, "Copy the link");
      m.replaceChildren(...[el("a", { class: "btn primary big1", target: "_blank", rel: "noopener", href: "https://wa.me/?text=" + encodeURIComponent(words + url) }, ic("message-circle"), "Send on WhatsApp"), el("div", { class: "row fill" }, copy, navigator.share && el("button", { type: "button", onclick: () => navigator.share({ text: words, url }).catch(() => {
      }) }, "More apps")), el("button", { class: "quiet danger", type: "button", onclick: () => rpc("dl_share", { token, turn: false }, true).then(() => {
        d.close();
        toast("The link no longer works", { icon: "shield-check" });
        P.now();
      }).catch((e) => toast(e.message, { kind: "bad" })) }, "Stop sharing")]);
      P.now();
    } catch (e) {
      m.replaceChildren(el("p", { class: "msg bad" }, e.message));
    }
  }
  const codeBox = () => el("div", { class: "codebox", style: "width:100%" }, el("span", { style: "text-align:left" }, el("b", {}, me() ? "Delivery code" : "Your code"), el("br"), el("span", { class: "hint" }, me() ? to() + " gives this to the rider when the package arrives." : "Give it only when you have the package.")), el("span", { class: "disp num" }, data.stop.code));
  const link = () => webUrl() + "#t=" + token, share = () => waLink(data.stop.phone, "Hello " + to() + ", I am sending you a package" + (data.stop.item ? " (" + data.stop.item + ")" : "") + ". Track it here: " + link() + " " + (toPay(data.stop) > 0 ? "Please have " + money(toPay(data.stop)) + " ready, cash or MoMo. " : "") + "Give the rider the code on that page only when you have the package.");
  function moments(fresh) {
    const s = data.stop, p = data.pos, g = stage(), o = prev;
    const pd = !!(due() && paidOf(s, due().end));
    prev = { via: (s.via || []).length, ask: s.ask && s.ask.n, end: s.end_ask, pd, g, st: s.status, d: s.dispute, ap: !!s.at_pickup, r: data.rider };
    const m = p ? metres(p, s) : 1e9;
    if (R()) {
      if (o) {
        const n = data.plate ? " Plate " + data.plate + "." : "";
        if (s.status === "failed" && o.st !== "failed") return popup({ icon: "triangle-alert", kind: "bad", buzz: 1, title: "Trip stopped", text: (s.reason || "No reason given") + ".", actions: me() ? [{ label: "Report a problem", primary: true, on: problem }, { label: "Close", quiet: true }] : void 0 });
        if (g === 0 && o.g > 0) toast("The driver cancelled" + (s.reason ? ": " + s.reason : "") + ". Finding another one.", { icon: "search", ms: 7e3 });
        if (!me()) return;
        if (g > 0 && o.g === 0 && s.status !== "cancelled") {
          note(who() + " is coming." + n, { icon: "navigation" });
          up();
        }
        if (s.at_pickup && !o.ap && g === 1) {
          note(who() + " is at the pickup." + n, { icon: "map-pin", ms: 9e3 });
          up();
        }
        if (g === 2 && o.g < 2) {
          note("Your trip has started", { icon: "navigation" });
          up();
        }
        if (s.end_ask === "driver" && o.end !== "driver") {
          popup({ title: who() + " asks to end the trip here", buzz: 1, text: "You pay " + money(toPay(s)) + ", the same price. Agree only if you want to get down here.", actions: [{ label: "I agree, end trip", primary: true, on: () => act_("endyes") }, { label: "No, continue", on: () => act_("endno") }] });
          up();
        }
        if (o.ask && !s.ask && g < 3 && s.end_ask !== "passenger") {
          if ((s.via || []).length > o.via) note(who() + " agreed to the stop. The price is now " + money(+s.fee), { icon: "check" });
          else if (fresh.some((x) => /did not agree to the stop/.test(x.b))) note(who() + " cannot make that stop", { icon: "x" });
          legB = null;
          legA = null;
        }
        if (g === 3 && o.g < 3) {
          note("You have arrived" + (pd ? "" : ". Pay " + money(toPay(s))), { icon: "map-pin" });
          up();
        }
        if (pd && !o.pd && g < 4) toast(who() + " confirmed your payment", { kind: "ok", icon: "check" });
        if (g === 4 && o.g < 4) {
          note("Trip finished. Check that you have all your things.", { icon: "check" });
          up();
        }
        if (s.dispute === "settled" && o.d === "open") note("The office settled your problem", { icon: "shield-check", act: { label: "Read", on: openChat } });
        if (!talk) for (const x of fresh.filter((x2) => x2.k === "msg" && x2.w !== "customer").slice(-1)) toast(WHO[x.w] + ": " + x.b, { icon: "message-circle", act: { label: "Reply", on: openChat } });
      }
      return;
    }
    if (o) {
      if (s.status === "failed" && o.st !== "failed") return popup({ icon: "triangle-alert", kind: "bad", buzz: 1, title: "Not delivered", text: (s.reason || "No reason given") + ". The rider brings it back to the pickup point.", actions: [{ label: "Open chat", primary: true, on: openChat }, { label: "Close", quiet: true }] });
      if (pd && !o.pd && g < 4) toast(who() + " confirmed your payment", { kind: "ok", icon: "check" });
      if (g === 0 && o.g > 0) {
        toast("The rider cancelled" + (s.reason ? ": " + s.reason : "") + ". Finding another one.", { icon: "search", ms: 7e3 });
      }
      if (g > 0 && o.g === 0 && s.status !== "cancelled") {
        note(who() + " accepted. " + (me() ? "Get the package ready." : "Your package will be collected."), { icon: "navigation" });
        up();
      }
      if (me() && s.at_pickup && !o.ap && g === 1) {
        note(who() + " is at the pickup point" + (s.pay_by === "sender" ? ". Pay " + money(atPick(s)) : ""), { icon: "map-pin", ms: 9e3 });
        up();
      }
      if (g === 2 && o.g < 2) note("Package picked up. The photo is below.", { icon: "package" });
      if (g === 3 && o.g < 3) {
        dropPop();
        up();
        me() ? note(who() + " is at the drop-off", { icon: "map-pin" }) : popup({ buzz: 1, title: who() + " is at your gate", text: toPay(s) > 0 && !paidOf(s, "door") ? "Pay " + money(toPay(s)) + " " + byHow(howOf(s, "door")) + "." : "", body: codeBox(), actions: [{ label: "I am coming out", primary: true, on: () => say("I am coming out now") }, { label: "Close", quiet: true }] });
      }
      if (g === 4 && o.g < 4) {
        dropPop();
        s.code_ok ? note("Delivered. The code was correct.", { icon: "check" }) : popup({ buzz: 1, title: "Did the package arrive?", text: "The rider marked it delivered without the code.", actions: [{ label: "It did not arrive", primary: true, on: problem }, { label: "Yes, it arrived" }] });
      }
      if (s.dispute === "settled" && o.d === "open") note("The office settled your problem", { icon: "shield-check", act: { label: "Read", on: openChat } });
      if (!talk) for (const x of fresh.filter((x2) => x2.k === "msg" && x2.w !== "customer").slice(-1)) toast(WHO[x.w] + ": " + x.b, { icon: "message-circle", act: { label: "Reply", on: openChat } });
    }
    if (!me() && g === 2 && s.status === "next" && p && !near && (m < 400 || p.eta && p.eta < 150)) {
      near = true;
      note(who() + " is about " + fmtD(m) + " away", { icon: "navigation" });
    }
  }
  function draw() {
    const s = data.stop, p = data.pos, g = stage(), go = s.status === "next", dead = s.status === "cancelled", shut = g === 4 || s.status === "failed" || dead, un = box.of().filter((m) => m.k === "msg" && m.w !== "customer" && m.id > readTo).length, tgt = s.picked ? s : s.from;
    if (map) {
      const m = [{ key: "b", lat: s.lat, lng: s.lng, icon: me() || R() ? "map-pin" : "house", kind: "gate", title: "Drop-off" }, ...(s.via || []).filter((v) => !v.out).map((v, i) => ({ key: "v" + v.lat + v.lng, lat: v.lat, lng: v.lng, icon: "flag", kind: "gate", title: "Stop: " + v.place })), { key: "a", lat: s.from.lat, lng: s.from.lng, icon: R() ? "user" : "package", kind: "now", title: "Pickup" }, ...data.photos.filter((x) => x.k === "delivery").map((x) => camMark(x))];
      if (p && !shut) m.push({ key: "van", lat: p.lat, lng: p.lng, vehicle: data.vehicle, title: data.vehicle === "car" ? "Car" : "Motorbike", kind: "van", to: g > 0 ? tgt : null });
      map.marks(m);
      const k2 = g + ":" + !!p;
      if (first || k2 !== had) {
        had = k2;
        first = false;
        map.fit(framed = p && !shut && g > 0 ? [p, tgt] : [s, s.from]);
      }
    }
    sh.root.classList.toggle("seek", g === 0 && !dead && !s.old);
    const stale = p && Date.now() - new Date(p.at) > 18e4, eta = go && p && p.eta ? fmtT(Math.max(60, p.eta)) : "";
    const near_ = s.at_pickup && go, nv = s.picked && (s.via || [])[viaAt(s)], rideBig = () => dead ? "Cancelled" : s.status === "failed" ? "Trip stopped" : g === 0 ? s.old ? "No driver yet" : "Finding a driver" : g === 1 ? near_ ? who() + " is here" : eta ? who() + " is " + eta + " away" : who() + " is coming" : g === 2 ? nv && nv.at ? "At your stop" : eta ? "About " + eta + " to " + (nv ? "your stop" : "go") : "On the trip" : g === 3 ? s.end_ask === "ended" ? "Trip ended" : "Arrived at " + D_() : "Trip finished";
    const rideSmall = () => dead ? s.reason ? "Reason: " + s.reason + "." : "This ride was cancelled." : s.status === "failed" ? (s.reason || "No reason given") + "." : g === 0 ? s.old ? "All drivers were busy. Try again or cancel." : "This usually takes a few minutes. " + (alerts.state() === "on" ? "We will notify you." : "Keep this page open.") : g === 1 ? near_ ? "Check the plate, then give the start code." : p ? "Seen " + ago(p.at) + "." : "You will see them on the map soon." : g === 2 ? "To " + (nv && !nv.at ? nv.place + ", then " : "") + D_() + "." : g === 3 ? me() ? "Please pay the driver." : "The trip is ending." : "At " + clock(s.closed) + ".";
    let big = dead ? "Cancelled" : s.status === "failed" ? "Not delivered" : g === 0 ? s.old ? "No rider yet" : me() ? "Finding a rider" : "Waiting for a rider" : g === 1 ? s.at_pickup && go ? who() + " is at the pickup point" : go ? eta ? who() + " is " + eta + " from pickup" : who() + " is coming to pick up" : who() + " accepted" : g === 2 ? go ? eta ? "About " + eta + " away" : "On the way" : "Package picked up" : g === 3 ? me() ? who() + " is at the drop-off" : who() + " is at your gate" : "Delivered";
    let small = dead ? s.reason ? "Reason: " + s.reason + "." : "This delivery was cancelled." : s.status === "failed" ? (s.reason || "No reason given") + ". The rider brings it back to the pickup point." : g === 0 ? s.old ? "All riders were busy. Try again or cancel." : "This usually takes a few minutes. " + (alerts.state() === "on" ? "We will notify you." : "Keep this page open.") : g === 1 ? s.at_pickup && go && me() ? "Hand over the package." : go && p ? "Seen " + ago(p.at) + "." : who() + " will head to the pickup soon." : g === 2 ? go && p ? who() + " is " + fmtD(metres(p, s)) + " away in a straight line, seen " + ago(p.at) + "." : "It is with " + who() + "." : g === 3 ? me() ? to() + " gives the code to receive it." : "Please come out with your code." : "At " + clock(s.closed) + (s.code_ok ? ", with the code." : ", without the code. If it did not arrive, report a problem.");
    if (R()) {
      big = rideBig();
      small = rideSmall();
    }
    const k = JSON.stringify([big, small, data.plate, g, s.code, s.dispute, data.rider_phone, off, un, data.photos.length, data.look, JSON.stringify(data.proof), stale, s.status, s.pay_how, s.paid, data.momo, s.at_pickup, s.got, s.share, s.wait_fee, s.via, s.ask, s.end_ask, s.fee, alerts.state()]);
    if (k === sig) return;
    const old = hero.dataset.g;
    sig = k;
    const bar = !dead && s.status !== "failed";
    if (old !== g + "" + bar || !hero.firstChild) {
      hero.dataset.g = g + "" + bar;
      const lis = (R() ? ["Request", "Pickup", "On the trip", "Arrived", "Finished"] : ["Request", "Pickup", "On the way", "At the door", "Delivered"]).map((t, i) => el("li", { class: (i < g || g === 4 ? "on " : "") + (i === g && g < 4 ? "cur" : ""), "aria-current": i === g ? "step" : null }, t));
      hero.replaceChildren(el("h1", { "aria-live": "polite" }), el("p", { class: "num sm" }), bar ? el("ol", { class: "steps" }, lis) : "");
    }
    const h = hero.querySelector("h1");
    if (h.textContent !== big) h.textContent = big;
    hero.querySelector(".sm").textContent = small;
    const fee = +s.fee || 0, it = +s.cash || 0, can = me() && !s.picked && ["searching", "waiting", "next"].includes(s.status), chat = data.rider && !dead && (!R() || me());
    rest.replaceChildren(...[
      off && el("p", { class: "msg" }, "No connection. This may be out of date."),
      stale && (g === 1 || g === 2) && go && el("p", { class: "msg" }, "We have not heard from the rider's phone for a few minutes. They may have poor signal."),
      s.dispute === "open" && el("p", { class: "msg" }, "Your problem is reported. The office is checking it."),
      !dead && !shut && (me() || !R() && alerts.state() === "off") && alerts.row(token, true),
      g === 0 && s.old && me() && !dead && el("button", { class: "primary big1", type: "button", onclick: () => rpc("dl_customer_act", { token, act: "again" }, true).then(() => P.now()).catch((e) => toast(e.message, { kind: "bad" })) }, "Try again"),
      data.rider && !shut && el("div", { class: "drv" }, !(R() && me() && g === 1) && faceOf(token, data.proof, data.rider), el("div", { class: "grow" }, el("b", { class: "cut", style: "font-size:18px" }, data.rider), el("span", { class: "hint cut" }, data.look && (g > 1 || !me()) ? data.look + ", " + vehName(data.vehicle, data.kind).toLowerCase() : vehName(data.vehicle, data.kind)), data.plate && (g > 1 || !me() || !R()) && el("div", { style: "margin-top:8px" }, plate_(data.plate))), chat && el("button", { class: "round", type: "button", "aria-label": "Chat" + (un ? ", " + un + " new" : ""), onclick: openChat, style: "position:relative" }, ic("message-circle"), un > 0 && el("span", { class: "badge", style: "position:absolute;top:-6px;right:-6px" }, String(un))), data.rider_phone && (!R() || me()) && el("button", { class: "round", type: "button", "aria-label": "Call " + who(), onclick: dial }, ic("phone"))),
      g === 0 && can && el("button", { class: "danger", type: "button", onclick: cancel }, R() ? "Cancel ride" : "Cancel delivery"),
      R() && me() && !dead && g === 1 && (data.plate || s.code) && idCard(),
      !R() && me() && !dead && g === 1 && s.at_pickup && !s.got && waitBox(s.at_pickup, s.pick_m <= 150 && "pack"),
      ...asks(),
      payCard(),
      !R() && s.code && !dead && (!me() || g > 0) && codeBox(),
      R() && g > 0 && !shut && el("div", { class: "row fill" }, me() && el("button", { type: "button", onclick: shareTrip }, s.share ? "Sharing my trip" : "Share my trip"), el("a", { class: "btn danger", href: "tel:112" }, ic("phone"), "Emergency 112")),
      !R() && me() && !shut && s.phone && el("a", { class: "btn " + (g === 0 ? "" : "primary"), target: "_blank", href: share() }, ic("message-circle"), "Send tracking to " + to()),
      data.photos.length > 0 && el("div", { class: "stack", style: "gap:8px" }, el("h3", {}, "Package photos"), el("div", { class: "shots" }, data.photos.map((x) => shot(x)))),
      el("div", { class: "route" }, el("p", {}, el("i", { class: "dot a" }), el("span", {}, s.from.place || "Pickup")), ...(s.via || []).filter((v) => !v.skip).map((v) => el("p", {}, el("i", { class: "dot v" }), el("span", {}, v.place))), el("p", {}, el("i", { class: "dot b" }), el("span", {}, (s.place || "Drop-off") + (me() && s.name && !R() ? ", " + s.name : "")))),
      el("div", { class: "bill num" }, s.item && el("div", {}, el("span", {}, R() ? "Ride" : "Package"), el("span", {}, s.item)), it > 0 && el("div", {}, el("span", {}, "Item price"), el("span", {}, money(it))), el("div", {}, el("span", {}, (R() ? "Trip, " : "Delivery, ") + (+s.km).toFixed(1) + " km"), el("span", {}, money(fee - (R() ? +s.wait_fee || 0 : 0)))), +s.wait_fee > 0 && (R() || me()) && el("div", {}, el("span", {}, R() ? "Waiting time" : s.pay_by === "sender" ? "Waiting at pickup" : "Waiting, you pay at pickup"), el("span", {}, money(+s.wait_fee))), !dead && (!R() || me()) && el("div", { class: "sum" }, el("span", {}, R() ? paidOf(s, "door") ? "You paid " + byHow(paidOf(s, "door").how) : "You pay at the end" : me() && s.pay_by === "sender" ? paidOf(s, "pickup") ? "You paid " + byHow(paidOf(s, "pickup").how) : "You pay at pickup" : !me() ? toPay(s) > 0 ? "You pay the rider" : "Nothing to pay" : to() + (paidOf(s, "door") ? " paid " + byHow(paidOf(s, "door").how) : " pays at the door")), el("span", {}, !me() && !toPay(s) ? "" : money(me() && !R() && s.pay_by === "sender" ? atPick(s) : toPay(s))))),
      el("div", { class: "row" }, chat && s.dispute !== "open" && el("button", { type: "button", onclick: problem }, "Report a problem"), g > 0 && can && el("button", { class: "danger", type: "button", onclick: cancel }, R() ? "Cancel ride" : "Cancel delivery"), shut && me() && el("a", { class: "btn primary", href: pageUrl() }, R() ? "Back to home" : "Send another package"))
    ].filter(Boolean));
  }
  let legA = null, legB = null, asked = 0;
  function road() {
    if (!map || !data) return;
    const s = data.stop, p = data.pos, g = stage(), dead = ["cancelled", "failed", "done"].includes(s.status);
    if (dead || g > 2 || s.from.lat == null) return map.line(null, []);
    if (!legB) {
      const o = legB = { path: null };
      drive([s.from, ...(s.via || []).filter((v) => !v.skip), s], Date.now(), data.vehicle).then((r) => {
        o.path = r.path;
        paint();
      }).catch(() => setTimeout(() => {
        if (legB === o) legB = null;
      }, 3e4));
    }
    if (p && (g === 2 || g === 1 && !s.at_pickup) && Date.now() - asked > 15e3 && (!legA || legA.g !== g || onRoad(legA, p).d > 70)) {
      asked = Date.now();
      drive([p, ...g === 1 ? [s.from] : [...(s.via || []).filter((v) => !v.out), s]], Date.now(), data.vehicle).then((r) => {
        legA = { g, path: r.path, cum: addUp(r.path) };
        paint();
      }).catch(() => {
      });
    }
    paint();
  }
  function paint() {
    if (!map || !data) return;
    const s = data.stop, p = data.pos, g = stage(), all = legB && legB.path;
    if (g > 2 || ["cancelled", "failed", "done"].includes(s.status)) return;
    let mine_ = null;
    if (legA && legA.g === g && p && !(g === 1 && s.at_pickup)) {
      const r = onRoad(legA, p);
      mine_ = r.d <= 70 ? [p, ...legA.path.slice(r.i + 1)] : legA.path;
    }
    if (g === 1 && mine_) map.line(mine_, [], false, ROUTE.pickup, all);
    else map.line(mine_ || all, [], false, ROUTE.trip);
  }
  let P;
  P = poll(async () => {
    if (P && !load.isConnected && !sh.root.isConnected) return P.end();
    try {
      const j = await call("dl_customer", { token, since: box.since() });
      if (!j) {
        $("#app").replaceChildren(el("main", { class: "home stack" }, el("h1", {}, "This link does not work"), el("p", {}, "Ask for the tracking link again."), el("a", { class: "btn primary", href: pageUrl() }, "Go to home")));
        P.end();
        return;
      }
      const was = !!data;
      setClock(j.now);
      data = j;
      off = false;
      const fresh = box.add(j.msgs);
      if (was && fresh.some((m) => m.w !== "customer" && m.k === "msg")) ping();
      if (!was) {
        readTo = Math.max(0, ...j.msgs.map((m) => m.id));
        $("#app").replaceChildren(sh.root);
        makeMap(sh.host, { center: j.stop }).then((x) => {
          x.pad = sh.pad;
          map = x;
          first = true;
          sig = "";
          draw();
          road();
        });
        if (!j.mine && store.has("g2g-account")) signedIn("customer").then((m) => m && rpc("dl_keep", { kind: "customer", token }, true)).catch(() => {
        });
      }
      draw();
      road();
      moments(fresh);
      read();
      ringing(j.call, () => ({ api: ringer, name: who(), phone: j.rider_phone }));
    } catch (e) {
      if (!e.offline) console.warn(e);
      off = true;
      if (data) {
        sig = "";
        draw();
      } else load.replaceChildren(el("p", { class: "msg bad" }, e.message));
    }
  }, 4e3);
}
async function follow(link) {
  const sh = shell(0.5), body = el("div", { class: "body stack" });
  sh.panel.append(body);
  sh.over.append(logo(), modeBtn("end"));
  let data = null, map = null, sig = "", leg = null, all = null, asked = 0, off = false, framed = "";
  const load = el("main", { class: "home stack" }, el("p", { class: "row hint" }, el("span", { class: "spin" }), "Finding the trip…"));
  $("#app").replaceChildren(load);
  const gone = (t, p) => {
    P.end();
    $("#app").replaceChildren(el("main", { class: "home stack" }, el("h1", {}, t), el("p", {}, p), el("a", { class: "btn primary", href: pageUrl() }, "Open " + NAME)));
  };
  const live = () => ["waiting", "next", "arrived"].includes(data.status), left = () => data.via.filter((v) => !v.out);
  function route() {
    const p = data.pos;
    if (!all) {
      const o = all = { path: null };
      drive([data.from, ...data.via, data.to], Date.now(), data.vehicle).then((r) => {
        o.path = r.path;
        paint();
      }).catch(() => setTimeout(() => {
        if (all === o) all = null;
      }, 3e4));
    }
    const g = data.picked ? 2 : 1, k = g + ":" + left().length;
    if (p && live() && data.status !== "arrived" && Date.now() - asked > 15e3 && (!leg || leg.k !== k || Date.now() - leg.t > 6e4 || onRoad(leg, p).d > 70)) {
      asked = Date.now();
      drive([p, ...g === 1 ? [data.from] : [...left(), data.to]], Date.now(), data.vehicle).then((r) => {
        leg = { k, g, t: Date.now(), path: r.path, cum: addUp(r.path), end: Date.now() + r.legs.reduce((a, l) => a + l.s, 0) * 1e3 };
        draw();
        paint();
      }).catch(() => {
      });
    }
  }
  function paint() {
    if (!map || !data) return;
    const p = data.pos, full = all && all.path;
    if (!live() || data.status === "arrived") return map.line(null, []);
    let mine = null;
    if (leg && leg.k === (data.picked ? 2 : 1) + ":" + left().length && p) {
      const r = onRoad(leg, p);
      mine = r.d <= 70 ? [p, ...leg.path.slice(r.i + 1)] : leg.path;
    }
    if (!data.picked && mine) map.line(mine, [], false, ROUTE.pickup, full);
    else map.line(mine || full, [], false, ROUTE.trip);
  }
  function draw() {
    var _a;
    const s = data, p = s.pos, now = Date.now() + SKEW, stale = p && now - Date.parse(p.at) > 9e4, who = s.name || "The passenger", eta = leg && leg.g === (s.picked ? 2 : 1) && !stale ? clock(leg.end) : "", at = s.via.find((v) => v.at && !v.out);
    const big = s.status === "done" ? "Trip finished at " + clock(s.closed) : s.status === "cancelled" ? "Trip cancelled" : s.status === "failed" ? "Trip stopped at " + clock(s.closed) : s.status === "arrived" ? (s.end_ask === "ended" ? "Trip ended early at " : "Arrived at ") + clock(s.arrived) : !s.picked ? s.at_pickup ? "Driver is at the pickup" : eta ? "Pickup at " + eta : "Driver is coming" : at ? "At a stop" : eta ? "Arrives at " + eta : "On the trip";
    const small = !live() ? who + "'s trip is over." : s.status === "arrived" ? who + (s.end_ask === "ended" ? " got down before the destination." : " is at the destination.") : !p ? "Waiting for the driver's position." : stale ? "No signal from the driver. Last seen " + ago(p.at) + "." : who + "'s trip, live now.";
    if (map) {
      const m = [{ key: "a", ...s.from, icon: "user", kind: "start", title: "Pickup" }, { key: "b", ...s.to, icon: "map-pin", kind: "gate", title: "Destination" }, ...left().map((v, i) => ({ key: "v" + i, lat: v.lat, lng: v.lng, icon: "flag", kind: "gate", title: "Stop: " + v.place }))];
      if (p) m.push({ key: "r", lat: p.lat, lng: p.lng, vehicle: s.vehicle, kind: "van", title: s.driver });
      map.marks(m);
      const f = (s.picked ? 2 : 1) + (p ? "p" : "") + s.status;
      if (f !== framed) {
        framed = f;
        map.fit(p && live() ? [p, s.picked ? s.to : s.from] : [s.from, s.to]);
      }
    }
    const k = JSON.stringify([big, small, s.plate, s.look, JSON.stringify(s.proof), s.via, s.to]);
    if (k === sig) return;
    sig = k;
    body.replaceChildren(...[
      el("div", { class: "hero" }, el("h1", {}, big), el("p", { class: stale && live() ? "late" : "" }, small)),
      el("div", { class: "idcard" }, el("div", { class: "row nowrap", style: "width:100%" }, faceOf(link, s.proof, s.driver, "big"), el("div", { class: "grow" }, el("b", {}, s.driver || "Driver"), el("span", { class: "hint", style: "display:block" }, s.look ? s.look + ", " + vehName(s.vehicle, "ride").toLowerCase() : vehName(s.vehicle, "ride")), checked_(s.proof)), !((_a = s.proof) == null ? void 0 : _a.face) && art(s.vehicle)), plate_(s.plate, true)),
      el("div", { class: "route" }, el("p", {}, el("i", { class: "dot a" }), el("span", {}, s.from.place || "Pickup")), ...s.via.map((v) => el("p", {}, el("i", { class: "dot v" }), el("span", {}, v.place))), el("p", {}, el("i", { class: "dot b" }), el("span", {}, s.to.place || "Destination"))),
      live() && el("a", { class: "btn danger", href: "tel:112" }, ic("phone"), "Emergency 112"),
      el("a", { class: "btn quiet", href: pageUrl() }, "Open " + NAME)
    ].filter(Boolean));
  }
  let P;
  P = poll(async () => {
    try {
      const j = await rpc("dl_shared", { link });
      if (!j) return gone("This link does not work", "The passenger stopped sharing, or the link is incomplete.");
      if (j.over) return gone("This trip is over", "The live link stops one hour after the trip ends.");
      setClock(j.now);
      const was = !!data;
      data = j;
      if (!was) {
        $("#app").replaceChildren(sh.root);
        makeMap(sh.host, { center: j.from }).then((x) => {
          x.pad = sh.pad;
          map = x;
          draw();
          route();
          paint();
        });
      }
      draw();
      route();
      paint();
      if (!live()) P && P.end();
    } catch (e) {
      if (!data) load.replaceChildren(el("p", { class: "msg bad" }, e.message));
      else draw();
    }
  }, 5e3);
}
begin(function boot() {
  const f = location.hash.match(/^#s=(\w{32})$/);
  if (f) return follow(f[1]);
  const t = location.hash.match(/^#t=(\w{32})$/);
  return t ? track(t[1]) : home();
});
