"""Puts the same menu and footer on every white page of the film side. Safe to run again: python3 seo/frame.py
The red film pages (seo/build_seo.js) use the same links in the same order. Change both together."""
import re, os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + "/"
MENU = [("/films/", "Films"), ("/films/top-rated/", "Top rated"), ("/people/", "Cast &amp; crew"), ("/production-houses/", "Production houses"), ("/filmmakers/", "Creator Program")]
SUB = [("/filmmakers/", "Overview"), ("/filmmakers/roles/", "Open Roles"), ("/filmmakers/fund/", "Fund a film"), ("/filmmakers/raise/", "Raise money")]
FOOT = MENU + [("/filmmakers/roles/", "Open Roles"), ("/filmmakers/fund/", "Fund a film"), ("/book/", "Book a shoot"), ("/about.html", "About"), ("/privacy.html", "Privacy"), ("/terms.html", "Terms")]
HOUSE = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z"/></svg>'
CSS = '<link rel="stylesheet" href="/assets/frame.css?v=1">'
row = lambda L, cur=None: "".join(f'<a href="{u}"{" aria-current=page" if u == cur else ""}>{t}</a>' for u, t in L)
def head(at):
    c = at.startswith("/filmmakers/")
    h = f'<header class="tp"><a href="/"><img src="/assets/ams-logo.png" alt="ATMAX STUDIOS" height="40"></a><a class="hb" href="/">{HOUSE}Home</a><nav aria-label="Main">{row(MENU, "/filmmakers/" if c else None)}</nav></header>'
    return h + (f'<nav class="sub" aria-label="Creator Program">{row(SUB, at)}</nav>' if c else "")
def foot():
    return ('<footer class="ffoot">' + row(FOOT) + '<p>Follow ATMAX STUDIOS: <a href="https://www.linkedin.com/company/atmax-studios/" rel="me noopener" target="_blank">LinkedIn</a> · <a href="https://www.youtube.com/@atmaxstudios8821" rel="me noopener" target="_blank">YouTube</a> · <a href="https://www.tiktok.com/@atmaxstudio" rel="me noopener" target="_blank">TikTok</a></p>'
        '<p>Contact: <a href="tel:+233545031981">054 503 1981</a>, <a href="mailto:atmaxstudios@gmail.com">atmaxstudios@gmail.com</a></p><p>© 2026 ATMAX STUDIOS. Made in Ghana.</p></footer>')
def frame(f, at):
    s = open(R + f, encoding="utf8").read()
    s = re.sub(r'<link rel="stylesheet" href="/assets/frame\.css[^>]*>', "", s).replace("</head>", CSS + "</head>", 1)
    s = re.sub(r'<link rel="stylesheet" href="https://fonts\.googleapis\.com[^>]*>\n?', "", s)
    s = re.sub(r'\s*<nav class="(cp wrap|sub)".*?</nav>', "", s, flags=re.S)
    s = re.sub(r"(<body[^>]*>)\s*<header.*?</header>\s*", lambda m: m[1] + "\n" + head(at) + "\n", s, count=1, flags=re.S)
    i = s.rindex("<footer"); j = s.index("</footer>", i) + 9
    open(R + f, "w", encoding="utf8").write(s[:i] + foot() + s[j:])
PAGES = [("about.html", "/about.html"), ("privacy.html", "/privacy.html"), ("terms.html", "/terms.html"), ("404.html", "/404.html")] + [(u[1:] + "index.html", u) for u, _ in SUB]
def run():
    for f, at in PAGES: frame(f, at)
if __name__ == "__main__": run(); print("framed", len(PAGES))
