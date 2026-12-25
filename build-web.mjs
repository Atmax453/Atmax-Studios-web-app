// Copies the Dropin web app into www/ and turns it into the phone version.
// Run:  node build-web.mjs <folder with the web app>    (default: ./web)
import fs from 'fs'; import path from 'path'; import { buildSync } from 'esbuild';
const from = process.argv[2] || 'web', out = 'www'; fs.rmSync(out, { recursive: true, force: true });
fs.cpSync(from, out, { recursive: true, filter: p => !/[\\/](office|customer|sw\.js|app\.webmanifest|share\.png|native\.js|privacy|delete-account|office\.js)$/.test(p) });
buildSync({ entryPoints: ['src/native.js'], bundle: true, minify: true, outfile: out + '/native.js', target: 'es2020', define: { BUNDLED: 'true', READY: String(process.env.DROPIN_TEST !== '1') } });
const edit = (f, list) => { let s = fs.readFileSync(path.join(out, f), 'utf8'); for (const [a, b] of list) { if (!(a instanceof RegExp ? a.test(s) : s.includes(a))) throw new Error(f + ': not found: ' + a); s = s.replaceAll(a, b); } fs.writeFileSync(path.join(out, f), s); };
for (const [f, u] of [['index.html', ''], ['rider/index.html', '../']]) edit(f, [[/<link rel="manifest"[^>]*>\n?/g, ''], [/<meta (name="(robots|twitter:card)"|property="og:)[^>]*>\n?/g, ''], [/<script>window\.Capacitor.*\n/g, `<script src="${u}native.js"></script>\n`]]);
edit('core.js', [['new URL("../".repeat(document.body.dataset.up||0)+p, pageUrl())', 'new URL("../".repeat(document.body.dataset.up||0)+p.replace(/^rider\\/$/,"rider/index.html"), pageUrl())']]);
console.log('www is ready:', fs.readdirSync(out).join(' '));
