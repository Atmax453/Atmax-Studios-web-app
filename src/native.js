/* Connects the Dropin pages to the phone: GPS that keeps working with the screen off, the phone's own voice,
   notifications, sharing, sign-in through the browser, the Android back button. Loaded before core.js. */
import { Capacitor, CapacitorHttp, SystemBars, registerPlugin } from '@capacitor/core';
import { App } from '@capacitor/app';
import { Browser } from '@capacitor/browser';
import { Geolocation } from '@capacitor/geolocation';
import { LocalNotifications } from '@capacitor/local-notifications';
import { Share } from '@capacitor/share';
import { SplashScreen } from '@capacitor/splash-screen';
import { TextToSpeech } from '@capacitor-community/text-to-speech';
import { KeepAwake } from '@capacitor-community/keep-awake';
const Background = registerPlugin('BackgroundGeolocation');
/* The same file serves two apps: the full app carries the pages inside (BUNDLED), the light app opens the live website and is always the newest version */
const home = BUNDLED ? '/' : location.pathname.replace(/((rider|office)\/)?(index\.html)?$/, ''), riderPage = home + (BUNDLED ? 'rider/index.html' : 'rider/');
const ios = Capacitor.getPlatform() === 'ios', driver = () => document.body.classList.contains('rider');
const quiet = p => Promise.resolve(p).catch(() => {});

/* ---- position ---- */
const wrap = l => ({ timestamp: l.time || l.timestamp || Date.now(), coords: l.coords || { latitude: l.latitude, longitude: l.longitude, accuracy: l.accuracy, altitude: l.altitude ?? null, altitudeAccuracy: l.altitudeAccuracy ?? null, heading: l.bearing ?? null, speed: l.speed ?? null } });
const denied = e => ({ code: /denied|authori[sz]ed|permission/i.test((e && (e.code + ' ' + e.message)) || '') ? 1 : 2, message: (e && e.message) || 'No position', PERMISSION_DENIED: 1, POSITION_UNAVAILABLE: 2, TIMEOUT: 3 });
const watches = new Map(); let nextId = 1;
/* Drivers: a "Dropin is sharing your position" notice stays on, so GPS and directions go on when the phone is locked or another app is open.
   It runs only between going online and going offline. Passengers: only while the app is open. */
function watchPosition(ok, bad, o) {
  const id = nextId++, w = { stop: null, dead: false }; watches.set(id, w);
  const keep = stop => { w.dead ? quiet(stop()) : (w.stop = stop); };
  if (driver()) Background.addWatcher({ backgroundTitle: 'Dropin is on', backgroundMessage: 'Your position is shared while you are online or on a trip.', requestPermissions: true, stale: false, distanceFilter: 0 }, (l, e) => { if (w.dead) return; e ? bad && bad(denied(e)) : l && ok(wrap(l)); }).then(x => keep(() => Background.removeWatcher({ id: x })), e => bad && bad(denied(e)));
  else (async () => { try { let p = await Geolocation.checkPermissions(); if (p.location !== 'granted' && p.coarseLocation !== 'granted') p = await Geolocation.requestPermissions(); if (p.location !== 'granted' && p.coarseLocation !== 'granted') throw { code: 'NOT_AUTHORIZED', message: 'Location permission denied' };
    const x = await Geolocation.watchPosition({ enableHighAccuracy: true, timeout: (o && o.timeout) || 20000, maximumAge: 0 }, (l, e) => { if (w.dead) return; e ? bad && bad(denied(e)) : l && ok(wrap(l)); }); keep(() => Geolocation.clearWatch({ id: x })); } catch (e) { bad && bad(denied(e)); } })();
  return id;
}
const clearWatch = id => { const w = watches.get(id); if (!w) return; watches.delete(id); w.dead = true; w.stop && quiet(w.stop()); };
const getCurrentPosition = (ok, bad, o) => { let done = false; const id = watchPosition(p => { if (done) return; done = true; setTimeout(() => clearWatch(id)); ok(p); }, e => { if (done) return; done = true; setTimeout(() => clearWatch(id)); bad && bad(e); }, o); };
Object.defineProperty(navigator, 'geolocation', { configurable: true, value: { watchPosition, clearWatch, getCurrentPosition } });

/* ---- the phone's own voice: no first tap needed ---- */
const voice = (() => { let on = false, next = null, turn = 0;
  async function run(t) { const me = ++turn; on = true; try { await TextToSpeech.speak({ text: t, lang: 'en-GB', rate: 1.0, pitch: 1.0, volume: 1.0, category: 'playback' }); } catch { try { await TextToSpeech.speak({ text: t, lang: 'en-US' }); } catch {} } if (me !== turn) return; on = false; const n = next; next = null; if (n && Date.now() - n.at < 15000) run(n.t); }
  return { subs: new Set(), ready: () => true, tap() {}, async say(t, now) { if (!t) return; if (on && !now) { next = { t, at: Date.now() }; return; } if (on) { next = null; turn++; await quiet(TextToSpeech.stop()); } run(t); }, stop() { next = null; turn++; on = false; quiet(TextToSpeech.stop()); } }; })();

/* ---- messages when Dropin is not on the screen ---- */
let nid = 1, asked = false, away = document.hidden;
async function notify(title, body) { if (!away) return; try { await LocalNotifications.schedule({ notifications: [{ id: nid++ % 1e6 + 1, title, body: body || '', channelId: 'dropin', schedule: { at: new Date(Date.now() + 200), allowWhileIdle: true } }] }); } catch {} }
async function askNotices() { if (asked) return; asked = true; try { if (!ios) await LocalNotifications.createChannel({ id: 'dropin', name: 'Trips and requests', importance: 5, vibration: true }); if ((await LocalNotifications.checkPermissions()).display !== 'granted') await LocalNotifications.requestPermissions(); } catch {} }
LocalNotifications.addListener('localNotificationActionPerformed', () => {});

/* ---- small things the web page expects from a browser ---- */
if (!navigator.share) navigator.share = d => Share.share({ title: d.title, text: d.text, url: d.url });
Object.defineProperty(navigator, 'wakeLock', { configurable: true, value: { request: async () => { await KeepAwake.keepAwake(); return { release: () => quiet(KeepAwake.allowSleep()) }; } } });
/* With the screen off Android slows the page's own network, so the driver's position goes through the phone's network instead */
const webFetch = window.fetch.bind(window);
window.fetch = async (u, o = {}) => { const url = typeof u === 'string' ? u : u.url;
  if (ios || !away || !driver() || o.method !== 'POST' || !/\/rest\/v1\/rpc\//.test(url)) return webFetch(u, o);
  const r = await CapacitorHttp.post({ url, headers: { ...o.headers }, data: JSON.parse(o.body || '{}'), connectTimeout: 15000, readTimeout: 15000 });
  return new Response(typeof r.data === 'string' ? r.data : JSON.stringify(r.data), { status: r.status, headers: { 'Content-Type': 'application/json' } }); };

/* ---- app life ---- */
let left = 0;
App.addListener('appStateChange', ({ isActive }) => { away = !isActive; if (away) left = Date.now(); else if (!BUNDLED && Date.now() - left > 6e5) fresh(); });
/* Light app, back after ten minutes or more: if the website has a newer version, load it. Never during a trip, while a driver is online, or with a window open. */
async function fresh() { try { const now = (document.querySelector('script[src*="core.js?v="]') || {}).src, t = await (await webFetch(location.pathname + '?t=' + Date.now(), { cache: 'no-store' })).text(), v = (t.match(/core\.js\?v=(\w+)/) || [])[1]; if (v && now && !now.endsWith('v=' + v) && !document.querySelector('dialog[open]') && !(driver() && watches.size) && !location.hash) location.reload(); } catch {} }
App.addListener('backButton', () => { const d = [...document.querySelectorAll('dialog[open]')].pop(); if (d) return void d.dispatchEvent(new Event('cancel', { cancelable: true })) || (d.open && !d._c && d.close());
  const b = document.querySelector('.over [aria-label="Back"]:not([hidden])'); if (b) return b.click();
  if (driver()) return void location.assign(home); if (location.hash) { if (BUNDLED) return void location.assign('/'); history.replaceState(null, '', home); return void location.reload(); } App.minimizeApp(); });
/* clock and battery icons stay readable: light on the dark look, dark on the light look. Phones with an older web engine (before 140) keep a dark strip */
const strip = !ios && +(navigator.userAgent.match(/Chrome\/(\d+)/) || [])[1] < 140;
const bars = () => quiet(SystemBars.setStyle({ style: strip || !document.documentElement.classList.contains('light') ? 'DARK' : 'LIGHT' }));
new MutationObserver(bars).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] }); bars();
const SITE = 'https://atmaxstudios.com/delivery/', SCHEME = 'com.atmaxstudios.dropin://';
async function opened(url) { if (!url) return;
  if (url.startsWith(SCHEME + 'auth')) { quiet(Browser.close()); let page = ''; try { page = localStorage.getItem('dropin.page'); localStorage.removeItem('dropin.page'); } catch {} const q = new URL(url.replace(SCHEME, 'https://x/')), code = q.searchParams.get('code'); if (!code) { location.hash = '#error=cancelled'; return location.reload(); }
    try { const { error } = await (await window.dropinAuth()).auth.exchangeCodeForSession(code); if (error) throw error; if (page === 'rider' && !driver()) return location.assign(riderPage + '#access_token=app'); location.hash = '#access_token=app'; } catch { location.hash = '#error=signin'; } return location.reload(); }
  const m = url.match(/#([st]=\w{32})$/); if (m) { location.assign(home + '#' + m[1]); if (!BUNDLED && !driver()) location.reload(); } }
App.addListener('appUrlOpen', e => opened(e.url));
document.addEventListener('DOMContentLoaded', () => { setTimeout(() => quiet(SplashScreen.hide()), 350); document.addEventListener('click', askNotices, { once: true, capture: true }); });

/* Google sends people to SITE + 'app/', a small page that opens SCHEME + 'auth' with the one-time code. The code is useless without the key kept on this phone (PKCE). */
/* iPhone: Apple asks for "Sign in with Apple" next to Google, so version 1 uses email there */
window.DropinNative = { platform: Capacitor.getPlatform(), ready: READY, google: !ios, site: SITE, scheme: SCHEME, open: url => { try { localStorage.setItem('dropin.page', driver() ? 'rider' : 'home'); } catch {} return Browser.open({ url }); }, voice, notify };
