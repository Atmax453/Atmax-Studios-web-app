"use strict";
async function office() {
  var _a, _b;
  const main = el("main", { class: "home stack" });
  $("#app").replaceChildren(main);
  main.append(el("p", { class: "row hint" }, el("span", { class: "spin" }), "Loading…"));
  let ok = false, inn = false, mail = "";
  try {
    inn = !!await auth.token();
    if (inn) {
      ok = (await rpc("dl_me", {}, true)).office;
      if (!ok) mail = ((_b = (_a = (await auth.c.auth.getSession()).data.session) == null ? void 0 : _a.user) == null ? void 0 : _b.email) || "";
    }
  } catch (e) {
    main.replaceChildren(el("h1", {}, "Office"), el("p", { class: "msg bad" }, e.message), el("button", { type: "button", onclick: office }, "Try again"));
    return;
  }
  if (!ok) {
    main.replaceChildren(...[el("h1", {}, "Office"), el("p", {}, inn ? "You are signed in" + (mail ? " as " + mail : "") + ". That is not the office account, so you cannot approve riders here. Sign out and use the ATMAX STUDIOS admin email." : "For ATMAX STUDIOS staff. Sign in with the admin email."), inn ? el("button", { class: "primary big1", type: "button", onclick: async () => {
      await auth.out();
      office();
    } }, "Sign out and switch account") : el("div", { class: "loc" }, accountForm("", office)), el("a", { class: "btn quiet", href: appUrl("") }, "I want to send a package")]);
    return;
  }
  let data = null, tab = "orders", map = null, sig = "", first = true, open = null;
  const was = {}, sh = shell(0.6);
  $("#app").replaceChildren(sh.root);
  sh.over.append(logo(), el("button", { class: "round", type: "button", "aria-label": "Your account", onclick: () => {
    const d = openDialog("Office", el("div", { class: "db stack" }, alerts.row(), modeRow(), el("a", { class: "btn", href: appUrl("") }, "Customer app"), el("a", { class: "btn", href: appUrl("rider/") }, "Rider app"), el("button", { type: "button", onclick: async () => {
      d.close();
      await auth.out();
      office();
    } }, "Sign out")));
  } }, ic("user")));
  const live = (o) => !["Delivered", "Not delivered", "Cancelled", "No rider found"].includes(o.state), when = (t) => new Date(t).toLocaleDateString("en-GB", { day: "numeric", month: "short" }) + ", " + clock(t);
  function draw() {
    const O = data.orders, R = data.riders, L = O.filter(live), pend = R.filter((r) => {
      var _a2, _b2;
      return ((_a2 = r.docs) == null ? void 0 : _a2.state) === "sent" && r.state !== "off" || r.state === "pending" && ((_b2 = r.docs) == null ? void 0 : _b2.state) !== "fix" || r.ride === "pending";
    }).sort((a, b) => {
      var _a2, _b2;
      return new Date(((_a2 = a.docs) == null ? void 0 : _a2.sent) || 8e15) - new Date(((_b2 = b.docs) == null ? void 0 : _b2.sent) || 8e15);
    }), bad = O.filter((o) => o.dispute === "open"), day = O.filter((o) => o.state === "Delivered" && new Date(o.at).toDateString() === (/* @__PURE__ */ new Date()).toDateString());
    if (map) {
      const m = [];
      for (const o of L) {
        m.push({ key: o.id + "a", ...o.a, icon: "package", kind: o.state === "Finding a rider" ? "now" : "", title: o.from, click: () => openOrder(o.id) });
        m.push({ key: o.id + "b", ...o.b, icon: "map-pin", kind: "gate", title: o.to, click: () => openOrder(o.id) });
      }
      for (const r of R) if (r.lat != null && r.pos_at && Date.now() - new Date(r.pos_at) < 18e5) m.push({ key: "r" + r.id, lat: r.lat, lng: r.lng, vehicle: r.vehicle, kind: "van", title: r.name });
      map.marks(m);
      if (first) {
        first = false;
        m.length ? map.fit(m) : map.focus(GH, 13);
      }
    }
    const k = JSON.stringify([tab, O, R.map((r) => {
      var _a2, _b2;
      return [r.id, r.state, r.ride, r.plate, r.online, r.busy, r.name, (_a2 = r.docs) == null ? void 0 : _a2.state, (_b2 = r.docs) == null ? void 0 : _b2.sent, r.twin];
    })]);
    if (k === sig) return;
    sig = k;
    const at = sh.panel.scrollTop;
    const old = (o) => live(o) && o.took && Date.now() - new Date(o.took) > 108e5;
    const row = (o) => el("button", { class: "item" + (o.dispute === "open" ? " hot" : ""), type: "button", onclick: () => openOrder(o.id) }, el("b", { class: "cut", style: "max-width:100%" }, (o.kind === "ride" ? "Ride: " : "") + o.from + " to " + o.to), el("span", { class: "eta" }, stateOf(o.state, o.kind) + (o.rider && live(o) ? ", " + o.rider : "")), el("span", { class: "hint num" }, money(+o.fee) + ", " + when(o.at)), o.dispute === "open" && el("span", { class: "late" }, "Problem reported"), old(o) && el("span", { class: "late" }, "Open since " + when(o.took) + ". The driver cannot accept anything until it ends."));
    const tabs = el("div", { class: "seg", role: "group", "aria-label": "View" }, el("button", { type: "button", "aria-pressed": String(tab === "orders"), onclick: () => {
      tab = "orders";
      draw();
    } }, "Trips", bad.length > 0 && el("span", { class: "badge" }, String(bad.length))), el("button", { type: "button", "aria-pressed": String(tab === "riders"), onclick: () => {
      tab = "riders";
      draw();
    } }, "Riders", pend.length > 0 && el("span", { class: "badge" }, String(pend.length))));
    const act = (r, s) => rpc("dl_boss_rider", { who: r.id, state: s }, true).then(() => {
      var _a2;
      toast(s === "ok" ? ((_a2 = r.docs) == null ? void 0 : _a2.state) === "ok" ? r.name + " can deliver now" : r.name + " has to send photos first" : r.name + " is paused", { kind: "ok" });
      P.now();
    }).catch((e) => toast(e.message, { kind: "bad" }));
    const rideAct = (r, s) => rpc("dl_boss_ride", { who: r.id, state: s }, true).then(() => {
      toast(s === "ok" ? r.name + " can carry passengers now" : r.name + " cannot carry passengers", { kind: "ok" });
      P.now();
    }).catch((e) => toast(e.message, { kind: "bad" }));
    const ago = (t) => {
      const h = (Date.now() - new Date(t)) / 36e5;
      return h < 1 ? "less than an hour ago" : h < 48 ? Math.floor(h) + (h < 2 ? " hour ago" : " hours ago") : Math.floor(h / 24) + " days ago";
    };
    const docLine = (r) => {
      const o = r.docs;
      if (!o) return r.state === "off" ? null : el("p", { class: "hint" }, "No photos sent yet");
      const wait = o.state === "sent", slow = wait && Date.now() - new Date(o.sent) > 1728e5;
      return el("div", { class: "row", style: "margin-top:8px;width:100%" }, el("span", { style: "width:100%" }, o.colour + " " + o.make + ", ", el("b", { class: "plate" }, o.plate)), wait && el("span", { class: slow ? "late" : "hint", style: "width:100%" }, "Photos sent " + ago(o.sent) + (slow ? ". Over 48 hours." : "")), o.state === "fix" && el("span", { class: "hint", style: "width:100%" }, "You asked for a change: " + o.note), /* @__PURE__ */ new Date(o.licence_to + "T23:59") < Date.now() && el("span", { class: "late", style: "width:100%" }, "Licence expired. Pause this driver until they send a new one."), r.twin && el("span", { class: "late", style: "width:100%" }, r.twin + " uses the same number plate"), el("button", { class: wait ? "primary" : "quiet", type: "button", onclick: () => checkDriver(r) }, wait ? "Compare photos" : "See photos"));
    };
    const seen = (r) => popup({ icon: "shield-check", title: "Have you checked these?", text: "Look at the papers yourself. The photos alone are not enough for passengers.", body: el("ul", { style: "margin:0;padding-left:20px;display:grid;gap:6px" }, (r.vehicle === "car" ? ["Driver's licence for carrying passengers", "Registration, roadworthy and insurance", "Plate " + r.plate + " is on the car (" + (r.look || "no description") + ")"] : ["DVLA commercial rider's licence", "Motorbike registered for commercial use", "A second helmet for passengers", "Plate " + r.plate + " is on the motorbike (" + (r.look || "no description") + ")"]).map((t) => el("li", {}, t))), actions: [{ label: "Yes, approve passengers", primary: true, on: () => rideAct(r, "ok") }, { label: "Not yet", quiet: true }] });
    const people = (r) => r.state === "ok" && r.ride ? el("div", { class: "row", style: "margin-top:8px;width:100%" }, el("span", { style: "width:100%" }, r.ride === "pending" ? "Wants to carry passengers: " + (r.look ? r.look + ", " : "") + r.plate.replace(/-/g, "‑").replace(/ /g, " ") : r.ride === "ok" ? "Carries passengers: " + (r.look ? r.look + ", " : "") + r.plate.replace(/-/g, "‑").replace(/ /g, " ") : "Passengers paused"), r.ride !== "ok" && el("button", { class: r.ride === "pending" ? "primary" : "", type: "button", onclick: () => seen(r) }, r.ride === "pending" ? "Approve passengers" : "Allow passengers"), r.ride !== "off" && el("button", { class: "quiet danger", type: "button", onclick: () => rideAct(r, "off") }, r.ride === "pending" ? "Refuse" : "Stop passengers")) : null;
    const rider = (r) => el("div", { class: "item" }, el("div", { class: "row nowrap", style: "width:100%" }, el("div", { class: "face" }, vehicleIcon(r.vehicle || "bike")), el("div", { class: "grow" }, el("b", { class: "cut" }, r.name || "No name"), el("span", { class: "hint" }, r.state === "pending" ? "Wants to deliver by " + (r.vehicle === "car" ? "car" : "motorbike") : r.state === "off" ? "Paused" : r.online ? r.busy ? "On a trip" : "Online, free" : "Offline"))), docLine(r), el("div", { class: "row", style: "margin-top:8px" }, r.state === "off" && el("button", { class: "primary", type: "button", onclick: () => act(r, "ok") }, "Allow again"), r.phone && el("a", { class: "btn", href: "tel:+" + r.phone }, ic("phone"), "Call"), r.state !== "off" && el("button", { class: "quiet danger", type: "button", onclick: () => r.state === "pending" ? act(r, "off") : popup({ icon: "triangle-alert", kind: "warn", title: "Pause " + r.name + "?", text: "They stop getting requests. Deliveries they already have continue.", actions: [{ label: "Pause rider", primary: true, on: () => act(r, "off") }, { label: "Keep", quiet: true }] }) }, r.state === "pending" ? "Refuse" : "Pause")), people(r));
    const none = (t) => el("p", { class: "hint" }, t);
    sh.panel.replaceChildren(el(
      "div",
      { class: "body stack", style: "align-content:start" },
      el("div", { class: "figs num" }, el("div", {}, el("b", {}, String(L.length)), el("span", { class: "hint" }, "in progress")), el("div", {}, el("b", {}, String(R.filter((r) => r.online).length)), el("span", { class: "hint" }, "online now")), el("div", {}, el("b", {}, money(day.reduce((a, o) => a + +o.fee, 0))), el("span", { class: "hint" }, "fees today"))),
      tabs,
      ...tab === "orders" ? [pend.length > 0 && el("div", { class: "stack" }, el("h2", {}, pend.length === 1 ? "Rider waiting for approval" : pend.length + " riders waiting for approval"), el("div", { class: "list" }, pend.map(rider))), L.length ? el("div", { class: "list" }, [...bad.filter((o) => !live(o)), ...L].map(row)) : bad.length ? el("div", { class: "list" }, bad.map(row)) : none("Nothing in progress. New requests appear here by themselves."), el("details", {}, el("summary", {}, "Finished, last 7 days"), el("div", { class: "list", style: "padding-top:8px" }, O.filter((o) => !live(o) && o.dispute !== "open").map(row)))].filter(Boolean) : [R.length ? el("div", { class: "list" }, R.map(rider)) : none("No riders yet. Share this link with them: " + appUrl("rider/"))]
    ));
    sh.panel.scrollTop = at;
  }
  function checkDriver(r) {
    const o = r.docs, bike = o.vehicle === "bike", ans = {}, again = o.state !== "sent";
    const Q = [["face", "Is this one real person with a clear face?", "Your face photo is not clear. Take a new one in good light, without a hat or sunglasses."], ["licence", "Is this a real licence with the same face and name?", "Your licence photo is not clear, or the name and face are not the same as yours."], ["date", "Does it expire on " + new Date(o.licence_to).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) + "?", "The expiry date on the licence is not the date you typed."], ["plate", "Does the plate read exactly this?", "The number plate in the photo is not " + o.plate + ", or it cannot be read."], ["colour", "Is the " + (bike ? "motorbike" : "car") + " " + o.colour.toLowerCase() + "?", "The colour in the photo is not " + o.colour.toLowerCase() + "."], ["make", "Is it a " + o.make + (bike ? " motorbike" : "") + "?", "The vehicle in the photo is not a " + o.make + "."]];
    const foot = el("div", { class: "foot" }), m = el("div", { "aria-live": "polite" }), send = async (ok2, note) => {
      try {
        let badge = null;
        if (ok2) {
          const im = new Image();
          im.src = await docGet(o.face);
          await im.decode();
          const k = 300 / Math.max(im.naturalWidth, im.naturalHeight), c = el("canvas", { width: im.naturalWidth * k | 0, height: im.naturalHeight * k | 0 });
          c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
          badge = c.toDataURL("image/jpeg", 0.78);
        }
        await rpc("dl_boss_docs", { who: r.id, ok: ok2, seen: o.sent, note: note || null, badge }, true);
        d.close();
        toast(ok2 ? r.state === "pending" ? r.name + " is approved and can deliver now" : "Photos of " + r.name + " are checked" : "Sent to " + r.name, { kind: "ok" });
        P.now();
        return true;
      } catch (e) {
        m.replaceChildren(el("p", { class: "msg bad" }, e.message));
        m.scrollIntoView({ block: "end" });
        fd();
      }
    };
    const askFix = () => {
      const f = el("textarea", { rows: 4, maxLength: 400, value: Q.filter((q2) => ans[q2[0]] === false).map((q2) => q2[2]).join(" ") }), e_ = el("div"), y = openDialog("What should " + r.name.split(" ")[0] + " change?", el("div", { class: "db stack" }, el("label", {}, "Message to the driver", f), el("p", { class: "hint" }, "They see this when they open Dropin, change it and send it again."), e_), el("div", { class: "foot" }, el("button", { class: "primary", type: "button", onclick: async () => {
        if (!f.value.trim()) return e_.replaceChildren(el("p", { class: "msg" }, "Write what has to change."));
        if (await send(false, f.value)) y.close();
        else y.close();
      } }, "Send to driver")));
    };
    const fd = () => {
      const n = Q.filter((q2) => ans[q2[0]] !== void 0).length, bad = Q.some((q2) => ans[q2[0]] === false);
      foot.replaceChildren(...again ? [el("button", { type: "button", onclick: askFix }, "Ask for new photos")] : bad ? [el("button", { class: "primary big1", type: "button", onclick: askFix }, "Ask for a change")] : [el("button", { class: "primary big1", type: "button", disabled: n < Q.length, onclick: (e) => {
        e.currentTarget.disabled = true;
        send(true);
      } }, n < Q.length ? "Answer all " + Q.length + " to approve (" + n + " done)" : r.state === "pending" ? "Approve driver" : "Everything matches")]);
    };
    fd();
    const q = (k) => {
      const x = Q.find((z) => z[0] === k), s = el("div", { class: "seg yn", role: "group", "aria-label": x[1] }), p = () => s.replaceChildren(...[[true, "Yes", "check"], [false, "No", "x"]].map(([v, t, i]) => el("button", { type: "button", "aria-pressed": String(ans[k] === v), class: v ? "" : "no", onclick: () => {
        ans[k] = v;
        p();
        fd();
      } }, ic(i), t)));
      p();
      return again ? null : el("div", { class: "cq" }, el("p", {}, x[1]), s);
    };
    const pic = (p, t) => el("button", { class: "dbig", type: "button", "aria-label": "Open: " + t, onclick: () => openDialog(t, el("div", { class: "db" }, docImg(p, t, "full")), "", "tall") }, docImg(p, t));
    const d = openDialog(again ? r.name : "Compare: " + r.name, el("div", { class: "db stack" }, r.twin && el("p", { class: "msg bad" }, r.twin + " already uses this number plate. Call both before you approve."), el("p", { class: "hint" }, "Sent " + dayTime(o.sent) + ". Tap a photo to make it bigger."), el("section", { class: "cmp" }, pic(o.face, "Face of " + r.name), el("div", { class: "stack" }, el("h3", {}, r.name), el("a", { class: "btn quiet", href: "tel:+" + r.phone }, ic("phone"), local0(r.phone)))), q("face"), el("section", { class: "stack" }, pic(o.licence, "Driver's licence"), el("p", { class: "hint" }, "Name typed: " + r.name + ". Ask DVLA if you doubt the licence.")), q("licence"), q("date"), el("section", { class: "stack" }, pic(o.plate_pic, "Number plate"), el("p", { class: "plate lg" }, o.plate)), q("plate"), el("section", { class: "stack" }, pic(o.car, "Vehicle"), el("p", { style: "font-size:18px" }, el("b", {}, o.colour + " " + o.make), bike ? ", motorbike" : ", car")), q("colour"), q("make"), m), foot, "talk");
  }
  const copy = async (t, b) => {
    try {
      await navigator.clipboard.writeText(t);
      const o = b.textContent;
      b.textContent = "Copied";
      setTimeout(() => b.textContent = o, 1500);
    } catch (e) {
      openDialog("Copy this", el("div", { class: "db" }, el("textarea", { value: t, readOnly: true, rows: 10 })));
    }
  };
  const payText = (s) => [["pickup", s.from_name || "Sender", atPick(s)], ["door", s.name || "Recipient", toPay(s)]].filter((a) => a[2] > 0).map(([e, n, a]) => {
    const p = paidOf(s, e);
    return n + (p ? " paid " + money(+p.amt) + " " + byHow(p.how) + " at " + clock(p.at) : " pays " + money(a) + " " + byHow(howOf(s, e)) + ", not confirmed yet");
  }).join(". ");
  function record(x) {
    const s = x.stop;
    return [(s.kind === "ride" ? "Ride" : "Delivery") + " record, " + when(s.created_at), "Status: " + stateOf(x.state, s.kind) + (s.reason ? " (" + s.reason + ")" : ""), "Sender: " + s.from_name + " +" + s.from_phone, "Pickup: " + s.from_place + " (" + s.from_lat + ", " + s.from_lng + ")", "Recipient: " + s.name + " +" + s.phone, ...(s.via || []).map((v) => "Stop: " + v.place + " (" + v.lat + ", " + v.lng + ")" + (v.skip ? ", skipped" : v.at ? ", " + clock(v.at) + (v.out ? " to " + clock(v.out) : "") : "")), "Drop-off: " + s.place + " (" + s.lat + ", " + s.lng + ")" + (s.moved_m ? ", moved " + s.moved_m + " m by the rider" : ""), "Rider: " + (x.run ? x.run.name + " +" + x.run.phone : "none"), "Package: " + s.item + ", item price " + money(+s.cash) + ", fee " + money(+s.fee) + " for " + (+s.km).toFixed(1) + " km, paid by the " + s.pay_by, "Payment: " + payText(s), ...x.photos.map((p) => PHOTO[p.k] + " photo at " + clock(p.at) + ", " + p.far + " m from the pin [" + p.la.toFixed(5) + ", " + p.lo.toFixed(5) + "]: " + photoUrl(p.id)), s.status === "done" ? s.code_ok ? "The code was correct" : "No correct code was given" : "", "", ...x.msgs.map((m) => new Date(m.at).toLocaleString("en-GB") + "  " + WHO[m.w] + ": " + m.b + (m.la != null ? " [" + m.la.toFixed(5) + ", " + m.lo.toFixed(5) + "]" : ""))].join("\n");
  }
  function openOrder(id) {
    const head = el("div", { class: "stack" }), chat = chatView({ me: "office", send: async (t2) => {
      await rpc("dl_office_act", { stop: id, act: "say", d: { body: t2 } }, true);
      await fill();
      d.querySelector(".db").scrollTop = 1e6;
    } });
    let k = "", t = null, shut = false;
    const d = openDialog("Trip record", el("div", { class: "db" }, head, el("h2", {}, "Messages and updates"), chat.node), "", "talk record");
    d.addEventListener("close", () => {
      shut = true;
      clearTimeout(t);
      if (map) map.line(null, []);
    });
    async function fill() {
      var _a2;
      clearTimeout(t);
      try {
        const x = await rpc("dl_boss_order", { stop: id }, true);
        if (shut || !x) return;
        const s = x.stop;
        chat.set(x.msgs);
        if (map && x.track.length > 1) map.line(x.track.map((p) => ({ lat: p[0], lng: p[1] })), []);
        const n = JSON.stringify([x.state, s.dispute, x.photos.length, s.paid, s.pay_how]);
        if (n !== k) {
          k = n;
          const closed = ["done", "failed", "cancelled"].includes(s.status);
          head.replaceChildren(...[
            el("div", { class: "row nowrap" }, el("b", { class: "grow" }, stateOf(x.state, s.kind) + (s.reason ? ": " + s.reason : "")), el("button", { type: "button", onclick: (e) => copy(record(x), e.target) }, "Copy record")),
            s.dispute === "open" && el("div", { class: "stack", style: "gap:10px" }, el("p", { class: "msg bad" }, el("b", {}, "Problem reported"), el("br"), (((_a2 = x.msgs.filter((m) => /reported a problem/.test(m.b)).pop()) == null ? void 0 : _a2.b) || "").replace(/^.*?problem: /, "")), el("button", { class: "primary big1", type: "button", onclick: () => {
              const f = el("textarea", { placeholder: "Example: Rider returned the package" }), m = el("div"), y = openDialog("Mark as solved", el("div", { class: "db stack" }, el("label", {}, "What did you decide?", f), el("p", { class: "hint" }, "Everyone on this trip will see it. It cannot be changed later."), m), el("div", { class: "foot" }, el("button", { class: "primary", type: "button", onclick: async () => {
                if (!f.value.trim()) return m.replaceChildren(el("p", { class: "msg" }, "Write what you decided."));
                try {
                  await rpc("dl_office_act", { stop: id, act: "settle", d: { body: f.value } }, true);
                  y.close();
                  fill();
                  P.now();
                } catch (e) {
                  m.replaceChildren(el("p", { class: "msg bad" }, e.message));
                }
              } }, "Mark as solved")));
            } }, "Mark as solved")),
            s.dispute === "settled" && el("p", { class: "msg ok" }, "Problem solved"),
            el("div", { class: "route" }, el("p", {}, el("i", { class: "dot a" }), el("span", {}, s.from_place, el("small", {}, s.from_name), el("a", { href: "tel:+" + s.from_phone }, s.kind === "ride" ? "Call passenger" : "Call sender"))), ...(s.via || []).map((v) => el("p", {}, el("i", { class: "dot v" }), el("span", {}, v.place + (v.skip ? " (skipped)" : "")))), el("p", {}, el("i", { class: "dot b" }), el("span", {}, s.place, s.kind !== "ride" && el("small", {}, s.name), s.kind !== "ride" && el("a", { href: "tel:+" + s.phone }, "Call recipient")))),
            el("p", { class: "hint" }, [s.item, money(+s.fee) + " for " + (+s.km).toFixed(1) + " km", +s.wait_fee > 0 && "waiting " + money(+s.wait_fee) + (s.kind === "ride" ? " included" : " added, paid by the sender"), s.end_ask === "ended" && "ended early", +s.cash > 0 && "item " + money(+s.cash), x.run && "rider " + x.run.name].filter(Boolean).join(", ")),
            el("p", { class: "hint" }, payText(s)),
            x.photos.length > 0 && el("div", { class: "shots" }, x.photos.map((p) => shot(p, s.name))),
            x.photos.some((p) => p.far > 150) && el("p", { class: "msg" }, "A photo was taken more than 150 m from the pin. Open it to check."),
            !closed && el("button", { class: "quiet danger", type: "button", style: "justify-self:start", onclick: () => {
              const f = el("input", { maxLength: 60, placeholder: "The driver did not end it" }), m = el("div"), y = openDialog("Close this " + (s.kind === "ride" ? "ride" : "delivery") + "?", el("div", { class: "db stack" }, el("p", {}, s.picked_at ? s.kind === "ride" ? "The trip has started. Call the driver or passenger first." : "The rider has the package. Call them first." : "Everyone on it will see your reason."), el("label", {}, "Reason", f), m), el("div", { class: "foot" }, el("button", { type: "button", onclick: () => y.close() }, "Keep it open"), el("button", { class: "primary", type: "button", onclick: async () => {
                if (!f.value.trim()) return m.replaceChildren(el("p", { class: "msg" }, "Write a reason."));
                try {
                  await rpc("dl_office_act", { stop: id, act: "cancel", d: { body: f.value.trim() } }, true);
                  y.close();
                  fill();
                  P.now();
                } catch (e) {
                  m.replaceChildren(el("p", { class: "msg bad" }, e.message));
                }
              } }, "Close it")));
            } }, "Close this " + (s.kind === "ride" ? "ride" : "delivery"))
          ].filter(Boolean));
        }
      } catch (e) {
        if (!k) head.replaceChildren(el("p", { class: "msg bad" }, e.message));
      }
      if (!shut) t = setTimeout(fill, 6e3);
    }
    fill();
  }
  function news() {
    var _a2, _b2;
    for (const o of data.orders) {
      const w = was[o.id];
      if (was.on) {
        if (!w) toast("New request: " + o.from + " to " + o.to, { icon: "package" });
        if (o.dispute === "open" && (!w || w.d !== "open")) popup({ icon: "triangle-alert", kind: "bad", buzz: 1, title: "Problem reported", text: o.from + " to " + o.to, actions: [{ label: "Open the record", primary: true, on: () => openOrder(o.id) }, { label: "Later", quiet: true }] });
      }
      was[o.id] = { d: o.dispute };
    }
    for (const r of data.riders) {
      if (was.on && was[r.id] && was[r.id] !== "pending" && r.ride === "pending") {
        ping();
        toast(r.name + " wants to carry passengers", { icon: "user" });
      }
      if (was.on && !was[r.id] && r.state === "pending") {
        ping();
        toast(r.name + " wants to be a rider", { icon: "user", act: { label: "See", on: () => {
          tab = "riders";
          draw();
        } } });
      }
      if (was.on && was[r.id] && ((_a2 = r.docs) == null ? void 0 : _a2.state) === "sent" && was["d" + r.id] && was["d" + r.id] !== r.docs.sent) {
        ping();
        toast(r.name + " sent new photos", { icon: "camera", act: { label: "See", on: () => {
          tab = "riders";
          draw();
        } } });
      }
      was["d" + r.id] = ((_b2 = r.docs) == null ? void 0 : _b2.sent) || "none";
      was[r.id] = r.ride || 1;
    }
    was.on = 1;
  }
  let P;
  P = poll(async () => {
    if (P && !sh.root.isConnected) return P.end();
    try {
      data = await rpc("dl_boss_load", {}, true);
      news();
      draw();
    } catch (e) {
      if (!data) sh.panel.replaceChildren(el("div", { class: "body" }, el("p", { class: "msg bad" }, e.message)));
    }
  }, 6e3);
  map = await makeMap(sh.host, { center: GH });
  map.pad = sh.pad;
  map.areas();
  if (data) draw();
}
begin(office);
