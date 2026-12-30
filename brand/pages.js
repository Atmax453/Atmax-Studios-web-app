/* Runs after brand/yaaba.js. Tidies the ready-made pages and adds the live script to them.
   - a person with several roles in one film gets one card for that film (and one face on the film's page)
   - counts and words that fit 1 film or 100
   Safe to run many times. Run: node brand/pages.js */
const fs = require("fs"), path = require("path");
/* YAABA's play sign: the A of the logo turned on its side */
const PLAY = '<svg class="ypi" viewBox="0 0 24 24" aria-hidden="true" style="width:1.05em;height:1.05em;fill:currentColor;vertical-align:-.17em;margin:0 .3em 0 -.15em"><path d="M7 4.5L20.1 12 7 19.5v-4.43L12.37 12 7 8.93z"/></svg>';
const V = "6", short = (r) => r.replace(/\s*\([^)]*\)\s*$/, ""), list = (a) => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1];
/* join list items that point at the same page; the last <small> of the first one gets all the roles */
function merge(html, re, key, note) {
  return html.replace(re, (all, open, items, close) => {
    const m = new Map();
    items.split(/(?=<li[ >])/).filter(Boolean).forEach((li) => {
      const k = (li.match(key) || [])[1] || li, r = (li.match(note) || [])[1];
      if (!m.has(k)) m.set(k, { li, r: [] });
      const e = m.get(k);
      (r || "").split(", ").map(short).filter(Boolean).forEach((x) => e.r.includes(x) || e.r.push(x));
    });
    return open + [...m.values()].map((e) => e.r.length ? e.li.replace(note, (s, r) => s.replace(r + "</small>", e.r.join(", ") + "</small>")) : e.li).join("") + close;
  });
}
function person(s) {
  s = merge(s, /(<ul class="fgrid">)([\s\S]*?)(<\/ul>)/, /class="fp" href="([^"]+)"/, /<small>(?:\d{4} · )?([^<]*)<\/small>/);
  const F = [...s.matchAll(/<a class="ft" href="[^"]*">([^<]*)<\/a>/g)].map((x) => x[1]), n = F.length;
  if (!n) return s;
  const say = n < 4 ? list(F) : F.slice(0, 3).join(", ") + " and " + (n - 3) + " more films";
  s = s.replace(/\b\d+ films? on YAABA/g, n + (n === 1 ? " film" : " films") + " on YAABA");
  s = s.replace(/is credited as ((?:(?! in )[^<"])+) in [^<"]+? on YAABA, a platform for African films and series\./g, (m, r) => "is credited as " + list([...new Set(r.split(/, | and /).map(short))]) + " in " + say + " on YAABA, a platform for African films and series.");
  s = s.replace(/(content="[^"]*?Films: )([^".]+)(\.)/g, (m, x, y, z) => x + [...new Set(y.split(", "))].join(", ") + z);
  s = s.replace(/(<div class="acts">)<a class="btn" href="[^"]*">(?:<svg[\s\S]*?<\/svg>)?[^<]*<\/a>/, (m, d) => {
    const one = (s.match(/class="btn sm" href="([^"]+)"/) || [])[1];
    return d + (n > 1 || !one ? '<a class="btn" href="#watch">See all films</a>' : '<a class="btn" href="' + one + '">' + PLAY + 'Watch film</a>');
  });
  return s.replace(/(<h2 class="sec" id="watch">)[^<]*(?:<span class="nn">\d+<\/span>)?<\/h2>/, '$1Films <span class="nn">' + n + "</span></h2>");
}
const film = (s) => s.replace(/<section class="pn"><h2[^>]*>Cast &amp; crew[\s\S]*?<\/section>/, (x) => merge(x, /(<ul class="grid">)([\s\S]*?)(<\/ul>)/, /<a href="(\/people\/[^"]+)"/, /<small>([^<]*)<\/small>/));
let n = 0;
["people", "films", "production-houses"].forEach((d) => {
  if (!fs.existsSync(d)) return;
  fs.readdirSync(d).filter((x) => /-\d+$/.test(x)).forEach((x) => {
    const f = path.join(d, x, "index.html");
    if (!fs.existsSync(f)) return;
    const a = fs.readFileSync(f, "utf8");
    let s = d === "people" ? person(a) : d === "films" ? film(a) : a;
    s = s.replace(/<link rel="stylesheet" href="\/assets\/live-pages\.css[^>]*>|<script src="\/assets\/live-pages\.js[^>]*><\/script>/g, "");
    s = s.replace("</head>", '<link rel="stylesheet" href="/assets/live-pages.css?v=' + V + '"></head>').replace("</body>", '<script src="/assets/live-pages.js?v=' + V + '" defer></script></body>');
    s = s.replace(/▶ ?/g, PLAY);
    if (s !== a) { fs.writeFileSync(f, s); n++; }
  });
});
console.log("Tidied", n, "pages");
