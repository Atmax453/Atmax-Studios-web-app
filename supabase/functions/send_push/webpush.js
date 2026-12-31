// Web Push without libraries: RFC 8291 (encryption), RFC 8292 (sender identity)
const te = new TextEncoder();
export const b64 = (b) => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
export const un64 = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
const join = (...a) => {
  const o = new Uint8Array(a.reduce((n, x) => n + x.length, 0));
  let i = 0;
  for (const x of a) {
    o.set(x, i);
    i += x.length;
  }
  return o;
};
const hmac = async (k, d) => new Uint8Array(await crypto.subtle.sign("HMAC", await crypto.subtle.importKey("raw", k, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]), d));

export async function newKeys() {
  const k = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
  return { pub: b64(await crypto.subtle.exportKey("raw", k.publicKey)), jwk: await crypto.subtle.exportKey("jwk", k.privateKey) };
}

export async function seal(text, p256dh, auth) {
  const P = { name: "ECDH", namedCurve: "P-256" }, ua = un64(p256dh), me = await crypto.subtle.generateKey(P, true, ["deriveBits"]);
  const pub = new Uint8Array(await crypto.subtle.exportKey("raw", me.publicKey)), salt = crypto.getRandomValues(new Uint8Array(16));
  const z = new Uint8Array(await crypto.subtle.deriveBits({ name: "ECDH", public: await crypto.subtle.importKey("raw", ua, P, false, []) }, me.privateKey, 256));
  const ikm = await hmac(await hmac(un64(auth), z), join(te.encode("WebPush: info\0"), ua, pub, [1])), prk = await hmac(salt, ikm);
  const cek = (await hmac(prk, te.encode("Content-Encoding: aes128gcm\0\x01"))).slice(0, 16), iv = (await hmac(prk, te.encode("Content-Encoding: nonce\0\x01"))).slice(0, 12);
  const body = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await crypto.subtle.importKey("raw", cek, "AES-GCM", false, ["encrypt"]), join(te.encode(text), [2]));
  return join(salt, [0, 0, 16, 0, 65], pub, new Uint8Array(body));
}

export function ident(endpoint, keys, seen = {}) {
  const aud = new URL(endpoint).origin;
  return seen[aud] = seen[aud] || (async () => {
    const j = (o) => b64(te.encode(JSON.stringify(o)));
    const h = j({ typ: "JWT", alg: "ES256" }) + "." + j({ aud, exp: Math.floor(Date.now() / 1000) + 43200, sub: "https://atmaxstudios.com" });
    const k = await crypto.subtle.importKey("jwk", { ...keys.jwk, key_ops: ["sign"] }, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
    return "vapid t=" + h + "." + b64(await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, k, te.encode(h))) + ", k=" + keys.pub;
  })();
}

export async function send(r, keys, seen, go = fetch) {
  return go(r.e, {
    method: "POST",
    headers: { Authorization: await ident(r.e, keys, seen), "Content-Encoding": "aes128gcm", "Content-Type": "application/octet-stream", TTL: String(r.ttl), Urgency: r.high ? "high" : "normal" },
    body: await seal(JSON.stringify(r.m), r.k, r.a),
    redirect: "error",
    signal: AbortSignal.timeout(1e4)
  });
}
