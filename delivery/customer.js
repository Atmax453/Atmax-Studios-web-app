"use strict";
/* ---------- customer screen: put the pin on your gate ---------- */
async function pinScreen(q){
  const biz=str(q.b,60), box=el("div",{class:"pickmap",style:"flex:1"}), info=el("p",{class:"hint","aria-live":"polite"},"Tap Use my location if you are at the delivery place now.");
  const lm=el("input",{placeholder:"Blue gate, opposite the pharmacy"}), send=el("button",{class:"primary",type:"button",disabled:true},"Send pin"), gps=el("button",{type:"button"},"Use my location");
  $("#app").replaceChildren(el("div",{style:"height:100dvh;display:flex;flex-direction:column;background:#fff"},el("div",{style:"padding:12px 16px"},el("h1",{},"Put the pin on your gate"),el("p",{class:"hint"},biz?biz+" will bring your delivery to this exact spot.":"Your delivery will come to this exact spot.")),box,
    el("div",{style:"padding:12px 16px 0",class:"stack"},info,el("label",{},"What will the rider see there?",lm)),el("div",{class:"foot",style:"border:0"},gps,send)));
  const pm=await pinMap(box,null); if(okLL(q.a,q.o)) pm.map.view({lat:q.a,lng:q.o},13);
  let base="Move the map until the pin tip is on your gate.", touched=false;
  const check=()=>{ const near=pm.map.zoom()>=17; send.disabled=!near; if(near) info.textContent=base; else if(touched) info.textContent="Zoom in until you can see your building."; touched=true; };
  pm.map.onMove(check);
  gps.onclick=async()=>{ gps.disabled=true; gps.textContent="Finding you…"; try{ const p=await locate(x=>{pm.map.me(x);pm.map.view(x,18);}); pm.showSat(); base=p.acc<=20?"Found you to within "+p.acc+" m. Move the map if the pin is not on your gate.":"Your phone is only sure to within "+p.acc+" m. Move the map so the pin is on your gate."; check(); }catch(e){ info.textContent=e.message; } gps.disabled=false; gps.textContent="Use my location"; };
  send.onclick=()=>{ const c=pm.map.center(), url=appUrl("")+"#pin="+pack({i:str(q.i,20),a:c.lat,o:c.lng,l:lm.value.slice(0,200)}); location.href=waLink(str(q.p,20),"My delivery pin: "+url); };
}


/* ---------- customer: follow the delivery and chat ---------- */
async function track(token){
  const box=inbox(); let data=null, sig="", first=true, off=false; const host=el("div",{class:"map"}), top=el("div",{class:"stack"}), end=el("div",{class:"stack"}), note=el("div",{"aria-live":"polite"});
  const chat=chatView({me:"customer",quick:["I am coming out now","Please call me","Give it to the security","I am not home yet"],send:async t=>{ await rpc("dl_customer_act",{token,act:"say",d:{body:t}}); await P.now(); }});
  const load=el("main",{class:"home"},el("p",{class:"hint"},"Loading your delivery…")); $("#app").replaceChildren(load); let map=null;
  const say=t=>note.replaceChildren(el("p",{class:"msg ok"},t));
  const problem=()=>{ const t=el("textarea",{placeholder:"Tell us what happened"}), m=el("div"); const send=async v=>{ try{ await rpc("dl_customer_act",{token,act:"problem",d:{body:v}}); d.close(); say("Reported. The office can now see this chat and the delivery record."); P.now(); }catch(e){ m.replaceChildren(el("p",{class:"msg bad"},e.message)); } };
    const d=openDialog("Report a problem",el("div",{class:"db stack"},["I did not get my package","Something is missing or damaged","The amount asked is wrong"].map(r=>el("button",{type:"button",onclick:()=>send(r)},r)),el("label",{},"Something else",t),m),el("div",{class:"foot"},el("button",{class:"primary",type:"button",onclick:()=>send(t.value)},"Send report"))); };
  function draw(){ const s=data.stop, p=data.pos, who=data.rider||"Your rider", shut=s.status==="done"||s.status==="failed";
    const m=[{lat:s.lat,lng:s.lng,label:"You",kind:"gate"}]; if(p) m.push({lat:p.lat,lng:p.lng,vehicle:data.vehicle,title:data.vehicle==="car"?"Car":"Motorbike",kind:"van"}); if(map){ map.marks(m); if(first||(p&&!map.had)) { map.fit(m); first=false; map.had=!!p; } }
    const away=p?metres(p,s):0;
    const big=s.status==="done"?"Delivered at "+clock(s.closed):s.status==="failed"?"Not delivered: "+(s.reason||"no reason given"):s.status==="arrived"?who+" is at your gate":s.status==="next"&&data.started?(p?(p.eta?who+" is about "+fmtT(Math.max(60,p.eta))+" away":who+" is "+fmtD(away)+" away"):who+" is on the way"):data.ahead>0?data.ahead+(data.ahead===1?" stop":" stops")+" before you":"Your delivery is planned";
    const small=s.status==="done"?(s.code_ok?"Your code was given to the rider.":"The rider marked this without your code. If you did not get your package, report it."):shut?"Message us below to arrange another time.":p&&s.status!=="arrived"?fmtD(away)+" away in a straight line, seen "+ago(p.at):"Expected between "+clock(s.from)+" and "+clock(s.to);
    const k=JSON.stringify([big,small,s.code,s.dispute,data.rider_phone,off]); if(k!==sig){ sig=k;
      top.replaceChildren(...[off&&el("p",{class:"msg"},"No connection. This may be out of date."),el("div",{},data.biz&&el("p",{class:"hint"},data.biz),el("h1",{class:"big"},big),el("p",{class:"num"},small)),
        +s.cash>0&&!shut&&el("p",{},"Have ",el("b",{},"GH₵"+(+s.cash).toFixed(2))," ready."),
        s.code&&el("div",{class:"codebox"},el("span",{},el("b",{style:"font-size:16px;letter-spacing:0"},"Your delivery code"),el("br"),el("span",{class:"hint"},"Give it to the rider only when you have your package.")),el("b",{},s.code)),
        s.dispute==="open"&&el("p",{class:"msg"},"Your problem is reported. The office is checking it."),s.dispute==="settled"&&el("p",{class:"msg ok"},"The office has settled this problem. See the note in the chat."),
        data.rider_phone&&el("a",{class:"btn",href:"tel:+"+data.rider_phone},"Call the rider")].filter(Boolean)); 
      end.replaceChildren(...[s.dispute!=="open"&&el("button",{type:"button",onclick:problem},"Report a problem"),el("button",{class:"quiet",type:"button",onclick:()=>keepLink("customer",token,say)},"Save to my account")].filter(Boolean)); }
    chat.set(box.of(),s.seen_rider); }
  const P=poll(async()=>{ try{ const j=await rpc("dl_customer",{token,since:box.since()}); if(!j){ $("#app").replaceChildren(el("main",{class:"home"},el("h1",{},"This link does not work"),el("p",{},"Ask the business to send your tracking link again."))); P.end(); return; }
      const had=!!data; data=j; off=false; const fresh=box.add(j.msgs); if(had&&fresh.some(m=>m.w!=="customer")) ping();
      if(!had){ $("#app").replaceChildren(el("div",{class:"shell"},el("div",{class:"mapbox"},host),el("div",{class:"panel"},el("div",{class:"body stack",style:"align-content:start"},top,el("h2",{},"Chat with the rider"),chat.node,note,end)))); makeMap(host,{center:j.stop}).then(x=>{map=x;first=true;draw();}); }
      draw();
    }catch(e){ off=true; if(data) draw(); else load.replaceChildren(el("p",{class:"msg bad"},e.message)); } },5000);
}
(function boot(){
  const a=location.hash.match(/^#ask=([\w-]+)/), t=location.hash.match(/^#t=(\w{32})$/);
  if(a){ try{ return pinScreen(unpack(a[1])); }catch{ return $("#app").replaceChildren(el("p",{class:"msg bad",style:"margin:16px"},"This link is incomplete. Ask for it to be sent again.")); } }
  if(t) return track(t[1]);
  savedHome("customer","Your deliveries","Open the link the business sent you to follow a delivery. With an account, your deliveries are kept in one place.");
})();
