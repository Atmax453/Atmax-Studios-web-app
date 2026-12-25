// The light app: only a "no internet" page inside, everything else comes from the live website, so it is always up to date.
import fs from 'fs'; const site = 'https://atmaxstudios.com/delivery/';
fs.rmSync('www', { recursive: true, force: true }); fs.cpSync('shell', 'www', { recursive: true }); fs.copyFileSync('web/icon.svg', 'www/icon.svg');
fs.writeFileSync('www/index.html', `<!DOCTYPE html><script>location.replace(${JSON.stringify(site)})</script>`);
const c = JSON.parse(fs.readFileSync('capacitor.config.json', 'utf8')); c.server = { url: site, errorPath: 'offline.html' }; fs.writeFileSync('capacitor.config.json', JSON.stringify(c, null, 2)); console.log('light app ready');
