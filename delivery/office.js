"use strict";
let plan = Object.assign({id:uid(),start:null,startName:"",leave:"",stops:[]}, store.get("plan",{}));
let result = null, busy = false, notice = null;
const book = store.get("book",{});           // saved gates, by phone number
const save = () => { store.set("plan",plan); };
const ready = s => ["placed","customer","proven"].includes(s.conf);
function remember(s){
  const k = phoneIntl(s.phone); if (!k || !okLL(s.lat,s.lng)) return;
  book[k] = {lat:s.lat,lng:s.lng,landmark:s.landmark||"",name:s.name||"",conf:s.conf,when:Date.now()}; store.set("book",book);
}

/* ---------- best order: exact up to 8 stops, repeated improvement above ---------- */
function solve(T,serve,due,ret){
  const n=serve.length, LATE=20;
  const cost=o=>{ let at=0,c=0,p=0; for(const i of o){ at+=T[p][i+1]; if(at>due[i]) c+=(at-due[i])*LATE; at+=serve[i]; p=i+1; } return at+c+(ret&&o.length?T[p][0]:0); };
  let best=null,bc=Infinity;
  if(n<=8){
    const used=Array(n).fill(false),o=[];
    (function go(p,at,pen){
      if(at+pen>=bc) return;
      if(o.length===n){ const c=at+pen+(ret?T[p][0]:0); if(c<bc){bc=c;best=[...o];} return; }
      const next=[...Array(n).keys()].filter(i=>!used[i]).sort((a,b)=>T[p][a+1]-T[p][b+1]);
      for(const i of next){ const a=at+T[p][i+1]; used[i]=true;o.push(i); go(i+1,a+serve[i],pen+Math.max(0,a-due[i])*LATE); o.pop();used[i]=false; }
    })(0,0,0);
    return best;
  }
  let seed=7; const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const improve=o=>{ let c=cost(o),ok=true;
    while(ok&&!(best&&Date.now()>end)){ ok=false;
      for(let i=0;i<n;i++) for(let j=i+1;j<n;j++){ const t=[...o.slice(0,i),...o.slice(i,j+1).reverse(),...o.slice(j+1)],k=cost(t); if(k<c-1e-6){o=t;c=k;ok=true;} }
      for(let len=1;len<=3;len++) for(let i=0;i+len<=n;i++) for(let j=0;j<=n-len;j++){ if(i===j) continue; const r=[...o],seg=r.splice(i,len); r.splice(j,0,...seg); const k=cost(r); if(k<c-1e-6){o=r;c=k;ok=true;} }
    } return [o,c]; };
  const starts=[]; for(let f=0;f<n;f++){ const left=new Set(Array(n).keys()),o=[f]; left.delete(f); while(left.size){ const p=o[o.length-1]+1; const b=[...left].reduce((x,y)=>T[p][x+1]<=T[p][y+1]?x:y); o.push(b);left.delete(b);} starts.push(o); }
  starts.push([...Array(n).keys()].sort((a,b)=>due[a]-due[b]||a-b));
  const t0=Date.now(), end=t0+1200;
  if(due.some(Number.isFinite)) starts.unshift(starts.pop()); else starts.sort((a,b)=>cost(a)-cost(b));
  for(const s of starts){ if(best&&Date.now()>t0+900) break; const [o,c]=improve(s); if(c<bc||!best){best=o;bc=c;} }
  while(Date.now()<end){ const o=[...best]; for(let k=0;k<3;k++){ const i=Math.floor(rnd()*n),j=Math.floor(rnd()*n); const [x]=o.splice(i,1); o.splice(j,0,x);} const [q,c]=improve(o); if(c<bc-1e-6){best=q;bc=c;} }
  return best;
}
function leaveTime(){ if(!plan.leave) return Date.now(); const [h,m]=plan.leave.split(":").map(Number), d=new Date(); d.setHours(h,m,0,0); return Math.max(d.getTime(),Date.now()); }
function dueSec(s,from){ if(!s.by) return Infinity; const [h,m]=s.by.split(":").map(Number), d=new Date(from); d.setHours(h,m,0,0); return (d.getTime()-from)/1000; }
const serveSec=s=>60*(s.mins===""||s.mins==null?+settings.handover:+s.mins);

const feeKey=s=>[plan.start.lat,plan.start.lng,s.lat,s.lng].join();
async function calculate(reorder){
  if(busy) return; busy=true; notice=null; drawList();
  try{
    await loadGoogle();
    const leave=leaveTime(), old=plan.stops;
    if(reorder||plan.stops.some(s=>s.kmKey!==feeKey(s))){
      const {t:T,d:D}=await matrix([plan.start,...plan.stops],leave);
      const lost=plan.stops.filter((_,i)=>T[0][i+1]===Infinity);
      if(lost.length) throw new Error("No road was found to "+lost.map(s=>s.name||"a stop").join(", ")+". Move the pin nearer to a road.");
      plan.stops.forEach((s,i)=>{ s.km=Math.round(D[0][i+1]/100)/10; s.fee=feeFor(D[0][i+1]); s.kmKey=feeKey(s); });
      if(reorder&&plan.stops.length>1){
        const o=solve(T,plan.stops.map(serveSec),plan.stops.map(s=>dueSec(s,leave)),settings.returnTrip);
        if(!o) throw new Error("These stops cannot all be joined by road. Check the pins.");
        plan.stops=o.map(i=>plan.stops[i]);
      }
    }
    const ps=[plan.start,...plan.stops]; if(settings.returnTrip) ps.push(plan.start);
    let r; try{ r=await drive(ps,leave); }catch(e){ plan.stops=old; throw e; }
    let at=leave,road=0;
    result={...r,leave,suggested:reorder?null:result?.suggested,fresh:true,
      etas:plan.stops.map((s,i)=>{ at+=r.legs[i].s*1000; road+=r.legs[i].s; const e={from:Math.max(leave,at-road*50),to:at+Math.max(300,road*.25)*1000,gap:r.snaps[i+1]?metres(r.snaps[i+1],s):0,m:r.legs[i].m,late:at-leave>dueSec(s,leave)*1000}; at+=serveSec(s)*1000; return e; })};
    if(settings.returnTrip) at+=r.legs[r.legs.length-1].s*1000;
    result.total=(at-leave)/1000; result.m=r.legs.reduce((a,l)=>a+l.m,0);
    if(reorder) result.suggested=result.total;
    save(); const late=result.etas.filter(e=>e.late).length; if(late) toast(late===1?"1 stop will likely miss its deadline.":late+" stops will likely miss their deadlines.",{kind:"bad"});
  }catch(e){ result=null; notice={bad:true,text:e&&e.message?e.message:"The route could not be worked out. Try again."}; toast("Route not planned",{kind:"bad"}); }
  busy=false; drawList(); drawMap(true);
}

/* ---------- finding a point from the text box; always ends with a person checking ---------- */
async function findPoint(raw,say){
  let r=readLocation(raw);
  if(r.shortCode){
    let ref=plan.start;
    if(r.near){ const f=await searchPlace(r.near); if(f[0]) ref=await f[0].point(); else if(!ref) return say("Could not find "+r.near+". Add the town after the plus code."); }
    if(!ref) return say("Add the town after the plus code, for example "+r.shortCode+" Winneba.");
    r={point:olcRecover(r.shortCode,ref),exact:true};
  }
  if(r.reply){ const q=r.reply; if(!okLL(q.a,q.o)) return say("That pin link is damaged. Ask for it again."); if(!areaOf({lat:q.a,lng:q.o})) return say(OUT+" That pin is outside."); return {lat:q.a,lng:q.o,conf:"customer",landmark:str(q.l)}; }
  if(r.error){ say(r.error); return r.ghpost?{ghpost:r.ghpost}:null; }
  if(r.search){
    const list=await searchPlace(r.search);
    if(!list.length) return say("No match for that name. Many places here are not on the map. Ask the customer for a pin, or point on the map.");
    const choice=list.length===1?list[0]:await new Promise(done=>{ let c=null; const d=openDialog("Which one?",el("div",{class:"db stack"},list.map(x=>el("button",{type:"button",style:"text-align:left",onclick:()=>{c=x;d.close();}},x.name)))); d.addEventListener("close",()=>done(c)); });
    if(!choice) return null;
    const p=await choice.point(), q=await pickOnMap("Check the spot",p,"Search only gets close. Move the map until the pin tip is on the right gate.");
    return q?{lat:q.lat,lng:q.lng,conf:"placed"}:null;
  }
  if(!areaOf(r.point)) return say(OUT+" That location is outside.");
  const q=await pickOnMap("Check the spot",r.point,r.why||"This is the shared location. Move the map if the pin is not on the gate.");
  return q?{lat:q.lat,lng:q.lng,conf:"placed"}:null;
}
const CONF={none:"No pin yet",check:"Pin needs checking",placed:"Pin checked on the map",customer:"Pin set by the customer",proven:"Pin proven by a past delivery"};

function editStop(s){
  const isNew=!s; s={id:uid(),name:"",phone:"",landmark:"",note:"",ghpost:"",by:"",cash:"",mins:"",conf:"none",...(s||{})};
  const f={}; const field=(k,label,props={},tag="input")=>{ f[k]=el(tag,{value:s[k]??"",...props,oninput:()=>{s[k]=f[k].value;}}); return el("label",{},label,f[k]); };
  const status=el("div",{"aria-live":"polite"}), where=el("input",{placeholder:"Map link, 5.556, -0.182, plus code or place","aria-label":"Location"});
  const say=t=>{ status.replaceChildren(el("p",{class:"msg"},t)); return null; };
  const show=()=>{ status.replaceChildren(el("p",{class:"msg "+(ready(s)?"ok":"")},CONF[s.conf]+(okLL(s.lat,s.lng)?" ("+s.lat.toFixed(5)+", "+s.lng.toFixed(5)+")":""))); map.textContent=okLL(s.lat,s.lng)?"Move pin":"Point on map"; };
  const take=p=>{ if(!p) return; if(p.ghpost){s.ghpost=p.ghpost;f.ghpost.value=p.ghpost;return;} Object.assign(s,{lat:p.lat,lng:p.lng,conf:p.conf||"placed"}); if(p.landmark&&!s.landmark){s.landmark=p.landmark;f.landmark.value=p.landmark;} where.value=""; show(); };
  const go=async()=>{ find.disabled=true; find.textContent="Looking…"; try{ take(await findPoint(where.value,say)); }catch(e){ say(e.message||"Search failed. Try again."); } find.disabled=false; find.textContent="Find"; };
  const find=el("button",{type:"button",onclick:go},"Find");
  where.addEventListener("keydown",e=>{ if(e.key==="Enter"){e.preventDefault();go();} });
  const map=el("button",{type:"button",onclick:async()=>take(await pickOnMap("Point to the gate",okLL(s.lat,s.lng)?s:null))},"Point on map");
  const ask=el("button",{type:"button",onclick:()=>{
    if(!settings.businessPhone) return say("First add your WhatsApp number in Settings, so the customer's pin comes back to you.");
    if(!hosted()) return say("Customer links work once this page is on your website. Until then, use Find or Point on map.");
    if(!phoneIntl(s.phone)) return say("Add the customer's phone number first.");
    commit(); const url=appUrl("customer/")+"#ask="+pack({i:s.id,n:s.name,b:settings.businessName,p:phoneIntl(settings.businessPhone),...(plan.start?{a:plan.start.lat,o:plan.start.lng}:{})});
    window.open(waLink(s.phone,"Hello"+(s.name?" "+s.name:"")+(settings.businessName?", this is "+settings.businessName:"")+". Please open this link and put the pin on your gate, so our rider comes straight to you: "+url),"_blank"); say("When the customer replies, tap their link, or copy it and paste it above.");
  }},"Ask customer for pin");
  const phone=field("phone","Phone",{type:"tel",autocomplete:"off"});
  const saved=el("div"); f.phone.addEventListener("change",()=>{ const b=book[phoneIntl(s.phone)]; saved.replaceChildren(); if(b&&!okLL(s.lat,s.lng)) saved.append(el("div",{class:"msg ok row"},"You have delivered here before.",el("button",{type:"button",onclick:()=>{ if(!s.name){s.name=b.name;f.name.value=b.name;} take({...b}); saved.replaceChildren(); }},"Use saved pin"))); });
  const commit=()=>{ if(s.lat!=null&&!areaOf(s)) toast(OUT,{kind:"bad"}); const i=plan.stops.findIndex(x=>x.id===s.id); if(i<0) plan.stops.push(s); else plan.stops[i]=s; if(ready(s)) remember(s); result=null; save(); drawList(); drawMap(); };
  const body=el("div",{class:"db stack"},
    el("div",{class:"two"},field("name","Customer"),phone),saved,
    el("div",{class:"loc"},el("b",{},"Location"),el("div",{class:"row",style:"flex-wrap:nowrap"},where,find),el("div",{class:"row fill"},map,ask),status),
    field("landmark","Landmark and directions",{placeholder:"Blue gate, second left after the Total station"},"textarea"),
    el("div",{class:"two"},field("by","Deliver by",{type:"time"}),field("cash","Price of item (GH₵)",{type:"number",min:"0",step:"0.01",inputMode:"decimal"})),
    el("div",{},el("label",{class:"check"},el("input",{type:"checkbox",checked:!!s.fee_paid,onchange:e=>{s.fee_paid=e.target.checked;}}),"Delivery fee already paid"),el("p",{class:"hint"},s.fee!=null&&s.km!=null?"Fee "+money(s.fee)+" for "+s.km.toFixed(1)+" km. The rider collects the item price plus the fee.":"The fee is "+money(RULES.fee)+" per km, worked out when you plan the route.")),
    el("details",{},el("summary",{},"More details"),el("div",{class:"stack",style:"padding-top:10px"},field("note","Package or note for the rider"),el("div",{class:"two"},field("ghpost","GhanaPostGPS code"),field("mins","Minutes at the door",{type:"number",min:"0",max:"120",placeholder:String(settings.handover)})))),
    isNew?null:el("button",{class:"quiet danger",type:"button",style:"justify-self:start",onclick:()=>{ plan.stops=plan.stops.filter(x=>x.id!==s.id); result=null; save(); d.close(); drawList(); drawMap(); }},"Remove stop"));
  const d=openDialog(isNew?"Add stop":"Edit stop",body,el("div",{class:"foot"},el("button",{class:"primary",type:"button",onclick:()=>{ if(!s.name&&!s.phone&&!okLL(s.lat,s.lng)) return say("Add a name, phone or location first."); if(!isNew||plan.stops.length<24||plan.stops.some(x=>x.id===s.id)){commit();d.close();} else say("One run holds 24 stops. Start a second run for the rest."); }},"Save stop")));
  show();
}
function editStart(){
  const where=el("input",{placeholder:"Map link, coordinates, plus code or place","aria-label":"Start location"}), msg=el("div",{"aria-live":"polite"}), name=el("input",{value:plan.startName,placeholder:"Shop"}), leave=el("input",{type:"time",value:plan.leave});
  const say=t=>{ msg.replaceChildren(el("p",{class:"msg"},t)); return null; };
  const set=p=>{ if(p&&okLL(p.lat,p.lng)){ plan.start={lat:p.lat,lng:p.lng}; result=null; save(); msg.replaceChildren(el("p",{class:"msg ok"},"Pickup pin set.")); drawList(); drawMap(true);} };
  const go=async()=>{ try{ set(await findPoint(where.value,say)); }catch(e){ say(e.message||"Search failed. Try again."); } };
  const d=openDialog("Pickup point",el("div",{class:"db stack"},el("label",{},"Name",name),el("div",{class:"row",style:"flex-wrap:nowrap"},where,el("button",{type:"button",onclick:go},"Find")),el("button",{type:"button",onclick:async()=>set(await pickOnMap("Point to the pickup place",plan.start))},plan.start?"Move pin":"Point on map"),msg,el("label",{},"Leave at",leave,el("span",{class:"hint"},"Leave empty for now."))),
    el("div",{class:"foot"},el("button",{class:"primary",type:"button",onclick:()=>{ if(plan.leave!==leave.value) result=null; plan.startName=name.value; plan.leave=leave.value; save(); drawList(); d.close(); }},"Save")));
}
function editSettings(){
  const s={...settings}; const inp=(k,label,p={},hint)=>el("label",{},label,el("input",{value:s[k],...p,oninput:e=>s[k]=e.target.value}),hint&&el("span",{class:"hint"},hint));
  const chk=(k,label)=>el("label",{class:"check"},el("input",{type:"checkbox",checked:s[k],onchange:e=>s[k]=e.target.checked}),label);
  const d=openDialog("Settings",el("div",{class:"db stack"},
    inp("businessName","Business name"),inp("businessPhone","Your WhatsApp number",{type:"tel"},"Customer pins and rider reports come here."),
    el("div",{class:"two"},inp("handover","Minutes per stop",{type:"number",min:"0",max:"120"}),inp("allow","Extra time on the road (%)",{type:"number",min:"0",max:"300"})),
    el("p",{class:"hint"},"Raise the extra time if your riders often arrive later than planned. Google uses live traffic instead."),
    chk("returnTrip","Rider returns to the start"),
    areaBox(),
    inp("googleKey","Google Maps key",{autocomplete:"off",spellcheck:false},"Kept in this browser only. With a key you get Google's map, live traffic and motorbike routes."),
    chk("liveOrder","Use live traffic to choose the stop order (uses far more of Google's free allowance)")),
    el("div",{class:"foot"},el("button",{class:"primary",type:"button",onclick:()=>{ const re=s.googleKey.trim()!==settings.googleKey; s.googleKey=s.googleKey.trim(); Object.assign(settings,s); store.set("settings",settings); result=null; d.close(); if(re) location.reload(); else {drawList();drawMap();} }},"Save settings")));
}

/* ---------- office: plan a run ---------- */
let mainMap=null, list=null;
async function dispatcher(){
  const sh=shell(plan.stops.length?.55:.62); let sat=false; mainMap=null; list=sh.panel; list.sheet=sh;
  sh.over.append(el("button",{class:"round",type:"button","aria-label":"Switch between street map and satellite",onclick:()=>{ if(!mainMap) return; sat=!sat; mainMap.sat(sat); }},ic("layers")));
  $("#app").replaceChildren(sh.root); await savedReady; drawList(); const m=await makeMap(sh.host,{center:plan.start}); m.pad=sh.pad; m.areas(); mainMap=m; drawList(); drawMap(true);
}
function drawMap(fit){
  if(!mainMap) return; const m=[];
  if(plan.start) m.push({...plan.start,key:"start",label:"S",kind:"start",title:"Pickup point",click:editStart});
  plan.stops.forEach((s,i)=>{ if(okLL(s.lat,s.lng)) m.push({key:s.id,lat:s.lat,lng:s.lng,label:i+1,title:s.name,kind:ready(s)&&areaOf(s)?"":"check",click:()=>editStop(s)}); });
  mainMap.marks(m);
  const gaps=result?plan.stops.map((s,i)=>result.etas[i].gap>40?[result.snaps[i+1],{lat:s.lat,lng:s.lng}]:null).filter(Boolean):[];
  mainMap.line(result&&result.path,gaps,result&&result.fresh&&!calm()); if(result) result.fresh=false;
  if(fit){ if(m.length||result) mainMap.fit(result?[...result.path,...m]:m); else mainMap.focus(GH,13); }
}
function moveStop(i,j){ const a=plan.stops; if(j<0||j>=a.length||i===j) return; const [x]=a.splice(i,1); a.splice(j,0,x); if(result) calculate(false); else { save(); drawList(); drawMap(); } }
/* drag the handle, or focus it and use the arrow keys */
function holder(i,name){
  return el("button",{class:"hold",type:"button",disabled:busy,"aria-label":"Move "+name+". Use the up and down arrow keys.",onkeydown:e=>{ const d=e.key==="ArrowUp"?-1:e.key==="ArrowDown"?1:0; if(d){ e.preventDefault(); moveStop(i,i+d); } },
    onpointerdown:e=>{ const b=e.currentTarget, li=b.closest("li"), all=[...li.parentElement.querySelectorAll("li[data-i]")], y=e.clientY, tops=all.map(x=>x.offsetTop+x.offsetHeight/2); let to=i; b.setPointerCapture(e.pointerId); li.classList.add("lift");
      b.onpointermove=v=>{ const dy=v.clientY-y; li.style.transform="translateY("+dy+"px)"; const mid=tops[i]+dy; to=tops.reduce((k,t,n)=>Math.abs(t-mid)<Math.abs(tops[k]-mid)?n:k,i); all.forEach((x,n)=>{ if(n!==i){ x.style.transition="transform .2s"; x.style.transform=n>i&&n<=to?"translateY(-"+li.offsetHeight+"px)":n<i&&n>=to?"translateY("+li.offsetHeight+"px)":""; } }); };
      b.onpointerup=b.onpointercancel=()=>{ b.onpointermove=b.onpointerup=b.onpointercancel=null; li.classList.remove("lift"); all.forEach(x=>{x.style.transform="";x.style.transition="";}); moveStop(i,to); }; }},ic("grip-vertical")); }
function drawList(){
  if(!list) return; const at=list.scrollTop, n=plan.stops.length, bad=plan.stops.filter(s=>!ready(s)||!areaOf(s)).length, okStart=plan.start&&areaOf(plan.start), fees=plan.stops.reduce((a,s)=>a+(+s.fee||0),0);
  const rows=plan.stops.map((s,i)=>{ const e=result&&result.etas[i], out=okLL(s.lat,s.lng)&&!areaOf(s);
    return el("li",{"data-i":String(i)},el("div",{class:"post "+(s.conf==="none"?"none":ready(s)&&!out?"":"check")},String(i+1)),
      el("div",{},el("button",{class:"who",type:"button",onclick:()=>editStop(s)},s.name||s.phone||"Stop "+(i+1)),
        e&&el("div",{class:"eta num"},clock(e.from)+" to "+clock(e.to)),
        result&&s.fee!=null&&el("div",{class:"sub num"},s.km.toFixed(1)+" km, fee "+money(s.fee)+(s.fee_paid?" (paid)":"")+(+s.cash>0?", item "+money(+s.cash):"")),
        out&&el("div",{class:"late"},"Outside our delivery area"),e&&e.late&&el("div",{class:"late"},"Likely after the "+s.by+" deadline"),e&&e.gap>40&&el("div",{class:"late"},"Last "+fmtD(e.gap)+" is not on a mapped road"),
        !ready(s)&&el("div",{class:"late"},CONF[s.conf]),!result&&s.landmark&&el("div",{class:"sub"},s.landmark)),
      n>1?holder(i,s.name||"stop"):el("span")); });
  const extra=result&&result.suggested!=null?result.total-result.suggested:0;
  const startRow=el("li",{},el("div",{class:"post start"},"S"),el("div",{},el("button",{class:"who",type:"button",onclick:editStart},plan.start?(plan.startName||"Pickup point"):"Set the pickup point"),el("div",{class:"sub num"},plan.start&&!okStart?OUT:plan.leave?"Leave at "+plan.leave:"Leave now")),el("span"));
  list.replaceChildren(
    el("div",{class:"top"},el("h1",{},settings.businessName||"Gate to Gate"),el("div",{class:"row nowrap",style:"gap:2px"},el("button",{class:"quiet",type:"button",onclick:()=>showRuns()},ic("list"),"Runs"),el("button",{class:"quiet round",type:"button","aria-label":"Settings",onclick:editSettings},ic("settings")))),
    el("div",{class:"body"},
      notice&&el("p",{class:"msg "+(notice.bad?"bad":"ok"),role:"status",style:"margin-bottom:14px"},notice.text),
      result&&el("div",{class:"figs num"},el("div",{},el("b",{},fmtT(result.total)),el("span",{class:"hint"},n===1?"1 stop":n+" stops")),el("div",{},el("b",{},fmtD(result.m)),el("span",{class:"hint"},"on the road")),el("div",{},el("b",{},money(fees)),el("span",{class:"hint"},"delivery fees"))),
      result&&result.note&&el("p",{class:"hint",style:"margin-bottom:12px"},result.note),extra>90&&el("p",{class:"msg",style:"margin-bottom:14px"},"Your order adds "+fmtT(extra)+" to the fastest one."),
      vehicleSwitch(),
      n===0&&el("div",{class:"stack",style:"margin-bottom:20px"},el("p",{},"Set the pickup point, add each customer, then plan the route. We deliver in Winneba and Swedru at "+money(RULES.fee)+" per km."),!plan.start&&el("button",{class:"quiet",type:"button",style:"justify-self:start;padding-left:0",onclick:example},"Try example stops")),
      el("ol",{class:"stops"+(result?" routed":"")},startRow,rows),
      el("div",{class:"row"},el("button",{type:"button",onclick:()=>editStop()},ic("plus"),"Add stop"),n>0&&el("button",{class:"quiet danger",type:"button",onclick:clearRun},"Clear all")),
      bad>0&&el("p",{class:"hint",style:"margin-top:14px"},bad===1?"1 stop needs its pin fixed before you can plan.":bad+" stops need their pins fixed before you can plan."),
      !saved&&n===0&&el("div",{style:"margin-top:20px"},areaBox())),
    n>0&&el("div",{class:"foot"},el("button",{class:result?"":"primary big1",type:"button",disabled:busy||!okStart||bad>0,onclick:()=>calculate(true)},busy?el("span",{class:"spin"}):!result&&ic("route"),busy?"Finding the best route":result?"Plan again":"Plan route"),result&&el("button",{class:"primary",type:"button",disabled:busy,onclick:sendRun},"Send to rider")));
  list.scrollTop=at;
}
function clearRun(){ popup({icon:"triangle-alert",kind:"warn",title:"Clear all stops?",text:"This removes "+(plan.stops.length===1?"1 stop":plan.stops.length+" stops")+" from this plan. Saved customer pins stay.",actions:[{label:"Clear stops",primary:true,on:newPlan},{label:"Keep them",quiet:true}]}); }
function newPlan(){ plan={...plan,id:uid(),stops:[],leave:""}; result=null; notice=null; save(); drawList(); drawMap(true); }
function example(){
  plan.start={lat:5.3500,lng:-0.6214}; plan.startName="Example shop, Winneba";
  plan.stops=[["Example, UEW",5.3703,-0.6318,"85"],["Example, Sankor",5.3539,-0.6102,"40"],["Example, Old Town",5.3407,-0.6209,""],["Example, Swedru",5.5344,-0.6999,"120"]].map(([name,lat,lng,cash])=>({id:uid(),name,phone:"",landmark:"",note:"",ghpost:"",by:"",cash,mins:"",conf:"placed",lat,lng}));
  result=null; save(); drawList(); drawMap(true);
}
function vehicleSwitch(){ const b=(v,t)=>el("button",{type:"button","aria-pressed":String(settings.vehicle===v),disabled:busy,onclick:()=>{ if(settings.vehicle===v) return; settings.vehicle=v; store.set("settings",settings); if(result) calculate(true); else drawList(); }},vehicleIcon(v),t);
  return el("div",{class:"seg"+(settings.vehicle==="car"?" b":""),role:"group","aria-label":"Vehicle"},b("bike","Motorbike"),b("car","Car or van")); }

/* ---------- send a run: saves it in the shared database and makes the private links ---------- */
function riderText(url){ return (settings.businessName||"Delivery")+" run. Open this link to see your stops, chat with customers and share your progress: "+url; }
function customerText(s,url,rider){ return "Hello"+(s.name?" "+s.name:"")+", your delivery"+(settings.businessName?" from "+settings.businessName:"")+" is planned"+(rider?" with "+rider:"")+". Track it and chat with the rider here: "+url+" "+(toPay(s)>0?"To pay on delivery: "+money(toPay(s))+". ":"")+"Give the rider the code on that page only when you have your package."; }
async function sendRun(){
  auth.then="send"; const me=await needAccount("business","Sign in to send runs"); auth.then=""; if(!me||!result) return;
  if(!settings.businessName&&me.name){ settings.businessName=me.name; store.set("settings",settings); }
  const bizName=el("input",{maxLength:60,placeholder:"Customers see this name"}), askBiz=!settings.businessName; const name=el("input",{value:store.get("riderName",""),maxLength:60}), phone=el("input",{type:"tel",value:store.get("rider","")}), msg=el("div",{"aria-live":"polite"});
  const go=el("button",{class:"primary",type:"button",onclick:async()=>{
    if(askBiz){ if(!bizName.value.trim()) return msg.replaceChildren(el("p",{class:"msg"},"Add your business name first.")); settings.businessName=bizName.value.trim(); store.set("settings",settings); }
    go.disabled=true; go.textContent="Saving…"; store.set("riderName",name.value); store.set("rider",phone.value);
    try{ const iso=t=>new Date(t).toISOString();
      const r=await rpc("dl_office_create",{p:{biz:settings.businessName,vehicle:settings.vehicle,rider_name:name.value.trim(),rider_phone:phoneIntl(phone.value),start:{...plan.start,name:plan.startName},stops:plan.stops.map((s,i)=>({id:s.id,km:s.km,fee_paid:!!s.fee_paid,name:s.name,phone:phoneIntl(s.phone),lat:s.lat,lng:s.lng,landmark:s.landmark,note:s.note,ghpost:s.ghpost,by:s.by,cash:s.cash===""?null:s.cash,from:iso(result.etas[i].from),to:iso(result.etas[i].to),gap:result.etas[i].gap>40?Math.round(result.etas[i].gap):0}))}},true);
      d.close(); const nm=name.value.trim()||"your rider"; showRun(r.run); popup({icon:"package",title:"Run created",text:"Now send "+nm+" the rider link, then send each customer their own tracking link."});
    }catch(e){ msg.replaceChildren(el("p",{class:"msg bad"},e.message)); go.disabled=false; go.textContent="Create run"; } }},"Create run");
  const d=openDialog("Send this run",el("div",{class:"db stack"},askBiz&&el("label",{},"Your business name",bizName),el("label",{},"Rider or driver name",name),el("label",{},"Their WhatsApp number",phone),el("p",{class:"hint"},"This saves "+plan.stops.length+(plan.stops.length===1?" stop":" stops")+" and makes a private link for the rider and one for each customer."),msg),el("div",{class:"foot"},go));
}
const lateBy=s=>["done","failed"].includes(s.status)?0:Date.now()-new Date(s.eta_to);

/* ---------- runs: progress, chat and records ---------- */
let runPoll=null;
const STATE={waiting:"Waiting",next:"Rider on the way",arrived:"Rider at the gate",done:"Delivered",failed:"Not delivered"};
async function showRuns(){
  auth.then="runs"; const me=await needAccount("business","Sign in to see your runs"); auth.then=""; if(!me) return;
  const box=el("div",{class:"db stack"},el("p",{class:"hint"},"Loading…")), d=openDialog("Runs",box);
  try{ const l=await rpc("dl_office_runs",{},true);
    box.replaceChildren(l.length?el("div",{class:"list"},l.map(r=>el("button",{type:"button",class:"item"+(r.open?" hot":""),onclick:()=>{d.close();showRun(r.id);}},el("b",{},new Date(r.at).toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"})+", "+clock(r.at)+(r.rider?", "+r.rider:"")),el("span",{class:"hint num"},r.done+" of "+r.n+" delivered"+(r.failed?", "+r.failed+" not delivered":"")+(r.ended?", finished":"")),r.open>0&&el("span",{class:"danger"},r.open+(r.open===1?" open problem":" open problems"))))):el("p",{},"No runs yet. Plan a route, then tap Send to rider."),
      el("button",{class:"quiet",type:"button",style:"justify-self:start",onclick:async()=>{ await auth.out(); d.close(); }},"Sign out"));
  }catch(e){ box.replaceChildren(el("p",{class:"msg bad"},e.message)); }
}
const copy=async(t,b)=>{ try{ await navigator.clipboard.writeText(t); const o=b.textContent; b.textContent="Copied"; setTimeout(()=>b.textContent=o,1500); }catch{ openDialog("Copy this",el("div",{class:"db"},el("textarea",{value:t,readOnly:true,rows:10}))); } };
async function showRun(id){
  if(runPoll) runPoll.end(); const box=inbox(); let data=null, open=null, first=true, sig="", seen={};
  const back=()=>{ runPoll.end(); runPoll=null; dispatcher(); };
  const sh=shell(.6), panel=sh.panel, was={}; list=null; mainMap=null;
  $("#app").replaceChildren(sh.root); panel.append(el("div",{class:"body"},el("p",{class:"hint"},"Loading…")));
  const map=await makeMap(sh.host,{center:plan.start}); map.pad=sh.pad; map.areas();
  const riderUrl=()=>appUrl("rider/")+"#t="+data.run.rider_token, custUrl=s=>appUrl("customer/")+"#t="+s.track_token;
  function record(s){ return ["Delivery record: "+(s.name||"Stop "+s.seq),"Run created "+new Date(data.run.created_at).toLocaleString("en-GB")+", rider "+(data.run.rider_name||"not named"),"Status: "+STATE[s.status]+(s.reason?" ("+s.reason+")":""),"Pin: "+s.lat+", "+s.lng+(s.moved_m?" (moved "+s.moved_m+" m by the rider)":""),"Planned "+clock(s.eta_from)+" to "+clock(s.eta_to)+(s.arrived_at?", arrived "+clock(s.arrived_at)+", "+s.arrived_m+" m from the pin":""),"Item "+money(+s.cash)+", delivery fee "+money(+s.fee)+" for "+(+s.km).toFixed(1)+" km"+(s.fee_paid?" (paid before)":""),...data.photos.filter(p=>p.s===s.id).map(p=>PHOTO[p.k]+" photo at "+clock(p.at)+", "+p.far+" m from the "+(p.k==="pickup"?"pickup point":"pin")+" ["+p.la.toFixed(5)+", "+p.lo.toFixed(5)+"]: "+photoUrl(p.id)),s.status==="done"?(s.code_ok?"Customer's code was correct":"No correct code was given"):"","",...box.of(s.id).map(m=>new Date(m.at).toLocaleString("en-GB")+"  "+WHO[m.w]+": "+m.b+(m.la!=null?" ["+m.la.toFixed(5)+", "+m.lo.toFixed(5)+"]":""))].join("\n"); }
  function openStop(s){
    const chat=chatView({me:"office",send:async t=>{ await rpc("dl_office_act",{stop:s.id,act:"say",d:{body:t}},true); await runPoll.now(); }}), head=el("div",{class:"stack"});
    const d=openDialog(s.name||"Stop "+s.seq,el("div",{class:"db",style:"gap:10px"},head,chat.node),"","talk"); open={id:s.id,chat,head}; d.addEventListener("close",()=>open=null); fill();
  }
  function fill(){ if(!open) return; const s=data.stops.find(x=>x.id===open.id); seen[s.id]=box.of(s.id).length; open.chat.set(box.of(s.id));
    const ph=data.photos.filter(p=>p.s===s.id), k=JSON.stringify([s.status,s.dispute,ph.length]); if(open.k===k) return; open.k=k;
    open.head.replaceChildren(el("div",{class:"row"},el("b",{style:"flex:1"},STATE[s.status]),el("button",{type:"button",onclick:e=>copy(record(s),e.target)},"Copy record")),ph.length?el("div",{class:"shots"},ph.map(p=>shot(p,s.name))):"",
      s.dispute==="open"?el("button",{class:"primary",type:"button",onclick:()=>{ const t=el("textarea",{placeholder:"What was agreed"}), m=el("div"), x=openDialog("Settle this problem",el("div",{class:"db stack"},el("p",{},"The rider and the customer will both see what you write. It cannot be changed later."),t,m),el("div",{class:"foot"},el("button",{class:"primary",type:"button",onclick:async()=>{ try{ await rpc("dl_office_act",{stop:s.id,act:"settle",d:{body:t.value}},true); x.close(); runPoll.now(); }catch(e){ m.replaceChildren(el("p",{class:"msg bad"},e.message)); } }},"Mark as settled"))); }},"Settle the problem"):""); }
  /* things the office should act on */
  function alerts(r,S){ const a=[], stale=r.pos_at?Date.now()-new Date(r.pos_at):0; if(r.ended_at) return a;
    for(const s of S) if(s.dispute==="open") a.push([(s.name||"Stop "+s.seq)+": problem reported","bad",()=>openStop(s)]);
    if(r.started_at&&stale>300000) a.push(["No position from the rider for "+Math.round(stale/60000)+" min. The page may be closed.","",null]);
    if(r.started_at) for(const s of S){ const m=Math.round(lateBy(s)/60000); if(m>=5) a.push([(s.name||"Stop "+s.seq)+" is "+m+" min late","",()=>openStop(s)]); }
    for(const p of data.photos) if(p.k==="delivery"&&p.far>150){ const s=S.find(x=>x.id===p.s); a.push([(s.name||"Stop "+s.seq)+": delivery photo was "+fmtD(p.far)+" from the pin","bad",()=>showPhoto(p,s.name)]); }
    return a; }
  function draw(){ const r=data.run, S=data.stops, cur=S.find(s=>s.status==="arrived")||S.find(s=>s.status==="next");
    const m=[{key:"start",lat:r.start_lat,lng:r.start_lng,label:"S",kind:"start",title:"Pickup point"},...S.map(s=>({key:s.id,lat:s.lat,lng:s.lng,label:s.seq,title:s.name,kind:s.status==="done"||s.status==="failed"?s.status:s===cur&&r.started_at?"now":"",click:()=>openStop(s)})),...data.photos.map(p=>camMark(p,(S.find(s=>s.id===p.s)||{}).name))]; if(r.lat!=null) m.push({key:"van",lat:r.lat,lng:r.lng,vehicle:r.vehicle,title:r.vehicle==="car"?"Car":"Motorbike",kind:"van"});
    map.marks(m); map.line(data.track.map(t=>({lat:t[0],lng:t[1]})),[]); if(first){ map.fit(m.filter(x=>x.kind!=="cam")); first=false; }
    const al=alerts(r,S), k=JSON.stringify([S,r.pos_at&&ago(r.pos_at),r.opened_at,r.started_at,r.ended_at,box.of().length,data.photos.length,seen,al.map(a=>a[0])]); if(k===sig) return; sig=k; const at=panel.scrollTop, n=S.filter(s=>s.status==="done").length, money_=S.filter(s=>s.status==="done").reduce((a,s)=>a+toPay(s),0);
    panel.replaceChildren(el("div",{class:"top"},el("h1",{},r.rider_name?r.rider_name+"'s run":"Run"),el("button",{class:"quiet",type:"button",onclick:back},"New plan")),
      el("div",{class:"body"},
        el("div",{class:"figs num"},el("div",{},el("b",{},n+" of "+S.length),el("span",{class:"hint"},"delivered")),el("div",{},el("b",{},S.filter(s=>s.picked_at).length+" of "+S.length),el("span",{class:"hint"},"picked up")),el("div",{},el("b",{},money(money_)),el("span",{class:"hint"},"to collect from rider"))),
        el("p",{class:"hint",style:"margin-bottom:14px"},r.ended_at?"Finished at "+clock(r.ended_at):!r.opened_at?"The rider has not opened the link yet.":!r.started_at?"The rider is picking up packages.":r.pos_at?"Rider seen "+ago(r.pos_at):"Waiting for the rider's position."),
        al.length>0&&el("div",{class:"stack",style:"gap:8px;margin-bottom:16px"},al.map(a=>a[2]?el("button",{class:"chip "+a[1],type:"button",onclick:a[2]},ic("triangle-alert"),a[0]):el("div",{class:"chip "+a[1]},ic("triangle-alert"),a[0]))),
        !r.ended_at&&el("div",{class:"row fill",style:"margin-bottom:20px"},r.rider_phone&&el("a",{class:"btn "+(r.opened_at?"":"primary"),target:"_blank",href:waLink(r.rider_phone,riderText(riderUrl()))},r.opened_at?"Resend rider link":"Send link to rider"),el("button",{type:"button",onclick:e=>copy(riderUrl(),e.target)},"Copy rider link")),
        el("ol",{class:"stops"},S.map(s=>{ const un=box.of(s.id).slice(seen[s.id]||0).filter(x=>x.k==="msg"&&x.w!=="office").length, ph=data.photos.filter(p=>p.s===s.id);
          return el("li",{},el("div",{class:"post "+(s.status==="done"||s.status==="failed"?s.status:s===cur&&r.started_at?"now":"")},s.status==="done"?ic("check"):String(s.seq)),
            el("div",{},el("button",{class:"who",type:"button",onclick:()=>openStop(s)},s.name||s.phone||"Stop "+s.seq),un>0&&el("span",{class:"badge",style:"margin-left:8px"},String(un)),el("div",{class:"eta"},(s.status==="waiting"&&s.picked_at?"Picked up, waiting":s.status==="next"&&!r.started_at?(s.picked_at?"Picked up":"Waiting"):STATE[s.status])+(s.reason?": "+s.reason:"")),
              el("div",{class:"sub num"},"Planned "+clock(s.eta_from)+" to "+clock(s.eta_to)+(s.arrived_at?", arrived "+clock(s.arrived_at):"")),el("div",{class:"sub num"},"Fee "+money(+s.fee)+" for "+(+s.km).toFixed(1)+" km"+(s.fee_paid?" (paid)":"")),
              s.status==="done"&&el("div",{class:s.code_ok?"sub":"late"},s.code_ok?"Code correct":"No code given"),s.moved_m>0&&el("div",{class:"late"},"Rider moved the pin "+fmtD(s.moved_m)),s.dispute==="settled"&&el("div",{class:"sub"},"Problem settled"),
              ph.length>0&&el("div",{class:"shots",style:"margin-top:10px"},ph.map(p=>shot(p,s.name))),
              el("div",{class:"row",style:"margin-top:10px"},el("button",{type:"button",onclick:()=>openStop(s)},ic("message-circle"),"Chat and record"),!["done","failed"].includes(s.status)&&(s.phone?el("a",{class:"btn",target:"_blank",href:waLink(s.phone,customerText(s,custUrl(s),r.rider_name))},"Send tracking"):el("button",{type:"button",onclick:e=>copy(custUrl(s),e.target)},"Copy tracking link")))),el("span")); }))));
    panel.scrollTop=at; }
  /* tell the office what just changed */
  function news(S){ for(const s of S){ const n=s.name||"Stop "+s.seq, o=was[s.id]; if(o){ if(o.st!==s.status){ if(s.status==="arrived") toast("Rider arrived at "+n,{icon:"map-pin"}); if(s.status==="done") toast(n+": delivered",{kind:"ok"}); if(s.status==="failed") toast(n+": not delivered. "+s.reason,{kind:"bad"}); } if(s.dispute==="open"&&o.d!=="open") popup({icon:"triangle-alert",kind:"bad",buzz:1,title:"Problem reported",text:n+" needs you to look at the chat and photos.",actions:[{label:"Open the record",primary:true,on:()=>openStop(data.stops.find(x=>x.id===s.id))},{label:"Later",quiet:true}]}); } was[s.id]={st:s.status,d:s.dispute}; } }
  runPoll=poll(async()=>{ try{ const j=await rpc("dl_office_run",{run:id,since:box.since()},true); if(!j){ panel.replaceChildren(el("div",{class:"body stack"},el("p",{class:"msg bad"},"This run was not found."),el("button",{type:"button",onclick:back},"Back to planning"))); runPoll.end(); return; }
      const had=!!data; data=j; const fresh=box.add(j.msgs); if(!had) j.stops.forEach(s=>seen[s.id]=0); else if(fresh.some(m=>m.w!=="office")) ping(); news(j.stops); draw(); fill();
      for(const s of j.stops) if(s.status==="done"&&s.phone){ const k=phoneIntl(s.phone),b=book[k]; if(!b||b.conf!=="proven"||b.lat!==s.lat||b.lng!==s.lng) remember({phone:s.phone,lat:s.lat,lng:s.lng,landmark:s.landmark,name:s.name,conf:"proven"}); }
    }catch(e){ if(!data) panel.replaceChildren(el("div",{class:"body stack"},el("p",{class:"msg bad"},e.message),el("button",{type:"button",onclick:back},"Back to planning"))); } },6000);
}

/* ---------- links that come back to the office ---------- */
function takeReply(q){
  const s=plan.stops.find(x=>x.id===q.i);
  if(!s||!okLL(q.a,q.o)){ notice={bad:true,text:s?"That pin link is damaged. Ask the customer to send it again.":"This pin belongs to a stop that is not in this browser. Copy the link and paste it into the stop's location box."}; return; }
  Object.assign(s,{lat:q.a,lng:q.o,conf:"customer"}); if(str(q.l)) s.landmark=str(q.l); delete s.status; remember(s); result=null; save();
  notice=inGhana(s)?{text:(s.name||"The customer")+" has set their pin."}:{bad:true,text:(s.name||"The customer")+"'s pin is outside Ghana. Open the stop and check it."};
}
window.onGoogleFail=t=>{ notice={bad:true,text:t}; drawList(); };
begin(async function boot(){
  const m=location.hash.match(/^#(ask|pin)=([\w-]+)/);
  if(m&&m[1]==="ask") return location.replace(appUrl("customer/")+location.hash);
  if(m){ try{ takeReply(unpack(m[2])); }catch{ notice={bad:true,text:"That pin link is incomplete. Ask the customer to send it again."}; } }
  if(location.hash&&!/access_token/.test(location.hash)) history.replaceState(null,"",pageUrl());
  await dispatcher(); const go=auth.back; auth.back="";
  if(go==="runs") showRuns(); if(go==="send"&&plan.start&&plan.stops.length){ await calculate(true); if(result) sendRun(); }
});
