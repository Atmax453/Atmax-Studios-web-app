"use strict";
/* ---------- customer screen: put the pin on your gate ---------- */
async function pinScreen(q){
  const biz=str(q.b,60), box=el("div",{class:"pickmap",style:"flex:1"}), info=el("p",{class:"hint","aria-live":"polite"},"Tap Use my location if you are at the delivery place now.");
  const lm=el("input",{placeholder:"Blue gate, opposite the pharmacy"}), send=el("button",{class:"primary",type:"button",disabled:true},"Send pin"), gps=el("button",{type:"button"},ic("locate-fixed"),"Use my location");
  $("#app").replaceChildren(el("div",{style:"height:100dvh;display:flex;flex-direction:column;background:#fff"},el("div",{style:"padding:12px 16px"},el("h1",{},"Put the pin on your gate"),el("p",{class:"hint"},biz?biz+" will bring your delivery to this exact spot.":"Your delivery will come to this exact spot.")),box,
    el("div",{style:"padding:12px 16px 0",class:"stack"},info,el("label",{},"What will the rider see there?",lm)),el("div",{class:"foot",style:"border:0"},gps,send)));
  const pm=await pinMap(box,null); pm.map.view(areaOf({lat:q.a,lng:q.o})?{lat:q.a,lng:q.o}:GH,14);
  let base="Move the map until the pin tip is on your gate.", touched=false;
  const check=()=>{ const near=pm.map.zoom()>=17, a=areaOf(pm.map.center()); send.disabled=!near||!a; if(!a) info.textContent=OUT; else if(near) info.textContent=base; else if(touched) info.textContent="Zoom in until you can see your building."; touched=true; };
  pm.map.onMove(check);
  gps.onclick=async()=>{ gps.disabled=true; gps.textContent="Finding you…"; try{ const p=await locate(x=>{pm.map.me(x);pm.map.view(x,18);}); if(!areaOf(p)) popup({icon:"map-pin",kind:"warn",title:"Outside our area",text:OUT}); pm.showSat(); base=p.acc<=20?"Found you to within "+p.acc+" m. Move the map if the pin is not on your gate.":"Your phone is only sure to within "+p.acc+" m. Move the map so the pin is on your gate."; check(); }catch(e){ info.textContent=e.message; } gps.disabled=false; gps.replaceChildren(ic("locate-fixed"),"Use my location"); };
  send.onclick=()=>{ const c=pm.map.center(), url=appUrl("")+"#pin="+pack({i:str(q.i,20),a:c.lat,o:c.lng,l:lm.value.slice(0,200)}); location.href=waLink(str(q.p,20),"My delivery pin: "+url); };
}


/* ---------- customer: one package, one status ---------- */
async function track(token){
  const box=inbox(); let data=null, sig="", first=true, off=false, map=null, talk=null, readTo=0, prev=null, near=false;
  const load=el("main",{class:"home"},el("p",{class:"hint"},"Finding your package…")); $("#app").replaceChildren(load);
  const sh=shell(.6), hero=el("div",{class:"hero"}), rest=el("div",{class:"stack",style:"padding-top:18px"}); sh.panel.append(el("div",{class:"body",style:"padding-top:0"},hero,rest));
  const who=()=>data.rider||"Your rider", stage=()=>{ const s=data.stop; return s.status==="done"?4:s.status==="arrived"?3:s.status==="next"&&data.started?2:s.picked?1:0; };
  const problem=()=>{ const t=el("textarea",{placeholder:"Tell us what happened"}), m=el("div"); const send=async v=>{ try{ await rpc("dl_customer_act",{token,act:"problem",d:{body:v}}); d.close(); popup({icon:"shield-check",title:"We have your report",text:"The office can see this chat, both photos and the rider's record. They will reply in the chat."}); P.now(); }catch(e){ m.replaceChildren(el("p",{class:"msg bad"},e.message)); } };
    const d=openDialog("Report a problem",el("div",{class:"db stack"},["I did not get my package","Something is missing or damaged","The amount asked is wrong"].map(r=>el("button",{type:"button",onclick:()=>send(r)},r)),el("label",{},"Something else",t),m),el("div",{class:"foot"},el("button",{class:"primary",type:"button",onclick:()=>send(t.value)},"Send report"))); };
  function openChat(){ const v=chatView({me:"customer",quick:["I am coming out now","Please call me","Give it to the security","I am not home yet"],send:async t=>{ await rpc("dl_customer_act",{token,act:"say",d:{body:t}}); await P.now(); }}); const d=openDialog("Chat with "+(data.rider||"the rider"),el("div",{class:"db"},v.node),"","talk"); talk=v; d.addEventListener("close",()=>{ talk=null; sig=""; draw(); }); read(); sig=""; draw(); }
  const read=()=>{ if(!talk) return; const l=box.of(); talk.set(l,data.stop.seen_rider); if(l.length) readTo=l[l.length-1].id; };
  const codeBox=()=>el("div",{class:"codebox",style:"width:100%"},el("span",{style:"text-align:left"},el("b",{},"Your code"),el("br"),el("span",{class:"hint"},"Give it only when you have your package.")),el("span",{class:"disp num"},data.stop.code));
  function moments(fresh){ const s=data.stop, p=data.pos, g=stage(), o=prev; prev={g,st:s.status,d:s.dispute}; const m=p?metres(p,s):1e9;
    if(o){ if(s.status==="failed"&&o.st!=="failed") return popup({icon:"triangle-alert",kind:"bad",buzz:1,title:"Not delivered",text:(s.reason||"No reason given")+". Message us to arrange another time.",actions:[{label:"Open chat",primary:true,on:openChat},{label:"Close",quiet:true}]});
      if(g>o.g){ if(g===1) popup({icon:"package",buzz:1,title:"Package picked up",text:who()+" has your package. See the photo taken at pickup below."});
        if(g===2) popup({icon:vehicleIcon(data.vehicle),buzz:1,title:who()+" is on the way",text:"Your package is next. Watch the map to see it move."});
        if(g===3){ dropPop(); popup({icon:"map-pin",buzz:1,title:who()+" is at your gate",text:s.fee_paid&&!+s.cash?"":"Have "+money(toPay(s))+" ready.",body:codeBox(),actions:[{label:"I am coming out",primary:true,on:()=>rpc("dl_customer_act",{token,act:"say",d:{body:"I am coming out now"}}).then(()=>P.now()).catch(e=>toast(e.message,{kind:"bad"}))},{label:"Close",quiet:true}]}); }
        if(g===4){ dropPop(); popup({icon:"check",kind:"ok",buzz:1,title:"Delivered",text:s.code_ok?"Your code was correct. Thank you!":"The rider marked this without your code. If you did not get your package, report it now.",actions:s.code_ok?undefined:[{label:"I did not get it",primary:true,on:problem},{label:"I have it",quiet:true}]}); } }
      if(s.dispute==="settled"&&o.d==="open") popup({icon:"shield-check",kind:"ok",title:"Problem settled",text:"Read the office's note in the chat.",actions:[{label:"Open chat",primary:true,on:openChat}]});
      if(!talk) for(const x of fresh.filter(x=>x.k==="msg"&&x.w!=="customer").slice(-1)) toast(WHO[x.w]+": "+x.b,{icon:"message-circle",act:{label:"Reply",on:openChat}}); }
    if(g===2&&p&&!near&&(m<400||(p.eta&&p.eta<150))){ near=true; popup({icon:"navigation",buzz:1,title:"Almost there",text:who()+" is about "+fmtD(m)+" away. Get ready to come to the gate."}); } }
  function draw(){ const s=data.stop, p=data.pos, g=stage(), shut=g===4||s.status==="failed", un=box.of().filter(m=>m.k==="msg"&&m.w!=="customer"&&m.id>readTo).length;
    if(map){ const m=[{key:"gate",lat:s.lat,lng:s.lng,icon:"house",kind:"gate",title:"Your gate"},...data.photos.filter(x=>x.k==="delivery").map(x=>camMark(x))]; if(p) m.push({key:"van",lat:p.lat,lng:p.lng,vehicle:data.vehicle,title:data.vehicle==="car"?"Car":"Motorbike",kind:"van"}); map.marks(m); if(first||!!p!==map.had){ map.fit(m.filter(x=>x.kind!=="cam")); first=false; map.had=!!p; } }
    const stale=p&&Date.now()-new Date(p.at)>180000;
    const big=s.status==="failed"?"Not delivered":["Getting your package ready","Your package is picked up",p&&p.eta?"About "+fmtT(Math.max(60,p.eta))+" away":"On the way to you",who()+" is at your gate","Delivered"][g];
    const small=s.status==="failed"?(s.reason||"No reason given")+". Message us to arrange another time.":g===4?"At "+clock(s.closed)+(s.code_ok?", with your code.":", without your code. If you did not get it, report a problem."):g===3?"Please come out with your code.":g===2?(p?who()+" is "+fmtD(metres(p,s))+" from you, seen "+ago(p.at)+".":"Expected between "+clock(s.from)+" and "+clock(s.to)+"."):"Expected between "+clock(s.from)+" and "+clock(s.to)+(g===1?". You will see "+who()+" on the map when they are coming to you.":".");
    const k=JSON.stringify([big,small,g,s.code,s.dispute,data.rider_phone,off,un,data.photos.length,stale]); if(k===sig) return; const old=hero.dataset.g; sig=k;
    if(old!==String(g)||!hero.firstChild){ hero.dataset.g=g; const from=old==null?-1:+old; const lis=["Preparing","Picked up","On the way","At gate","Delivered"].map((t,i)=>el("li",{class:(i<=(from<0?-1:Math.min(from,g))?"on ":"")+(i===g&&!shut?"cur":"")},el("i",{},ic(["package","circle-check","navigation","map-pin","house"][i])),t));
      hero.replaceChildren(el("p",{class:"hint biz",style:"color:inherit;margin:0"}),el("h1",{"aria-live":"polite"}),el("p",{class:"num sm"}),s.status==="failed"?"":el("ol",{class:"steps"},lis)); requestAnimationFrame(()=>requestAnimationFrame(()=>lis.forEach((l,i)=>{ if(i<=g) setTimeout(()=>l.classList.add("on"),calm()?0:i*110); }))); }
    hero.querySelector(".biz").textContent=data.biz||"Your delivery"; const h=hero.querySelector("h1"); if(h.textContent!==big) h.textContent=big; hero.querySelector(".sm").textContent=small;
    const fee=+s.fee||0, it=+s.cash||0;
    rest.replaceChildren(...[off&&el("p",{class:"msg"},"No connection. This may be out of date."),stale&&g===2&&el("p",{class:"msg"},"We have not heard from the rider's phone for a few minutes. They may have poor signal."),
      s.dispute==="open"&&el("p",{class:"msg"},"Your problem is reported. The office is checking it."),
      s.code&&codeBox(),
      el("div",{class:"row fill"},el("button",{class:"primary",type:"button",onclick:openChat},ic("message-circle"),"Chat",un>0&&el("span",{class:"badge"},String(un))),data.rider_phone&&el("a",{class:"btn",href:"tel:+"+data.rider_phone},ic("phone"),"Call")),
      data.photos.length>0&&el("div",{class:"stack",style:"gap:8px"},el("h3",{},"Your package"),el("div",{class:"shots"},data.photos.map(x=>shot(x)))),
      (fee>0||it>0)&&el("div",{class:"bill num"},it>0&&el("div",{},el("span",{},"Item"),el("span",{},money(it))),el("div",{},el("span",{},"Delivery, "+(+s.km).toFixed(1)+" km"),el("span",{},s.fee_paid?"Paid":money(fee))),el("div",{class:"sum"},el("span",{},shut&&g===4?"Paid to the rider":"To pay the rider"),el("span",{},money(toPay(s))))),
      el("div",{class:"row"},s.dispute!=="open"&&el("button",{type:"button",onclick:problem},"Report a problem"),!store.has("g2g-account")&&el("button",{class:"quiet",type:"button",onclick:()=>keepLink("customer",token,t=>toast(t))},"Save to my account"))].filter(Boolean)); }
  const P=poll(async()=>{ try{ const j=await rpc("dl_customer",{token,since:box.since()}); if(!j){ $("#app").replaceChildren(el("main",{class:"home"},el("h1",{},"This link does not work"),el("p",{},"Ask the business to send your tracking link again."))); P.end(); return; }
      const had=!!data; data=j; off=false; const fresh=box.add(j.msgs); if(had&&fresh.some(m=>m.w!=="customer"&&m.k==="msg")) ping();
      if(!had){ readTo=Math.max(0,...j.msgs.map(m=>m.id)); $("#app").replaceChildren(sh.root); makeMap(sh.host,{center:j.stop}).then(x=>{ x.pad=sh.pad; map=x; first=true; sig=""; draw(); }); }
      draw(); moments(fresh); read();
    }catch(e){ if(!e.offline) console.warn(e); off=true; if(data){ sig=""; draw(); } else load.replaceChildren(el("p",{class:"msg bad"},e.message)); } },5000);
}
begin(function boot(){
  const a=location.hash.match(/^#ask=([\w-]+)/), t=location.hash.match(/^#t=(\w{32})$/);
  if(a){ try{ return pinScreen(unpack(a[1])); }catch{ return $("#app").replaceChildren(el("p",{class:"msg bad",style:"margin:16px"},"This link is incomplete. Ask for it to be sent again.")); } }
  if(t){ autoKeep("customer",t[1]); return track(t[1]); }
  savedHome("customer","Track your package","Open the link the business sent you. With an account, your deliveries are kept in one place.");
});
