"""Génère le site à partir des sources anglaises de src/.
  fr -> racine (langue par défaut), en -> en/, es -> es/, ar -> ar/
Usage : python3 i18n/build.py   (depuis la racine du dépôt)
Les traductions sont dans i18n/<langue>.json, indexées par le texte anglais."""
import html, json, re, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import textpages
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = "https://soufianelachguer.github.io/334services/"
LANGS = ("fr", "en", "es", "ar")
FLAG = {"fr": "fr", "en": "gb", "es": "es", "ar": "sa"}
NAME = {"fr": "Français", "en": "English", "es": "Español", "ar": "العربية"}
CODE = {"fr": "FR", "en": "EN", "es": "ES", "ar": "AR"}
ARIA = {"fr": "Langue : Français", "en": "Language: English", "es": "Idioma: Español", "ar": "اللغة: العربية"}
FULL = ("index.html", "forecast.html", "quote.html")
SMALL = ("support.html", "legal.html", "privacy.html")
missing = set()

def langs_of(page): return LANGS if page in FULL else ("fr", "en")
def folder(l): return "" if l == "fr" else l + "/"
def url(l, page): return BASE + folder(l) + ("" if page == "index.html" else page)
def rel(cur, l, page):
    p = "" if page == "index.html" else page
    if cur == l: return p or "./"
    return ("" if cur == "fr" else "../") + folder(l) + p
def prefix(l): return "" if l == "fr" else "../"
def menu(cur, page):
    P = prefix(cur)
    items = "".join(f'<li><a href="{rel(cur, l, page)}" hreflang="{l}" lang="{l}"><img src="{P}flags/{FLAG[l]}.svg" alt="" width="22" height="15"> {NAME[l]}</a></li>' for l in langs_of(page))
    return f'<details class="lang"><summary aria-label="{ARIA[cur]}"><img src="{P}flags/{FLAG[cur]}.svg" alt="" width="22" height="15"> {CODE[cur]}</summary><ul>{items}</ul></details>'
def seo(cur, page):
    alts = "".join(f'<link rel="alternate" hreflang="{l}" href="{url(l, page)}">' for l in langs_of(page)) + f'<link rel="alternate" hreflang="x-default" href="{url("fr", page)}">'
    return f'{alts}\n<link rel="canonical" href="{url(cur, page)}">\n<meta property="og:url" content="{url(cur, page)}">'

def tr_text(s, d):
    out, pos = [], 0
    for m in re.finditer(r"<(script|style)\b.*?</\1>|<[^>]+>", s, re.S):
        seg = s[pos:m.start()]
        key = html.unescape(seg.strip())
        if key and re.search("[A-Za-z]", key):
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

def finish(s, lang, page, pdir):
    """Étapes communes : chemins, menu, SEO, langue, police arabe."""
    P = prefix(lang)
    if lang != "fr":
        for f in ("photo.jpg",): s = s.replace(f'"{f}"', f'"{P}{f}"')
        s = s.replace('src="flags/', f'src="{P}flags/').replace('src="vendor/', f'src="{P}vendor/').replace('"logo.svg"', f'"{P}logo.svg"')
        for sp in ("support.html", "legal.html", "privacy.html"):
            if lang in ("es", "ar"): s = s.replace(f'href="{sp}"', f'href="../en/{sp}"')
    s = s.replace('href="index.html"', 'href="./"')
    s = s.replace("<!--LANGMENU-->", menu(lang, page)).replace("<!--SEO-->", seo(lang, page))
    s = s.replace('<html lang="en">', f'<html lang="{lang}"' + (' dir="rtl"' if lang == "ar" else "") + ">")
    if lang == "ar":
        s = s.replace("</style>", 'body,h1,h2,h3,.disp,b.big,button,input,textarea,select,.qdoc,.qdoc h2,.qdoc strong,.qdoc b,.qdoc .stamp span:not([dir]){font-family:"Noto Kufi Arabic",system-ui,sans-serif!important;letter-spacing:0!important}\n.qdoc{font-size:11px;line-height:1.45}.qdoc td{padding:4px 8px}.qdoc h2{margin:16px 0 6px}.qdoc .stamp{right:auto!important;left:56px;bottom:52px}\n</style>\n<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@400;600;800&display=swap">', 1)
    d = os.path.join(ROOT, folder(lang)) if lang != "fr" else ROOT
    os.makedirs(d, exist_ok=True)
    open(os.path.join(d, page), "w", encoding="utf-8").write(s)

def build(lang, page):
    s = open(os.path.join(ROOT, "src", page), encoding="utf-8").read()
    if lang != "fr": s = re.sub(r"<!--redir-->.*?<!--/redir-->\n?", "", s, flags=re.S)
    if lang != "en":
        t = json.load(open(os.path.join(ROOT, "i18n", lang + ".json"), encoding="utf-8"))
        s = tr_text(s, t["text"])
        for en, x in t["js"].items(): s = s.replace(en, x)
        if page == "forecast.html":
            s = re.sub(r'const LOC = "en-GB";\nconst TX = \{.*?\n\};\n', lambda _: t["demo"], s, flags=re.S)
    finish(s, lang, page, None)

GC = '<script data-goatcounter="https://334services.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>'
SNIP = re.search(r"<script>\(function\(\)\{var m=document.*?</script>", open(os.path.join(ROOT, "src", "index.html"), encoding="utf-8").read(), re.S).group(0)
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
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@700;800&family=Instrument+Sans:wght@400;600&display=swap">
<style>
{textpages.CSS}
</style>
{GC}
</head>
<body>
<div class="page">
  <div class="top"><a href="./">{textpages.BACK[lang]}</a><!--LANGMENU--></div>
  <h1>{d["h1"]}</h1>
  <p class="intro">{d["intro"]}</p>
{textpages.body(d["sections"])}
</div>
{SNIP}
</body>
</html>
'''
    finish(s, lang, page, None)

for lang in LANGS:
    for page in FULL: build(lang, page)
for page in SMALL:
    for lang in ("fr", "en"): build_text(lang, page)
# anciennes adresses /fr/... : redirection vers la racine
os.makedirs(os.path.join(ROOT, "fr"), exist_ok=True)
for page in FULL:
    tgt = "../" + ("" if page == "index.html" else page)
    open(os.path.join(ROOT, "fr", page), "w", encoding="utf-8").write(f'<!DOCTYPE html>\n<html lang="fr"><head><meta charset="utf-8"><title>334 Services</title><meta name="robots" content="noindex"><link rel="canonical" href="{BASE}{"" if page == "index.html" else page}"><meta http-equiv="refresh" content="0; url={tgt}"></head><body><p><a href="{tgt}">334 Services</a></p></body></html>\n')
# sitemap
out = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">']
for page in FULL + ("support.html", "privacy.html"):
    for l in langs_of(page):
        out.append(f"  <url><loc>{url(l, page)}</loc><lastmod>2026-12-21</lastmod>")
        for l2 in langs_of(page): out.append(f'    <xhtml:link rel="alternate" hreflang="{l2}" href="{url(l2, page)}"/>')
        out.append(f'    <xhtml:link rel="alternate" hreflang="x-default" href="{url("fr", page)}"/>')
        out.append("  </url>")
out.append("</urlset>")
open(os.path.join(ROOT, "sitemap.xml"), "w").write("\n".join(out) + "\n")
skip = {"334 Services", "EN", "English", "Français", "Español", "SL", "Soufiane Lachguer", "Soufiane LACHGUER", "Python", "SQL", "Scala", "LightGBM", "LLM/RAG", "Power BI", "n8n", "LLM", "RAG", "Random Forest", "LSTM", "ARIMA", "334service@gmail.com", "LinkedIn", "ERP", "CRM", "Data & AI", "334 Services · Soufiane Lachguer", "334service@gmail.com · soufianelachguer.github.io/334services", "NDA", "Budget", "Format", "Service", "Client", "Date:", "Email", "Sector", "Phone", "City", "Country", "Company", "Size", "History", "Forward deployed engineering", "Forward Deployed Engineer", "Forecast", "0 °C"}
left = sorted(m for m in missing if m not in skip)
print("Untranslated:", left if left else "none")
