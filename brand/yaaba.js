/* The film side is called YAABA and belongs to ATMAX STUDIOS.
   The page builder writes the film, people, genre and production house pages with the company name.
   This step runs after it and puts the YAABA name, logo and icons on them. It is safe to run many times.
   Run: node brand/yaaba.js films people genre production-houses */
const fs = require("fs"), path = require("path");
/* the production house keeps its own name */
const HOUSE = [/ATMAX STUDIOS(?= is a production house)/g, /ATMAX STUDIOS(?= – production house)/g, /› ATMAX STUDIOS(?=<)/g, /alt="ATMAX STUDIOS logo"/g, /<h1>ATMAX STUDIOS/g, /\/production-houses\/atmax-studios-\d+\/"[^>]*>ATMAX STUDIOS/g];
const KEEP = [/Follow ATMAX STUDIOS/g, /© \d{4} ATMAX STUDIOS/g, /powered by ATMAX STUDIOS/gi, /owned by ATMAX STUDIOS/g, /"name": ?"ATMAX STUDIOS"/g, /founder of ATMAX STUDIOS/gi, /the company ATMAX STUDIOS/g];
const mark = "\u0001";
function brand(html, file) {
  const white = /filmmakers/.test(file) ? "red" : "white";
  let s = html;
  KEEP.concat(HOUSE).forEach((r) => { s = s.replace(r, (m) => m.replace(/ATMAX STUDIOS/i, (x) => x.split("").join(mark))); });
  s = s.replace(/<img src="\/assets\/ams-logo\.png" alt="ATMAX STUDIOS" height="40">/g, '<img src="/assets/yaaba-' + white + '.svg" alt="YAABA" width="108" height="26" style="width:108px;height:26px">');
  s = s.replace(/ATMAX STUDIOS/g, "YAABA").replace(/\| ATMAX<\/title>/g, "| YAABA</title>");
  if (/filmmakers/.test(file)) s = s.replace(/(signed by|agreement with) ATMAX\b(?! STUDIOS)/g, "$1 A" + mark + "TMAX STUDIOS").replace(/\bATMAX\b(?! STUDIOS)/g, "YAABA");
  s = s.split(mark).join("");
  s = s.replace(/<p>(© \d{4} ATMAX STUDIOS\. Made in Ghana\.)<\/p>/g, "<p>Powered by ATMAX STUDIOS. $1</p>");
  s = s.replace(/href="\/favicon\.ico"( sizes="48x48")?/g, 'href="/yaaba-48.png" type="image/png" sizes="48x48"').replace(/\/icon-(48|192|512)\.png/g, "/yaaba-$1.png").replace(/\/apple-touch-icon\.png/g, "/yaaba-180.png").replace(/\/assets\/og\.jpg/g, "/assets/yaaba-og.jpg");
  return s;
}
function walk(p, out) {
  if (!fs.existsSync(p)) return out;
  if (fs.statSync(p).isFile()) { if (/\.html$/.test(p)) out.push(p); return out; }
  fs.readdirSync(p).forEach((f) => walk(path.join(p, f), out));
  return out;
}
let n = 0;
process.argv.slice(2).forEach((d) => walk(d, []).forEach((f) => {
  const a = fs.readFileSync(f, "utf8"), b = brand(a, f);
  if (a !== b) { fs.writeFileSync(f, b); n++; }
}));
console.log("YAABA name on", n, "pages");
