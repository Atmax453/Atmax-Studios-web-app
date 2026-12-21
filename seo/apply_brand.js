// Writes brand + founder structured data and the About contact block from seo/brand.json.
// Run: node seo/apply_brand.js   (safe to run again)
const fs=require("fs"),path=require("path"),root=path.join(__dirname,"..");
const B=JSON.parse(fs.readFileSync(path.join(__dirname,"brand.json"),"utf8"));
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");
const urls=a=>(a||[]).filter(u=>/^https?:\/\//i.test(u));
const org={"@type":"Organization","@id":B.url+"#org",name:B.name,alternateName:B.alternateName,url:B.url,logo:{"@type":"ImageObject",url:B.logo},image:B.logo,description:B.description,email:B.email,telephone:B.phone,areaServed:B.country,address:{"@type":"PostalAddress",addressCountry:B.country},founder:{"@id":B.url+"#founder"},contactPoint:{"@type":"ContactPoint",contactType:"customer support",email:B.email,telephone:B.phone,areaServed:B.country,availableLanguage:["en"]}};
if(urls(B.sameAs).length)org.sameAs=urls(B.sameAs);
const per={"@type":"Person","@id":B.url+"#founder",name:B.founder.name,jobTitle:B.founder.jobTitle,description:B.founder.description,worksFor:{"@id":B.url+"#org"},url:B.url+"about.html"};
if(urls(B.founder.sameAs).length)per.sameAs=urls(B.founder.sameAs);
const graph=[{"@type":"WebSite","@id":B.url+"#site",name:B.name,url:B.url,publisher:{"@id":B.url+"#org"},inLanguage:"en"},org,per];
const ld='<script type="application/ld+json">'+JSON.stringify({"@context":"https://schema.org","@graph":graph}).replace(/</g,"\\u003c")+"</script>";
// home page
let f=path.join(root,"index.html"),h=fs.readFileSync(f,"utf8");
h=h.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/,()=>ld);fs.writeFileSync(f,h);
// about page
const links=[...urls(B.sameAs).map(u=>[u,"Brand"]),...urls(B.founder.sameAs).map(u=>[u,"Founder"])];
const lab=u=>{try{const x=new URL(u).hostname.replace(/^www\./,"");const m={"instagram.com":"Instagram","linkedin.com":"LinkedIn","youtube.com":"YouTube","youtu.be":"YouTube","facebook.com":"Facebook","tiktok.com":"TikTok","x.com":"X / Twitter","twitter.com":"X / Twitter"};return m[x]||x}catch(e){return u}};
const li=a=>urls(a).map(u=>`<a href="${esc(u)}" rel="me noopener" target="_blank">${esc(lab(u))}</a>`).join(" &middot; ");
const block=`<!--brand:start-->
<h2>Who runs ATMAX STUDIOS</h2>
<p>ATMAX STUDIOS was founded by <b>${esc(B.founder.name)}</b>, a Ghanaian content creator and entrepreneur. ATMAX STUDIOS is both a media production agency and the film streaming website you are on now, run by the same team.</p>
${urls(B.sameAs).length?`<p><b>ATMAX STUDIOS online:</b> ${li(B.sameAs)}</p>`:""}${urls(B.founder.sameAs).length?`<p><b>${esc(B.founder.name)} online:</b> ${li(B.founder.sameAs)}</p>`:""}
<h2>Contact</h2>
<p>ATMAX STUDIOS, Ghana<br>Email: <a href="mailto:${esc(B.email)}">${esc(B.email)}</a><br>Phone: <a href="tel:${esc(B.phone)}">${esc(B.phoneDisplay)}</a></p>
<!--brand:end-->`;
f=path.join(root,"about.html");let a=fs.readFileSync(f,"utf8");
if(a.includes("<!--brand:start-->"))a=a.replace(/<!--brand:start-->[\s\S]*?<!--brand:end-->/,()=>block);
else a=a.replace(/<h2>Contact<\/h2>\s*<p>[\s\S]*?<\/p>/,()=>block);
a=a.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/,"");
a=a.replace("</head>",ld+"</head>");
fs.writeFileSync(f,a);console.log("brand applied; brand links:",urls(B.sameAs).length,"founder links:",urls(B.founder.sameAs).length);
