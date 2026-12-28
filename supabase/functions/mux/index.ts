// YAABA private films (Supabase Edge Function named "mux").
// Viewers: action "pass" gives a 6 hour link, only after get_video() says this person may watch.
// Admins: upload, check, test, switch a film to Mux and back.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.4";
import { createPrivateKey, sign } from "node:crypto";
import { Buffer } from "node:buffer";

const E = (k: string) => (Deno.env.get(k) || "").trim();
const TID = E("MUX_TOKEN_ID"), TSEC = E("MUX_TOKEN_SECRET"), KID = E("MUX_SIGNING_KEY_ID"), PK = E("MUX_SIGNING_PRIVATE_KEY");
const SB = Deno.env.get("SUPABASE_URL")!;
const db = createClient(SB, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const SITE = "https://atmaxstudios.com";
const HOURS = 6;

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (o: unknown, s = 200) =>
  new Response(JSON.stringify(o), { status: s, headers: { ...cors, "content-type": "application/json", "cache-control": "no-store" } });

async function mux(method: string, path: string, body?: unknown) {
  const r = await fetch("https://api.mux.com" + path, {
    method,
    headers: { Authorization: "Basic " + btoa(TID + ":" + TSEC), "content-type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const d = r.status === 204 ? {} : await r.json().catch(() => ({}));
  if (!r.ok) {
    console.error("mux", method, path.split("/").slice(0, 4).join("/"), r.status, JSON.stringify(d?.error || {}));
    // plain words only: dashboard staff do not need to know which service is behind this. Details are in the function log.
    const why = JSON.stringify(d?.error || {});
    const m = r.status === 401 || r.status === 403 ? "The upload service is not connected. Tell the YAABA owner."
      : /limit|plan|exceed|quota/i.test(why) ? "There is no space left for protected uploads. Tell the YAABA owner."
      : "The upload service had a problem. Try again in a few minutes.";
    throw Object.assign(new Error(m), { status: r.status, shown: true });
  }
  return d.data ?? d;
}

function key() {
  // Mux shows the private key as base64 of a PEM file. A pasted PEM works too.
  const pem = PK.includes("BEGIN") ? PK.replace(/\\n/g, "\n") : Buffer.from(PK.replace(/\s+/g, ""), "base64").toString("utf8");
  return createPrivateKey(pem);
}
const b64 = (x: unknown) => Buffer.from(JSON.stringify(x)).toString("base64url");
function pass(playback: string) {
  const exp = Math.floor(Date.now() / 1000) + HOURS * 3600;
  const h = b64({ alg: "RS256", typ: "JWT", kid: KID }) + "." + b64({ sub: playback, aud: "v", exp, kid: KID });
  const t = h + "." + sign("RSA-SHA256", Buffer.from(h), key()).toString("base64url");
  return { ok: true, url: `https://stream.mux.com/${playback}.m3u8?token=${t}`, exp };
}

const COLS = "title_id,video_url,mux_upload,mux_asset,mux_playback,mux_status,mux_seconds,old_url";
const view = (f: any) => ({
  ok: true,
  state: !f ? "none" : f.mux_status || "none",
  live: !!(f?.mux_playback && f.video_url === "mux:" + f.mux_playback),
  seconds: f?.mux_seconds ?? null,
  can_go_back: !!f?.old_url,
  link: f?.video_url ?? null,
});

async function refresh(f: any) {
  if (!f || !f.mux_upload && !f.mux_asset || f.mux_status === "ready") return f;
  const up: Record<string, unknown> = {};
  let asset = f.mux_asset;
  if (!asset) {
    const u = await mux("GET", "/video/v1/uploads/" + f.mux_upload);
    if (u.asset_id) up.mux_asset = asset = u.asset_id;
    else if (["errored", "cancelled", "timed_out"].includes(u.status)) up.mux_status = "failed";
  }
  if (asset) {
    const a = await mux("GET", "/video/v1/assets/" + asset);
    const p = (a.playback_ids || []).find((x: any) => x.policy === "signed");
    if (a.status === "errored") up.mux_status = "failed";
    else if (a.status === "ready" && p) Object.assign(up, { mux_status: "ready", mux_playback: p.id, mux_seconds: Math.round(a.duration || 0) || null });
    else up.mux_status = "processing";
  }
  if (Object.keys(up).length) {
    const { error } = await db.from("film_files").update(up).eq("title_id", f.title_id);
    if (error) throw error;
  }
  return { ...f, ...up };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const body = await req.json().catch(() => ({}));
    const auth = req.headers.get("authorization") || "", jwt = auth.replace(/^Bearer /i, "");
    const user = jwt ? (await db.auth.getUser(jwt)).data?.user : null;
    if (!user) return json({ error: "Please sign in again." }, 401);
    if (!TID || !TSEC || !KID || !PK) return json({ error: "The upload service is not connected. Tell the YAABA owner." }, 503);
    const id = Number(body.title_id);
    if (!Number.isInteger(id) || id <= 0) return json({ error: "Which film?" }, 400);

    if (body.action === "pass" && !body.test) {
      // Ask the database as the viewer, so the price, the expiry date and the release date all count.
      const me = createClient(SB, Deno.env.get("SUPABASE_ANON_KEY")!, { global: { headers: { Authorization: "Bearer " + jwt } }, auth: { persistSession: false } });
      const { data: v, error } = await me.rpc("get_video", { p_title: id });
      if (error) throw error;
      if (!v?.ok) return json({ ok: false, reason: v?.reason || "none" });
      if (!/^mux:[\w-]+$/.test(v.url || "")) return json({ error: "This film has no protected upload." }, 400);
      return json(pass(v.url.slice(4)));
    }

    const { data: pr } = await db.from("profiles").select("role").eq("id", user.id).maybeSingle();
    if (pr?.role !== "admin") return json({ error: "Admins only." }, 403);
    const { data: t } = await db.from("titles").select("id,title").eq("id", id).maybeSingle();
    if (!t) return json({ error: "Save the film first." }, 400);
    let { data: f, error: fe } = await db.from("film_files").select(COLS).eq("title_id", id).maybeSingle();
    if (fe) throw fe;

    if (body.action === "pass") {
      if (!f?.mux_playback) return json({ error: "The protected upload is not ready yet." }, 400);
      return json(pass(f.mux_playback));
    }
    if (body.action === "status") return json(view(await refresh(f)));

    if (body.action === "upload") {
      if (f?.mux_asset) return json({ error: "This film already has a protected upload. Delete it first." }, 400);
      if (f?.mux_upload) {
        f = await refresh(f);
        if (f.mux_asset) return json({ error: "The last upload did arrive. Close this and open the film again." }, 400);
        await mux("PUT", "/video/v1/uploads/" + f.mux_upload + "/cancel").catch(() => {});
      }
      const u = await mux("POST", "/video/v1/uploads", {
        cors_origin: SITE, timeout: 172800,
        new_asset_settings: { playback_policies: ["signed"], video_quality: "basic", passthrough: "yaaba-film-" + id, meta: { title: String(t.title).slice(0, 200) } },
      });
      const { error } = await db.from("film_files").upsert({ title_id: id, mux_upload: u.id, mux_asset: null, mux_playback: null, mux_status: "uploading", mux_seconds: null }, { onConflict: "title_id" });
      if (error) throw error;
      return json({ ok: true, url: u.url });
    }

    if (body.action === "live") {
      f = await refresh(f);
      if (!f?.mux_playback || f.mux_status !== "ready") return json({ error: "The protected upload is not ready yet." }, 400);
      const link = "mux:" + f.mux_playback;
      if (f.video_url !== link) {
        const { error } = await db.from("film_files").update({ video_url: link, old_url: f.video_url }).eq("title_id", id);
        if (error) throw error;
        if (f.mux_seconds) await db.from("titles").update({ runtime: f.mux_seconds }).eq("id", id);
        f = { ...f, old_url: f.video_url, video_url: link };
      }
      return json(view(f));
    }
    if (body.action === "back") {
      if (!f?.old_url) return json({ error: "There is no earlier link to go back to." }, 400);
      const { error } = await db.from("film_files").update({ video_url: f.old_url, old_url: null }).eq("title_id", id);
      if (error) throw error;
      return json(view({ ...f, video_url: f.old_url, old_url: null }));
    }
    if (body.action === "remove") {
      if (!f) return json(view(f));
      if (view(f).live) return json({ error: "Viewers are watching this upload. Go back to the old link first." }, 400);
      if (f.mux_asset) await mux("DELETE", "/video/v1/assets/" + f.mux_asset).catch((e) => { if (e.status !== 404) throw e; });
      else if (f.mux_upload) await mux("PUT", "/video/v1/uploads/" + f.mux_upload + "/cancel").catch(() => {});
      const c = { mux_upload: null, mux_asset: null, mux_playback: null, mux_status: null, mux_seconds: null };
      const { error } = await db.from("film_files").update(c).eq("title_id", id);
      if (error) throw error;
      return json(view({ ...f, ...c }));
    }
    return json({ error: "Unknown action." }, 400);
  } catch (e) {
    console.error(e);
    return json({ error: (e as any)?.shown ? (e as Error).message : "Something went wrong. Try again." }, 500);
  }
});
