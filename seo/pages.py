# Writes about.html, filmmakers/, book/ngo-documentaries.html and the Google part of index.html.
# Business facts come from seo/brand.json. Run: python3 seo/pages.py
import json,re,html,sys
import os;R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')+'/';S='https://atmaxstudios.com';e=html.escape
WA='https://wa.me/233545031981?text='
from urllib.parse import quote
def faq(Q): return '<section><h2>Questions people ask</h2><div class="abq">'+''.join(f'<details><summary>{e(q)}</summary><p>{a}</p></details>' for q,a in Q)+'</div></section>'
strip=lambda t:html.unescape(re.sub('<[^>]+>','',t))
ORG=json.loads(open(R+'seo/brand.json').read())
def business():
    B=ORG;return {"@type":["Organization","ProfessionalService"],"@id":S+"/#org","name":B["name"],"alternateName":B["alternateName"],"url":S+"/","logo":{"@type":"ImageObject","url":B["logo"]},"image":S+"/assets/og.jpg","slogan":B["slogan"],"description":B["description"],"email":B["email"],"telephone":B["phone"],"address":{"@type":"PostalAddress","addressRegion":"Central Region","addressCountry":"GH"},"areaServed":[{"@type":"Country","name":c} for c in B["areaServed"]],"knowsAbout":B["knowsAbout"],"founder":{"@id":S+"/#founder"},"sameAs":B["sameAs"],"contactPoint":{"@type":"ContactPoint","contactType":"customer support","email":B["email"],"telephone":B["phone"],"availableLanguage":["en"]},
     "hasOfferCatalog":{"@type":"OfferCatalog","name":"What ATMAX STUDIOS offers","itemListElement":[{"@type":"Offer","itemOffered":{"@type":"Service","name":n,"url":S+u}} for n,u in B["services"]]}}
def founder(): f=ORG["founder"];return {"@type":"Person","@id":S+"/#founder","name":f["name"],"jobTitle":f["jobTitle"],"description":f["description"],"worksFor":{"@id":S+"/#org"},"url":S+"/about.html","sameAs":f["sameAs"]}
def site(): return {"@type":"WebSite","@id":S+"/#site","name":ORG["name"],"alternateName":ORG["alternateName"],"url":S+"/","publisher":{"@id":S+"/#org"},"inLanguage":"en"}
def page(path,title,desc,img,body,extra,here,prefix=''):
    url=S+path;ld={"@context":"https://schema.org","@graph":extra}
    nav=''.join(f'<a href="{u}"{" aria-current=page" if u==here else ""}>{t}</a>' for u,t in [('/book/','Book a shoot'),('/films/','Films'),('/filmmakers/','For filmmakers'),('/about.html','About')])
    return f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
<link rel="canonical" href="{url}"><meta name="robots" content="index,follow,max-image-preview:large">
<link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="icon" type="image/png" href="/icon-192.png" sizes="192x192"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:site_name" content="ATMAX STUDIOS"><meta property="og:type" content="website"><meta property="og:title" content="{e(title.split(" | ")[0])}"><meta property="og:description" content="{e(desc)}"><meta property="og:url" content="{url}"><meta property="og:image" content="{S+img}"><meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">{json.dumps(ld,ensure_ascii=False).replace("<","\\u003c")}</script>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Albert+Sans:wght@400;500;600;700&family=Montserrat:wght@800&display=swap">
<link rel="stylesheet" href="/book/style.css"><style>
.gn{{display:flex;flex-wrap:wrap;gap:0 22px}}.gn a{{color:#000;text-decoration:none;font-weight:600;padding:12px 0;border-bottom:3px solid transparent}}.gn a:hover,.gn [aria-current]{{border-color:var(--red)}}.gh1{{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:4px 24px;padding-block:14px}}.gh1 .logo{{color:#000;text-decoration:none}}.gf{{border-top:1px solid var(--line);margin-top:80px;padding-block:26px 40px;display:flex;flex-wrap:wrap;gap:4px 20px}}.gf a{{color:#000;padding:8px 0}}.gf p{{width:100%;color:var(--soft);margin-top:8px}}.stp{{counter-reset:n;list-style:none;margin:28px 0 0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:22px}}.stp li{{counter-increment:n;border-top:3px solid #000;padding-top:14px;font-size:17px}}.stp li::before{{content:counter(n);font-weight:700;color:var(--act);font-size:26px;display:block}}.stp b{{display:block;font-size:22px;margin-bottom:4px}}.txt{{max-width:68ch;font-size:18px;margin-top:14px;line-height:1.6}}.txt a,.abq a{{color:#000;font-weight:600}}.txt li{{list-style:disc;margin:6px 0 6px 22px}}@media(max-width:900px){{.stp{{grid-template-columns:1fr 1fr}}}}@media(max-width:560px){{.gn{{gap:0 16px}}.gn a{{font-size:15px}}.stp{{grid-template-columns:1fr}}.ab section{{margin-top:60px}}}}
</style></head><body>
<header class="wrap gh1"><a class="logo" href="/" aria-label="ATMAX STUDIOS, home"><b>ATMAX</b><span>STUD<i>ı</i>OS</span></a><nav class="gn" aria-label="Main">{nav}</nav></header>
<main><article class="wrap ab sv">{body}</article></main>
<footer class="wrap gf"><a href="/book/">Book a shoot</a><a href="/book/ngo-documentaries.html">NGOs and organisations</a><a href="/films/">Films</a><a href="/filmmakers/">For filmmakers</a><a href="/people/">Cast and crew</a><a href="/about.html">About</a><a href="/privacy.html">Privacy</a><a href="/terms.html">Terms</a><p>ATMAX STUDIOS, Ghana. <a href="tel:+233545031981">054 503 1981</a>, <a href="mailto:atmaxstudios@gmail.com">atmaxstudios@gmail.com</a></p></footer>
</body></html>
'''
im=lambda f,a,w=2000,h=1333:f'<img src="/book/w/{f}-l.jpg" alt="{e(a)}" width="{w}" height="{h}" loading="lazy" decoding="async">'
card=lambda f,a,t,u,p:f'<div>{im(f,a)}<h3><a href="{u}">{t}</a></h3><p>{p}</p></div>'
# ---------- About ----------
Q=[("What does ATMAX STUDIOS do?","We take photos, film events, make documentaries and produce African films. We also run this website, where people watch African films and filmmakers earn from theirs."),
("How do I choose the best photographer in Ghana for my event?",'Look at real photos from events like yours, ask who will be there on the day, and get the price and the terms in writing before you pay. You can <a href="/book/#work">see our work</a>, and our booking page shows your invoice before you send a request.'),
("Do you work outside Ghana?","Yes. We have worked in Togo and Benin. You can also ask us to shoot in Côte d'Ivoire and Burkina Faso when you book."),
("Do you work with NGOs and community projects?",'Yes. We film project stories, field visits, training and community events. <a href="/book/ngo-documentaries.html">See what we do for NGOs</a>.'),
("How do I pay for a shoot?","You pay nothing when you send a request. After we accept it, a 50% deposit secures your date and the balance is due before you get your final files."),
("Can I earn money from my film here?",'Yes. Viewers pay to watch, and the film owner gets a share of each payment. We agree the share with you before the film goes live. <a href="/filmmakers/">See how it works</a>.'),
("How do I watch films on ATMAX STUDIOS?",'Create a free account, choose a film and press play. Some films can be free. For the others you pay per film with Mobile Money or card, in Ghana cedis. <a href="/films/">See the films</a>.')]
faqld=lambda Q:{"@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":strip(a)}} for q,a in Q]}
soc=' '.join(f'<a href="{u}" rel="me noopener" target="_blank">{n}</a>' for u,n in zip(ORG["sameAs"],["LinkedIn","YouTube","TikTok"]))
about=f'''<header class="svh"><div><h1>Photography, video and African films</h1><p class="ab1">ATMAX STUDIOS is a photo and film company in Ghana. We shoot across West Africa, and we run a website where people watch African films and filmmakers earn from theirs.</p><p class="abb"><a class="btn" href="/book/">Book a shoot</a><a class="btn o" href="/films/">Watch films</a></p></div><img src="/book/w/naming-l.jpg" alt="A chief in kente and gold arriving with his elders at a naming ceremony in Ghana" width="2000" height="1333"></header>
<section><h2>What do you need?</h2><div class="ab3 six">
{card('party','Guests laughing together at a lunch','Events and weddings','/book/event-photography.html','Weddings, naming ceremonies, parties, funerals, conferences and launches.')}
{card('d3','A man in a smock during a documentary interview','NGOs and organisations','/book/ngo-documentaries.html','Project films, impact stories and photos for reports and donors.')}
{card('kakum','Visitors on the canopy walkway at Kakum','Tours and travel','/book/tour-photography.html','A photo or video team that travels with you or your group.')}
{card('h1','A woman in kente and gold raising her fist','Heritage and portraits','/book/heritage-photoshoot.html','Kente and gold in the style of Ghanaian royalty, or just you in good light.')}
{card('talk','A speaker talking to a full room','Business video','/book/#start-other','Adverts, social media clips and company films.')}
<div><img src="/assets/welcome/s1.jpg" alt="Two people walking between palm trees in the film TRESPASS" width="1100" height="733" loading="lazy" decoding="async"><h3><a href="/filmmakers/">Filmmakers</a></h3><p>Put your film online and earn each time someone pays to watch.</p></div>
</div></section>
<section class="svt"><div><h2>Where we work</h2><p>Ghana is home. We have also worked in Lomé in Togo, and in Ouidah, Cotonou and Ganvie in Benin. You can ask us to come to Côte d'Ivoire and Burkina Faso too.</p></div><div><h2>Who we are</h2><p>ATMAX STUDIOS was founded by Atanga Maxwell, a Ghanaian photographer, filmmaker and visual storyteller. He directed <a href="/films/trespass-1/" style="color:#000;font-weight:600">TRESPASS</a>, a horror film you can watch here.</p></div></section>
{faq(Q)}
<section class="abz"><h2>Tell us what you are planning</h2><a class="btn" href="/book/">Book a shoot</a></section>
<section><h2>Contact</h2><p class="txt">ATMAX STUDIOS, Ghana<br>Phone and WhatsApp: <a href="{WA+quote('Hello ATMAX STUDIOS, ')}">054 503 1981</a><br>Email: <a href="mailto:atmaxstudios@gmail.com">atmaxstudios@gmail.com</a><br>Follow us: {soc}</p></section>
<section id="google"><h2>Signing in with Google</h2><p class="txt">You can create an account with an email address and password, or choose <b>Continue with Google</b>. When you use Google, the website receives only your <b>email address and basic profile</b> from your Google Account. We use it for one purpose: to create your ATMAX STUDIOS account and sign you in, so your list, viewing progress and purchases are kept safely under your account. We do not read your Google contacts, files or emails, we do not post for you, and we do not sell your information. Read our <a href="/privacy.html">Privacy Policy</a> and <a href="/terms.html">Terms of Service</a>.</p></section>'''
open(R+'about.html','w').write(page('/about.html','About ATMAX STUDIOS | Photography, Video and African Films in Ghana','A photo and film company in Ghana. We cover events, make documentaries for NGOs, travel with tours across West Africa, and stream African films.','/assets/og.jpg',about,[{"@type":"AboutPage","@id":S+"/about.html","url":S+"/about.html","name":"About ATMAX STUDIOS","about":{"@id":S+"/#org"}},site(),business(),founder(),faqld(Q)],'/about.html'))
# ---------- Filmmakers ----------
pitch='Hello ATMAX STUDIOS, I want to put my film on your website.\n\nFilm title:\nLength:\nGenre:\nWhat it is about, in 2 lines:\nTrailer link:\nDo you own the film?'
Q=[("How do filmmakers get paid?","Viewers pay to watch your film with Mobile Money or card. You get a share of each payment, sent to your Mobile Money or bank account."),
("How big is my share?","It depends on the film, for example its length and file size. We agree it with you before the film goes live, so you know it from the start."),
("How much money can my film make?","We cannot promise an amount. It depends on how many people pay to watch and on the price of the film. Sharing your film page with your own audience helps a lot."),
("Can I join without a production house?","Yes. Solo filmmakers and production houses can both join."),
("Do I have to send my full script or film first?","No. Start with a short pitch: the title, the length, two lines about the story and a trailer link."),
("Which films can I send?","African short films, features, series and documentaries that you own or have permission to show.")]
fm=f'''<header class="svh"><div><h1>Earn money from your film</h1><p class="ab1">Put your African film, series or documentary on ATMAX STUDIOS. People pay to watch it, and you get a share of every payment.</p><p class="abb"><a class="btn" href="{WA+quote(pitch)}" target="_blank" rel="noopener">Pitch your film on WhatsApp</a><a class="btn o" href="mailto:atmaxstudios@gmail.com?subject={quote('Film pitch')}&amp;body={quote(pitch)}">Email your pitch</a></p></div><img src="/assets/welcome/s1.jpg" alt="Two people walking between palm trees in the film TRESPASS" width="1100" height="733"></header>
<section><h2>How it works</h2><ol class="stp"><li><b>Pitch it</b>Tell us the title, the length and the story in two lines, with a trailer link.</li><li><b>Agree the terms</b>We agree your share and the price to watch before anything goes online.</li><li><b>Go live</b>Your film gets its own page, with a poster, a trailer and your cast and crew.</li><li><b>Get paid</b>Each time someone pays to watch, your share is recorded and paid to you.</li></ol></section>
<section class="svt"><div><h2>What your film gets</h2><p>A page people can find on Google and share on WhatsApp. Payment by Mobile Money or card in Ghana cedis. Ratings and comments from people who watched it.</p></div><div><h2>For actors and crew</h2><p>Everyone credited in a film can have a profile with their photo, their films and their ratings. <a href="/people/" style="color:#000;font-weight:600">See cast and crew</a>.</p></div></section>
{faq(Q)}
<section class="abz"><h2>Have a film ready?</h2><a class="btn" href="{WA+quote(pitch)}" target="_blank" rel="noopener">Pitch your film</a></section>'''
import os;os.makedirs(R+'filmmakers',exist_ok=True)
open(R+'filmmakers/index.html','w').write(page('/filmmakers/','Earn Money From Your Film in Africa | ATMAX STUDIOS','Filmmakers in Ghana and across Africa: put your film online, get paid when people watch, and agree your share before it goes live.','/assets/welcome/s1.jpg',fm,[{"@type":"WebPage","@id":S+"/filmmakers/","url":S+"/filmmakers/","name":"Earn money from your film","isPartOf":{"@id":S+"/#site"},"about":{"@id":S+"/#org"}},{"@type":"Service","name":"Film distribution and streaming for African filmmakers","serviceType":"Film distribution","provider":{"@id":S+"/#org"},"areaServed":"Africa","url":S+"/filmmakers/"},faqld(Q)],'/filmmakers/'))
# ---------- NGOs ----------
Q=[("What can you make for our NGO?","Short documentaries, project and impact films, interviews, training and event coverage, and photos for reports, websites and social media."),
("Which countries do you cover?","Ghana, Togo and Benin, where we have worked. You can also ask us to come to Côte d'Ivoire and Burkina Faso when you book."),
("How do you treat the people you film?","We ask people if they are happy to be photographed or filmed before we begin. If your organisation has its own consent forms or child safeguarding rules, send them with your request so we can plan around them."),
("Can we get an invoice before we approve the budget?","Yes. Your invoice shows when you book, and you can download it as a PDF before you pay anything.")]
ngo=f'''<header class="svh"><div><h1>Video and photography for NGOs in West Africa</h1><p class="ab1">Show donors and communities what your project changed. We film the people it reached, in their own words.</p><p class="abb"><a class="btn" href="/book/#start-doc">Book a film or photo team</a></p></div><img src="/book/w/d3-l.jpg" alt="A man in a smock during a documentary interview" width="1920" height="1080"></header>
<section class="svt"><div><h2>What we make</h2><p>Project documentaries, impact stories, interviews, field visits, training days, community events and launches. You can book video, photos or both.</p></div><div><h2>What you can use it for</h2><p>Donor reports, fundraising, annual reports, your website, social media and screenings in the community.</p></div></section>
<section><h2>From our work</h2><div class="ab3 svp">{im('talk','A speaker talking to a full room')}{im('e1','Three elders in printed cloth seated at a ceremony',1920,1080)}{im('dance','Two dancers in kente welcoming a group')}</div></section>
{faq(Q)}
<section class="abz"><h2>Tell us about your project</h2><a class="btn" href="/book/#start-doc">Start booking</a></section>'''
open(R+'book/ngo-documentaries.html','w').write(page('/book/ngo-documentaries.html','NGO Video, Documentary and Photography in Ghana | ATMAX STUDIOS','Project films, impact stories and photos for NGOs in Ghana, Togo and Benin. Book online and see your invoice before you pay.','/book/w/d3-l.jpg',ngo,[{"@type":"Service","name":"NGO documentary video and photography","serviceType":"Documentary film and photography","provider":{"@id":S+"/#org"},"areaServed":[{"@type":"Country","name":c} for c in ["Ghana","Togo","Benin"]],"url":S+"/book/ngo-documentaries.html","image":S+"/book/w/d3-l.jpg"},faqld(Q)],''))
# ---------- home page head ----------
T='ATMAX STUDIOS | Photography, Video and African Films';D='Photo and film company in Ghana. Book photography, video and documentaries across West Africa, watch African films online, or earn from your own film.'
s=open(R+'index.html').read()
ld='<script type="application/ld+json">'+json.dumps({"@context":"https://schema.org","@graph":[site(),business(),founder()]},ensure_ascii=False).replace('<','\\u003c')+'</script>'
for a,b in [(r'<title>.*?</title>',f'<title>{T}</title>'),(r'(<meta name="description" content=").*?(")',None),(r'<script type="application/ld\+json">.*?</script>',ld),(r'<noscript><h1>.*?</noscript>','<noscript><h1>ATMAX STUDIOS</h1><p>Photography, video and African films from Ghana.</p><p><a href="/book/">Book a shoot</a>, <a href="/films/">Watch films</a>, <a href="/filmmakers/">Earn from your film</a>, <a href="/people/">Cast and crew</a>, <a href="/about.html">About</a></p></noscript>')]:
    n=len(re.findall(a,s,re.S));assert n==1,(a,n);s=re.sub(a,(lambda m:b) if b else (lambda m:m[1]+D+m[2]),s,flags=re.S)
for k,v in [('og:title','ATMAX STUDIOS | Photography, Video and African Films'),('og:description',D),('og:image',S+'/assets/og.jpg')]: s,n=re.subn(f'(property="{k}" content=")[^"]*',lambda m:m[1]+v,s);assert n==1,k
s=s.replace('<meta name="twitter:card" content="summary">','<meta name="twitter:card" content="summary_large_image">').replace('name="twitter:image" content="https://atmaxstudios.com/icon-512.png"','name="twitter:image" content="https://atmaxstudios.com/assets/og.jpg"')
open(R+'index.html','w').write(s)
for n,t,d in [('home',T,D)]: print(len(t),len(d))
