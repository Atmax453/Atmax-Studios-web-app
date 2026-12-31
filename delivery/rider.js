"use strict";
const TURN = { 9: "corner-up-right", 10: "corner-up-right", 11: "corner-up-right", 12: "undo-2", 13: "undo-2", 14: "corner-up-left", 15: "corner-up-left", 16: "corner-up-left", 18: "move-up-right", 19: "move-up-left", 20: "move-up-right", 21: "move-up-left", 23: "move-up-right", 24: "move-up-left", 26: "rotate-cw", 27: "arrow-up", 4: "flag", 5: "flag", 6: "flag" };
function takeFile(cam = "environment") {
  return new Promise((ok) => {
    const f = el("input", { type: "file", accept: "image/*", ...cam ? { capture: cam } : {}, style: "position:fixed;opacity:0;pointer-events:none;min-height:0;height:1px;width:1px;bottom:0" });
    document.body.append(f);
    f.onchange = () => {
      const x = f.files[0];
      f.remove();
      ok(x || null);
    };
    f.oncancel = () => {
      f.remove();
      ok(null);
    };
    f.click();
  });
}
async function stamp(file, lines) {
  const u = URL.createObjectURL(file), im = new Image();
  im.src = u;
  try {
    await im.decode();
  } catch (e) {
    throw new Error("That photo could not be read. Take it again.");
  }
  const k = Math.min(1, 1100 / Math.max(im.naturalWidth, im.naturalHeight)), c = el("canvas", { width: Math.round(im.naturalWidth * k), height: Math.round(im.naturalHeight * k) }), g = c.getContext("2d");
  g.drawImage(im, 0, 0, c.width, c.height);
  URL.revokeObjectURL(u);
  if (!lines.length) return c.toDataURL("image/jpeg", 0.8);
  const fs = Math.max(13, Math.round(c.width / 38)), h = fs * 1.4 * lines.length + fs;
  g.fillStyle = "#000000b8";
  g.fillRect(0, c.height - h, c.width, h);
  g.fillStyle = "#fff";
  g.font = "600 " + fs + "px system-ui,sans-serif";
  lines.forEach((t, i) => g.fillText(t, fs * 0.7, c.height - h + fs * 1.4 * (i + 1), c.width - fs));
  return c.toDataURL("image/jpeg", 0.62);
}
async function ride(token, mine) {
  const key = "ride." + token.slice(0, 12), S = Object.assign({ on: false, q: [], data: null, voice: true }, store.get(key, {})), box = inbox(), keep = () => store.set(key, S), shots = {}, sending = {};
  let data = S.data, pos = null, line = null, sig = "", map = null, off = false, talk = null, first = true, follow = true, flushing = false, busyAct = false, stage = "", asked = 0, away = 0, notYet = null, said = {}, lastLine = "", onward = null;
  const skip = /* @__PURE__ */ new Set(), told = /* @__PURE__ */ new Set();
  const T = (s) => {
    if (!s) return null;
    const i = s.picked_at ? viaAt(s) : -1, v = i >= 0 ? s.via[i] : null;
    return v ? { id: s.id + "v" + i, lat: v.lat, lng: v.lng, place: v.place || "the stop", who: s.name || "the passenger", phone: s.phone, hint: "", drop: true, ride: true, via: true } : T_(s);
  }, T_ = (s) => s.picked_at ? { id: s.id + "b", lat: s.lat, lng: s.lng, place: s.place, who: s.name || "the recipient", phone: s.phone, hint: s.landmark, drop: true, ride: s.kind === "ride" } : { id: s.id + "a", lat: s.from_lat, lng: s.from_lng, place: s.from_place, who: s.from_name || "the sender", phone: s.from_phone, hint: s.from_note, drop: false, ride: s.kind === "ride" };
  const sh = shell(0.4), panel = sh.panel, turn = el("div", { class: "turn", hidden: true }, el("span"), el("div", { class: "grow" }, el("b", { class: "num" }), el("span", { class: "tx" }))), chips = el("div", { style: "display:grid;gap:8px;justify-items:start;justify-self:start" }), side = el("div", { style: "display:grid;gap:8px;justify-items:end" });
  const viewBtn = el("button", { class: "round", type: "button", onclick: () => {
    compass.start();
    follow = !follow;
    awayAt = Date.now();
    aim();
  } }), voiceBtn = el("button", { class: "round", type: "button", onclick: () => {
    S.voice = !S.voice;
    keep();
    side_();
    if (S.voice) say_("Voice directions on");
    else voice.stop();
  } });
  const northBtn = el("button", { class: "round north", type: "button", onclick: () => {
    compass.start();
    S.north = !S.north;
    keep();
    follow = true;
    aim();
    toast(S.north ? "North is up" : "The map turns with you", { icon: "navigation", ms: 1800 });
  } });
  northBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.500 16 12H8Z" fill="#e0301e"/><path d="M12 21.500 8 12h8Z" fill="currentColor" opacity=".55"/></svg>';
  side.append(viewBtn, northBtn, voiceBtn);
  sh.over.append(logo(), turn, chips, side, el("button", { class: "round", type: "button", "aria-label": "Your account", onclick: () => accountMenu("rider", { busy: () => open().length > 0, off: () => rpc("dl_rider_online", { token, up: false }, true) }) }, ic("user")));
  const side_ = () => {
    viewBtn.className = follow ? "round" : "primary recentre";
    viewBtn.replaceChildren(ic(follow ? "route" : "navigation"), follow ? "" : "Re-centre");
    viewBtn.setAttribute("aria-label", follow ? "Show the whole route" : "Re-centre on my position");
    northBtn.setAttribute("aria-label", S.north ? "North is up. Turn the map with me" : "The map turns with you. Keep north up");
    voiceBtn.replaceChildren(ic(S.voice ? "volume-2" : "volume-x"));
    voiceBtn.setAttribute("aria-label", S.voice ? "Turn voice off" : "Turn voice on");
    side.hidden = stage !== "drive";
  };
  $("#app").replaceChildren(sh.root);
  panel.append(el("div", { class: "body" }, el("p", { class: "hint" }, "Loading your run…")));
  const open = () => data.stops.filter((s) => ["waiting", "next", "arrived"].includes(s.status)), cur = () => data && (data.stops.find((s) => s.status === "arrived") || data.stops.find((s) => s.status === "next")) || null, get = (id) => data.stops.find((x) => x.id === id);
  const here = () => pos && Date.now() - pos.t < 6e4 ? { lat: pos.lat, lng: pos.lng, acc: pos.acc } : null, oops = (e) => toast(e.message || "That did not work. Try again.", { kind: "bad" });
  const say_ = (t, now) => {
    if (S.voice) voice.say(t, now);
  }, soon = (m) => m >= 950 ? Math.round(m / 100) / 10 + " kilometres".slice(0, Math.round(m / 100) === 10 ? 10 : 11) : Math.max(50, Math.round(m / 50) * 50) + " metres", said_ = (n) => n.type > 3 && n.type < 7 ? "you will reach the destination" : n.text.charAt(0).toLowerCase() + n.text.slice(1);
  voice.subs.add(() => {
    chipSig = null;
    data && warn(target(), where());
  });
  const pics = (id, k) => (shots[id + k] ? [shots[id + k]] : []).concat(shots[id + k] ? [] : data.photos.filter((p) => p.s === id && p.k === k)).slice(-1);
  const wait = (stop, name, a) => {
    if (name === "atpickup") {
      const m = metres(a, { lat: stop.from_lat, lng: stop.from_lng });
      if (!a.sure && m > 120) return { ok: false, far: Math.round(m) };
    }
    S.q.push({ stop: stop.id, act: name, d: { ...a, offline: clock(Date.now()) } });
    const s = get(stop.id);
    if (name === "done" || name === "failed") {
      s.status = name;
      s.closed_at = (/* @__PURE__ */ new Date()).toISOString();
    }
    if (name === "atpickup") {
      s.at_pickup = (/* @__PURE__ */ new Date()).toISOString();
      name = "next";
    }
    if (name === "next") {
      data.stops.forEach((x) => {
        if (["next", "arrived"].includes(x.status)) x.status = "waiting";
      });
      s.status = "next";
    }
    if (name === "arrived" || name === "endhere") s.status = "arrived";
    if (name === "via" || name === "viago") {
      const v = s.via[viaAt(s)];
      if (v) v[name === "via" ? "at" : "out"] = (/* @__PURE__ */ new Date()).toISOString();
    }
    if (name === "got") s.got_at = (/* @__PURE__ */ new Date()).toISOString();
    if (name === "paid") {
      const e = s.picked_at ? "door" : "pickup";
      s.paid = { ...s.paid, [e]: { how: a.how, amt: e === "pickup" ? atPick(s) : toPay(s), at: (/* @__PURE__ */ new Date()).toISOString() } };
    }
    hold();
    return { queued: true };
  };
  const hold = () => {
    S.data = data;
    keep();
  };
  async function act(stop, name, d = {}) {
    const a = { ...d, ...d.lat == null && name !== "say" ? here() || {} : {} };
    if (S.q.length && name !== "say") return wait(stop, name, a);
    try {
      return await rpc("dl_rider_act", { token, stop: stop.id, act: name, d: a });
    } catch (e) {
      if (!e.offline || ["say", "movepin", "stopyes", "stopno", "askend", "unend"].includes(name)) throw e;
      return wait(stop, name, a);
    }
  }
  async function did(stop, name, d) {
    if (busyAct) return null;
    busyAct = true;
    try {
      const r = await act(stop, name, d);
      if (!r.queued) await P.now();
      else draw();
      return r;
    } catch (e) {
      oops(e);
      return null;
    } finally {
      busyAct = false;
    }
  }
  async function sendPhoto(x) {
    const r = x.id ? { id: x.id } : await rpc("dl_rider_photo", { token, stop: x.stop, kind: x.photo, d: x.d });
    x.id = r.id;
    const blob = await (await fetch(x.data)).blob();
    let up;
    try {
      up = await fetch(CONFIG.db + "/functions/v1/delivery-photo?id=" + r.id, { method: "POST", headers: { apikey: CONFIG.dbKey, "Content-Type": "image/jpeg" }, body: blob });
    } catch (e) {
      const e2 = new Error("No connection.");
      e2.offline = true;
      throw e2;
    }
    if (!up.ok) {
      const t = await up.text();
      if (!/duplicate|already exists/i.test(t)) {
        x.id = null;
        const e = new Error("The photo could not be saved. Try again.");
        e.offline = up.status >= 500;
        throw e;
      }
    }
    await rpc("dl_rider_photo_done", { token, photo: r.id });
  }
  async function flush() {
    if (flushing) return;
    flushing = true;
    try {
      while (S.q.length) {
        const a = S.q[0];
        try {
          if (a.photo) await sendPhoto(a);
          else {
            const r = await rpc("dl_rider_act", { token, stop: a.stop, act: a.act, d: a.d });
            if (r.ok === false && r.far) toast("Your saved arrival was " + fmtD(r.far) + " from the pin, so it was not accepted.", { kind: "bad" });
          }
        } catch (e) {
          if (e.offline) break;
          toast("A saved update was refused: " + e.message, { kind: "bad", ms: 8e3 });
        }
        S.q.shift();
        keep();
        if (!S.q.length) toast("Back online. Everything is sent.", { kind: "ok" });
      }
    } finally {
      flushing = false;
    }
  }
  async function photo(s, kind, after) {
    const p = here();
    if (!p) return toast("Waiting for your GPS position. Step into the open for a moment.", { kind: "bad", icon: "locate-fixed" });
    if (p.acc > 100) return toast("GPS is only accurate to " + p.acc + " m. Step into the open and try again.", { kind: "bad", icon: "locate-fixed" });
    const f = await takeFile();
    if (!f) return;
    if (f.lastModified && Date.now() - f.lastModified > 3e5) return toast("That is an old picture. Take a new photo of the package now.", { kind: "bad", icon: "camera" });
    const q = here() || p, now = /* @__PURE__ */ new Date();
    let src;
    try {
      src = await stamp(f, [(kind === "pickup" ? "PICKUP: " : "DELIVERY: ") + (s.name || "Stop " + s.seq), now.toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) + "   " + q.lat.toFixed(5) + ", " + q.lng.toFixed(5)]);
    } catch (e) {
      return oops(e);
    }
    const far = Math.round(metres(q, kind === "pickup" ? { lat: s.from_lat, lng: s.from_lng } : s));
    const use = async () => {
      const k = s.id + kind, x = { stop: s.id, photo: kind, data: src, d: { ...q, taken: now.toISOString() } };
      sending[k] = 1;
      shots[k] = { id: "l" + k + now.getTime(), s: s.id, k: kind, la: q.lat, lo: q.lng, acc: q.acc, far, at: now, src };
      redraw();
      after && after();
      try {
        if (S.q.length) throw Object.assign(new Error(""), { offline: true });
        await sendPhoto(x);
        get(s.id).picked_at = get(s.id).picked_at || now.toISOString();
        toast(kind === "pickup" ? "Pickup photo saved" : "Delivery photo saved", { kind: "ok", icon: "camera", ms: 2200 });
      } catch (e) {
        if (e.offline) {
          x.d.taken = now.toISOString();
          S.q.push(x);
          get(s.id).picked_at = get(s.id).picked_at || now.toISOString();
          hold();
          toast("No signal. The photo is kept and will be sent later.", { icon: "wifi-off" });
        } else {
          delete shots[k];
          oops(e);
        }
      }
      delete sending[k];
      redraw();
      after && after();
    };
    const d = openDialog("Is the package clear?", el("div", { class: "db stack" }, el("img", { class: "full", src, alt: "Photo you just took" }), far > 150 && el("p", { class: "msg" }, "You are " + fmtD(far) + " from the " + (kind === "pickup" ? "pickup point" : "drop-off pin") + ". The office will see this.")), el("div", { class: "foot" }, el("button", { type: "button", onclick: () => {
      d.close();
      photo(s, kind, after);
    } }, "Retake"), el("button", { class: "primary", type: "button", onclick: () => {
      d.close();
      use();
    } }, ic("check"), "Use photo")));
  }
  let watch = null, lock = null;
  const awake = async () => {
    try {
      if (S.on && !document.hidden && navigator.wakeLock) lock = await navigator.wakeLock.request("screen");
    } catch (e) {
    }
  };
  document.addEventListener("visibilitychange", awake);
  const moving = () => pos && pos.spd > 1.8 && pos.head != null && !isNaN(pos.head);
  let straight = null, lastWay = null, headAt = 0, zoomed = 16, holdZoom = 0, awayAt = 0, bendKey = "";
  /* direction of the road just ahead of the driver */
  const roadWay = (r) => {
    if (!r || r.d > 30 || !line) return null;
    const a = along(r.at), b = along(r.at + 14);
    return metres(a, b) > 3 ? bearing(a, b) : null;
  };
  const along = (m) => {
    const c = line.cum, p = line.path;
    let i = 1;
    while (i < c.length - 1 && c[i] < m) i++;
    const k = Math.max(0, Math.min(1, (m - c[i - 1]) / (c[i] - c[i - 1] || 1)));
    return { lat: p[i - 1].lat + (p[i].lat - p[i - 1].lat) * k, lng: p[i - 1].lng + (p[i].lng - p[i - 1].lng) * k };
  };
  /* moving: GPS, steadied by the road. standing: the compass, once it can be trusted */
  function facing(w) {
    const road_ = roadWay(w && w.r);
    if (moving()) return lastWay = road_ != null && Math.abs(turn180(road_ - pos.head)) < 25 ? road_ : pos.head;
    if (compass.deg != null && !compass.bad && (compass.sure > 2 || lastWay == null)) return compass.deg;
    return lastWay != null ? lastWay : road_ != null ? road_ : compass.deg || 0;
  }
  const nextTurn = (w) => w && w.r && w.r.d < 80 && line && line.turns.find((x, i) => i > 0 && line.cum[x.i] > w.r.at + 6) || null;
  /* closer before a turn, wider on a long straight */
  function zoomFor(w) {
    const n = nextTurn(w), m = n ? line.cum[n.i] - w.r.at : Infinity, v = pos && pos.spd || 0, near = Math.max(110, Math.min(200, v * 11));
    const z = m <= near ? 18 : m <= near + 170 ? 17 : 16;
    if (z >= zoomed) holdZoom = Date.now();
    if (z > zoomed || z < zoomed && Date.now() - holdZoom > 2500) zoomed = z;
    return zoomed;
  }
  function drawBend(w) {
    const n = nextTurn(w), at = n && line.cum[n.i], on = n && !(n.type > 3 && n.type < 7) && ![8, 17, 22].includes(n.type) && at - w.r.at < 300, k = on ? line.t + ":" + n.i : "";
    if (k === bendKey) return;
    bendKey = k;
    if (!on) return map.bend(null);
    const end = Math.min(line.cum[line.cum.length - 1], at + 26), a = Math.max(0, at - 24);
    map.bend([along(a), ...line.path.filter((p, i) => line.cum[i] > a && line.cum[i] < end), along(end)]);
  }
  compass.subs.add(() => {
    if (!map || !pos || moving()) return;
    const t = Date.now();
    if (t - headAt < 220) return;
    headAt = t;
    const d = facing(where());
    if (stage === "drive" && follow) map.head(S.north ? 0 : d, d);
    else map.spin("van", d);
    northBtn.firstElementChild.style.rotate = stage === "drive" && follow && !S.north ? -d + "deg" : "";
  });
  function start() {
    S.on = true;
    keep();
    awake();
    if (watch != null || !navigator.geolocation) return;
    watch = navigator.geolocation.watchPosition((p) => {
      pos = { lat: round6(p.coords.latitude), lng: round6(p.coords.longitude), acc: Math.round(p.coords.accuracy), spd: p.coords.speed || 0, head: p.coords.heading, t: Date.now() };
      if (pos.spd > 3 && pos.acc < 30 && moving()) {
        if (straight != null && Math.abs(turn180(pos.head - straight)) < 8) compass.learn(pos.head);
        straight = pos.head;
      }
      tick();
    }, (e) => {
      if (e.code === 1) {
        S.on = false;
        keep();
        navigator.geolocation.clearWatch(watch);
        watch = null;
        redraw();
        popup({ icon: "locate-fixed", kind: "warn", title: "Location is off", text: "Allow location for this page in your browser settings. Photos, directions and arrival all need it." });
      }
    }, { enableHighAccuracy: true, maximumAge: 0 });
  }
  let asking = false;
  const target = () => stage === "drive" ? T(cur()) : null;
  let ahead = null, best = 0, hops = 0, hopAt = 0;
  const wild = () => !pos || pos.acc > 150, going = () => pos.spd > 2.5 && pos.head != null && !isNaN(pos.head) ? { hd: pos.head } : {};
  const fetchRoad = (s) => drive([{ lat: pos.lat, lng: pos.lng, ...going() }, s], Date.now(), data.vehicle, true, 4e3);
  function guess(s) {
    if (ahead && ahead.id === s.id && Date.now() - ahead.t < 6e3 || asking || Date.now() - asked < 2500 || wild()) return;
    const a = ahead = { id: s.id, lat: s.lat, lng: s.lng, t: Date.now(), got: fetchRoad(s) };
    a.got.catch(() => {
      if (ahead === a) ahead = null;
    });
  }
  async function road(why) {
    const s = target(), off_ = why === "off";
    if (!s || wild() || asking || Date.now() - asked < (off_ ? Math.min(15e3, 1500 * 2 ** hops) : 8e3)) return;
    asking = true;
    asked = Date.now();
    if (off_) {
      hops = asked - hopAt < 25e3 ? hops + 1 : 0;
      hopAt = asked;
    }
    let gone;
    const slow = off_ && setTimeout(() => {
      gone = toast("You left the route", { sub: "Finding a new one…", icon: "rotate-cw", ms: 9e3 });
      say_("Finding a new route");
    }, 600);
    try {
      const a = ahead;
      ahead = null;
      const r = await (off_ && a && a.id === s.id && a.lat === s.lat && a.lng === s.lng && Date.now() - a.t < 6e3 ? a.got : fetchRoad(s)), cum = addUp(r.path);
      clearTimeout(slow);
      gone && gone();
      if (target() && target().id === s.id) {
        line = { id: s.id, lat: s.lat, lng: s.lng, path: r.path, cum, s: r.legs[0].s, turns: r.turns || [], t: Date.now() - (r.rough ? 285e3 : 0), gap: Math.max(0, metres(pos, r.path[0]) - 10) };
        said = {};
        away = 0;
        best = 0;
        if (off_) toast("New route", { sub: fmtD(cum[cum.length - 1]) + ", " + fmtT(Math.max(60, line.s)), kind: "ok", icon: "route" });
      }
    } catch (e) {
      clearTimeout(slow);
      gone && gone();
      if (!line) toast("No route yet. We will keep trying.", { kind: "bad" });
    }
    asking = false;
    tick();
  }
  function strayed(w, s) {
    const r = w.r, a = line.path[r.i], b = line.path[r.i + 1], turned = pos.acc <= 25 && !line.gap && going().hd != null && a && b && Math.abs((pos.head - bearing(a, b) + 540) % 360 - 180) > 50, lim = turned ? 7 + pos.acc * 0.5 : 20 + Math.min(pos.acc, 40) * 0.6 + Math.min(line.gap || 0, 120);
    if (pos.acc > 80) return;
    if (r.d < lim) best = Math.max(best, r.at);
    const wrong = r.d < lim && pos.spd > 2 && best - r.at > 40 + pos.acc;
    if (r.d > lim || wrong) {
      guess(s);
      if (++away >= 2 || r.d > 50 + pos.acc + (line.gap || 0)) road("off");
    } else {
      away = 0;
      if (Date.now() - line.t > 3e5) road();
    }
  }
  function where() {
    const s = target();
    if (!s || !pos) return null;
    if (!line || line.id !== s.id) return { m: metres(pos, s), s: null };
    const r = onRoad(line, pos), tot = line.cum[line.cum.length - 1] || 1, m = Math.max(0, tot - r.at);
    return { m, s: line.s * m / tot, r };
  }
  function tick() {
    if (!data) return;
    const s = target(), w = where();
    if (s && pos) {
      if (!line || line.id !== s.id || line.lat !== s.lat || line.lng !== s.lng) road();
      else if (w.r) strayed(w, s);
    }
    marks();
    aim(true);
    live(w);
    arriveCheck(s, w);
    warn(s, w);
  }
  function live(w) {
    const s = target(), d = panel.querySelector(".left-m"), t = panel.querySelector(".left-s");
    if (d && w) {
      d.textContent = fmtD(w.m);
      t.textContent = w.s != null ? "about " + fmtT(Math.max(60, w.s)) : "straight line";
    }
    const n = s ? nextTurn(w) : null;
    turn.hidden = !n;
    if (!n) return;
    const m = line.cum[n.i] - w.r.at, k = line.t + ":" + n.i;
    if (turn.dataset.k !== k) {
      turn.dataset.k = k;
      turn.firstChild.replaceChildren(ic(TURN[n.type] || "arrow-up"));
      turn.querySelector(".tx").textContent = n.text;
    }
    turn.querySelector("b").textContent = fmtD(m);
    const end = n.type > 3 && n.type < 7, near = Math.max(40, Math.min(90, (pos.spd || 0) * 5));
    if (m <= near) {
      if (!said[k + "b"]) {
        said[k + "b"] = 1;
        if (!end) say_(n.text, true);
      }
    } else if (m <= 230) {
      if (!said[k + "a"]) {
        said[k + "a"] = said[k + "c"] = 1;
        say_("In " + soon(m) + ", " + said_(n));
      }
    } else if (!said[k + "c"]) {
      said[k + "c"] = 1;
      say_("In " + soon(m) + ", " + said_(n));
    }
  }
  function arriveCheck(s, w) {
    if (!s || !pos || pos.acc > 50) return;
    const o = cur();
    const d = metres(pos, s);
    if (notYet === s.id && d > 150) notYet = null;
    if (d <= 45 && notYet !== s.id && !busyAct && !popNow) {
      notYet = s.id;
      say_("You have arrived", true);
      popup({ icon: "map-pin", buzz: 1, title: "You have arrived", text: (s.via ? "Stop for " : s.ride ? s.drop ? "End the trip for " : "Pick up " : s.drop ? "Deliver to " : "Collect from ") + s.who + (s.hint ? ". Look for: " + s.hint : "") + ".", actions: [{ label: s.via ? "I am at the stop" : s.drop ? "I am at the drop-off" : "I am at the pickup", primary: true, on: () => arrive(o) }, { label: "Not yet", quiet: true }] });
    }
  }
  let chipSig = "";
  function warn(s, w) {
    const c = [];
    if (S.voice && stage === "drive" && !voice.ready()) c.push(["volume-2", "Tap to hear directions", () => voice.tap()]);
    if (S.on && stage !== "idle") {
      if (off || S.q.length) c.push(["wifi-off", "No signal. " + (S.q.length ? S.q.length + " saved to send later" : "Updates will be saved"), null]);
      if (compass.on && compass.bad && !moving()) c.push(["navigation", "Move your phone in a figure 8 to set the compass", null]);
      if (!pos || pos.acc > 80) c.push(["locate-fixed", pos ? "Weak GPS, accurate to " + pos.acc + " m" : "Finding your position…", null]);
    }
    const k = JSON.stringify(c.map((x) => x[1]));
    if (k === chipSig) return;
    chipSig = k;
    chips.replaceChildren(...c.map((x) => x[2] ? el("button", { class: "chip", type: "button", onclick: x[2] }, ic(x[0]), x[1]) : el("div", { class: "chip" }, ic(x[0]), x[1])));
  }
  function marks() {
    if (!map || !data) return;
    const c = cur(), m = [];
    for (const s of open()) {
      const on = s === c;
      (s.via || []).forEach((v, i) => {
        if (!v.out) m.push({ key: s.id + "v" + i, lat: v.lat, lng: v.lng, icon: "flag", kind: i === viaAt(s) && s.picked_at ? "now" : "gate", title: "Stop: " + v.place });
      });
      if (!s.picked_at) m.push({ key: s.id + "a", lat: s.from_lat, lng: s.from_lng, icon: s.kind === "ride" ? "user" : "package", kind: on ? "now" : "", title: "Pickup: " + s.from_place });
      if (s.picked_at || on) m.push({ key: s.id + "b", lat: s.lat, lng: s.lng, icon: "map-pin", kind: on && s.picked_at ? "now" : "gate", title: "Drop-off: " + s.place });
    }
    if (stage === "idle") for (const o of offers()) m.push({ key: "o" + o.id, ...o.a, icon: o.kind === "ride" ? "user" : "package", kind: "now", title: money(+o.fee), click: () => offer(o) });
    if (pos) m.push({ key: "van", lat: pos.lat, lng: pos.lng, vehicle: data.vehicle, kind: "van", title: "You", to: T(c), deg: facing(where()) });
    map.marks(m);
    const t = T(c), L = stage === "drive" && line && t && line.id === t.id ? line : null;
    const more = L && (!t.drop || t.via), oid = c && t.id + (c.via || []).length, N = more && onward && onward.id === oid ? onward.path : null;
    if (more && (!onward || onward.id !== oid)) {
      const o = onward = { id: oid, path: null };
      drive([t, ...(c.via || []).filter((v) => !v.out && (v.lat !== t.lat || v.lng !== t.lng)), c], Date.now(), data.vehicle).then((r) => {
        o.path = r.path;
        marks();
      }).catch(() => {
        setTimeout(() => {
          if (onward === o) onward = null;
        }, 3e4);
      });
    }
    const lk = L ? [L.t, !!N, t.drop].join() : "";
    if (lk !== lastLine) {
      map.line(L && L.path, [], !calm() && (!lastLine || !L || !lastLine.startsWith(L.t)), L && ROUTE[t.drop ? "trip" : "pickup"], N);
      lastLine = lk;
    }
  }
  function aim(soft) {
    if (!map || !data) return;
    /* a driver who looked around the map gets the driving view back without touching the phone */
    if (stage === "drive" && !follow && soft && moving() && pos.spd > 3 && Date.now() - awayAt > 15e3) follow = true;
    side_();
    const t = T(cur());
    if (stage === "drive" && follow && pos) {
      const w = where(), d = facing(w), up = S.north ? 0 : d;
      map.nav(pos, { z: zoomFor(w), deg: up, car: d, vehicle: data.vehicle });
      drawBend(w);
      northBtn.firstElementChild.style.rotate = -up + "deg";
      first = false;
      return;
    }
    map.free();
    northBtn.firstElementChild.style.rotate = "";
    if (stage === "idle" && pos) {
      if (soft && !first && stage === "idle") return;
      map.focus(pos, soft && !first ? null : 14);
      first = false;
    } else if (first || !soft) {
      if (!pos && !t) map.focus(GH, 14);
      else map.fit([pos, t].filter(Boolean));
      first = !pos;
    }
  }
  const arrive = (s, sure) => {
    compass.start();
    const p = here();
    if (!p) return toast("Your phone has not found your position yet. Wait a moment in the open.", { kind: "bad", icon: "locate-fixed" });
    const t = T(s);
    did(s, t.via ? "via" : t.drop ? "arrived" : "atpickup", sure ? { ...p, sure: 1 } : p).then((r) => {
      if (r && r.ok === false) popup({ icon: "map-pin", kind: "warn", title: "You are " + fmtD(r.far) + " away", text: "This is too far from the pin to mark as arrived.", actions: [{ label: "Keep going", primary: true }, t.via ? { label: "This is the right stop", on: () => arrive(s, true) } : t.ride && t.drop && r.far > 300 ? { label: "Ask the passenger to end here", on: () => askEnd(s) } : t.drop ? { label: t.ride ? "This is the right place" : "I am at the gate, the pin is wrong", on: () => did(s, "movepin", p).then((x) => x && toast("Pin moved to where you are. The sender and the office can see this.", { kind: "ok", icon: "map-pin" })) } : { label: t.ride ? "I am with the passenger, the pin is wrong" : "I am with the sender, the pin is wrong", on: () => arrive(s, true) }] });
    });
  };
  let planning = false;
  async function plan() {
    const s = open()[0];
    if (planning || !s || cur()) return;
    planning = true;
    try {
      await go(s, true);
    } finally {
      planning = false;
    }
  }
  function leg(title, kind, text, act_) {
    if (kind === "go") act_ = null;
    line = null;
    first = true;
    follow = true;
    asked = 0;
    notYet = null;
    redraw();
    marks();
    if (kind !== "warn" && !act_) note(title + ". " + text, { icon: kind === "ok" ? "check" : "navigation" });
    else popup({ kind: kind === "go" ? "" : kind, title, text, actions: act_ || [{ label: "OK", primary: true }] });
    setTimeout(() => {
      asked = 0;
      tick();
      aim();
    }, 200);
  }
  function finished(s, ok) {
    const ride_ = s.kind === "ride";
    if (ok) say_(ride_ ? "Trip finished" : "Delivered");
    leg(ok ? ride_ ? "Trip finished" : "Delivered" : ride_ ? "Trip stopped" : "Not delivered", ok ? "ok" : "warn", ok ? "You can accept a new request." : ride_ ? "The office can see the reason." : "Take the package back to " + s.from_place + " and call " + (s.from_name || "the sender") + ".", ok || ride_ ? null : [{ label: "Call " + (s.from_name || "the sender"), icon: "phone", primary: true, href: "tel:+" + s.from_phone }, { label: "Close", quiet: true }]);
  }
  function momoForm() {
    const m = data.momo || {}, no = el("input", { type: "tel", value: m.no ? local0(m.no) : "", placeholder: "024 000 0000" }), nm = el("input", { value: m.name || data.name || "", autocomplete: "off" }), net = el("div", { class: "chipsrow" }), msg = el("div", { "aria-live": "polite" });
    let n = m.net || "MTN";
    const dn = () => net.replaceChildren(...["MTN", "Telecel", "AT"].map((x) => el("button", { type: "button", "aria-pressed": String(n === x), onclick: () => {
      n = x;
      dn();
    } }, x)));
    dn();
    const d = openDialog("Your MoMo number", el("div", { class: "db stack" }, el("p", { class: "hint" }, "Customers see this only when you are with them."), net, el("label", {}, "MoMo number", no), el("label", {}, "Name on the MoMo account", nm), msg), el("div", { class: "foot" }, el("button", { class: "primary", type: "button", onclick: async () => {
      try {
        await rpc("dl_rider_momo", { no: phoneIntl(no.value), net: n, name: nm.value.trim() }, true);
        await P.now();
        d.close();
        redraw();
        toast("MoMo number saved", { kind: "ok" });
      } catch (e) {
        msg.replaceChildren(el("p", { class: "msg bad" }, e.message));
      }
    } }, "Save")));
  }
  function payStep(s, end, amt, after) {
    const p = paidOf(s, end), k = "h" + s.id + end, h = S[k] || howOf(s, end), from = end === "pickup" ? s.from_name || "the sender" : s.name || "the recipient";
    if (p) return el("div", {}, el("b", {}, money(amt) + " received " + byHow(p.how)));
    return el(
      "div",
      { class: "stack" },
      el("b", {}, "Collect " + money(amt) + " from " + from),
      howSeg(h, "Cash or MoMo", (v) => {
        S[k] = v;
        keep();
        after();
      }),
      h === "momo" && (data.momo ? momoCard(data.momo) : el("button", { type: "button", onclick: momoForm }, "Add your MoMo number")),
      h === "momo" && el("p", { class: "hint" }, "Check your own MoMo balance first. A payment text message can be fake."),
      el("button", { class: "primary", type: "button", onclick: async (e) => {
        e.currentTarget.disabled = true;
        await did(s, "paid", { how: h });
        after();
      } }, ic("check"), "I have received " + money(amt))
    );
  }
  const prog = (n, ride2) => el("div", { class: "prog" }, [1, 2, 3, 4].map((i) => el("i", { class: i <= n ? "on" : "" })), el("span", {}, "Step " + n + " of 4: " + (ride2 ? ["go to the passenger", "start the trip", "drive to the drop-off", "get paid and finish"] : ["go to the pickup", "collect the package", "deliver it", "hand it over"])[n - 1]));
  let hand = null, startCode = "";
  const vehicleForm = () => {
    if (open().length) return toast("Finish your trip first.", { kind: "bad" });
    const d = openDialog("Your photos and vehicle", el("div", { class: "db stack" }, docsForm(mine, (m) => {
      mine = m;
      d.close();
      toast("Sent. The office checks it within 48 hours.", { kind: "ok" });
      sig = "";
      P.now();
      redraw();
    })));
  };
  const refresh = poll(async () => {
    var _a, _b, _c, _d;
    if (!sh.root.isConnected) return refresh.end();
    if (((_a = mine == null ? void 0 : mine.docs) == null ? void 0 : _a.state) === "ok" || !(mine == null ? void 0 : mine.docs)) return;
    try {
      const m = (await rpc("dl_me", {}, true)).me;
      if (m && ((_b = m.docs) == null ? void 0 : _b.state) !== ((_c = mine.docs) == null ? void 0 : _c.state)) {
        mine = m;
        sig = "";
        redraw();
        if (((_d = m.docs) == null ? void 0 : _d.state) === "ok") toast("The office checked your photos", { kind: "ok" });
      }
    } catch (e) {
    }
  }, 3e4);
  function plateForm() {
    if (!(mine == null ? void 0 : mine.docs)) return vehicleForm();
    const o = mine.docs, msg = el("div", { "aria-live": "polite" }), bike = data.vehicle === "bike";
    const d = openDialog("Carry passengers", el("div", { class: "db stack" }, el("p", {}, bike ? "To carry passengers by okada you need:" : "To carry passengers by car you need:"), el("ul", { style: "margin:0;padding-left:20px;display:grid;gap:6px" }, (bike ? ["A DVLA commercial rider's licence", "Your motorbike registered for commercial use", "A second helmet for the passenger"] : ["A valid driver's licence for carrying passengers", "Your car's registration, roadworthy and insurance papers"]).map((t) => el("li", {}, t))), el("p", { class: "hint" }, "Show these to the office. They approve you before your first ride."), el("p", {}, "Your vehicle: " + o.colour.toLowerCase() + " " + o.make + ", ", el("b", { class: "plate" }, o.plate)), msg), el("div", { class: "foot row fill" }, el("button", { type: "button", onclick: () => {
      d.close();
      vehicleForm();
    } }, "Other vehicle"), el("button", { class: "primary", type: "button", onclick: async () => {
      try {
        await rpc("dl_rider_vehicle", { plate: o.plate, look: o.colour + " " + o.make }, true);
        await P.now();
        d.close();
        redraw();
      } catch (e) {
        msg.replaceChildren(el("p", { class: "msg bad" }, e.message));
      }
    } }, "Ask the office")));
  }
  async function startTrip(s, msg) {
    if (!/^\d{4}$/.test(startCode)) return;
    try {
      const r = await rpc("dl_rider_act", { token, stop: s.id, act: "start", d: { code: startCode, ...here() || {} } });
      startCode = "";
      if (r.wrong) {
        redraw();
        return toast("Wrong code. " + r.left + (r.left === 1 ? " try" : " tries") + " left. Is this the right passenger?", { kind: "bad" });
      }
      await P.now();
      line = null;
      leg("Trip started", "go", "Drive to " + s.place + ".", [{ label: "Start driving", primary: true }]);
    } catch (e) {
      if (e.offline) return toast("You need signal to start a trip. Move to a spot with signal.", { kind: "bad", icon: "wifi-off" });
      oops(e);
    }
  }
  async function endTrip(s) {
    if (await did(s, "done")) finished(s, true);
  }
  function handOver(s) {
    const due = toPay(s);
    let paid = due === 0;
    const code = el("input", { class: "codein", inputMode: "numeric", maxLength: 4, autocomplete: "off", placeholder: "0000", "aria-label": "Customer's code" }), why = el("input", { placeholder: "Left with the security man", "aria-label": "Who took the package" }), m = el("div", { "aria-live": "assertive" }), pic = el("div", { class: "stack" }), go2 = el("button", { class: "primary big1", type: "button" }, "Confirm delivery");
    let paySig = "";
    const has = () => pics(s.id, "delivery").length > 0, r1 = el("div", { class: "do" + (paid ? " ok" : "") }), r2 = el("div", { class: "do" }), r3 = el("div", { class: "do" });
    let noCode = false;
    let shown = "";
    const mark = (r, ok, t) => {
      if (!r.firstChild || r.dataset.ok === String(ok)) return;
      r.dataset.ok = ok;
      r.className = "do" + (ok ? " ok" : "");
      r.firstChild.replaceChildren(ok ? ic("check") : t);
    };
    const upd = () => {
      const f = get(s.id) || s;
      paid = due === 0 || !!paidOf(f, "door");
      const ps = JSON.stringify([f.paid, f.pay_how, S["h" + s.id + "door"], data.momo]);
      if (due > 0 && ps !== paySig) {
        paySig = ps;
        r1.replaceChildren(r1.firstChild || el("i", {}), payStep(f, "door", due, upd));
        r1.dataset.ok = "";
      }
      const x = pics(s.id, "delivery"), n = toPay(s) > 0 ? 1 : 0;
      mark(r1, paid, "1");
      mark(r2, has(), String(1 + n));
      mark(r3, noCode ? !!why.value.trim() : /^\d{4}$/.test(code.value), String(2 + n));
      const now = JSON.stringify([x.map((p) => p.id), !!sending[s.id + "delivery"]]);
      if (now !== shown) {
        shown = now;
        pic.replaceChildren(el("b", {}, "Photo of the package here"), x.length ? el("div", { class: "row" }, x.map((p) => shot(p, s.name)), sending[s.id + "delivery"] && el("span", { class: "spin" }), el("button", { class: "quiet", type: "button", onclick: () => photo(s, "delivery", upd) }, "Retake")) : el("button", { type: "button", onclick: () => photo(s, "delivery", upd) }, ic("camera"), "Take photo"));
      }
      go2.disabled = !paid || !has() || !!sending[s.id + "delivery"] || (noCode ? !why.value.trim() : !/^\d{4}$/.test(code.value));
    };
    code.oninput = () => {
      code.value = code.value.replace(/\D/g, "");
      m.replaceChildren();
      upd();
    };
    why.oninput = upd;
    r2.append(el("i", {}), pic);
    const codeWrap = el("div", { class: "stack" });
    r3.append(el("i", {}), codeWrap);
    const drawCode = () => {
      codeWrap.replaceChildren(el("b", {}, noCode ? "Who took the package?" : "Customer's 4-digit code"), noCode ? why : code, noCode ? el("p", { class: "hint" }, "The office and customer will see that no code was given.") : "", el("button", { class: "quiet", type: "button", style: "justify-self:start", onclick: () => {
        noCode = !noCode;
        drawCode();
        upd();
      } }, noCode ? "I have the code" : "The customer has no code"));
    };
    go2.onclick = async () => {
      go2.disabled = true;
      let r;
      try {
        r = await act(s, "done", noCode ? { body: why.value.trim() } : { code: code.value });
      } catch (e) {
        m.replaceChildren(el("p", { class: "msg bad" }, e.message));
        return upd();
      }
      if (r.wrong) {
        code.classList.remove("shake");
        void code.offsetWidth;
        code.classList.add("shake");
        code.value = "";
        m.replaceChildren(el("p", { class: "msg bad" }, "Wrong code. " + r.left + (r.left === 1 ? " try" : " tries") + " left."));
        return upd();
      }
      d.close();
      if (!r.queued) await P.now();
      finished(s, true);
    };
    drawCode();
    upd();
    hand = upd;
    const d = openDialog("Hand over to " + (s.name || "customer"), el("div", { class: "db" }, toPay(s) > 0 && r1, r2, r3, m), el("div", { class: "foot" }, go2));
    d.addEventListener("close", () => {
      hand = null;
    });
  }
  const pick = (title, l, fn) => {
    const d = openDialog(title, el("div", { class: "db stack" }, l.map((r) => el("button", { type: "button", onclick: () => {
      d.close();
      fn(r);
    } }, r))));
  };
  const answer = async (s, yes) => {
    const a = s.ask;
    dropPop();
    if (await did(s, yes ? "stopyes" : "stopno", { n: a.n })) {
      line = null;
      asked = 0;
      onward = null;
      redraw();
      marks();
      tick();
      toast(yes ? "Stop added. The price is now " + money(a.fee) : "You said no to the stop");
    }
  };
  const endHere = async (s) => {
    dropPop();
    if (await did(s, "endhere")) {
      say_("Trip ended");
      redraw();
    }
  };
  const askEnd = (s) => popup({ title: "Ask to end the trip here?", text: "The passenger must agree. They still pay " + money(toPay(s)) + '. If your vehicle broke down, choose "Stop the trip" instead.', actions: [{ label: "Ask the passenger", primary: true, on: () => did(s, "askend").then((r) => r && toast("Asked. Wait for the passenger to agree.")) }, { label: "Keep driving", quiet: true }] });
  const stopAsk = (s, big) => s.ask && s.status !== "arrived" && el("div", { class: big ? "stack" : "askbox" }, !big && el("b", {}, "Passenger asks for a stop"), el("div", { class: "route" }, el("p", {}, el("i", { class: "dot v" }), el("span", {}, s.ask.place, pos && el("small", {}, fmtD(metres(pos, s.ask)) + " from you")))), el("p", {}, el("span", { class: "disp num" }, money(s.ask.fee)), el("span", { class: "hint" }, " instead of " + money(+s.fee) + ", " + (+s.ask.km).toFixed(1) + " km in all")), !big && el("div", { class: "row fill" }, el("button", { type: "button", onclick: () => answer(s, false) }, "No"), el("button", { class: "primary", type: "button", onclick: () => answer(s, true) }, "Add stop")));
  const endAsk = (s) => s.end_ask === "passenger" && s.status !== "arrived" ? el("div", { class: "askbox" }, el("b", {}, "Passenger wants to end the trip here"), el("p", {}, "Stop where it is safe. They pay the full " + money(toPay(s)) + "."), el("button", { class: "primary", type: "button", onclick: () => endHere(s) }, "We have stopped, end trip")) : s.end_ask === "driver" && s.status !== "arrived" ? el("div", { class: "askbox" }, el("b", {}, "Waiting for the passenger to agree to end here"), el("button", { type: "button", onclick: () => did(s, "unend") }, "Continue the trip")) : null;
  let heard = "";
  function requests() {
    const s = cur();
    if (!s || s.kind !== "ride" || s.status === "arrived") return;
    const k = s.ask ? s.ask.n : s.end_ask === "passenger" ? s.id + "end" : "";
    if (!k || k === heard) return;
    heard = k;
    if (s.ask) {
      say_("The passenger asks for a stop");
      popup({ title: "Add a stop?", buzz: 1, body: stopAsk(s, true), actions: [{ label: "Yes, add the stop", primary: true, on: () => answer(s, true) }, { label: "No", on: () => answer(s, false) }] });
    } else {
      say_("The passenger wants to end the trip here. Stop where it is safe.");
      popup({ title: "Passenger wants to end the trip here", buzz: 1, text: "Stop where it is safe. They pay the full " + money(toPay(s)) + ".", actions: [{ label: "We have stopped, end trip", primary: true, on: () => endHere(s) }, { label: "Not yet", quiet: true }] });
    }
  }
  const giveUp = (s) => s.kind === "ride" ? pick("Why are you cancelling?", ["Passenger is not here", "Too many people", "Passenger refused the helmet", "I do not feel safe", "I have a problem"], async (r) => {
    if (await did(s, "release", { body: r })) {
      line = null;
      first = true;
      redraw();
      toast("Cancelled. Another driver can take it.");
    }
  }) : pick(paidOf(s, "pickup") ? "Give the " + money(+s.fee) + " back first. Why can you not collect it?" : "Why can you not collect it?", ["Sender is not there", "Package is not ready", "It does not fit my vehicle", "It is not allowed", "I have a problem"], async (r) => {
    if (await did(s, "release", { body: r })) {
      line = null;
      first = true;
      redraw();
      toast("Given back. Another rider can take it.");
    }
  });
  const fail = (s) => pick(s.kind === "ride" ? "Why did the trip stop?" : "Why was it not delivered?", s.kind === "ride" ? ["Passenger got off early", "Breakdown", "Accident", "I did not feel safe", "Passenger did not pay"] : ["No answer", "Wrong location", "They refused it", "They changed the time", "Package problem"], async (r) => {
    if (await did(s, "failed", { body: r })) finished(s, false);
  });
  const problem = (s) => pick("Report a problem", ["They will not pay", "They say something is wrong", "I had an accident or breakdown", "I do not feel safe here"], async (r) => {
    if (await did(s, "problem", { body: r })) toast("Reported. The office can see it now.", { kind: "ok" });
  });
  const unread = (s) => box.of(s.id).filter((m) => m.k === "msg" && m.w !== "rider" && m.id > Math.max(s.seen_rider || 0, S["r" + s.id] || 0)).length;
  function chat(s) {
    const v = chatView({ me: "rider", quick: ["I am outside", "I am 5 minutes away", "Please come outside", "I am running late", "Please call me"], send: async (t) => {
      await act(s, "say", { body: t });
      await P.now();
    } }), d = openDialog("Chat: " + (s.name || "delivery"), el("div", { class: "db" }, v.node), "", "talk");
    chatHead(d, T(s).who, s.kind === "ride" ? "Passenger" : s.picked_at ? "Receiving " + (s.item || "a package") : "Sending " + (s.item || "a package"), () => dial(s));
    talk = { s, v };
    d.addEventListener("close", () => {
      talk = null;
      redraw();
    });
    read();
  }
  function read() {
    if (!talk) return;
    const l = box.of(talk.s.id), last = l.length ? l[l.length - 1].id : 0;
    talk.v.set(l);
    if (last > (S["r" + talk.s.id] || 0)) {
      S["r" + talk.s.id] = last;
      keep();
      rpc("dl_rider_act", { token, stop: talk.s.id, act: "seen", d: { id: last } }).catch(() => {
      });
    }
  }
  const line_ = (s) => ({ api: (act2, a) => rpc("dl_call", { token, who: "rider", act: act2, stop: s.id, ...a }), name: T(s).who, phone: T(s).phone }), dial = (s) => callMenu(T(s).who, T(s).phone, () => makeCall(line_(s))), callBtn = (s) => el("button", { type: "button", onclick: () => dial(s) }, ic("phone"), "Call");
  const chatBtn = (s, c) => el("button", { class: c || "", type: "button", onclick: () => chat(s) }, ic("message-circle"), "Chat", unread(s) > 0 && el("span", { class: "badge" }, String(unread(s))));
  const nav = (t) => "https://www.google.com/maps/dir/?api=1&destination=" + t.lat + "%2C" + t.lng + "&travelmode=" + (data.vehicle === "bike" ? "two-wheeler" : "driving") + "&dir_action=navigate";
  async function go(s, quiet) {
    if (await did(s, "next")) {
      line = null;
      first = true;
      follow = true;
      notYet = null;
      asked = 0;
      redraw();
      tick();
      aim();
      const t = T(get(s.id) || s);
      say_(t.via ? "go stop" : t.drop ? t.ride ? "go trip" : "go dropoff" : "go pickup");
      if (!quiet) toast((t.drop ? "Now delivering to " : "Now collecting from ") + t.place, { icon: "route" });
    }
  }
  const redraw = () => {
    sig = "";
    draw();
  };
  const offers = () => (data && data.offers || []).filter((o) => !skip.has(o.id)), dist_ = (o) => o.away != null ? fmtD(o.away) + " from you" : "";
  const ab = (o) => el("div", { class: "route" }, el("p", {}, el("i", { class: "dot a" }), el("span", {}, o.from || "Pickup", el("small", {}, dist_(o)))), ...(o.via || []).map((v) => el("p", {}, el("i", { class: "dot v" }), el("span", {}, v || "Stop"))), el("p", {}, el("i", { class: "dot b" }), el("span", {}, o.to || "Drop-off", el("small", {}, (+o.km).toFixed(1) + " km trip"))));
  const LOCK = "End your current trip before you accept another.";
  const take = async (o) => {
    if (open().length) return toast(LOCK, { kind: "bad" });
    try {
      await rpc("dl_rider_accept", { token, stop: o.id }, true);
      skip.add(o.id);
      say_("Accepted");
      await P.now();
      await plan();
    } catch (e) {
      if (!e.offline) skip.add(o.id);
      oops(e);
      await P.now();
      redraw();
      marks();
    }
  };
  const offer = (o, ms) => {
    const lock2 = open().length > 0;
    popup({ title: money(+o.fee) + (o.kind === "ride" ? " ride" : " delivery"), buzz: ms ? 1 : 0, ms, text: (o.kind === "ride" ? o.item.charAt(0).toUpperCase() + o.item.slice(1) : o.item) + (+o.cash > 0 ? ". Collect " + money(+o.cash) + " for the item" : "") + ". Paid " + byHow(howOf(o, o.pay_by === "sender" ? "pickup" : "door")) + ".", body: el("div", { class: "stack" }, ab(o), lock2 && el("p", { class: "msg" }, LOCK), ms && el("div", { class: "bar" }, el("i", { class: "drain", style: "animation-duration:" + ms + "ms" }))), actions: lock2 ? [{ label: "Close", primary: true }] : [{ label: "Accept", primary: true, on: () => take(o) }, { label: "Skip", on: () => {
      skip.add(o.id);
      redraw();
      marks();
    } }] });
  };
  const offerRow = (o, lock2) => el("button", { class: "offer" + (lock2 ? " off" : ""), type: "button", onclick: () => offer(o) }, el("div", { class: "row nowrap" }, el("b", { class: "disp num grow" }, money(+o.fee)), el("span", { class: "hint cut" }, (o.kind === "ride" ? "Ride, " : "Package, ") + o.item.toLowerCase())), ab(o));
  function announce() {
    if (!data.online || open().length) return;
    const n = offers().filter((o2) => !told.has(o2.id));
    if (!n.length) return;
    n.forEach((o2) => told.add(o2.id));
    const o = n[0];
    if (document.querySelector("dialog[open]")) note(o.kind === "ride" ? "New ride request, " + money(+o.fee) : "New request, " + money(+o.fee), { icon: "package", ms: 9e3, act: { label: "See", on: () => offer(o) } });
    else {
      say_(o.kind === "ride" ? "New ride request" : "New request");
      offer(o, 25e3);
    }
  }
  let reminded = false;
  function remind() {
    if (reminded) return;
    reminded = true;
    const s = open()[0];
    if (!s || Date.now() - new Date(s.accepted_at) < 54e5) return;
    const t = T(s);
    popup({ title: "You still have an open trip", text: (s.kind === "ride" ? "The ride to " : "The delivery to ") + s.place + " was accepted " + ago(s.accepted_at) + ". End it before you accept new requests.", actions: [{ label: "Continue this trip", primary: true }, { label: t.drop ? s.kind === "ride" ? "The trip stopped" : "It was not delivered" : "I am not doing it", on: () => t.drop ? fail(s) : giveUp(s) }] });
  }
  async function online(up) {
    if (up) {
      compass.start();
      start();
      say_("You are online");
    }
    try {
      await rpc("dl_rider_online", { token, up }, true);
      data.online = up;
      await P.now();
      redraw();
    } catch (e) {
      oops(e);
    }
  }
  function draw() {
    var _a;
    if (!data) return;
    hand && hand();
    const s = cur(), was = stage;
    stage = !s ? "idle" : s.status === "arrived" ? "gate" : s.at_pickup && !s.picked_at ? "pickup" : s.picked_at && viaAt(s) >= 0 && s.via[viaAt(s)].at ? "halt" : "drive";
    if (was !== stage) {
      sh.set({ idle: 0.46, pickup: 0.66, halt: 0.5, drive: 0.44, gate: 0.58 }[stage]);
      first = true;
      if (stage !== "drive") turn.hidden = true;
      setTimeout(() => {
        marks();
        aim();
        warn(target(), where());
      }, 30);
    }
    const k = JSON.stringify([stage, data.stops, data.online, data.ok, data.today, offers().map((o) => [o.id, Math.round(o.away / 200)]), data.photos.length, Object.keys(shots), sending, data.stops.map(unread), !saved, s && S["h" + s.id + "pickup"], s && S["h" + s.id + "door"], data.momo, data.ride, (_a = mine == null ? void 0 : mine.docs) == null ? void 0 : _a.state, S.on, alerts.state()]);
    if (k === sig) return;
    sig = k;
    const at = was === stage ? panel.scrollTop : 0, B = (...x) => panel.replaceChildren(el("div", { class: "body stack", style: "align-content:start" }, ...x.filter(Boolean)));
    const wl = offers(), waiting = stage !== "idle" && wl.length > 0 && el("details", {}, el("summary", {}, wl.length === 1 ? "1 request nearby" : wl.length + " requests nearby"), el("div", { class: "stack" }, el("p", { class: "msg" }, LOCK), wl.map((o) => offerRow(o, true))));
    if (stage === "idle") {
      const l = offers(), d = data.today || { n: 0, fees: 0, items: 0 };
      B(
        el("div", { class: "row nowrap" }, el("div", { class: "grow" }, el("h1", {}, data.online ? l.length ? l.length === 1 ? "1 request near you" : l.length + " requests near you" : "Waiting for requests" : "You are offline"), el("p", { class: "hint" }, data.online ? l.length ? "Tap one to see it." : pos ? alerts.state() === "on" ? "You will hear a sound here, and get a notification if you leave." : "Keep this page open. You will hear a sound." : "Finding your position first. Requests show by distance." : "Go online to get requests in " + areaNames() + ". Customers then see roughly where you are.")), null),
        !data.ok && el("p", { class: "msg bad" }, "The office has paused your account. Call them to find out why."),
        data.online && l.length > 0 && el("div", { class: "stack" }, l.map((o) => offerRow(o))),
        el("button", { class: data.online ? "" : "primary big1", type: "button", disabled: !data.ok, onclick: () => online(!data.online) }, data.online ? "Go offline" : "Go online"),
        (alerts.state() === "off" || alerts.state() === "install") && alerts.row(),
        el("div", { class: "figs num" }, el("div", {}, el("b", {}, String(d.n)), el("span", { class: "hint" }, "finished today")), el("div", {}, el("b", {}, money(+d.fees)), el("span", { class: "hint" }, "fees")), el("div", {}, el("b", {}, money(+d.items)), el("span", { class: "hint" }, "for items"))),
        ((o) => el("div", { class: "pack" + (!o || o.state === "fix" || expired(o) ? " hot" : "") }, el("span", { class: "post" }, ic("camera")), el("div", {}, el("b", { class: "cut" }, "Your photos and vehicle"), el("span", { class: "hint" }, !o ? "The office now needs photos of you and your vehicle." : expired(o) ? "Your licence has expired. Send the new one." : { sent: "The office is checking. Up to 48 hours.", ok: "Checked: " + o.colour.toLowerCase() + " " + o.make + ", " + o.plate, fix: "Change needed: " + o.note }[o.state])), el("button", { class: o && o.state !== "fix" ? "quiet" : "", type: "button", onclick: vehicleForm }, !o ? "Add" : o.state === "fix" ? "Fix" : "Change")))(mine == null ? void 0 : mine.docs),
        data.ride && el("div", { class: "pack" }, el("span", { class: "post" }, ic("user")), el("div", {}, el("b", { class: "cut" }, "Carry passengers"), el("span", { class: "hint" }, { pending: "Waiting for the office to approve you, plate " + data.ride.plate, ok: "Approved, plate " + data.ride.plate, off: "Paused by the office" }[data.ride.state] || "Earn from rides too.")), data.ride.state !== "off" && el("button", { class: "quiet", type: "button", onclick: plateForm }, data.ride.state ? "Details" : "Apply")),
        el("div", { class: "pack" }, el("span", { class: "post" }, ic("phone")), el("div", {}, el("b", { class: "cut" }, data.momo ? "MoMo " + local0(data.momo.no) : "Receive MoMo payments"), el("span", { class: "hint" }, data.momo ? data.momo.net + ", " + data.momo.name : "Add your number so customers can pay you.")), el("button", { class: "quiet", type: "button", onclick: momoForm }, data.momo ? "Change" : "Add")),
        alerts.state() !== "off" && alerts.state() !== "install" && alerts.row(),
        !saved && areaBox()
      );
    } else if (!S.on) B(el("h1", {}, "Turn on location"), el("p", {}, "Directions, photos and arrival need your position. The sender and recipient see it only while you are coming to them."), el("button", { class: "primary big1", type: "button", onclick: () => {
      compass.start();
      start();
      redraw();
    } }, "Turn on location"));
    else if (stage === "pickup" && s.kind === "ride") {
      const t = T(s), go_ = el("button", { class: "primary big1", type: "button", onclick: () => {
        if (startCode.length === 4) return startTrip(s);
        code.focus();
        code.classList.remove("shake");
        void code.offsetWidth;
        code.classList.add("shake");
        toast("First type the 4-digit code the passenger shows you", { kind: "bad" });
      } }, ic("navigation"), "Start trip"), code = el("input", { class: "codein", inputMode: "numeric", maxLength: 4, autocomplete: "off", placeholder: "0000", value: startCode, "aria-label": "Passenger's start code", oninput: (e) => {
        startCode = e.target.value = e.target.value.replace(/\D/g, "");
      } });
      B(
        prog(2, true),
        el("div", {}, el("p", { class: "hint" }, "At the pickup point"), el("h1", {}, "Pick up " + t.who)),
        waitBox(s.at_pickup, s.pick_m <= 150),
        t.hint && el("p", { style: "font-size:18px" }, t.hint),
        stopAsk(s),
        data.vehicle === "bike" && el("p", { class: "msg" }, "Give the passenger a helmet before you move."),
        el("label", {}, "Passenger's start code", code),
        go_,
        el("div", { class: "row fill" }, chatBtn(s), callBtn(s)),
        el("button", { class: "quiet danger", type: "button", onclick: () => giveUp(s) }, "Cancel this ride"),
        waiting
      );
    } else if (stage === "pickup") {
      const t = T(s), owe = atPick(s), paid = !owe || !!paidOf(s, "pickup"), busy_ = sending[s.id + "pickup"];
      const pic = el("button", { class: "primary big1", type: "button", disabled: !paid || busy_, onclick: () => photo(s, "pickup", () => {
        const x = get(s.id);
        if (x && x.picked_at && !sending[s.id + "pickup"] && !S["g" + s.id]) {
          S["g" + s.id] = 1;
          keep();
          P.now().then(() => leg("Package collected", "go", "Deliver it to " + (s.name || "the recipient") + " at " + s.place + ".", [{ label: "Start delivery", primary: true }]));
        }
      }) }, busy_ ? el("span", { class: "spin" }) : ic("camera"), busy_ ? "Saving the photo" : "Take photo of the package");
      B(
        prog(2),
        el("div", {}, el("h1", {}, "Collect from " + t.who)),
        !s.got_at && s.at_pickup && waitBox(s.at_pickup, s.pick_m <= 150 && "pack"),
        +s.wait_fee > 0 && el("p", { class: "hint" }, "Includes " + money(+s.wait_fee) + " waiting time, paid by the sender"),
        t.hint && el("p", { style: "font-size:18px" }, t.hint),
        el("p", { class: "pack" }, el("span", { class: "post" }, ic("package")), el("b", {}, s.item || "Package"), el("span", {})),
        !s.got_at ? el("div", { class: "stack", style: "gap:8px" }, el("button", { class: "primary big1", type: "button", onclick: () => did(s, "got").then((r) => r && redraw()) }, ic("package"), "I have the package"), el("p", { class: "hint" }, "This stops the clock. Then take your time to check it and take the photo.")) : owe > 0 ? el("div", {}, el("div", { class: "do" + (paid ? " ok" : "") }, el("i", {}, paid ? ic("check") : "1"), payStep(s, "pickup", owe, redraw)), el("div", { class: "do" }, el("i", {}, "2"), el("div", { class: "stack" }, el("b", {}, "Photo of the package"), pic))) : pic,
        el("div", { class: "row fill" }, chatBtn(s), callBtn(s)),
        el("button", { class: "quiet danger", type: "button", onclick: () => giveUp(s) }, "I cannot collect this"),
        waiting
      );
    } else if (stage === "halt") {
      const t = T(s), v = s.via[viaAt(s)], last = s.via.filter((x) => !x.out).length === 1;
      B(prog(3, true), el("div", {}, el("p", { class: "hint" }, "At the stop"), el("h1", {}, t.place)), waitBox(v.at, v.m <= 150), endAsk(s), stopAsk(s), el("button", { class: "primary big1", type: "button", onclick: () => did(s, "viago").then((r) => {
        if (r) {
          line = null;
          asked = 0;
          notYet = null;
          say_("go stop");
          redraw();
          tick();
        }
      }) }, ic("navigation"), "Continue to " + (last ? "the destination" : "the next stop")), el("div", { class: "row fill" }, chatBtn(s), callBtn(s)), el("button", { class: "quiet", type: "button", onclick: () => askEnd(s) }, "End the trip here"), waiting);
    } else {
      const w = where(), gate = stage === "gate", t = T(s);
      B(
        prog(gate ? 4 : t.drop ? 3 : 1, t.ride),
        el("div", { class: "goal" }, el("div", { class: "grow" }, el("p", { class: "hint" }, gate ? "At the drop-off" : t.ride ? t.drop ? "Take " + t.who + " to" : "Pick up " + t.who : t.drop ? "Deliver to " + t.who : "Pick up from " + t.who), el("h2", {}, gate ? t.who : t.place), t.via && el("p", { class: "hint" }, "Extra stop, then " + s.place)), !gate && el("div", { style: "text-align:right" }, el("div", { class: "disp num left-m" }, w ? fmtD(w.m) : "…"), el("div", { class: "hint num left-s" }, w && w.s != null ? "about " + fmtT(Math.max(60, w.s)) : ""))),
        !gate && endAsk(s),
        !gate && stopAsk(s),
        t.hint && el("p", { style: "font-size:18px" }, t.hint),
        gate && s.end_ask === "ended" && el("p", { class: "hint" }, "Ended early. The price stays the same."),
        gate && t.ride && +s.wait_fee > 0 && el("p", { class: "hint" }, "Includes " + money(+s.wait_fee) + " waiting time"),
        gate && t.ride && payStep(s, "door", toPay(s), redraw),
        gate && !t.ride && toPay(s) > 0 && el("p", { class: "disp num", style: "font-size:22px" }, paidOf(s, "door") ? money(toPay(s)) + " received" : "Collect " + money(toPay(s)) + " " + byHow(howOf(s, "door"))),
        gate && t.ride ? el("button", { class: "primary big1", type: "button", disabled: !paidOf(s, "door"), onclick: () => endTrip(s) }, ic("check"), "Finish trip") : gate ? el("button", { class: "primary big1", type: "button", onclick: () => handOver(s) }, ic("package"), "Hand over package") : el("button", { class: "primary big1", type: "button", onclick: () => arrive(s) }, ic("map-pin"), t.via ? "I am at the stop" : "I have arrived"),
        el("div", { class: "row fill" }, chatBtn(s), t.phone && callBtn(s)),
        waiting,
        el("details", {}, el("summary", {}, "Problem or other options"), el("div", { class: "stack", style: "padding-top:8px" }, ...[!gate && el("a", { class: "btn", href: nav(t), target: "_blank" }, "Open in Google Maps"), t.ride && t.drop && !gate && !s.end_ask && el("button", { type: "button", onclick: () => askEnd(s) }, "Ask to end the trip here"), el("button", { type: "button", onclick: () => problem(s) }, "Report a problem"), el("button", { class: "danger", type: "button", onclick: () => t.drop ? fail(s) : giveUp(s) }, t.ride ? t.drop ? "Stop the trip" : "Cancel this ride" : t.drop ? "Could not deliver" : "I cannot collect this")].filter(Boolean)))
      );
    }
    panel.scrollTop = at;
  }
  const P = poll(async () => {
    try {
      await flush();
      const w = where(), before = data && data.stops, j = await rpc("dl_rider", { token, since: box.since(), pos: S.on && here() && (!data || data.online || open().length) ? { ...here(), ...w && w.s != null ? { eta: Math.round(w.s) } : {} } : null });
      if (!j) {
        $("#app").replaceChildren(el("main", { class: "home" }, el("h1", {}, "This link does not work"), el("p", {}, "Ask your office to send the run again.")));
        P.end();
        return;
      }
      const had = !!S.live;
      S.live = 1;
      off = false;
      setClock(j.now);
      if (!S.q.length) data = j;
      hold();
      if (before && had) {
        for (const o of before) if (["waiting", "next", "arrived"].includes(o.status)) {
          const x = get(o.id);
          if (x && x.status === "cancelled") {
            dropPop();
            line = null;
            popup({ icon: "triangle-alert", kind: "warn", buzz: 1, title: x.kind === "ride" ? "Ride cancelled" : "Delivery cancelled", text: "Pickup at " + o.from_place + " was cancelled" + (x.reason ? ": " + x.reason : "") + ". You do not need to go there." });
          }
        }
      }
      const fresh = box.add(j.msgs).filter((m) => m.w !== "rider");
      if (had && fresh.length) {
        ping();
        const x = fresh[fresh.length - 1], s = get(x.s);
        if (!talk && s) x.k === "msg" ? toast((x.w === "office" ? "Office" : s.name || "Customer") + ": " + x.b, { icon: "message-circle", ms: 7e3, act: { label: "Reply", on: () => chat(s) } }) : toast(x.b, { icon: "triangle-alert" });
      }
    } catch (e) {
      if (!e.offline) console.warn(e);
      if (!off && data) toast("No signal. Keep going, your updates are saved.", { icon: "wifi-off" });
      off = true;
      if (!data) {
        panel.replaceChildren(el("div", { class: "body" }, el("p", { class: "msg bad" }, e.message)));
        return;
      }
    }
    draw();
    marks();
    warn(target(), where());
    read();
    if (data) {
      ringing(data.call, (c) => line_(get(c.stop) || cur()));
      announce();
      requests();
      remind();
      if (!cur() && open().length) plan();
    }
  }, 4e3);
  await savedReady;
  if (S.on) start();
  map = await makeMap(sh.host, { center: null });
  map.pad = sh.pad;
  map.areas();
  map.onDrag(() => {
    if (stage === "drive" && follow) {
      follow = false;
      awayAt = Date.now();
      side_();
    }
  });
  first = true;
  lastLine = "";
  draw();
  marks();
  aim();
}
const COLOURS = ["White", "Black", "Silver", "Grey", "Blue", "Red", "Wine", "Green", "Yellow", "Gold", "Orange", "Brown", "Purple"];
const DOC = { face: { t: "Your face", tip: "Like a passport photo: head and shoulders, good light, no hat or sunglasses.", icon: "user", ask: "Is your face clear?" }, licence: { t: "Your driver's licence", tip: "The front of the card, flat, with every word readable.", icon: "shield-check", ask: "Can you read every word on it?" }, car: { t: "The whole vehicle", tip: "From the front, so the number plate shows too.", ask: "Can you see the whole vehicle?" }, plate_pic: { t: "The number plate, close up", tip: "Every letter and number must be readable.", icon: "camera", ask: "Can you read every letter and number?" } };
async function lightOf(src) {
  const im = new Image();
  im.src = src;
  await im.decode();
  const c = el("canvas", { width: 24, height: 24 }), g = c.getContext("2d");
  g.drawImage(im, 0, 0, 24, 24);
  const d = g.getImageData(0, 0, 24, 24).data;
  let n = 0;
  for (let i = 0; i < d.length; i += 4) n += d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11;
  return { light: n / 576, small: Math.min(im.naturalWidth, im.naturalHeight) < 320 };
}
function docsForm(me, done) {
  const o = me.docs, F = Object.assign({ vehicle: (o == null ? void 0 : o.vehicle) || me.vehicle || "bike", name: me.name || "", phone: me.phone ? "0" + me.phone.replace(/^233/, "") : "", make: (o == null ? void 0 : o.make) || "", colour: (o == null ? void 0 : o.colour) || "", plate: (o == null ? void 0 : o.plate) || "", face: (o == null ? void 0 : o.face) || "", car: (o == null ? void 0 : o.car) || "", plate_pic: (o == null ? void 0 : o.plate_pic) || "", licence: (o == null ? void 0 : o.licence) || "", licence_to: (o == null ? void 0 : o.licence_to) || "", th: {} }, ((x) => x && x.id === me.id ? x : {})(store.get("draft.driver", null)));
  F.id = me.id;
  const keep = () => store.set("draft.driver", F), bind = (k, p) => {
    const i = el("input", { ...p, value: F[k], oninput: () => {
      F[k] = i.value;
      keep();
      fine(i);
    } });
    return i;
  }, fine = (n) => n.classList.remove("miss");
  const name = bind("name", { autocomplete: "name", maxLength: 60 }), phone = bind("phone", { type: "tel", autocomplete: "tel" }), make = bind("make", { autocomplete: "off", maxLength: 40 }), plate = bind("plate", { autocapitalize: "characters", autocomplete: "off", placeholder: "M-26-GT 1234", maxLength: 15 }), until = bind("licence_to", { type: "date", min: new Date(Date.now() + 864e5).toISOString().slice(0, 10) }), msg = el("div", { "aria-live": "polite" }), tiles = {};
  const colour = el("select", { onchange: () => {
    F.colour = colour.value;
    keep();
    fine(colour);
  } }, el("option", { value: "" }, "Choose"), ...[...COLOURS, ...F.colour && !COLOURS.includes(F.colour) ? [F.colour] : []].map((c) => el("option", { value: c }, c)));
  colour.value = F.colour;
  const seg = el("div", { class: "seg", role: "group", "aria-label": "Vehicle" }), dv = () => {
    make.placeholder = F.vehicle === "bike" ? "Haojue 125" : "Toyota Vitz";
    seg.replaceChildren(...[["bike", "Motorbike"], ["car", "Car"]].map(([k, t]) => el("button", { type: "button", "aria-pressed": String(F.vehicle === k), onclick: () => {
      F.vehicle = k;
      keep();
      dv();
      tile("car");
    } }, vehicleIcon(k), t)));
  };
  const send = async (k, src) => {
    const p = me.id + "/" + (k === "plate_pic" ? "plate" : k) + "-" + crypto.randomUUID() + ".jpg";
    let r;
    try {
      r = await fetch(docUrl("driver-docs/" + p), { method: "POST", headers: { ...await docHead(), "Content-Type": "image/jpeg" }, body: await (await fetch(src)).blob() });
    } catch (e) {
      throw new Error("No internet. The photo was not sent. Try again.");
    }
    if (!r.ok) throw new Error("The photo could not be saved. Try again.");
    return p;
  };
  async function take(k, cam) {
    const f = await takeFile(cam);
    if (!f) return;
    if (k !== "face" && f.lastModified && Date.now() - f.lastModified > 6e5) return popup({ icon: "camera", kind: "warn", title: "Take a new photo", text: "That is an old picture. Stand at your vehicle and take one now, so the office knows you have it.", actions: [{ label: "Open the camera", primary: true, on: () => take(k, cam) }, { label: "Later", quiet: true }] });
    let src, q;
    try {
      src = await stamp(f, k === "face" ? [] : ["Taken " + dayTime(Date.now())]);
      q = await lightOf(src);
    } catch (e) {
      return toast(e.message || "That photo could not be read. Try again.", { kind: "bad", icon: "camera" });
    }
    const warn = q.small ? "This photo is very small. The office may not be able to use it." : q.light < 45 ? "This photo is dark. Move to better light." : q.light > 236 ? "This photo is too bright. Turn away from the sun." : "", m = el("div", { "aria-live": "polite" }), pl = k === "plate_pic" && F.plate.trim();
    const use = el("button", { class: "primary", type: "button", onclick: async () => {
      use.disabled = again.disabled = true;
      m.replaceChildren(el("p", { class: "row hint" }, el("span", { class: "spin" }), "Sending the photo…"));
      try {
        const p = await send(k, src), t = await small(src);
        F[k] = p;
        F.th[k] = t;
        keep();
        d.close();
        tile(k);
      } catch (e) {
        m.replaceChildren(el("p", { class: "msg bad" }, e.message));
      }
      use.disabled = again.disabled = false;
    } }, "Yes, use it"), again = el("button", { type: "button", onclick: () => {
      d.close();
      take(k, cam);
    } }, "Take again");
    const d = openDialog(DOC[k].ask, el("div", { class: "db stack" }, el("img", { class: "full", src, alt: "Photo you just took" }), pl && el("p", {}, "You typed ", el("b", { class: "plate" }, pl.toUpperCase()), ". It must be the same in the photo."), warn && el("p", { class: "msg" }, warn), m), el("div", { class: "foot row fill" }, again, use));
  }
  const small = async (src) => {
    const im = new Image();
    im.src = src;
    await im.decode();
    const k = 220 / Math.max(im.naturalWidth, im.naturalHeight), c = el("canvas", { width: im.naturalWidth * k | 0, height: im.naturalHeight * k | 0 });
    c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
    return c.toDataURL("image/jpeg", 0.7);
  };
  function tile(k) {
    const x = DOC[k], has = !!F[k], n = el("div", { class: "doc" + (has ? " has" : "") }, el("div", { class: "dpic" + (k === "face" ? " pass" : "") }, has ? F.th[k] ? el("img", { src: F.th[k], alt: x.t }) : docImg(F[k], x.t) : k === "car" ? vehicleIcon(F.vehicle) : ic(x.icon)), el("div", { class: "grow" }, el("b", {}, x.t), el("span", { class: "hint" }, has ? "Added" : x.tip), el("div", { class: "row" }, ...k === "face" ? [el("button", { type: "button", onclick: () => take(k, "user") }, ic("camera"), has ? "New selfie" : "Take a selfie"), el("button", { type: "button", class: "quiet", onclick: () => take(k, "") }, "Choose a photo")] : [el("button", { type: "button", onclick: () => take(k, "environment") }, ic("camera"), has ? "Take again" : "Take photo")])));
    if (tiles[k]) tiles[k].replaceWith(n);
    tiles[k] = n;
    return n;
  }
  dv();
  const need = () => [[!F.name.trim(), "your name", name], [F.phone.replace(/\D/g, "").length < 9, "your phone number", phone], [!F.face, "your face photo", "face"], [!F.licence, "the licence photo", "licence"], [!F.licence_to, "the date your licence expires", until], [F.make.trim().length < 3, "make and model", make], [!F.colour, "colour", colour], [!/^[a-z0-9][a-z0-9 -]{3,14}$/i.test(F.plate.trim()), "number plate", plate], [!F.car, "the vehicle photo", "car"], [!F.plate_pic, "the plate photo", "plate_pic"]].filter((x) => x[0]);
  const go = el("button", { class: "primary big1", type: "button", onclick: async () => {
    const l = need();
    if (l.length) {
      for (const x of l) (typeof x[2] === "string" ? tiles[x[2]] : x[2]).classList.add("miss");
      msg.replaceChildren(el("p", { class: "msg bad" }, "Still needed: " + l.map((x) => x[1]).join(", ") + "."));
      const n = typeof l[0][2] === "string" ? tiles[l[0][2]] : l[0][2];
      n.scrollIntoView({ block: "center", behavior: "smooth" });
      return;
    }
    go.disabled = true;
    msg.replaceChildren(el("p", { class: "row hint" }, el("span", { class: "spin" }), "Sending…"));
    try {
      const r = await rpc("dl_rider_docs", { d: { name: F.name.trim(), phone: phoneIntl(F.phone), vehicle: F.vehicle, make: F.make, colour: F.colour, plate: F.plate, face: F.face, car: F.car, plate_pic: F.plate_pic, licence: F.licence, licence_to: F.licence_to } }, true);
      store.set("draft.driver", null);
      if (o) (async () => {
        for (const k of ["face", "car", "plate_pic", "licence"]) if (o[k] !== F[k]) await fetch(docUrl("driver-docs/" + o[k]), { method: "DELETE", headers: await docHead() }).catch(() => {
        });
      })();
      done(r.me);
    } catch (e) {
      msg.replaceChildren(el("p", { class: "msg bad" }, e.message));
      go.disabled = false;
    }
  } }, "Send to the office");
  return [(o == null ? void 0 : o.state) === "fix" && el("p", { class: "msg bad" }, el("b", {}, "The office needs a change"), el("br"), o.note || ""), el("h2", {}, "About you"), el("label", {}, "Full name", name), el("label", {}, "Phone", phone), tile("face"), tile("licence"), el("label", {}, "Licence expires on", until), el("h2", {}, "Your vehicle"), seg, el("label", {}, "Make and model", make), el("label", {}, "Colour", colour), el("label", {}, "Number plate", plate), tile("car"), tile("plate_pic"), el("p", { class: "hint" }, "The office compares your photos with what you typed. This can take up to 48 hours. Customers on your trips see your face, name, vehicle and plate. Only the office sees your licence and the other photos."), msg, go].filter(Boolean);
}
const expired = (o) => !!o && /* @__PURE__ */ new Date(o.licence_to + "T23:59") < Date.now();
async function riderHome() {
  var _a, _b;
  const main = el("main", { class: "home stack" });
  $("#app").replaceChildren(main);
  main.append(el("p", { class: "row hint" }, el("span", { class: "spin" }), "Loading…"));
  let me = null;
  try {
    me = await signedIn("rider");
  } catch (e) {
    main.replaceChildren(el("h1", {}, "Rider"), el("p", { class: "msg bad" }, e.message), el("button", { type: "button", onclick: riderHome }, "Try again"));
    return;
  }
  const out = el("button", { class: "quiet", type: "button", onclick: async () => {
    await auth.out();
    riderHome();
  } }, "Sign out"), send = el("a", { class: "btn quiet", href: appUrl("") }, "I want to send a package");
  if (!me) {
    main.replaceChildren(el("h1", {}, "Deliver and earn"), el("p", {}, "Deliver packages and carry passengers in " + areaNames() + " when it suits you."), el("div", { class: "loc" }, el("h2", {}, "Rider account"), accountForm("rider", riderHome)), send);
    return;
  }
  if (me.rider === "ok") {
    try {
      const r = await rpc("dl_rider_shift", {}, true);
      return ride(r.token, me);
    } catch (e) {
      main.replaceChildren(el("h1", {}, "Rider"), el("p", { class: "msg bad" }, e.message), el("button", { type: "button", onclick: riderHome }, "Try again"), out);
      return;
    }
  }
  if (me.rider === "off") {
    main.replaceChildren(el("div", { class: "empty" }, el("h2", {}, "Account paused"), el("p", {}, "The office has paused your account. Call them to find out why.")), out);
    return watch();
  }
  if (me.rider && me.docs && me.docs.state !== "fix" && !riderHome.edit) {
    const late = Date.now() - new Date(me.docs.sent) > 1728e5;
    main.replaceChildren(
      el("h1", {}, "We are checking your details"),
      el("p", {}, late ? "This is taking longer than 48 hours. Contact the ATMAX STUDIOS office and give them your name." : "This can take up to 48 hours. You can close Dropin and come back here to see the answer."),
      el("ol", { class: "way" }, el("li", { class: "on" }, el("b", {}, "Sent"), el("span", { class: "hint" }, dayTime(me.docs.sent))), el("li", { class: "now" }, el("b", {}, "The office compares"), el("span", { class: "hint" }, "Your face, licence, " + me.docs.colour.toLowerCase() + " " + me.docs.make + " and plate " + me.docs.plate)), el("li", {}, el("b", {}, "You go online"), el("span", { class: "hint" }, "Start with packages, then apply to carry passengers"))),
      alerts.row(),
      el("button", { type: "button", onclick: () => {
        riderHome.edit = true;
        riderHome();
      } }, "Change my details"),
      out
    );
    return watch();
  }
  riderHome.edit = false;
  main.replaceChildren(el("h1", {}, ((_a = me.docs) == null ? void 0 : _a.state) === "fix" ? "One more step" : "Drive with Dropin"), el("p", {}, ((_b = me.docs) == null ? void 0 : _b.state) === "fix" ? "Fix this and send it again. Your other details are still here." : me.rider ? "To approve you, the office now needs photos of you and your vehicle." : "Tell us about you and your vehicle. You start with packages, then you can apply to carry passengers."), ...docsForm(me, () => riderHome()), out);
  function watch() {
    const w = poll(async () => {
      var _a2, _b2;
      if (!main.isConnected) return w.end();
      try {
        const x = (await rpc("dl_me", {}, true)).me;
        if (x && (x.rider !== me.rider || ((_a2 = x.docs) == null ? void 0 : _a2.state) !== ((_b2 = me.docs) == null ? void 0 : _b2.state))) {
          w.end();
          if (x.rider === "ok") toast("You are approved", { kind: "ok" });
          riderHome();
        }
      } catch (e) {
      }
    }, 8e3);
  }
}
begin(riderHome);
