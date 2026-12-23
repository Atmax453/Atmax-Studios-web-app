/* Makes assets/mail/notes.mjs, the one file the send_notes function uses. Run: node supabase/mail/build.mjs
   Run it again, then redeploy send_notes, after changing the invoice (book/bill.js, book/shared.js) or an email. No client data or passwords go in here. */
import fs from "fs";
const R = (p) => fs.readFileSync(new URL("../../" + p, import.meta.url), "utf8"), font = (n) => fs.readFileSync(new URL(`../../book/fonts/${n}.ttf`, import.meta.url)).toString("base64");
const F = Object.fromEntries(["400Regular", "600SemiBold", "800ExtraBold"].map((n) => [`fonts/${n}.ttf`, font(n)]));
fs.writeFileSync(new URL("../../assets/mail/notes.mjs", import.meta.url), `// Built by supabase/mail/build.mjs. Do not edit by hand.
const FONTS=${JSON.stringify(F)};
const PDFLIB=(()=>{const exports={},module={exports};(function(){${R("book/jspdf.js")}
}).call(globalThis);return module.exports.jsPDF?module.exports:exports.jsPDF?exports:globalThis.jspdf})();
const SITECODE=new Function("jspdf","self","document","window","parent","matchMedia","localStorage","sessionStorage","location","navigator","addEventListener","fetch","innerWidth",${JSON.stringify(R("book/shared.js") + "\n" + R("book/bill.js") + "\nreturn{set:x=>{DB=x},DB:()=>DB,calc,facts,pdf,GH,pk,isT,daysOf,meetOf,intl,dueT,trBy,PAYUS,quoted,biz}")});
const site=(src)=>{const el={getContext:()=>null,style:{},classList:{add(){},toggle(){}},append(){}},doc={getElementById:()=>null,createElement:()=>el,documentElement:el,head:el,body:el,addEventListener(){},querySelector:()=>null,querySelectorAll:()=>[]},self={jspdf:PDFLIB};self.parent=self;
const X=SITECODE(PDFLIB,self,doc,self,self,()=>({matches:true,addEventListener(){}}),{getItem:()=>null,setItem(){}},{getItem:()=>null,setItem(){}},{hash:"",search:""},{},()=>{},async u=>({arrayBuffer:async()=>Uint8Array.from(atob(FONTS[u]),c=>c.charCodeAt(0)).buffer}),1000);
const D={...X.DB(),bk:[src.b],cl:{},cap:{}};D.set={...src.pub.set,momo:src.momo||"",momoName:src.momoName||""};for(const k of ["pk","places","kinds","ops","rule","txt"])if(src.pub[k])D[k]=src.pub[k];X.set(D);return{...X,DB:D}};
${R("supabase/mail/owner.mjs")}
${R("supabase/mail/client.mjs")}
export async function make(p,src,now){if(p.bk)return src?client(p,src,now):null;let html;if(p.data?.b?.length)try{html=booking(p,now)}catch(e){console.error("layout",e)}return{subject:String(p.subject||"ATMAX STUDIOS"),html:html||plain(p),text:p.body+"\\n\\n"+p.label+": "+p.link,files:[]}}
`);
