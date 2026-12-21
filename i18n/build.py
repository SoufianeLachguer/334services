"""Génère fr/, es/ et ar/ à partir des pages anglaises (index.html, forecast.html).
Usage : python3 i18n/build.py   (depuis la racine du dépôt)
Les traductions sont dans i18n/<langue>.json, indexées par le texte anglais."""
import html, json, re, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = "https://soufianelachguer.github.io/334services/"
FLAG = {"fr": "fr", "es": "es", "ar": "sa"}
missing = set()

def tr_text(s, d):
    out, pos = [], 0
    for m in re.finditer(r"<(script|style)\b.*?</\1>|<[^>]+>", s, re.S):
        seg = s[pos:m.start()]
        key = html.unescape(seg.strip())
        if key and re.search("[A-Za-z]", key):
            if key in d:
                seg = seg.replace(seg.strip(), html.escape(d[key], quote=False))
            else:
                missing.add(key)
        out.append(seg)
        tag = m.group(0)
        if not tag.startswith(("<script", "<style")):
            def attr(a):
                v = html.unescape(a.group(2))
                if v in d: return f'{a.group(1)}="{html.escape(d[v], quote=True)}"'
                return a.group(0)
            tag = re.sub(r'\b(alt|aria-label|placeholder|data-need|title|content)="([^"]*)"', attr, tag)
        out.append(tag)
        pos = m.end()
    out.append(s[pos:])
    return "".join(out)

def build(lang, page):
    t = json.load(open(os.path.join(ROOT, "i18n", lang + ".json"), encoding="utf-8"))
    s = open(os.path.join(ROOT, page), encoding="utf-8").read()
    s = re.sub(r"<!--redir-->.*?<!--/redir-->\n?", "", s, flags=re.S)
    s = tr_text(s, t["text"])
    for en, x in t["js"].items():
        s = s.replace(en, x)
    if page == "forecast.html":
        s = re.sub(r'const LOC = "en-GB";\nconst TX = \{.*?\n\};\n', lambda _: t["demo"], s, flags=re.S)
    # chemins : les pages traduites vivent dans un sous-dossier
    for f in ("photo.jpg",):
        s = s.replace(f'"{f}"', f'"../{f}"')
    s = s.replace('href="index.html"', 'href="./"').replace('src="flags/', 'src="../flags/').replace('src="vendor/', 'src="../vendor/').replace('"logo.svg"', '"../logo.svg"')
    s = re.sub(r'href="(fr|es|ar)/', r'href="../\1/', s)
    s = s.replace('hreflang="en" lang="en"', 'hreflang="en" lang="en"').replace('<a href="./" hreflang="en"', '<a href="../" hreflang="en"')
    s = s.replace('<a href="forecast.html" hreflang="en"', '<a href="../forecast.html" hreflang="en"')
    s = s.replace('<summary aria-label', '<summary data-x aria-label', 1)
    s = re.sub(r'(<summary data-x[^>]*><img src="(?:\.\./)?flags/)gb', r'\g<1>' + FLAG[lang], s, count=1).replace("<summary data-x ", "<summary ")
    url = BASE + lang + "/" + ("" if page == "index.html" else page)
    s = re.sub(r'(<link rel="canonical" href=")[^"]*', r"\g<1>" + url, s)
    s = re.sub(r'(<meta property="og:url" content=")[^"]*', r"\g<1>" + url, s)
    s = s.replace('<html lang="en">', f'<html lang="{lang}"' + (' dir="rtl"' if lang == "ar" else "") + ">")
    if lang == "ar":
        s = s.replace("</style>", 'body,h1,h2,h3,.disp,b.big,button,input,textarea,select,.qdoc,.qdoc h2,.qdoc strong,.qdoc b,.qdoc .stamp span:not([dir]){font-family:"Noto Kufi Arabic",system-ui,sans-serif!important;letter-spacing:0!important}\n.qdoc{font-size:11px;line-height:1.45}.qdoc td{padding:4px 8px}.qdoc h2{margin:16px 0 6px}.qdoc .stamp{right:auto!important;left:56px;bottom:52px}\n</style>\n<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@400;600;800&display=swap">', 1)
    os.makedirs(os.path.join(ROOT, lang), exist_ok=True)
    open(os.path.join(ROOT, lang, page), "w", encoding="utf-8").write(s)

for lang in ("fr", "es", "ar"):
    for page in ("index.html", "forecast.html", "quote.html"):
        build(lang, page)
skip = {"334 Services", "EN", "English", "Français", "Español", "SL", "Soufiane Lachguer", "Soufiane LACHGUER", "Python", "SQL", "Scala", "LightGBM", "LLM/RAG", "Power BI", "n8n", "LLM", "RAG", "Random Forest", "LSTM", "ARIMA", "334service@gmail.com", "LinkedIn", "ERP", "CRM", "Data & AI", "334 Services · Soufiane Lachguer", "334service@gmail.com · soufianelachguer.github.io/334services", "NDA", "Budget", "Format", "Service", "Client", "Date:", "Email", "Sector", "Phone", "City", "Country", "Company", "Size", "History", "Data & AI Engineer | Forward Deployed Engineer", "Forward deployed engineering", "Forward deployed", "Forward Deployed Engineer", "SNCF Voyageurs, TER, 2024-2025", "SNCF Voyageurs, Transilien, 2024", "Forecast", "0 °C"}
left = sorted(missing - skip)
print("Untranslated:", left if left else "none")
