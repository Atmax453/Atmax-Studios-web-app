/* Words and photos the team changed in the site editor. The site keeps its original words; this file swaps in the changed ones as each screen is drawn.
   c.t original words -> new words, c.i photo file -> {u own photo | k photo in w/, f focus point}, c.w the "Our work" sections (null means the original ones) */
const CMS=(()=>{
const ED=self.name==="atmax-edit",KL="atmax_site_live",KD="atmax_site_draft",KH="atmax_site_versions";
const get=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},put=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
const fix=c=>({t:{},i:{},w:null,...(c||{})}),norm=s=>s.trim().replace(/\s+/g," ");
let c=fix(ED&&get(KD)||get(KL));const IMG={},OT=new WeakMap(),OS=new WeakMap();
/* own photos are kept in the browser's database because they are too big for normal storage */
let dbp;const db=()=>dbp??=new Promise((ok,no)=>{const r=indexedDB.open("atmax_site",1);r.onupgradeneeded=()=>r.result.createObjectStore("img");r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const tx=async(m,f)=>{const s=(await db()).transaction("img",m).objectStore("img");return new Promise((ok,no)=>{const r=f(s);r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})};
const photos=w=>(w||[]).flatMap(a=>a.c?Object.values(a.c).flat():a.p),ids=x=>[...new Set([...Object.values(x.i),...photos(x.w)].map(p=>p.u).filter(Boolean))];
const load=async L=>{let n=0;await Promise.all(L.filter(i=>!IMG[i]).map(async i=>{try{const v=await tx("readonly",s=>s.get(i));if(v){IMG[i]=v;n++}}catch{}}));return n};
const addImg=async(id,v)=>{IMG[id]=v;await tx("readwrite",s=>s.put(v,id))};
/* old photos nobody uses any more are removed */
const tidy=async()=>{try{const keep=new Set([get(KL),get(KD),...(get(KH)||[]).map(v=>v.c)].filter(Boolean).flatMap(x=>ids(fix(x))));for(const k of await tx("readonly",s=>s.getAllKeys()))if(!keep.has(k))await tx("readwrite",s=>s.delete(k))}catch{}};
const NONE="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";
const url=(x,big)=>x.u?(IMG[x.u]?.[big?"l":"s"]||(self.LIVE?LIVE.photo(x.u,big):NONE)):x.k?`w/${x.k}-${big?"l":"s"}.jpg`:"";
/* words that come from bookings or from Settings are never swapped here */
const SKIP="#wkb,.wka,dialog,#toast,.doc,.edx,svg,script,style,textarea,.cal,.pn,.rh,.pcal,#prt,#rsel,option,[data-kd],[data-kg]:not([data-kg='*']),[data-pk],[data-co],[data-h],[data-pl],.whx";
const orig=n=>{const r=OT.get(n);return r&&r.v===n.data?r.o:n.data};
const text=n=>{const p=n.parentElement;if(!p||!n.data.trim()||p.closest(SKIP))return;const o=orig(n),v=c.t[norm(o)],d=v==null?o:o.match(/^\s*/)[0]+v+o.match(/\s*$/)[0];OT.set(n,{o,v:d});if(d!==n.data)n.data=d};
const src0=e=>{const r=OS.get(e),s=e.getAttribute("src")||"";return r&&r.v===s?r.o:s};
const img=e=>{if(e.closest(".ph1,dialog,.edx,.own"))return;const o=src0(e),x=c.i[o],v=x&&url(x,e.width>700||e.getAttribute("width")>700)||o;OS.set(e,{o,v});if(e.getAttribute("src")!==v)e.setAttribute("src",v);const f=x?.f?`${x.f[0]}% ${x.f[1]}%`:"";if(e.style.objectPosition!==f)e.style.objectPosition=f};
const walk=r=>{if(r.nodeType===3)return text(r);if(r.nodeType!==1)return;if(r.tagName==="IMG")img(r);r.querySelectorAll("img").forEach(img);const w=document.createTreeWalker(r,4);while(w.nextNode())text(w.currentNode)};
const busy=()=>ED||Object.keys(c.t).length||Object.keys(c.i).length;
new MutationObserver(L=>{if(!busy())return;for(const m of L){if(m.type==="characterData")text(m.target);else if(m.type==="attributes"){if(m.target.tagName==="IMG")img(m.target)}else m.addedNodes.forEach(walk)}}).observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:["src"]});
const again=()=>{document.body&&walk(document.body);self.workRedraw?.()};
const set=async x=>{c=fix(x);again();if(await load(ids(c)))again()};
load(ids(c)).then(n=>n&&again());
/* the client page picks up new live content while it is open */
if(!ED)addEventListener("storage",e=>{if(e.key===KL)set(get(KL))});
return{ED,KL,KD,KH,get,put,fix,norm,ids,load,addImg,tidy,url,orig,src0,SKIP,IMG,set,photos,get c(){return c}}})();
