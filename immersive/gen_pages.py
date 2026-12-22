"""Generates src/index.html (home), src/about.html and src/service-*.html from the content of src/classic.html.
Run:  python3 immersive/gen_pages.py   then   python3 i18n/build.py
No text is invented here: every sentence comes from classic.html or is a new string translated in i18n/*.json."""
import re, os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + "/"
src = open(R + "src/classic.html", encoding="utf-8").read()
TX = open(R + "immersive/tx.html", encoding="utf-8").read()

def g(rx):
    m = re.search(rx, src, re.S); return m.group(0) if m else ""
def inner(tag, cls, x):
    m = re.search(r'<%s class="%s">(.*?)</%s>' % (tag, cls, tag), x, re.S); return m.group(1) if m else ""
def plain(x): return re.sub(r"<[^>]+>", "", x).replace("&amp;", "&").strip()

SLUG = {"s-fde": "fde", "s-software": "software", "s-responder": "responder", "s-predict": "predict", "s-auto": "automation", "s-site": "site", "s-seo": "seo"}
svcs = re.findall(r'<article class="svc[^"]*" id="(s-[a-z]+)">(.*?)</article>', src, re.S)
assert len(svcs) == 7
SV = []
for i, (sid, x) in enumerate(svcs):
    x2 = re.sub(r"<svg.*?</svg>", "", x, flags=re.S)
    d = dict(i=i, sid=sid, slug=SLUG[sid], page="service-%s.html" % SLUG[sid])
    d["name"] = re.sub(r"^\d+\s*·\s*", "", inner("p", "name", x2).strip())
    d["h3"] = re.search(r"<h3>(.*?)</h3>", x2, re.S).group(1)
    d["pb"] = inner("p", "pb", x2); d["entry"] = inner("p", "entry", x2)
    d["dl"] = inner("ul", "dl", x2); d["steps"] = inner("ol", "steps", x2)
    d["links"] = re.findall(r'<a class="(?:btn|lnk)" href="([^"]*)"[^>]*>(.*?)</a>', inner("p", "go", x2), re.S)
    SV.append(d)

projs = re.findall(r'<article class="case proj"><figure class="pv".*?<img src="([^"]*)"[^>]*alt="([^"]*)".*?<div class="ptxt">(.*?)</div></article>', src, re.S)
assert len(projs) == 8
plans = re.findall(r'<article class="case"><h3>(.*?)</h3><p class="price">(.*?)</p><p>(.*?)</p><p class="inc">(.*?)</p></article>', src, re.S)
assert len(plans) == 5

CAL = "https://cal.com/services-334-6i5db9/quick-call"
ARW = lambda d: '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="%s" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>' % d
LEFT, RIGHT = ARW("M15 5l-7 7 7 7"), ARW("M9 5l7 7-7 7")

def nav(home):
    p = "" if home else "./"
    items = [("svc", "Services"), ("work", "Projects"), ("pricing", "Pricing"), ("contact", "Contact")]
    return '<nav class="nv" aria-label="Sections">' + "".join('<a href="%s#%s" data-s="%s"%s>%s</a>' % (p, k, k, ' aria-current="true"' if (not home and k == "svc" and PAGE_SVC) else "", t) for k, t in items) + "</nav>"

PAGE_SVC = False
def head(title, desc, extra="", og=True):
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#172a39">
<link rel="icon" href="logo.svg">
<link rel="stylesheet" href="fonts/fonts.css">
<link rel="stylesheet" href="imm.css">
<!--SEO-->
{extra}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
'''

def header(home):
    return '<header class="hd"><a class="brand" href="./"><img src="logo.svg" alt="" width="28" height="28"> 334 Services</a>' + nav(home) + "<!--LANGMENU--></header>\n"

PROG = '<div id="prog" aria-hidden="true"><span class="pbar"><i></i></span><b>0%</b></div>\n'
FOOT = '<p class="foot">334 Services, by Soufiane Lachguer · Paris, France · <a href="support.html">Support</a> · <a href="legal.html">Legal notice</a> · <a href="terms.html">Terms</a> · <a href="privacy.html">Privacy</a> · <a href="cookies.html">Cookies</a> · <a href="classic.html">Classic version</a></p>'
GCS = g(r'<script data-goatcounter[^>]*></script>')
PROFILE_ALT = "Soufiane Lachguer"

# ------------------------------------------------------------------ HOME
# opening screen: once per visit, CSS only (it always ends, even if app.js fails)
LDJS = '<script>try{if(sessionStorage.getItem("334ld"))document.documentElement.className+=" nl";sessionStorage.setItem("334ld","1")}catch(e){}</script>'
CH = lambda d: '<svg viewBox="0 0 34 56" aria-hidden="true"><path d="%s" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>' % d
LOADER = '<div id="ld" aria-hidden="true"><div class="ld-l" dir="ltr"><span class="ld-a">' + CH("M28 6L6 28l22 22") + '</span><span class="ld-n"><b>334</b><b>334</b></span><span class="ld-b">' + CH("M6 6l22 22L6 50") + '</span></div></div>\n'
# exploded view: what an AI assistant is made of, top layer first
I = lambda d: '<svg viewBox="0 0 48 48" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">%s</g></svg>' % d
LAY = [("Conversation", "Your team or your clients ask in plain words", I('<path d="M8 10h32v22H22l-8 7v-7H8z"/><path d="M16 18h16M16 24h10"/>')),
       ("Rules", "What it may answer, and when a person takes over", I('<path d="M24 6l15 6v11c0 9-6 15-15 19-9-4-15-10-15-19V12z"/><path d="M17 24l5 5 9-10"/>')),
       ("AI model", "Chosen for the task, and replaceable later", I('<rect x="14" y="14" width="20" height="20" rx="4"/><path d="M20 6v8M28 6v8M20 34v8M28 34v8M6 20h8M6 28h8M34 20h8M34 28h8"/>')),
       ("Your documents", "It answers from your files and shows the source", I('<path d="M12 6h16l8 8v28H12z"/><path d="M28 6v8h8M18 24h12M18 31h12"/>')),
       ("Connections", "Email, calendar, CRM or ERP", I('<circle cx="12" cy="24" r="5"/><circle cx="36" cy="12" r="5"/><circle cx="36" cy="36" r="5"/><path d="M17 22l14-8M17 26l14 8"/>')),
       ("Monitoring", "Answers, errors and costs you can check", I('<path d="M6 40h36M12 40V26M21 40V14M30 40V22M39 40V8"/>'))]
XR = "".join(f'<li style="--i:{i}"><b>{a}</b><span>{b}</span></li>' for i, (a, b, c) in enumerate(LAY))
XL = "".join(f'<span class="xl{" hot" if i == 2 else ""}" style="--i:{i}">{c}</span>' for i, (a, b, c) in enumerate(LAY))
XRAY = f'''<section id="inside" class="cream"><div class="blk xr-g">
  <div class="xr-t"><h2>What is inside an AI assistant</h2>
    <p class="ab-p">Six parts, built and tested one by one. Scroll to take it apart and put it back together.</p>
    <p class="h-cta"><a class="pill solid" href="service-responder.html">See AI assistants</a></p></div>
  <div class="xr"><div class="xr-s" aria-hidden="true"><div class="xr-i">{XL}</div></div><ol class="xr-l">{XR}</ol></div>
</div></section>
'''
S, CC, CP, PD = [], [], [], []
for d in SV:
    S.append(f'<article class="sv-item" data-i="{d["i"]}" id="{d["sid"]}"><p class="sv-n">{d["name"]}</p><h3>{d["h3"]}</h3><p class="sv-pb">{d["pb"]}</p><p class="sv-pr">{d["entry"]}</p><p class="sv-go"><a class="pill" href="{d["page"]}">Discover this service</a></p></article>')
for i, (img, alt, t) in enumerate(projs):
    h3 = re.search(r"<h3>(.*?)</h3>", t, re.S).group(1); need = re.search(r'<p class="need">(.*?)</p>', t, re.S).group(1)
    tm = re.search(r'<ul class="tools">(.*?)</ul>', t, re.S); tools = re.findall(r"<li>(.*?)</li>", tm.group(1), re.S) if tm else ["Python", "Forecast"]
    where = re.search(r'<p class="where">(.*?)</p>', t, re.S); did = re.search(r'<ul class="did">(.*?)</ul>', t, re.S)
    prv = re.search(r'<p class="proves">(.*?)</p>', t, re.S); go2 = re.search(r'<p class="go"><a class="btn" href="([^"]*)"', t, re.S)
    CC.append(f'<figure class="cc" data-i="{i}"><img src="{img}" alt="{alt}" loading="lazy" width="1600" height="1000"></figure>')
    CP.append(f'<div class="cap" data-i="{i}"><h3>{h3}</h3><p class="wneed">{need}</p><p class="wtool">{" · ".join("<span>"+x+"</span>" for x in tools[:3])}</p><p><button type="button" class="pill solid" data-open="{i}">See the details</button></p></div>')
    cta = f'<p class="pj-cta"><a class="pill solid" href="{go2.group(1) if go2 else "quote.html"}">Request a similar project</a> <a class="pill" href="{CAL}">Book 15 minutes</a></p>'
    PD.append(f'<div class="pj-data" data-i="{i}" hidden><div class="pj-img"><img src="{img}" alt="{alt}" width="1600" height="1000">{cta}</div><div class="pj-body"><p class="where">{where.group(1) if where else ""}</p><h3>{h3}</h3><h4>The need</h4><p>{need}</p><h4>What I did</h4><ul class="did">{did.group(1) if did else ""}</ul><h4>The result</h4><p class="ph">{{Result to add: figures, time saved, client feedback}}</p><ul class="tools">{"".join("<li>"+x+"</li>" for x in tools)}</ul><p class="proves">{prv.group(1) if prv else ""}</p></div></div>')
PL = [f'<div class="pr"><h3>{a}</h3><p class="pp">{b}</p><p class="pd">{c}</p><p class="pi">{d}</p></div>' for a, b, c, d in plans]

HEAD_SEO = "\n".join(filter(None, [g(r'<meta property="og:type"[^>]*>'), g(r'<meta property="og:site_name"[^>]*>'), g(r'<meta property="og:title"[^>]*>'), g(r'<meta property="og:description"[^>]*>'), g(r'<meta property="og:image"[^>]*>'), g(r'<meta name="twitter:card"[^>]*>'), g(r'<!--redir-->.*?<!--/redir-->'), g(r'<script type="application/ld\+json">\s*\{"@context":"https://schema.org","@type":"ProfessionalService".*?</script>'), GCS]))
home = head(re.search(r"<title>(.*?)</title>", src).group(1), re.search(r'<meta name="description" content="([^"]*)"', src).group(1), HEAD_SEO + LDJS) + LOADER + header(True) + PROG + '<canvas id="gl" aria-hidden="true"></canvas>\n<main id="main">\n' + f'''<section class="h" id="hero">
  <div class="h-in">
    <h1><span class="ln"><span>An AI engineer</span></span><span class="ln"><span>inside your team</span></span></h1>
    <p class="h-sub"><strong>One AI agency, one senior engineer.</strong> AI agents, prediction and custom software, until it works.</p>
    <p class="h-cta"><a class="pill solid" href="{CAL}">Book 15 minutes</a> <a class="pill" href="quote.html">Request a quote</a></p>
    <a class="h-who" href="about.html"><img src="photo.jpg" alt="{PROFILE_ALT}" width="112" height="112"><span><b>Soufiane Lachguer</b>Your single point of contact, from first call to handover</span></a>
  </div>
</section>
<section id="svc">
  <div class="sv-stick">
    <p class="sv-h">Seven ways I put AI to work in your business</p>
    <div class="sv-band"><div class="sv-list">{"".join(S)}</div><div class="nav2 sv-nav"><button type="button" class="sv-prev" aria-label="Previous service">{LEFT}</button><button type="button" class="sv-next" aria-label="Next service">{RIGHT}</button></div></div>
    <p class="sv-note">Demo screens use simulated data</p>
  </div>
</section>
{XRAY}<section id="work" class="blk">
  <h2>Work delivered</h2>
  <p class="wk-sub">Click a project to see the need, what I built and the result.</p>
  <div class="cyl" role="group" aria-roledescription="carousel" aria-label="Projects"><div class="cyl-stage"><div class="cyl-ring">{"".join(CC)}</div></div></div>
  <div class="nav2"><button type="button" class="cyl-prev" aria-label="Previous project">{LEFT}</button><button type="button" class="cyl-next" aria-label="Next project">{RIGHT}</button></div>
  <div class="cyl-cap" aria-live="polite">{"".join(CP)}</div>
  {"".join(PD)}
</section>
<section id="pricing" class="cream"><div class="blk">
  <h2>Pricing excl. VAT</h2>
  <div class="pr-list">{"".join(PL)}</div>
  <p class="pr-vat">France: add 20% VAT. Other countries: VAT shown in the quote.</p>
</div></section>
<section id="about" class="cream tint"><div class="blk ab-teaser">
  <a class="ab-ph" href="about.html"><img src="photo.jpg" alt="{PROFILE_ALT}" width="896" height="1195" loading="lazy"></a>
  <div class="ab-tx">
    <h2>One person solves your problem</h2>
    <p class="ab-p">From the first call to the handover, you talk to the same person: the one who builds it. No intermediary, no hand-offs.</p>
    <p class="h-cta"><a class="pill solid" href="about.html">About me</a> <a class="pill" href="{CAL}">Book 15 minutes</a></p>
  </div>
</div></section>
<section id="contact" class="blk">
  <h2>Tell me where your team loses time</h2>
  <p class="c-p">A few lines in the quote form are enough. Free quote within 48 hours, no commitment.</p>
  <p class="c-mail"><a href="mailto:334service@gmail.com">334service@gmail.com</a></p>
  <p class="h-cta"><a class="pill solid" href="quote.html">Request a quote</a> <a class="pill" href="{CAL}">Book a call</a> <a class="pill" href="https://www.linkedin.com/company/334-services/">LinkedIn</a></p>
  {FOOT}
</section>
</main>
{TX}
<script src="app.js" defer></script>
</body>
</html>
'''
open(R + "src/index.html", "w", encoding="utf-8").write(home)

# ------------------------------------------------------------------ ABOUT
ab = re.search(r'<section id="about" class="wrap">.*?<div class="about">(.*?)</div>\s*</section>', src, re.S).group(1)
uls = re.findall(r"<ul>(.*?)</ul>", ab, re.S)
PAGE_SVC = False
about = head("Soufiane Lachguer, your contact", "Data and AI engineer and forward deployed engineer. The person who builds your AI project, from first call to handover.", GCS) + header(False) + PROG + '<main id="main" class="sp">\n' + f'''<section class="blk ab-page">
  <a class="back" href="./">All services</a>
  <div class="ab-grid">
    <figure class="ab-ph" data-pp><img src="photo.jpg" alt="{PROFILE_ALT}" width="896" height="1195"></figure>
    <div class="ab-tx">
      <h1>Soufiane Lachguer</h1>
      <p class="ab-name">Data and AI engineer, forward deployed engineer</p>
      <p class="ab-p">From the first call to the handover, you talk to the same person: the one who builds it. No intermediary, no hand-offs.</p>
      <ul class="ab-ul">{uls[0]}</ul>
      <h2 class="h3like">Tools and languages</h2>
      <ul class="ab-ul">{uls[1]}</ul>
      <p class="h-cta"><a class="pill solid" href="{CAL}">Book 15 minutes</a> <a class="pill" href="quote.html">Request a quote</a></p>
    </div>
  </div>
</section>
<section class="blk"><p class="foot2">{FOOT}</p></section>
</main>
{TX}
<script src="sub.js" defer></script>
</body>
</html>
'''
open(R + "src/about.html", "w", encoding="utf-8").write(about)

# ------------------------------------------------------------------ SERVICE PAGES
for d in SV:
    PAGE_SVC = True
    links = d["links"]
    qa = links[0]; others = links[1:]
    btns = f'<a class="pill solid" href="{qa[0]}">{qa[1]}</a> ' + "".join(f'<a class="pill" href="{h}">{t}</a> ' for h, t in others) + f'<a class="pill" href="{CAL}">Book 15 minutes</a>'
    more = "".join(f'<a class="oc" href="{o["page"]}"><span>{o["name"]}</span><b>{o["h3"]}</b></a>' for o in SV if o["i"] != d["i"])
    title = plain(d["h3"])
    page = head(title, plain(d["pb"]), GCS) + header(False) + PROG + '<main id="main" class="sp">\n' + f'''<section class="blk sp-h">
  <a class="back" href="./#svc">All services</a>
  <p class="sv-n">{d["name"]}</p>
  <h1>{d["h3"]}</h1>
  <p class="lead">{d["pb"]}</p>
  <p class="sv-pr">{d["entry"]}</p>
  <p class="h-cta">{btns}</p>
</section>
<section class="cream"><div class="blk two">
  <div><h2>What you get</h2><ul class="dl">{d["dl"]}</ul></div>
  <div><h2>How it works</h2><ol class="steps">{d["steps"]}</ol></div>
</div></section>
<section class="blk sp-demo" data-demo="{d["i"]}">
  <h2>See it run</h2>
  <p class="sv-note2">Demo screens use simulated data</p>
  <div class="dm"><canvas class="dm-d" width="1280" height="800" aria-hidden="true"></canvas><canvas class="dm-m" width="390" height="844" aria-hidden="true"></canvas></div>
</section>
<section class="blk"><h2>Prototype</h2><p class="ph">{{Prototype to add: live demo, video or screenshots for this service}}</p></section>
<section class="blk"><h2>Other services</h2><div class="oc-grid">{more}</div></section>
<section class="blk"><h2>Tell me where your team loses time</h2><p class="h-cta"><a class="pill solid" href="quote.html">Request a quote</a> <a class="pill" href="{CAL}">Book a call</a></p>{FOOT}</section>
</main>
{TX}
<script src="sub.js" defer></script>
</body>
</html>
'''
    open(R + "src/" + d["page"], "w", encoding="utf-8").write(page)
print("pages generated:", 2 + len(SV))
