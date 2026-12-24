import re
"""Génère le site à partir des sources anglaises de src/.
  en -> racine (langue par défaut, x-default), fr -> fr/, es -> es/, ar -> ar/
Usage : python3 i18n/build.py   (depuis la racine du dépôt)
Les traductions sont dans i18n/<langue>.json, indexées par le texte anglais."""
import hashlib, html, json, re, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import textpages
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CFG = json.load(open(os.path.join(ROOT, "site.config.json"), encoding="utf-8"))
BASE = CFG["base"]
# valeurs écrites dans les sources : remplacées à la fin par celles de site.config.json
DEFAULTS = {"base": "https://soufianelachguer.github.io/334services/", "email": "334service@gmail.com", "cal": "https://cal.com/services-334-6i5db9/", "linkedin": "https://www.linkedin.com/company/334-services/"}
LOCALES = {"en": ["en", "en-GB", "en-US", "en-CA"], "fr": ["fr", "fr-FR", "fr-BE", "fr-LU", "fr-CH", "fr-CA"], "es": ["es", "es-ES"], "ar": ["ar", "ar-SA", "ar-QA", "ar-AE", "ar-BH", "ar-JO"]}
LANGS = ("fr", "en", "es", "ar")
FLAG = {"fr": "fr", "en": "gb", "es": "es", "ar": "sa"}
NAME = {"fr": "Français", "en": "English", "es": "Español", "ar": "العربية"}
CODE = {"fr": "FR", "en": "EN", "es": "ES", "ar": "AR"}
ARIA = {"fr": "FR, Langue : Français", "en": "EN, Language: English", "es": "ES, Idioma: Español", "ar": "AR، اللغة: العربية"}
SVCP = tuple("service-%s.html" % k for k in ("fde", "software", "responder", "predict", "automation", "site", "seo", "saas-3d"))
IMMP = ("index.html", "about.html") + SVCP
FULL = ("index.html", "forecast.html", "about.html") + SVCP
SMALL = ("support.html", "privacy.html", "legal.html", "terms.html", "cookies.html")
missing = set()
SIMT = json.load(open(os.path.join(ROOT, "i18n", "sims.json"), encoding="utf-8"))  # titles of the simulations, written by immersive/gen_pages.py
FAQT = json.load(open(os.path.join(ROOT, "i18n", "faq.json"), encoding="utf-8"))  # written by immersive/gen_pages.py from faq.js

def langs_of(page): return LANGS
def folder(l): return "" if l == "en" else l + "/"
def url(l, page): return BASE + folder(l) + ("" if page == "index.html" else page)
def rel(cur, l, page):
    p = "" if page == "index.html" else page
    if cur == l: return p or "./"
    return ("" if cur == "en" else "../") + folder(l) + p
def prefix(l): return "" if l == "en" else "../"
def menu(cur, page):
    P = prefix(cur)
    items = "".join(f'<li><a href="{rel(cur, l, page)}" hreflang="{l}" lang="{l}"><img src="{P}flags/{FLAG[l]}.svg" alt="" width="22" height="15"> {NAME[l]}</a></li>' for l in langs_of(page))
    return f'<details class="lang"><summary aria-label="{ARIA[cur]}"><img src="{P}flags/{FLAG[cur]}.svg" alt="" width="22" height="15"> {CODE[cur]}</summary><ul>{items}</ul></details>'
def seo(cur, page):
    alts = "".join(f'<link rel="alternate" hreflang="{c}" href="{url(l, page)}">' for l in langs_of(page) for c in LOCALES[l]) + f'<link rel="alternate" hreflang="x-default" href="{url("en", page)}">'
    return f'{alts}\n<link rel="canonical" href="{url(cur, page)}">\n<meta property="og:url" content="{url(cur, page)}">'

def tr_text(s, d):
    out, pos = [], 0
    for m in re.finditer(r"<(script|style)\b.*?</\1>|<[^>]+>", s, re.S):
        seg = s[pos:m.start()]
        key = html.unescape(seg.strip())
        if key and (key in d or re.search("[A-Za-z]", key)):
            if key in d: seg = seg.replace(seg.strip(), html.escape(d[key], quote=False))
            else: missing.add(key)
        out.append(seg)
        tag = m.group(0)
        if not tag.startswith(("<script", "<style")):
            def attr(a):
                v = html.unescape(a.group(2))
                if v in d: return f'{a.group(1)}="{html.escape(d[v], quote=True)}"'
                if re.search("[A-Za-z]{3}", v) and a.group(1) in ("alt", "aria-label", "placeholder", "title") or (a.group(1) == "content" and len(v) > 40 and " " in v and "http" not in v):
                    missing.add("[attr] " + v)
                return a.group(0)
            tag = re.sub(r'\b(alt|aria-label|placeholder|data-need|title|content)="([^"]*)"', attr, tag)
        out.append(tag)
        pos = m.end()
    out.append(s[pos:])
    return "".join(out)

def ver(f): return hashlib.sha1(open(os.path.join(ROOT, f), "rb").read()).hexdigest()[:8]
# browsers keep files 10 minutes: a content hash in the address stops a new page from loading an old style or script
VER = {f: ver(f) for f in ("app.js", "sub.js", "sims.js", "sims3d.js", "sims.css", "imm.css", "fx.css", "fx.js", "chat.js", "fonts/fonts.css", "fonts/imm.css")}
def finish(s, lang, page, pdir):
    """Étapes communes : chemins, menu, SEO, langue, police arabe."""
    P = prefix(lang)
    if lang != "en":
        for f in ("photo.jpg",): s = s.replace(f'"{f}"', f'"{P}{f}"')
        s = s.replace('srcset="img/', f'srcset="{P}img/').replace('src="img/', f'src="{P}img/').replace('src="flags/', f'src="{P}flags/').replace('src="vendor/', f'src="{P}vendor/').replace('"logo.svg"', f'"{P}logo.svg"').replace('"logo-h.svg"', f'"{P}logo-h.svg"').replace('href="img/', f'href="{P}img/').replace('href="demos/', f'href="{P}demos/')
    s = s.replace("video/call-en", f"video/call-{lang}")  # one film per language
    if lang != "en": s = s.replace('src="video/', f'src="{P}video/').replace('poster="video/', f'poster="{P}video/')
    s = re.sub(r'(href="[^"]*demos/[^"]*\?l=)en"', rf'\g<1>{lang}"', s)  # the demonstrations speak the language of the page
    IM = page in IMMP
    if IM and lang != "en":
        for f in ("app.js", "sub.js", "sims.js", "sims3d.js", "sims.css", "imm.css", "fonts/fonts.css", "fonts/imm.css", "fonts/mona-latin.woff2", "fonts/unbounded-latin.woff2", "img/hero-334.webp", "img/hero-334-m.webp"): s = s.replace(f'"{f}"', f'"{P}{f}"')
    if page != "index.html": s = s.replace('href="index.html#', 'href="./#')
    if IM and page != "index.html": s = re.sub(r"(<title>[^<]*)</title>", r"\1 | 334 Services</title>", s, count=1)
    s = s.replace('href="index.html"', 'href="./"')
    s = s.replace("<!--LANGMENU-->", menu(lang, page)).replace("<!--SEO-->", seo(lang, page))
    s = s.replace('<html lang="en">', f'<html lang="{lang}"' + (' dir="rtl"' if lang == "ar" else "") + (' class="imm"' if IM else f' class="dk{" ix" if page == "classic.html" else ""}"') + '>')
    if not IM: s = s.replace("</head>", f'<link rel="stylesheet" href="{P}fx.css">\n</head>', 1).replace("</body>", f'<script defer src="{P}fx.js"></script>\n</body>', 1)
    s = s.replace("</body>", f'<script defer src="{P}chat.js"></script>\n</body>', 1)  # questions and answers, bottom right of every page
    if lang == "ar":
        s = s.replace("</style>", '.hero h1{font-size:clamp(1.9rem,3.4vw,3rem)!important;line-height:1.4!important}\nbody,h1,h2,h3,.disp,b.big,button,input,textarea,select,.qdoc,.qdoc h2,.qdoc strong,.qdoc b,.qdoc .stamp span:not([dir]){font-family:"Noto Kufi Arabic",system-ui,sans-serif!important;letter-spacing:0!important}\n.qdoc{font-size:11px;line-height:1.45}.qdoc td{padding:4px 8px}.qdoc h2{margin:16px 0 6px}.qdoc .stamp{right:auto!important;left:56px;bottom:52px}\n</style>\n<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@400;600;800&display=swap">', 1)
    s = s.replace("__FORM_ENDPOINT__", CFG.get("formEndpoint", "")).replace("__AI_ENDPOINT__", CFG.get("aiEndpoint", ""))
    # polices hébergées sur le site (aucune requête vers Google)
    s = re.sub(r'<link rel="preconnect"[^>]*fonts\.g[^>]*>\n?', "", s)
    first = [True]
    def _font(m):
        if first[0]: first[0] = False; return f'<link rel="stylesheet" href="{prefix(lang)}fonts/fonts.css">'
        return ""
    s = re.sub(r'<link rel="stylesheet" href="https://fonts\.googleapis\.com[^>]*>', _font, s)
    for k, dv in DEFAULTS.items():
        if CFG[k] != dv: s = s.replace(dv, CFG[k])
    for f, v in VER.items(): s = s.replace(f'"{P}{f}"', f'"{P}{f}?v={v}"')
    d = ROOT if lang == "en" else os.path.join(ROOT, lang)
    os.makedirs(d, exist_ok=True)
    if lang == "ar":  # keep the brand in reading order inside right-to-left text
        head_, body_ = s.split("<body", 1)
        s = head_ + "<body" + "".join(x if x.startswith(("<script", "<style")) else re.sub(r">([^<>]*334 Services[^<>]*)<", lambda m: ">" + m.group(1).replace("334 Services", "\u2066334 Services\u2069") + "<", x) for x in re.split(r"(<script.*?</script>|<style.*?</style>)", body_, flags=re.S))
    open(os.path.join(d, page), "w", encoding="utf-8").write(s)

def build(lang, page):
    s = open(os.path.join(ROOT, "src", page), encoding="utf-8").read()
    if lang != "en" or page != "index.html": s = re.sub(r"<!--redir-->.*?<!--/redir-->\n?", "", s, flags=re.S)
    if lang != "en":
        t = json.load(open(os.path.join(ROOT, "i18n", lang + ".json"), encoding="utf-8"))
        s = tr_text(s, {**FAQT[lang], **SIMT[lang], **t["text"]})
        for en, x in t["js"].items(): s = s.replace(en, x)
        if page == "forecast.html":
            s = re.sub(r'const LOC = "en-GB";\nconst TX = \{.*?\n\};\n', lambda _: t["demo"], s, flags=re.S)
    if page in ("classic.html", "index.html"):
        qa = re.findall(r'<details class="faq"><summary>(.*?)</summary><p>(.*?)</p></details>', s, re.S)
        ld = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": html.unescape(q), "acceptedAnswer": {"@type": "Answer", "text": html.unescape(a)}} for q, a in qa]}
        s = s.replace("<!--FAQLD-->", '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False) + "</script>")
    finish(s, lang, page, None)

GC = '<script data-goatcounter="https://334services.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>'
SNIP = re.search(r"<script>\(function\(\)\{var m=document.*?</script>", open(os.path.join(ROOT, "src", "classic.html"), encoding="utf-8").read(), re.S).group(0)
def build_text(lang, page):
    c = textpages.PAGES[page]; d = c[lang]
    s = f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{d["title"]} | 334 Services</title>
<meta name="description" content="{d["desc"]}">
<meta name="robots" content="{c["robots"]}">
<link rel="icon" href="logo.svg">
<!--SEO-->
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&family=Public+Sans:wght@400;600&display=swap">
<style>
{textpages.CSS}
</style>
{GC}
</head>
<body>
<a class="skip" href="#main">{textpages.SKIP[lang]}</a>
<header class="hd"><div class="in">
  <div class="top"><a class="brand" href="./"><img src="logo-h.svg" alt="334 Services" width="188" height="30"></a><a class="back" href="./">{textpages.BACK[lang]}</a><!--LANGMENU--></div>
  <h1>{d["h1"]}</h1>
  <p class="intro">{d["intro"]}</p>
</div></header>
<main class="page" id="main">
{textpages.body(d["sections"])}
</main>
<footer class="ft"><div class="in">{textpages.footer_nav(lang, page)}<small>334 Services · Soufiane Lachguer</small></div></footer>
{SNIP}
</body>
</html>
'''
    finish(s, lang, page, None)

for lang in LANGS:
    for page in FULL: build(lang, page)
for page in SMALL:
    for lang in LANGS: build_text(lang, page)
for l in LANGS:
    d = ROOT if l == "en" else os.path.join(ROOT, l)
    for old, to in (("immersive.html", "./"), ("classic.html", "./"), ("quote.html", "./#contact")):  # former pages: straight to the current one
        open(os.path.join(d, old), "w").write('<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>334 Services</title><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=' + to + '"></head><body><a href="' + to + '">334 Services</a></body></html>\n')
# stubs /en/ (ancien chemin) et 404 multilingue
os.makedirs(os.path.join(ROOT, "en"), exist_ok=True)
for page in FULL + SMALL + ("quote.html",):
    target = "../" + {"index.html": "", "quote.html": "#contact"}.get(page, page)
    open(os.path.join(ROOT, "en", page), "w", encoding="utf-8").write(f'<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>334 Services</title><meta name="robots" content="noindex"><link rel="canonical" href="{url("en", page)}"><meta http-equiv="refresh" content="0; url={target}"></head><body><a href="{target}">334 Services</a></body></html>\n')
open(os.path.join(ROOT, "404.html"), "w", encoding="utf-8").write('''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Page not found | 334 Services</title><meta name="robots" content="noindex"><style>body{font:1.1rem/1.6 system-ui,sans-serif;background:#e9e4e0;color:#172a39;padding:2rem;max-width:36rem;margin:auto}a{color:#172a39;font-weight:700;display:inline-block;padding:.6rem 0}p{margin:.5rem 0}</style></head><body><p><img src="/334services/logo-h.svg" alt="334 Services" width="188" height="30"></p><h1>Page not found</h1><p><a href="/334services/">Back to 334 Services</a></p><p lang="fr"><a href="/334services/fr/">Retour à l'accueil (Français)</a></p><p lang="es"><a href="/334services/es/">Volver al inicio (Español)</a></p><p lang="ar" dir="rtl"><a href="/334services/ar/">العودة إلى الصفحة الرئيسية</a></p></body></html>\n''')
# sitemap
out = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">']
for page in FULL + SMALL:
    for l in langs_of(page):
        out.append(f"  <url><loc>{url(l, page)}</loc><lastmod>2026-12-23</lastmod>")
        for l2 in langs_of(page): out.append(f'    <xhtml:link rel="alternate" hreflang="{l2}" href="{url(l2, page)}"/>')
        out.append(f'    <xhtml:link rel="alternate" hreflang="x-default" href="{url("en", page)}"/>')
        out.append("  </url>")
out.append("</urlset>")
open(os.path.join(ROOT, "sitemap.xml"), "w").write("\n".join(out).replace(DEFAULTS["base"], BASE) + "\n")
open(os.path.join(ROOT, "robots.txt"), "w").write(f"User-agent: *\nAllow: /\n\nSitemap: {BASE}sitemap.xml\n")
skip = {"+0.5 %", "+1.0 %", "+1.6 %", "+3.0 %", "+3.3 %", "-4.0 %", "-7.8 %", "0.5K", "0K", "1.5K", "1K", "2.5K", "2K", "C", "D", "E", "F", "G", "H", "v", "Aptos Narrow", "Power BI", "Gmail", "Facebook", "Instagram", "TikTok", "Rennes", "fx", "G10", "B", "I", "U", "A", "X", "SL", "#N/A", "#REF!", "Lille", "Lyon", "Nantes", "Nice", "Paris", "report_v3_FINAL_final2.xlsx", "[attr] Soufiane Lachguer", "334 Services", "EN", "English", "Français", "Español", "SL", "Soufiane Lachguer", "Soufiane LACHGUER", "Python", "SQL", "Scala", "LightGBM", "LLM/RAG", "Power BI", "n8n", "LLM", "RAG", "Random Forest", "LSTM", "ARIMA", "334service@gmail.com", "LinkedIn", "ERP", "CRM", "Data & AI", "334 Services · Soufiane Lachguer", "334service@gmail.com · soufianelachguer.github.io/334services", "NDA", "Budget", "Format", "Service", "Client", "Date:", "Email", "Sector", "Phone", "City", "Country", "Company", "Size", "History", "Forward deployed engineering", "Forward Deployed Engineer", "Forecast", "0 °C"}
left = sorted(m for m in missing if m not in skip)
print("Untranslated:", left if left else "none")
