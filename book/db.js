/* The bridge between the booking site and the Supabase database. It does nothing in practice mode (see config.js).
   All prices, dates and permissions are checked again inside the database, so this file is about convenience, not security. */
if(self.ATMAX_DB?.live){(()=>{
const{url,key}=ATMAX_DB,staff=!!document.getElementById("a-home"),ED=self.name==="atmax-edit",J=JSON.stringify,cp=x=>JSON.parse(J(x)),NET="We could not connect. Check your internet, then try again.";
const canon=x=>x&&typeof x==="object"?Array.isArray(x)?x.map(canon):Object.fromEntries(Object.keys(x).filter(k=>x[k]!=null&&k!=="_v").sort().map(k=>[k,canon(x[k])])):x,same=(a,b)=>J(canon(a))===J(canon(b));
const typing=()=>/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)||!!document.querySelector("dialog[open]");
document.documentElement.classList.add("livedb");
/* visitors call the database with plain requests; only the dashboard needs a signed-in connection */
let sb=null;
const ask=async(fn,args={})=>{if(sb){const{data,error,status}=await sb.rpc(fn,args);if(error)throw Object.assign(new Error(error.message),{status});return data}
const c=new AbortController(),t=setTimeout(()=>c.abort(),25000);try{const r=await fetch(`${url}/rest/v1/rpc/${fn}`,{method:"POST",headers:{apikey:key,"Content-Type":"application/json"},body:J(args),signal:c.signal});if(!r.ok)throw Object.assign(new Error("db"),{status:r.status});return await r.json()}finally{clearTimeout(t)}};
const PRIV=["momo","momoName","teamP","teamV"],PARTS=["pk","places","kinds","ops","rule","txt"];
const putSet=(pub,priv)=>{DB.set={...pub.set,...priv};PARTS.forEach(k=>pub[k]&&(DB[k]=pub[k]))};
const content=(c,vers)=>{if(typeof CMS==="undefined")return;const was=CMS.get(CMS.KL),d=CMS.get(CMS.KD),dirty=ED&&d&&J(CMS.fix(d))!==J(CMS.fix(was));CMS.put(CMS.KL,c||null);if(vers)CMS.put(CMS.KH,vers);if(!dirty){if(ED)CMS.put(CMS.KD,null);CMS.set(c)}};
const L=self.LIVE={client:!staff,ok:false,on:()=>{},photo:(id,big)=>`${url}/storage/v1/object/public/booking-photos/${id}-${big?"l":"s"}.jpg`};

/* ================= visitors ================= */
if(!staff){
const KS="atmax_booking_tab";let base="",chain=Promise.resolve(),busy=0;
const days=async()=>{DB.cap=await ask("bk_full_days")},own=r=>{const b=r.booking;Object.assign(DB.set,{momo:r.pay?.momo||"",momoName:r.pay?.momoName||""});DB.bk=[b];base=J(b);return b};
L.open=async()=>{const w=document.getElementById("wz");
 document.querySelectorAll('a[href="#admin"]').forEach(a=>a.remove());
 try{if(ED){sb=parent.LIVE?.sb||null}const[p,f]=await Promise.all([ask("bk_public"),ask("bk_full_days")]);if(!p?.settings)throw new Error("empty");putSet(p.settings,{teamP:1,teamV:1,momo:"",momoName:""});DB.cap=f||{};DB.bk=[];
  let vers=null;if(ED&&sb){const{data}=await sb.from("bk_site_versions").select("data,at").eq("key","content").order("id",{ascending:false}).limit(8);vers=(data||[]).map(v=>({at:v.at,c:v.data}))}
  content(p.content,vers);L.ok=true;return true}
 catch(e){console.warn(e);if(w){w.innerHTML=`<div class="dbx"><h2>Booking did not load</h2><p>${NET}</p><button type="button" class="btn" id="dbr">Try again</button><p>You can also <a href="https://wa.me/233545031981" target="_blank" rel="noopener">message us on WhatsApp</a>.</p></div>`;document.getElementById("dbr").onclick=()=>location.reload();document.getElementById("nx").hidden=true}return false}};
/* choices are kept in this tab, so a refresh does not lose them */
L.keep=o=>{try{ED||sessionStorage.setItem(KS,J(o))}catch{}};L.recall=()=>{try{return ED?null:JSON.parse(sessionStorage.getItem(KS))}catch{return null}};
L.look=async(ref,phone)=>{try{const r=await ask("bk_my",{r:ref,phone});return r.error?r:{booking:own(r)}}catch{return{error:NET}}};
let once="",sig="";
L.send=async p=>{const s=J(p);if(s!==sig){sig=s;once=crypto.randomUUID()}try{const r=await ask("bk_request",{p:{...p,once}});if(r.full)await days().catch(()=>{});if(r.error)return r;sig="";return{booking:own(r)}}catch{return{error:"We could not tell if your request arrived. Check your internet and tap Send request again. You will not be booked twice."}}};
/* works out what the client changed and sends only that */
const delta=b=>{const o=JSON.parse(base),c={},tr=x=>x.lines?.some(l=>l.tr);if(b.qt?.ok&&!o.qt?.ok)c.quote=b.qt.id;if(b.op!==o.op)c.op=b.op;if((b.opName||"")!==(o.opName||""))c.opName=b.opName;if((b.email||"")!==(o.email||""))c.email=b.email||"";if(tr(b)&&!tr(o))c.travel="yes";else if(b.travel!==o.travel)c.travel=b.travel;if(!same(b.meet,o.meet)||b.place!==o.place){const m=cp(b.meet||{});Object.values(m).forEach(x=>delete x.ed);c.meet=m;c.place=b.place}const p=b.pays.find(p=>!o.pays.some(q=>q.id===p.id));if(p)c.pay={amt:p.amt,code:p.code};return c};
L.save=()=>{const b=find(mine);if(ED||edM||!b||J(b)===base)return Promise.resolve(true);const c=delta(b);if(!Object.keys(c).length)return Promise.resolve(true);const ref=b.ref,ph=look.phone;base=J(b);busy++;
 return chain=chain.then(async()=>{let r;try{r=await ask("bk_my_change",{r:ref,phone:ph,change:c})}catch{r=await ask("bk_my",{r:ref,phone:ph}).catch(()=>null);r=r?.booking?{...r,error:"That may not have been saved. Check it below, then try again."}:{error:NET+" Your change was not saved.",keep:1}}
  busy--;if(mine===ref&&!busy){if(r.booking)own(r);else base="{}";if(!edM&&!(document.activeElement?.closest?.("#pf")))drawMy()}if(r.error)setTimeout(()=>toast(r.error),50);return!r.error})};
L.fresh=async()=>{if(!L.ok||ED||document.hidden||busy)return;try{const my=location.hash==="#my-booking";if(my&&mine&&!edM&&!typing()){const was=base,r=await ask("bk_my",{r:mine,phone:look.phone});if(r.booking&&!busy&&!edM&&!typing()&&!same(r.booking,JSON.parse(was))){own(r);drawMy()}}else if(!my)await days()}catch{}};
setInterval(L.fresh,60000);addEventListener("focus",L.fresh);addEventListener("pagehide",()=>L.snap&&L.keep(L.snap()));document.addEventListener("visibilitychange",()=>document.hidden&&L.snap&&L.keep(L.snap()));
/* the site editor sends its photos and words to the database when "Put live" is tapped */
L.publish=async c=>{if(!sb)return"Open the editor from the dashboard to put changes live.";try{const had=new Set(CMS.ids(CMS.fix(CMS.get(CMS.KL)))),ids=CMS.ids(c).filter(i=>!had.has(i));await CMS.load(ids);
 for(const i of ids){const v=CMS.IMG[i];if(!v)continue;for(const k of["l","s"]){const[h,d]=v[k].split(","),bin=atob(d),a=Uint8Array.from(bin,x=>x.charCodeAt(0)),{error}=await sb.storage.from("booking-photos").upload(`${i}-${k}.jpg`,new Blob([a],{type:h.match(/:(.*?);/)[1]}),{contentType:h.match(/:(.*?);/)[1],cacheControl:"31536000"});if(error&&!/exist|duplicate/i.test(error.message+(error.error||"")))throw error}}
 const r=await ask("bk_staff_site",{k:"content",d:c});return r?.error||""}catch(e){console.warn(e);return"It did not go live. Check your internet, then try again. Your changes are still here."}};
}

/* ================= the dashboard ================= */
if(staff){
let base={},ver={},parts={},pool=[],stamp="",run=null,again=false,fail=false,retry=0,ready;const wait=new Promise(r=>ready=r);
const el=h=>{const t=document.createElement("template");t.innerHTML=h.trim();return t.content.firstElementChild};
document.documentElement.classList.add("dblock");
const pub=()=>{const set={...DB.set};PRIV.forEach(k=>delete set[k]);return{set,...Object.fromEntries(PARTS.map(k=>[k,DB[k]])),terms0:TERMS.map(([h,t])=>[h,t])}},priv=()=>Object.fromEntries(PRIV.map(k=>[k,DB.set[k]]));
const now=()=>({set:J([pub(),priv()]),cap:J(DB.cap),cl:J(DB.cl)});
const take=r=>{putSet(r.settings,r.private);DB.cap=r.caps||{};DB.cl=r.clients||{};base={};ver={};DB.bk=(r.bookings||[]).map(b=>{ver[b.ref]=b._v;delete b._v;return b});DB.bk.forEach(b=>base[b.ref]=J(b));parts=now();L.me=r.me};
const one=(ref,b)=>{const i=DB.bk.findIndex(x=>x.ref===ref);if(b){if(i<0)DB.bk.push(b);else DB.bk[i]=b}else if(i>=0)DB.bk.splice(i,1)};
/* ---- saving: each change goes to the database on its own; if two people change one booking, the newer one is shown ---- */
const diffs=()=>{const n=now();return{bk:DB.bk.filter(b=>base[b.ref]!==J(b)).map(b=>b.ref),set:n.set!==parts.set,cap:n.cap!==parts.cap,cl:n.cl!==parts.cl}},dirty=()=>{const d=diffs();return d.bk.length||d.set||d.cap||d.cl};
const bar=t=>{let b=document.getElementById("syn");if(!b){b=el('<div id="syn" role="status" hidden></div>');document.body.append(b)}b.textContent=t;b.hidden=!t};
const say=(m,re)=>{if(re)draw();setTimeout(()=>toast(m),60)};
const flush=async()=>{const d=diffs();
 for(const ref of d.bk){const b=find(ref);if(!b)continue;const sent=J(b),r=await ask("bk_staff_save",{p:{...JSON.parse(sent),...(ver[ref]?{_v:ver[ref]}:{})}});
  if(r.conflict){const v=r.booking;ver[ref]=v._v;delete v._v;const twin=same(v,JSON.parse(sent));base[ref]=J(v);one(ref,v);if(!twin)say(`${ref} was changed by the client or your team a moment ago. The latest is shown now. Check it, then do that again.`,1)}
  else if(r.error){if(/sign in/.test(r.error))return gate();one(ref,base[ref]?JSON.parse(base[ref]):null);say(r.error,1)}
  else{ver[ref]=r._v;base[ref]=sent}}
 if(d.set){const s=now().set,[p,q]=JSON.parse(s),r=await ask("bk_staff_settings",{pub:p,priv:q});if(r.error){const[a,z]=JSON.parse(parts.set);putSet(a,z);say(r.error,1)}else parts.set=s}
 if(d.cap){const s=now().cap,a=JSON.parse(parts.cap),z=JSON.parse(s),c={};new Set([...Object.keys(a),...Object.keys(z)]).forEach(k=>{if(J(a[k])!==J(z[k]))c[k]=z[k]?{p:z[k].p,v:z[k].v}:null});const r=await ask("bk_staff_caps",{c});if(r.error)say(r.error);else parts.cap=s}
 if(d.cl){const s=now().cl,a=JSON.parse(parts.cl),z=JSON.parse(s);for(const k of new Set([...Object.keys(a),...Object.keys(z)]))if((a[k]?.note||"")!==(z[k]?.note||"")){const r=await ask("bk_staff_client",{k,n:z[k]?.note||""});if(r.error)say(r.error)}parts.cl=s}};
L.save=()=>{if(!L.ok)return Promise.resolve(false);if(run){again=true;return run}if(!dirty())return Promise.resolve(true);clearTimeout(retry);
 return run=(async()=>{try{do{again=false;await flush()}while((again||dirty())&&L.ok);fail=false;bar("");stamp=await ask("bk_staff_stamp").catch(()=>"");return true}catch(e){console.warn(e);fail=true;bar("Not saved yet. Keep this page open. We will try again when your internet is back.");retry=setTimeout(L.save,8000);return false}finally{run=null}})()};
addEventListener("online",()=>fail&&L.save());addEventListener("beforeunload",e=>{if(run||fail)e.preventDefault()});
/* undo puts back only what that one tap changed, never what someone else did since */
L.undo=was=>{const W=JSON.parse(was),R=W.bk.map(b=>[b.ref,J(b),J(find(b.ref)||null)]).filter(x=>x[1]!==x[2]),K=["set","cap","cl",...PARTS].map(k=>[k,J(W[k]),J(DB[k])]).filter(x=>x[1]!==x[2]);return()=>{if(R.some(x=>J(find(x[0])||null)!==x[2])||K.some(x=>J(DB[x[0]])!==x[2]))return toast("This has changed since, so it cannot be undone here.");R.forEach(x=>one(x[0],JSON.parse(x[1])));K.forEach(x=>DB[x[0]]=JSON.parse(x[1]));document.getElementById("toast").hidden=true;L.save();draw()}};
L.mail=async ref=>{await L.save();try{return await ask("bk_staff_mail",{r:ref})}catch{return{error:NET}}};
L.refs=async()=>{if(pool.length<2)try{const r=await ask("bk_staff_refs",{n:2});if(Array.isArray(r))pool.push(...r)}catch{}};L.ref=()=>pool.shift();
/* ---- new requests and payments show up by themselves ---- */
const look2=async()=>{if(!L.ok||run||fail||document.hidden||typing()||location.hash==="#site")return;try{const s=await ask("bk_staff_stamp");if(s===null)return gate();if(s===stamp||run||dirty())return;const r=await ask("bk_staff_load");if(r.error)return gate(r.error);if(run||dirty()||typing())return;const was=cp(DB);take(r);stamp=s;L.on(was)}catch{}};
setInterval(look2,30000);addEventListener("focus",look2);
/* ---- signing in ---- */
let G;const gate=(m="")=>{L.ok=false;document.documentElement.classList.add("dblock");G?.remove();G=el(`<main id="dbg"><div class="logo" role="img" aria-label="ATMAX STUDIOS"><b>ATMAX</b><span>STUD<i>ı</i>OS</span></div><h1>Booking dashboard</h1><form id="dbf"><p class="err" id="dbe" role="alert"></p><label>Email<input id="db-m" type="email" autocomplete="username" required></label><label>Password<input id="db-p" type="password" autocomplete="current-password" required></label><button class="btn">Sign in</button></form><button type="button" class="btn o" id="dbo">Sign in with Google</button><p class="soft">Use the same account as atmaxstudios.com. Only people on the booking team can open this page.</p></main>`);document.body.append(G);const e=G.querySelector("#dbe");e.textContent=m;
 G.querySelector("#dbf").addEventListener("submit",async v=>{v.preventDefault();const b=G.querySelector("#dbf .btn");b.disabled=true;e.textContent="";try{const{error}=await sb.auth.signInWithPassword({email:G.querySelector("#db-m").value.trim(),password:G.querySelector("#db-p").value});if(error)e.textContent=/invalid/i.test(error.message)?"That email or password is not right.":/confirm/i.test(error.message)?"Open the email we sent you and confirm your account first.":error.status?"You could not sign in. Wait a minute, then try again.":NET;else await enter()}catch{e.textContent=NET}b.disabled=false});
 G.querySelector("#dbo").onclick=()=>sb.auth.signInWithOAuth({provider:"google",options:{redirectTo:location.origin+location.pathname}});G.querySelector("#db-m").focus()};
const enter=async()=>{let r;try{r=await ask("bk_staff_load")}catch(e){return gate(e.status===401||e.status===403?"Please sign in again.":NET)}if(r.error)return gate("This account is not on the booking team. Ask the owner to add you, or sign in with another account.");take(r);stamp=await ask("bk_staff_stamp").catch(()=>"");G?.remove();G=null;L.ok=true;document.documentElement.classList.remove("dblock");if(ready){ready();ready=null}else draw();who()};
const out=async()=>{if(dirty())await L.save();await sb.auth.signOut({scope:"local"}).catch(()=>{});location.reload()};
const who=()=>{document.querySelectorAll(".dbw").forEach(x=>x.remove());const h=()=>{const x=el(`<div class="dbw"><p>Signed in as ${E(L.me.name||L.me.email)}${L.me.role==="owner"?", owner":""}</p><button type="button" class="lk">Sign out</button></div>`);x.querySelector("button").onclick=out;return x};document.querySelector("aside>p")?.remove();document.querySelector("aside").append(h());document.getElementById("a-more").append(h())};
L.open=async()=>{L.sb=sb=supabase.createClient(url,key);const{data}=await sb.auth.getSession().catch(()=>({data:{}}));if(data?.session)await enter();else gate();await wait};
/* ---- people on the team, and removing a client's details ---- */
L.team=async()=>{const x=document.getElementById("ppl");if(!x)return;if(L.me.role!=="owner"){x.innerHTML='<p>Only the owner can change the team.</p>';return}x.innerHTML='<p class="soft">Loading…</p>';let r;try{r=await ask("bk_team")}catch{r={error:NET}}if(!x.isConnected)return;if(r.error){x.innerHTML=`<p class="err">${E(r.error)}</p>`;return}
x.innerHTML=`<div class="rows">${r.map(p=>`<div class="tmr"><b>${E(p.name||p.email)}</b><span class="soft">${E(p.email)}. ${p.active?p.role==="owner"?"Owner":"Manager":"Removed"}</span>${p.active&&p.email!==L.me.email?`<button type="button" class="lk" data-off="${p.id}">Remove</button>`:""}</div>`).join("")}</div><h3 style="margin-top:26px">Add someone</h3><form id="tmf"><div class="g2"><label>Name<input id="tm-n" required></label><label>Email of their atmaxstudios.com account<input id="tm-m" type="email" required></label><label>What they can do<select id="tm-r"><option value="manager">Manager: bookings, payments and the site</option><option value="owner">Owner: everything, with prices, MoMo and the team</option></select></label></div><p class="err" id="tm-e" role="alert"></p><button class="btn">Add to the team</button></form>`;
x.onclick=async e=>{const b=e.target.closest("[data-off]");if(!b)return;if(!b.dataset.y){b.dataset.y=1;b.textContent="Tap again to remove";return}const q=await ask("bk_team_off",{who:b.dataset.off}).catch(()=>({error:NET}));toast(q.error||"Removed. They can no longer open the dashboard.");L.team()};
document.getElementById("tmf").onsubmit=async e=>{e.preventDefault();const v=i=>document.getElementById("tm-"+i).value,q=await ask("bk_team_add",{mail:v("m"),nm:v("n"),rl:v("r")}).catch(()=>({error:NET}));if(q.error)document.getElementById("tm-e").textContent=q.error;else{toast("Added. They can sign in now.");L.team()}}};
L.forget=async(btn,B)=>{if(!btn.dataset.y){btn.dataset.y=1;btn.textContent="Tap again. This cannot be undone.";return}for(const b of B){const r=await ask("bk_forget",{r:b.ref}).catch(()=>({error:NET}));if(r.error){toast(r.error);break}}const r=await ask("bk_staff_load").catch(()=>null);if(r&&!r.error){take(r);draw()}};
}
})()}
