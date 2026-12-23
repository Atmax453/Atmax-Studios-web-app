"use strict";
/* ---------- rider ---------- */
async function ride(token){
  const key="ride."+token.slice(0,12), S=Object.assign({on:false,q:[],data:null},store.get(key,{})), box=inbox(), keep=()=>store.set(key,S);
  let data=S.data, pos=null, line=null, sig="", map=null, msg=null, off=false, talk=null, first=true, follow=true, sending=false, busyAct=false;
  const host=el("div",{class:"map"}), panel=el("div",{class:"panel"});
  $("#app").replaceChildren(el("div",{class:"shell"},el("div",{class:"mapbox",style:"flex-basis:36dvh"},host,el("div",{class:"mapbtns"},el("button",{type:"button",onclick:()=>{ first=true; follow=true; marks(); }},"Show route"))),panel)); panel.append(el("div",{class:"body"},el("p",{class:"hint"},"Loading your run…")));
  const open=()=>data.stops.filter(s=>!["done","failed"].includes(s.status)), cur=()=>data&&(data.stops.find(s=>s.status==="arrived")||data.stops.find(s=>s.status==="next")||open()[0]);
  const say=(t,c,...x)=>{ msg=t?el("div",{class:"msg stack "+(c||""),role:"status"},el("span",{},t),...x):null; sig=""; draw(); };
  const here=()=>pos&&Date.now()-pos.t<60000?{lat:pos.lat,lng:pos.lng,acc:pos.acc}:{};
  /* with no signal, the action is kept and sent later with the time it happened */
  async function act(stop,name,d={}){ const a={...d,...(d.lat==null&&name!=="say"?here():{})};
    if(S.q.length&&name!=="say") { queue(stop,name,a); return {queued:true}; }
    try{ return await rpc("dl_rider_act",{token,stop:stop.id,act:name,d:a}); }catch(e){ if(!e.offline||name==="say"||name==="movepin") throw e; queue(stop,name,a); return {queued:true}; } }
  function queue(stop,name,a){ stop=data.stops.find(x=>x.id===stop.id)||stop; S.q.push({stop:stop.id,act:name,d:{...a,offline:clock(Date.now())}}); if(name==="done"||name==="failed"){ stop.status=name; const n=open(); if(n[0]&&!n.some(x=>x.status!=="waiting")) n[0].status="next"; } if(name==="next"){ data.stops.forEach(x=>{ if(["next","arrived"].includes(x.status)) x.status="waiting"; }); stop.status="next"; } if(name==="arrived") stop.status="arrived"; S.data=data; keep(); }
  async function flush(){ if(sending) return; sending=true; try{ while(S.q.length){ const a=S.q[0]; try{ await rpc("dl_rider_act",{token,...a}); }catch(e){ if(e.offline) break; } S.q.shift(); keep(); } }finally{ sending=false; } }
  const did=async(stop,name,d)=>{ if(busyAct) return null; busyAct=true; try{ const r=await act(stop,name,d); if(!r.queued) await P.now(); return r; }catch(e){ say(e.message,"bad"); return null; }finally{ busyAct=false; } };
  const nav=s=>"https://www.google.com/maps/dir/?api=1&destination="+s.lat+"%2C"+s.lng+"&travelmode="+(data.vehicle==="bike"?"two-wheeler":"driving")+"&dir_action=navigate";

  /* position: watched while the page is open */
  let watch=null, lock=null; const awake=async()=>{ try{ if(S.on&&!document.hidden&&navigator.wakeLock) lock=await navigator.wakeLock.request("screen"); }catch{} };
  document.addEventListener("visibilitychange",awake);
  function start(){ S.on=true; keep(); awake(); if(watch!=null||!navigator.geolocation) return; watch=navigator.geolocation.watchPosition(p=>{ pos={lat:round6(p.coords.latitude),lng:round6(p.coords.longitude),acc:Math.round(p.coords.accuracy),t:Date.now()}; map&&map.me(pos); road(); draw(); },e=>{ if(e.code===1){ S.on=false; keep(); navigator.geolocation.clearWatch(watch); watch=null; say("Location is blocked. Allow it for this page in your browser settings, then tap Start again.","bad"); } },{enableHighAccuracy:true,maximumAge:5000}); }
  /* the road from here to the next stop, worked out again when the rider leaves it */
  let asking=false; const offRoad=()=>{ if(!line) return true; let b=Infinity; for(const p of line.path) b=Math.min(b,metres(p,pos)); return b>150; };
  async function road(){ const s=cur(); if(!s||!pos||pos.acc>150||asking) return; if(line&&line.id===s.id&&line.lat===s.lat&&line.lng===s.lng&&Date.now()-line.t<(offRoad()?20000:180000)) return; if(metres(pos,s)<60){ line=null; return; }
    asking=true; try{ const r=await drive([pos,s],Date.now(),data.vehicle); line={id:s.id,lat:s.lat,lng:s.lng,path:r.path,s:r.legs[0].s,m:r.legs[0].m,d:Math.max(1,metres(pos,s)),t:Date.now()}; marks(); draw(); }catch{ line=line||null; } asking=false; }
  const left=()=>{ const s=cur(); if(!pos||!s) return null; const d=metres(pos,s); if(!line||line.id!==s.id) return {m:d,s:null}; const f=Math.min(1.5,d/line.d); return {m:line.m*f,s:line.s*f}; };
  function marks(){ if(!map||!data) return; const c=cur(); map.marks(data.stops.map(s=>({lat:s.lat,lng:s.lng,label:s.seq,kind:s.status==="done"||s.status==="failed"?s.status:s===c?"start":"",title:s.name}))); map.line(line&&c&&line.id===c.id?line.path:null,[]); if(first){ map.fit(pos&&c?[pos,c]:data.stops); first=false; } }

  const arrive=s=>{ if(!pos||Date.now()-pos.t>60000) return say("Your phone has not found your position yet. Wait a moment in the open, then try again."); const p={lat:pos.lat,lng:pos.lng,acc:pos.acc};
    did(s,"arrived",p).then(r=>{ if(!r) return; if(r.ok===false) say("You are "+fmtD(r.far)+" from the pin, so this is not marked as arrived.","",el("button",{type:"button",onclick:()=>did(s,"movepin",p).then(x=>x&&say("Pin moved to where you are. The customer and the office can see this.","ok"))},"I am at the gate. The pin is wrong")); else say(""); }); };
  const deliver=s=>{ const code=el("input",{class:"codein",inputMode:"numeric",maxLength:4,autocomplete:"off","aria-label":"Customer's code"}), m=el("div",{"aria-live":"polite"}), why=el("input",{placeholder:"Left with the security man"});
    const go=async b=>{ const r=await act(s,"done",b).catch(e=>{ m.replaceChildren(el("p",{class:"msg bad"},e.message)); return null; }); if(!r) return; if(r.wrong) return m.replaceChildren(el("p",{class:"msg bad"},"Wrong code. "+r.left+(r.left===1?" try":" tries")+" left.")); d.close(); line=null; msg=null; sig=""; first=true; if(!r.queued) await P.now(); draw(); marks(); road(); };
    const d=openDialog("Hand over",el("div",{class:"db stack"},+s.cash>0&&el("p",{class:"collect"},"Collect GH₵"+(+s.cash).toFixed(2)+" first"),el("p",{},"Ask the customer for the 4-digit code on their tracking page."),code,m,el("button",{class:"primary",type:"button",onclick:()=>/^\d{4}$/.test(code.value)?go({code:code.value}):m.replaceChildren(el("p",{class:"msg"},"Type all 4 digits."))},"Confirm delivery"),
      el("details",{},el("summary",{},"The customer has no code"),el("div",{class:"stack",style:"padding-top:10px"},el("p",{class:"hint"},"The office and the customer will see that no code was given."),el("label",{},"Who took the package?",why),el("button",{type:"button",onclick:()=>why.value.trim()?go({body:why.value.trim()}):m.replaceChildren(el("p",{class:"msg"},"Write who took the package."))},"Deliver without code"))))); code.focus(); };
  const pickReason=(title,list,fn)=>{ const d=openDialog(title,el("div",{class:"db stack"},list.map(r=>el("button",{type:"button",onclick:()=>{ d.close(); fn(r); }},r)))); };
  const fail=s=>pickReason("Why was it not delivered?",["No answer","Wrong location","Customer refused","Customer changed the time","Package problem"],async r=>{ if(await did(s,"failed",{body:r})){ line=null; first=true; say(""); marks(); road(); } });
  const problem=s=>pickReason("Report a problem",["Customer will not pay","Customer says something is wrong","I had an accident or breakdown","I do not feel safe here"],async r=>{ if(await did(s,"problem",{body:r})) say("Reported. The office can see this chat and your record.","ok"); });
  const unread=s=>box.of(s.id).filter(m=>m.k==="msg"&&m.w!=="rider"&&m.id>Math.max(s.seen_rider||0,S["r"+s.id]||0)).length;
  function chat(s){ const v=chatView({me:"rider",quick:["I am at your gate","I am 5 minutes away","Please come outside","I am running late","Please call me"],send:async t=>{ await act(s,"say",{body:t}); await P.now(); }});
    const d=openDialog(s.name||"Stop "+s.seq,el("div",{class:"db"},v.node),"","talk"); talk={s,v}; d.addEventListener("close",()=>{ talk=null; sig=""; draw(); }); read(); }
  function read(){ if(!talk) return; const l=box.of(talk.s.id), last=l.length?l[l.length-1].id:0; talk.v.set(l); if(last>(S["r"+talk.s.id]||0)){ S["r"+talk.s.id]=last; keep(); rpc("dl_rider_act",{token,stop:talk.s.id,act:"seen",d:{id:last}}).catch(()=>{}); } }
  let mapBox=null; const saidKeep=t=>say(t,"ok");
  function draw(){ if(!data) return; const s=cur(), L0=left(), n=data.stops.filter(x=>["done","failed"].includes(x.status)).length;
    const dist=L0?(L0.m<80?"You are close to the pin":fmtD(L0.m)+(L0.s!=null?", about "+fmtT(Math.max(60,L0.s)):" in a straight line")):"";
    const k=JSON.stringify([data.stops,dist,S.on,off,S.q.length,!!pos,data.stops.map(unread),msg?msg.textContent:""]); if(k===sig) return; sig=k; const at=panel.scrollTop;
    const talkBtn=x=>el("button",{type:"button",onclick:()=>chat(x)},"Chat",unread(x)>0&&el("span",{class:"badge"},String(unread(x))));
    const rest=open().filter(x=>x!==s);
    panel.replaceChildren(el("div",{class:"body stack",style:"align-content:start"},
      el("div",{class:"row",style:"justify-content:space-between"},el("h1",{},data.biz||"Your run"),el("span",{class:"num"},n+" of "+data.stops.length+" done")),
      (off||S.q.length>0)&&el("p",{class:"msg"},"No signal. "+(S.q.length?S.q.length+(S.q.length===1?" update is":" updates are")+" saved and will be sent when you are back online.":"Keep going. Your updates will be saved.")),
      !S.on&&s?el("div",{class:"stack"},el("h2",{style:"font-size:23px"},vehicleIcon(data.vehicle),data.stops.length+(data.stops.length===1?" stop":" stops")+", by "+(data.vehicle==="car"?"car":"motorbike")),el("p",{},"Your office sees your position while this page is open. A customer sees it only when you are on the way to them."),msg,el("button",{class:"primary",type:"button",onclick:()=>{ msg=null; start(); act(s,"next").catch(()=>{}).then(()=>P.now()); sig=""; draw(); }},"Start"))
      :s?el("div",{class:"next"},el("div",{},el("div",{class:"hint num"},"Stop "+s.seq+", expected "+clock(s.eta_from)+" to "+clock(s.eta_to)+(s.due?", deadline "+s.due:"")),el("h2",{},s.name||"Stop "+s.seq),dist&&s.status!=="arrived"&&el("div",{class:"dist num"},dist)),
        s.landmark&&el("p",{class:"lm"},s.landmark), s.note&&el("p",{},s.note), s.ghpost&&el("p",{class:"hint"},"GhanaPostGPS "+s.ghpost), +s.cash>0&&el("p",{class:"collect num"},"Collect GH₵"+(+s.cash).toFixed(2)),
        s.gap>40&&s.status!=="arrived"&&el("p",{class:"msg"},"The map has no road for the last "+fmtD(s.gap)+". Message or call when you are close."), msg,
        s.status==="arrived"?el("button",{class:"primary",type:"button",onclick:()=>deliver(s)},"Hand over package"):el("button",{class:"primary",type:"button",onclick:()=>arrive(s)},"I have arrived"),
        el("div",{class:"row fill"},talkBtn(s),s.phone&&el("a",{class:"btn",href:"tel:+"+s.phone},"Call")),
        s.status!=="arrived"&&el("a",{class:"btn",href:nav(s),target:"_blank"},"Voice directions in Google Maps"),
        el("div",{class:"row fill"},el("button",{class:"quiet danger",type:"button",onclick:()=>fail(s)},"Could not deliver"),el("button",{class:"quiet",type:"button",onclick:()=>problem(s)},"Report a problem")))
      :el("div",{class:"stack"},el("h2",{style:"font-size:23px"},"All stops finished"),msg,el("p",{class:"collect num"},"Hand over GH₵"+data.stops.filter(x=>x.status==="done").reduce((a,x)=>a+ +x.cash,0).toFixed(2)),el("div",{class:"list"},data.stops.map(x=>el("div",{class:"row"},el("span",{style:"flex:1"},(x.name||"Stop "+x.seq)+": "+(x.status==="done"?"delivered":"not delivered")),talkBtn(x))))),
      rest.length>0&&S.on&&el("div",{},el("h2",{style:"margin:8px 0 12px"},"After that"),el("ol",{class:"stops"},rest.map(x=>el("li",{},el("div",{class:"post"},String(x.seq)),el("div",{},el("b",{},x.name||"Stop "+x.seq,unread(x)>0&&el("span",{class:"badge"},String(unread(x)))),el("div",{class:"sub num"},clock(x.eta_from)+" to "+clock(x.eta_to)),x.landmark&&el("div",{class:"sub"},x.landmark),el("div",{class:"row",style:"margin-top:8px"},el("button",{class:"quiet",type:"button",onclick:()=>chat(x)},"Chat"),el("button",{class:"quiet",type:"button",onclick:async()=>{ if(await did(x,"next")){ line=null; first=true; say(""); marks(); road(); } }},"Go here next"))),el("div"))))),
      !saved&&(mapBox=mapBox||areaBox()), el("button",{class:"quiet",type:"button",onclick:()=>keepLink("rider",token,saidKeep)},"Save to my account")));
    panel.scrollTop=at; }
  const P=poll(async()=>{ try{ await flush(); const L0=left(), j=await rpc("dl_rider",{token,since:box.since(),pos:S.on&&pos&&Date.now()-pos.t<60000?{lat:pos.lat,lng:pos.lng,acc:pos.acc,...(L0&&L0.s!=null?{eta:Math.round(L0.s)}:{})}:null});
      if(!j){ $("#app").replaceChildren(el("main",{class:"home"},el("h1",{},"This link does not work"),el("p",{},"Ask your office to send the run again."))); P.end(); return; }
      const had=!!S.live; S.live=1; off=false; if(!S.q.length) data=j; S.data=data; keep(); const fresh=box.add(j.msgs); if(had&&fresh.some(m=>m.w!=="rider"&&m.k==="msg")) ping();
    }catch(e){ off=true; if(!data){ panel.replaceChildren(el("div",{class:"body"},el("p",{class:"msg bad"},e.message))); return; } }
    if(data&&data.ended&&watch!=null){ navigator.geolocation.clearWatch(watch); watch=null; try{ lock&&lock.release(); }catch{} }
    marks(); draw(); read(); },6000);
  await savedReady; if(S.on&&!(data&&data.ended)) start(); map=await makeMap(host,{center:data&&cur()||null}); first=true; marks(); draw();
}
(function boot(){ const t=location.hash.match(/^#t=(\w{32})$/); if(t) return ride(t[1]);
  savedHome("rider","Your runs","Open the run link your office sent you. With an account, your runs are kept in one place."); })();
