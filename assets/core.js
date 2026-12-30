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
const SUPABASE_URL = "https://xzeahvkmvrdpxcfsgwqh.supabase.co", SUPABASE_KEY = "sb_publishable_LCRngOPZzgc6E-QwT6jjZQ_hb0qqLjY";
const GOOGLE_LOGIN = true;
const sb = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
const $ = (s) => document.querySelector(s), app = $("#app");
const ROLE_OPTS = '<optgroup label="Cast"><option>Lead Actor</option><option>Lead Actress</option><option>Supporting Actor</option><option>Supporting Actress</option><option>Co-Star</option><option>Guest Star</option><option>Cameo</option><option>Special Appearance</option><option>Voice Actor</option><option>Narrator</option><option>Motion Capture Performer</option><option>Stand-in</option><option>Body Double</option><option>Photo Double</option><option>Background Actor / Extra</option><option>Child Actor</option><option>Stunt Performer</option><option>Stunt Double</option></optgroup><optgroup label="Directing"><option>Director</option><option>Co-Director</option><option>Second Unit Director</option><option>Assistant Director (1st AD)</option><option>Second Assistant Director (2nd AD)</option><option>Third Assistant Director</option><option>Script Supervisor</option><option>Director\'s Assistant</option><option>Creative Director</option></optgroup><optgroup label="Producing"><option>Executive Producer</option><option>Producer</option><option>Co-Producer</option><option>Associate Producer</option><option>Line Producer</option><option>Supervising Producer</option><option>Consulting Producer</option><option>Production Manager</option><option>Unit Production Manager</option><option>Production Supervisor</option><option>Production Coordinator</option><option>Assistant Production Coordinator</option><option>Production Assistant</option><option>Production Accountant</option><option>Post-Production Supervisor</option><option>Post-Production Coordinator</option><option>Development Executive</option><option>Studio Executive</option><option>Showrunner</option></optgroup><optgroup label="Writing"><option>Writer</option><option>Screenplay</option><option>Story By</option><option>Screenwriter</option><option>Co-Writer</option><option>Staff Writer</option><option>Script Editor</option><option>Script Consultant</option><option>Story Editor</option><option>Adapted From (Source Author)</option><option>Dialogue Writer</option><option>Original Concept By</option></optgroup><optgroup label="Casting"><option>Casting Director</option><option>Casting Associate</option><option>Casting Assistant</option><option>Extras Casting</option></optgroup><optgroup label="Camera"><option>Director of Photography (DP)</option><option>Cinematographer</option><option>Camera Operator</option><option>A-Camera Operator</option><option>B-Camera Operator</option><option>First Assistant Camera (Focus Puller)</option><option>Second Assistant Camera (Clapper Loader)</option><option>DIT (Digital Imaging Technician)</option><option>Data Wrangler</option><option>Steadicam Operator</option><option>Drone Operator</option><option>Aerial Cinematographer</option><option>Underwater Cinematographer</option><option>Still Photographer</option><option>Camera Trainee</option><option>Video Assist Operator</option><option>Colour Grading Consultant</option></optgroup><optgroup label="Lighting & Grip"><option>Gaffer</option><option>Best Boy Electric</option><option>Electrician</option><option>Lighting Technician</option><option>Lighting Director</option><option>Key Grip</option><option>Best Boy Grip</option><option>Dolly Grip</option><option>Grip</option><option>Rigging Gaffer</option><option>Generator Operator</option></optgroup><optgroup label="Sound"><option>Production Sound Mixer</option><option>Boom Operator</option><option>Sound Assistant</option><option>Sound Designer</option><option>Supervising Sound Editor</option><option>Sound Editor</option><option>Dialogue Editor</option><option>ADR Editor</option><option>ADR Mixer</option><option>Foley Artist</option><option>Foley Mixer</option><option>Re-recording Mixer</option><option>Sound Effects Editor</option><option>Music Editor</option><option>Sound Recordist</option></optgroup><optgroup label="Art Department"><option>Production Designer</option><option>Art Director</option><option>Assistant Art Director</option><option>Set Decorator</option><option>Set Dresser</option><option>Leadman</option><option>Property Master</option><option>Prop Maker</option><option>Props Assistant</option><option>Scenic Artist</option><option>Graphic Designer</option><option>Concept Artist</option><option>Storyboard Artist</option><option>Illustrator</option><option>Draughtsperson</option><option>Construction Coordinator</option><option>Carpenter</option><option>Painter</option><option>Greensman</option><option>Model Maker</option><option>Art Department Coordinator</option></optgroup><optgroup label="Costume"><option>Costume Designer</option><option>Assistant Costume Designer</option><option>Costume Supervisor</option><option>Wardrobe Supervisor</option><option>Wardrobe Assistant</option><option>Costume Standby</option><option>Tailor / Seamstress</option><option>Costume Cutter</option><option>Costume Buyer</option></optgroup><optgroup label="Hair & Makeup"><option>Makeup Artist</option><option>Key Makeup Artist</option><option>Makeup Designer</option><option>Special Effects Makeup Artist</option><option>Prosthetics Designer</option><option>Hair Stylist</option><option>Key Hairstylist</option><option>Hair Designer</option><option>Wig Maker</option><option>Makeup Assistant</option></optgroup><optgroup label="Visual Effects & Animation"><option>VFX Supervisor</option><option>VFX Producer</option><option>VFX Artist</option><option>Compositor</option><option>CGI Artist</option><option>3D Artist</option><option>Animator</option><option>Lead Animator</option><option>Character Animator</option><option>Motion Graphics Artist</option><option>Matte Painter</option><option>Title Designer</option><option>Rotoscope Artist</option><option>Previs Artist</option><option>Colourist</option><option>Creature Designer</option><option>Rigging Artist</option><option>Lighting Artist (CG)</option></optgroup><optgroup label="Special Effects & Stunts"><option>Special Effects Supervisor</option><option>Special Effects Coordinator</option><option>Pyrotechnician</option><option>Armourer</option><option>Weapons Master</option><option>Stunt Coordinator</option><option>Fight Choreographer</option><option>Stunt Rigger</option><option>Safety Officer</option><option>Animal Trainer</option><option>Animal Wrangler</option><option>Intimacy Coordinator</option><option>Dance Choreographer</option><option>Choreographer</option></optgroup><optgroup label="Editing & Post"><option>Editor</option><option>Film Editor</option><option>Supervising Editor</option><option>Assistant Editor</option><option>Online Editor</option><option>Offline Editor</option><option>Trailer Editor</option><option>Post Production Sound</option><option>Subtitle Translator</option><option>Subtitler</option><option>Digital Intermediate Producer</option><option>Dailies Technician</option><option>Conform Editor</option><option>Archive Researcher</option><option>Footage Archivist</option></optgroup><optgroup label="Music"><option>Composer</option><option>Original Score By</option><option>Music Supervisor</option><option>Orchestrator</option><option>Conductor</option><option>Songwriter</option><option>Lyricist</option><option>Music Producer</option><option>Music Arranger</option><option>Sound Mixer (Music)</option><option>Soloist</option><option>Performed By</option><option>Soundtrack Artist</option><option>Song Performed By</option><option>Music Coordinator</option><option>Music Clearance</option></optgroup><optgroup label="Locations & Transport"><option>Location Manager</option><option>Assistant Location Manager</option><option>Location Scout</option><option>Location Assistant</option><option>Unit Manager</option><option>Transportation Coordinator</option><option>Transport Captain</option><option>Driver</option><option>Picture Car Coordinator</option><option>Marine Coordinator</option><option>Aerial Coordinator</option></optgroup><optgroup label="Set Operations"><option>Unit Publicist</option><option>Set Medic</option><option>Health &amp; Safety Officer</option><option>Security</option><option>Craft Services</option><option>Catering</option><option>Production Runner</option><option>Set Production Assistant</option><option>Cleaner</option><option>Fixer</option><option>Interpreter</option><option>Dialect Coach</option><option>Dialogue Coach</option><option>Acting Coach</option><option>Child Wrangler</option><option>Tutor</option></optgroup><optgroup label="Marketing & Distribution"><option>Distributor</option><option>Sales Agent</option><option>Publicist</option><option>Marketing Manager</option><option>Poster Designer</option><option>Trailer House</option><option>Social Media Manager</option><option>EPK Producer</option><option>Behind the Scenes Videographer</option><option>Making-of Producer</option></optgroup><optgroup label="Business & Legal"><option>Production Company</option><option>Financier</option><option>Completion Guarantor</option><option>Entertainment Lawyer</option><option>Insurance Broker</option><option>Clearance Coordinator</option><option>Executive in Charge of Production</option><option>Talent Agent</option><option>Manager</option></optgroup><optgroup label="Special Thanks"><option>Special Thanks</option><option>In Loving Memory Of</option><option>Sponsor</option><option>Partner</option><option>Supported By</option><option>Filmed At</option></optgroup>';
window.ATMAX_REC = /[#&?]type=recovery/.test(location.hash + location.search);
window.DEEP = (() => {
  const m = location.search.match(/[?&](film|person|house)=(\d+)/);
  let d = m ? m[1] == "film" ? { f: m[2] } : m[1] == "house" ? { h: m[2] } : { p: m[2] } : null;
  try {
    if (d) localStorage.setItem("atmax_deep", JSON.stringify({ d, t: Date.now() }));
    else {
      const o = JSON.parse(localStorage.getItem("atmax_deep") || "null");
      if (o && Date.now() - o.t < 18e5) d = o.d;
    }
  } catch (e) {
  }
  return d;
})();
/* the live preview in the admin area opens the site itself in a frame, signed out, with the look that is not saved yet */
/* ?testfilm=4 opens film 4 for an admin with its private Mux copy, before viewers get it */
const MT = +(location.search.match(/[?&]testfilm=(\d+)/) || [])[1] || 0;
if (MT) window.DEEP = { f: MT };
const PV = /[?&]pv=1/.test(location.search) && window.parent !== window;
if (PV) window.DEEP = null;
const PAGE = window.ATMAX_PAGE || "home", navTo = (p) => {
  location.href = p;
}, MINE = PAGE === "creator" || PAGE === "house", VPATH = { home: "/", list: "/my-list/", history: "/watched/" };
const saveSub = () => {
  try {
    sessionStorage.setItem("atmax_sub", S.sub && S.user ? JSON.stringify({ u: S.user.id, s: S.sub }) : "");
  } catch (e) {
  }
};
const loadSub = (uid) => {
  try {
    const v = JSON.parse(sessionStorage.getItem("atmax_sub") || "null");
    return v && v.u === uid ? v.s : null;
  } catch (e) {
    return null;
  }
};
const toLogin = (msg, mode) => {
  if (PAGE === "login") return login(msg);
  try {
    if (msg) sessionStorage.setItem("atmax_lmsg", msg);
  } catch (e) {
  }
  navTo("/login/" + (mode === "up" ? "?m=up" : ""));
};
/* the wide Creator Program strip that sits above the footer on every streaming page */
const CSTRIP = '<section class="cprog"><div class="cpw"><h3>Creator Program</h3><p>Earn from your film, raise funds for the next one, or find paid film work. Love films? Fund one, or become an Executive Producer.</p><div class="cpb"><a class="btn" href="/filmmakers/">Join the program</a><a class="btn ghost" href="/filmmakers/roles/">See open roles</a><a class="btn ghost" href="/filmmakers/fund/">Fund a film</a></div></div></section>';
const LEGAL = '<div class="legal"><a href="/films/">Films</a>\xB7<a href="/people/">Cast &amp; crew</a>\xB7<a href="/filmmakers/">Creator Program</a>\xB7<a href="/filmmakers/roles/">Open Roles</a>\xB7<a href="/about.html" target="_blank" rel="noopener">About</a>\xB7<a href="/privacy.html" target="_blank" rel="noopener">Privacy Policy</a>\xB7<a href="/terms.html" target="_blank" rel="noopener">Terms of Service</a><p>Powered by <b>ATMAX STUDIOS</b></p></div>';
const esc = (s) => String(s != null ? s : "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
let S = { set: {}, user: null, sub: null, view: "home", q: "", mode: "in", T: [], R: [], L: [], H: [], isAdmin: false, preview: false };
window.__ROOT = S;
/* the front page belongs to both businesses. Its browser tab says YAABA once the visitor is in the films */
let tab0 = "";
window.filmTab = (on) => {
  tab0 = tab0 || document.title;
  document.title = on ? "YAABA | African films" : tab0;
  document.querySelectorAll('link[rel="icon"]').forEach((l) => {
    l.dataset.h = l.dataset.h || l.getAttribute("href");
    l.href = on ? "/yaaba-48.png" : l.dataset.h;
  });
};
const studioMark = () => {
  const d = S.set, nm = d.nostudio ? "" : esc(d.studio || "powered by ATMAX STUDIOS"), lg = d.logo ? '<img class="sm-img" src="'.concat(esc(dimg(d.logo)), '" alt="').concat(esc(d.brand || "YAABA"), '" onerror="this.style.display=\'none\'">') : "";
  return lg + (nm ? '<div class="sm-t">'.concat(nm, "</div>") : "");
};
const homeMark = () => {
  if (S.set.nohb) return "";
  const m = studioMark();
  return m ? '<div class="hb">'.concat(m, "</div>") : "";
};
const brand = () => '<div class="logo">'.concat(S.set.logo ? '<img src="'.concat(esc(dimg(S.set.logo)), '" alt="').concat(esc(S.set.brand || "YAABA"), '" height="30" onerror="this.replaceWith(document.createTextNode(this.alt))">') : esc(S.set.brand || "YAABA"), "</div>");
const FONTS = { clean: "system-ui,-apple-system,'Segoe UI',sans-serif", serif: "Georgia,'Times New Roman',serif", rounded: "ui-rounded,'Segoe UI',system-ui,sans-serif", cond: "'Arial Narrow','Roboto Condensed',sans-serif", poppins: "'Poppins',system-ui,sans-serif", montserrat: "'Montserrat',system-ui,sans-serif", playfair: "'Playfair Display',Georgia,serif", bebas: "'Bebas Neue',Impact,sans-serif", oswald: "'Oswald','Arial Narrow',sans-serif", lora: "'Lora',Georgia,serif" };
const CK = ["accent", "ac2", "btx", "dark", "nt", "pg", "pg2", "pgd", "tx", "mu", "sf", "sx", "star"];
const DEF = { accent: "#9b2c4b", btx: "#ffffff", dark: "#0e0b0c", nt: "#ffffff", pg: "#0a0809", pgd: "none", tx: "#f4ecef", mu: "#a89aa0", sf: "#ffffff", sx: "#141012", star: "#ffffff" };
const fillTheme = (t) => {
  const o = __spreadValues(__spreadValues({}, DEF), t);
  o.ac2 = t.ac2 || o.accent;
  o.pg2 = t.pg2 || o.pg;
  return o;
};
const THX = { ghana: ["Ghana gold & green", { accent: "#fcd116", ac2: "#f0a800", btx: "#141012", dark: "#0b1a0f", pg: "#07100a", tx: "#fff8e1" }], emerald: ["Emerald", { accent: "#10b981", ac2: "#059669", btx: "#04130d", dark: "#06130f", pg: "#050d0a", tx: "#e8f7f1" }], sunset: ["Sunset", { accent: "#f97316", ac2: "#e11d48", btx: "#ffffff", dark: "#190b08", pg: "#100705", tx: "#fdeee6" }] };
const rgbaOf = (h, a) => {
  h = String(h || "#000000").replace("#", "");
  if (h.length == 3) h = h.split("").map((c) => c + c).join("");
  const n = parseInt(h, 16) || 0;
  return "rgba(" + (n >> 16 & 255) + "," + (n >> 8 & 255) + "," + (n & 255) + "," + a + ")";
};
const lightOn = () => {
  try {
    return localStorage.getItem("atmax_lt") === "1";
  } catch (e) {
    return false;
  }
};
function eff(s) {
  let d = __spreadValues({}, s);
  if (s.evt && s.evf && s.evu) {
    const n = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
    if (n >= s.evf && n <= s.evu) {
      const t = s.evt.startsWith("c:") ? ((s.cthemes || []).find((x) => x.n === s.evt.slice(2)) || {}).v : window.TH && TH[s.evt] ? TH[s.evt][1] : null;
      if (t) d = __spreadValues(__spreadValues({}, d), fillTheme(t));
    }
  }
  if (s.ltg && lightOn()) d = __spreadProps(__spreadValues({}, d), { pg: "#f6f1f2", pg2: "#f6f1f2", pgd: "none", tx: "#141012", mu: "#6f6368", sf: "#ffffff", sx: "#141012" });
  return d;
}
function applyAnim(d) {
  try {
    const n = (x) => {
      x = +x;
      return x > 0 && x <= 4 ? x : 1;
    }, c = { splash: d.asOn !== false, beforeFilms: d.afOn !== false, beforeTrailers: d.atOn !== false, splashSpeed: n(d.asSp), filmSpeed: n(d.afSp), trailerSpeed: n(d.atSp), splashSound: !!d.asSn, filmSound: d.afSn !== false, trailerSound: d.atSn !== false };
    localStorage.setItem("atmax_anim", JSON.stringify(c));
    if (window.ATMAXIntro && ATMAXIntro.config) Object.assign(ATMAXIntro.config, c);
  } catch (e) {
  }
}
const lumOf = (h) => {
  h = String(h || "").replace("#", "");
  if (h.length == 3) h = h.split("").map((c) => c + c).join("");
  if (!/^[0-9a-f]{6}$/i.test(h)) return null;
  const n = parseInt(h, 16), f = (v) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * f(n >> 16 & 255) + 0.7152 * f(n >> 8 & 255) + 0.0722 * f(n & 255);
};
const contrastOf = (a, b) => {
  const x = lumOf(a), y = lumOf(b);
  if (x == null || y == null) return 21;
  const hi = Math.max(x, y), lo = Math.min(x, y);
  return (hi + 0.05) / (lo + 0.05);
};
const readable = (fg, bg, min) => {
  const l = lumOf(bg);
  if (l == null || contrastOf(fg, bg) >= (min || 3.5)) return fg;
  return l > 0.4 ? "#141012" : "#ffffff";
};
function theme() {
  var _a, _b;
  const d = eff(S.set), r = document.documentElement.style, b = document.body;
  const lt = (lumOf(d.pg || "#0a0809") || 0) > 0.55;
  b.classList.toggle("lt", lt);
  const barL = (lumOf(d.dark || "#0e0b0c") || 0) > 0.55;
  d.tx = readable(d.tx || "#f4ecef", d.pg || "#0a0809");
  d.mu = readable(d.mu || "#a89aa0", d.pg || "#0a0809", 3);
  d.nt = readable(d.nt || "#ffffff", d.nb == "clear" ? d.pg || "#0a0809" : d.dark || "#0e0b0c");
  d.sx = readable(d.sx || "#141012", d.sf || "#ffffff");
  const dv = (k, v) => {
    if (v) r.setProperty(k, v);
    else r.removeProperty(k);
  };
  dv("--ht", readable(d.ht || "#ffffff", lt ? "#ffffff" : d.dark || "#0e0b0c"));
  dv("--hb", d.hb || (lt ? d.accent || "#9b2c4b" : ""));
  dv("--hbt", d.hbt || (lt ? "#ffffff" : ""));
  dv("--qb", d.qb || (lt ? "#f5f0f2" : ""));
  dv("--qt", readable(d.qt || (lt ? "#141012" : "#ffffff"), d.qb || (lt ? "#f5f0f2" : "#2a2527")));
  dv("--qbd", lt ? "#dccfd4" : "");
  dv("--cb", d.cb || (lt ? "#ffffff" : ""));
  dv("--ct", readable(d.ct || (lt ? "#141012" : "#ffffff"), d.cb || (lt ? "#ffffff" : "#1c1518")));
  dv("--cbd", lt ? "#eadde1" : "");
  dv("--cav", lt ? "#efe6e9" : "");
  dv("--pt", readable(d.tx || "#ffffff", d.dark || "#0e0b0c"));
  r.setProperty("--wine", d.accent || "#9b2c4b");
  r.setProperty("--bar", d.dark || "#0e0b0c");
  r.setProperty("--pg", d.pg || "#0a0809");
  r.setProperty("--tx", d.tx || "#f4ecef");
  r.setProperty("--fb", FONTS[d.fb] || FONTS.clean);
  r.setProperty("--ft", FONTS[d.ft] || FONTS[d.fb] || FONTS.clean);
  if (d.fs && !TV) r.fontSize = { s: "90%", m: "100%", l: "112%" }[d.fs] || "100%";
  r.setProperty("--tr", (d.tr || 12) + "px");
  r.setProperty("--tw", { s: "150px", m: "200px", l: "250px" }[d.ts] || "200px");
  r.setProperty("--ar", { wide: "16/9", sq: "1/1" }[d.tsh] || "2/3");
  r.setProperty("--hh", { s: "38vh", m: "55vh", l: "85vh" }[d.hh] || "55vh");
  r.setProperty("--navbg", d.nb == "clear" ? "transparent" : d.nb == "solid" ? d.dark || "#0e0b0c" : rgbaOf(d.dark || "#0e0b0c", 0.72));
  r.setProperty("--nt2", rgbaOf(d.nt || "#ffffff", 0.7));
  r.setProperty("--phc", rgbaOf(d.accent || "#9b2c4b", 0.45));
  r.setProperty("--hov", rgbaOf(lt ? "#ffffff" : d.dark || "#0e0b0c", d.ho == null || d.ho === "" ? 1 : d.ho / 100));
  r.setProperty("--glc", rgbaOf(d.accent || "#9b2c4b", d.glw == null || d.glw === "" ? 0.55 : d.glw / 100));
  r.setProperty("--arn", { wide: ".5625", sq: "1" }[d.tsh] || "1.5");
  b.classList.toggle("noanim", !!d.noanim);
  b.classList.toggle("noarr", !!d.noarr);
  const G = d.pg2 && d.pgd && d.pgd !== "none" ? d.pgd === "radial" ? "radial-gradient(circle at 50% 0%,".concat(d.pg2, ",").concat(d.pg || "#0a0809", ")") : "linear-gradient(".concat(d.pgd === "diag" ? "135deg" : "180deg", ",").concat(d.pg || "#0a0809", ",").concat(d.pg2, ")") : "";
  b.style.backgroundImage = d.bgImage ? "url('".concat(dimg(String(d.bgImage)).replace(/'/g, "%27"), "')") : G;
  r.setProperty("--ac2", d.ac2 || d.accent || "#9b2c4b");
  r.setProperty("--btx", d.btx || "#fff");
  r.setProperty("--nt", d.nt || "#fff");
  r.setProperty("--mu", d.mu || "#a89aa0");
  r.setProperty("--sf", d.sf || "#fff");
  r.setProperty("--sx", d.sx || "#141012");
  r.setProperty("--star", d.star || "#fff");
  r.setProperty("--ho", ((_a = d.ho) != null ? _a : 100) + "%");
  r.setProperty("--glw", ((_b = d.glw) != null ? _b : 55) + "%");
  r.setProperty("--lh", (d.lh || 30) + "px");
  r.setProperty("--br", { sq: "2px", pill: "999px" }[d.br] || "6px");
  r.setProperty("--rg", { c: ".5rem", r: "1.3rem" }[d.dn] || ".9rem");
  b.classList.toggle("th-glow", d.th === "glow");
  b.classList.toggle("th-none", d.th === "none");
  let st = document.getElementById("ccss");
  if (!st) {
    st = document.createElement("style");
    st.id = "ccss";
    document.head.appendChild(st);
  }
  st.textContent = String(d.ccss || "").replace(/<\/?style/gi, "");
  /* each page keeps the title written in its own HTML, which is what Google shows */
}
async function init() {
  const { data } = await sb.from("settings").select("data").eq("id", 1).single();
  S.set = (data == null ? void 0 : data.data) || {};
  if (PV) {
    try {
      Object.assign(S.set, window.parent.ATMAX_LOOK || {});
    } catch (e) {
    }
    theme();
    return go();
  }
  applyAnim(S.set);
  theme();
  try {
    const m0 = location.search.match(/[?&](?:reference|trxref)=([\w-]+)/);
    if (m0) {
      sessionStorage.setItem("atmax_ref", m0[1]);
      history.replaceState(null, "", location.pathname);
    }
  } catch (e) {
  }
  const { data: { session } } = await sb.auth.getSession();
  if (window.ATMAX_REC && session) {
    window.ATMAX_REC = false;
    return resetScreen(session.user);
  }
  S.user = (session == null ? void 0 : session.user) || null;
  S.sub = S.user ? loadSub(S.user.id) : null;
  try {
    S.preview = sessionStorage.getItem("atmax_prev") === "1";
  } catch (e) {
  }
  if (PAGE === "login" && /[?&]m=up/.test(location.search)) S.mode = "up";
  S.view = PAGE === "my-list" ? "list" : PAGE === "watched" ? "history" : MINE ? "mine" : "home";
  try {
    await go();
  } catch (e) {
    console.error(e);
    S.user = null;
    toLogin("The page failed to load: " + (e && e.message || e));
  }
}
async function go(msg) {
  if (!S.user) {
    if (PAGE === "login") {
      let m = msg;
      try {
        m = m || sessionStorage.getItem("atmax_lmsg");
        sessionStorage.removeItem("atmax_lmsg");
      } catch (e) {
      }
      return login(m);
    }
    if (PAGE === "home") return guest();
    if (PAGE === "creator" || PAGE === "house") {
      /* come back here after signing in */
      try {
        localStorage.setItem("atmax_back", JSON.stringify({ u: location.pathname + location.search + location.hash, t: Date.now() }));
      } catch (e) {
      }
      const k = PAGE === "creator" ? "your page" : "your production house";
      return toLogin("Sign in to open " + k + ". If you have no account yet, sign up first.");
    }
    return navTo(["admin", "profiles"].indexOf(PAGE) > -1 ? "/login/" : "/");
  }
  const { data: p } = await sb.from("profiles").select("blocked,role").eq("id", S.user.id).single();
  if (!p || p.blocked) {
    await sb.auth.signOut();
    S.user = null;
    saveSub();
    return toLogin("This account is blocked. Contact support.");
  }
  S.isAdmin = p.role === "admin";
  if (S.sub && (!S.sub.id || S.sub.user_id && S.sub.user_id !== S.user.id)) S.sub = null;
  sb.rpc("touch_me").then(() => {
  });
  if (!S.isAdmin) {
    const dv = await sb.rpc("claim_device", { d: devId() });
    if (dv.data === false) return devMine() ? devOut() : devGate();
    if (dv.data === true) devWatch();
  }
  if (S.set.maint && !S.isAdmin) {
    app.innerHTML = '<div class="login"><div class="card"><h1>Back soon</h1><p>'.concat(esc(S.set.brand || "YAABA"), ' is down for maintenance.</p><button class="btn" id="mo">Sign out</button></div></div>');
    $("#mo").onclick = out;
    return;
  }
  try {
    const b = JSON.parse(localStorage.getItem("atmax_back") || "null");
    if (b) {
      localStorage.removeItem("atmax_back");
      if (Date.now() - b.t < 18e5 && /^\/(filmmakers\/[\w\/#-]*|(creator|house)\/(\?claim=\d+)?(#\w*)?)$/.test(b.u) && !MINE) return navTo(b.u);
    }
  } catch (e) {
  }
  if (MT && S.isAdmin) return browse();
  if (S.isAdmin && !S.preview && !MINE) {
    if (PAGE === "admin") return ADMIN.start();
    return navTo("/admin/");
  }
  if (PAGE === "admin") return navTo("/");
  if (PAGE === "login") return navTo(S.sub ? "/" : "/profiles/");
  if (PAGE === "profiles") return picker();
  if (!S.sub && !MINE) return navTo("/profiles/");
  await browse();
}
function resetScreen(user) {
  app.innerHTML = '<div class="login"><div class="card"><h1>Choose a new password</h1>\n <label for="np">New password</label><input id="np" type="password" autocomplete="new-password" minlength="6">\n <label for="np2">Repeat password</label><input id="np2" type="password" autocomplete="new-password" minlength="6">\n <div class="err" id="err" role="alert"></div>\n <button class="btn" id="sv">Save new password</button></div><div class="lbrand">'.concat(studioMark() || brand(), "</div></div>");
  $("#sv").onclick = async () => {
    const a = $("#np").value, b = $("#np2").value, er = $("#err");
    er.style.color = "";
    if (a.length < 6) {
      er.textContent = "Use at least 6 characters.";
      return;
    }
    if (a !== b) {
      er.textContent = "The two passwords don't match.";
      return;
    }
    const bt = $("#sv");
    bt.disabled = true;
    const { error } = await sb.auth.updateUser({ password: a });
    if (error) {
      er.textContent = error.message;
      bt.disabled = false;
      return;
    }
    try {
      history.replaceState(null, "", location.pathname);
    } catch (e) {
    }
    S.user = user;
    S.sub = loadSub(user.id);
    try {
      await go();
    } catch (e) {
      location.href = "/";
    }
  };
}
function sentScreen(email, again) {
  const gm = /@(gmail|googlemail)\./i.test(email);
  app.innerHTML = '<div class="login"><div class="card"><h1>'.concat(again ? "Confirm your email" : "Account created", '</h1>\n <p style="margin:.4rem 0 1rem;line-height:1.5">').concat(again ? "This account isn't confirmed yet." : "Your account has been created.", " We sent a confirmation link to <b>").concat(esc(email), '</b>. Open that email, tap the link, then come back and sign in.</p>\n <p style="margin:0 0 1rem;font-size:.9rem;opacity:.75">Can\'t find it? Check Spam or Promotions. It can take a few minutes.</p>\n <div class="err" id="err" role="status" style="color:#1c8a3c"></div>\n ').concat(gm ? '<a class="btn" href="https://mail.google.com/" style="display:block;text-align:center;text-decoration:none;margin-bottom:.6rem">Open Gmail</a>' : "", '\n <button class="btn').concat(gm ? " ghost" : "", '" id="si">I\'ve confirmed, sign in</button>\n <button class="btn ghost" id="rs">Send the email again</button></div><div class="lbrand">').concat(studioMark() || brand(), "</div></div>");
  $("#si").onclick = () => {
    S.mode = "in";
    login();
    const e2 = $("#em");
    if (e2) e2.value = email;
  };
  $("#rs").onclick = async () => {
    const b = $("#rs");
    b.disabled = true;
    const { error } = await sb.auth.resend({ type: "signup", email });
    $("#err").style.color = error ? "" : "#1c8a3c";
    $("#err").textContent = error ? error.message : "Sent again. Check your inbox and spam.";
    setTimeout(() => {
      b.disabled = false;
    }, 3e4);
  };
}
const HOMEI = '<svg class="hi" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z"/></svg>';
function login(msg) {
  const up = S.mode === "up";
  app.innerHTML = '<div class="login"><div class="card"><h1>'.concat(up ? "Create account" : "Sign in", '</h1>\n <label for="em">Email</label><input id="em" type="email" autocomplete="email">\n <label for="pw">Password</label><div class="pwrap"><input id="pw" type="password" autocomplete="').concat(up ? "new-password" : "current-password", '"><button type="button" class="eye" id="eye" aria-label="Show password" aria-pressed="false"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path class="e1" d="M1.5 12S5.5 5 12 5s10.5 7 10.5 7-4 7-10.5 7S1.5 12 1.5 12z"/><circle class="e1" cx="12" cy="12" r="3"/><path class="e2" d="M3 3l18 18M10.6 5.1A10.7 10.7 0 0 1 12 5c6.5 0 10.5 7 10.5 7a17 17 0 0 1-3.1 3.9M6.6 6.6A16.6 16.6 0 0 0 1.5 12S5.5 19 12 19a10.6 10.6 0 0 0 5.4-1.5"/></svg></button></div>\n ').concat(up ? "" : '<div style="text-align:right;margin:-.2rem 0 .3rem"><button type="button" id="fg" style="background:none;border:0;color:inherit;opacity:.75;font-size:.85rem;text-decoration:underline;cursor:pointer;padding:.2rem 0">Forgot password?</button></div>', '\n <div class="err" id="err" role="alert">').concat(esc(msg || ""), '</div>\n <button class="btn" id="go">').concat(up ? "Create account" : "Sign in", "</button>").concat(GOOGLE_LOGIN ? '<button class="btn ghost" id="gg">Continue with Google</button>' : "", '\n <div class="alt">').concat(up ? "Have an account?" : "New here?", ' <button id="sw">').concat(up ? "Sign in" : "Create account", '</button></div></div><div class="lbrand">').concat(studioMark() || brand(), '</div><div class="llegal"><a href="/about.html">About</a> \xB7 <a href="/privacy.html">Privacy Policy</a> \xB7 <a href="/terms.html">Terms of Service</a></div></div>');
  $("#sw").onclick = () => {
    S.mode = up ? "in" : "up";
    login();
  };
  const fgb = $("#fg");
  if (fgb) fgb.onclick = async () => {
    const email = $("#em").value.trim(), er = $("#err");
    if (!email) {
      er.style.color = "";
      er.textContent = "Type your email above first, then tap Forgot password.";
      return;
    }
    fgb.disabled = true;
    const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + "/" });
    er.style.color = error ? "" : "#1c8a3c";
    er.textContent = error ? error.message : "If an account exists for " + email + ", we sent a link to reset your password. Check Spam too.";
    setTimeout(() => {
      fgb.disabled = false;
    }, 3e4);
  };
  $("#eye").onclick = () => {
    const i = $("#pw"), h = i.type === "password";
    i.type = h ? "text" : "password";
    const b = $("#eye");
    b.classList.toggle("on", h);
    b.setAttribute("aria-pressed", h);
    b.setAttribute("aria-label", h ? "Hide password" : "Show password");
    i.focus();
  };
  if (typeof TV !== "undefined" && TV) {
    const a = document.querySelector(".login .alt");
    if (a) {
      const b = document.createElement("button");
      b.id = "qrb";
      b.textContent = "Scan QR";
      b.style.marginLeft = ".8rem";
      b.onclick = showQR;
      a.appendChild(b);
    }
  }
  const kb = document.createElement("button");
  kb.className = "btn ghost";
  kb.innerHTML = HOMEI + "Home";
  kb.onclick = () => navTo("/");
  $("#go").after(kb);
  const gg = $("#gg");
  if (gg) gg.onclick = async () => {
    const { error } = await sb.auth.signInWithOAuth({ provider: "google", options: { redirectTo: location.origin + "/" } });
    if (error) $("#err").textContent = error.message;
  };
  $("#go").onclick = async () => {
    const email = $("#em").value.trim(), password = $("#pw").value;
    const { data, error } = await (up ? sb.auth.signUp({ email, password }) : sb.auth.signInWithPassword({ email, password }));
    if (error) {
      if (/not confirmed/i.test(error.message)) return sentScreen(email, true);
      $("#err").style.color = "";
      return $("#err").textContent = /invalid login/i.test(error.message) ? "Wrong email or password. Tap Forgot password to reset it." : error.message;
    }
    if (up && data.user && Array.isArray(data.user.identities) && !data.user.identities.length) {
      S.mode = "in";
      login("You already have an account with this email. Sign in below.");
      const e2 = $("#em");
      if (e2) e2.value = email;
      return;
    }
    if (!data.session) return sentScreen(email);
    S.user = data.user;
    S.sub = null;
    saveSub();
    try {
      await go();
    } catch (e) {
      console.error(e);
      S.user = null;
      login("Signed in, but the page failed to load: " + (e && e.message || e));
    }
  };
}
/* one account, one phone. A phone that had the account and lost it is logged out; a new phone is asked if it wants to switch */
const devMine = (v) => {
  try {
    if (v !== void 0) v ? localStorage.setItem("atmax_dok", v) : localStorage.removeItem("atmax_dok");
    return !!S.user && localStorage.getItem("atmax_dok") === S.user.id;
  } catch (e) {
    return false;
  }
};
async function devLeave(msg) {
  devMine("");
  await sb.auth.signOut({ scope: "local" });
  S.user = null;
  S.sub = null;
  saveSub();
  if (msg) return toLogin(msg);
  navTo("/");
}
const devOut = () => devLeave(TV ? "Your account was opened on another device, so this TV was logged out. To watch here again, choose Scan QR." : "Your account was opened on another device, so you were logged out here. To watch here again, sign in and tap Switch to this " + devWord() + ".");
const devWord = () => isPhone() || /Mobi|iPhone|Android/i.test(navigator.userAgent) ? "phone" : "computer";
let devTm = 0;
function devWatch() {
  devMine(S.user.id);
  if (devTm) return;
  const chk = async () => {
    if (!S.user || document.hidden) return;
    const r = await sb.rpc("claim_device", { d: devId() });
    if (r.data === false && S.user) {
      clearInterval(devTm);
      devOut();
    }
  };
  devTm = setInterval(chk, 6e4);
  document.addEventListener("visibilitychange", chk);
}
function devGate() {
  const w = devWord(), em = S.user.email;
  document.body.classList.add("dk");
  frSync();
  app.innerHTML = '<nav class="pkn">'.concat(brand(), '</nav><main class="pk"><section class="pkc frc dvg" role="alertdialog" aria-labelledby="dvh" aria-describedby="dvt"><h1 id="dvh">Your account is open on ', TV ? "another device" : w === "phone" ? "another phone" : "another device", '</h1><div id="dvt">', TV ? "<p>To watch on this TV, choose Scan QR, then scan the code with your phone. Your phone stays logged in.</p>" : "<p>You can use your account on one phone or computer at a time.</p><p>To watch here, switch to this ".concat(w, ". The other one will be logged out.</p><p>The films you paid for and your list stay the same.</p>"), em ? '<p class="dve">Signed in as <b>'.concat(esc(em), "</b></p>") : "", '</div><div class="err" role="alert"></div><div class="pkb">', TV ? '<button class="btn" id="dvq">Scan QR</button>' : '<button class="btn" id="dvs">Switch to this '.concat(w, "</button>"), '<button class="btn ghost" id="dvn">', TV ? "Not now" : "Stay on the other " + (w === "phone" ? "phone" : "device"), "</button></div></section></main>", LEGAL);
  const s = $("#dvs"), q = $("#dvq"), er = document.querySelector(".dvg .err");
  $("#dvn").onclick = () => devLeave();
  if (q) q.onclick = async () => {
    await sb.auth.signOut({ scope: "local" });
    S.user = null;
    showQR();
  };
  if (s) s.onclick = async () => {
    s.disabled = true;
    er.textContent = "";
    const r = await sb.rpc("switch_device", { d: devId() });
    if (r.data !== true) {
      s.disabled = false;
      return er.textContent = "We could not switch. Check your internet, then try again.";
    }
    devMine(S.user.id);
    await go();
  };
  (s || q).focus();
}
/* the ready-made public pages read this to know which page belongs to the person on this device */
function mineNote() {
  try {
    if (S.me || S.mh) localStorage.setItem("yaaba_mine", JSON.stringify({ p: S.me ? +S.me.id : 0, h: S.mh ? +S.mh.id : 0 }));
    else localStorage.removeItem("yaaba_mine");
  } catch (e) {
  }
}
async function out() {
  await sb.auth.signOut();
  S.user = null;
  S.me = null;
  S.mh = null;
  mineNote();
  S.sub = null;
  S.isAdmin = false;
  S.preview = false;
  S.H = [];
  try {
    sessionStorage.removeItem("atmax_sub");
    sessionStorage.removeItem("atmax_prev");
  } catch (e) {
  }
  navTo("/");
}
async function picker(add, msg) {
  const { data, error } = await sb.from("sub_profiles").select("*").eq("user_id", S.user.id).order("id");
  const l = data || [], max = S.set.maxp || 5, room = !error && l.length < max;
  if (!l.length && !error) add = true;
  document.body.classList.add("dk");
  frSync();
  const go2 = (p) => {
    S.sub = p;
    saveSub();
    navTo("/");
  };
  const nav = '<nav class="pkn">'.concat(brand(), S.isAdmin ? '<button class="btn ghost" id="pka">Admin</button>' : "", '<button class="btn ghost" id="out">Sign out</button></nav>');
  const list = '<h1>Who\'s watching?</h1><div class="plist">'.concat(l.map((p) => '<button class="prof" data-i="'.concat(p.id, '">').concat(cmFace({ n: p.name || "?" }), "<span>").concat(esc(p.name), "</span></button>")).join(""), room ? '<button class="prof" id="add"><i class="cmf add" aria-hidden="true">+</i><span>Add profile</span></button>' : "", "</div>");
  const form = '<h1>'.concat(l.length ? "Add a profile" : "Create your profile", '</h1><form id="pkf"><label for="pkn">Name</label><input id="pkn" maxlength="14" autocomplete="off" required><p>Each profile keeps its own list and watched films.</p><div class="err" role="alert">').concat(esc(msg || ""), '</div><div class="pkb"><button class="btn">Save profile</button>').concat(l.length ? '<button type="button" class="btn ghost" id="pkx">Cancel</button>' : "", "</div></form>");
  const bad = '<h1>Your profiles did not load</h1><p>Check your internet, then try again.</p><div class="pkb"><button class="btn" id="pkr">Try again</button></div>';
  app.innerHTML = nav.concat('<main class="pk"><section class="pkc frc">', error ? bad : add ? form : list, "</section></main>", LEGAL);
  document.querySelectorAll("[data-i]").forEach((b) => b.onclick = () => go2(l.find((p) => p.id == b.dataset.i)));
  const on = (id, f) => {
    const e = $(id);
    if (e) e.onclick = f;
  };
  on("#out", out);
  on("#pka", () => {
    try {
      sessionStorage.removeItem("atmax_prev");
      sessionStorage.removeItem("atmax_sub");
    } catch (e) {
    }
    navTo("/admin/");
  });
  on("#pkr", () => picker());
  on("#pkx", () => picker());
  on("#add", () => picker(true));
  const f = $("#pkf");
  if (f) {
    $("#pkn").focus();
    f.onsubmit = async (e) => {
      e.preventDefault();
      const name = $("#pkn").value.trim().slice(0, 14), er = f.querySelector(".err"), sv = f.querySelector(".btn");
      if (!name) {
        er.textContent = "Type a name first.";
        return $("#pkn").focus();
      }
      if (l.some((p) => String(p.name).toLowerCase() === name.toLowerCase())) return er.textContent = "You already have a profile with this name.";
      sv.disabled = true;
      const r = await sb.from("sub_profiles").insert({ name });
      if (r.error) {
        sv.disabled = false;
        return er.textContent = "The profile was not saved. Check your internet, then try again.";
      }
      picker();
    };
  } else if (typeof TV !== "undefined" && TV) {
    const b = document.querySelector(".prof");
    if (b) b.focus();
  }
}
async function browse() {
  const g = !S.user, ns = g || !S.sub, E = { data: [] }, C = "id,title,year,genre,description,poster_url,trailer_url,row_id,featured,status,runtime,allow_rate,allow_comment,publish_at,banner_pc,banner_phone,header_img,focus,plays,director,series_name,episode_no,subtitles_url,credits,synopsis,behind,donate_on,in_production,fund_goal,ep_slots,ep_price,title_img,created_at,age_rating,hook,stills,title_sub";
  let [r, t, m, h, ra] = await Promise.all([sb.from("rows").select("*").order("position"), sb.from("titles").select(g ? C : "*").order("id"), ns ? E : sb.from("my_list").select("title_id").eq("sub_id", S.sub.id), ns ? E : sb.from("watch_history").select("*").eq("sub_id", S.sub.id), sb.from("ratings").select("title_id,user_id,stars")]);
  let tt = t;
  if (t.error) {
    const B = "id,title,year,genre,description,poster_url,trailer_url,row_id,featured,status,runtime,allow_rate,allow_comment,publish_at", alts = g ? [B + ",banner_url,phone_url,subtitles_url,kids_ok", B + ",banner_pc,banner_phone,header_img", B] : ["*"];
    for (const c of alts) {
      tt = await sb.from("titles").select(c).order("id");
      if (!tt.error) break;
    }
  }
  S.DX = { re: r.error && r.error.message, te: tt.error && tt.error.message, rn: (r.data || []).length, tn: (tt.data || []).length };
  t = tt;
  S.RALL = r.data || [];
  const off = new Set(S.RALL.filter((x) => x.active === false).map((x) => x.id)), now = Date.now();
  S.R = S.RALL.filter((x) => x.active !== false);
  S.T = (t.data || []).filter((x) => x.status !== "draft" && !off.has(x.row_id) && (!x.publish_at || new Date(x.publish_at) <= now || x.status === "soon"));
  S.T.forEach((x) => {
    if (x.status === "soon" && !x.in_production && x.publish_at && new Date(x.publish_at) <= now) x.status = "published";
  });
  await loadPeople();
  S.me = null;
  S.mh = null;
  if (S.user) {
    try {
      const mr = await sb.rpc("my_person");
      S.me = mr.data && mr.data[0] || null;
    } catch (e) {
    }
  }
  /* an admin can also run a production house with the same email */
  if (S.user) {
    try {
      const hr = await sb.rpc("my_house");
      S.mh = hr.data && hr.data[0] || null;
    } catch (e) {
    }
    mineNote();
  }
  S.L = (m.data || []).map((x) => x.title_id);
  S.H = h.data || [];
  S.RT = ra.data || [];
  try {
    await loadPay();
  } catch (e) {
    S.PO = {};
    S.PU = [];
  }
  draw();
  let rf = null;
  try {
    rf = sessionStorage.getItem("atmax_ref");
  } catch (e) {
  }
  if (rf && S.user && !S.payChecked) {
    S.payChecked = 1;
    try {
      sessionStorage.removeItem("atmax_ref");
    } catch (e) {
    }
    verifyPay(rf);
  }
}
const GH = (n) => "GH\u20B5" + (+n || 0).toLocaleString("en-GB", { minimumFractionDigits: +n % 1 ? 2 : 0, maximumFractionDigits: 2 });
const DL = { 7: "1 week", 14: "2 weeks", 30: "1 month", 180: "6 months", 365: "1 year" }, dlab = (d) => DL[d] || d + " days";
const opts = (id) => (S.PO || {})[id] || [], isPaid = (id) => opts(id).some((o) => +o.price > 0);
const access = (id) => (S.PU || []).filter((p) => p.title_id == id && new Date(p.expires_at) > Date.now()).sort((a, b) => new Date(b.expires_at) - new Date(a.expires_at))[0] || null;
/* who can press play without paying: a live payment, a free film, or the admin (same rule as get_video in the database) */
const canPlay = (id) => !isPaid(id) || !!access(id) || !!(S.user && S.isAdmin);
/* paid before, but the time is finished: say so, and offer to watch again */
const lapsed = (id) => canPlay(id) ? null : (S.PU || []).filter((p) => p.title_id == id).sort((a, b) => new Date(b.expires_at) - new Date(a.expires_at))[0] || null;
const endNote = (id) => {
  const a = lapsed(id), d = a && new Date(a.expires_at);
  return a ? "Your ".concat(a.days ? dlab(a.days) : "time", " ended on ").concat(d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: d.getFullYear() === new Date().getFullYear() ? void 0 : "numeric" }), ".") : "";
};
const daysLeft = (a) => Math.max(0, Math.ceil((new Date(a.expires_at) - Date.now()) / 864e5));
const pbadge = (t) => {
  if (t.status === "soon" || !isPaid(t.id)) return "";
  const a = access(t.id);
  return a ? '<span class="pp ok">\u2713 '.concat(daysLeft(a), "d left</span>") : '<span class="pp">From '.concat(GH(Math.min.apply(null, opts(t.id).filter((o) => +o.price > 0).map((o) => +o.price))), "</span>");
};
function ptoast(m) {
  const d = document.createElement("div");
  d.className = "ptoast";
  d.setAttribute("role", "status");
  d.textContent = m;
  document.body.appendChild(d);
  setTimeout(() => d.remove(), 7e3);
}
async function payfn(body2) {
  const r = await sb.functions.invoke("paystack", { body: body2 });
  if (r.error) {
    let m = "";
    try {
      m = (await r.error.context.json()).error;
    } catch (e) {
    }
    return { error: m || "Could not reach the payment service. Try again." };
  }
  return r.data || {};
}
const myPays = () => sb.from("purchases").select("id,title_id,expires_at,days,option_label,auto_renew,amount").eq("user_id", S.user.id).eq("status", "success");
async function loadPay() {
  const g = !S.user, E = { data: [] };
  let [po, pu] = await Promise.all([sb.from("price_options").select("id,title_id,label,days,price").eq("active", true).order("price"), g ? E : myPays()]);
  if (pu.error) pu = await myPays();
  S.PO = {};
  (po.data || []).forEach((o) => (S.PO[o.title_id] = S.PO[o.title_id] || []).push(o));
  S.PU = pu.data || [];
}
const pricePanel = (t) => {
  if (t.status === "soon" || !isPaid(t.id)) return "";
  const a = access(t.id), os = opts(t.id).filter((o) => +o.price > 0);
  return '<div class="pbox">'.concat(a ? "<b>\u2713 You have access until ".concat(esc(new Date(a.expires_at).toLocaleDateString()), "</b> (").concat(daysLeft(a), " days left)").concat(a.auto_renew ? '<br><small>Renews automatically on your card.</small> <button class="btn ghost" id="arf" style="padding:.2rem .6rem">Stop auto-renew</button>' : "") : canPlay(t.id) ? "<b>What viewers pay</b>" : lapsed(t.id) ? "<b>".concat(esc(endNote(t.id)), "</b> Pay again to watch.") : "<b>Pay to watch</b>", '<div class="popts">').concat(os.map((o) => "<span>".concat(esc(dlab(o.days)), " \xB7 <b>").concat(GH(o.price), "</b></span>")).join(""), "</div>").concat(a ? '<div class="acts"><button class="btn ghost" id="bx">Extend access</button></div>' : "", "</div>");
};
function buy(id) {
  const t = S.T.find((x) => x.id == id), os = opts(id).filter((o) => +o.price > 0), m = document.createElement("div");
  m.className = "mod";
  m.setAttribute("role", "dialog");
  m.setAttribute("aria-modal", "true");
  m.innerHTML = '<div class="mbox"><div class="mbody"><h3>'.concat(esc(t.title), "</h3>", lapsed(id) ? "<p><b>".concat(esc(endNote(id)), "</b> Pay again to keep watching.</p>") : "", "<p>Choose how long you want to watch. You pay securely with Mobile Money or card through Paystack.</p>").concat(os.map((o) => '<button class="btn opt" data-o="'.concat(o.id, '">').concat(esc(dlab(o.days)), "<span>").concat(GH(o.price), "</span></button>")).join(""), '<label class="chk"><input type="checkbox" id="ar"> Renew automatically (card payments only)</label><div class="err" id="perr" role="alert"></div><div class="acts"><button class="btn ghost" id="pc">Cancel</button></div></div></div>');
  document.body.appendChild(m);
  const close = () => m.remove();
  m.onclick = (e) => {
    if (e.target === m) close();
  };
  m.querySelector("#pc").onclick = close;
  const first = m.querySelector("[data-o]");
  if (first) first.focus();
  m.querySelectorAll("[data-o]").forEach((b) => b.onclick = async () => {
    b.disabled = true;
    m.querySelector("#perr").textContent = "Opening Paystack\u2026";
    const d = await payfn({ action: "init", option_id: +b.dataset.o, auto_renew: m.querySelector("#ar").checked });
    if (d.url) {
      location.href = d.url;
    } else {
      m.querySelector("#perr").textContent = d.error || "Could not start the payment. Try again.";
      b.disabled = false;
    }
  });
}
async function verifyPay(ref) {
  ptoast("Confirming your payment\u2026");
  const d = await payfn({ action: "verify", reference: ref });
  if (d.ok && d.kind === "donation") {
    if (d.ep) {
      try {
        await loadPeople();
        const q = await sb.rpc("my_person");
        S.me = q.data && q.data[0] || S.me;
      } catch (e) {
      }
      try {
        const q = await sb.from("titles").select("credits").eq("id", d.title_id).single();
        const t = S.T.find((x) => x.id == d.title_id);
        if (t && q.data) t.credits = q.data.credits;
      } catch (e) {
      }
    }
    thanks("don", d.title_id, d.ep);
  } else if (d.ok) {
    await loadPay();
    draw();
    thanks("buy", d.title_id);
  } else ptoast(d.status && d.status !== "success" ? "Payment not completed (" + d.status + "). You were not charged." : d.error || "We could not confirm the payment yet. Reload this page in a minute.");
}
const dimg = (u) => {
  u = (u || "").trim();
  const m = u.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:[^#]*&)?id=)([\w-]+)/);
  return m ? "https://lh3.googleusercontent.com/d/".concat(m[1], "=w1920") : u;
};
const fpos = (t, k) => {
  const f = (t.focus || {})[k];
  return f && f.length == 2 ? f[0] + "% " + f[1] + "%" : "center";
};
const isPhone = () => matchMedia("(max-width:700px)").matches;
const pick = (t, k) => {
  const o = { poster: [["poster_url", "poster"]], pc: [["banner_pc", "pc"], ["poster_url", "poster"]], phone: [["banner_phone", "phone"], ["banner_pc", "pc"], ["poster_url", "poster"]], head: [["header_img", "head"], ["banner_pc", "pc"], ["poster_url", "poster"]] }[k];
  for (const [c, fk] of o) if (t[c]) return { src: dimg(t[c]), pos: fpos(t, fk) };
  return { src: "", pos: "center" };
};
const art = (t, k) => {
  const i = pick(t, k || "poster");
  return i.src ? "linear-gradient(transparent 45%,rgba(0,0,0,.85)),url('".concat(esc(i.src.replace(/'/g, "%27")), "')") : null;
};
const artf = (t, k) => art(t, k) || "linear-gradient(160deg,hsl(".concat(t.id * 37 % 40 + 330, " 55% 30%),hsl(").concat(t.id * 37 % 40 + 330, " 60% 14%))");
const bar = (t) => {
  const h = S.H.find((x) => x.title_id == t.id);
  return h && h.duration > 0 && h.position > 5 ? '<i class="bar" style="width:'.concat(Math.min(100, Math.round(h.position / h.duration * 100)), '%"></i>') : "";
};
const hist = () => [...S.H].sort((a, b) => new Date(b.watched_at) - new Date(a.watched_at)).map((x) => S.T.find((t) => t.id == x.title_id)).filter(Boolean);
let _cs = null;
const crewSet = () => _cs || (_cs = (() => {
  const o = /* @__PURE__ */ new Set();
  ROLE_OPTS.replace(/<optgroup label="([^"]*)">(.*?)<\/optgroup>/g, (m, g, body2) => {
    if (g !== "Cast") body2.replace(/<option>(.*?)<\/option>/g, (x, r) => {
      o.add(r.replace(/&amp;/g, "&").toLowerCase());
    });
    return m;
  });
  return o;
})());
const isCast = (r) => !!r && !crewSet().has(String(r).toLowerCase());
/* an acting role: every role in the Cast list, or a typed role that sounds like one */
const isPart = (r) => !!r && (ROLE_OPTS.split("</optgroup>")[0].toLowerCase().includes(">" + String(r).toLowerCase() + "<") || isCast(r) && /\b(act(or|ress|ing)|co-?star|star|starring|cast|cameo|voice|narrat\w*|double|stunt\w*|extra|performer|himself|herself)\b/i.test(r));
const pOf = (id) => (window.PPL || {})[id];
const pnorm = (x) => String(x || "").trim().toLowerCase();
async function loadHouses() {
  window.HS = {};
  window.TH = {};
  try {
    const h = await sb.from("houses").select("id,name,logo_url,about,links").order("name");
    (h.data || []).forEach((x) => window.HS[x.id] = x);
    const t = await sb.from("title_houses").select("title_id,house_id,position").order("position");
    (t.data || []).forEach((x) => (window.TH[x.title_id] = window.TH[x.title_id] || []).push(x.house_id));
  } catch (e) {
  }
}
const CHK = '<svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M2.4 6.4l2.2 2.2 5-5.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const VBDG = '\u2060<i class="vfy" role="img" title="Verified" aria-label="Verified"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="vs" d="M12.00 1.90A3.35 3.35 0 0 1 17.94 3.83A3.35 3.35 0 0 1 21.61 8.88A3.35 3.35 0 0 1 21.61 15.12A3.35 3.35 0 0 1 17.94 20.17A3.35 3.35 0 0 1 12.00 22.10A3.35 3.35 0 0 1 6.06 20.17A3.35 3.35 0 0 1 2.39 15.12A3.35 3.35 0 0 1 2.39 8.88A3.35 3.35 0 0 1 6.06 3.83A3.35 3.35 0 0 1 12.00 1.90z"/><path class="vc" d="M7.7 12.4l3 3 5.7-6.2"/></svg></i>';
const vb = (id) => id && window.VER && window.VER[id] ? VBDG : "";
const slugOf = (x) => String(x || "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "item";
const pageUrl = (kind, id, name) => "https://atmaxstudios.com/".concat(kind, "/").concat(slugOf(name), "-").concat(id, "/");
async function shareLink(url, title, msgEl) {
  try {
    if (navigator.share) {
      await navigator.share({ title, url });
      return;
    }
  } catch (e) {
    if (e && e.name === "AbortError") return;
  }
  let ok = false;
  try {
    await navigator.clipboard.writeText(url);
    ok = true;
  } catch (e) {
    const t = document.createElement("textarea");
    t.value = url;
    t.style.cssText = "position:fixed;opacity:0";
    document.body.appendChild(t);
    t.select();
    try {
      ok = document.execCommand("copy");
    } catch (e2) {
    }
    t.remove();
  }
  if (msgEl) msgEl.textContent = ok ? "Link copied. Paste it in your bio or send it to anyone." : url;
}
const vcl = (id) => id && window.VER && window.VER[id] ? " vv" : "";
const tcHero = (o) => '<div class="tch'.concat(o.v ? " ver" : "", '"><div class="tcb" style="').concat(o.img ? "background-image:url('".concat(esc(o.img), "')") : "", '"></div><div class="tca').concat(o.sq ? " sq" : "", '" style="').concat(o.img ? "background-image:url('".concat(esc(o.img), "')") : "", '">').concat(o.img ? "" : esc(o.name.charAt(0).toUpperCase()), '</div><h3 class="tcn">').concat(esc(o.name)).concat(o.v ? VBDG : "", "</h3>").concat(o.sub ? '<p class="tcs">'.concat(esc(o.sub), "</p>") : "").concat(o.chips && o.chips.length ? '<div class="tcc">'.concat(o.chips.map((c) => "<span>".concat(esc(c), "</span>")).join(""), "</div>") : "").concat(o.rt || "", "</div>");
async function loadPeople() {
  await loadHouses();
  window.VER = {};
  try {
    const v = await sb.rpc("verified_people");
    (v.data || []).forEach((x) => window.VER[x.id] = x.how);
  } catch (e) {
  }
  const sm = TV && !/^\/(admin|creator|house)\b/.test(location.pathname) ? fetch("/people/small/list.json").then((x) => x.ok ? x.json() : {}).catch(() => ({})) : null;
  const r = await sb.from("people").select("id,name,label,photo_url,photo_focus,bio,links,verified,unverified").order("name");
  if (sm) {
    SMP = await sm;
    (r.data || []).forEach((p) => p.photo_url = smp(p.photo_url));
  }
  window.PPL = {};
  (r.data || []).forEach((p) => window.PPL[p.id] = p);
}
/* smaller copies of the people photos for TVs, made by seo/build_seo.js. Never used on pages that can save a photo. */
let SMP = {};
const smp = (u) => {
  const k = String(u || "").split("/").pop();
  return Object.prototype.hasOwnProperty.call(SMP, k) ? "/people/small/" + SMP[k] : u;
};
const creds = (t) => {
  const c = [];
  (Array.isArray(t.credits) ? t.credits : []).forEach((x) => {
    if (!x) return;
    if (x.pid) {
      const p = pOf(x.pid);
      if (p) c.push({ id: p.id, n: p.name, l: p.label || "", p: p.photo_url || "", r: x.r || "", a: x.a || "", bg: !!x.bg });
    } else if (x.n) c.push({ id: 0, n: x.n, l: "", p: smp(x.p || ""), r: x.r || "", a: x.a || "", bg: !!x.bg });
  });
  return c;
};
const pkey = (x) => x.id ? String(x.id) : "n:" + pnorm(x.n);
const shortRole = (r) => String(r || "").replace(/\s*\([^)]*\)\s*$/, "");
/* who a cast member played: { a: "KWAME BOOKER" }, or { bg: true } for a background character. Crew have none. */
const isExtra = (x) => !!x.bg || /^background actor/i.test(x.r || "");
const playedAs = (x) => !isPart(x.r) ? "" : isExtra(x) ? "Background character" : x.a ? "as " + x.a : "";
const crewHTML = (t) => {
  /* one face for each person, with every role they had */
  const by = /* @__PURE__ */ new Map();
  creds(t).forEach((x) => {
    const g = isPart(x.r) ? "Cast" : "Crew", k = g + pkey(x), e = by.get(k), r = isExtra(x) ? "" : shortRole(x.r), a = playedAs(x);
    if (!e) by.set(k, Object.assign({}, x, { g, r, rs: [r], as: a ? [a] : [] }));
    else {
      if (r && !e.rs.includes(r)) e.rs.push(r), e.r = e.rs.filter(Boolean).join(", ");
      if (a && !e.as.includes(a)) e.as.push(a);
    }
  });
  const all = [...by.values()];
  if (!all.length) return "";
  return ["Cast", "Crew"].map((g) => {
  const c = all.filter((x) => x.g === g);
  if (!c.length) return "";
  return '<div class="crew"><h4>'.concat(g, '</h4><div class="crs">').concat(c.map((x) => '<div class="cri crt'.concat(vcl(x.id), '" data-k="').concat(esc(pkey(x)), '" data-id="').concat(x.id, '"><div class="cra" style="').concat(x.p ? "background-image:url('".concat(esc(x.p), "')") : "", '">').concat(x.p ? "" : esc(x.n.trim().charAt(0).toUpperCase()), "</div><b>").concat(esc(x.n)).concat(vb(x.id), "</b>").concat(x.as.map((a) => '<small class="cas">' + esc(a) + "</small>").join(""), "<small>").concat(esc(x.r || ""), "</small>").concat(S.set.noCr || !x.id ? "" : '<em class="rtb">\u2605 Rate</em>', "</div>")).join(""), "</div></div>");
  }).join("");
};
S.LB = S.LB || {};
async function crewWire(m, t) {
  const items = [...m.querySelectorAll(".cri.crt")];
  if (!items.length) return;
  items.forEach((i) => i.onclick = () => personSheet(i.dataset.k));
  const st = await sb.rpc("char_stats", { tid: t.id }), map = {};
  (st.data || []).forEach((x) => map[x.person_id] = x);
  items.forEach((i) => {
    const x = map[i.dataset.id], b = i.querySelector(".rtb");
    if (x && b) b.textContent = "\u2605 " + x.avg_stars + " (" + x.votes + ")";
  });
}
const RC = {};
async function canRate(id) {
  if (!S.user) return false;
  if (RC[id]) return true;
  let ok = false;
  try {
    const r = await sb.rpc("can_rate", { p_title: id });
    ok = r.data === true;
  } catch (e) {
  }
  if (ok) RC[id] = 1;
  return ok;
}
function lockSheet(t, what) {
  const paid = typeof isPaid === "function" && isPaid(t.id), d = document.createElement("div");
  d.className = "mod";
  d.style.zIndex = 100002;
  d.setAttribute("role", "dialog");
  d.setAttribute("aria-modal", "true");
  d.innerHTML = '<div class="mbox" style="max-width:400px"><div class="mbody" style="text-align:center"><h3 style="margin:.2rem 0">'.concat(paid ? "Buy the film to " : "Watch the film to ").concat(esc(what || "rate it"), '</h3><p style="opacity:.8">Ratings and comments on ').concat(esc(t.title), " come only from people who ").concat(paid ? "have bought it" : "have watched it", ". That keeps them honest. ").concat(paid ? "If you have bought it before, even if your time has run out, you can still rate it." : "Watch a few minutes and you can rate it.", '</p><div class="acts" style="justify-content:center"><button class="btn" id="lkg">').concat(paid ? "See prices" : "Watch now", '</button><button class="btn ghost" id="lkc">Not now</button></div></div></div>');
  document.body.appendChild(d);
  d.onclick = (e) => {
    if (e.target === d) d.remove();
  };
  d.querySelector("#lkc").onclick = () => d.remove();
  d.querySelector("#lkg").onclick = () => {
    document.querySelectorAll(".mod").forEach((m) => m.remove());
    paid ? detail(t.id) : play(t.id);
  };
}
function myWeight() {
  if (S.mh) return { n: 3, who: "production house" };
  if (S.me) {
    const dr = S.T.some((t) => (Array.isArray(t.credits) ? t.credits : []).some((c) => c && c.pid == S.me.id && /director/i.test(c.r || "")));
    return dr ? { n: 3, who: "director" } : { n: 2, who: "creator" };
  }
  return { n: 1, who: "viewer" };
}
function ratingGuide() {
  const w = myWeight(), rows = [["Viewer", 1], ["Creator (cast or crew with a profile)", 2], ["Director", 3], ["Production house", 3]], steps = [
    ["Ratings build reputations", "Anyone who has bought or watched a film can rate the people in its Cast & crew from 1 to 5 stars. The Top Performances board on the home screen ranks people by these ratings."],
    ["More ratings beat one big rating", "Everyone starts from a neutral 3.5 stars. Each rating moves a person towards its stars. So ten 4-star ratings rank above one 5-star rating, and a person climbs the board by being rated by many people."],
    ["What your rating is worth", '<div class="rgw">'.concat(rows.map(([l, n]) => '<div class="rgr'.concat(n == w.n && l.toLowerCase().indexOf(w.who) == 0 ? " me" : "", '"><span>').concat(l, "</span><b>counts as ").concat(n, "</b></div>")).join(""), '</div><p style="margin:.7rem 0 0">').concat(w.who == "viewer" ? "Your rating counts as 1 viewer." : "You are a " + w.who + ", so your rating counts as " + w.n + " viewers.", "</p>")],
    ["A few rules", "You can't rate yourself. Your own rating is ignored. You rate one person once per film, and you can change it any time. You need to have bought or watched the film first."]
  ];
  let i = 0;
  const d = document.createElement("div");
  d.className = "mod";
  d.style.zIndex = 100002;
  d.setAttribute("role", "dialog");
  d.setAttribute("aria-modal", "true");
  const draw2 = () => {
    const [h, b] = steps[i];
    d.innerHTML = '<div class="mbox" style="max-width:440px"><div class="mbody"><div class="rgd">'.concat(steps.map((_, k) => '<i class="'.concat(k == i ? "on" : "", '"></i>')).join(""), '</div><h3 style="margin:.6rem 0 .5rem">').concat(h, '</h3><div class="rgb2">').concat(b.charAt(0) == "<" ? b : '<p style="margin:0">' + esc(b) + "</p>", '</div><div class="acts" style="justify-content:space-between;margin-top:1.2rem"><button class="btn ghost" id="rgx">').concat(i ? "Back" : "Skip", '</button><button class="btn" id="rgn">').concat(i == steps.length - 1 ? "Got it" : "Next", "</button></div></div></div>");
    d.querySelector("#rgx").onclick = () => {
      if (i) {
        i--;
        draw2();
      } else d.remove();
    };
    d.querySelector("#rgn").onclick = () => {
      if (i < steps.length - 1) {
        i++;
        draw2();
      } else d.remove();
    };
    d.querySelector("#rgn").focus();
  };
  document.body.appendChild(d);
  d.onclick = (e) => {
    if (e.target === d) d.remove();
  };
  draw2();
  try {
    if (S.user) localStorage.setItem("atmax_rg_" + S.user.id, "1");
  } catch (e) {
  }
}
function ratingGuideOnce() {
  try {
    if (!S.user) return;
    let n = 0;
    const t = setInterval(() => {
      try {
        n++;
        if (!S.user || n > 10) {
          clearInterval(t);
          return;
        }
        if (!(S.me || S.mh) || S.isAdmin || MINE) return;
        clearInterval(t);
        if (document.querySelector(".mod") || localStorage.getItem("atmax_rg_" + S.user.id)) return;
        ratingGuide();
      } catch (e) {
        clearInterval(t);
      }
    }, 1e3);
  } catch (e) {
  }
}
function rateSheet(t, pid, name, role, cur, parent) {
  if (!S.user) return gate("rate cast and crew");
  canRate(t.id).then((ok) => ok ? rateSheet0(t, pid, name, role, cur, parent) : lockSheet(t, "rate " + name));
}
function rateSheet0(t, pid, name, role, cur, parent) {
  const d = document.createElement("div");
  d.className = "mod";
  d.style.zIndex = 100001;
  d.setAttribute("role", "dialog");
  d.setAttribute("aria-modal", "true");
  d.innerHTML = '<div class="mbox" style="max-width:380px"><div class="mbody" style="text-align:center"><h3 style="margin:.2rem 0">'.concat(esc(name), '</h3><p style="margin:.1rem 0 .8rem;opacity:.7">').concat(esc(role), " in ").concat(esc(t.title), '</p><div class="rstars">').concat([1, 2, 3, 4, 5].map((n) => '<button class="rs'.concat(n <= cur ? " on" : "", '" data-s="').concat(n, '" aria-label="').concat(n, ' stars">\u2605</button>')).join(""), '</div><div class="err" id="rse"></div><div class="acts" style="justify-content:center"><button class="btn ghost" id="rsc">Close</button></div><p style="margin:.8rem 0 0"><button class="lnk" id="rsg" style="background:none;border:0;color:inherit;text-decoration:underline;opacity:.75;cursor:pointer;font:inherit;font-size:.85rem">How ratings count</button></p></div></div>');
  document.body.appendChild(d);
  d.onclick = (e) => {
    if (e.target === d) d.remove();
  };
  d.querySelector("#rsc").onclick = () => d.remove();
  d.querySelector("#rsg").onclick = () => ratingGuide();
  d.querySelectorAll(".rs").forEach((b) => b.onclick = async () => {
    const n = +b.dataset.s, x = await sb.from("char_votes").upsert({ title_id: t.id, person_id: pid, stars: n, updated_at: (/* @__PURE__ */ new Date()).toISOString() }, { onConflict: "user_id,title_id,person_id" });
    if (x.error) {
      d.querySelector("#rse").textContent = /row-level|policy|permission/i.test(x.error.message || "") ? "You need to buy or watch this film before you can rate it." : "Could not save your rating. Try again.";
      return;
    }
    S.LB = {};
    d.remove();
    ptoast("Thanks! You rated " + name + " " + n + " \u2605");
    if (parent && parent.isConnected) {
      const re = parent.__re;
      parent.remove();
      re ? re() : detail(t.id);
    }
  });
}
const peopleIdx = () => {
  const m = /* @__PURE__ */ new Map();
  S.T.forEach((t) => creds(t).forEach((x) => {
    const k = pkey(x);
    let e = m.get(k);
    if (!e) {
      e = { k, id: x.id, n: x.n, l: x.l, p: "", roles: /* @__PURE__ */ new Set(), films: [], cast: false };
      m.set(k, e);
    }
    if (x.p && !e.p) e.p = x.p;
    if (x.r) e.roles.add(x.r);
    if (isCast(x.r)) e.cast = true;
    const fm = e.films.find((f) => f.t.id === t.id), sr = shortRole(x.r);
    const pa = playedAs(x), F = fm || { t, r: x.r || "", all: [], as: [] };
    if (!fm) e.films.push(F);
    if (sr && !F.all.includes(sr) && !(isPart(x.r) && isExtra(x))) F.all.push(sr);
    if (pa && !F.as.includes(pa)) F.as.push(pa);
  }));
  Object.values(window.PPL || {}).forEach((pp) => {
    const k = String(pp.id);
    if (!m.has(k)) m.set(k, { k, id: pp.id, n: pp.name, l: pp.label || "", p: pp.photo_url || "", roles: /* @__PURE__ */ new Set(), films: [], cast: false });
  });
  return m;
};
/* long lists of films in a pop-up: 12 first, then a button for the rest */
function rowsMore(d) {
  const a = [...d.querySelectorAll(".pfm")].filter((x) => x.querySelector("[data-f],.pfo i"));
  if (a.length <= 14) return;
  const b = document.createElement("button");
  b.type = "button";
  b.className = "btn ghost";
  b.style.cssText = "display:block;margin:.8rem auto";
  b.textContent = "Show all " + a.length + " films";
  a.slice(12).forEach((x) => x.style.display = "none");
  a[11].after(b);
  b.onclick = () => {
    a.forEach((x) => x.style.display = "");
    b.remove();
    (a[12].querySelector("button") || b).focus();
  };
}
async function personSheet(key) {
  const e = peopleIdx().get(String(key));
  if (!e) return;
  const d = document.createElement("div");
  d.className = "mod sheet";
  d.style.zIndex = 1e5;
  d.setAttribute("role", "dialog");
  d.setAttribute("aria-modal", "true");
  d.__re = () => personSheet(key);
  const render = (avg2, mine, tot) => {
    d.innerHTML = '<div class="mbox"><div class="mbody"><button class="x" aria-label="Close">\u2715</button>'.concat(tcHero({ img: e.p, name: e.n, v: window.VER && window.VER[e.id], vt: "Verified", sub: e.l, chips: [...e.roles].slice(0, 4), rt: tot ? '<div class="tcr">\u2605 '.concat((+tot.avg_stars).toFixed(1), "<em>overall \xB7 ").concat(tot.votes, " vote").concat(tot.votes == 1 ? "" : "s", "</em></div>") : "" })).concat(bioHTML(e), '<h4 style="margin:1rem 0 .4rem">').concat(e.films.length, " film").concat(e.films.length == 1 ? "" : "s", "</h4>").concat(e.films.map((f) => {
      const po = pick(f.t, "poster").src, a = avg2[f.t.id], mn = mine[f.t.id];
      return '<div class="pfm"><button class="pfo" data-f="'.concat(f.t.id, '"><i style="').concat(po ? "background-image:url('".concat(esc(po), "')") : "", '"></i><span><b>').concat(esc(f.t.title), "</b><small>").concat(esc([f.all.concat(f.as).join(", "), f.t.year].filter(Boolean).join(" \xB7 ")), "</small></span></button>").concat(S.set.noCr || !e.id ? "" : '<button class="pfr" data-r="'.concat(f.t.id, '" data-ro="').concat(esc(f.r), '">').concat(mn ? "\u2605 " + mn : "\u2605 Rate").concat(a ? "<em>".concat((+a.avg_stars).toFixed(1), " \xB7 ").concat(a.votes, "</em>") : "", "</button>"), "</div>");
    }).join(""), '<div class="acts" style="justify-content:center">').concat(claimBtn(e)).concat(e.id ? '<button class="btn ghost" id="pshare">Share</button>' : "", '<button class="btn ghost" id="psc">Close</button></div><div class="ok" id="pcm" role="status"></div></div></div>');
    rowsMore(d);
    const cb = d.querySelector("#pclaim");
    if (cb) cb.onclick = () => navTo(S.me ? "/creator/#edit" : "/creator/?claim=" + +e.id);
    const psb = d.querySelector("#pshare");
    if (psb) psb.onclick = () => shareLink(pageUrl("people", e.id, e.n), e.n + " on YAABA", d.querySelector("#pcm"));
    d.querySelector(".x").onclick = d.querySelector("#psc").onclick = () => d.remove();
    d.querySelectorAll("[data-f]").forEach((b) => b.onclick = () => {
      document.querySelectorAll(".mod").forEach((m) => m.remove());
      detail(+b.dataset.f);
    });
    d.querySelectorAll("[data-r]").forEach((b) => b.onclick = () => {
      const t = S.T.find((x) => x.id == b.dataset.r);
      rateSheet(t, e.id, e.n, b.dataset.ro, mine[t.id] || 0, d);
    });
  };
  document.body.appendChild(d);
  d.onclick = (ev) => {
    if (ev.target === d) d.remove();
  };
  render({}, {}, null);
  if (!e.id) return;
  try {
    if (!S.LB.all) {
      const r = await sb.rpc("char_board", { period: "all" });
      S.LB.all = r.error ? [] : r.data || [];
    }
    const tot = S.LB.all.find((x) => x.person_id == e.id), ps = await sb.rpc("person_stats", { pid: e.id }), avg2 = {};
    (ps.data || []).forEach((x) => avg2[x.title_id] = x);
    const mine = {};
    if (S.user) {
      const q = await sb.from("char_votes").select("title_id,stars").eq("person_id", e.id);
      (q.data || []).forEach((x) => mine[x.title_id] = x.stars);
    }
    if (d.isConnected) render(avg2, mine, tot);
  } catch (er) {
  }
}
const lbHTML = () => S.set.noLb ? "" : '<section class="rw lb"><div class="lbh"><h3 class="rowt">Top Performances</h3><div class="lbtabs lbk">'.concat([["cast", "Cast"], ["crew", "Crew spotlight"]].map(([k, l]) => '<button data-lk="'.concat(k, '" class="').concat((S.lbk || "cast") == k ? "on" : "", '">').concat(l, "</button>")).join(""), '</div><div class="lbtabs">').concat([["month", "This month"], ["year", "This year"], ["all", "All time"]].map(([k, l]) => '<button data-lb="'.concat(k, '" class="').concat((S.lbp || S.lbd || "month") == k ? "on" : "", '">').concat(l, "</button>")).join(""), '</div></div><div class="lbs" id="lbs"><p class="empty" style="margin:1rem 0">Loading\u2026</p></div></section>');
async function lbInit() {
  const box = document.getElementById("lbs");
  if (!box) return;
  const per = S.lbp || S.lbd || "month";
  document.querySelectorAll("[data-lk]").forEach((b) => b.onclick = () => {
    S.lbk = b.dataset.lk;
    document.querySelectorAll("[data-lk]").forEach((x) => x.classList.toggle("on", x === b));
    lbInit();
  });
  document.querySelectorAll("[data-lb]").forEach((b) => b.onclick = () => {
    S.lbp = b.dataset.lb;
    document.querySelectorAll("[data-lb]").forEach((x) => x.classList.toggle("on", x === b));
    lbInit();
  });
  if (!S.LB[per]) {
    const r = await sb.rpc("char_board", { period: per });
    S.LB[per] = r.error ? [] : r.data || [];
  }
  const box2 = document.getElementById("lbs");
  if (!box2) return;
  const kind = S.lbk || "cast", idx = peopleIdx();
  const rows = S.LB[per].map((x) => ({ x, e: idx.get(String(x.person_id)) })).filter((o) => o.e && (kind == "cast" ? o.e.cast : [...o.e.roles].some((r) => !isCast(r))));
  if (!rows.length && !S.lbp && per != "all") {
    S.lbd = per == "month" ? "year" : "all";
    document.querySelectorAll("[data-lb]").forEach((x) => x.classList.toggle("on", x.dataset.lb == S.lbd));
    return lbInit();
  }
  if (!rows.length) {
    if (per === "all" && !S.lbp && box2.closest(".lb")) return void (box2.closest(".lb").hidden = true);
    box2.innerHTML = '<p class="empty" style="margin:1rem 0">Nobody rated '.concat(per == "month" ? "this month" : per == "year" ? "this year" : "yet", ". Open a film and tap a name in Cast &amp; crew to rate.</p>");
    return;
  }
  box2.innerHTML = rows.map(({ x, e }, i) => {
    const f0 = e.films[0].t, po = pick(f0, "poster").src;
    return '<button class="lbc r'.concat(i < 3 ? i + 1 : 0).concat(vcl(e.id), '" data-pn="').concat(esc(e.k), '"><span class="lbn">').concat(i + 1, '</span><span class="lba" style="').concat(e.p ? "background-image:url('".concat(esc(e.p), "')") : "", '">').concat(e.p ? "" : esc(e.n.charAt(0).toUpperCase()), "</span><b>").concat(esc(e.n)).concat(vb(e.id), "</b><small>").concat(esc([...e.roles].slice(0, 1).join("")), '</small><span class="lbf"><i style="').concat(po ? "background-image:url('".concat(esc(po), "')") : "", '"></i>').concat(esc(f0.title)).concat(e.films.length > 1 ? " +".concat(e.films.length - 1) : "", '</span><span class="lbr">\u2605 ').concat((+x.avg_stars).toFixed(1), " <em>\xB7 ").concat(x.votes, " vote").concat(x.votes == 1 ? "" : "s", "</em></span></button>");
  }).join("");
  box2.querySelectorAll("[data-pn]").forEach((b) => b.onclick = () => personSheet(b.dataset.pn));
  clearInterval(S.lbT);
  if (rows.length > 3 && !matchMedia("(prefers-reduced-motion:reduce)").matches) {
    let go2 = true;
    const stop = () => {
      go2 = false;
    };
    ["pointerdown", "touchstart", "wheel", "mouseenter"].forEach((ev) => box2.addEventListener(ev, stop, { passive: true }));
    S.lbT = setInterval(() => {
      if (!go2 || !box2.isConnected) return clearInterval(S.lbT);
      if (box2.scrollLeft + box2.clientWidth >= box2.scrollWidth - 1) box2.scrollLeft = 0;
      else box2.scrollLeft += 1;
    }, 30);
  }
}
const housesOf = (t) => ((window.TH || {})[t.id] || []).map((i) => (window.HS || {})[i]).filter(Boolean);
const houseHTML = (t) => {
  const h = housesOf(t);
  if (!h.length) return "";
  return '<div class="crew"><h4>Production '.concat(h.length > 1 ? "houses" : "house", '</h4><div class="hsr">').concat(h.map((x) => '<button class="hsc" data-hs="'.concat(x.id, '"><span class="hsl" style="').concat(x.logo_url ? "background-image:url('".concat(esc(x.logo_url), "')") : "", '">').concat(x.logo_url ? "" : esc(x.name.charAt(0).toUpperCase()), "</span><b>").concat(esc(x.name), "</b></button>")).join(""), "</div></div>");
};
function houseSheet(id) {
  const h = (window.HS || {})[id];
  if (!h) return;
  const fl = S.T.filter((t) => ((window.TH || {})[t.id] || []).includes(+id)), l = linksOf(h);
  const d = document.createElement("div");
  d.className = "mod sheet";
  d.style.zIndex = 1e5;
  d.setAttribute("role", "dialog");
  d.setAttribute("aria-modal", "true");
  d.innerHTML = '<div class="mbox"><div class="mbody"><button class="x" aria-label="Close">\u2715</button>'.concat(tcHero({ img: h.logo_url, name: h.name, sq: true, sub: "Production house", chips: [fl.length + " film" + (fl.length == 1 ? "" : "s")] })).concat(h.about ? '<p style="margin:.6rem 0 0;font-size:.88rem;line-height:1.5;opacity:.85;text-align:left;white-space:pre-wrap">'.concat(esc(h.about), "</p>") : "").concat(l.length ? '<p style="margin:.5rem 0 0;font-size:.82rem">'.concat(l.map((u) => '<a href="'.concat(esc(u), '" target="_blank" rel="noopener nofollow" style="color:var(--acc,#c8101e);margin:0 .4rem">').concat(esc(hostOf(u)), "</a>")).join(""), "</p>") : "", '\n <h4 style="margin:1rem 0 .4rem">').concat(fl.length, " film").concat(fl.length == 1 ? "" : "s", "</h4>").concat(fl.map((t) => {
    const po = pick(t, "poster").src;
    return '<div class="pfm"><button class="pfo" data-f="'.concat(t.id, '"><i style="').concat(po ? "background-image:url('".concat(esc(po), "')") : "", '"></i><span><b>').concat(esc(t.title), "</b><small>").concat(esc([t.year, t.genre].filter(Boolean).join(" \xB7 ")), "</small></span></button></div>");
  }).join("") || '<p class="empty">No films yet.</p>', '<div class="acts" style="justify-content:center">').concat(fl.length ? '<button class="btn ghost" id="hshare">Share</button>' : "").concat(S.mh ? +S.mh.id === +id ? '<button class="btn" id="hclaim">Edit our page</button>' : "" : '<button class="btn" id="hclaim">This is our production house</button>', '<button class="btn ghost" id="hsx">Close</button></div><div class="ok" id="hcm" role="status"></div></div></div>');
  document.body.appendChild(d);
  d.onclick = (ev) => {
    if (ev.target === d) d.remove();
  };
  d.querySelector(".x").onclick = d.querySelector("#hsx").onclick = () => d.remove();
  const hsb = d.querySelector("#hshare");
  if (hsb) hsb.onclick = () => shareLink(pageUrl("production-houses", id, h.name), h.name + " on YAABA", d.querySelector("#hcm"));
  const hc = d.querySelector("#hclaim");
  if (hc) hc.onclick = () => navTo(S.mh ? "/house/#edit" : "/house/?claim=" + +id);
  d.querySelectorAll("[data-f]").forEach((b) => b.onclick = () => {
    document.querySelectorAll(".mod").forEach((m) => m.remove());
    detail(+b.dataset.f);
  });
}
async function housePage(d) {
  const h = S.mh;
  const sr = await sb.rpc("house_stats"), st = sr.data || { films: [] }, us = (await sb.rpc("house_upload_status")).data || {}, subs = (await sb.from("film_submissions").select("id,title,status,admin_note,created_at").eq("house_id", h.id).order("created_at", { ascending: false })).data || [], sm = {};
  (st.films || []).forEach((x) => sm[x.title_id] = x);
  const A = (k) => (st.films || []).reduce((a, x) => a + +x[k], 0);
  const draw2 = () => {
    const fl = S.T.filter((t) => ((window.TH || {})[t.id] || []).includes(+h.id));
    const team = /* @__PURE__ */ new Map();
    fl.forEach((t) => creds(t).forEach((x) => {
      const k = pkey(x);
      let e = team.get(k);
      if (!e) {
        e = { k, id: x.id, n: x.n, roles: /* @__PURE__ */ new Set(), films: 0 };
        team.set(k, e);
      }
      if (x.r) e.roles.add(x.r);
      if (e.lt !== t.id) e.films++;
      e.lt = t.id;
    }));
    const row = (t) => {
      const x = sm[t.id] || {}, full = S.mnt === "films";
      return mnFilm(t, +x.buyers ? mnN(x.buyers, "purchase") + ", " + GH(x.share || 0) : [t.year, cap1(String(t.genre || "").split(",")[0].trim())].filter(Boolean).join(", "), mnN(x.views || 0, "view"), full ? [mnN(x.uniq || 0, "viewer"), (x.repeat || 0) + " watched again", GH(x.share || 0) + " your share"].concat(x.others ? ["Shared with " + mnN(x.others, "other house") + ", figures are for the whole film"] : []) : null);
    };
    const none = '<p class="mnm">No films linked to your house yet. The YAABA team adds them.</p>';
    const send = us.allowed ? us.pending >= 5 ? '<p>You have 5 films waiting for review. Wait until YAABA reviews some before sending more.</p>' : '<form id="hsf"><label>Film title<input name="title" required maxlength="160"></label><label>Year<input name="year" type="number" min="1900" max="2100"></label><label>Genre<input name="genre" maxlength="60" placeholder="e.g. drama"></label><label>Description<textarea name="description" rows="4" maxlength="3000"></textarea></label><label>Poster picture (JPG, PNG or WebP)<input type="file" name="poster" accept="image/jpeg,image/png,image/webp"></label><label>Link to the film (YouTube, Vimeo or Google Drive, set to \u201Canyone with the link\u201D)<input name="video_link" type="url" required placeholder="https://"></label><label>Link to the trailer (optional)<input name="trailer_link" type="url" placeholder="https://"></label><label>Cast and crew: names and roles (we add them for you)<textarea name="cast_note" rows="4" maxlength="3000"></textarea></label><p style="font-size:.78rem;opacity:.65;margin:.4rem 0">Only upload films you own or have the rights to. YAABA reviews every film before it goes live.</p><div class="acts"><button class="btn">Send for review</button></div><div class="ok" id="hsm" role="status"></div></form>' : "<p>Sending films opens when your house has " + (us.need || 3) + " films on YAABA (you have " + (us.films || 0) + "), or when YAABA opens it for you.</p>";
    const form = '<form id="hpf"><div class="mnph"><div class="crp sq" style="background-image:' + (h.logo_url ? "url('" + esc(h.logo_url) + "')" : "none") + '">' + (h.logo_url ? "" : "+") + '<input type="file" name="logo" aria-label="Choose a logo" accept="image/jpeg,image/png,image/webp"></div><span><b>Your logo</b><small id="cphn">Tap the square to change it (JPG, PNG or WebP).</small></span></div><label>About your production house<textarea name="about" rows="5" maxlength="1500" placeholder="Tell people about your work.">' + esc(h.about || "") + '</textarea></label><label>Links, one per line (up to 5)<textarea name="links" rows="3" placeholder="https://">' + esc(linksOf(h).join("\n")) + '</textarea></label><div class="ok" id="hpm" role="status"></div><div class="acts"><button class="btn">Save changes</button></div><p class="mnm">Your house name and film list are changed by the YAABA team only.</p></form>';
    const buy = A("buyers");
    d.innerHTML = mnTop({ img: h.logo_url, sq: true, name: h.name, sub: "Production house", tabs: [["", "Overview"], ["films", "Films and cast"], ["edit", "Edit page"], ["send", "Send a film"]] }) + (S.mnt === "films" ? mnCard("Films", fl.map(row).join("") || none) + mnCard("Cast and crew you worked with", '<div class="mnpp">' + [...team.values()].sort((a, b) => b.films - a.films).map((e) => (e.id ? '<a href="' + new URL(pageUrl("people", e.id, e.n)).pathname + '">' : "<span>") + "<b>" + esc(e.n) + vb(e.id) + "</b><small>" + esc([...new Set([...e.roles].map(shortRole))].slice(0, 3).join(", ")) + ", " + mnN(e.films, "film") + "</small>" + (e.id ? "</a>" : "</span>")).join("") + "</div>" + (team.size ? "" : '<p class="mnm">Nobody listed yet.</p>')) : S.mnt === "edit" ? '<div class="mncol">' + mnCard("Edit your public page", form) + "</div>" : S.mnt === "send" ? '<div class="mncol">' + mnCard("Send a film", send) + (subs.length ? mnCard("Films you sent", subs.map((x) => '<div class="mnf"><span><b>' + esc(x.title) + "</b><small>" + (x.status == "pending" ? "Waiting for review" : x.status == "approved" ? "Accepted. YAABA is preparing it for release" : "Not accepted") + (x.admin_note ? ". " + esc(x.admin_note) : "") + "</small></span><em>" + new Date(x.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "short" }) + "</em></div>").join("")) : "") + "</div>" : mnStats([[A("views"), A("views") === 1 ? "View" : "Views"], [buy, buy === 1 ? "Purchase" : "Purchases"], [GH(A("share")), "Your share"]]) + '<div class="mng"><div>' + mnCard("Films", (fl.slice(0, 4).map(row).join("") || none) + (fl.length > 4 ? '<button class="btn ghost" data-go="films">See all ' + fl.length + " films</button>" : "")) + "</div><div>" + mnCard("Send a film", '<p>Send a new film for the YAABA team to check.</p><div class="acts"><button class="btn" data-go="send">Send a film</button></div>') + mnCard("Edit your page", '<p>Change your logo, your story and your links.</p><div class="acts"><button class="btn ghost" data-go="edit">Edit page</button></div>') + mnPub("production-houses", h) + "</div></div>");
    mnWire(d, draw2, "production-houses", h);
    const sf = d.querySelector("#hsf");
    if (sf) sf.onsubmit = async (ev) => {
      ev.preventDefault();
      const v = Object.fromEntries(new FormData(sf)), b = sf.querySelector(".btn"), m2 = d.querySelector("#hsm");
      b.disabled = true;
      m2.textContent = "Sending\u2026";
      try {
        let poster = null;
        if (v.poster && v.poster.size) {
          v.poster = await shrinkImg(v.poster, 1600);
          if (v.poster.size > 5e6) throw new Error("Poster is too big (max 5 MB).");
          const ext = (v.poster.name.split(".").pop() || "jpg").toLowerCase(), path = "houses-own/".concat(S.user.id, "/").concat(Date.now(), "-poster.").concat(ext);
          const u = await sb.storage.from("films").upload(path, v.poster, { cacheControl: "3600", contentType: v.poster.type });
          if (u.error) throw u.error;
          poster = sb.storage.from("films").getPublicUrl(path).data.publicUrl;
        }
        const row = { house_id: h.id, title: (v.title || "").trim(), year: v.year ? +v.year : null, genre: (v.genre || "").trim() || null, description: (v.description || "").trim() || null, poster_url: poster, video_link: (v.video_link || "").trim(), trailer_link: (v.trailer_link || "").trim() || null, cast_note: (v.cast_note || "").trim() || null };
        const q = await sb.from("film_submissions").insert(row);
        if (q.error) throw new Error(/video_link|check/i.test(q.error.message) ? "Check that the film link starts with https://" : /row-level/i.test(q.error.message) ? "You can't send films right now." : q.error.message);
        await housePage(d);
        ptoast("Film sent. The YAABA team will check it.");
      } catch (er) {
        m2.textContent = er.message || "Something went wrong.";
        b.disabled = false;
      }
    };
    const f = d.querySelector("#hpf"), m = d.querySelector("#hpm");
    if (!f) return;
    d.querySelector("[name=logo]").onchange = (ev) => mnPicked(d, ev.target);
    f.onsubmit = async (ev) => {
      ev.preventDefault();
      const v = Object.fromEntries(new FormData(f)), b = f.querySelector(".btn");
      b.disabled = true;
      m.textContent = "Saving\u2026";
      try {
        let logo = h.logo_url || "";
        if (v.logo && v.logo.size) {
          v.logo = await shrinkImg(v.logo, 1600);
          if (v.logo.size > 5e6) throw new Error("Logo is too big (max 5 MB).");
          const ext = (v.logo.name.split(".").pop() || "png").toLowerCase(), path = "houses-own/".concat(S.user.id, "/").concat(Date.now(), ".").concat(ext);
          const u = await sb.storage.from("films").upload(path, v.logo, { cacheControl: "3600", contentType: v.logo.type });
          if (u.error) throw u.error;
          logo = sb.storage.from("films").getPublicUrl(path).data.publicUrl;
        }
        const ls = (v.links || "").split(/\n+/).map((x) => x.trim()).filter(Boolean);
        if (ls.some((u) => !/^https?:\/\/[^\s]+$/i.test(u))) throw new Error("Each link must start with https://");
        const links = ls.slice(0, 5).map((u) => ({ u })), about = (v.about || "").trim();
        const q = await sb.rpc("update_my_house", { p_about: about, p_logo: logo, p_links: links.length ? links : null });
        if (q.error) throw q.error;
        Object.assign(h, { about: about || null, logo_url: logo || null, links: links.length ? links : null });
        if (window.HS[h.id]) Object.assign(window.HS[h.id], { about: h.about, logo_url: h.logo_url, links: h.links });
        draw2();
        d.querySelector("#hpm").textContent = "Saved. Your public page is updated.";
      } catch (er) {
        m.textContent = er.message || "Something went wrong.";
        b.disabled = false;
      }
    };
  };
  S.mnd = draw2;
  draw2();
}
/* films that are not on YAABA: found on Wikidata (free, public domain facts), with the year and who worked on them */
const WD = "https://www.wikidata.org/w/api.php?format=json&origin=*&action=";
const WDK = ["Q11424", "Q24862", "Q506240", "Q93204", "Q5398426", "Q1259759", "Q24869", "Q202866"];
const wdGet = async (q) => {
  const c = new AbortController(), t = setTimeout(() => c.abort(), 12e3);
  try {
    const r = await fetch(WD + q, { signal: c.signal });
    if (!r.ok) throw new Error("wd");
    return await r.json();
  } finally {
    clearTimeout(t);
  }
};
const wdVals = (e, p) => ((e.claims || {})[p] || []).map((x) => ((x.mainsnak || {}).datavalue || {}).value).filter(Boolean);
async function wdEnts(ids, props) {
  const o = {};
  for (let i = 0; i < ids.length; i += 50) Object.assign(o, (await wdGet("wbgetentities&languages=en|mul&props=" + props + "&ids=" + ids.slice(i, i + 50).join("|"))).entities || {});
  return o;
}
const wdName = (e) => (((e || {}).labels || {}).en || ((e || {}).labels || {}).mul || {}).value || "";
const wdFilm = (e) => {
  const y = wdVals(e, "P577").map((d) => +String(d.time || "").slice(1, 5)).filter((n) => n > 1880), nf = wdVals(e, "P1874")[0];
  return { id: e.id, name: wdName(e), year: y.length ? Math.min(...y) : null, note: ((e.descriptions || {}).en || {}).value || "", link: /^\d+$/.test(nf || "") ? "https://www.netflix.com/title/" + nf : "" };
};
async function wdFind(name) {
  const w = String(name).replace(/["|:]/g, " ").trim(), r = await wdGet("query&list=search&srlimit=8&srsearch=" + encodeURIComponent(w + " haswbstatement:" + WDK.map((k) => "P31=" + k).join("|")));
  const ids = (((r.query || {}).search) || []).map((x) => x.title).filter((x) => /^Q\d+$/.test(x));
  if (!ids.length) return [];
  const E = await wdEnts(ids, "labels|descriptions|claims");
  return ids.map((i) => E[i]).filter(Boolean).map(wdFilm).filter((x) => x.name);
}
/* is this person named in the film? cast member, director, writer, producer, camera, editor, composer, voice */
const wdWords = (s) => pnorm(s).normalize("NFKD").replace(/[\u0300-\u036f]/g, "").split(/[^a-z0-9]+/).filter(Boolean).sort().join(" ");
async function wdCheck(id, person) {
  const e = (await wdEnts([id], "labels|descriptions|claims"))[id];
  if (!e || !wdName(e)) return null;
  const ids = [...new Set([].concat(...["P161", "P725", "P57", "P58", "P162", "P344", "P1040", "P86"].map((p) => wdVals(e, p).map((v) => v.id))))].filter(Boolean).slice(0, 250);
  const L = ids.length ? await wdEnts(ids, "labels|aliases") : {}, me = wdWords(person);
  return Object.assign(wdFilm(e), { listed: ids.length, inIt: Object.values(L).some((x) => [wdName(x)].concat((((x || {}).aliases || {}).en || []).map((a) => a.value)).some((n) => n && wdWords(n) === me)) });
}
/* what to call the place a link opens */
const linkName = (u) => {
  let h = "";
  try {
    h = new URL(u).hostname.replace(/^www\./, "");
  } catch (e) {
  }
  const k = [[/(^|\.)netflix\.com$/, "Netflix"], [/(^|\.)primevideo\.com$|(^|\.)amazon\./, "Prime Video"], [/(^|\.)youtube\.com$|^youtu\.be$/, "YouTube"], [/(^|\.)showmax\.com$/, "Showmax"], [/(^|\.)apple\.com$/, "Apple TV"], [/(^|\.)disneyplus\.com$/, "Disney+"], [/(^|\.)vimeo\.com$/, "Vimeo"], [/(^|\.)irokotv\.com$/, "iROKOtv"]].find((x) => x[0].test(h));
  return k ? k[1] : h;
};
const partSay = (x) => x.part === "extra" ? "Background character" : x.as_name ? "as " + x.as_name : "";
/* My page (/creator/) and My house (/house/): full pages with their own address. Parts: #films, #edit, #send */
const mnN = (n, w) => (+n || 0).toLocaleString("en-GB") + " " + w + (+n === 1 ? "" : "s");
const mnCard = (t, h) => '<section class="mnc"><h2>' + t + "</h2>" + h + "</section>";
const mnStats = (a) => '<div class="mns">' + a.map((x) => "<div><b>" + x[0] + "</b><small>" + x[1] + "</small></div>").join("") + "</div>";
const mnFilm = (t, sub, right, chips) => {
  const po = pick(t, "poster").src;
  return '<div class="mnf"><i style="' + (po ? "background-image:url('" + esc(po) + "')" : "") + '"></i><span><b>' + esc(t.title) + "</b><small>" + esc(sub) + "</small>" + (chips ? '<span class="mnk">' + chips.map((c) => "<u>" + esc(c) + "</u>").join("") + "</span>" : "") + "</span><em>" + right + "</em></div>";
};
const mnTop = (o) => '<header class="mnh"><div class="mna' + (o.sq ? " sq" : "") + '" style="' + (o.img ? "background-image:url('" + esc(o.img) + "')" + (/^[\d.]+% [\d.]+%$/.test(o.focus || "") ? ";background-position:" + o.focus : "") : "") + '">' + (o.img ? "" : esc(String(o.name).charAt(0))) + "</div><div><h1>" + esc(o.name) + (o.id ? vb(o.id) : "") + "</h1><p>" + esc(o.sub) + '</p></div></header><div class="mnt" role="group" aria-label="Parts of this page">' + o.tabs.map((t) => '<button type="button" data-go="' + t[0] + '" aria-pressed="' + (S.mnt === t[0]) + '">' + t[1] + "</button>").join("") + "</div>";
const mnPub = (kind, x) => mnCard("Your public page", '<p>This is what everyone sees when they open your name.</p><div class="acts"><a class="btn" href="' + new URL(pageUrl(kind, x.id, x.name)).pathname + '">See it</a><button type="button" class="btn ghost" id="mnsh">Share link</button></div><div class="ok" id="mnsm" role="status"></div>');
function mnPicked(d, i) {
  const f = i.files && i.files[0];
  if (!f) return;
  i.parentNode.style.backgroundImage = "url('" + URL.createObjectURL(f) + "')";
  d.querySelector("#cphn").textContent = "New picture chosen. Press Save changes to keep it.";
}
function mnWire(d, redraw, kind, x) {
  d.querySelectorAll("[data-go]").forEach((b) => b.onclick = () => {
    if (S.mnt === b.dataset.go) return;
    history.pushState(null, "", location.pathname + (b.dataset.go ? "#" + b.dataset.go : ""));
    S.mnt = b.dataset.go;
    redraw();
    scrollTo(0, 0);
    const n = d.querySelector('.mnt [aria-pressed="true"]');
    if (n) n.focus({ preventScroll: true });
  });
  const sh = d.querySelector("#mnsh");
  if (sh) sh.onclick = () => shareLink(pageUrl(kind, x.id, x.name), x.name + " on YAABA", d.querySelector("#mnsm"));
}
const mnPart = () => {
  const k = location.hash.slice(1);
  return ["films", "edit"].concat(PAGE === "house" ? ["send"] : ["add"]).includes(k) ? k : "";
};
if (MINE) ["popstate", "hashchange"].forEach((n) => addEventListener(n, () => {
  const k = mnPart();
  if (k === S.mnt || S.q || !S.mnd) return;
  S.mnt = k;
  S.mnd();
}));
async function mineDraw() {
  const cr = PAGE === "creator", own = cr ? S.me : S.mh, B = $("#body"), on = $(cr ? "#tocr" : "#tohs");
  S.mnt = mnPart();
  S.mnd = null;
  if (on) on.classList.add("mon");
  B.innerHTML = '<main><div class="mn"><p class="mnl" role="status">Loading\u2026</p></div></main>' + LEGAL;
  const d = B.querySelector(".mn"), cl = +(location.search.match(/[?&]claim=(\d+)/) || [])[1] || 0;
  if (own) {
    if (cl) history.replaceState(null, "", location.pathname + location.hash);
    await (cr ? creatorPage : housePage)(d);
  } else await claimPage(d, cr, cl);
  if (TV && d.isConnected && document.activeElement === document.body) {
    const f = d.querySelector("button,a");
    if (f) f.focus({ preventScroll: true });
  }
}
/* nobody linked to this account yet: ask for a page, or say where the request is */
async function claimPage(d, cr, id) {
  const tb = cr ? "person_claims" : "house_claims", col = cr ? "person_id" : "house_id", all = (cr ? window.PPL : window.HS) || {}, kind = cr ? "people" : "production-houses", nm = (x) => x ? esc(x.name) : "this page";
  const L = ((await sb.from(tb).select("id," + col + ",status").eq("user_id", S.user.id)).data || []), mine = L.find((x) => +x[col] === id) || (id ? null : L.find((x) => x.status === "pending") || L[0]), x = all[id || mine && mine[col]];
  const box = (t, p, b) => {
    d.innerHTML = '<div class="mncol mnq">' + mnCard(t, "<p>" + p + '</p><div class="ok" id="mnsm" role="status"></div><div class="acts">' + b + "</div>") + "</div>";
  };
  const back = x ? '<a class="btn ghost" href="' + new URL(pageUrl(kind, x.id, x.name)).pathname + '">Back to the page</a>' : '<a class="btn ghost" href="/">Go to YAABA home</a>';
  const sent = () => box("Request sent", "The YAABA team checks that " + (cr ? "you are really " + nm(x) : "you really represent " + nm(x)) + ". Once they approve, open <b>" + (cr ? "My page" : "My house") + "</b> in the menu to edit it.", back);
  if (mine && !S.isAdmin && mine.status !== "approved") return mine.status === "pending" ? sent() : box("Request not approved", "The YAABA team did not approve your request for " + nm(x) + '. If this is a mistake, contact us from the <a href="/about.html">About page</a>.', back);
  if (!id || !x) return box(cr ? "No page linked yet" : "No production house linked yet", cr ? "Your account is not linked to a cast or crew page. Find your name, open it and press <b>This is me</b>." : "Your account is not linked to a production house. Find your house, open it and press <b>This is our production house</b>.", '<a class="btn" href="/' + kind + '/">' + (cr ? "Find my name" : "Find our house") + "</a>");
  const who = '<div class="mnw"><div class="mna' + (cr ? "" : " sq") + '" style="' + (x.photo_url || x.logo_url ? "background-image:url('" + esc(x.photo_url || x.logo_url) + "')" : "") + '">' + (x.photo_url || x.logo_url ? "" : esc(x.name.charAt(0))) + "</div></div>";
  const tk = ((await sb.rpc("claimed_pages")).data || {})[cr ? "p" : "h"] || [];
  if (tk.map(Number).includes(id)) return box("This page already has an owner", nm(x) + " is linked to another account. If it is yours, sign out, then sign in with the email you used before.", '<button class="btn" id="mnso">Sign out</button>' + back), d.querySelector("#mnso").onclick = out;
  box(cr ? "Are you " + nm(x) + "?" : "Do you represent " + nm(x) + "?", S.isAdmin ? "You are signed in as the YAABA admin, so the page is linked to this account straight away." : "Your account is " + esc(S.user.email || "") + ". The YAABA team checks every request before the page becomes yours.", '<button class="btn" id="mncl">' + (cr ? "Yes, this is me" : "Yes, this is our house") + "</button>" + back);
  d.querySelector(".mnc").insertAdjacentHTML("afterbegin", who);
  d.querySelector("#mncl").onclick = async (ev) => {
    const b = ev.currentTarget, m = d.querySelector("#mnsm");
    b.disabled = true;
    m.textContent = "Sending\u2026";
    const row = { email: S.user.email, status: "pending" };
    row[col] = id;
    let r = await sb.from(tb).insert(row);
    if (r.error && /duplicate|unique/i.test(r.error.message)) r = {};
    if (!r.error && S.isAdmin) {
      const c = await sb.from(tb).select("id").eq(col, id).eq("user_id", S.user.id).single();
      r = c.error ? c : await sb.rpc(cr ? "approve_claim" : "approve_house_claim", { cid: c.data.id });
      if (!r.error) return navTo(location.pathname);
    }
    if (r.error) {
      m.textContent = r.error.message || "It was not sent. Check your internet, then try again.";
      b.disabled = false;
      return;
    }
    sent();
  };
}
const linksOf = (e) => {
  let l = e && e.links;
  if (!Array.isArray(l)) return [];
  return l.map((x) => x && x.u).filter((u) => /^https?:\/\//i.test(u || "")).slice(0, 12);
};
const hostOf = (u) => {
  try {
    return new URL(u).hostname.replace(/^www\./, "");
  } catch (e) {
    return u;
  }
};
const bioHTML = (e) => {
  const p = e.id && window.PPL && window.PPL[e.id] || {};
  const b = p.bio, l = linksOf(p);
  return (b ? '<p style="margin:.6rem 0 0;font-size:.88rem;line-height:1.5;opacity:.85;text-align:left;white-space:pre-wrap">'.concat(esc(b), "</p>") : "") + (l.length ? '<p style="margin:.5rem 0 0;font-size:.82rem">'.concat(l.map((u) => '<a href="'.concat(esc(u), '" target="_blank" rel="noopener nofollow" style="color:var(--acc,#c8101e);margin:0 .4rem">').concat(esc(hostOf(u)), "</a>")).join(""), "</p>") : "");
};
const claimBtn = (e) => !e.id ? "" : S.me ? +S.me.id === +e.id ? '<button class="btn" id="pclaim">Edit my page</button>' : "" : '<button class="btn" id="pclaim">This is me</button>';
const SOCIALS = [["instagram", "Instagram", "instagram.com", "@yourname or https://instagram.com/\u2026"], ["linkedin", "LinkedIn", "linkedin.com", "https://linkedin.com/in/\u2026"], ["facebook", "Facebook", "facebook.com", "https://facebook.com/\u2026"], ["tiktok", "TikTok", "tiktok.com", "@yourname or https://tiktok.com/@\u2026"], ["youtube", "YouTube", "youtube.com", "https://youtube.com/@\u2026"], ["x", "X / Twitter", "x.com", "@yourname or https://x.com/\u2026"], ["imdb", "IMDb", "imdb.com", "https://imdb.com/name/\u2026"], ["web", "Website", "", "https://"]];
const socialKey = (l) => {
  if (l && l.k && SOCIALS.some((x) => x[0] === l.k)) return l.k;
  const h = hostOf(l && l.u || "");
  if (/(^|\.)twitter\.com$/.test(h)) return "x";
  if (/(^|\.)youtu\.be$/.test(h)) return "youtube";
  const m = SOCIALS.find((x) => x[2] && (h === x[2] || h.endsWith("." + x[2])));
  return m ? m[0] : null;
};
function socialFields(me) {
  const by = {}, other = [];
  (Array.isArray(me.links) ? me.links : []).forEach((l) => {
    if (!l || !/^https?:\/\//i.test(l.u || "")) return;
    const k = socialKey(l);
    if (k && !by[k]) by[k] = l.u; else other.push(l.u);
  });
  return '<div style="margin:1rem 0 .3rem"><b>Find me elsewhere</b><br><small style="opacity:.7">Add up to 5 places you already use, such as Instagram and LinkedIn first. They show on your page and help Google match this page to the real you.</small></div>' + SOCIALS.map((x) => '<label>' + x[1] + '<input name="s_' + x[0] + '" type="text" inputmode="url" autocomplete="off" placeholder="' + x[3] + '" value="' + esc(by[x[0]] || "") + '"></label>').join("") + '<label>Other links, one per line<textarea name="links" rows="2" placeholder="https://">' + esc(other.join("\n")) + '</textarea></label>';
}
function socialUrl(k, raw) {
  let v = (raw || "").trim();
  if (!v) return null;
  const h = v.replace(/^@/, "");
  if (!/^https?:\/\//i.test(v)) {
    if (/^@?[A-Za-z0-9._]{2,40}$/.test(v)) {
      if (k === "instagram") return "https://instagram.com/" + h;
      if (k === "tiktok") return "https://tiktok.com/@" + h;
      if (k === "x") return "https://x.com/" + h;
    }
    if (/^[^\s\/]+\.[^\s]+$/.test(v)) v = "https://" + v;
  }
  if (!/^https?:\/\/[^\s]+$/i.test(v)) throw new Error("Check the " + (SOCIALS.find((x) => x[0] === k) || [0, "link"])[1] + " link. It should start with https://");
  const d = (SOCIALS.find((x) => x[0] === k) || [])[2];
  if (d && k !== "web") {
    const hh = hostOf(v);
    const ok = hh === d || hh.endsWith("." + d) || k === "x" && /twitter\.com$/.test(hh) || k === "youtube" && /youtu\.be$/.test(hh);
    if (!ok) throw new Error("The " + SOCIALS.find((x) => x[0] === k)[1] + " link should be a " + d + " link.");
  }
  return v;
}
const nudgeDone = () => {
  try {
    if (S.user && S.user.user_metadata && S.user.user_metadata.links_added) return true;
    return !!(S.user && localStorage.getItem("atmax_ln_" + S.user.id));
  } catch (e) {
    return false;
  }
};
function nudgeEl() {
  if (!S.user || !S.me || nudgeDone()) return null;
  const el = document.createElement("div");
  el.className = "lnb";
  el.setAttribute("role", "alert");
  el.style.cssText = "background:#fff4d6;color:#4a3500;border:1.5px solid #e6b422;border-radius:14px;padding:.9rem 1rem;margin:.6rem 4%;display:flex;flex-direction:column;gap:.7rem;font-size:.95rem;line-height:1.4;position:relative;z-index:6";
  el.innerHTML = '<div><b>\u26A0\uFE0F Add your page link to your bios</b><br>Put your YAABA page link in your Instagram, LinkedIn and other social bios, so Google can show you as part of the film industry. Have you done it?</div><div style="display:flex;gap:.6rem;flex-wrap:wrap"><button type="button" class="lnc" style="border:1.5px solid #4a3500;background:none;color:#4a3500;border-radius:999px;padding:.6rem 1.1rem;font-weight:700;font-size:.92rem;line-height:1;cursor:pointer">Copy my link</button><button type="button" class="lnd" style="border:0;background:#1f9d55;color:#fff;border-radius:999px;padding:.6rem 1.1rem;font-weight:700;font-size:.92rem;line-height:1;cursor:pointer">I have added it \u2713</button></div>';
  el.querySelector(".lnc").onclick = async (ev) => {
    const ok = await copyText(pageUrl("people", S.me.id, S.me.name));
    ev.target.textContent = ok ? "Copied \u2713 Now paste it in your bios" : "Copy failed. Open Edit profile";
  };
  el.querySelector(".lnd").onclick = async () => {
    document.querySelectorAll(".lnb").forEach((x) => x.remove());
    try {
      localStorage.setItem("atmax_ln_" + S.user.id, "1");
    } catch (e) {
    }
    try {
      const r = await sb.auth.updateUser({ data: { links_added: true } });
      if (r && r.data && r.data.user) S.user = Object.assign(S.user, { user_metadata: r.data.user.user_metadata });
      else S.user.user_metadata = Object.assign({}, S.user.user_metadata, { links_added: true });
    } catch (e) {
    }
  };
  return el;
}
function linkNudge() {
  document.querySelectorAll("#lnbTop").forEach((x) => x.remove());
  let n = 0;
  const t = setInterval(() => {
    n++;
    if (!S.user || n > 10) return clearInterval(t);
    if (!S.me) return;
    clearInterval(t);
    const el = nudgeEl();
    if (!el) return;
    el.id = "lnbTop";
    el.style.margin = ".6rem 4% 0";
    const app = document.getElementById("app");
    if (app && app.parentNode) app.parentNode.insertBefore(el, app);
  }, 1000);
}
function savedPanel(me, roles) {
  const url = pageUrl("people", me.id, me.name), r = (roles && roles[0] || "").toLowerCase(), rr = r.replace(/^(a|an) /, ""), job = r ? (/^[aeiou]/.test(rr) ? "an " : "a ") + rr : "a film professional";
  const W = "var(--wine,#9b2c4b)", st = (n, h, t, extra) => '<div style="display:flex;gap:.9rem;align-items:flex-start"><span style="flex:none;width:1.9rem;height:1.9rem;border-radius:50%;background:' + W + ';color:#fff;font-weight:700;font-size:.95rem;display:flex;align-items:center;justify-content:center">' + n + '</span><div style="flex:1;min-width:0"><div style="font-weight:700;font-size:1.02rem;line-height:1.9rem">' + h + '</div><div style="opacity:.75;font-size:.93rem;line-height:1.4">' + t + '</div>' + (extra ? '<div style="margin-top:.8rem">' + extra + '</div>' : "") + '</div></div>';
  const pill = (href, label) => '<a href="' + href + '" target="_blank" rel="noopener" style="text-decoration:none;border:1.5px solid ' + W + ';color:' + W + ';border-radius:999px;padding:.55rem 1rem;font-weight:600;font-size:.92rem;line-height:1">' + label + '</a>';
  const copyBox = '<div style="display:flex;align-items:center;gap:.5rem;background:var(--bg,#fff);border:1.5px solid var(--line,#eadde1);border-radius:12px;padding:.3rem .3rem .3rem .9rem"><input id="cpurl" readonly value="' + esc(url) + '" onclick="this.select()" style="flex:1;min-width:0;width:100%;border:0;background:none;margin:0;padding:.5rem 0;font-size:.92rem;outline:none;text-overflow:ellipsis"><button type="button" id="cpcopy" style="flex:none;border:0;border-radius:9px;background:' + W + ';color:#fff;font-weight:700;padding:.75rem 1.1rem;font-size:1rem;line-height:1;cursor:pointer;margin:0">Copy link</button></div><small id="cpcm" role="status" style="display:block;margin-top:.45rem;opacity:.8;font-size:.85rem"></small>';
  return '<style>@keyframes cpop{0%{transform:scale(.4);opacity:0}70%{transform:scale(1.12)}100%{transform:scale(1);opacity:1}}.cpok{animation:cpop .5s ease-out}@media(prefers-reduced-motion:reduce){.cpok{animation:none}}#cpcopy:active{transform:scale(.97)}#cpcm:empty{display:none!important}</style>'
    + '<div id="cpshare" style="display:flex;flex-direction:column;gap:1.3rem;border-radius:18px;padding:1.3rem;margin:.8rem 0 1.4rem;background:linear-gradient(160deg,rgba(155,44,75,.12),rgba(155,44,75,.03));border:1.5px solid rgba(155,44,75,.35)">'
    + '<div style="display:flex;align-items:center;gap:.9rem"><span class="cpok" style="flex:none;width:2.8rem;height:2.8rem;border-radius:50%;background:#1f9d55;color:#fff;font-size:1.5rem;display:flex;align-items:center;justify-content:center">\u2713</span><div><div style="font-weight:800;font-size:1.25rem;line-height:1.2">Your profile is saved</div><div style="opacity:.75;font-size:.95rem;margin-top:.15rem">One quick step so Google finds you</div></div></div>'
    + st(1, "Copy your page link", "This is your own page on YAABA.", copyBox)
    + st(2, "Paste it in your bios", "Add it to the link or website box on Instagram, LinkedIn, TikTok and Facebook.", '<div style="display:flex;gap:.6rem;flex-wrap:wrap">' + pill("https://www.instagram.com/accounts/edit/", "Open Instagram") + pill("https://www.linkedin.com/in/me/", "Open LinkedIn") + '</div>')
    + st(3, "That is it", "Google can then link your profiles to this page and show you as " + esc(job) + ".")
    + '</div>';
}
async function copyText(t) {
  try {
    await navigator.clipboard.writeText(t);
    return true;
  } catch (e) {
    try {
      const a = document.createElement("textarea");
      a.value = t;
      a.style.cssText = "position:fixed;opacity:0";
      document.body.appendChild(a);
      a.select();
      const ok = document.execCommand("copy");
      a.remove();
      return ok;
    } catch (e2) {
      return false;
    }
  }
}
async function creatorPage(d) {
  const me = S.me;
  const r = await sb.rpc("creator_stats"), st = r.data || { films: [], ratings: [], trend: [], overall: {}, views: [] };
  const T = (id) => S.T.find((x) => x.id == id), rt = {}, vw = {};
  (st.ratings || []).forEach((x) => rt[x.title_id] = x);
  (st.views || []).forEach((x) => vw[x.title_id] = x);
  /* my requests, and my approved films from elsewhere. Without these tables the page works as before */
  let CQ = [], OF = [], credOn = false, openAs = "", said = "";
  const loadCr = async () => {
    const [a, b] = await Promise.all([sb.from("credit_requests").select("*").eq("user_id", S.user.id).order("created_at", { ascending: false }), sb.from("other_films").select("*").eq("person_id", me.id).order("year", { ascending: false })]);
    credOn = !a.error && !b.error;
    CQ = a.data || [];
    OF = b.data || [];
  };
  await loadCr();
  const ov = st.overall || {}, tv = (st.views || []).reduce((a, x) => a + x.total, 0);
  const tr = st.trend || [], mx = 5, myRoles = () => {
    const o = /* @__PURE__ */ new Set();
    S.T.forEach((t) => creds(t).forEach((x) => {
      if (+x.id === +me.id && x.r) o.add(x.r);
    }));
    return [...o].slice(0, 4);
  };
  let said2 = "";
  /* the part choice opens or hides the As box */
  const partWire = (f) => {
    const a = f.querySelector(".mnas"), go = () => {
      const p = (f.querySelector("[name=part]:checked") || {}).value;
      a.hidden = p === "extra";
      a.querySelector("input").placeholder = p === "small" ? "Bank guard, market woman\u2026" : "The character's name";
      a.querySelector("small").textContent = p === "small" ? "Write what the part is." : "";
    };
    f.querySelectorAll("[name=part]").forEach((r) => r.onchange = go);
    go();
  };
  const sendCr = async (f, row, next) => {
    const m = f.querySelector(".ok"), b = f.querySelector(".btn:not([type=button])");
    b.disabled = true;
    m.textContent = "Sending\u2026";
    try {
      if (typeof row === "function") row = await row();
      const r = await sb.rpc("send_credit", { p: row });
      if (r.error) throw new Error(/violates check/.test(r.error.message) ? "Check the year and the link. The link must start with https://" : r.error.message);
      await loadCr();
      next();
    } catch (e) {
      m.textContent = e.message || "It was not sent. Check your internet, then try again.";
      b.disabled = false;
    }
  };
  const crWire = () => {
    d.querySelectorAll("[data-as]").forEach((b) => b.onclick = () => {
      openAs = b.dataset.as;
      draw2();
      const n = d.querySelector(".mnaf [name=part]:checked");
      if (n) n.focus();
    });
    const af = d.querySelector(".mnaf");
    if (af) {
      partWire(af);
      af.querySelector("[data-asx]").onclick = () => {
        openAs = "";
        draw2();
      };
      af.onsubmit = (ev) => {
        ev.preventDefault();
        const v = Object.fromEntries(new FormData(af));
        sendCr(af, { kind: "as", title_id: +af.dataset.t, role: af.dataset.r, part: v.part, as: v.as }, () => {
          openAs = "";
          said2 = "Sent. The film page changes when the YAABA team approves it.";
          draw2();
        });
      };
    }
    d.querySelectorAll("[data-ofx]").forEach((b) => b.onclick = async () => {
      const x = OF.find((o) => +o.id === +b.dataset.ofx);
      if (!x || !confirm("Remove \u201C" + x.name + "\u201D from your page?")) return;
      b.disabled = true;
      const r = await sb.rpc("remove_other_film", { fid: x.id });
      said = r.error ? r.error.message : x.name + " is removed.";
      await loadCr();
      draw2();
    });
    const f = d.querySelector("#ofa");
    if (!f) return;
    partWire(f);
    let src = "";
    const el = f.elements, box = f.querySelector("#ofr"), part = f.querySelector("#ofp"), fb = f.querySelector("#off");
    el.role.onchange = () => part.hidden = !isPart(el.role.value);
    el.name.oninput = () => src = "";
    f.addEventListener("input", () => f.querySelector(".ok").textContent = "");
    const find = async () => {
      const q = el.name.value.trim();
      if (q.length < 2) {
        box.textContent = "Type the film name first.";
        return el.name.focus();
      }
      fb.disabled = true;
      box.textContent = "Looking\u2026";
      try {
        const L = await wdFind(q);
        box.innerHTML = L.length ? "<p>Tap your film.</p>" + L.map((x, i) => '<button type="button" class="ofc" data-i="' + i + '" aria-pressed="false"><b>' + esc(x.name) + "</b><small>" + esc(x.note.includes(String(x.year)) ? x.note : [x.year, x.note].filter(Boolean).join(", ")) + "</small></button>").join("") + "<p>Not in the list? Fill in the rest yourself.</p>" : "<p>Not found. Many Ghanaian films are not listed yet, so fill in the rest yourself.</p>";
        box.querySelectorAll(".ofc").forEach((b) => b.onclick = () => {
          const x = L[+b.dataset.i];
          box.querySelectorAll(".ofc").forEach((y) => y.setAttribute("aria-pressed", y === b));
          el.name.value = x.name;
          el.year.value = x.year || "";
          if (x.link && !el.link.value) el.link.value = x.link;
          src = x.id;
        });
      } catch (e) {
        box.innerHTML = "<p>The film list did not open. Fill in the rest yourself.</p>";
      }
      fb.disabled = false;
    };
    fb.onclick = find;
    el.name.onkeydown = (ev) => {
      if (ev.key === "Enter") {
        ev.preventDefault();
        find();
      }
    };
    f.onsubmit = (ev) => {
      ev.preventDefault();
      const m = f.querySelector(".ok"), v = Object.fromEntries(new FormData(f)), y = v.year.trim(), l = v.link.trim(), bad = !v.name.trim() ? ["Type the film name.", "name"] : y && !/^(18|19|20)\d\d$/.test(y) ? ["Write the year with 4 numbers, like 2024.", "year"] : !v.role ? ["Choose your work in the film.", "role"] : isPart(v.role) && v.part !== "extra" && !v.as.trim() ? ["Write who you played.", "as"] : l && !/^https:\/\/[^\s.]+\.\S+$/i.test(l) ? ["The link must start with https://", "link"] : null;
      if (bad) {
        m.textContent = bad[0];
        return el[bad[1]].focus();
      }
      sendCr(f, async () => {
        let proof = "";
        if (v.proof && v.proof.size) {
          const ph = await shrinkImg(v.proof, 1600);
          if (ph.size > 5e6) throw new Error("The photo is too big (max 5 MB).");
          const path = "creators/" + S.user.id + "/proof-" + Date.now() + "." + (ph.name.split(".").pop() || "jpg").toLowerCase(), u = await sb.storage.from("films").upload(path, ph, { cacheControl: "3600", contentType: ph.type });
          if (u.error) throw u.error;
          proof = sb.storage.from("films").getPublicUrl(path).data.publicUrl;
        }
        return { kind: "film", name: v.name, year: y, role: v.role, part: isPart(v.role) ? v.part : "crew", as: v.as, link: l, source: src, proof };
      }, () => {
        said = "Sent. It shows on your page when the YAABA team approves it.";
        history.pushState(null, "", location.pathname + "#films");
        S.mnt = "films";
        draw2();
        d.querySelector("#ofm").scrollIntoView({ block: "center" });
      });
    };
  };
  const draw2 = () => {
    const fl = (st.films || []).map(T).filter(Boolean), role = (t) => [...new Set(creds(t).filter((x) => +x.id === +me.id && x.r).map((x) => shortRole(x.r)))].join(", ");
    const chips = (t) => {
      const a = rt[t.id], v = vw[t.id];
      return [a ? "\u2605 " + (+a.avg).toFixed(1) + " from " + mnN(a.votes, "rating") : "No ratings yet", mnN(v ? v.uniq : 0, "viewer")];
    };
    const row = (t) => mnFilm(t, [role(t)].concat(creds(t).filter((x) => +x.id === +me.id).map(playedAs)).filter(Boolean).join(", "), mnN(vw[t.id] ? vw[t.id].total : 0, "view"), S.mnt === "films" ? chips(t) : null);
    const radios = (nm, on) => '<fieldset class="mnr"><legend>Your part in this film</legend>' + [["named", "A character with a name"], ["small", "A small role with no name"], ["extra", "Background character"]].map((o) => '<label><input type="radio" name="' + nm + '" value="' + o[0] + '"' + (on === o[0] ? " checked" : "") + ">" + o[1] + "</label>").join("") + "</fieldset>";
    const asField = (v) => '<label class="mnas">As<input name="as" maxlength="80" autocomplete="off" value="' + esc(v || "") + '"><small></small></label>';
    /* one line for each acting role I have in a YAABA film, with its own small form */
    const asRows = (t) => !credOn ? "" : creds(t).filter((x) => +x.id === +me.id && isPart(x.r)).map((x) => {
      const k = t.id + "|" + x.r, w = CQ.find((c) => c.kind === "as" && c.status === "pending" && +c.title_id === +t.id && (c.role || "") === x.r), has = playedAs(x);
      if (openAs === k) return '<form class="mnaf" data-t="' + t.id + '" data-r="' + esc(x.r) + '"><h3>Who did you play in ' + esc(t.title) + "?</h3>" + radios("part", w ? w.part : isExtra(x) ? "extra" : "named") + asField(w ? w.as_name : x.a) + '<div class="ok" role="status"></div><div class="acts"><button class="btn">Send for approval</button><button type="button" class="btn ghost" data-asx>Cancel</button></div></form>';
      return '<div class="mnaw">' + (w ? "<p><b>Waiting for approval:</b> " + esc(partSay(w)) + "</p>" : "") + '<button type="button" class="btn ghost" data-as="' + esc(k) + '">' + (w || has ? "Change your character" : "Add your character") + (creds(t).filter((y) => +y.id === +me.id && isPart(y.r)).length > 1 ? " (" + esc(shortRole(x.r)) + ")" : "") + "</button></div>";
    }).join("");
    const ofRow = (x, right, extra) => '<div class="mnf"><i aria-hidden="true" class="mnno">' + esc(String(x.name || x.film_name).charAt(0).toUpperCase()) + "</i><span><b>" + esc(x.name || x.film_name) + "</b><small>" + esc([x.year || x.film_year, x.part === "extra" ? "" : shortRole(x.role), partSay(x)].filter(Boolean).join(", ")) + "</small>" + (extra || "") + "</span><em>" + right + "</em></div>";
    const pend = CQ.filter((c) => c.kind === "film" && c.status === "pending"), no = CQ.filter((c) => c.kind === "film" && c.status === "rejected").slice(0, 3);
    const others = !credOn ? "" : mnCard("Other films", "<p>Films you worked on that are not on YAABA. They show on your public page after the YAABA team checks them.</p>" + OF.map((x) => ofRow(x, '<button type="button" class="btn ghost" data-ofx="' + x.id + '" aria-label="Remove ' + esc(x.name) + '">Remove</button>')).join("") + pend.map((x) => ofRow(x, "Waiting")).join("") + no.map((x) => ofRow(x, "Not approved")).join("") + '<div class="ok" id="ofm" role="status">' + esc(said) + '</div><div class="acts"><button type="button" class="btn" data-go="add">Add a film</button></div>');
    const addForm = '<form id="ofa"><label>Film name<input name="name" maxlength="120" autocomplete="off" required></label><div class="acts"><button type="button" class="btn ghost" id="off">Find the film</button></div><div id="ofr" role="status"></div><label>Year<input name="year" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="2024"></label><label>Your work in the film<select name="role"><option value="">Choose your work\u2026</option>' + ROLE_OPTS + '</select></label><div id="ofp" hidden>' + radios("part", "named") + asField("") + '</div><label>Where people can watch it (optional)<input name="link" type="url" maxlength="400" placeholder="https://"></label><label>Proof, like a photo of the end credits (optional)<input name="proof" type="file" accept="image/jpeg,image/png,image/webp"><small>It helps the YAABA team say yes when the film is not in the list. Do not send an ID card.</small></label><div class="ok" role="status"></div><div class="acts"><button class="btn">Send for approval</button><button type="button" class="btn ghost" data-go="films">Cancel</button></div></form>';
    said = "";
    const form = '<form id="cpf"><div class="mnph"><div class="crp" style="background-image:' + (me.photo_url ? "url('" + esc(me.photo_url) + "')" : "none") + '">' + (me.photo_url ? "" : "+") + '<input type="file" name="photo" aria-label="Choose a photo" accept="image/jpeg,image/png,image/webp"></div><span><b>Your photo</b><small id="cphn">Tap the circle to change it (JPG, PNG or WebP).</small></span></div><div class="fpk" id="cfpk"></div><label>About you<textarea name="bio" rows="5" maxlength="1200" placeholder="Tell people who you are and what you have worked on.">' + esc(me.bio || "") + "</textarea></label>" + socialFields(me) + '<div class="ok" id="cpm" role="status"></div><div class="acts"><button class="btn">Save changes</button></div><p class="mnm">Your name and roles are changed by the YAABA team only. Add your characters and other films in My films.</p></form>';
    d.innerHTML = mnTop({ img: me.photo_url, focus: me.photo_focus, name: me.name, id: me.id, sub: myRoles().map(shortRole).filter((x, i, a) => a.indexOf(x) === i).join(", ") || "Cast and crew", tabs: [["", "Overview"], ["films", "My films"], ["edit", "Edit page"]] }) + (S.mnt === "add" && credOn ? '<div class="mncol">' + mnCard("Add a film that is not on YAABA", addForm) + "</div>" : S.mnt === "films" ? mnCard("My films", (said2 ? '<div class="ok" role="status">' + esc(said2) + "</div>" : "") + fl.map((t) => row(t) + asRows(t)).join("") || '<p class="mnm">No published films yet. The YAABA team adds them.</p>') + others : S.mnt === "edit" ? '<div class="mncol">' + mnCard("Edit your public page", form) + "</div>" : mnStats([[ov.avg ? (+ov.avg).toFixed(1) : "\u2013", ov.votes ? mnN(ov.votes, "rating") : "No ratings yet"], [tv, tv === 1 ? "View" : "Views"], [fl.length, fl.length === 1 ? "Film" : "Films"]]) + '<div class="mng"><div>' + mnCard("My films", (fl.slice(0, 4).map(row).join("") || '<p class="mnm">No published films yet. The YAABA team adds them.</p>') + (fl.length > 4 ? '<button class="btn ghost" data-go="films">See all ' + fl.length + " films</button>" : "")) + (tr.length ? mnCard("Ratings, last 12 months", '<div class="ctr">' + tr.map((x) => '<span title="' + esc(x.m) + ": " + x.avg + " from " + mnN(x.votes, "rating") + '"><b>' + (+x.avg).toFixed(1) + '</b><div class="ctb"><i style="height:' + Math.max(6, x.avg / mx * 100) + '%"></i></div><small>' + new Date(x.m + "-15").toLocaleDateString("en-GB", { month: "short" }) + "</small></span>").join("") + "</div>") : "") + "</div><div>" + mnCard("Edit your page", '<p>Change your photo, your story and your links.</p><div class="acts"><button class="btn" data-go="edit">Edit page</button></div>') + mnPub("people", me) + "</div></div>");
    said2 = "";
    mnWire(d, draw2, "people", me);
    crWire();
    if (S.mnt !== "edit") return;
    d.querySelector("[name=photo]").onchange = (ev) => mnPicked(d, ev.target);
    const f = d.querySelector("#cpf"), m = d.querySelector("#cpm");
    {
      const pk = d.querySelector("#cfpk");
      if (pk) focusPick(pk, me.photo_url, me.photo_focus);
    }
    f.onsubmit = async (ev) => {
      ev.preventDefault();
      const v = Object.fromEntries(new FormData(f)), b = f.querySelector(".btn");
      b.disabled = true;
      m.textContent = "Saving\u2026";
      try {
        let photo = me.photo_url || "";
        if (v.photo && v.photo.size) {
          v.photo = await shrinkImg(v.photo, 1600);
          if (v.photo.size > 5e6) throw new Error("Photo is too big (max 5 MB).");
          const ext = (v.photo.name.split(".").pop() || "jpg").toLowerCase(), path = "creators/".concat(S.user.id, "/").concat(Date.now(), ".").concat(ext);
          const u = await sb.storage.from("films").upload(path, v.photo, { cacheControl: "3600", contentType: v.photo.type });
          if (u.error) throw u.error;
          photo = sb.storage.from("films").getPublicUrl(path).data.publicUrl;
        }
        const links = [], seen = {};
        SOCIALS.forEach((x) => {
          const u = socialUrl(x[0], v["s_" + x[0]]);
          if (u && !seen[u]) {
            seen[u] = 1;
            links.push({ u, k: x[0] });
          }
        });
        (v.links || "").split(/\n+/).map((x) => x.trim()).filter(Boolean).forEach((u0) => {
          const u = socialUrl("web", u0);
          if (u && !seen[u]) {
            seen[u] = 1;
            links.push({ u });
          }
        });
        if (links.length > 5) throw new Error("You can add up to 5 links. Remove " + (links.length - 5) + " and save again.");
        const bio = (v.bio || "").trim();
        let q = await sb.rpc("update_my_profile2", { p_bio: bio, p_photo: photo, p_links: links.length ? links : null, p_focus: photo ? v.focus || null : null });
        if (q.error && /update_my_profile2|schema cache|does not exist/i.test(q.error.message || "")) {
          q = await sb.rpc("update_my_profile", { p_bio: bio, p_photo: photo, p_links: links.length ? links : null, p_focus: photo ? v.focus || null : null });
        }
        if (q.error) throw q.error;
        Object.assign(me, { bio: bio || null, photo_url: photo || null, photo_focus: photo ? v.focus || null : null, links: links.length ? links : null });
        if (window.PPL[me.id]) Object.assign(window.PPL[me.id], { bio: me.bio, photo_url: me.photo_url, photo_focus: me.photo_focus, links: me.links });
        m.textContent = "Saved. Your public profile is updated.";
        draw2();
        d.querySelector("#cpm").textContent = "Saved. Your public profile is updated.";
        const fm = d.querySelector("#cpf");
        fm.insertAdjacentHTML("beforebegin", savedPanel(me, myRoles()));
        d.querySelectorAll(".lnb").forEach((x) => x.remove());
        fm.style.display = "none";
        d.querySelector("#cpshare").insertAdjacentHTML("beforeend", '<button type="button" id="cpedit" style="align-self:flex-start;background:none;border:1.5px solid currentColor;border-radius:999px;padding:.6rem 1.1rem;font-weight:600;font-size:.95rem;line-height:1;color:inherit;cursor:pointer">Edit again</button>');
        d.querySelector("#cpedit").onclick = () => {
          d.querySelector("#cpshare").remove();
          fm.style.display = "";
          fm.scrollIntoView({ block: "start", behavior: "smooth" });
        };
        const cb = d.querySelector("#cpcopy");
        cb.onclick = async () => {
          const ok = await copyText(d.querySelector("#cpurl").value);
          cb.textContent = ok ? "Copied \u2713" : "Hold the link to copy";
          d.querySelector("#cpcm").textContent = ok ? "Copied. Now paste it into your bios (step 2)." : "";
        };
        d.querySelector("#cpshare").scrollIntoView({ block: "center", behavior: "smooth" });
      } catch (er) {
        m.textContent = er.message || "Something went wrong.";
        b.disabled = false;
      }
    };
  };
  S.mnd = draw2;
  draw2();
}
const SFS = [["all", "All"], ["films", "Films"], ["cast", "Cast"], ["crew", "Crew"], ["genre", "Genres"]];
function searchHTML(q) {
  const f = S.sf || "all", chips = '<div class="sfc">'.concat(SFS.map(([k, l]) => '<button data-sf="'.concat(k, '" class="').concat(f == k ? "on" : "", '">').concat(l, "</button>")).join(""), "</div>");
  let h = chips;
  const has = (a) => String(a || "").toLowerCase().includes(q);
  const genres = [...new Set(S.T.flatMap((t) => String(t.genre || "").split(/[,/]/).map((x) => x.trim()).filter(Boolean)))].filter((g) => has(g));
  const films = S.T.filter((t) => f == "genre" ? genres.some((g) => String(t.genre || "").toLowerCase().includes(g.toLowerCase())) : has(t.title) || has(t.title_sub) || has(t.title + " " + t.title_sub) || has(t.genre) || has(t.director) || has(t.series_name) || has(t.year));
  const ppl = [...peopleIdx().values()].filter((e) => (e.n.toLowerCase().includes(q) || has(e.l)) && (f == "all" || f == "cast" && e.cast || f == "crew" && [...e.roles].some((r) => !isCast(r))));
  if (f == "genre" && genres.length) h += '<div class="sfg">'.concat(genres.map((g) => '<button data-g="'.concat(esc(g), '">').concat(esc(g), "</button>")).join(""), "</div>");
  if ((f == "all" || f == "films" || f == "genre") && films.length) h += rail(f == "genre" ? "Films in this genre" : "Films", films);
  if ((f == "all" || f == "cast" || f == "crew") && ppl.length) h += '<section class="rw"><h3 class="rowt">'.concat(f == "cast" ? "Cast" : f == "crew" ? "Crew" : "People", '</h3><div class="lbs">').concat(ppl.slice(0, 40).map((e) => '<button class="lbc r0 ppc'.concat(vcl(e.id), '" data-pp="').concat(esc(e.k), '"><span class="lba" style="').concat(e.p ? "background-image:url('".concat(esc(e.p), "')") : "", '">').concat(e.p ? "" : esc(e.n.charAt(0).toUpperCase()), "</span><b>").concat(esc(e.n)).concat(vb(e.id), "</b><small>").concat(esc(e.l || [...e.roles].slice(0, 2).join(" \xB7 ")), '</small><span class="lbr" style="font-size:.7rem;opacity:.7">').concat(e.films.length, " film").concat(e.films.length == 1 ? "" : "s", "</span></button>")).join(""), "</div></section>");
  if (f == "all") {
    const hs = Object.values(window.HS || {}).filter((x) => String(x.name || "").toLowerCase().includes(q));
    if (hs.length) h += '<section class="rw"><h3 class="rowt">Production houses</h3><div class="lbs">'.concat(hs.slice(0, 20).map((x) => '<button class="lbc r0 ppc" data-hh="'.concat(esc(x.id), '"><span class="lba" style="').concat(x.logo_url ? "background-image:url('".concat(esc(x.logo_url), "')") : "", '">').concat(x.logo_url ? "" : esc(String(x.name).charAt(0).toUpperCase()), "</span><b>").concat(esc(x.name), "</b><small>Production house</small></button>")).join(""), "</div></section>");
  }
  if (h === chips || h.length === chips.length + (f == "genre" && genres.length ? 1 : 0) && 0) h += '<p class="empty">Nothing matches \u201C'.concat(esc(S.q), "\u201D. Try a film, a person or a genre.</p>");
  return h;
}
function searchBind() {
  document.querySelectorAll("[data-sf]").forEach((b) => b.onclick = () => {
    S.sf = b.dataset.sf;
    body();
  });
  document.querySelectorAll("[data-pp]").forEach((b) => b.onclick = () => personSheet(b.dataset.pp));
  document.querySelectorAll("[data-hh]").forEach((b) => b.onclick = () => houseSheet(b.dataset.hh));
  document.querySelectorAll("[data-g]").forEach((b) => b.onclick = () => {
    S.q = b.dataset.g;
    S.sf = "genre";
    const qi = document.getElementById("q");
    if (qi) qi.value = S.q;
    body();
  });
}
const cdOn = (t) => !t.in_production && t.status === "soon" && t.publish_at && new Date(t.publish_at) > Date.now();
const cdHTML = (t, big) => {
  if (!cdOn(t)) return "";
  const d = new Date(t.publish_at), f = d.toLocaleDateString(void 0, { day: "numeric", month: "short", year: "numeric" });
  return '<div class="cd'.concat(big ? " big" : "", '" data-cd="').concat(esc(t.publish_at), '" data-cid="').concat(t.id, '"><span class="cdl">Releases in</span><div class="cdb">').concat([["d", "days"], ["h", "hrs"], ["m", "min"], ["s", "sec"]].map(([u, l]) => '<i><b data-u="'.concat(u, '">--</b><small>').concat(l, "</small></i>")).join(""), '</div><span class="cdd">').concat(f, "</span></div>");
};
let cdFlip = 0, cdDay = new Date().toDateString();
function cdTick() {
  const now = Date.now();
  /* the time has come: the film is out, wherever it is on the page */
  (S.T || []).forEach((t) => {
    if (t.status === "soon" && !t.in_production && t.publish_at && new Date(t.publish_at) <= now) {
      t.status = "published";
      cdFlip = 1;
    }
  });
  /* a new day: "in 3 days" becomes "in 2 days" */
  const day = new Date().toDateString();
  if (day !== cdDay) {
    cdDay = day;
    if ((S.T || []).some(soonOnly)) cdFlip = 1;
  }
  document.querySelectorAll("[data-cd]").forEach((e) => {
    const r = Math.floor((new Date(e.dataset.cd) - now) / 1e3);
    if (!(r > 0)) return;
    const v = { d: Math.floor(r / 86400), h: Math.floor(r % 86400 / 3600), m: Math.floor(r % 3600 / 60), s: r % 60 };
    e.querySelectorAll("[data-u]").forEach((b) => {
      const x = v[b.dataset.u], tx = b.dataset.u === "d" ? String(x) : String(x).padStart(2, "0");
      if (b.textContent !== tx) b.textContent = tx;
    });
    e.classList.toggle("far", v.d >= 60);
  });
  /* never redraw under a film that is playing or an open page: only that film's own page is opened fresh */
  if (!cdFlip || document.querySelector(".player")) return;
  const m = document.querySelector(".mod[data-film]"), t = m && S.T.find((x) => x.id == m.dataset.film);
  if (m && t && outNow(t) && m.querySelector("[data-cd]")) return detail(t.id);
  if (document.querySelector(".mod")) return;
  cdFlip = 0;
  if (PAGE !== "admin" && document.querySelector("#body")) body();
}
/* a page left open for a while asks again if a film got a new time or came out */
async function soonSync() {
  if (document.hidden || PV || !S.T || !S.T.length || PAGE === "admin" || !document.querySelector("#body")) return;
  const q = await sb.from("titles").select("id,status,publish_at,in_production").neq("status", "draft");
  if (q.error || !q.data) return;
  let c = 0;
  q.data.forEach((n) => {
    const t = S.T.find((x) => x.id == n.id);
    if (!t) return;
    const st = n.status === "soon" && !n.in_production && n.publish_at && new Date(n.publish_at) <= Date.now() ? "published" : n.status;
    if (t.status !== st || (t.publish_at || "") !== (n.publish_at || "")) c = 1;
    t.status = st;
    t.publish_at = n.publish_at;
    t.in_production = n.in_production;
  });
  if (c) cdFlip = 1;
}
if (!window.__sST) window.__sST = setInterval(soonSync, 12e4);
if (!window.__cdT) window.__cdT = setInterval(cdTick, 1e3);
const tile = (t) => '<button class="tile" data-id="'.concat(t.id, '" style="background-image:').concat(artf(t), ";background-position:").concat(pick(t, "poster").pos, '"><div class="gl"><b>').concat(esc(t.title), "</b><small>").concat(esc([t.year, t.genre, t.plays > 0 ? "\u{1F441} " + t.plays : ""].filter(Boolean).join(" \xB7 ")), "</small><em>").concat(t.in_production ? "In the making" : t.status === "soon" ? "Coming soon" : PLAYI + " View details", "</em></div>").concat(cdHTML(t)).concat(chip(t)).concat(pbadge(t)).concat(bar(t)).concat(t.in_production && donOn(t) ? '<span class="fundc" role="button" tabindex="0" data-fund="'.concat(t.id, '">Fund this film</span>') : "", "</button>");
const cap1 = (x) => String(x || "").trim().replace(/^./, (c) => c.toUpperCase());
const rtime = (t) => t.runtime > 0 ? (t.runtime >= 3600 ? Math.floor(t.runtime / 3600) + "h " : "") + Math.max(1, Math.round(t.runtime % 3600 / 60)) + "m" : "";
const factLine = (t) => [t.series_name ? "Series" : "Film", cap1(t.genre), t.year, rtime(t), t.age_rating].filter(Boolean).map(esc).join('<i class="dt"></i>');
/* how many days until a film comes out: 0 is today */
const daysTo = (x) => {
  const a = new Date(x), b = new Date();
  return Math.round((new Date(a.getFullYear(), a.getMonth(), a.getDate()) - new Date(b.getFullYear(), b.getMonth(), b.getDate())) / 864e5);
};
/* counts down: 1 month, 3 weeks, 2 weeks, 7 days to 2 days, tomorrow, today */
const comeOn = (t) => {
  if (!t.publish_at) return "Coming soon";
  const n = daysTo(t.publish_at);
  if (n > 31) return "Coming " + dLong(t.publish_at);
  return "Coming " + (n < 1 ? "today at " + new Date(t.publish_at).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }) : n === 1 ? "tomorrow" : n < 8 ? "in " + n + " days" : n < 15 ? "in 2 weeks" : n < 22 ? "in 3 weeks" : "in 1 month");
};
const cardNote = (t) => {
  if (making(t)) return "In the making";
  if (soonOnly(t)) return comeOn(t);
  const h = S.H.find((x) => x.title_id == t.id);
  if (h && h.duration > 0 && h.position > 5) return Math.max(1, Math.round((h.duration - h.position) / 60)) + "m left";
  const a = access(t.id), p = opts(t.id).filter((o) => +o.price > 0).map((o) => +o.price);
  return a ? daysLeft(a) + " days of access left" : p.length ? "Watch from " + GH(Math.min.apply(null, p)) : "Free to watch";
};
/* the rounded watch button: a play sign, a short word, and the price in its own red tag */
const PLAYI = '<svg class="pi" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5L20.1 12 7 19.5v-4.43L12.37 12 7 8.93z"/></svg>';
const watchIn = (id) => {
  const p = opts(id).map((o) => +o.price).filter((x) => x > 0), a = access(id);
  if (!p.length) return PLAYI + "<span>Watch free</span>";
  if (a) return PLAYI + "<span>Watch now</span>";
  return PLAYI + "<span>" + (lapsed(id) ? "Watch again" : "Watch") + '</span><em class="wpr">' + (p.length > 1 ? "<i>from </i>" : "") + GH(Math.min.apply(null, p)) + "</em>";
};
const cardFoot = (t) => {
  if (making(t) || soonOnly(t)) return '<span class="xs">' + esc(cardNote(t)) + "</span>";
  const n = cardNote(t), left = /left$/.test(n);
  return '<button type="button" class="wpill" data-play="' + t.id + '" aria-label="' + esc("Watch " + t.title + ", " + n) + '">' + watchIn(t.id) + "</button>" + (left ? '<span class="xs">' + esc(n) + "</span>" : "");
};
/* film cards in rows: an upright poster that opens into a wide picture when it is pointed at or picked with a remote */
const xcard = (t) => {
  const p = pick(t, "poster"), w = pick(t, "pc"), im = (o) => o.src ? "url('".concat(esc(o.src.replace(/'/g, "%27")), "')") : artf(t);
  return '<div class="xc"><button class="xb" data-id="'.concat(t.id, '" aria-label="').concat(esc([t.title, t.title_sub, cardNote(t)].filter(Boolean).join(", ")), '"><i class="xp" style="background-image:').concat(im(p), ";background-position:").concat(p.pos, '"></i><i class="xw" style="background-image:').concat(im(w), ";background-position:").concat(w.pos, '"></i><span class="xt">').concat(titleH(t), "</span>").concat(cdHTML(t)).concat(bar(t), '</button><div class="xi"><b>').concat(esc(t.title), "</b>", t.title_sub ? '<span class="xsb">'.concat(esc(t.title_sub), "</span>") : "", '<span class="xm">').concat(factLine(t), '</span>').concat(cardFoot(t), '<span class="xd">').concat(esc(t.description || ""), "</span></div></div>");
};
function xcOpen(c) {
  const rl = c.closest(".rail");
  rl.querySelectorAll(".xc.on").forEach((x) => x !== c && x.classList.remove("on"));
  c.classList.add("on");
  clearTimeout(rl._x);
  rl._x = setTimeout(() => {
    const a = c.getBoundingClientRect(), b = rl.getBoundingClientRect(), g = 18;
    if (a.right > b.right - g) rl.scrollBy({ left: a.right - b.right + g, behavior: "smooth" });
    else if (a.left < b.left) rl.scrollBy({ left: a.left - b.left - g, behavior: "smooth" });
  }, 380);
}
let _xt = 0;
document.addEventListener("pointerover", (e) => {
  if (e.pointerType !== "mouse") return;
  const c = e.target.closest && e.target.closest(".xc");
  clearTimeout(_xt);
  if (c) {
    if (!c.classList.contains("on")) _xt = setTimeout(() => c.isConnected && xcOpen(c), 160);
  } else if (!document.querySelector(".xb:focus-visible")) _xt = setTimeout(() => document.querySelectorAll(".rc:not(.one) .xc.on").forEach((x) => x.classList.remove("on")), 250);
});
document.addEventListener("focusin", (e) => {
  const c = e.target.closest && e.target.closest(".xc");
  if (c && e.target.matches(":focus-visible")) xcOpen(c);
});
const rail = (n, a) => {
  if (!a.length) return "";
  return '<section class="rw xr2'.concat(a.length < 4 && S.view === "home" && !S.q.trim() && !FEW() ? " hr2" : "", '"><h3 class="rowt">').concat(esc(n), '</h3><div class="rc xr1').concat(a.length === 1 && FEW() ? " one" : "", '"><button class="ar l" aria-label="Scroll left">\u2039</button><div class="rail xr">').concat(a.map(xcard).join("")).concat('</div><button class="ar r" aria-label="Scroll right">\u203A</button></div></section>');
};
/* "Browse by type": one button for each type that has a film, films that are coming soon included. It opens on Action if an action film is out, or on the type of the newest film that is out */
const typed = () => S.T.filter((t) => outNow(t) || soonOnly(t));
const typesOf = (L) => [...new Set([].concat(...L.map(genreSet)))].sort((a, b) => (b === "action") - (a === "action") || a.localeCompare(b));
const typeFilms = (k) => typed().filter((t) => genreSet(t).includes(k)).sort((a, b) => outNow(b) - outNow(a) || b.id - a.id);
function typeRow(L) {
  const ts = typesOf(typed());
  if (ts.length < 2) return "";
  if (!ts.includes(S.ty)) S.ty = typesOf(L)[0] === "action" ? "action" : (genreSet([...L].sort((a, b) => b.id - a.id).find((t) => genreSet(t).length) || {})[0] || ts[0]);
  return tabWin("tyw", "Browse by type", "Type of film", ts.map((k) => [k, cap1(k)]), S.ty, typeFilms(S.ty));
}
/* a window with a row of buttons on top; the chosen button decides which films are inside */
const tabWin = (c, title, label, tabs, on, films) => '<section class="rw xr2 '.concat(c, '"><h3 class="rowt">').concat(title, '</h3><div class="tyb" role="group" aria-label="').concat(label, '">').concat(tabs.map(([k, n]) => '<button type="button" data-ty="'.concat(esc(k), '" aria-pressed="').concat(k === on, '">').concat(esc(n), "</button>")).join(""), '</div><div class="rc xr1"><button class="ar l" aria-label="Scroll left">\u2039</button><div class="rail xr" aria-live="polite">').concat(films.map(xcard).join(""), '</div><button class="ar r" aria-label="Scroll right">\u203A</button></div></section>');
function tabWire(c, pick2) {
  const w = document.querySelector("." + c);
  if (!w || !w.querySelector(".tyb")) return;
  w.querySelectorAll("[data-ty]").forEach((b) => b.onclick = () => {
    if (b.getAttribute("aria-pressed") === "true") return;
    w.querySelectorAll("[data-ty]").forEach((x) => x.setAttribute("aria-pressed", x === b));
    const r = w.querySelector(".rail");
    r.innerHTML = pick2(b.dataset.ty).map(xcard).join("");
    r.scrollLeft = 0;
    r.querySelectorAll("[data-id]").forEach((x) => x.onclick = () => detail(+x.dataset.id));
    r.querySelectorAll("[data-play]").forEach((x) => x.onclick = () => play(+x.dataset.play));
    b.scrollIntoView({ block: "nearest", inline: "nearest" });
  });
}
function typeWire() {
  tabWire("tyw", (k) => typeFilms(S.ty = k));
  tabWire("sow", (k) => soonIn(S.wn = k));
}
/* the top menu is see-through at the top of the page and solid once the page moves under it */
{
  let on = null;
  const f = () => {
    const v = scrollY > 8;
    if (v !== on) document.documentElement.classList.toggle("scr", on = v);
  };
  addEventListener("scroll", f, { passive: true });
}
function runDeep() {
  if (window.DEEP) {
    const dd = window.DEEP;
    window.DEEP = null;
    try {
      localStorage.removeItem("atmax_deep");
    } catch (e) {
    }
    let tries = 0;
    const go2 = () => {
      try {
        if (dd.f && (S.T || []).find((x) => x.id == dd.f)) {
          detail(+dd.f);
          return;
        }
        if (dd.p && window.PPL && window.PPL[dd.p]) {
          personSheet(String(dd.p));
          return;
        }
        if (dd.h && window.HS && window.HS[dd.h]) {
          houseSheet(dd.h);
          return;
        }
      } catch (e) {
      }
      if (++tries < 25) setTimeout(go2, 300);
    };
    setTimeout(go2, 300);
  }
}
function navPhone() {
  const nv = document.querySelector("nav");
  if (!nv || !isPhone()) return;
  const tabs = nv.querySelector(".tabs"), q = nv.querySelector("#q");
  const sr = document.createElement("button");
  sr.className = "nic";
  sr.id = "nsr";
  sr.setAttribute("aria-label", "Search");
  sr.title = "Search";
  tabs.after(sr);
  sr.onclick = () => {
    nv.classList.toggle("sq");
    nv.classList.remove("open");
    if (nv.classList.contains("sq")) q.focus();
  };
  if (!S.user) return;
  const pan = document.createElement("div");
  pan.className = "npan";
  ["list", "history"].forEach((v) => {
    const b = tabs.querySelector('[data-v="' + v + '"]');
    if (b) pan.appendChild(b);
  });
  ["#sw", "#tohs", "#tocr", "#rgb", "#toadm", "#out"].forEach((i) => {
    const b = nv.querySelector(i);
    if (b) pan.appendChild(b);
  });
  const mo = document.createElement("button");
  mo.className = "nic";
  mo.id = "nmo";
  mo.setAttribute("aria-label", "Menu");
  mo.title = "Menu";
  mo.setAttribute("aria-expanded", "false");
  nv.appendChild(mo);
  nv.appendChild(pan);
  mo.onclick = (e) => {
    e.stopPropagation();
    const o = nv.classList.toggle("open");
    nv.classList.remove("sq");
    mo.setAttribute("aria-expanded", o);
  };
  pan.addEventListener("click", () => nv.classList.remove("open"));
  document.addEventListener("click", (e) => {
    if (!nv.contains(e.target)) nv.classList.remove("open");
  });
}
/* on a TV the account buttons live in one menu under the profile name, so the bar stays on one line and the remote has less to pass */
function navTV() {
  const nv = document.querySelector("nav");
  if (!nv || !TV || !S.user || nv.querySelector(".npan")) return;
  const pan = document.createElement("div"), mo = document.createElement("button"), sw = nv.querySelector("#sw");
  pan.className = "npan";
  pan.id = "tvp";
  mo.id = "tmo";
  mo.type = "button";
  mo.className = "btn ghost";
  mo.innerHTML = "<span>".concat(esc(S.sub ? S.sub.name : "Menu"), '</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9.500l6 6 6-6"/></svg>');
  mo.setAttribute("aria-label", S.sub ? "Menu for " + S.sub.name : "Menu");
  mo.setAttribute("aria-expanded", "false");
  mo.setAttribute("aria-controls", "tvp");
  sw.textContent = "Change profile";
  ["#sw", "#tohs", "#tocr", "#rgb", "#toadm", "#out"].forEach((i) => {
    const b = nv.querySelector(i);
    if (b) pan.appendChild(b);
  });
  nv.appendChild(mo);
  nv.appendChild(pan);
  const set = (o, back) => {
    nv.classList.toggle("open", o);
    mo.setAttribute("aria-expanded", o);
    if (o) pan.querySelector("button").focus({ preventScroll: true });
    else if (back) mo.focus({ preventScroll: true });
    if (TVO.sync) TVO.sync();
  };
  nv.__shut = () => set(false, true);
  mo.onclick = () => set(!nv.classList.contains("open"), true);
  pan.addEventListener("click", () => set(false, true));
  document.addEventListener("focusin", (e) => {
    if (nv.isConnected && nv.classList.contains("open") && !pan.contains(e.target) && e.target !== mo) set(false);
  });
  document.addEventListener("click", (e) => {
    if (nv.isConnected && nv.classList.contains("open") && !nv.contains(e.target)) set(false);
  });
}
function draw() {
  if (PAGE === "home" && !document.documentElement.classList.contains("hi")) filmTab(true);
  document.body.classList.add("dk");
  frSync();
  app.innerHTML = "<nav>".concat(brand(), '<div class="tabs"><button data-v="home" class="').concat(S.view == "home" ? "on" : "", '">Home</button><button data-v="list" class="').concat(S.view == "list" ? "on" : "", '">My list (').concat(S.L.length, ')</button><button data-v="history" class="').concat(S.view == "history" ? "on" : "", '">Watched</button></div>\n <input id="q" type="search" placeholder="Search titles" aria-label="Search titles" value="').concat(esc(S.q), '"><button class="btn ghost" id="sw" style="padding:.4rem .8rem">').concat(esc(S.sub ? S.sub.name : "Profiles"), "</button>").concat(S.mh ? '<button class="btn ghost" id="tohs" style="padding:.4rem .8rem">My house</button>' : "").concat(S.me ? '<button class="btn ghost" id="tocr" style="padding:.4rem .8rem">My page</button>' : "").concat((S.me || S.mh) && !S.isAdmin ? '<button class="btn ghost" id="rgb" style="padding:.4rem .8rem">How ratings count</button>' : "").concat(S.isAdmin ? '<button class="btn ghost" id="toadm" style="padding:.4rem .8rem">Admin panel</button>' : "", '<button class="btn ghost" id="out" style="padding:.4rem .8rem">Sign out</button></nav>').concat(S.view === "home" ? homeMark() : "").concat(S.DX && (S.DX.re || S.DX.te || !S.T.length) ? '<div class="ann" style="background:#5a1a1a;color:#fff" role="alert">No films loaded. Rows found: '.concat(S.DX.rn, ", films found: ").concat(S.DX.tn, ", shown: ").concat(S.T.length, ". ").concat(esc(S.DX.te || S.DX.re || (S.DX.tn ? "All films are hidden (draft, future publish date, or row switched off)." : "Database returned no films for this visitor (check Row Level Security policy on titles).")), "</div>") : "").concat(S.set.announceOn && S.set.announce ? '<div class="ann" role="status">'.concat(esc(S.set.announce), "</div>") : "", '<div id="body"></div>');
  document.querySelectorAll("[data-v]").forEach((b) => b.onclick = () => {
    if (b.dataset.v === S.view) {
      S.q = "";
      draw();
    } else navTo(VPATH[b.dataset.v] || "/");
  });
  if (!S.user) {
    $("#sw").remove();
    document.querySelector('[data-v="list"]').remove();
    document.querySelector('[data-v="history"]').remove();
    const o = $("#out");
    o.textContent = "Sign in";
    o.onclick = () => toLogin("", "in");
    const su = document.createElement("button");
    su.id = "sup";
    su.className = "btn";
    su.style.padding = ".4rem .8rem";
    su.textContent = "Sign up";
    su.onclick = () => toLogin("", "up");
    o.after(su);
    document.querySelector("nav").classList.add("g");
    navPhone();
    $("#q").oninput = (e) => {
      S.q = e.target.value;
      body();
    };
    body();
    runDeep();
    return;
  }
  $("#sw").onclick = () => {
    S.sub = null;
    saveSub();
    navTo("/profiles/");
  };
  $("#out").onclick = out;
  const rgb = $("#rgb");
  if (rgb) rgb.onclick = () => ratingGuide();
  const th2 = $("#tohs");
  if (th2) th2.onclick = () => navTo("/house/");
  const tc = $("#tocr");
  if (tc) tc.onclick = () => navTo("/creator/");
  const ta = $("#toadm");
  if (ta) ta.onclick = () => {
    try {
      sessionStorage.removeItem("atmax_prev");
      sessionStorage.removeItem("atmax_sub");
    } catch (e) {
    }
    navTo("/admin/");
  };
  $("#q").oninput = (e) => {
    S.q = e.target.value;
    body();
  };
  navPhone();
  navTV();
  body();
  runDeep();
}
const bn = (f) => pick(f, isPhone() ? "phone" : "pc");
/* the film's title: the uploaded title picture if there is one, otherwise the words */
const titleH = (t) => t.title_img ? '<img class="tpic" src="'.concat(esc(dimg(t.title_img)), '" alt="').concat(esc(t.title), '" onerror="this.replaceWith(this.alt)">') : esc(t.title) + (t.title_sub ? '<small class="tsub">'.concat(esc(t.title_sub), "</small>") : "");
const making = (t) => !!t.in_production, soonOnly = (t) => t.status === "soon" && !making(t), outNow = (t) => t.status !== "soon" && !making(t);
const dLong = (x) => new Date(x).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
const isNew = (t) => outNow(t) && t.created_at && Date.now() - new Date(t.publish_at || t.created_at) < 60 * 864e5;
const HTAG = { star: '<path d="M12 3l2.7 5.7 6.3.8-4.6 4.3 1.2 6.2L12 17l-5.6 3 1.2-6.2L3 9.5l6.3-.8z"/>', cal: '<path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4"/>', film: '<path d="M4 5h16v14H4zM8 5v14M16 5v14M4 9.5h4M4 14.5h4M16 9.5h4M16 14.5h4"/>', new: '<path d="M4 10v4h3l8 4V6l-8 4zM18.5 9.5a4 4 0 010 5M8 14.5V19h2.5v-3.5"/>' };
const htag = (k, t) => '<span><svg viewBox="0 0 24 24" aria-hidden="true">'.concat(HTAG[k], "</svg>").concat(t, "</span>");
const heroHTML = (f) => {
  const avg = heroMeta(f).match(/([\d.]+) \u2605 \((\d+) rating/), tags = [];
  if (making(f)) tags.push(htag("film", "In the making"));
  else if (soonOnly(f)) tags.push(htag("cal", comeOn(f)));
  else if (isNew(f)) tags.push(htag("new", "Recently added"));
  if (f.hook) tags.push("<span>".concat(esc(f.hook), "</span>"));
  else if (avg) tags.push(htag("star", avg[1] + " from " + avg[2] + (avg[2] === "1" ? " rating" : " ratings")));
  const go = making(f) ? donOn(f) ? '<button class="btn" data-don="'.concat(f.id, '">Fund this film</button>') : "" : soonOnly(f) ? f.trailer_url ? '<button class="btn" data-tr="'.concat(f.id, '">Watch trailer</button>') : "" : '<button class="btn" data-play="'.concat(f.id, '"><svg class="pi" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5L20.1 12 7 19.5v-4.43L12.37 12 7 8.93z"/></svg>Play</button>');
  return '<section class="hero htgd" data-hid="'.concat(f.id, '" style="background-image:').concat(bn(f).src ? "url('".concat(esc(bn(f).src.replace(/'/g, "%27")), "'),") : "", 'linear-gradient(100deg,var(--bar),var(--wine))" data-bp="').concat(bn(f).pos, '"><h2'.concat(f.title_img ? ' class="tp"' : "", ">")).concat(titleH(f), '</h2><p class="hm">').concat(factLine(f), '</p><p class="hd">').concat(esc(f.description), '</p><div class="b">').concat(go, '<button class="btn ghost" data-id="').concat(f.id, '">More info</button></div>').concat(tags.length ? '<div class="htg">'.concat(tags.join(""), "</div>") : "", "</section>");
};
const heroList = () => {
  const l = S.T.filter((t) => t.featured);
  return l.length ? l : [S.T.find(outNow) || S.T[0]].filter(Boolean);
};
/* The banner plays the trailer without sound, then shows the photo, then moves to the next film. */
const HV = { done: {}, w: 0, v: null };
const trFile = (t) => /^https:\/\/\S+\.(mp4|webm|m4v|mov)([?#]|$)/i.test((t || {}).trailer_url || "") ? t.trailer_url : "";
const trOK = () => {
  if (PV) return false;
  const c = navigator.connection || {};
  return S.set.heroTr !== false && !S.set.noanim && !matchMedia("(prefers-reduced-motion:reduce)").matches && !c.saveData && !/2g/.test(c.effectiveType || "");
};
const heroBusy = () => document.hidden || document.querySelector(".mod,.player,.atx-ov") || document.documentElement.classList.contains("hi") && document.getElementById("hello");
const HIC = { off: '<path d="M4 9v6h4l5 4V5L8 9zM16 9l5 6M21 9l-5 6"/>', on: '<path d="M4 9v6h4l5 4V5L8 9zM16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12"/>', again: '<path d="M4 12a8 8 0 108-8c-2.5 0-4.7 1.1-6.2 2.9M5 3v4.5h4.5"/>' };
const heroBind = (n) => {
  n.querySelectorAll("[data-id]").forEach((b) => b.onclick = () => detail(+b.dataset.id));
  n.querySelectorAll("[data-play]").forEach((b) => b.onclick = () => play(+b.dataset.play));
  n.querySelectorAll("[data-tr]").forEach((b) => b.onclick = () => play(+b.dataset.tr, 1));
};
function heroStop() {
  clearInterval(HV.w);
  clearTimeout(S.ht);
  if (HV.v) {
    HV.v.pause();
    HV.v.removeAttribute("src");
    HV.v.load();
    HV.v.remove();
  }
  HV.v = null;
  document.querySelectorAll(".hero>.pyss").forEach((x) => x.remove());
}
/* a TV can only play one video at a time: let go of the banner trailer completely while a film page or a film is open */
function heroHold() {
  const el = document.querySelector(".hero[data-hid]");
  heroStop();
  if (!el) return;
  el.classList.remove("vp");
  const b = el.querySelector(".hsnd");
  if (b) b.remove();
  HV.w = setInterval(() => {
    if (!el.isConnected) return heroStop();
    if (!heroBusy()) heroRun();
  }, 700);
}
function heroRun() {
  heroStop();
  const el = document.querySelector(".hero[data-hid]");
  if (!el || S.q.trim() || S.view !== "home") return;
  const l = heroList(), t = S.T.find((x) => x.id == el.dataset.hid), src = trFile(t);
  const next = (ms) => {
    if (l.length < 2) return;
    S.ht = setTimeout(function go() {
      if (!el.isConnected) return;
      if (heroBusy()) return S.ht = setTimeout(go, 1500);
      S.hi = (l.findIndex((x) => x.id == t.id) + 1) % l.length;
      el.outerHTML = heroHTML(l[S.hi]);
      const n = document.querySelector(".hero[data-hid]");
      n.classList.add("hin");
      heroBind(n);
      heroRun();
    }, ms);
  };
  const snd = (k, label, fn) => {
    let b = el.querySelector(".hsnd");
    if (!b) {
      b = document.createElement("button");
      b.className = "hsnd";
      b.type = "button";
      el.appendChild(b);
    }
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + HIC[k] + "</svg>";
    b.setAttribute("aria-label", label);
    b.title = label;
    b.onclick = fn;
  };
  const again = () => snd("again", "Play the trailer again", () => {
    delete HV.done[t.id];
    el.querySelector(".hsnd").remove();
    heroRun();
  });
  const seen = () => {
    const r = el.getBoundingClientRect();
    return Math.min(r.bottom, innerHeight) - Math.max(r.top, 0) > r.height * 0.35;
  };
  /* when no trailer is playing: the stills, then the next film. With more films in the banner each one shows up to 3 stills */
  const rest = (ms) => {
    const a = PV ? [] : stillsOf(t);
    if (a.length) stillsPlay(el, a, () => !heroBusy() && seen(), 3000);
    next(a.length ? 4e3 + 5500 * Math.min(a.length, 3) : ms);
  };
  if (!src || !trOK()) return rest(8e3);
  if (HV.done[t.id]) {
    if (HV.done[t.id] === 1) again();
    return rest(8e3);
  }
  const start = () => {
    const v = document.createElement("video");
    let shown = 0;
    const end = (how) => {
      if (HV.v !== v) return;
      HV.done[t.id] = how;
      el.classList.remove("vp");
      clearInterval(HV.w);
      HV.v = null;
      setTimeout(() => {
        if (TV) {
          v.removeAttribute("src");
          v.load();
        }
        v.remove();
      }, 900);
      const b = el.querySelector(".hsnd");
      if (how === 1) again();
      else if (b) b.remove();
      rest(7e3);
    };
    v.className = "htr";
    v.muted = true;
    v.defaultMuted = true;
    v.playsInline = true;
    v.setAttribute("muted", "");
    v.setAttribute("playsinline", "");
    v.setAttribute("aria-hidden", "true");
    v.tabIndex = -1;
    v.disableRemotePlayback = true;
    v.onplaying = () => {
      if (shown || HV.v !== v) return;
      shown = 1;
      el.classList.add("vp");
      const s = () => snd(v.muted ? "off" : "on", v.muted ? "Turn sound on" : "Turn sound off", () => {
        v.muted = !v.muted;
        s();
      });
      s();
    };
    v.onended = () => end(1);
    v.onerror = () => end(2);
    v.src = src;
    el.insertBefore(v, el.firstChild);
    HV.v = v;
    const go = () => {
      const p = v.play();
      if (p) p.catch((e) => {
        if (e && e.name === "NotAllowedError") end(2);
      });
    };
    go();
    const t0 = Date.now();
    HV.w = setInterval(() => {
      if (!el.isConnected) return heroStop();
      if (!shown && Date.now() - t0 > 15e3) return end(2);
      if (heroBusy() || !seen()) {
        if (TV) return heroHold();
        if (!v.paused) v.pause();
      } else if (v.paused && !v.ended) go();
    }, 400);
  };
  /* the details stay up for about 4 seconds before the trailer starts; on a TV 8 seconds, so the page has settled first */
  let ready = 0;
  HV.w = setInterval(() => {
    if (!el.isConnected) return heroStop();
    if (heroBusy() || TV && !seen()) return;
    if (++ready < (TV ? 16 : 9)) return;
    clearInterval(HV.w);
    start();
  }, 500);
}
const FR = () => S.set.look === "frosted";
function frSync() {
  const b = document.body, on = FR();
  b.classList.toggle("fr", on);
  b.classList.toggle("frlow", on && (isPhone() || typeof TV !== "undefined" && TV || (navigator.hardwareConcurrency || 8) <= 2 || (navigator.deviceMemory || 8) <= 2));
  let e = document.getElementById("frbg");
  if (on) {
    b.style.setProperty("--fr", /^#[0-9a-f]{6}$/i.test(S.set.ac2 || "") ? S.set.ac2 : /^#[0-9a-f]{6}$/i.test(S.set.accent || "") ? S.set.accent : "#c8101e");
    if (!e) {
      e = document.createElement("div");
      e.id = "frbg";
      e.className = "frbg";
      e.setAttribute("aria-hidden", "true");
      e.innerHTML = "<i></i><i></i><i></i>";
      b.insertBefore(e, b.firstChild);
    }
  } else if (e) e.remove();
}
/* with fewer than 6 films the home page shows each film once, then real links instead of empty rows */
const FEW = () => S.T.filter(outNow).length < 6;
const crewRow = () => {
  const L = [...peopleIdx().values()].filter((e) => e.films.length).slice(0, 12);
  return L.length ? '<section class="rw cwr"><h3 class="rowt">Cast and crew</h3><div class="cws">'.concat(L.map((e) => '<button class="cw" data-pn="'.concat(esc(e.k), '"><i style="').concat(e.p ? "background-image:url('".concat(esc(e.p), "')") : "", '">').concat(e.p ? "" : esc(e.n.charAt(0).toUpperCase()), "</i><b>").concat(esc(e.n.toLowerCase().replace(/(^|[\s-])\S/g, (c) => c.toUpperCase()))).concat(vb(e.id), "</b><small>").concat(esc([...e.roles][0] || ""), "</small></button>")).join(""), "</div></section>") : "";
};
const FSTAGE = ["Raising money", "Getting ready to film", "Filming", "Editing", "First full cut ready", "Finished"];
const makeRow = () => {
  const l = S.T.filter(making);
  return l.length ? '<section class="rw hfr"><h3 class="rowt">Films in production</h3><p class="hfp">These films are still being made. See the whole story and choose what you want to support.</p><div class="hfs">'.concat(l.map((t) => '<div class="hf" data-hf="'.concat(t.id, '"><button class="hfi" data-id="').concat(t.id, '" aria-label="About ').concat(esc(t.title), '" style="background-image:').concat(artf(t), ";background-position:").concat(pick(t, "poster").pos, '"></button><div><b>').concat(esc(t.title), "</b><small>").concat(esc(t.genre || ""), '</small><div class="hfx"></div></div></div>')).join(""), "</div></section>") : "";
};
const soonAll = () => S.T.filter(soonOnly).sort((a, b) => (a.publish_at ? +new Date(a.publish_at) : 9e15) - (b.publish_at ? +new Date(b.publish_at) : 9e15));
/* "Coming soon" has buttons for when films come out. A button shows only when a film falls in it; films without a date are under All */
const WHEN = [["Today", 0, 0], ["Tomorrow", 1, 1], ["This week", 0, 7], ["In 2 weeks", 8, 14], ["In 3 weeks", 15, 21], ["In 1 month", 22, 31], ["Later", 32, 1e6]];
const soonIn = (w) => {
  const x = WHEN.find((y) => y[0] === w);
  return x ? soonAll().filter((t) => t.publish_at && Math.max(0, daysTo(t.publish_at)) >= x[1] && daysTo(t.publish_at) <= x[2]) : soonAll();
};
const soonRow = () => {
  const L = soonAll(), ws = WHEN.map((x) => x[0]).filter((w) => soonIn(w).length);
  if (!ws.length) return rail("Coming soon", L);
  if (!ws.includes(S.wn)) S.wn = "All";
  return tabWin("sow", "Coming soon", "When it comes out", ["All"].concat(ws).map((w) => [w, w]), S.wn, soonIn(S.wn));
};
async function helpRow() {
  if (!document.querySelector("[data-hf]")) return;
  try {
    if (!S.HF) S.HF = (await sb.rpc("cr_films")).data || [];
  } catch (e) {
    return;
  }
  (Array.isArray(S.HF) ? S.HF : []).forEach((f) => {
    const x = document.querySelector('[data-hf="' + f.id + '"] .hfx'), g = +f.goal, p = g > 0 ? Math.min(100, Math.floor(f.raised / g * 100)) : 0;
    if (x) x.innerHTML = "<small>".concat(FSTAGE[f.stage] || FSTAGE[0], "</small>").concat(g > 0 ? '<div class="fprog"><i style="width:'.concat(p, '%"></i></div>') : "", "<small>").concat(GH(f.raised), " raised").concat(g > 0 ? " of ".concat(GH(g)) : "", '</small><button class="don" data-don="').concat(f.id, '">Fund this film</button>');
  });
}
const genreTiles = (L) => {
  const gm = {};
  L.forEach((t) => genreSet(t).forEach((g) => (gm[g] = gm[g] || []).push(t)));
  const gen = Object.keys(gm).sort((a, b) => gm[b].length - gm[a].length).slice(0, 6);
  return gen.length > 2 ? '<section class="rw gnr"><h3 class="rowt">Browse by genre</h3><div class="gns">'.concat(gen.map((g) => '<button data-fg="'.concat(esc(g), '" style="background-image:linear-gradient(0deg,rgba(8,4,5,.8),rgba(8,4,5,.15)),').concat(pick(gm[g][0], "pc").src ? "url('".concat(esc(pick(gm[g][0], "pc").src.replace(/'/g, "%27")), "')") : artf(gm[g][0]), ";background-position:center,").concat(pick(gm[g][0], "pc").pos, '"><b>').concat(esc(cap1(g)), "</b><small>").concat(gm[g].length, gm[g].length === 1 ? " film" : " films", "</small></button>")).join(""), "</div></section>") : "";
};
function frHome(f, hh, rest) {
  return '<div class="frw"><section class="frm">'.concat(hh, '</section></div><div class="frr">').concat(rest, "</div>");
}
function body() {
  const q = S.q.trim().toLowerCase();
  let h = "";
  if (S.view === "mine" && !q) return mineDraw();
  if (q) {
    h = searchHTML(q);
  } else if (S.view == "history") {
    const r = hist();
    h = r.length ? rail("Watched", r) : '<p class="empty">Titles you play will appear here.</p>';
  } else if (S.view == "list") {
    const r = S.T.filter((t) => S.L.includes(t.id));
    h = r.length ? rail("My list", r) : '<p class="empty">Your list is empty. Open a title and select Add to list.</p>';
  } else {
    const fl = heroList(), f = fl[(S.hi || 0) % (fl.length || 1)], OUT = S.T.filter(outNow);
    const hh = f ? heroHTML(f) : "";
    if (!FR() && f) h += hh;
    if (!f) h += '<section class="hero" style="background-image:linear-gradient(100deg,var(--hov,var(--bar)) 5%,transparent 90%),'.concat(S.set.heroImg ? "url('".concat(esc(dimg(S.set.heroImg).replace(/'/g, "%27")), "'),") : "", 'linear-gradient(100deg,var(--bar),var(--wine))"><h2>').concat(esc(S.set.heroT || "Coming soon"), "</h2><p>").concat(esc(S.set.heroD || "New films are on the way. Check back shortly."), "</p></section>");
    h += rail("Continue watching", hist().filter((t) => {
      const x = S.H.find((y) => y.title_id == t.id);
      return x.position > 5;
    }));
    if (FEW()) {
      h = rail("Films", [...OUT].sort((a, b) => b.id - a.id)) + typeRow(OUT) + h;
      h += soonRow() + makeRow() + crewRow();
    } else {
      /* 6 films or more: most watched, newest, one row for each genre. Rows with 3 films or fewer sit side by side on wide screens */
      const off = new Set(S.RALL.filter((x) => x.active === false).map((x) => x.name.toLowerCase())), n = OUT.length < 20 ? 6 : 12, done = new Set(), seen = new Set(["trending now"]);
      if (!off.has("trending now")) h += rail("Trending Now", [...OUT].sort((a, b) => (b.plays || 0) - (a.plays || 0) || b.id - a.id).slice(0, n));
      h += rail("New on " + (S.set.brand || "YAABA"), [...OUT].sort((a, b) => b.id - a.id).slice(0, n)) + typeRow(OUT) + makeRow() + soonRow();
      /* with the type buttons on the page, a row for each type would only repeat them */
      const tys = typesOf(typed());
      if (tys.length > 1) {
        tys.forEach((k) => seen.add(k));
        OUT.forEach((t) => genreSet(t).length && done.add(t.id));
      }
      const put = (name, a) => {
        a.forEach((t) => done.add(t.id));
        h += rail(name, a);
      };
      S.R.forEach((x) => {
        const k = x.name.toLowerCase();
        if (seen.has(k)) return;
        seen.add(k);
        put(x.name, OUT.filter((t) => t.row_id == x.id && (!genreSet(t).length || genreSet(t).includes(k) || !["action", "drama", "comedy", "documentary"].includes(k)) || genreSet(t).includes(k)));
      });
      const gm = {};
      OUT.forEach((t) => genreSet(t).forEach((g) => (gm[g] = gm[g] || []).push(t)));
      Object.keys(gm).filter((g) => !seen.has(g) && !off.has(g)).sort((a, b) => gm[b].length - gm[a].length).forEach((g) => put(cap1(g), gm[g]));
      h += rail("More films", OUT.filter((t) => !done.has(t.id))) + (typesOf(typed()).length > 1 ? "" : genreTiles(OUT)) + lbHTML();
    }
    if (FR() && f) h = frHome(f, hh, h);
  }
  $("#body").innerHTML = "<main>" + h + "</main>" + CSTRIP + LEGAL;
  helpRow();
  typeWire();
  const hv = document.querySelectorAll(".rw.hr2");
  if (hv.length % 2) hv[hv.length - 1].classList.remove("hr2");
  const fx = document.querySelector(".frr");
  if (fx && fx.querySelector(".hr2")) fx.classList.add("frx");
  document.querySelectorAll(".cw").forEach((b) => b.onclick = () => personSheet(b.dataset.pn));
  lbInit();
  if (q) searchBind();
  heroRun();
  document.querySelectorAll(".rc").forEach((c) => {
    const r = c.querySelector(".rail");
    c.querySelector(".l").onclick = () => r.scrollBy({ left: -r.clientWidth * 0.9, behavior: "smooth" });
    c.querySelector(".r").onclick = () => r.scrollBy({ left: r.clientWidth * 0.9, behavior: "smooth" });
  });
  document.querySelectorAll("[data-fg]").forEach((b) => b.onclick = () => {
    S.q = b.dataset.fg;
    const i = $("#q");
    if (i) i.value = S.q;
    body();
  });
  document.querySelectorAll("[data-id]").forEach((b) => b.onclick = () => detail(+b.dataset.id));
  document.querySelectorAll("[data-play]").forEach((b) => b.onclick = () => play(+b.dataset.play));
  document.querySelectorAll("#body [data-tr]").forEach((b) => b.onclick = () => play(+b.dataset.tr, 1));
  if (TV && !PV && !document.querySelector(".mod,.player") && document.activeElement === document.body) {
    const f = document.querySelector("[data-play],.tile[data-id]");
    if (f) f.focus({ preventScroll: true });
  }
}
function chip(t) {
  if (S.set.noRate || t.allow_rate === false || t.status === "soon") return "";
  const a = (S.RT || []).filter((x) => x.title_id == t.id);
  return a.length ? '<span class="rt">\u2605 '.concat((a.reduce((s, x) => s + x.stars, 0) / a.length).toFixed(1), "</span>") : "";
}
function heroMeta(f) {
  const m = [f.year, f.genre].filter(Boolean).join(" \xB7 "), s = avg(f.id);
  return esc(m) + (S.set.noRate || f.allow_rate === false || f.status === "soon" ? "" : (m ? " \xB7 " : "") + (s == "No ratings yet" ? "Be the first to rate" : s));
}
function guest() {
  S.sub = { id: 0, name: "Guest" };
  browse();
}
function shrinkImg(file, max) {
  return new Promise((res) => {
    try {
      if (!/^image\//.test(file.type || "") || /svg|gif/.test(file.type)) {
        return res(file);
      }
      const u = URL.createObjectURL(file), im = new Image();
      im.onload = () => {
        try {
          let w = im.naturalWidth, h = im.naturalHeight;
          if (!w || !h) {
            URL.revokeObjectURL(u);
            return res(file);
          }
          const k = Math.min(1, max / Math.max(w, h));
          w = Math.round(w * k);
          h = Math.round(h * k);
          const c = document.createElement("canvas");
          c.width = w;
          c.height = h;
          const x = c.getContext("2d");
          x.fillStyle = "#fff";
          x.fillRect(0, 0, w, h);
          x.drawImage(im, 0, 0, w, h);
          URL.revokeObjectURL(u);
          c.toBlob((b) => {
            if (!b) return res(file);
            try {
              res(new File([b], (file.name || "photo").replace(/\.[^.]+$/, "") + ".jpg", { type: "image/jpeg" }));
            } catch (e) {
              b.name = "photo.jpg";
              res(b);
            }
          }, "image/jpeg", 0.88);
        } catch (e) {
          res(file);
        }
      };
      im.onerror = () => {
        URL.revokeObjectURL(u);
        res(file);
      };
      im.src = u;
    } catch (e) {
      res(file);
    }
  });
}
document.addEventListener("change", (e) => {
  const i = e.target;
  if (!i || i.type !== "file" || !i.closest) return;
  const p = i.closest(".crp");
  if (p && i.files && i.files[0] && /^image\//.test(i.files[0].type || "")) {
    p.style.backgroundImage = "url('" + URL.createObjectURL(i.files[0]) + "')";
    [].forEach.call(p.childNodes, (n) => {
      if (n.nodeType === 3) n.textContent = "";
    });
  }
});
function focusPick(root, url0, f0) {
  const form = root.closest("form"), fi = form && form.querySelector("input[type=file][name=photo]");
  root.innerHTML = '<div class="fpb" style="display:none"><div class="fpw"><img alt="" class="fpm"><i class="fpd"></i></div><div class="fpp"><span class="fpa"></span><span class="fpq"></span></div><small style="opacity:.75">Tap the face in the photo to centre it. The two previews show how it will look.</small><input type="hidden" name="focus"><small class="fph" style="opacity:.75;display:none">Choose a photo above, then tap the face here to set the focus.</small></div>';
  const box = root.querySelector(".fpb"), w = root.querySelector(".fpw"), im = root.querySelector(".fpm"), dot = root.querySelector(".fpd"), pa = root.querySelector(".fpa"), pq = root.querySelector(".fpq"), hid = root.querySelector("input[name=focus]"), hint = root.querySelector(".fph");
  let x = 50, y = 50;
  const m0 = /^([\d.]+)% ([\d.]+)%$/.exec(f0 || "");
  if (m0) {
    x = +m0[1];
    y = +m0[2];
  }
  const paint = () => {
    const v = Math.round(x) + "% " + Math.round(y) + "%";
    hid.value = v;
    dot.style.left = x + "%";
    dot.style.top = y + "%";
    pa.style.backgroundPosition = v;
    pq.style.backgroundPosition = v;
  };
  const show = (u) => {
    if (!u) {
      box.style.display = "block";
      w.style.display = "none";
      pa.parentNode.style.display = "none";
      hint.style.display = "block";
      return;
    }
    w.style.display = "";
    pa.parentNode.style.display = "";
    hint.style.display = "none";
    im.src = u;
    pa.style.backgroundImage = pq.style.backgroundImage = "url('" + u + "')";
    box.style.display = "block";
    paint();
  };
  const at = (e) => {
    const r = w.getBoundingClientRect();
    x = Math.max(0, Math.min(100, (e.clientX - r.left) / r.width * 100));
    y = Math.max(0, Math.min(100, (e.clientY - r.top) / r.height * 100));
    paint();
  };
  let dn = false;
  w.addEventListener("pointerdown", (e) => {
    dn = true;
    try {
      w.setPointerCapture(e.pointerId);
    } catch (er) {
    }
    at(e);
    e.preventDefault();
  });
  w.addEventListener("pointermove", (e) => {
    if (dn) at(e);
  });
  w.addEventListener("pointerup", () => {
    dn = false;
  });
  w.addEventListener("pointercancel", () => {
    dn = false;
  });
  if (fi) fi.addEventListener("change", () => {
    const f = fi.files && fi.files[0];
    if (f && (!f.type || /^image\//.test(f.type))) {
      x = 50;
      y = 50;
      show(URL.createObjectURL(f));
    }
  });
  show(url0);
}
(function() {
  let q = 0;
  const run = () => {
    q = 0;
    const M = {};
    Object.values(window.PPL || {}).forEach((p) => {
      if (p && p.photo_url && p.photo_focus) M[p.photo_url] = p.photo_focus;
    });
    if (!Object.keys(M).length) return;
    document.querySelectorAll('[style*="background-image"]').forEach((el) => {
      const m = /url\(["']?([^"')]+)["']?\)/.exec(el.style.backgroundImage || "");
      if (m && M[m[1]] && el.dataset.fx !== M[m[1]]) {
        el.dataset.fx = M[m[1]];
        el.style.backgroundPosition = M[m[1]];
      }
    });
    document.querySelectorAll("img[src]").forEach((el) => {
      const f = M[el.getAttribute("src")];
      if (f && el.dataset.fx !== f && !el.classList.contains("fpm")) {
        el.dataset.fx = f;
        el.style.objectPosition = f;
      }
    });
  };
  try {
    new MutationObserver(() => {
      if (!q) {
        q = 1;
        requestAnimationFrame(run);
      }
    }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["style"] });
  } catch (e) {
  }
})();
const DON_MIN = () => Math.max(1, +S.set.donMin || 5);
const donOn = (t) => S.set.donate !== false && (!t || t.donate_on !== false && t.status !== "draft");
const donBtn = (t) => donOn(t) ? '<button class="don" data-don="'.concat(t.id, '">').concat(t.in_production ? "Fund this film" : "Donate", "</button>") : "";
const fundBox = (t) => {
  if (!t.in_production || !donOn(t)) return "";
  return '<div class="fbox" id="fbox"><b>This film is still being made</b><div id="fprog"></div><p>Your gift helps pay for the shoot and the people working on it.'.concat(+t.ep_slots > 0 && +t.ep_price > 0 ? " You can also buy an Executive Producer credit (".concat(GH(t.ep_price), " or more).") : "", ' Give any amount you like. It is a gift, not a purchase. Pay safely with Mobile Money or card.</p><button class="don" data-don="').concat(t.id, '">Fund this film</button></div>');
};
async function fundLoad(t) {
  const el = document.getElementById("fprog");
  if (!el) return;
  try {
    const r = await sb.rpc("film_funding", { p_title: t.id });
    const d = r.data || {}, raised = +d.raised || 0, goal = +t.fund_goal || 0;
    if (goal > 0) el.innerHTML = '<div class="fprog"><i style="width:'.concat(Math.min(100, Math.round(raised / goal * 100)), '%"></i></div><small>').concat(GH(raised), " raised of ").concat(GH(goal), " goal").concat(d.donors ? " \xB7 " + d.donors + " supporter" + (d.donors == 1 ? "" : "s") : "", "</small>");
    else if (raised > 0) el.innerHTML = "<small>".concat(GH(raised), " raised from ").concat(d.donors, " supporter").concat(d.donors == 1 ? "" : "s", "</small>");
  } catch (e) {
  }
}
async function donate(id) {
  if (!S.user && !(id && S.T.some((x) => x.id == id && making(x)))) return gate("donate");
  const t = id ? S.T.find((x) => x.id == id) : null;
  /* a film still being made has its own page, where people see everything and choose what to support */
  if (t && making(t) && donOn(t)) return navTo("/filmmakers/fund/?film=" + t.id);
  if (S.set.donate === false || t && !donOn(t)) return ptoast("Donations are switched off right now.");
  const hasEp = !!(t && t.in_production && +t.ep_slots > 0 && +t.ep_price > 0);
  let left = 0;
  if (t && t.in_production) {
    try {
      const r = await sb.rpc("film_funding", { p_title: t.id });
      left = hasEp ? +t.ep_slots - (+(r.data || {}).eps || 0) : 0;
    } catch (e) {
    }
  }
  const min = DON_MIN(), prod = t && t.in_production, m = document.createElement("div");
  m.className = "mod sheetp";
  m.setAttribute("role", "dialog");
  m.setAttribute("aria-modal", "true");
  const q = [5, 10, 20, 50, 100].filter((x) => x >= min);
  m.innerHTML = '<div class="mbox"><div class="mbody"><h3>'.concat(prod ? "Fund" : "Donate to", " ").concat(t ? esc(t.title) : esc(S.set.brand || "YAABA"), "</h3><p>").concat(prod ? "This film is still being made. Your gift helps pay for the shoot and the people working on it." : t ? "Your donation supports this film and the people who made it." : "Your donation supports African film-makers on YAABA.", " It is a gift, not a purchase, and it does not unlock any film. You choose the amount and pay safely with Mobile Money or card through Paystack.</p>", prod ? "<p><small>It is not refundable. YAABA takes nothing from it. Paystack charges 1.95% for the payment. ".concat("", 'The rest is released to the film in five parts as the film is made. <a href="/filmmakers/#fund" target="_blank" rel="noopener">How funding works</a></small></p>') : "").concat(left > 0 ? '<div class="fbox"><label class="chk"><input type="checkbox" id="dep"> <b>Become an Executive Producer</b> for '.concat(GH(t.ep_price), " or more (").concat(left, " of ").concat(t.ep_slots, " spot").concat(t.ep_slots == 1 ? "" : "s", ' left)</label><p>Your name goes in the film\'s credits as Executive Producer, and you get your own producer profile page on YAABA.</p><input id="dnm" maxlength="60" placeholder="Name to show in the credits" value="').concat(esc(S.me && S.me.name || ""), '" style="display:none;width:100%;box-sizing:border-box;padding:.6rem;border-radius:8px;border:1.5px solid currentColor;background:none;color:inherit"></div>') : hasEp ? "<p><small>All the Executive Producer spots on this film are taken. You can still donate any amount.</small></p>" : "", '<div class="dq">').concat(q.map((x) => '<button type="button" data-q="'.concat(x, '">').concat(GH(x), "</button>")).join(""), '</div><label class="dam"><b>GH\u20B5</b><input id="damt" type="number" inputmode="decimal" min="').concat(min, '" step="1" placeholder="Other amount" aria-label="Donation amount in cedis"></label><small>Smallest donation: ').concat(GH(min), '</small><div class="err" id="derr" role="alert"></div><div class="acts"><button class="don" id="dgo">Donate</button><button class="btn ghost" id="dc">Cancel</button></div></div></div>');
  document.body.appendChild(m);
  const close = () => m.remove();
  m.onclick = (e) => {
    if (e.target === m) close();
  };
  m.querySelector("#dc").onclick = close;
  const inp = m.querySelector("#damt");
  m.querySelectorAll("[data-q]").forEach((b) => b.onclick = () => {
    inp.value = b.dataset.q;
    m.querySelectorAll("[data-q]").forEach((x) => x.classList.toggle("on", x === b));
  });
  inp.oninput = () => m.querySelectorAll("[data-q]").forEach((x) => x.classList.toggle("on", x.dataset.q === inp.value));
  inp.focus();
  const go2 = m.querySelector("#dgo"), er = m.querySelector("#derr"), dep = m.querySelector("#dep"), dnm = m.querySelector("#dnm");
  if (dep) dep.onchange = () => {
    dnm.style.display = dep.checked ? "block" : "none";
    if (dep.checked && !(parseFloat(inp.value) >= +t.ep_price)) {
      inp.value = t.ep_price;
      m.querySelectorAll("[data-q]").forEach((x) => x.classList.remove("on"));
    }
  };
  go2.onclick = async () => {
    const a = Math.round(parseFloat(inp.value) * 100) / 100;
    if (!isFinite(a) || a < min) {
      er.textContent = "Enter an amount of " + GH(min) + " or more.";
      return;
    }
    const ep = !!(dep && dep.checked);
    if (ep) {
      if (a < +t.ep_price) {
        er.textContent = "An Executive Producer credit is " + GH(t.ep_price) + " or more.";
        return;
      }
      if (dnm.value.trim().length < 2) {
        er.textContent = "Enter the name to show in the credits.";
        return;
      }
    }
    go2.disabled = true;
    er.textContent = "Opening Paystack\u2026";
    const d = await payfn({ action: "donate", title_id: id || null, amount: a, ep, credit_name: ep ? dnm.value.trim() : null });
    if (d.url) {
      location.href = d.url;
    } else {
      er.textContent = d.error || "Could not start the payment. Try again.";
      go2.disabled = false;
    }
  };
}
function thanks(kind, id, ep) {
  const t = S.T.find((x) => x.id == id), m = document.createElement("div");
  m.className = "mod sheetp";
  m.setAttribute("role", "dialog");
  m.setAttribute("aria-modal", "true");
  m.innerHTML = '<div class="mbox"><div class="mbody"><h3>'.concat(ep ? "You are now an Executive Producer" : kind === "don" ? "Thank you for your support" : "Payment received", "</h3><p>").concat(ep ? "Your name is now in the credits of " + (t ? esc(t.title) : "the film") + ". You have your own producer profile: open it from the menu to add a photo, a bio and your links." : kind === "don" ? "Your donation" + (t ? " to " + esc(t.title) : "") + " went through. You are helping African film-makers make more films." : "Enjoy " + (t ? esc(t.title) : "the film") + "!", '</p><div class="acts">').concat(kind === "buy" && t ? '<button class="btn" id="tw">Watch now</button>' : "").concat(kind === "buy" && t && donOn(t) ? '<button class="don" id="td">Donate to support it</button>' : "", '<button class="btn ghost" id="tx">Close</button></div></div></div>');
  document.body.appendChild(m);
  const close = () => m.remove();
  m.onclick = (e) => {
    if (e.target === m) close();
  };
  m.querySelector("#tx").onclick = close;
  const w = m.querySelector("#tw");
  if (w) w.onclick = () => {
    close();
    play(id);
  };
  const d = m.querySelector("#td");
  if (d) d.onclick = () => {
    close();
    donate(id);
  };
}
document.addEventListener("click", (e) => {
  const f = e.target.closest && e.target.closest("[data-fund],[data-don]");
  if (!f) return;
  e.preventDefault();
  e.stopPropagation();
  donate(+(f.dataset.fund || f.dataset.don) || null);
}, true);
function gate(m, soon) {
  document.querySelectorAll(".mod.gate").forEach((x) => x.remove());
  const d = document.createElement("div");
  d.className = "mod gate";
  d.innerHTML = '<div class="mbox"><div class="mbody"><h3>'.concat(soon ? "Coming soon" : "Sign in to continue", "</h3><p>").concat(soon ? esc(m) : "Create a free account or sign in to " + esc(m) + ".", '</p><div class="acts">').concat(soon ? "" : '<button class="btn" id="g1">Sign up</button><button class="btn ghost" id="g2">Sign in</button>', '<button class="btn ghost" id="g3">Close</button></div></div></div>');
  document.body.appendChild(d);
  d.querySelector("#g3").onclick = () => d.remove();
  (d.querySelector("#g2") || d.querySelector("#g3")).focus();
  if (!soon) {
    d.querySelector("#g1").onclick = () => {
      d.remove();
      S.mode = "up";
      login();
    };
    d.querySelector("#g2").onclick = () => {
      d.remove();
      S.mode = "in";
      login();
    };
  }
}
async function rfr() {
  const a = await sb.from("ratings").select("title_id,user_id,stars");
  S.RT = a.data || [];
}
function avg(id) {
  const a = (S.RT || []).filter((x) => x.title_id == id);
  return a.length ? (a.reduce((s, x) => s + x.stars, 0) / a.length).toFixed(1) + " \u2605 (" + a.length + " ratings)" : "No ratings yet";
}
function rc(t) {
  const mine = S.user && (S.RT || []).find((x) => x.title_id == t.id && x.user_id == S.user.id), NR = S.set.noRate || t.allow_rate === false, NC = S.set.noCom || t.allow_comment === false;
  return "<hr><p><b>".concat(avg(t.id), "</b></p>").concat(NR ? "" : "<div>".concat([1, 2, 3, 4, 5].map((n) => '<button class="sb" data-s="'.concat(n, '" aria-label="').concat(n, ' stars">').concat(mine && mine.stars >= n ? "\u2605" : "\u2606", "</button>")).join(""), "</div>")).concat(NC ? "" : '<section class="cms" id="cms" aria-label="Comments"></section>');
}
/* comments: a picture or first letter, the name, the time, then the words, with replies underneath (supabase/comments.sql) */
const cmAgo = (d) => {
  const s = Math.max(0, (Date.now() - new Date(d)) / 1e3);
  return s < 60 ? "now" : s < 3600 ? Math.floor(s / 60) + "m" : s < 86400 ? Math.floor(s / 3600) + "h" : s < 604800 ? Math.floor(s / 86400) + "d" : s < 31536e3 ? Math.floor(s / 604800) + "w" : new Date(d).toLocaleDateString(void 0, { month: "short", year: "numeric" });
};
const cmCol = ["#b3261e", "#8a4b00", "#5f6200", "#1f6b3a", "#00696d", "#0b57a4", "#5b4bb5", "#8e3a8a", "#a3365c"];
const cmFace = (u) => {
  const n = u && u.n || "?", ph = u && u.ph, ok = ph && /^(https:\/\/|data:image\/jpeg;base64,)/.test(ph);
  let h = 0;
  for (let i = 0; i < n.length; i++) h = (h * 31 + n.charCodeAt(i)) % 997;
  return '<i class="cmf" aria-hidden="true" style="'.concat(ok ? "background-image:url('".concat(esc(dimg(ph).replace(/'/g, "%27")), "');background-position:").concat(/^[\d.% ]+$/.test(u.pf || "") ? u.pf : "center") : "background-color:" + cmCol[h % cmCol.length], '">').concat(ok ? "" : esc(Array.from(n)[0].toUpperCase()), "</i>");
};
async function cmLoad(t) {
  const r = await sb.rpc("cm_list", { p_title: t.id });
  if (!r.error && r.data) return r.data;
  /* before the database part is switched on: the same look, without replies */
  const q = await sb.from("comments").select("id,user_id,name,body,created_at").eq("title_id", t.id).order("created_at", { ascending: true }).limit(200), u = {};
  if (q.error) throw q.error;
  (q.data || []).forEach((c) => u[c.user_id] = { n: c.name });
  return { old: 1, can: null, me: null, u, l: (q.data || []).map((c) => ({ id: c.id, pa: null, u: c.user_id, b: c.body, at: c.created_at, del: !!(S.isAdmin || S.user && c.user_id == S.user.id) })) };
}
function cmWire(m, t) {
  const box = m.querySelector("#cms");
  if (!box) return;
  const open = {};
  let D = null, show = 10, rep = null, msg = "", busy = false, draft = "";
  const myName = () => D && D.me && D.me.n || S.sub && S.sub.name || S.user && (S.user.email || "Viewer").split("@")[0] || "Guest";
  const me = () => ({ n: myName(), ph: D && D.me && D.me.ph, pf: "" });
  const role = (u) => {
    if (!u || !u.pid) return "";
    const c = creds(t).find((x) => x.id == u.pid);
    return c && c.r ? '<span class="cmr">'.concat(esc(c.r), "</span>") : "";
  };
  const form = (p) => '<form class="cmc'.concat(p ? " rp" : "", '">').concat(cmFace(me()), '<textarea name="b" rows="1" maxlength="500" aria-label="').concat(p ? "Your reply" : "Your comment", '" placeholder="').concat(S.user ? p ? "Write a reply" : "Write a comment" : "Sign in to comment", '"></textarea><button class="btn">').concat(p ? "Reply" : "Post", "</button></form>");
  const item = (c, kid) => {
    const u = D.u[c.u] || { n: "Viewer" };
    return '<li class="cmi'.concat(kid ? " kid" : "", '" data-cid="').concat(c.id, '">').concat(cmFace(u), '<div class="cmb"><p class="cmh"><b>').concat(esc(u.n)).concat(u.pid ? vb(u.pid) : "", "</b>").concat(role(u), "<time datetime=\"").concat(esc(c.at), '">').concat(cmAgo(c.at), '</time></p><p class="cmt">').concat(esc(c.b), '</p><p class="cma">').concat(D.old ? "" : '<button type="button" data-rp="'.concat(c.id, '">Reply</button>')).concat(c.del ? '<button type="button" data-dc="'.concat(c.id, '">Delete</button>') : "", "</p></div></li>");
  };
  const draw = () => {
    const roots = D.l.filter((c) => !c.pa).slice().reverse(), kids = {};
    D.l.forEach((c) => {
      if (c.pa) (kids[c.pa] = kids[c.pa] || []).push(c);
    });
    box.innerHTML = "<h4>Comments".concat(D.l.length ? " <span>" + D.l.length + "</span>" : "", "</h4>").concat(form(0)).concat(S.user && !D.old ? '<p class="cmy">Commenting as <b>'.concat(esc(myName()), "</b>").concat(D.me && D.me.pid ? "" : ' <button type="button" data-me>Change name or picture</button>', "</p>") : "", '<p class="cmn">Only people who have bought or watched this film can rate it or comment.</p><p class="cme" role="status">').concat(esc(msg), "</p>").concat(roots.length ? '<ul class="cml">'.concat(roots.slice(0, show).map((c) => {
      const k = kids[c.id] || [], o = open[c.id];
      return item(c).replace(/<\/li>$/, "") + (k.length ? '<button type="button" class="cmv" data-op="'.concat(c.id, '" aria-expanded="').concat(!!o, '">').concat(o ? "Hide replies" : "View " + k.length + (k.length == 1 ? " reply" : " replies"), "</button>").concat(o ? '<ul class="cmk">'.concat(k.map((x) => item(x, 1)).join(""), "</ul>") : "") : "") + (rep && rep.root == c.id ? form(1) : "") + "</li>";
    }).join(""), "</ul>") : '<p class="cmz">No comments yet. Watch the film and be the first.</p>').concat(roots.length > show ? '<button type="button" class="btn ghost" data-more>Show more comments</button>' : "");
    msg = "";
    box.querySelectorAll("textarea").forEach((a) => {
      const g = () => {
        a.style.height = "auto";
        a.style.height = Math.min(140, a.scrollHeight + 2) + "px";
      };
      a.oninput = g;
      a.onkeydown = (e) => {
        if (e.key === "Enter" && !e.shiftKey && !e.isComposing && window.matchMedia && matchMedia("(hover:hover)").matches) {
          e.preventDefault();
          send(a.form);
        }
      };
    });
    const f0 = box.querySelector(".cmc:not(.rp)"), f1 = box.querySelector(".cmc.rp");
    f0.b.value = draft;
    f0.b.oninput();
    box.querySelectorAll(".cmc").forEach((f) => f.onsubmit = (e) => {
      e.preventDefault();
      send(f);
    });
    if (f1) {
      f1.b.value = rep.text;
      f1.b.focus();
      f1.b.setSelectionRange(rep.text.length, rep.text.length);
      f1.b.oninput();
    }
    f0.b.onfocus = () => {
      if (!S.user) {
        f0.b.blur();
        gate("comment");
      }
    };
  };
  const say = (x) => {
    const e = box.querySelector(".cme");
    if (e) e.textContent = x;
  };
  const allowed = async () => {
    if (!S.user) return gate("comment"), false;
    if (!(D.can === null ? await canRate(t.id) : D.can || await canRate(t.id))) return lockSheet(t, "comment on it"), false;
    return true;
  };
  const load = async () => {
    try {
      D = await cmLoad(t);
      if (box.isConnected) draw();
    } catch (e) {
      box.innerHTML = '<h4>Comments</h4><p class="cmz">Comments could not load. Check your internet and open the film again.</p>';
    }
  };
  async function send(f) {
    const v = f.b.value.trim(), r = f.classList.contains("rp") ? rep : null;
    if (busy || !v && S.user) return;
    busy = true;
    const bt = f.querySelector(".btn");
    try {
      if (!await allowed()) return;
      bt.disabled = true;
      let x;
      if (D.old) x = await sb.from("comments").insert({ title_id: t.id, name: S.sub && S.sub.name || (S.user.email || "Viewer").split("@")[0], body: v });
      else {
        x = await sb.rpc("cm_post", { p_title: t.id, p_body: v, p_parent: r ? r.id : null, p_name: myName() });
        const e = x.data && x.data.error;
        if (e === "lock") return lockSheet(t, "comment on it");
        if (e && x.data.name) return who(e, () => send(f));
        if (e) return say(e);
      }
      if (x.error) return say("Your comment was not sent. Check your internet and try again.");
      if (r) {
        open[r.root] = 1;
        rep = null;
      } else draft = "";
      if (r) draft = box.querySelector(".cmc:not(.rp)").b.value;
      msg = r ? "Your reply is posted." : "Your comment is posted.";
      await load();
    } catch (e) {
      say("Your comment was not sent. Check your internet and try again.");
    } finally {
      busy = false;
      if (bt.isConnected) bt.disabled = false;
    }
  }
  /* the name and picture beside your comments */
  function who(err, then) {
    const d = document.createElement("div"), u = me();
    let ph = null;
    d.className = "mod sheetp";
    d.style.zIndex = 100002;
    d.setAttribute("role", "dialog");
    d.setAttribute("aria-modal", "true");
    d.setAttribute("aria-label", "Your name and picture");
    d.innerHTML = '<div class="mbox" style="max-width:420px"><form class="mbody cmw"><h3>Your name and picture</h3><p>Everyone who reads the comments can see these.</p><div class="cmp"><span></span><div><label class="btn ghost">Choose a picture<input type="file" accept="image/*"></label><button type="button" class="cmx">Remove picture</button></div></div><label>Name<input name="n" maxlength="30" autocomplete="nickname"></label><div class="err" role="alert"></div><div class="acts"><button class="btn">Save</button><button type="button" class="btn ghost" data-c>Cancel</button></div></form></div>';
    document.body.appendChild(d);
    const f = d.querySelector("form"), er = d.querySelector(".err"), face = () => {
      const p = ph === null ? u.ph : ph;
      d.querySelector(".cmp>span").innerHTML = cmFace({ n: f.n.value.trim() || u.n, ph: p });
      d.querySelector(".cmx").hidden = !p;
    }, shut = () => d.remove();
    f.n.value = u.n;
    er.textContent = err || "";
    face();
    f.n.oninput = face;
    d.querySelector("[data-c]").onclick = shut;
    d.onclick = (e) => {
      if (e.target === d) shut();
    };
    d.querySelector(".cmx").onclick = () => {
      ph = "";
      face();
    };
    d.querySelector("[type=file]").onchange = (e) => {
      const g = e.target.files[0], im = new Image();
      e.target.value = "";
      if (!g) return;
      const url = URL.createObjectURL(g);
      im.onload = () => {
        const c = document.createElement("canvas"), k = Math.min(im.naturalWidth, im.naturalHeight);
        c.width = c.height = 160;
        const x = c.getContext("2d");
        x.fillStyle = "#fff";
        x.fillRect(0, 0, 160, 160);
        x.drawImage(im, (im.naturalWidth - k) / 2, (im.naturalHeight - k) / 2, k, k, 0, 0, 160, 160);
        ph = c.toDataURL("image/jpeg", 0.8);
        URL.revokeObjectURL(url);
        er.textContent = "";
        face();
      };
      im.onerror = () => {
        URL.revokeObjectURL(url);
        er.textContent = "That picture could not be opened. Try another one.";
      };
      im.src = url;
    };
    f.onsubmit = async (e) => {
      e.preventDefault();
      const b = f.querySelector(".acts .btn");
      b.disabled = true;
      const r = await sb.rpc("cm_me", { p_name: f.n.value, p_photo: ph });
      b.disabled = false;
      if (r.error || !r.data || r.data.error) {
        er.textContent = r.data && r.data.error || "This was not saved. Check your internet and try again.";
        return;
      }
      shut();
      if (then) {
        D.me = { n: f.n.value.trim(), ph: ph === null ? u.ph : ph };
        return then();
      }
      draft = box.querySelector(".cmc:not(.rp)").b.value;
      msg = "Saved.";
      load();
    };
    f.n.focus();
  }
  box.onclick = async (e) => {
    const b = e.target.closest("button");
    if (!b || !D) return;
    const keep = () => draft = box.querySelector(".cmc:not(.rp)").b.value;
    if (b.dataset.op) {
      keep();
      open[b.dataset.op] = !open[b.dataset.op];
      draw();
      const n = box.querySelector('[data-op="' + b.dataset.op + '"]');
      if (n) n.focus({ preventScroll: true });
    } else if (b.dataset.rp) {
      if (!await allowed()) return;
      const c = D.l.find((x) => x.id == b.dataset.rp);
      keep();
      rep = { id: c.id, root: c.pa || c.id, text: c.pa ? "@" + (D.u[c.u] || { n: "" }).n + " " : "" };
      open[rep.root] = 1;
      draw();
    } else if (b.dataset.dc) {
      if (!b.classList.contains("sure")) {
        b.classList.add("sure");
        b.textContent = "Tap again to delete";
        return void setTimeout(() => {
          if (b.isConnected) {
            b.classList.remove("sure");
            b.textContent = "Delete";
          }
        }, 4e3);
      }
      keep();
      const r = D.old ? await sb.from("comments").delete().eq("id", b.dataset.dc) : await sb.rpc("cm_delete", { p_id: +b.dataset.dc });
      if (r.error) return say("The comment was not deleted. Try again.");
      msg = "Deleted.";
      load();
    } else if ("me" in b.dataset) who();
    else if ("more" in b.dataset) {
      keep();
      show += 10;
      draw();
    }
  };
  load();
}
const stillsH = (t) => {
  const a = Array.isArray(t.stills) ? t.stills : [];
  return a.length ? '<section class="stg"><h4>Stills</h4><div>'.concat(a.map((u, i) => '<button type="button" data-stl="'.concat(i, '" aria-label="Still ').concat(i + 1, ' of ').concat(a.length, '"><img src="').concat(esc(dimg(u)), '" alt="" loading="lazy" decoding="async"></button>')).join(""), "</div></section>") : "";
};
/* a film's stills, one after the other, over its banner picture. Used on the film page and on the home banner after the trailer.
   Each picture is fetched just before its turn. go() says if the slideshow may move now; it ends by itself when it leaves the page */
const stillsOf = (t) => {
  const c = navigator.connection || {};
  if (S.set.noanim || matchMedia("(prefers-reduced-motion:reduce)").matches || c.saveData || /2g/.test(c.effectiveType || "")) return [];
  return (Array.isArray(t.stills) ? t.stills : []).map(dimg).filter(Boolean);
};
function stillsPlay(host, l, go, first, dead) {
  const w = document.createElement("div"), mk = () => w.appendChild(document.createElement("div")).appendChild(document.createElement("img")), im = [mk(), mk()];
  let i = 0, k = 0, bad = 0, tm = 0;
  w.className = "pyss";
  w.setAttribute("aria-hidden", "true");
  im.forEach((x) => {
    x.alt = "";
    x.decoding = "async";
  });
  host.prepend(w);
  const later = (ms) => {
    clearTimeout(tm);
    tm = setTimeout(next, ms);
  };
  const next = () => {
    if (!w.isConnected) return;
    if (!go()) return later(700);
    const n = (i + 1) % (l.length + 1);
    if (!n) {
      im.forEach((x) => x.parentNode.classList.remove("on"));
      i = 0;
      return later(5500);
    }
    const e = im[k], done = (ok) => {
      i = n;
      e.onload = e.onerror = null;
      if (!ok) {
        if (++bad < l.length) return later(100);
        w.remove();
        if (dead) dead();
        return;
      }
      bad = 0;
      e.parentNode.classList.add("on");
      im[1 - k].parentNode.classList.remove("on");
      k = 1 - k;
      later(5500);
    };
    e.onload = () => done(true);
    e.onerror = () => done(false);
    e.src = l[n - 1];
  };
  later(first);
}
function stillsShow(m, t) {
  const h = m.querySelector(".pyh"), l = stillsOf(t);
  if (!h || !l.length) return;
  const b = document.createElement("button"), box = m.querySelector(".mbox");
  let stop = false;
  b.type = "button";
  b.className = "pysp";
  const paint = () => {
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + (stop ? "M7 5L19.25 12 7 19v-4.14L12 12 7 9.14z" : "M7 5h3.5v14H7zM13.5 5H17v14h-3.5z") + '"/></svg>';
    b.setAttribute("aria-label", stop ? "Play the pictures" : "Pause the pictures");
  };
  paint();
  b.onclick = () => {
    stop = !stop;
    paint();
  };
  if (!TV) m.querySelector(".x").after(b);
  stillsPlay(h, l, () => !stop && !document.hidden && box.scrollTop < h.offsetHeight * 0.7 && m === [...document.querySelectorAll(".mod")].pop() && !document.querySelector(".player"), 4000, () => b.remove());
}
function stillsWire(m, t) {
  stillsShow(m, t);
  m.querySelectorAll("[data-stl]").forEach((b) => b.onclick = () => {
    const a = t.stills, d = document.createElement("div"), v = (p) => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + p + '"/></svg>';
    let i = +b.dataset.stl;
    d.className = "mod stv";
    d.setAttribute("role", "dialog");
    d.setAttribute("aria-modal", "true");
    d.setAttribute("aria-label", "Stills from " + t.title);
    d.innerHTML = "<img alt=''>" + (a.length > 1 ? '<button type="button" class="sl" aria-label="Previous">' + v("M15 5l-7 7 7 7") + '</button><button type="button" class="sr" aria-label="Next">' + v("M9 5l7 7-7 7") + "</button>" : "") + '<button type="button" class="x" aria-label="Close">' + v("M6 6l12 12M18 6L6 18") + "</button><p></p>";
    const im = d.querySelector("img"), show = (n) => {
      i = (n + a.length) % a.length;
      im.src = dimg(a[i]);
      im.alt = "Still " + (i + 1) + " from " + t.title;
      d.querySelector("p").textContent = i + 1 + " of " + a.length;
    }, shut = () => {
      document.removeEventListener("keydown", kd, true);
      d.remove();
      b.focus({ preventScroll: true });
    }, kd = (e) => {
      if (!d.isConnected) return document.removeEventListener("keydown", kd, true);
      const n = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
      if (n) show(i + n);
      else if (e.key === "Escape") shut();
      else return;
      e.preventDefault();
      e.stopImmediatePropagation();
    };
    document.addEventListener("keydown", kd, true);
    d.querySelector(".x").onclick = shut;
    d.onclick = (e) => {
      if (e.target === d) shut();
    };
    if (a.length > 1) {
      d.querySelector(".sl").onclick = () => show(i - 1);
      d.querySelector(".sr").onclick = () => show(i + 1);
      let x0 = null;
      d.addEventListener("touchstart", (e) => x0 = e.touches[0].clientX, { passive: true });
      d.addEventListener("touchend", (e) => {
        const k = e.changedTouches[0].clientX - x0;
        if (Math.abs(k) > 50) show(i + (k < 0 ? 1 : -1));
      });
    }
    show(i);
    document.body.appendChild(d);
    d.querySelector(".sr,.x").focus();
  });
}
const isPY = () => S.set.fpage !== "classic";
function pyHTML(t, has, id) {
  const rt = t.runtime ? Math.floor(t.runtime / 3600) + "h " + Math.round(t.runtime % 3600 / 60) + "m" : "", dir = creds(t).find((x) => /director/i.test(x.r || "")), g = genreSet(t), hs = housesOf(t), df = dir && dir.id ? S.T.filter((x) => x.id != t.id && x.status !== "soon" && creds(x).some((c) => c.id == dir.id && /director/i.test(c.r || ""))).slice(0, 12) : [], hf = hs.length ? S.T.filter((x) => x.id != t.id && x.status !== "soon" && !df.some((y) => y.id == x.id) && housesOf(x).some((h) => hs.some((k) => k.id == h.id))).slice(0, 12) : [], sim = S.T.filter((x) => x.id != t.id && x.status !== "soon" && !hf.some((y) => y.id == x.id) && !df.some((y) => y.id == x.id) && (x.row_id && x.row_id == t.row_id || genreSet(x).some((y) => g.indexOf(y) > -1))).slice(0, 12), lite = S.set.fpage === "lite", pimg = (x) => {
    const i = pick(x, "poster");
    return lite && i.src ? '<img src="'.concat(esc(i.src), '" alt="" loading="lazy" decoding="async" width="64" height="92">') : "";
  }, pst = (x) => lite && pick(x, "poster").src ? "" : ' style="background-image:'.concat(artf(x, "poster"), '"'), strip = (ttl, a, cur) => {
    a = lite ? a.slice(0, 6) : a;
    return a.length || cur ? '<div class="pyr"><div class="pyrt">'.concat(ttl, '</div><div class="pyrs">').concat(cur ? '<span class="pyp on"'.concat(pst(t), ' title="').concat(esc(t.title), '">').concat(pimg(t), "</span>") : "").concat(a.map((x) => '<button class="pyp" data-py="'.concat(x.id, '" aria-label="').concat(esc(x.title), '" title="').concat(esc(x.title), '"').concat(pst(x), ">").concat(pimg(x), "</button>")).join(""), "</div></div>") : "";
  }, dk = pick(t, "pc"), ph2 = pick(t, "phone"), bg = (u) => u.src ? "url('".concat(esc(u.src.replace(/'/g, "%27")), "')") : artf(t, "pc"), meta = [making(t) ? "In the making" : soonOnly(t) ? comeOn(t) : "", t.year, t.genre].filter(Boolean).map(esc).join(" &nbsp;\u2022&nbsp; ");
  return '<div class="mbox pyb"><div class="pyh" style="--bd:'.concat(bg(dk), ";--bp:").concat(bg(ph2), ";--pd:").concat(dk.pos, ";--pp:").concat(ph2.pos, '"><button class="x" aria-label="Close">\u2715</button><div class="pyc">').concat(meta ? '<div class="pym">'.concat(meta, "</div>") : "", '<h3 class="pyt'.concat(t.title_img ? " tp" : "", '">')).concat(titleH(t), '</h3><div class="pys">').concat([dir ? "Directed by " + esc(dir.n) : "", rt].filter(Boolean).join(" &nbsp;\u2022&nbsp; "), "</div>").concat(lite ? cdOn(t) ? '<div class="pys">Releases '.concat(esc(new Date(t.publish_at).toLocaleDateString(void 0, { day: "numeric", month: "short", year: "numeric" })), "</div>") : "" : cdHTML(t, 1), t.status !== "soon" && lapsed(t.id) ? '<p class="pyend">'.concat(esc(endNote(t.id)), "</p>") : "", '<div class="pya"><button class="pyw" id="pl"'.concat(t.status === "soon" || making(t) ? " hidden" : "", ">")).concat(watchIn(t.id), "</button>").concat(t.trailer_url ? '<button class="pyg" id="tr">Trailer</button>' : "", '<button class="pyg" id="ls">').concat(has ? "\u2713 In my list" : "+ My list", '</button><button class="pyg" id="fsh">Share</button></div>').concat(t.description ? '<p class="pyd0">'.concat(esc(t.description), "</p>") : "", "</div>").concat(df.length ? strip("More from " + esc(dir.n), df, 1) : "").concat(hf.length ? strip("More from " + esc(hs[0].name) + (hs.length > 1 ? " and partners" : ""), hf, !df.length) : "").concat(strip("More like this", sim, !df.length && !hf.length && sim.length), '</div><div class="mbody pyl">').concat(stillsH(t)).concat(t.synopsis ? '<p style="white-space:pre-wrap;opacity:.88;font-size:.95rem">'.concat(esc(t.synopsis), "</p>") : "").concat(t.behind ? '<details style="margin:.4rem 0 .8rem"><summary style="cursor:pointer;font-weight:700">Behind the film</summary><p style="white-space:pre-wrap;opacity:.88;font-size:.92rem">'.concat(esc(t.behind), "</p></details>") : "").concat(houseHTML(t)).concat(crewHTML(t)).concat(pricePanel(t)).concat(fundBox(t)).concat(t.in_production ? "" : '<div class="acts">'.concat(donBtn(t), "</div>")).concat(rc(t), "</div></div>");
}
function detail(id) {
  const t = S.T.find((x) => x.id == id), has = S.L.includes(id), m = document.createElement("div"), py = isPY();
  /* never the same page twice, for example after a refresh */
  document.querySelectorAll(".mod[data-film]").forEach((x) => x.remove());
  m.dataset.film = id;
  m.className = "mod sheetp" + (py ? " py" + (S.set.fpage === "lite" ? " lite" : "") : "");
  m.setAttribute("role", "dialog");
  m.setAttribute("aria-modal", "true");
  m.innerHTML = py ? pyHTML(t, has, id) : '<div class="mbox"><div class="mart" style="background-image:'.concat(artf(t, "head"), ";background-position:").concat(pick(t, "head").pos, '"><button class="x" aria-label="Close">\u2715</button><h3>').concat(titleH(t), '</h3></div><div class="mbody"><div class="mchips" style="margin:.1rem 0 .9rem">').concat([making(t) ? "In the making" : soonOnly(t) ? comeOn(t) : "", t.year, t.genre, t.runtime ? Math.floor(t.runtime / 3600) + "h " + Math.round(t.runtime % 3600 / 60) + "m" : ""].filter(Boolean).map((x) => "<em>".concat(esc(x), "</em>")).join(""), "</div>").concat(cdHTML(t, 1), "<p>").concat(esc(t.description), "</p>").concat(stillsH(t)).concat(t.synopsis ? '<p style="white-space:pre-wrap;opacity:.88;font-size:.92rem">'.concat(esc(t.synopsis), "</p>") : "").concat(t.behind ? '<details style="margin:.4rem 0 .8rem"><summary style="cursor:pointer;font-weight:700">Behind the film</summary><p style="white-space:pre-wrap;opacity:.88;font-size:.92rem">'.concat(esc(t.behind), "</p></details>") : "").concat(houseHTML(t)).concat(crewHTML(t)).concat(pricePanel(t)).concat(fundBox(t), '<div class="acts"><button class="btn" id="pl"'.concat(t.status === "soon" || making(t) ? " hidden" : "", ">")).concat(watchIn(t.id), '</button><button class="btn ghost" id="ls">').concat(has ? "Remove from list" : "Add to list", '</button><button class="btn ghost" id="fsh">Share</button>').concat(t.trailer_url ? '<button class="btn ghost" id="tr">Watch trailer</button>' : "").concat(t.in_production ? "" : donBtn(t), "</div>").concat(rc(t), "</div></div>");
  document.body.appendChild(m);
  const close = () => m.remove();
  /* a long description shows three lines, then a More button opens the rest */
  const ds = m.querySelector(".pyd0");
  if (ds) {
    const mb = document.createElement("button");
    mb.type = "button";
    mb.className = "dmore";
    mb.textContent = "More";
    mb.setAttribute("aria-expanded", "false");
    mb.setAttribute("aria-label", "More of the description");
    mb.hidden = true;
    ds.after(mb);
    const fit = () => {
      if (!ds.classList.contains("full")) mb.hidden = ds.scrollHeight <= ds.clientHeight + 2;
    };
    mb.onclick = () => {
      const o = ds.classList.toggle("full");
      mb.textContent = o ? "Less" : "More";
      mb.setAttribute("aria-expanded", o);
      mb.setAttribute("aria-label", o ? "Shorter description" : "More of the description");
      fit();
    };
    fit();
    if (window.ResizeObserver) new ResizeObserver(fit).observe(ds);
  }
  fundLoad(t);
  stillsWire(m, t);
  /* paid on another phone, or the list of payments did not load: ask again, and open the page fresh if this film is paid for */
  if (S.user && !canPlay(id) && t.status !== "soon") myPays().then((q) => {
    if (q.error || !q.data) return;
    S.PU = q.data;
    if (canPlay(id) && m.isConnected && m === [...document.querySelectorAll(".mod")].pop()) detail(id);
  }).catch(() => {
  });
  m.onclick = (e) => {
    if (e.target === m) close();
  };
  m.querySelector(".x").onclick = close;
  m.querySelector(".x").focus();
  m.querySelectorAll("[data-py]").forEach((b) => b.onclick = () => {
    close();
    detail(+b.dataset.py);
  });
  m.querySelector("#pl").onclick = () => {
    close();
    play(id);
  };
  m.querySelectorAll("[data-hs]").forEach((b) => b.onclick = () => houseSheet(b.dataset.hs));
  crewWire(m, t);
  const bx = m.querySelector("#bx");
  if (bx) bx.onclick = () => {
    close();
    buy(id);
  };
  const arf = m.querySelector("#arf");
  if (arf) arf.onclick = async () => {
    const a = access(id);
    await sb.rpc("set_auto_renew", { p_purchase: a.id, p_on: false });
    await loadPay();
    close();
    detail(id);
  };
  const tb = m.querySelector("#tr");
  if (tb) tb.onclick = () => {
    close();
    play(id, 1);
  };
  const re = async (f) => {
    await f;
    await rfr();
    close();
    detail(id);
  };
  m.querySelectorAll(".sb[data-s]").forEach((b) => b.onclick = async () => {
    if (!S.user) return gate("rate films");
    if (!await canRate(id)) return lockSheet(t, "rate it");
    re(sb.from("ratings").upsert({ title_id: id, stars: +b.dataset.s }, { onConflict: "title_id,user_id" }));
  });
  cmWire(m, t);
  m.querySelector("#fsh").onclick = async () => {
    const b = m.querySelector("#fsh"), tmp = document.createElement("span");
    await shareLink(pageUrl("films", t.id, t.title), t.title + " on YAABA", tmp);
    if (tmp.textContent) {
      const o = b.textContent;
      b.textContent = /^http/.test(tmp.textContent) ? "Copy failed" : "Link copied";
      setTimeout(() => {
        b.textContent = o;
      }, 2e3);
    }
  };
  m.querySelector("#ls").onclick = async () => {
    if (!S.user) return gate("save films to your list");
    if (has) await sb.from("my_list").delete().eq("sub_id", S.sub.id).eq("title_id", id);
    else await sb.from("my_list").insert({ sub_id: S.sub.id, title_id: id });
    S.L = has ? S.L.filter((x) => x != id) : [...S.L, id];
    close();
    draw();
  };
}
function embedFor(url) {
  const u = (url || "").trim();
  let m;
  if (m = u.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:[^#]*&)?id=)([\w-]+)/)) return { iframe: "https://drive.google.com/file/d/".concat(m[1], "/preview") };
  if (m = u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/))([\w-]{11})/)) return { iframe: "https://www.youtube-nocookie.com/embed/".concat(m[1], "?autoplay=1") };
  if (m = u.match(/vimeo\.com\/(?:video\/)?(\d+)/)) return { iframe: "https://player.vimeo.com/video/".concat(m[1], "?autoplay=1") };
  return { video: u };
}
async function mark(t, pos, dur) {
  if (!S.sub || !S.user || t.id < 0) return;
  const row = { sub_id: S.sub.id, title_id: t.id, watched_at: (/* @__PURE__ */ new Date()).toISOString() };
  if (pos != null && dur > 0) {
    row.position = pos > dur - 15 ? 0 : Math.floor(pos);
    row.duration = Math.floor(dur);
    row.max_pos = pos > dur - 15 ? Math.floor(dur) : Math.floor(pos);
  }
  const h = S.H.find((x) => x.title_id == t.id);
  h ? Object.assign(h, row) : S.H.unshift(__spreadValues({ position: 0, duration: 0 }, row));
  await sb.from("watch_history").upsert(row, { onConflict: "sub_id,title_id" });
}
function playLoad(t) {
  const d = document.createElement("div"), g = pick(t, "pc");
  d.className = "pld";
  d.setAttribute("role", "status");
  d.innerHTML = '<div class="pldb" style="background-image:'.concat(g.src ? "url('" + esc(g.src.replace(/'/g, "%27")) + "')" : artf(t, "pc"), '"></div><div class="pldt"><b>').concat(titleH(t), '</b><span>Opening your film</span><i><u></u></i></div>');
  document.body.appendChild(d);
  return d;
}
async function play(id, tr) {
  const t0 = S.T.find((x) => x.id == id);
  if (tr) return _play(id, 1);
  if (!S.user) return gate("watch the full film");
  if (t0.status === "soon") return gate("This film is not out yet. Check back soon.", 1);
  if (S.opening) return;
  S.opening = 1;
  const ld = playLoad(t0);
  try {
    return await playGo(id, t0);
  } finally {
    S.opening = 0;
    ld.remove();
  }
}
/* subtitles drawn by YAABA itself, so they work on every kind of film and can change size */
function subsOn(p, A, url) {
  const cb = p.querySelector("#pcc"), zb = p.querySelector("#pcz"), Z = [["Small", 0.8], ["Medium", 1], ["Large", 1.35], ["Very large", 1.75]], box = document.createElement("div");
  let C = [], on = 0, z = 1, last = null;
  try {
    on = localStorage.getItem("yaaba_subs") === "1" ? 1 : 0;
    z = Math.max(0, Math.min(3, parseInt(localStorage.getItem("yaaba_subsize") || "1", 10) || 0));
  } catch (e) {
  }
  const save = (k, x) => {
    try {
      localStorage.setItem(k, x);
    } catch (e) {
    }
  }, sec = (x) => x.replace(",", ".").split(":").reduce((a, b) => a * 60 + parseFloat(b), 0);
  box.className = "psub";
  const show = () => {
    cb.classList.toggle("on", !!on);
    cb.setAttribute("aria-pressed", !!on);
    zb.style.display = on ? "" : "none";
    zb.textContent = "Text: " + Z[z][0];
    zb.setAttribute("aria-label", "Subtitle size: " + Z[z][0]);
    box.style.setProperty("--sz", Z[z][1]);
    last = null;
  };
  const tick = () => {
    if (!p.isConnected) return clearInterval(iv);
    const t = A.t(), x = on ? C.filter((c) => t >= c.a && t < c.b).map((c) => c.x).join("\n") : "";
    if (x === last) return;
    last = x;
    box.innerHTML = x ? "<span>" + esc(x).replace(/\n/g, "<br>") + "</span>" : "";
  };
  let iv = 0;
  fetch(url).then((r) => r.ok ? r.text() : Promise.reject()).then((tx) => {
    C = tx.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n").split(/\n{2,}/).map((b) => {
      const l = b.split("\n"), k = l.findIndex((y) => y.includes("-->")), m = k > -1 && l[k].match(/((?:\d+:)?\d+:\d+[.,]\d+)\s*-->\s*((?:\d+:)?\d+:\d+[.,]\d+)/);
      return m ? { a: sec(m[1]), b: sec(m[2]), x: l.slice(k + 1).join("\n").replace(/<[^>]*>|\{\\[^}]*\}/g, "").replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").trim() } : null;
    }).filter((c) => c && c.x);
    if (!C.length || !p.isConnected) return;
    p.appendChild(box);
    p.classList.add("hassub");
    cb.style.display = "";
    cb.onclick = () => {
      on = on ? 0 : 1;
      save("yaaba_subs", on);
      show();
      tick();
    };
    zb.onclick = () => {
      z = (z + 1) % Z.length;
      save("yaaba_subsize", z);
      show();
      tick();
    };
    show();
    iv = setInterval(tick, 150);
    /* YouTube may add its own captions; ours are enough. It can bring them back while it starts, so ask a few times */
    let n = 0;
    const nc = A.nocap && setInterval(() => {
      if (!p.isConnected || n > 4) return clearInterval(nc);
      if (A.real()) n++, A.nocap();
    }, 1500);
  }).catch(() => {
  });
}
/* private films on Mux: the server checks the payment again and gives a link that works for 6 hours */
async function muxPass(id, test) {
  const r = await Promise.race([sb.functions.invoke("mux", { body: { action: "pass", title_id: id, test: !!test } }), new Promise((x) => setTimeout(() => x({ error: { slow: 1 } }), 2e4))]);
  if (r.error) {
    let d = {};
    try {
      d = await r.error.context.json();
    } catch (e) {
    }
    return { error: d.error || "Could not open this film. Check your internet and try again." };
  }
  return r.data || {};
}
const jsOnce = {}, loadJs = (u) => jsOnce[u] || (jsOnce[u] = new Promise((ok, no) => {
  const s = document.createElement("script");
  s.src = u;
  s.onload = ok;
  s.onerror = () => {
    delete jsOnce[u];
    s.remove();
    no(new Error("Could not load the player. Check your internet and try again."));
  };
  document.head.appendChild(s);
}));
const HLSJS = "/assets/vendor/hls.min.js?v=1";
async function playMux(id, test) {
  let d;
  try {
    [d] = await Promise.all([muxPass(id, test), window.Hls || loadJs(HLSJS)]);
  } catch (e) {
    return ptoast(e.message);
  }
  if (d.ok) return _play(id, 0, d.url, () => muxPass(id, test));
  if (d.reason === "pay") return buy(id);
  if (d.reason === "login") return gate("watch the full film");
  ptoast(d.error || "Could not open this film. Please try again.");
}
/* plays the private link, picks the picture size and keeps going when the internet drops or the link runs out */
function hlsOn(p, v, url, again) {
  const b = p.querySelector("#pql"), H = window.Hls, keep = "yaaba_quality";
  let got = Date.now(), busy = 0, tries = 0, gone = 0, run = false;
  const lost = () => {
    if (gone || !p.isConnected) return;
    gone = 1;
    ptoast("The film stopped because the internet is weak. Close it and press play again to go on from here.");
  };
  if (!H || !H.isSupported()) {
    /* older iPhones play it by themselves and choose the size on their own */
    v.src = url;
    v.addEventListener("error", async () => {
      if (busy || ++tries > 3) return lost();
      busy = 1;
      const at = v.currentTime, d = await again();
      busy = 0;
      if (!d.ok || !p.isConnected) return lost();
      v.addEventListener("loadedmetadata", () => {
        v.currentTime = at;
      }, { once: true });
      v.src = d.url;
      v.play().catch(() => {
      });
    });
    return;
  }
  const h = new H({ capLevelToPlayerSize: true, maxDevicePixelRatio: 1.25, maxBufferLength: TV ? 15 : 30, maxMaxBufferLength: TV ? 20 : 60, backBufferLength: TV ? 10 : 30 });
  let L = [], want = 0, tm = 0;
  try {
    want = +localStorage.getItem(keep) || 0;
  } catch (e) {
  }
  /* wide films are less tall, so 1920 x 804 is still called 1080p */
  const nameOf = (l) => {
    const n = Math.max(Math.min(l.width, l.height), Math.max(l.width, l.height) * 9 / 16);
    return [2160, 1440, 1080, 720, 480, 360, 270].reduce((a, x) => Math.abs(x - n) < Math.abs(a - n) ? x : a, 1080);
  };
  const label = () => {
    const c = h.levels[h.currentLevel];
    const q = want ? want + "p" : "Auto" + (c ? " (" + nameOf(c) + "p)" : "");
    b.textContent = Math.min(innerWidth, innerHeight) < 600 ? q : "Quality " + q;
    b.setAttribute("aria-label", "Picture quality: " + q);
    b.classList.toggle("on", !!want);
  };
  const apply = () => {
    const m = L.find((x) => x.n === want);
    if (m) h.nextLevel = m.i;
    else {
      want = 0;
      h.nextLevel = -1;
    }
    label();
  };
  h.on(H.Events.MANIFEST_PARSED, () => {
    const m = {};
    h.levels.forEach((l, i) => {
      const n = nameOf(l);
      if (!m[n] || l.bitrate > h.levels[m[n].i].bitrate) m[n] = { n, i };
    });
    L = Object.values(m).sort((a, c) => c.n - a.n);
    if (L.length > 1) b.style.display = "";
    if (want && !L.some((x) => x.n === want)) want = (L.find((x) => x.n < want) || L[0] || { n: 0 }).n;
    if (want) {
      const x = L.find((y) => y.n === want);
      h.startLevel = x.i;
      h.loadLevel = x.i;
    }
    else {
      /* open quickly on slow internet: begin at 480p, then go up by itself */
      const x = L.find((y) => y.n <= 480) || L[L.length - 1];
      if (x) h.startLevel = x.i;
    }
    label();
  });
  h.on(H.Events.LEVEL_SWITCHED, label);
  h.on(H.Events.FRAG_BUFFERED, () => {
    tries = 0;
    if (run) {
      run = false;
      v.play().catch(() => {
      });
    }
  });
  b.onclick = () => {
    const a = [0].concat(L.map((x) => x.n));
    want = a[(a.indexOf(want) + 1) % a.length];
    label();
    try {
      localStorage.setItem(keep, want);
    } catch (e) {
    }
    clearTimeout(tm);
    tm = setTimeout(apply, 700);
  };
  h.on(H.Events.ERROR, async (_, e) => {
    const code = e.response && e.response.code, old = code === 403 || code === 401;
    if (!e.fatal && !old || busy || gone) return;
    if (e.type === H.ErrorTypes.MEDIA_ERROR && ++tries < 4) return h.recoverMediaError();
    if (++tries > 6) return lost();
    busy = 1;
    const at = v.currentTime;
    if (old || Date.now() - got > 5.8 * 36e5) {
      if (tries > 1) await new Promise((x) => setTimeout(x, 1500 * tries));
      const d = await again();
      busy = 0;
      if (!p.isConnected) return;
      if (!d.ok) return d.reason === "pay" ? ptoast("Your time for this film has ended.") : lost();
      got = Date.now();
      p.__at = at;
      /* a new link pauses the film, so remember that it was playing */
      run = run || !v.paused;
      h.loadSource(d.url);
      return;
    }
    setTimeout(() => {
      busy = 0;
      if (!p.isConnected) return;
      if (h.levels.length) h.startLoad();
      else h.loadSource(h.url);
    }, 1500 * tries);
  });
  h.loadSource(url);
  h.attachMedia(v);
  const mo = new MutationObserver(() => {
    if (p.isConnected) return;
    mo.disconnect();
    clearTimeout(tm);
    gone = 1;
    h.destroy();
  });
  mo.observe(document.body, { childList: true });
}
async function playGo(id, t0) {
  if (MT === id && S.isAdmin) return playMux(id, 1);
  let r;
  try {
    r = await Promise.race([sb.rpc("get_video", { p_title: id }), new Promise((x) => setTimeout(() => x({ slow: 1 }), 15e3))]);
  } catch (e) {
    r = { error: e };
  }
  if (r.slow) return ptoast("The film is taking too long to open. Check your internet and try again.");
  if (r.error || !r.data) return _play(id, 0, t0.video_url);
  const d = r.data;
  if (d.ok) {
    let u = d.url;
    if (/^mux:/.test(u || "")) return playMux(id);
    if (/^storage:/.test(u || "")) {
      const sg = await sb.storage.from("videos").createSignedUrl(u.slice(8), 21600);
      if (sg.error || !sg.data) return ptoast("Could not open this film. Please try again.");
      u = sg.data.signedUrl;
    }
    return _play(id, 0, u);
  }
  if (d.reason === "pay") return buy(id);
  if (d.reason === "login") return gate("watch the full film");
  return _play(id, 0, null);
}
const IC = { play: '<svg viewBox="0 0 24 24"><path d="M7 5L19.25 12 7 19v-4.14L12 12 7 9.14z"/></svg>', pause: '<svg viewBox="0 0 24 24"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>', back: '<svg viewBox="0 0 24 24"><path d="M11 18V6l-8.5 6zM21 18V6l-8.5 6z"/></svg>', fwd: '<svg viewBox="0 0 24 24"><path d="M13 6v12l8.5-6zM3 6v12l8.5-6z"/></svg>', x: '<svg viewBox="0 0 24 24"><path d="M6.4 5 5 6.4 10.6 12 5 17.6 6.4 19 12 13.4 17.6 19 19 17.6 13.4 12 19 6.4 17.6 5 12 10.6z"/></svg>', vol: '<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4z"/></svg>', mute: '<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9zm13 .6L14.6 11l1.4 1.4-1.4 1.4L16 15.2l1.4-1.4 1.4 1.4 1.4-1.4-1.4-1.4 1.4-1.4-1.4-1.4z"/></svg>', fullx: '<svg viewBox="0 0 24 24"><path d="M7 5h2v5H4V8h3zm8 0h2v3h3v2h-5zM4 14h5v5H7v-3H4zm11 0h5v2h-3v3h-2z"/></svg>', next: '<svg viewBox="0 0 24 24"><path d="M6 6l8.5 6L6 18zM16 6h2v12h-2z"/></svg>', cc: '<svg viewBox="0 0 24 24"><path d="M19 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm-8 7H9.5v-.5h-2v3h2V13H11v1a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1zm7 0h-1.5v-.5h-2v3h2V13H18v1a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1z"/></svg>', full: '<svg viewBox="0 0 24 24"><path d="M5 5h5v2H7v3H5zm9 0h5v5h-2V7h-3zM5 14h2v3h3v2H5zm12 0h2v5h-5v-2h3z"/></svg>' };
const genreSet = (t) => String(t.genre || "").toLowerCase().split(/[,/|]/).map((x) => x.trim()).filter(Boolean);
function playerUI(p, A, f, isTrailer, closeFn) {
  const q = (s) => p.querySelector(s), bp = q("#pp1"), bc = q("#ppc"), rg = q("#ps"), tm = q("#pt"), td = q("#pd"), bm = q("#pm"), bv = q("#pv"), bz = q("#pz"), pan = q("#ppan"), psc = q(".psc"), fl = q(".pfl"), bub = q(".pbub"), buf = q(".pbuf");
  const fmt = (n) => {
    n = Math.floor(n || 0);
    const h = Math.floor(n / 3600), m = Math.floor(n % 3600 / 60), s = n % 60;
    return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(s).padStart(2, "0");
  };
  let hideT = 0, scr = 0, pauseAt = 0, ever = 0, drag = 0, lastP = null, built = 0, muted = false, act = Date.now(), tgt = null, seekT = 0, run = 0, bufN = 0, wasIdle = false;
  const isOpen = () => pan.classList.contains("open"), resting = () => psc.classList.contains("on");
  /* people pause to read the picture: the buttons leave it alone, and the info screen waits 12 seconds */
  const WAIT = 12e3, canHide = () => A.playing() || ever && !(A.ended && A.ended()) && !p.classList.contains("ytfb") && !p.querySelector(".donend");
  const showUI = (e, ms) => {
    act = Date.now();
    p.classList.remove("idle");
    clearTimeout(hideT);
    hideT = setTimeout(() => {
      if (canHide() && !scr && tgt == null && !drag && !isOpen()) p.classList.add("idle");
    }, ms || 3200);
  };
  ["pointerdown", "touchstart", "keydown"].forEach((ev) => p.addEventListener(ev, showUI));
  p.addEventListener("pointermove", (e) => {
    if (e.pointerType === "mouse") showUI();
  });
  /* a short sign in the middle that answers a press */
  const flash = (h, side) => {
    fl.className = "pfl";
    fl.innerHTML = h;
    void fl.offsetWidth;
    fl.className = "pfl go" + (side ? side < 0 ? " l" : " r" : "");
  };
  /* skipping: presses add up on the bar first and the film moves once, when the presses stop */
  const nudge = (dir, step, quiet) => {
    const D = A.d() || 1e9;
    run = tgt == null ? 0 : run + 1;
    tgt = Math.max(0, Math.min(D - 1, (tgt == null ? A.t() : tgt) + dir * (step || (run > 14 ? 60 : run > 6 ? 30 : 10))));
    const by = Math.round(tgt - A.t());
    flash("<b>" + (by < 0 ? "\u2212" : "+") + (Math.abs(by) >= 60 ? fmt(Math.abs(by)) : Math.abs(by) + "s") + "</b>", dir);
    paint();
    showUI();
    clearTimeout(seekT);
    seekT = setTimeout(() => {
      const x = tgt;
      tgt = null;
      A.seek(x);
      if (!quiet) return showUI();
      act = Date.now();
      if (canHide()) p.classList.add("idle");
    }, 450);
  };
  const toggle = () => {
    const on = A.playing();
    restOff();
    on ? A.pause() : A.play();
    if (ever) flash(on ? IC.pause : IC.play);
    showUI();
  };
  const hold = (b, dir) => {
    let iv = 0;
    const stop = () => {
      clearInterval(iv);
      iv = 0;
      scr = 0;
    };
    b.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      stop();
      scr = 1;
      nudge(dir);
      iv = setInterval(() => nudge(dir), 260);
    });
    ["pointerup", "pointercancel", "pointerleave"].forEach((ev) => b.addEventListener(ev, stop));
    b.addEventListener("click", (e) => {
      if (e.detail === 0) nudge(dir);
    });
  };
  hold(q("#pb"), -1);
  hold(q("#pf"), 1);
  q("#pb2").onclick = () => nudge(-1);
  q("#pf2").onclick = () => nudge(1);
  bp.onclick = bc.onclick = toggle;
  const restart = () => {
    restOff();
    clearTimeout(seekT);
    tgt = null;
    A.seek(0);
    A.play();
    showUI();
  };
  q("#prs").onclick = restart;
  const SP = [1, 1.25, 1.5, 0.75], sp = q("#psp");
  sp.onclick = () => {
    const i = SP[(SP.indexOf(+sp.dataset.v || 1) + 1) % SP.length];
    sp.dataset.v = i;
    sp.textContent = "Speed " + i + "\xD7";
    sp.classList.toggle("on", i !== 1);
    A.rate && A.rate(i);
  };
  rg.oninput = () => {
    drag = 1;
    const d = A.d();
    if (!d) return;
    tgt = d * rg.value / 1e3;
    paint();
    showUI();
    clearTimeout(seekT);
    seekT = setTimeout(() => {
      A.seek(tgt);
      tgt = null;
    }, 220);
  };
  rg.onchange = () => {
    drag = 0;
  };
  const iosV = /iPhone|iPad|iPod/.test(navigator.userAgent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  let vol = 1;
  const volIco = () => {
    bm.innerHTML = muted || vol === 0 ? IC.mute : IC.vol;
    bm.setAttribute("aria-label", muted || vol === 0 ? "Turn sound on" : "Mute");
  };
  const fill = (el) => el.style.setProperty("--pv", el.value / el.max * 100 + "%");
  bm.onclick = () => {
    muted = !muted;
    A.mute(muted);
    if (!muted && vol === 0) {
      vol = 0.5;
      A.vol && A.vol(vol);
    }
    volIco();
    bv.value = muted ? 0 : vol * 100;
    fill(bv);
  };
  if (iosV || !A.vol || TV) bv.style.display = "none";
  bv.oninput = () => {
    vol = bv.value / 100;
    A.vol && A.vol(vol);
    if (vol > 0 && muted) {
      muted = false;
      A.mute(false);
    }
    if (vol === 0) {
      muted = true;
      A.mute(true);
    }
    volIco();
    fill(bv);
  };
  fill(bv);
  volIco();
  const same = (x) => x.series_name && f && f.series_name && x.series_name.toLowerCase() == f.series_name.toLowerCase();
  const nx = isTrailer ? null : S.T.filter((x) => same(x) && x.status !== "soon" && (x.episode_no || 0) > (f.episode_no || 0)).sort((a, b) => a.episode_no - b.episode_no)[0], bnx = q("#pnx");
  if (nx) {
    bnx.style.display = "";
    bnx.onclick = () => {
      closeFn();
      play(nx.id);
    };
  }
  const rq = p.requestFullscreen || p.webkitRequestFullscreen, fsEl = () => document.fullscreenElement || document.webkitFullscreenElement;
  const isFS = () => !!fsEl() || p.classList.contains("rot"), fit = () => setTimeout(() => dispatchEvent(new Event("resize")), 120);
  const lockL = () => {
    try {
      const o = screen.orientation;
      o && o.lock && o.lock("landscape").catch(() => {
      });
    } catch (e) {
    }
  }, unlock = () => {
    try {
      screen.orientation && screen.orientation.unlock && screen.orientation.unlock();
    } catch (e) {
    }
  };
  const ico = () => {
    bz.innerHTML = isFS() ? IC.fullx : IC.full;
    bz.setAttribute("aria-label", isFS() ? "Exit full screen" : "Full screen");
  };
  const rotFallback = () => {
    if (innerHeight > innerWidth) p.classList.add("rot");
    ico();
    fit();
  };
  const goFS = () => {
    if (isFS()) {
      if (fsEl()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      p.classList.remove("rot");
      unlock();
      ico();
      fit();
      return;
    }
    if (rq) {
      const r = rq.call(p);
      const ok = () => {
        lockL();
        ico();
        fit();
      };
      if (r && r.then) r.then(ok, rotFallback);
      else ok();
    } else rotFallback();
  };
  ["fullscreenchange", "webkitfullscreenchange"].forEach((ev) => document.addEventListener(ev, () => {
    if (!p.isConnected) return;
    if (!fsEl()) unlock();
    ico();
    fit();
  }));
  addEventListener("orientationchange", () => {
    if (p.classList.contains("rot") && innerWidth > innerHeight) {
      p.classList.remove("rot");
      ico();
      fit();
    }
  });
  bz.onclick = (e) => {
    e.stopPropagation();
    goFS();
  };
  if (TV) bz.style.display = "none";
  ico();
  /* touch, as on the iPhone player and the big film apps: the middle plays and pauses, a side shows or hides the buttons,
     two taps on a side skip 10 seconds (more taps add up), holding plays at double speed, two fingers fill the screen */
  const pm = q(".pm"), vid = pm.querySelector("video"), rots = () => p.classList.contains("rot");
  const along = (e) => rots() ? (innerHeight - e.clientY) / innerHeight : e.clientX / innerWidth;
  let pt = "touch", lastTap = 0, lastSide = 0, skipT = 0, holdT = 0, fast = 0, eat = 0, pinch = 0;
  const hide = () => {
    clearTimeout(hideT);
    if (canHide()) p.classList.add("idle");
  };
  const fastOff = () => {
    clearTimeout(holdT);
    if (!fast) return;
    fast = 0;
    A.rate(+sp.dataset.v || 1);
    const h = q(".pfast");
    h && h.remove();
  };
  p.addEventListener("pointerdown", () => {
    wasIdle = p.classList.contains("idle");
  }, true);
  pm.addEventListener("pointerdown", (e) => {
    pt = e.pointerType || "touch";
    eat = 0;
    clearTimeout(holdT);
    if (pt === "mouse" || TV || !A.rate) return;
    holdT = setTimeout(() => {
      if (!A.playing() || pinch) return;
      fast = eat = 1;
      A.rate(2);
      hide();
      p.insertAdjacentHTML("beforeend", '<div class="pfast" role="status">2\xD7 speed</div>');
    }, 480);
  });
  ["pointerup", "pointercancel", "pointerleave"].forEach((ev) => pm.addEventListener(ev, fastOff));
  pm.addEventListener("click", (e) => {
    if (eat) return void (eat = 0);
    if (pt === "mouse") return toggle();
    const x = along(e), side = x < 0.34 ? -1 : x > 0.66 ? 1 : 0, now = Date.now();
    const y = rots() ? e.clientX / innerWidth : e.clientY / innerHeight;
    if (!side && y > 0.32 && y < 0.68) return toggle();
    const more = now - skipT < 700, two = now - lastTap < 320;
    if (side && side === lastSide && (two || more)) {
      skipT = now;
      nudge(side, 10, 1);
      p.classList.add("idle");
    } else if (wasIdle) showUI();
    else hide();
    wasIdle = false;
    lastTap = now;
    lastSide = side;
  });
  pm.addEventListener("dblclick", () => {
    if (pt === "mouse" && !TV) goFS();
  });
  /* only films YAABA plays itself can fill the screen */
  if (vid) {
    let d0 = 0;
    const gap = (t) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
    p.addEventListener("touchstart", (e) => {
      if (e.touches.length !== 2) return;
      pinch = eat = 1;
      fastOff();
      d0 = gap(e.touches);
    }, { passive: true });
    p.addEventListener("touchmove", (e) => {
      if (!pinch || e.touches.length !== 2 || !d0) return;
      const k = gap(e.touches) / d0, wide = rots() || innerWidth > innerHeight;
      if (k > 1.18 && wide) p.classList.add("fillv");
      else if (k < 0.85) p.classList.remove("fillv");
    }, { passive: true });
    p.addEventListener("touchend", (e) => {
      if (e.touches.length) return;
      setTimeout(() => {
        pinch = 0;
      }, 60);
    });
  }
  ["gesturestart", "gesturechange"].forEach((ev) => pm.addEventListener(ev, (e) => e.preventDefault()));
  /* the phone's lock screen and headphones show and control the film */
  if (vid && !isTrailer && navigator.mediaSession) {
    try {
      const ms = navigator.mediaSession, im = pick(f, "poster").src;
      ms.metadata = new MediaMetadata({ title: f.title, artist: "YAABA", artwork: im ? [{ src: im }] : [] });
      [["play", () => A.play()], ["pause", () => A.pause()], ["seekbackward", () => nudge(-1, 10)], ["seekforward", () => nudge(1, 10)]].forEach((x) => ms.setActionHandler(x[0], x[1]));
      const mo = new MutationObserver(() => {
        if (p.isConnected) return;
        mo.disconnect();
        ms.metadata = null;
        ["play", "pause", "seekbackward", "seekforward"].forEach((k) => ms.setActionHandler(k, null));
      });
      mo.observe(document.body, { childList: true });
    } catch (e) {
    }
  }
  /* tell people about it once */
  if (!TV && !isTrailer && matchMedia("(pointer:coarse)").matches) {
    try {
      if (!localStorage.getItem("yaaba_tip")) {
        const w = setInterval(() => {
          if (!p.isConnected) return clearInterval(w);
          if (!A.playing() || A.t() < 3) return;
          clearInterval(w);
          localStorage.setItem("yaaba_tip", "1");
          p.insertAdjacentHTML("beforeend", '<div class="ptip" role="status">Tap twice on a side to skip 10 seconds. Hold to go faster.</div>');
          setTimeout(() => {
            const t = q(".ptip");
            t && t.remove();
          }, 5e3);
        }, 1e3);
      }
    } catch (e) {
    }
  }
  /* ---------- the paused screen: who, what and where you stopped */
  const d1 = S.set.ppd !== false, d2 = S.set.ppx !== false, g0 = genreSet(f), out = S.T.filter((x) => x.id != f.id && x.status !== "soon"), eps = S.T.filter(same).sort((a, b) => (a.episode_no || 0) - (b.episode_no || 0)), sim = out.filter((x) => x.row_id && x.row_id == f.row_id || genreSet(x).some((y) => g0.indexOf(y) > -1)).slice(0, 12), dirF = f.director ? out.filter((x) => x.director && x.director.toLowerCase() == f.director.toLowerCase()).slice(0, 12) : [], more = !isTrailer && (d2 && eps.length > 1 ? "More episodes" : d1 && sim.length || d2 && dirF.length ? "More like this" : "");
  const buildPan = () => {
    built = 1;
    const cards = (a, cur) => a.map((x) => '<button class="pcard'.concat(x.id == cur ? " cur" : "", '" data-go="').concat(x.id, '"><i style="background-image:').concat(artf(x), ";background-position:").concat(pick(x, "poster").pos, '"></i><em>').concat(esc(x.title)).concat(x.episode_no ? ", ep " + x.episode_no : "", "</em></button>")).join(""), strip = (n, a, cur) => a.length ? "<h4>".concat(esc(n), '</h4><div class="prail">').concat(cards(a, cur), "</div>") : "";
    pan.innerHTML = '<button class="pti pax" aria-label="Close">'.concat(IC.x, "</button>") + (d2 && eps.length > 1 ? strip(f.series_name, eps, f.id) : "") + (d1 ? strip("More like this", sim) : "") + (d2 ? strip("More from " + f.director, dirF) : "");
    pan.querySelector(".pax").onclick = panOff;
    pan.querySelectorAll("[data-go]").forEach((b) => b.onclick = () => {
      const id = +b.dataset.go;
      closeFn();
      play(id);
    });
  };
  const panOff = () => {
    if (!isOpen()) return false;
    pan.classList.remove("open");
    const b = psc.querySelector('[data-a="mo"]');
    if (b && resting()) b.focus({ preventScroll: true });
    return true;
  };
  const restOn = () => {
    if (resting() || !d1 && !d2) return;
    /* YouTube has not started yet: keep its own play button free to press */
    if (p.__ya && p.__ya.real && !p.__ya.real()) return;
    const t = A.t(), d = A.d(), left = d ? Math.max(1, Math.round((d - t) / 60)) : 0, bn0 = pick(f, "pc"), len = f.runtime || (isTrailer ? 0 : d);
    const meta = [f.year, g0.length ? cap1(g0[0]) : "", len ? len >= 3600 ? Math.floor(len / 3600) + "h " + Math.round(len % 3600 / 60) + "m" : Math.max(1, Math.round(len / 60)) + " min" : ""].filter(Boolean).map((x) => "<span>" + esc(x) + "</span>").join('<i class="dt"></i>');
    const ln = (d3) => '<svg viewBox="0 0 24 24" class="ln" aria-hidden="true">' + d3 + "</svg>", it = (a, ic, tx, ex) => '<button class="psb" data-a="'.concat(a, '">').concat(ic, "<span>").concat(tx, "</span>").concat(ex || "", "</button>");
    psc.innerHTML = '<div class="psv"'.concat(p.__ya && bn0.src ? " style=\"background-image:url('" + esc(bn0.src.replace(/'/g, "%27")) + "');background-position:" + bn0.pos + '"' : "", '></div><div class="psg"></div><div class="psi"><h2').concat(f.title_img ? ' class="tp"' : "", ">").concat(titleH(f), '</h2><p class="psm">').concat(f.age_rating ? "<em>" + esc(f.age_rating) + "</em>" : "").concat(meta, "</p>").concat(f.series_name && f.episode_no ? '<p class="pse">Episode ' + f.episode_no + "</p>" : "").concat(d1 && f.description ? '<p class="psd">' + esc(f.description) + "</p>" : "", '<div class="psl">').concat(it("go", IC.play, isTrailer ? "Resume trailer" : "Resume", d ? '<i class="psp"><u style="--w:' + (t / d).toFixed(3) + '"></u></i><small>' + (d - t < 60 ? fmt(d - t) : left >= 60 ? Math.floor(left / 60) + "h " + left % 60 + "m" : left + " min") + " left</small>" : "")).concat(it("re", ln('<path d="M4.5 12a7.5 7.5 0 107.5-7.5c-2.3 0-4.3 1-5.7 2.6M5.8 3.4v4h4"/><path d="M10 9.2L14.9 12 10 14.8v-1.65L12 12 10 10.85z" fill="currentColor" stroke="none"/>'), "Play from beginning")).concat(more ? it("mo", ln('<path d="M4 10.5h13v9H4zM7 7h13v9M10 3.5h13"/>'), more) : "", '</div><div class="psr"></div></div>');
    [...psc.querySelector(".psi").children].concat([...psc.querySelectorAll(".psb")]).filter((e) => !e.classList.contains("psl")).forEach((e, i) => e.style.setProperty("--i", i));
    const doA = { go: toggle, re: restart, mo: () => {
      if (!built) buildPan();
      pan.classList.add("open");
      const c = pan.querySelector(".pcard:not(.cur)") || pan.querySelector("button");
      c && c.focus({ preventScroll: true });
    } };
    psc.querySelectorAll("[data-a]").forEach((b) => b.onclick = (e) => {
      e.stopPropagation();
      doA[b.dataset.a]();
    });
    p.classList.add("rest");
    void psc.offsetWidth;
    psc.classList.add("on");
    psc.querySelector(".psb").focus({ preventScroll: true });
    /* stars, only for people who may rate this film */
    if (!isTrailer && S.user && !S.set.noRate && f.allow_rate !== false) Promise.resolve(canRate(f.id)).then((ok) => {
      const r = psc.querySelector(".psr");
      if (!ok || !r) return;
      const mine = (S.RT || []).find((x) => x.title_id == f.id && x.user_id == S.user.id), draw2 = (n) => {
        r.innerHTML = "<span>Rate it</span>" + [1, 2, 3, 4, 5].map((k) => '<button data-s="'.concat(k, '" class="').concat(n >= k ? "on" : "", '" aria-label="').concat(k, k > 1 ? " stars" : " star", '"><svg viewBox="0 0 24 24"><path d="M12 3.6l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 17l-5.2 2.8 1-5.9L3.5 9.8l5.9-.8z"/></svg></button>')).join("");
        r.querySelectorAll("button").forEach((b) => b.onclick = async (e) => {
          e.stopPropagation();
          const k = +b.dataset.s, x = await sb.from("ratings").upsert({ title_id: f.id, stars: k }, { onConflict: "title_id,user_id" });
          if (x && x.error) return ptoast("Your rating was not saved. Please try again.");
          S.RT = (S.RT || []).filter((y) => !(y.title_id == f.id && y.user_id == S.user.id)).concat([{ title_id: f.id, user_id: S.user.id, stars: k }]);
          draw2(k);
          const n2 = r.querySelector('[data-s="' + k + '"]');
          n2 && n2.focus({ preventScroll: true });
        });
      };
      draw2(mine ? mine.stars : 0);
      r.classList.add("in");
    }).catch(() => {
    });
  };
  const restOff = () => {
    if (!resting()) return false;
    pan.classList.remove("open");
    psc.classList.remove("on");
    p.classList.remove("rest");
    pauseAt = Date.now();
    bp.focus({ preventScroll: true });
    showUI();
    return true;
  };
  psc.addEventListener("click", (e) => {
    if (!e.target.closest("button")) restOff();
  });
  const set = (el, v) => {
    if (el.textContent !== v) el.textContent = v;
  };
  const paint = () => {
    if (!p.isConnected) return clearInterval(pl);
    const t = tgt == null ? A.t() : tgt, d = A.d(), on = A.playing();
    if (on) ever = 1;
    if (on !== lastP) {
      lastP = on;
      bp.innerHTML = bc.innerHTML = on ? IC.pause : IC.play;
      bp.setAttribute("aria-label", on ? "Pause" : "Play");
      bc.setAttribute("aria-label", on ? "Pause" : "Play");
      p.classList.toggle("stopped", !on);
      if (on) {
        restOff();
        showUI();
      } else if (ever) showUI(0, 1e3);
    }
    if (d) {
      if (!drag) {
        const v = Math.round(t / d * 1e3);
        if (+rg.value !== v) rg.value = v;
      }
      fill(rg);
      bub.style.left = t / d * 100 + "%";
      set(bub, fmt(t));
      bub.classList.toggle("on", tgt != null);
    }
    bufN = A.wait && A.wait() ? bufN + 1 : 0;
    buf.classList.toggle("on", bufN > 1);
    if (p.__ya && p.__ya.real && p.__ya.real()) {
      const c = p.querySelector(".ycov");
      c && c.remove();
    }
    set(tm, fmt(t));
    set(td, d ? fmt(d) : "");
    if (!on && ever) {
      if (!pauseAt) pauseAt = Date.now();
      if (Date.now() - Math.max(pauseAt, act) > WAIT && !scr && tgt == null && !bufN && !(A.ended && A.ended()) && !p.querySelector(".donend")) restOn();
    } else pauseAt = 0;
  };
  const pl = setInterval(paint, 300);
  bp.innerHTML = bc.innerHTML = IC.play;
  p.classList.add("stopped");
  const kd = (e) => {
    if (!p.isConnected) {
      document.removeEventListener("keydown", kd);
      return;
    }
    if (TV || document.querySelector(".atx-ov") || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "Escape") {
      if (p.classList.contains("rot")) goFS();
      else panOff() || restOff();
      return;
    }
    const arrow = { ArrowLeft: -1, ArrowRight: 1 }[e.key], bt = e.target.tagName === "BUTTON";
    if (e.target === rg || e.target === bv && arrow || resting() && (arrow || bt)) return;
    if (e.key === " " && !bt) {
      e.preventDefault();
      toggle();
    } else if (arrow) nudge(arrow);
    else if (e.key === "f" || e.key === "F") goFS();
    else if (e.key === "m" || e.key === "M") bm.click();
    else if (e.key === "k" || e.key === "K") toggle();
    else if (e.key === "j" || e.key === "J") nudge(-1);
    else if (e.key === "l" || e.key === "L") nudge(1);
    else if (/^\d$/.test(e.key) && A.d()) {
      A.seek(A.d() * e.key / 10);
      showUI();
    } else if ((e.key === "ArrowUp" || e.key === "ArrowDown") && A.vol && bv.style.display !== "none" && e.target !== bv) {
      e.preventDefault();
      bv.value = Math.max(0, Math.min(100, +bv.value + (e.key === "ArrowUp" ? 10 : -10)));
      bv.oninput();
      showUI();
    }
  };
  document.addEventListener("keydown", kd);
  p.__back = () => panOff() || restOff();
  /* TV remote: left and right skip, up goes to the top buttons, down to the pills. Returns the part to move around in when a list is open */
  const seen = (sel) => [...p.querySelectorAll(sel)].filter((b) => b.offsetWidth > 0);
  p.__ctl = { key: (d) => {
    if (isOpen()) return pan;
    if (resting()) return psc;
    const hid = p.classList.contains("idle"), a = document.activeElement, topR = seen(".ptl button"), low = seen(".pr2 button"), row = !hid && (topR.includes(a) ? topR : low.includes(a) ? low : null);
    showUI();
    if (row) {
      if (d[0]) (row[row.indexOf(a) + d[0]] || a).focus();
      else if (row === topR ? d[1] > 0 : d[1] < 0) bp.focus();
    } else if (d[0]) {
      bp.focus();
      nudge(d[0]);
    } else if (hid) bp.focus();
    else (d[1] < 0 ? topR[1] || topR[0] : low.filter((b) => b.classList.contains("pill"))[0] || low[0]).focus();
    return null;
  } };
  showUI();
}
function ytInit(p) {
  const w = p.querySelector(".ytw"), f = p.querySelector(".yti"), sh = p.querySelector(".ysh"), pm = p.querySelector(".pm");
  const fit = () => {
    const W = pm.clientWidth || innerWidth, H = pm.clientHeight || innerHeight, ww = Math.max(200, Math.min(W, H * 16 / 9));
    w.style.width = Math.round(ww) + "px";
    w.style.height = Math.round(ww * 9 / 16) + "px";
  };
  fit();
  addEventListener("resize", fit);
  const post = (fn, a) => {
    try {
      f.contentWindow.postMessage(JSON.stringify({ event: "command", func: fn, args: a || [] }), "*");
    } catch (e) {
    }
  };
  const T = { t: 0, d: 0, s: -1 };
  const ok = () => {
    T.r = 1;
    clearTimeout(T.fb);
    p.classList.remove("ytfb");
    const h = p.querySelector(".yhint");
    h && h.remove();
  };
  /* the browser will not let us start the sound: show YouTube's own button, which always works */
  const byHand = () => {
    if (T.r || !p.isConnected) return;
    T.s = -1;
    T.auto = 0;
    p.classList.add("ytfb");
    if (!p.querySelector(".yhint")) p.insertAdjacentHTML("beforeend", '<div class="yhint">Tap the red play button to start</div>');
  };
  const onmsg = (e) => {
    if (e.source !== f.contentWindow) return;
    let d;
    try {
      d = JSON.parse(e.data);
    } catch (x) {
      return;
    }
    const i = d && d.info;
    if (d.event === "onReady") T.up = 1;
    if (d.event === "infoDelivery" && i) {
      if (i.currentTime != null) T.t = i.currentTime;
      if (i.duration) T.d = i.duration;
      if (i.playerState != null) {
        T.s = i.playerState;
        if (T.s === 1) ok();
      }
    } else if (d.event === "onStateChange" && typeof d.info === "number") {
      T.s = d.info;
      if (T.s === 1) ok();
    }
  };
  addEventListener("message", onmsg);
  const listen = () => {
    try {
      f.contentWindow.postMessage(JSON.stringify({ event: "listening", id: 1, channel: "widget" }), "*");
    } catch (e) {
    }
  };
  f.addEventListener("load", () => {
    listen();
    setTimeout(listen, 500);
    setTimeout(listen, 1500);
    /* start by itself once the logo animation is over. If the browser says no, the play button stays */
    if (!T.r && !T.tried && (f.dataset.on || /youtube/.test(f.getAttribute("src") || ""))) {
      T.tried = T.auto = 1;
      setTimeout(() => post("playVideo"), 700);
      setTimeout(() => {
        T.auto = 0;
      }, 6e3);
      /* phones mostly refuse to start by themselves: do not make people press our button first. 3 means it is loading */
      const c = setInterval(() => {
        if (T.r || !p.isConnected) return clearInterval(c);
        if (T.up && T.s !== 3) clearInterval(c), byHand();
      }, 3200);
    }
  });
  p.__yp = () => T.s === 1;
  p.__ya = { t: () => T.t, d: () => T.d, playing: () => T.s === 1, play: () => {
    T.s = 1;
    post("playVideo");
    if (!T.r && !T.fb) T.fb = setTimeout(byHand, 2600);
  }, pause: () => {
    T.s = 2;
    post("pauseVideo");
  }, seek: (s) => {
    T.t = s;
    post("seekTo", [s, true]);
  }, mute: (m) => post(m ? "mute" : "unMute"), vol: (x) => post("setVolume", [Math.round(x * 100)]), rate: (x) => post("setPlaybackRate", [x]), wait: () => T.s === 3 || !!T.auto && !T.r, ended: () => T.s === 0, real: () => !!T.r, nocap: () => post("setOption", ["captions", "track", {}]) };
  const obs = new MutationObserver(() => {
    if (!document.body.contains(p)) {
      removeEventListener("message", onmsg);
      removeEventListener("resize", fit);
      obs.disconnect();
    }
  });
  obs.observe(document.body, { childList: true });
}
function _play(id, tr, url, again) {
  const t0 = S.T.find((x) => x.id == id), t = tr ? __spreadProps(__spreadValues({}, t0), { video_url: t0.trailer_url, id: -1 }) : __spreadProps(__spreadValues({}, t0), { video_url: url }), p = document.createElement("div");
  p.className = "player";
  heroStop();
  const e = t.video_url ? embedFor(t.video_url) : null, h = S.H.find((x) => x.title_id == id);
  const yt = !!(e && e.iframe && /youtube/.test(e.iframe) && !tr);
  const sv = (d) => '<svg viewBox="0 0 24 24" class="ln" aria-hidden="true">' + d + "</svg>";
  const xbtn = '<button class="pbtn pclose" id="cl" aria-label="Close player">'.concat(IC.x, "</button>");
  const epl = t0.series_name ? esc(t0.series_name) + (t0.episode_no ? ", episode " + t0.episode_no : "") : esc([t0.year, t0.genre && cap1(genreSet(t0)[0] || "")].filter(Boolean).join(" ")), I2 = {
    back: sv('<path d="M20 12H4M10 6l-6 6 6 6"/>'),
    again: sv('<path d="M4.5 12a7.5 7.5 0 107.5-7.5c-2.3 0-4.3 1-5.7 2.6M5.8 3.4v4h4"/><path d="M10 9.2L14.9 12 10 14.8v-1.65L12 12 10 10.85z" fill="currentColor" stroke="none"/>'),
    r10: sv('<path d="M5 12.5a7 7 0 107-7H8.5M11 2.8L8.2 5.5 11 8.2"/><text x="12" y="15.4">10</text>'),
    f10: sv('<path d="M19 12.5a7 7 0 11-7-7h3.5M13 2.8l2.8 2.7L13 8.2"/><text x="12" y="15.4">10</text>')
  };
  const ctl = '<div class="pc"><div class="ptop"><div class="ptl"><button class="pti" id="cl">'.concat(I2.back, '<span>Back</span></button><button class="pti" id="prs">').concat(I2.again, '<span>Play from beginning</span></button><button class="pti" id="pnx" style="display:none">').concat(sv('<path d="M6 5.5v13l9.5-6.5zM18.5 5.5v13"/>'), '<span>Next episode</span></button></div><div class="ptitle"><b>').concat(esc(t0.title), "</b><small>").concat(tr ? "Trailer" : epl, '</small></div></div><div class="pcen"><button class="pbtn sk" id="pb" aria-label="Back 10 seconds. Hold to rewind">').concat(I2.r10, '</button><button class="pbtn" id="ppc" aria-label="Play or pause"></button><button class="pbtn sk" id="pf" aria-label="Forward 10 seconds. Hold to fast forward">').concat(I2.f10, '</button></div><div class="pbar"><div class="pr1"><button class="pbi" id="pp1" aria-label="Play or pause"></button><button class="pbi pmo" id="pb2" aria-label="Back 10 seconds">').concat(I2.r10, '</button><button class="pbi pmo" id="pf2" aria-label="Forward 10 seconds">').concat(I2.f10, '</button><span id="pt">0:00</span><div class="psk"><input id="ps" type="range" min="0" max="1000" value="0" aria-label="Seek"><i class="pbub" aria-hidden="true"></i></div><span id="pd"></span></div><div class="pr2"><div class="pg"><button class="pbi" id="pm" aria-label="Mute"></button><input id="pv" type="range" min="0" max="100" value="100" aria-label="Volume"></div><div class="pg pls"><button class="pill" id="pcc" style="display:none" aria-pressed="false">').concat(sv('<path d="M4.5 12.5l5 5 10-11"/>'), 'Subtitles</button><button class="pill" id="pcz" style="display:none">Text: Medium</button><button class="pill" id="psp">Speed 1\xD7</button><button class="pill" id="pql" style="display:none">Quality Auto</button></div><div class="pg pge"><button class="pbi" id="pz" aria-label="Full screen"></button></div></div></div></div><div class="pfl" aria-hidden="true"></div><div class="pbuf" aria-hidden="true"></div><div class="psc" role="dialog" aria-label="Paused"></div><div class="ppan" id="ppan"></div>');
  const media = e ? yt ? '<div class="ytw"><iframe class="yti" src="'.concat(esc(e.iframe.replace("autoplay=1", "autoplay=0")), "&controls=0&modestbranding=1&rel=0&iv_load_policy=3&disablekb=1&fs=0&playsinline=1&enablejsapi=1&origin=").concat(encodeURIComponent(location.origin), '" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay *; encrypted-media *" title=""></iframe><div class="ysh"></div></div><div class="ycov" style="background-image:').concat(artf(t0, "pc"), '"></div>') : e.iframe ? '<iframe src="'.concat(esc(e.iframe), '" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay *; fullscreen *; picture-in-picture *" allowfullscreen title="').concat(esc(t.title), '"></iframe>') : '<video autoplay playsinline'.concat(again ? "" : ' src="' + esc(e.video) + '"', "></video>") : '<div class="nov"><div><h3>'.concat(esc(t.title), "</h3><p>No video has been added for this title yet.</p></div></div>");
  const own = !!(e && (yt || e.video));
  p.innerHTML = '<div class="pm">'.concat(media, "</div>") + (own ? ctl : xbtn);
  document.body.appendChild(p);
  if (!tr) {
    p.oncontextmenu = (e2) => {
      e2.preventDefault();
      return false;
    };
    p.addEventListener("dragstart", (e2) => e2.preventDefault());
    const vv = p.querySelector("video");
    if (vv) {
      vv.setAttribute("controlsList", "nodownload noremoteplayback");
      vv.disablePictureInPicture = true;
    }
    const sh = document.createElement("div");
    sh.className = "shield";
    p.appendChild(sh);
  }
  const v = p.querySelector("video");
  if (yt) ytInit(p);
  if (v && again) hlsOn(p, v, url, again);
  if (!tr && S.user && t.video_url) {
    let sec = 0;
    const ct = setInterval(() => {
      if (!document.body.contains(p)) {
        clearInterval(ct);
        return;
      }
      if (document.hidden) return;
      const on = v ? !v.paused && !v.ended : yt ? p.__yp && p.__yp() : true;
      if (!on) return;
      if (++sec >= 30) {
        clearInterval(ct);
        sb.rpc("count_play", { p_title: id }).then(() => {
        }, () => {
        });
        t0.plays = (t0.plays || 0) + 1;
      }
    }, 1e3);
  }
  if (t.video_url && !tr) mark(t);
  if (v) {
    let last = 0;
    v.onloadedmetadata = () => {
      if (p.__at != null) {
        v.currentTime = p.__at;
        p.__at = null;
      } else if (h && h.position > 5 && h.position < v.duration - 15) v.currentTime = h.position;
    };
    v.ontimeupdate = () => {
      if (Date.now() - last > 15e3) {
        last = Date.now();
        mark(t, v.currentTime, v.duration);
      }
    };
    v.onpause = () => mark(t, v.currentTime, v.duration);
  }
  const closeFn = () => {
    if (v) mark(t, v.currentTime, v.duration);
    p.remove();
    body();
  };
  const endCard = () => {
    if (tr || id < 0 || !donOn(t0) || p.querySelector(".donend")) return;
    const c = document.createElement("div");
    c.className = "donend";
    c.innerHTML = "<div><h3>Enjoyed ".concat(esc(t0.title), '?</h3><p>Donate any amount to support the film and the people who made it. It is a gift and does not change your access.</p><button class="don" id="de1">Donate</button><button class="btn ghost" id="de2">Not now</button></div>');
    p.appendChild(c);
    c.querySelector("#de1").onclick = () => {
      closeFn();
      donate(id);
    };
    c.querySelector("#de2").onclick = () => c.remove();
  };
  if (v) v.addEventListener("ended", endCard);
  if (yt && !tr) {
    const yi = setInterval(() => {
      if (!document.body.contains(p)) {
        clearInterval(yi);
        return;
      }
      const a = p.__ya;
      if (a && a.d() > 60 && a.t() >= a.d() - 2) {
        clearInterval(yi);
        endCard();
      }
    }, 1500);
  }
  $("#cl").onclick = closeFn;
  if (own) {
    const A = v ? { t: () => v.currentTime, d: () => v.duration || 0, playing: () => !v.paused && !v.ended, play: () => {
      const r = v.play();
      r && r.catch && r.catch(() => {
      });
    }, pause: () => v.pause(), seek: (x) => {
      v.currentTime = x;
    }, mute: (m) => {
      v.muted = m;
    }, vol: (x) => {
      v.volume = x;
    }, rate: (x) => {
      v.playbackRate = x;
    }, wait: () => !v.paused && !v.ended && v.readyState < 3, ended: () => v.ended } : p.__ya;
    playerUI(p, A, t0, !!tr, closeFn);
    if (!tr && t0.subtitles_url) subsOn(p, A, t0.subtitles_url);
    const pp = p.querySelector("#pp1");
    if (pp) pp.focus();
  } else $("#cl").focus();
}
const TVO = {};
let TV = /Tizen|Web0S|webOS|SMART-TV|SmartTV|AFT|BRAVIA|Android TV|GoogleTV|HbbTV|VIDAA|CrKey/i.test(navigator.userAgent);
try {
  localStorage.removeItem("tv");
  const m = location.search.match(/[?&]tv=([01])/);
  if (m) TV = m[1] === "1";
} catch (e) {
}
if (TV) {
  document.documentElement.classList.add("tv");
  document.body.classList.add("tv");
  /* leaving the page: let go of the trailer and the pictures so the next page has the memory */
  addEventListener("pagehide", () => {
    heroStop();
    if (!document.querySelector(".player")) app.innerHTML = "";
  });
  addEventListener("pageshow", (e) => {
    if (e.persisted) location.reload();
  });
  const FQ = "button:not([disabled]),input,select,textarea,a[href]", vis = (e) => {
    const r = e.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== "hidden";
  };
  document.addEventListener("keydown", (e) => {
    const k = e.key, a = document.activeElement, typing = a && /INPUT|TEXTAREA|SELECT/.test(a.tagName), tops = [...document.querySelectorAll(".player,.mod,.fov")].pop();
    let top = tops;
    if (k === "Escape" || k === "Backspace" && !typing || e.keyCode === 10009 || e.keyCode === 461 || k === "GoBack" || k === "BrowserBack") {
      if (top) {
        e.preventDefault();
        S.bk = Date.now();
        if (top.__back && top.__back()) return;
        const c = top.querySelector("#cl,.x,#g3,#cancel,.fclose");
        c ? c.click() : top.remove();
      } else {
        const n = document.querySelector("nav.open");
        if (n && n.__shut) {
          e.preventDefault();
          S.bk = Date.now();
          n.__shut();
        }
      }
      return;
    }
    const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[k];
    if (!d) return;
    if (document.querySelector(".atx-ov,.pld")) return e.preventDefault();
    /* inside the open menu, up and down stay in the menu */
    const mn = !top && document.querySelector("nav.open .npan");
    if (mn && mn.contains(a)) {
      const l = [...mn.querySelectorAll("button")].filter(vis), i = l.indexOf(a) + d[1];
      e.preventDefault();
      if (d[0] || i < 0) return mn.parentNode.__shut && mn.parentNode.__shut();
      return l[i] && l[i].focus({ preventScroll: true });
    }
    if (top && top.__ctl && !top.querySelector(".donend")) {
      const sc = top.__ctl.key(d);
      e.preventDefault();
      if (!sc) return;
      top = sc;
    } else if (typing && d[1] === 0) return;
    const els = [...(top || document).querySelectorAll(FQ)].filter(vis), from = els.includes(a) ? a : null;
    if (!from) {
      if (els[0]) {
        e.preventDefault();
        els[0].focus();
      }
      return;
    }
    /* down from the top menu goes to the banner's first button, wherever it sits */
    if (d[1] === 1 && !top && from.closest("#app>nav")) {
      const h = document.querySelector(".hero .b .btn"), hr = h && vis(h) && h.getBoundingClientRect();
      if (hr && hr.top > 0 && hr.top < innerHeight * 1.2) {
        e.preventDefault();
        h.focus({ preventScroll: true });
        return h.scrollIntoView({ block: "center", behavior: "smooth" });
      }
    }
    const r = from.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    let best = null, bs = 1e9;
    els.forEach((n) => {
      if (n === from) return;
      const q = n.getBoundingClientRect(), x = q.left + q.width / 2 - cx, y = q.top + q.height / 2 - cy, main = d[0] ? x * d[0] : y * d[1], cross = d[0] ? Math.abs(y) : Math.abs(x);
      if (main <= 1) return;
      const s = main + cross * 2.2;
      if (s < bs) {
        bs = s;
        best = n;
      }
    });
    if (best) {
      e.preventDefault();
      best.focus({ preventScroll: true });
      best.scrollIntoView({ block: "center", inline: "center", behavior: "smooth" });
    }
  });
  /* the Back button on many TVs goes back in the browser instead of telling the page, so an open film takes one step of history */
  let pushed = 0, bt = 0;
  TVO.sync = () => {
    clearTimeout(bt);
    bt = setTimeout(() => {
      const open = document.querySelector(".mod,.player,.fov,nav.open");
      if (open && !pushed) {
        pushed = 1;
        history.pushState({ ov: 1 }, "");
      } else if (!open && pushed) {
        pushed = 0;
        if (history.state && history.state.ov) history.back();
      }
    }, 400);
  };
  addEventListener("popstate", () => {
    if (!pushed) return;
    pushed = 0;
    const top = [...document.querySelectorAll(".player,.mod,.fov")].pop(), mn = document.querySelector("nav.open");
    if (!top && mn && mn.__shut && Date.now() - (S.bk || 0) > 600) mn.__shut();
    if (top && Date.now() - (S.bk || 0) > 600 && !(top.__back && top.__back())) {
      const c = top.querySelector("#cl,.x,#g3,#cancel,.fclose");
      c ? c.click() : top.remove();
    }
    TVO.sync();
  });
}
/* know when a page or a film is open: older TVs cannot work this out in the stylesheet */
{
  let had = 0, lastF = null;
  const see = () => {
    const c = document.body.classList, pl = !!document.querySelector(".player"), m = [...document.querySelectorAll(".mod")].pop(), n = pl || !!m;
    c.toggle("hasp", pl);
    c.toggle("hasm", !!m);
    c.toggle("haspy", !!document.querySelector(".mod.py"));
    /* phones and TVs have little memory: let go of the banner trailer while a film page or a film is open */
    if (!TV && isPhone() && n && !had) heroHold();
    if (!TV) return had = n;
    if (n && !had) heroHold();
    if (m && !m.contains(document.activeElement) && !pl || m && document.activeElement && document.activeElement.classList.contains("x")) {
      const b = [...m.querySelectorAll("#pl,#tr,.btn,button")].filter((x) => !x.hidden && !x.disabled && !x.classList.contains("x"))[0];
      if (b) b.focus({ preventScroll: true });
    }
    if (!n && had) {
      const b = lastF && lastF.isConnected ? lastF : document.querySelector(".hero [data-play],.hero [data-id]");
      if (b) b.focus({ preventScroll: true });
    }
    had = n;
    TVO.sync && TVO.sync();
  };
  if (TV) document.addEventListener("focusin", (e) => {
    if (!e.target.closest(".mod,.player,.pld,.atx-ov")) lastF = e.target;
  });
  new MutationObserver(see).observe(document.body, { childList: true });
}
function devId() {
  let d;
  try {
    d = localStorage.getItem("atmax_dev");
    if (!d) {
      d = crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now();
      localStorage.setItem("atmax_dev", d);
    }
  } catch (e) {
    d = "nostorage";
  }
  return d;
}
const openHash = () => {
  const m = location.hash.match(/^#film-(\d+)$/);
  if (m && S.T.find((t) => t.id == +m[1]) && !document.querySelector(".mod,.player")) detail(+m[1]);
};
const _detail = detail;
detail = function(id) {
  if (!TV) history.replaceState(null, "", "#film-" + id);
  _detail(id);
  const ac = document.querySelector(".mod .acts");
  if (ac) {
    const b = document.createElement("button");
    b.className = "btn ghost";
    b.textContent = "Copy link";
    b.onclick = async () => {
      const u = location.origin + location.pathname + "#film-" + id;
      try {
        await navigator.clipboard.writeText(u);
        b.textContent = "Link copied";
      } catch (e) {
        prompt("Copy this link", u);
      }
    };
    ac.appendChild(b);
  }
  if (TV) return;
  const mo = new MutationObserver(() => {
    if (!document.querySelector(".mod")) {
      history.replaceState(null, "", location.pathname + location.search);
      mo.disconnect();
    }
  });
  mo.observe(document.body, { childList: true });
};
const fixHero = () => document.querySelectorAll(".hero[data-bp]").forEach((h) => {
  h.style.backgroundPosition = h.dataset.bp + ",center";
});
new MutationObserver(fixHero).observe(document.body, { childList: true, subtree: true });
(() => {
  const P = (c) => {
    const m = String(c).match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const a = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number);
    return { r: a[0], g: a[1], b: a[2], a: a.length > 3 ? a[3] : 1 };
  };
  const L = (c) => {
    const f = (v) => {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
  };
  const CR = (x, y) => {
    const a = L(x), b = L(y);
    return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  };
  const mix = (t, u) => ({ r: t.r * t.a + u.r * (1 - t.a), g: t.g * t.a + u.g * (1 - t.a), b: t.b * t.a + u.b * (1 - t.a), a: 1 });
  let busy = 0, tm = 0;
  function bgOf(el, cache) {
    let layers = [], n = el;
    while (n && n.nodeType === 1) {
      if (cache.has(n)) {
        const c2 = cache.get(n);
        if (c2 === null) return null;
        layers.push(c2);
        break;
      }
      const cs = getComputedStyle(n);
      if (cs.backgroundImage && cs.backgroundImage !== "none") {
        cache.set(n, null);
        return null;
      }
      const c = P(cs.backgroundColor);
      if (c && c.a > 0) {
        if (c.a >= 0.97) {
          cache.set(n, c);
          layers.push(c);
          break;
        }
        layers.push(c);
      }
      n = n.parentElement;
    }
    let base = { r: 255, g: 255, b: 255, a: 1 };
    const bc = P(getComputedStyle(document.body).backgroundColor);
    if (bc && bc.a > 0) base = bc;
    let out2 = layers.length && layers[layers.length - 1].a >= 0.97 ? layers.pop() : base;
    for (let i = layers.length - 1; i >= 0; i--) out2 = mix(layers[i], out2);
    return out2;
  }
  function run() {
    busy = 1;
    try {
      const cache = /* @__PURE__ */ new Map(), els = document.querySelectorAll("body *");
      let n = 0;
      for (const el of els) {
        if (++n > 6e3) break;
        if (!el.firstChild) continue;
        let has = false;
        for (const k of el.childNodes) {
          if (k.nodeType === 3 && k.nodeValue.trim()) {
            has = true;
            break;
          }
        }
        if (!has) continue;
        if (el.closest("body.fr #app>nav,.ghm,.player,.ptoast,.ytw,script,style,svg,#adm header,#lpv")) continue;
        const cs = getComputedStyle(el);
        if (cs.visibility === "hidden" || cs.display === "none") continue;
        const fg = P(cs.color);
        if (!fg) continue;
        const bg = bgOf(el, cache);
        if (!bg) continue;
        const eff2 = fg.a < 1 ? mix(fg, bg) : fg;
        if (CR(eff2, bg) < 3.2) {
          const dk = { r: 20, g: 16, b: 18, a: 1 }, wt = { r: 255, g: 255, b: 255, a: 1 };
          el.style.color = CR(dk, bg) >= CR(wt, bg) ? "#141012" : "#ffffff";
        }
      }
    } catch (e) {
    }
    busy = 0;
  }
  const sched = () => {
    if (busy) return;
    clearTimeout(tm);
    tm = setTimeout(run, 160);
  };
  try {
    new MutationObserver(sched).observe(document.body, { childList: true, subtree: true, characterData: true });
  } catch (e) {
  }
  window.ATMAX_CONTRAST = run;
  setTimeout(run, 600);
})();
let _lw = innerWidth, _rt = 0;
addEventListener("resize", () => {
  if (innerWidth === _lw) return;
  _lw = innerWidth;
  clearTimeout(_rt);
  _rt = setTimeout(() => {
    const h = document.querySelector(".hero[data-bp]");
    if (h && S.T && S.T.length && S.view === "home" && !S.q) body();
  }, 250);
});
const _browse = browse;
browse = async function() {
  await _browse();
  openHash();
  pairCheck();
  ratingGuideOnce();
  linkNudge();
};
addEventListener("hashchange", openHash);
document.addEventListener("click", async (e) => {
  const b = e.target.closest("[data-rd]");
  if (!b || !confirm("Let this account sign in on a new device?")) return;
  const { error } = await sb.rpc("reset_device", { uid: b.dataset.rd });
  b.textContent = error ? "Failed" : "Device reset";
});
const _hex = (n) => {
  const a = new Uint8Array(n);
  crypto.getRandomValues ? crypto.getRandomValues(a) : a.forEach((_, i) => a[i] = Math.random() * 256);
  return [...a].map((x) => ("0" + x.toString(16)).slice(-2)).join("");
};
async function tvPair() {
  if (typeof qrcode === "undefined") return alert("QR code could not be created on this device.");
  const code = _hex(16), m = document.createElement("div");
  m.className = "mod";
  m.setAttribute("role", "dialog");
  m.setAttribute("aria-modal", "true");
  let alive = true, tm = null;
  const stop = () => {
    alive = false;
    clearTimeout(tm);
    m.remove();
  };
  const r0 = await sb.rpc("tv_pair_start", { c: code, d: devId() });
  if (r0.error) return alert("Could not start TV sign-in. Please try again.");
  const q = qrcode(0, "M");
  q.addData(location.origin + "/?pair=" + code);
  q.make();
  m.innerHTML = '<div class="qrbox qrtv">'.concat(q.createSvgTag({ cellSize: 8, margin: 4, scalable: true }), '<h3 style="margin:.2rem 0">Sign in with your phone</h3><p style="margin:.3rem 0 1rem" id="qs">On your phone, sign in to ').concat(esc(S.set.brand || "YAABA"), ', tap the Scan QR icon at the top and point the camera at this code.</p><button class="btn" id="g3">Close</button></div>');
  document.body.appendChild(m);
  m.onclick = (e) => {
    if (e.target === m) stop();
  };
  m.querySelector("#g3").onclick = stop;
  m.querySelector("#g3").focus();
  const end = Date.now() + 9 * 60 * 1e3;
  const tick = async () => {
    if (!alive) return;
    if (Date.now() > end) {
      m.querySelector("#qs").textContent = "This code expired. Close and press Scan QR again.";
      return;
    }
    try {
      const r = await sb.rpc("tv_pair_poll", { c: code });
      if (r.data) {
        m.querySelector("#qs").textContent = "Approved. Signing in\u2026";
        const v = await sb.auth.verifyOtp({ token_hash: r.data, type: "magiclink" });
        if (v.error) {
          m.querySelector("#qs").textContent = "Sign-in failed. Close and try again.";
          return;
        }
        alive = false;
        location.href = "/";
        return;
      }
    } catch (e) {
    }
    tm = setTimeout(tick, 2e3);
  };
  tm = setTimeout(tick, 2e3);
}
function pairCode(t) {
  const m = String(t || "").match(/[?&]pair=([a-f0-9]{20,64})/i) || String(t || "").trim().match(/^([a-f0-9]{32})$/i);
  return m ? m[1].toLowerCase() : null;
}
async function approveTV(code) {
  const m = document.createElement("div");
  m.className = "mod";
  m.setAttribute("role", "dialog");
  m.setAttribute("aria-modal", "true");
  m.innerHTML = '<div class="qrbox"><h3 style="margin:.2rem 0">Sign in this TV?</h3><p style="margin:.3rem 0 1rem" id="as">This signs the TV in to your '.concat(esc(S.set.brand || "YAABA"), ' account. Only approve it if you are looking at your own TV right now.</p><button class="btn" id="ay">Approve</button> <button class="btn ghost" id="an" style="color:#141012">Cancel</button></div>');
  document.body.appendChild(m);
  const c = () => m.remove();
  m.querySelector("#an").onclick = c;
  m.querySelector("#ay").onclick = async () => {
    const b = m.querySelector("#ay"), t = m.querySelector("#as");
    b.disabled = true;
    t.textContent = "Approving\u2026";
    try {
      const ss = await sb.auth.getSession(), tok = ss.data && ss.data.session && ss.data.session.access_token;
      const r = await fetch(SUPABASE_URL + "/functions/v1/tv-login", { method: "POST", headers: { "content-type": "application/json", apikey: SUPABASE_KEY, authorization: "Bearer " + tok }, body: JSON.stringify({ code }) }), j = await r.json().catch(() => ({}));
      if (r.ok && j.ok) {
        t.textContent = "Done. Your TV is signing in.";
        b.remove();
        m.querySelector("#an").textContent = "Close";
      } else {
        t.textContent = j.error || "Could not approve. Try again.";
        b.disabled = false;
      }
    } catch (e) {
      t.textContent = "No connection. Try again.";
      b.disabled = false;
    }
  };
}
function loadJsQR() {
  if (window.jsQR) return Promise.resolve();
  const one = (u) => new Promise((res, rej) => {
    const t = document.createElement("script");
    t.src = u;
    t.onload = () => window.jsQR ? res() : rej();
    t.onerror = rej;
    document.head.appendChild(t);
  });
  return one("/jsqr.js?v=" + (window.ATMAX_V || "1")).catch(() => one("https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js")).catch(() => one("https://cdnjs.cloudflare.com/ajax/libs/jsQR/1.4.0/jsQR.min.js"));
}
async function scanQR() {
  if (!S.user) return gate("scan a TV code");
  const m = document.createElement("div");
  m.className = "mod";
  m.style.cssText = "background:#000;padding:0;place-items:stretch";
  m.setAttribute("role", "dialog");
  m.setAttribute("aria-modal", "true");
  m.innerHTML = '<div style="position:relative;width:100%;height:100%;display:flex;flex-direction:column;color:#fff"><video playsinline muted style="flex:1;width:100%;min-height:0;object-fit:cover"></video><div class="vf" aria-hidden="true"><i></i><i></i><i></i><i></i></div><div style="position:absolute;left:0;right:0;top:0;padding:1rem;padding-top:max(1rem,env(safe-area-inset-top));text-align:center;background:linear-gradient(rgba(0,0,0,.75),transparent);font-weight:600" id="sq">Fit the code inside the box, about 30 cm away. If it looks blurry, move back a little.</div><button class="btn" id="sc" style="position:absolute;left:50%;bottom:max(1.5rem,env(safe-area-inset-bottom));transform:translateX(-50%)">Cancel</button></div>';
  document.body.appendChild(m);
  const v = m.querySelector("video"), msg = m.querySelector("#sq");
  let st = null, on = true, iv = null;
  const stop = () => {
    on = false;
    clearInterval(iv);
    if (st) st.getTracks().forEach((t) => t.stop());
    m.remove();
  };
  m.querySelector("#sc").onclick = stop;
  try {
    st = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" }, width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false });
    v.srcObject = st;
    await v.play();
    try {
      const tk = st.getVideoTracks()[0], cp = tk.getCapabilities ? tk.getCapabilities() : {};
      if (cp.focusMode && cp.focusMode.indexOf("continuous") > -1) await tk.applyConstraints({ advanced: [{ focusMode: "continuous" }] });
    } catch (e) {
    }
    v.onclick = async () => {
      try {
        const tk = st.getVideoTracks()[0], cp = tk.getCapabilities ? tk.getCapabilities() : {};
        if (cp.focusMode && cp.focusMode.indexOf("single-shot") > -1) await tk.applyConstraints({ advanced: [{ focusMode: "single-shot" }] });
      } catch (e) {
      }
    };
  } catch (e) {
    msg.textContent = "The camera is blocked. Allow camera access for this site in your browser settings, then try again.";
    return;
  }
  let det = null;
  try {
    if (window.BarcodeDetector) det = new BarcodeDetector({ formats: ["qr_code"] });
  } catch (e) {
    det = null;
  }
  let jq = false;
  const needJq = async () => {
    if (jq) return true;
    try {
      await loadJsQR();
      jq = true;
      return true;
    } catch (e) {
      msg.textContent = "Could not load the scanner. Check your connection and try again.";
      return false;
    }
  };
  if (!det && !await needJq()) return;
  const cv = document.createElement("canvas"), cx = cv.getContext("2d", { willReadFrequently: true });
  let t0 = Date.now(), busy = false, fr = 0;
  const hit = async (txt) => {
    const code = pairCode(txt);
    if (code) {
      stop();
      approveTV(code);
      return true;
    }
    const t = String(txt || "").trim();
    msg.textContent = /^https?:\/\/[^/]*atmax/i.test(t) ? "This TV is showing an old version. On the TV, reload the page, then press Scan QR again." : "That is not a TV code. Point at the code on your TV.";
    return false;
  };
  iv = setInterval(async () => {
    if (!on || busy || v.readyState < 2) return;
    busy = true;
    try {
      let txt = null;
      if (det) {
        try {
          const r = await det.detect(v);
          if (r.length) txt = r[0].rawValue;
        } catch (e) {
          det = null;
          await needJq();
        }
      }
      if (!det && jq && !txt) {
        const w = v.videoWidth, h = v.videoHeight;
        if (w) {
          const side = Math.round(Math.min(w, h) * 0.8), sx = Math.round((w - side) / 2), sy = Math.round((h - side) / 2), tries = [[sx, sy, side, side, 640], [sx, sy, side, side, 380], [0, 0, w, h, 900], [sx, sy, side, side, 960], [0, 0, w, h, 420]], tr = tries[fr++ % tries.length];
          cv.width = cv.height = 0;
          const k = tr[4] / tr[2];
          cv.width = Math.round(tr[2] * k);
          cv.height = Math.round(tr[3] * k);
          cx.imageSmoothingEnabled = true;
          cx.drawImage(v, tr[0], tr[1], tr[2], tr[3], 0, 0, cv.width, cv.height);
          const d = cx.getImageData(0, 0, cv.width, cv.height), r = window.jsQR(d.data, d.width, d.height, { inversionAttempts: "attemptBoth" });
          if (r && r.data) txt = r.data;
        }
      }
      if (txt) {
        if (await hit(txt)) return;
      } else if (Date.now() - t0 > 8e3 && msg.dataset.h !== "1") {
        msg.dataset.h = "1";
        msg.textContent = "Still looking. Tap the screen to refocus, hold steady about 30 cm away, and avoid glare.";
      }
    } catch (e) {
    }
    busy = false;
  }, 140);
}
function pairCheck() {
  let c = null;
  try {
    c = pairCode(location.search);
    if (c) {
      history.replaceState(null, "", location.pathname);
      if (S.user) return approveTV(c);
      sessionStorage.setItem("atmax_pair", JSON.stringify({ c, t: Date.now() }));
      return gate("approve the TV sign-in");
    }
    if (S.user) {
      const o = JSON.parse(sessionStorage.getItem("atmax_pair") || "null");
      sessionStorage.removeItem("atmax_pair");
      if (o && Date.now() - o.t < 6e5) approveTV(o.c);
    }
  } catch (e) {
  }
}
function showQR() {
  if (typeof TV !== "undefined" && TV && !S.user) return tvPair();
  if (typeof qrcode === "undefined") return alert("QR code could not be created on this device.");
  const url = location.origin + location.pathname, q = qrcode(0, "M");
  q.addData(url);
  q.make();
  const m = document.createElement("div");
  m.className = "mod";
  m.setAttribute("role", "dialog");
  m.setAttribute("aria-modal", "true");
  m.innerHTML = '<div class="qrbox">'.concat(q.createSvgTag({ cellSize: 8, margin: 2, scalable: true })).concat(TV ? '<h3 style="margin:.2rem 0">Scan with your phone</h3><p style="margin:.3rem 0 1rem">Point your phone camera at the code to open '.concat(esc(S.set.brand || "YAABA"), " on your phone.</p>") : '<h3 style="margin:.2rem 0">Scan to open '.concat(esc(S.set.brand || "YAABA"), '</h3><p style="margin:.3rem 0 1rem">Let a friend scan this code with their phone camera, or open it on a TV or another screen.</p>'), '<button class="btn" id="g3">Close</button></div>');
  document.body.appendChild(m);
  const c = () => m.remove();
  m.onclick = (e) => {
    if (e.target === m) c();
  };
  m.querySelector("#g3").onclick = c;
  m.querySelector("#g3").focus();
}
const _draw = draw;
draw = function() {
  _draw();
  if (S.user && typeof isPhone === "function" && isPhone() && !(typeof TV !== "undefined" && TV) && !document.querySelector("#qrb")) {
    const sr = document.querySelector("nav #nsr");
    if (sr) {
      const b = document.createElement("button");
      b.id = "qrb";
      b.className = "nic";
      b.setAttribute("aria-label", "Scan QR");
      b.title = "Scan QR";
      b.onclick = scanQR;
      sr.after(b);
    }
  }
  if (typeof TV !== "undefined" && TV) {
    const o = document.querySelector("nav #out");
    if (o && !document.querySelector("#qrb")) {
      const b = document.createElement("button");
      b.id = "qrb";
      b.className = "btn ghost";
      b.style.padding = ".4rem .8rem";
      b.textContent = "Scan QR";
      b.onclick = showQR;
      o.before(b);
    }
  }
  if (S.set.ltg) {
    const q = document.querySelector("nav #q");
    if (q && !document.querySelector("#ltb")) {
      const b = document.createElement("button");
      b.id = "ltb";
      b.className = "btn ghost";
      b.style.padding = ".4rem .8rem";
      b.setAttribute("aria-label", "Switch between dark and light");
      b.textContent = lightOn() ? "\u{1F319}" : "\u2600";
      b.onclick = () => {
        try {
          localStorage.setItem("atmax_lt", lightOn() ? "0" : "1");
        } catch (e) {
        }
        theme();
        b.textContent = lightOn() ? "\u{1F319}" : "\u2600";
      };
      q.before(b);
    }
  }
};
if (PV) window.ATMAX_PV = (v, show) => {
  const was = S.set, redraw = ["brand", "logo", "heroImg", "heroT", "heroD", "studio", "nostudio", "nohb", "look", "fpage", "lh"].some((k) => String(v[k] || "") !== String(was[k] || "")) || !document.querySelector("nav,.login");
  S.set = __spreadValues(__spreadValues({}, was), v);
  theme();
  if (PAGE === "home") frSync();
  if (S.RALL && redraw) draw();
  else if (PAGE === "login" && redraw) login();
  if (PAGE !== "home" || !S.RALL) return;
  document.querySelectorAll(".mod").forEach((m) => m.remove());
  if (show === "film") {
    const f = heroList()[0] || S.T[0];
    if (f) detail(f.id);
  }
  const r = show === "rows" && document.querySelector(".rail");
  document.documentElement.style.scrollBehavior = "auto";
  scrollTo(0, r ? r.getBoundingClientRect().top + scrollY - innerHeight * 0.28 : 0);
};
window.ATMAX_START = init;
(function() {
  let busy = 0;
  const fix = () => {
    busy = 0;
    try {
      const sh = S.set && S.set.tsh || "", r = sh === "wide" ? 9 / 16 : sh === "sq" ? 1 : 1.5;
      document.querySelectorAll(".tile:not(.ph)").forEach((t) => {
        const w = t.offsetWidth;
        if (w < 20) {
          t.style.width = (TV ? 240 : 180) + "px";
          t.style.minWidth = t.style.width;
        }
        const ww = t.offsetWidth || 180;
        if (t.offsetHeight < ww * r * 0.8) {
          t.style.height = Math.round(ww * r) + "px";
          t.style.minHeight = t.style.height;
        }
      });
      document.querySelectorAll(".tile.ph").forEach((t) => {
        const ww = t.offsetWidth || 180;
        if (t.offsetHeight < ww * 0.8) t.style.height = Math.round(ww * 1.5) + "px";
      });
      document.querySelectorAll(".rail").forEach((x) => {
        x.style.display = "flex";
        x.style.flexWrap = "nowrap";
        x.style.overflowX = "auto";
      });
    } catch (e) {
    }
  };
  const go2 = () => {
    if (!busy) {
      busy = 1;
      setTimeout(fix, 60);
    }
  };
  try {
    new MutationObserver(go2).observe(document.getElementById("app") || document.body, { childList: true, subtree: true });
  } catch (e) {
  }
  window.addEventListener("resize", go2);
  setTimeout(fix, 500);
  setTimeout(fix, 2e3);
})();

window.__ok=2;
