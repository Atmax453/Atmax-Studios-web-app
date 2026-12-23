/* Our work: pick an area of work, see a few of its best photos, and book from there. Keep each list short. */
const PH={"castle":[2000,1333,"A tour group at the Door of Return, Cape Coast Castle"],"kakum":[2000,1333,"Friends looking out from the canopy walkway"],"assin":[2000,1333,"A couple standing together at the river in Assin Manso"],"nzulezu":[2000,1333,"Visitors walking between the wooden houses on stilts"],"aburi":[2000,1333,"The tour group between tall palms at Aburi Gardens"],"accra":[2000,1333,"A visitor taking a photo of fishing boats in Jamestown"],"square":[1367,2000,"A tour group cheering under the Black Star Gate"],"kumasi":[2000,1333,"Visitors choosing Adinkra cloth"],"nkyin":[2000,1333,"Visitors walking under tall bamboo and white flags"],"lome":[1008,672,"The tour group at the Independence Monument in Lomé"],"palace":[1008,672,"Visitors walking up to the white palace in Lomé"],"marche":[1008,672,"Bright cloth and dresses at the market in Lomé"],"door":[1008,672,"The tour group cheering under the Door of No Return"],"amazon":[1333,2000,"The tour group with flags below the Amazon statue"],"ganvie":[1008,672,"Long painted boats at the edge of the lake"],"he1":[1334,2000,"A couple in kente and gold, she looks up at him"],"po2":[1333,2000,"Two women in kente laughing together"],"naming":[2000,1333,"A chief in kente and gold arriving with his elders"],"dance":[2000,1333,"Two dancers in kente welcoming the group"],"talk":[2000,1333,"A speaker talking to a full room"],"party":[2000,1333,"Guests laughing together at a lunch"],"hug":[1333,2000,"An elder and a guest hugging at a family ceremony"],"clean":[1008,672,"A team in blue shirts cleaning a beach"],"d3":[1920,1080,"A man in a smock during an interview"],"p1":[1333,2000,"A woman smiling in warm evening light"],"p2":[2000,1333,"A woman seated by the sea at night"],"p3":[1500,2000,"A woman in bright trousers at Black Star Square"],"p4":[1333,2000,"A woman in a sun hat on a boat"],"h1":[1333,2000,"A smiling woman in blue and gold kente"],"h2":[1333,2000,"A woman in kente and glasses raising her fist"],"h3":[1333,2000,"A woman in kente standing in a warm hotel hallway"],"h4":[1428,2000,"A man in kente standing tall with one hand on his chest"],"d5":[1920,1080,"A woman lifting her arms and face to the sky in a forest"],"d6":[1920,1080,"Two women in white hugging tightly"],"d7":[1920,1080,"Guests watching a ceremony in front of patterned cloth"],"e1":[1920,1080,"Three elders in printed cloth seated at a ceremony"],"e2":[1920,1080,"People dancing in pink light and smoke at night"],"e3":[1920,1080,"Two men in white holding hands in a river"],"e4":[1920,1080,"Clay heads resting under bamboo"],"e5":[1920,1080,"A woman dancing barefoot on a night dance floor"],"e6":[1920,1080,"Two women in white coming down steps through an arch"],"e7":[1920,1080,"A hand resting on a drum"],"e8":[1920,1080,"Visitors standing in a dark castle passage with light at the end"],"e9":[1920,1080,"Two men wearing kente stoles at a ceremony"],"e10":[1920,1080,"Bare feet in the river"],"e11":[1920,1080,"A woman clapping along to music at night"],"d4":[1920,1080,"A woman in glasses listening during an interview"]};
/* k photo, n name under it, s places to pre-choose as "Region/Place" */
const AREAS0=[
{id:"tour",t:"Tours",d:"One photo from each place. Tap a photo to see it large.",b:"Book a tour",sh:"w",c:{
Ghana:[
{k:"castle",n:"Cape Coast Castle",s:["Central Region/Cape Coast Castle"]},
{k:"kakum",n:"Kakum",s:["Central Region/Kakum Canopy Walk"]},
{k:"assin",n:"Assin Manso",s:["Central Region/Assin Manso Slave River"]},
{k:"nzulezu",n:"Nzulezu",s:["Western Region/Nzulezu Stilt Village"]},
{k:"aburi",n:"Aburi",s:["Eastern Region/Aburi Botanical Gardens"]},
{k:"accra",n:"Jamestown",s:["Greater Accra/Jamestown"]},
{k:"square",n:"Independence Square",s:["Greater Accra/Independence Square"]},
{k:"kumasi",n:"Kumasi",s:["Ashanti Region/Kumasi city"]},
{k:"nkyin",n:"Nkyinkyim Museum",s:[]}],
Togo:[
{k:"lome",n:"Independence Monument",s:["Maritime Region/Independence Monument"]},
{k:"palace",n:"Palais de Lomé",s:["Maritime Region/Palais de Lomé"]},
{k:"marche",n:"Grand Marché",s:["Maritime Region/Grand Marché"]}],
Benin:[
{k:"door",n:"Door of No Return",s:["Atlantique/Door of No Return"]},
{k:"amazon",n:"Amazon Statue",s:["Littoral/Amazon Statue"]},
{k:"ganvie",n:"Ganvie",s:["Atlantique/Ganvie Stilt Village"]}]}},
{id:"heritage",t:"Heritage",d:"Kente, gold and the look of Ghanaian royalty.",b:"Book a heritage photoshoot",sh:"p",p:[{k:"h1"},{k:"he1"},{k:"h2"},{k:"h4"},{k:"po2"},{k:"h3"}]},
{id:"event",t:"Events",d:"Ceremonies, parties, talks and community days.",b:"Book an event",sh:"w",p:[{k:"naming",n:"Naming ceremonies"},{k:"party",n:"Parties"},{k:"talk",n:"Talks and meetings"},{k:"dance",n:"Culture and dance"},{k:"hug",n:"Family"},{k:"clean",n:"Community"}]},
{id:"doc",t:"Documentaries",d:"Real people telling their own stories. These are stills from our filming.",b:"Book a documentary",sh:"w",p:[{k:"d6"},{k:"e1"},{k:"e2"},{k:"e3"},{k:"d7"},{k:"e4"},{k:"d5"},{k:"e5"},{k:"e6"},{k:"e7"},{k:"d3"},{k:"e8"},{k:"e9"},{k:"e10"},{k:"e11"},{k:"d4"}]},
{id:"other",t:"Portraits",d:"Just you, in good light.",b:"Book a portrait shoot",sh:"p",p:[{k:"p1"},{k:"p2"},{k:"p3"},{k:"p4"}]}
];
let wArea="tour",wc="Ghana";
/* the editor can change these sections; without changes the ones above are used */
const areas1=()=>CMS.c.w||AREAS0,hasP=a=>a.c?Object.values(a.c).some(L=>L.length):a.p.length>0;
const seen=()=>areas1().filter(a=>CMS.ED||(a.id==="heritage"||shown().includes(a.id))&&!a.hide&&hasP(a)),ctry=a=>Object.keys(a.c).filter(c=>CMS.ED||a.c[c].length);
const area=()=>{const L=seen();return L.find(a=>a.id===wArea)||L[0]},shots=()=>{const a=area();if(!a)return[];if(!a.c)return a.p;const C=ctry(a);if(!C.includes(wc))wc=C[0];return a.c[wc]||[]};
/* size, description and focus point of a photo, whether it is ours or added in the editor */
const info=x=>{const p=x.u?[x.w,x.h,""]:PH[x.k]||[900,675,""];return{w:p[0],h:p[1],a:x.a??p[2]??"",f:x.f?` style="object-position:${+x.f[0]}% ${+x.f[1]}%"`:""}};
const cImg=c=>{const x=area().c?.[c]?.[0];return CPH[c]?`<img src="img/s-${CPH[c]}.jpg" alt="" width="44" height="44">`:x?`<img class="own" src="${CMS.url(x)}" alt="" width="44" height="44">`:""};
const drawWork=()=>{const r=$("wk");if(r.childElementCount)return;const now=area();if(now)wArea=now.id;
r.innerHTML=`<div class="wrap"><div class="wkt"><h1>Our work</h1></div><div class="wka" role="group" aria-label="Area of work">${seen().map(a=>`<button type="button" data-wa="${a.id}" class="${a.hide?"hid":""}" aria-pressed="${a.id===wArea}">${E(a.t)}</button>`).join("")}</div><div id="wkb" aria-live="polite"></div></div>`;drawArea()};
const drawArea=()=>{const a=area();if(!a){$("wkb").innerHTML="";return}const L=shots();
$("wkb").innerHTML=`<div class="wkc"><div><h2>${E(a.t)}</h2><p>${E(a.d)}</p></div><button type="button" class="btn" data-wb>${E(a.b)}</button></div>${a.c?`<div class="wkn" role="group" aria-label="Country">${ctry(a).map(c=>`<button type="button" data-wc="${E(c)}" aria-pressed="${c===wc}">${cImg(c)}${E(c)}</button>`).join("")}</div>`:""}<div class="wkg ${a.sh} n${L.length} ${L.length>11?"many":""} ${L.length%2?"odd":""}">${L.map((x,i)=>{const p=info(x);return `<button type="button" class="ph1" data-ph="${i}" aria-label="Open photo: ${E(p.a||x.n||a.t)}"><img src="${CMS.url(x)}"${p.f} ${i>5?'loading="lazy"':""} decoding="async" width="${a.sh==="p"?800:900}" height="${a.sh==="p"?1000:675}" alt="${E(p.a)}">${x.n?`<span>${E(x.n)}</span>`:""}</button>`}).join("")}</div>`;self.onWork?.()};
self.workRedraw=()=>{if($("wk").childElementCount){$("wk").innerHTML="";drawWork()}};
/* start a booking for this area, with the place already chosen when there is one */
const bookAt=x=>{const o=dr,a=wArea,sites=x&&x.s||[];dr={...blank(),name:o.name,phone:o.phone,home:o.home,org:o.org,cat:a==="heritage"?"other":a,cs:true};
if(a==="tour"){dr.cos=[wc];dr.pk="t-both";if(sites.length)leg(wc).stops=[...sites]}else dr.pk=a==="heritage"?"heritage":PK0[a];
if(a==="heritage")dr.sc=true;st=a==="heritage"?"dt":a==="event"||a==="doc"?"ev":"sv";far=0;location.hash="book";
setTimeout(()=>{const m=sites.length?`${x.n} is on your list. You choose the date in a moment.`:a==="tour"?`${wc} is chosen. You pick the places in a moment.`:a==="heritage"?"Heritage photoshoot chosen. Pick your date.":"";if(m)toast(m)},60)};
let at=0;const lbx=()=>$("lb"),lbShow=(n,dir)=>{const L=shots();at=(n+L.length)%L.length;const x=L[at],{w,h,a}=info(x),i=$("lbi");i.removeAttribute("src");i.width=w;i.height=h;i.src=CMS.url(x,1);i.alt=a;$("lbt").textContent=x.n||area().t;$("lbn").textContent=`${at+1} of ${L.length}`;$("lbb").textContent=x.s&&x.s.length?"Book this place":area().b;[1,-1].forEach(d=>{new Image().src=CMS.url(L[(at+d+L.length)%L.length],1)});if(dir&&!RM)i.animate([{opacity:.3,transform:`translateX(${dir*36}px)`},{opacity:1,transform:"none"}],{duration:300,easing:EZ})},lbGo=d=>lbShow(at+d,d);
$("wk").addEventListener("click",e=>{const q=s=>e.target.closest(s),p=q("[data-ph]"),a=q("[data-wa]"),c=q("[data-wc]");
if(a){if(a.dataset.wa!==wArea){wArea=a.dataset.wa;$("wk").querySelectorAll("[data-wa]").forEach(b=>b.setAttribute("aria-pressed",b===a));drawArea()}}
else if(c){if(c.dataset.wc!==wc){wc=c.dataset.wc;drawArea();$("wk").querySelector(`[data-wc="${wc}"]`).focus({preventScroll:true})}}
else if(p){lbShow(+p.dataset.ph);lbx().showModal()}else if(q("[data-wb]"))bookAt()});
lbx().addEventListener("click",e=>{const g=e.target.closest("[data-lg]");if(g)lbGo(+g.dataset.lg);else if(e.target.closest("#lbb")){lbx().close();bookAt(shots()[at])}else if(!e.target.closest("#lbi"))lbx().close()});
lbx().addEventListener("keydown",e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();lbGo(d)}});
{let x=null;lbx().addEventListener("pointerdown",e=>x=e.clientX);lbx().addEventListener("pointerup",e=>{if(x===null)return;const m=e.clientX-x;x=null;if(Math.abs(m)>45)lbGo(m<0?1:-1)})}
lbx().addEventListener("close",()=>$("wk").querySelector(`[data-ph="${at}"]`)?.focus());
/* welcome question: asked again at every new visit. The answer only lasts while this tab is open, so a refresh does not ask twice */
{const g=$("gate"),R=document.documentElement,shutG=()=>{R.classList.remove("gate");$("site").inert=false};if(R.classList.contains("gate")){$("site").inert=true;g.focus({preventScroll:true})}
g.addEventListener("click",e=>{const a=e.target.closest("[data-gate]");if(!a)return;if(a.dataset.gate==="book"){e.preventDefault();try{sessionStorage.setItem("atmax_here","book")}catch{}shutG();scrollTo(0,0);if(location.hash!=="#book")location.hash="book"}});
addEventListener("keydown",e=>{if(e.key==="Escape"&&R.classList.contains("gate")&&!CMS.ED)shutG()});addEventListener("hashchange",()=>{if(R.classList.contains("gate"))shutG()})}
/* the service pages link to #start-event and so on: open booking with that choice made */
{const go=()=>{const a=location.hash.match(/^#start-(tour|event|doc|other|heritage)$/)?.[1];if(!a)return;if(a!=="heritage"&&!shown().includes(a)){location.hash="book";return}wArea=a;try{sessionStorage.setItem("atmax_here","book")}catch{}bookAt()};addEventListener("hashchange",go);setTimeout(go,60)}
/* "See Togo photos" on the About page opens that country here */
$("v-about").addEventListener("click",e=>{const b=e.target.closest("[data-abc]");if(b){wArea="tour";wc=b.dataset.abc;$("wk").innerHTML="";location.hash="work"}});
if(location.hash==="#work")draw();
