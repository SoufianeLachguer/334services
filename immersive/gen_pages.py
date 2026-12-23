"""Generates src/index.html (home), src/about.html and src/service-*.html from the content of src/classic.html.
Run:  python3 immersive/gen_pages.py   then   python3 i18n/build.py
No text is invented here: every sentence comes from classic.html or is a new string translated in i18n/*.json."""
import json, re, os, subprocess, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import report
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + "/"
src = open(R + "src/classic.html", encoding="utf-8").read()
TX = open(R + "immersive/tx.html", encoding="utf-8").read()

def g(rx):
    m = re.search(rx, src, re.S); return m.group(0) if m else ""
def inner(tag, cls, x):
    m = re.search(r'<%s class="%s">(.*?)</%s>' % (tag, cls, tag), x, re.S); return m.group(1) if m else ""
def plain(x): return re.sub(r"<[^>]+>", "", x).replace("&amp;", "&").strip()

SLUG = {"s-fde": "fde", "s-software": "software", "s-responder": "responder", "s-predict": "predict", "s-auto": "automation", "s-site": "site", "s-seo": "seo", "s-saas": "saas-3d"}
svcs = re.findall(r'<article class="svc[^"]*" id="(s-[a-z]+)">(.*?)</article>', src, re.S)
assert len(svcs) == 8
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



CAL = "https://cal.com/services-334-6i5db9/quick-call"
ARW = lambda d: '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="%s" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>' % d
LEFT, RIGHT = ARW("M15 5l-7 7 7 7"), ARW("M9 5l7 7-7 7")

def nav(home):
    p = "" if home else "./"
    items = [("svc", "Services"), ("work", "Projects"), ("contact", "Contact"), ("about", "About")]
    return '<nav class="nv" aria-label="Sections"><a class="nv-h" href="%s" data-s="hero" aria-label="Home page"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 11.2L12 4l8.500 7.200V20a.8.8 0 0 1-.8.8h-5.200v-6h-5v6H4.300a.8.8 0 0 1-.8-.8z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></a>' % ("#hero" if home else "./") + "".join('<a href="%s#%s" data-s="%s"%s>%s</a>' % (p, k, k, ' aria-current="true"' if (not home and k == "svc" and PAGE_SVC) else "", t) for k, t in items) + "</nav>"

PAGE_SVC = False
def head(title, desc, extra="", og=True):
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#e9e4e0">
<link rel="icon" href="logo.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="img/icon-180.png">
<link rel="preload" href="fonts/mona-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/unbounded-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="fonts/imm.css">
<link rel="stylesheet" href="imm.css">
<!--SEO-->
{extra}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
'''

def MENU(home):
    p = "" if home else "./"
    return '<details class="mn"><summary aria-label="Menu"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="m1" d="M4 8h16M4 16h16"/><path class="m2" d="M6 6l12 12M18 6L6 18"/></svg></summary><nav aria-label="Menu">' + "".join(f'<a href="{p}#{k}">{t}</a>' for k, t in [("svc", "Services"), ("try", "Try a simulation"), ("work", "Projects"), ("reviews", "Client reviews"), ("faq", "Frequent questions"), ("contact", "Contact"), ("about", "About")]) + BOOK(True) + "</nav></details>"

BAG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h18l-2 11H5zM8 9l3-5M16 9l-3-5M9.500 13v3.500M14.500 13v3.500" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round"/></svg>'
def BASKET(home):
    li = "".join(f'<li data-k="{d["slug"]}" hidden><b>{d["name"]}</b><button type="button" aria-label="Remove"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/></svg></button></li>' for d in SV)
    return f'<details class="bkt"><summary aria-label="My selection">{BAG}<span class="bkt-n" hidden>0</span></summary><div class="bkt-p"><p class="bkt-t">My selection</p><p class="bkt-0">No service chosen yet. Add one from its page.</p><ul>{li}</ul><a class="pill solid bkt-go" href="{"" if home else "./"}#contact" hidden>Request these services</a></div></details>'
def BAR(t): return f'<div class="bbar"><b>{t}</b>{BOOK(True)}</div>'

def header(home):
    return '<header class="hd"><a class="brand" href="./"><img src="logo-h.svg" alt="334 Services" width="163" height="26"></a>' + nav(home) + BASKET(home) + "<!--LANGMENU-->" + MENU(home) + "</header>\n"

PROG = '<div id="prog" aria-hidden="true"><span class="pbar"><i></i></span><b>0%</b></div>\n'
FOOT = '<p class="foot">334 Services, by Soufiane Lachguer · Paris, France · <a href="support.html">Support</a> · <a href="legal.html">Legal notice</a> · <a href="terms.html">Terms</a> · <a href="privacy.html">Privacy</a> · <a href="cookies.html">Cookies</a></p>'
GCS = g(r'<script data-goatcounter[^>]*></script>')
PROFILE_ALT = "Soufiane Lachguer"

VOICE = {"I audit and clean your history.": "We audit and clean your history.", "I audit what exists today.": "We audit what exists today.", "I build it and test it on real cases.": "We build it and test it on real cases.",
 "I build the agents and document Q&amp;A on your data.": "We build the agents and document Q&amp;A on your data.", "I build the flow and test it with approval steps.": "We build the flow and test it with approval steps.",
 "I build the model and compare it with your current method.": "We build the model and compare it with your current method.", "I connect it to your calendar and contact tools.": "We connect it to your calendar and contact tools.",
 "I design and build the animation and the chatbot.": "We design and build the animation and the chatbot.", "I fix the structure and write answer-first pages.": "We fix the structure and write answer-first pages.",
 "I monitor it and adjust as your work changes.": "We monitor it and adjust as your work changes.", "I sit with your team and map the real work.": "Your advisor sits with your team and maps the real work.",
 "We go live, I train your people and hand over.": "We go live, train your people and hand over.", "We launch, I train your team and stay available.": "We launch, train your team and stay available.",
 "You get the dashboard and alerts, and I hand over.": "You get the dashboard and alerts, then we hand over.", "Tell me where your team loses time": "Tell us where your team loses time"}
SECS = json.load(open(R + "immersive/src/sectors.json", encoding="utf-8"))  # [name, look, family of examples]
W = json.loads(subprocess.check_output(["node", "--input-type=module", "-e", "import(process.argv[1]).then(m=>console.log(JSON.stringify(m.WORLD)))", "file://" + os.path.abspath(R + "immersive/src/simworld.js")]))
def IMN():
    seen, cr = set(), []
    for x, k, _ in SECS:
        if k in seen: continue
        seen.add(k); a, u = W[k]["by"]; cr.append(f'<li><span>{x}</span><a href="{u}" target="_blank" rel="noopener">{a}</a></li>')
    return '<div class="im-n" id="images"><p><b aria-hidden="true">*</b> <span>Illustration images. The sector photos come from Flickr, under the CC BY 2.0 licence, resized and with adjusted contrast: they show neither our clients nor our premises, and their authors do not endorse us. The visuals of projects and services are illustrations made with simulated data, not real screenshots. Names and brands visible in them belong to their owners. The SNCF Voyageurs and Transilien logos show where our founder worked on two of the projects: they belong to SNCF, which does not endorse this site.</span></p><details><summary>Photo credits</summary><ul>' + "".join(cr) + '</ul><p><a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noopener">CC BY 2.0</a></p></details></div>'

def voice(h):
    for a, b in VOICE.items(): h = h.replace(">" + a + "<", ">" + b + "<")
    return h
# ------------------------------------------------------------------ HOME
# opening screen: once per visit, CSS only (it always ends, even if app.js fails)
LDJS = '<script>try{if(sessionStorage.getItem("334ld"))document.documentElement.className+=" nl";sessionStorage.setItem("334ld","1")}catch(e){}</script>'
LG = re.findall(r' d="([^"]+)"', open(R + "logo-h.svg", encoding="utf-8").read())
LOADER = f'<div id="ld" aria-hidden="true"><svg viewBox="0 0 592.41 160"><path class="ld-d" d="{LG[0]}"/><path class="ld-b" d="{LG[1]}"/></svg></div>\n'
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
XRAY = f'''<section id="inside" class="dk"><div class="blk xr-g">
  <div class="xr-t"><h2>What is inside an AI assistant</h2>
    <p class="ab-p">Six parts, built and tested one by one. Scroll to take it apart and put it back together.</p>
    <p class="h-cta"><a class="pill solid" href="service-responder.html">See AI assistants</a></p></div>
  <div class="xr"><div class="xr-s" aria-hidden="true"><div class="xr-i">{XL}</div></div><ol class="xr-l">{XR}</ol></div>
</div></section>
'''
S, BL, BR, BT, PD = [], [], [], [], []
# who each project was made for: a logo with the division, or one line
WHO = [("SNCF Voyageurs", "img/client-sncf-voyageurs.png", 460, 320, "TER division"), ("Confidential client",), ("Confidential client",), ("SNCF Voyageurs, Transilien", "img/client-transilien.png", 600, 187, "SNCF Voyageurs, Transilien division")] + [("Personal project",)] * 4
WHERE = {0: "By our founder, at SNCF Voyageurs, TER division", 1: "Confidential client", 2: "Confidential client", 3: "By our founder, at SNCF Voyageurs, Transilien division", 4: "Personal project"}
for d in SV:
    S.append(f'<article class="sv-item" data-i="{d["i"]}" id="{d["sid"]}"><p class="sv-n">{d["name"]}</p><h3>{d["h3"]}</h3><p class="sv-pb">{d["pb"]}</p><p class="sv-go"><a class="pill" href="{d["page"]}">Learn more</a></p></article>')
for i, (img, alt, t) in enumerate(projs):
    h3 = re.search(r"<h3>(.*?)</h3>", t, re.S).group(1); need = re.search(r'<p class="need">(.*?)</p>', t, re.S).group(1)
    tm = re.search(r'<ul class="tools">(.*?)</ul>', t, re.S); tools = re.findall(r"<li>(.*?)</li>", tm.group(1), re.S) if tm else ["Python", "Forecast"]
    where = re.search(r'<p class="where">(.*?)</p>', t, re.S); did = re.search(r'<ul class="did">(.*?)</ul>', t, re.S)
    prv = re.search(r'<p class="proves">(.*?)</p>', t, re.S); go2 = re.search(r'<p class="go"><a class="btn" href="([^"]*)"', t, re.S)
    W0 = WHO[i]; dl = re.findall(r"<li>(.*?)</li>", did.group(1), re.S)[:3] if did else []; bim = "img/book-" + os.path.basename(img).replace("-1600", "").split(".")[0].replace("project-", "") + ".webp"
    TAG = '<p class="bk-c">' + (f'<img src="{W0[1]}" alt="{W0[0]}" width="{W0[2]}" height="{W0[3]}"><span>{W0[4]}</span>' if len(W0) > 1 else f"<b>{W0[0]}</b>") + "</p>"
    HRT = f'<button type="button" class="hrt" data-like="{i}" aria-pressed="false" aria-label="Save this project"><svg viewBox="0 0 24 24" aria-hidden="true"><defs><clipPath id="hc{i}"><path d="M12 20.500C5 15.500 2.800 12 2.800 8.700A4.900 4.900 0 0 1 12 6.300a4.900 4.900 0 0 1 9.200 2.400c0 3.300-2.200 6.800-9.200 11.800z"/></clipPath></defs><g clip-path="url(#hc{i})"><path class="hf" d="M-24 4q6-3 12 0t12 0 12 0 12 0 12 0 12 0V30H-24z"/></g><path class="ho" d="M12 20.500C5 15.500 2.800 12 2.800 8.700A4.900 4.900 0 0 1 12 6.300a4.900 4.900 0 0 1 9.200 2.400c0 3.300-2.200 6.800-9.200 11.800z"/></svg></button>'
    BL.append(f'<div class="bk-p bk-b"><figure class="im-s"><img data-src="{bim}" alt="{alt}" width="1344" height="756"></figure><h4>What was done</h4><ul>{"".join("<li>" + x + "</li>" for x in dl)}</ul></div>')
    BR.append(f'<div class="bk-p bk-f">{TAG}<figure class="im-s bk-m"><img data-src="{bim}" alt="" width="1344" height="756"></figure><h3>{h3}</h3><p class="bk-w">{need}</p><p class="bk-t">{"".join("<span>" + x + "</span>" for x in tools[:4])}</p><p class="bk-g"><button type="button" class="pill solid" data-open="{i}">See the details</button> {HRT}</p></div>'); BT.append(plain(h3))
    q = (re.search(r"\?s=([a-z]+)", go2.group(1)) if go2 else None); rel = {"auto": "automation"}.get(q.group(1), q.group(1)) if q else "predict"
    cta = f'<p class="pj-cta"><a class="pill solid" href="service-{rel}.html">See the related service</a></p>'
    PD.append(f'<div class="pj-data" data-i="{i}" hidden><div class="pj-img im-s"><img src="{bim}" alt="{alt}" width="1344" height="756" loading="lazy">{cta}</div><div class="pj-body"><p class="where">{WHERE.get(i) or (where.group(1) if where else "")}</p><h3>{h3}</h3><h4>The need</h4><p>{need}</p><h4>What was done</h4><ul class="did">{did.group(1) if did else ""}</ul><h4>The result</h4><p class="ph">{{Result to add: figures, time saved, client feedback}}</p><ul class="tools">{"".join("<li>"+x+"</li>" for x in tools)}</ul><p class="proves">{prv.group(1) if prv else ""}</p></div></div>')
# leaves of the book: the cover, then the text of a project on the front and the picture of the next one on the back
CVR = '<div class="bk-p bk-f bk-cv"><img src="logo-h.svg" alt="334 Services" width="163" height="26"><p class="bk-ti">Work delivered</p><p class="bk-op">Open the book</p></div>'
FR, BK = [CVR] + BR, BL + ['<div class="bk-p bk-b bk-pl"><img src="logo.svg" alt="" width="160" height="160"></div>']
BOOKL = "".join(f'<div class="bk-l" data-i="{i}" data-t="{([""] + BT)[i]}">{a}{b}</div>' for i, (a, b) in enumerate(zip(FR, BK)))
def LOGO(name, fill, defs=""):
    d = re.search(r' d="([^"]+)"', open(R + "immersive/logos/%s.svg" % name, encoding="utf-8").read()).group(1)
    return f'<svg viewBox="0 0 24 24" aria-hidden="true">{defs}<path fill="{fill}" d="{d}"/></svg>'
CK = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
ABUL = re.findall(r"<ul>(.*?)</ul>", re.search(r'<section id="about" class="wrap">.*?<div class="about">(.*?)</div>\s*</section>', src, re.S).group(1), re.S)[0]
XRAY2 = re.sub(r'\s*<p class="h-cta">.*?</p>', '', XRAY, flags=re.S)  # shown on the AI assistant page
# hero: full-screen pictures (rendered for 334 in Blender, screens show the site's own demos)
SHOTS = [("a", "Prediction and data", "service-predict.html"), ("d", "Specialised AI responder", "service-responder.html"), ("b", "AI automation and reporting", "service-automation.html"), ("c", "SEO and AI answers", "service-seo.html")]
CAPS = "".join(f'<a class="hc{" on" if i == 0 else ""}" data-i="{i}" href="{u}">{t}</a>' for i, (k, t, u) in enumerate(SHOTS))
CHV = lambda d: '<svg viewBox="0 0 40 70" aria-hidden="true"><path d="%s" fill="none" stroke="currentColor" stroke-width="13" stroke-linejoin="miter"/></svg>' % d
# advisor: the four steps, one picture each
STEPS = [("b", "First exchange", "Your advisor listens, asks questions and frames the need."), ("c", "Design and build", "The right speciality builds it, tested on your real cases."), ("d", "Deployment", "Installed in your tools, with your team trained."), ("a", "Follow-up", "Results tracked and adjusted as your work changes.")]
ACC = "".join(f'<li class="ac{" on" if i == 0 else ""}"><button type="button" aria-expanded="{"true" if i == 0 else "false"}"><img src="img/step-{k}.webp" alt="" width="760" height="860" loading="lazy"><span class="ac-n">{i+1}</span><span class="ac-t"><b>{t}</b><span>{x}</span></span></button></li>' for i, (k, t, x) in enumerate(STEPS))
BA = f'''<section id="before" class="blk ba-s">
  <h2>Your Monday Excel, turned into a live report</h2>
  <p class="wk-sub">Drag the handle to compare.</p>
  <div class="ba" style="--x:50%">
    <div class="ba-p ba-a" aria-hidden="true">{report.pbi()}</div>
    <div class="ba-p ba-b" aria-hidden="true">{report.excel()}</div>
    <span class="ba-l" aria-hidden="true"><i></i></span>
    <input type="range" min="0" max="100" value="50" aria-label="Compare the Excel file with the automated report">
  </div>
  <p class="tiny">Simulated data. Excel and Power BI are trademarks of Microsoft.</p>
</section>
'''
# contact: direct links, each with its logo
SOC = [("Gmail", "mailto:334service@gmail.com", '<svg viewBox="52 42 88 66" aria-hidden="true"><path fill="#4285f4" d="M58 108h14V74L52 59v43c0 3.320 2.690 6 6 6"/><path fill="#34a853" d="M120 108h14c3.320 0 6-2.690 6-6V59l-20 15"/><path fill="#fbbc04" d="M120 48v26l20-15v-8c0-7.420-8.470-11.650-14.400-7.200"/><path fill="#ea4335" d="M72 74V48l24 18 24-18v26L96 92"/><path fill="#c5221f" d="M52 51v8l20 15V48l-5.600-4.200c-5.940-4.450-14.400-.220-14.400 7.200"/></svg>'),
       ("Facebook", "https://www.facebook.com/people/334-Services/61597856373382/", LOGO("facebook", "#0866FF")), ("Instagram", "https://www.instagram.com/334.services/", LOGO("instagram", "url(#ig)", '<defs><radialGradient id="ig" cx=".3" cy="1.05" r="1.2"><stop offset="0" stop-color="#fd5"/><stop offset=".25" stop-color="#ff7a3c"/><stop offset=".5" stop-color="#ff2e63"/><stop offset=".75" stop-color="#c837ab"/><stop offset="1" stop-color="#5b51d8"/></radialGradient></defs>')),
       ("TikTok", "https://www.tiktok.com/@334.services?lang=fr", LOGO("tiktok", "#010101")), ("LinkedIn", "https://www.linkedin.com/company/334-services/", LOGO("linkedin", "#0A66C2"))]
SOCS = "".join(f'<li><a href="{u}"' + ("" if u.startswith("mailto") else ' target="_blank" rel="noopener"') + f'><span>{l}</span>{t}</a></li>' for t, u, l in SOC)
# contact questionnaire: everything is in the page, contact.js only shows, counts and writes the message
SECT = [r[0] for r in SECS]
QS = [("Where does your team lose the most time?", "Several answers possible", True, [("E-mails and customer replies", "responder:3"), ("Reports in Excel", "automation:3"), ("Entering data or invoices", "automation:3"), ("Booking appointments", "responder:3"), ("Finding information in our documents", "fde:3"), ("Planning and forecasting", "predict:3")]),
      ("Is this work already automated?", "", False, [("Not at all", "automation:1"), ("Partly", "software:1"), ("Mostly", "fde:1")]),
      ("Are you happy with your website?", "", False, [("Yes", ""), ("It could be better", "site:2"), ("Not found on Google", "seo:4"), ("We do not have one", "site:4")]),
      ("How do you use AI today?", "", False, [("Not yet", ""), ("A few people use ChatGPT", "fde:1"), ("Already in our tools", "software:2")]),
      ("What matters most to you?", "", False, [("Saving time", "automation:1"), ("Getting more customers", "responder:1 seo:1 site:1"), ("Deciding with reliable figures", "predict:2 automation:1"), ("Offering something innovative", "software:2 fde:1")])]
def OTH(n, m): return f'<div class="ot"><label><input type="{"checkbox" if m else "radio"}" name="{n}" data-other data-w=""><span>Other</span></label><div class="ot-b"><input type="text" class="ot-i" maxlength="300" aria-label="Your answer" placeholder="Write your answer"></div></div>'
QF = "".join(f'<fieldset class="qz-s" data-q="{n}" hidden><legend>{q}</legend>' + (f'<p class="qz-h">{h}</p>' if h else "") + '<div class="qz-o">' + "".join(f'<label><input type="{"checkbox" if m else "radio"}" name="q{n}" data-w="{w}"><span>{t}</span></label>' for t, w in o) + OTH(f"q{n}", m) + '</div></fieldset>' for n, (q, h, m, o) in enumerate(QS))
QR = "".join(f'<a class="qz-r" data-r="{d["slug"]}" href="{d["page"]}" hidden><b>{d["name"]}</b><span>{d["h3"]}</span></a>' for d in SV)
def COMBO(k):
    """Sector field shared by the contact form and the simulations."""
    return f'''<div class="qz-f cb"><label for="{k}-sec">Business sector</label><input id="{k}-sec" type="text" name="sector" role="combobox" aria-expanded="false" aria-controls="{k}-lb" aria-autocomplete="list" autocomplete="off" placeholder="Choose or search" maxlength="80">
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 8l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          <ul id="{k}-lb" role="listbox" aria-label="Business sector" data-lenis-prevent hidden>{"".join(f'<li role="option" id="{k}-o{i}" aria-selected="false">{x}</li>' for i, x in enumerate(SECT))}</ul><p class="qz-n" hidden>No match. We will keep the sector you typed.</p></div>'''
CALI = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3.500 5h13v11.500h-13zM3.500 8.500h13M7 3v3.500M13 3v3.500" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>'
def BOOK(solid=False): return f'<a class="pill{" solid" if solid else ""}" href="{CAL}" target="_blank" rel="noopener">{CALI}Book an appointment</a>'
# on-the-spot simulations (immersive/src/sim.js): one per service that can be shown with only a company name and a sector
SIM = {"fde": "Ask questions to an assistant that reads your company documents and quotes its source.", "software": "Move tasks forward on a follow-up board made for your team.",
       "responder": "Talk to the assistant your customers would find on your website, and book an appointment with it.", "automation": "Watch an e-mail being read, sorted and answered, with your approval at the end.", "site": "Walk through a 3D website made with your name and your sector. Click a tab, a letter or a card.", "saas-3d": "Watch a 3D ad preview with the name of your company, in landscape or vertical format."}
S3 = ' data-s3="site3d.js"'
def SIMU(k): return f'''<section class="blk" id="simulation"><h2>Try it with your company</h2>
  <p class="ab-p">{SIM[k]}</p>
  <div class="sm" data-sim="{k}"{S3 if k == "site" else ""}><form class="sm-f qz" novalidate>
    <div><label class="qz-f"><span>Company name</span><input type="text" name="company" autocomplete="organization" maxlength="60"></label><p class="qz-e" data-e="company" hidden>Enter the name of your company.</p></div>
    <div>{COMBO("sm")}<p class="qz-e" data-e="sector" hidden>Choose or type your sector.</p></div>
    <button type="submit" class="pill solid">Start the simulation</button></form>
    <div class="sm-o" tabindex="-1" hidden></div></div>
  <p class="tiny">Simulation with invented answers. What you type here stays in your browser.</p></section>'''
NEXT = '<p class="qz-nv"><button type="button" class="pill qz-p" hidden>Back</button><button type="submit" class="qz-x"><span>Next step</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/></svg></button></p>'
# request form (immersive/src/request.js): two fields, one question about the service, one about timing
ASK = {"fde": ("What should we work on with your team?", ["Questions about our documents", "AI agents for repeated tasks", "Connecting AI to our tools", "Training the team"]),
       "software": ("What should the software do?", ["Follow orders or files", "Plan teams and schedules", "Replace our Excel files", "Give customers their own area"]),
       "responder": ("Where do your customers write to you?", ["On our website", "By e-mail", "On WhatsApp", "On social networks"]),
       "predict": ("What do you want to anticipate?", ["Sales or demand", "Stock levels", "Staff needed", "Delays or breakdowns"]),
       "automation": ("What takes up the most time?", ["Preparing reports", "Invoices and data entry", "Following up e-mails", "Copying from one tool to another"]),
       "site": ("What do you need?", ["A first website", "A redesign of our website", "An animated 3D page", "An online shop"]),
       "seo": ("What do you want to improve?", ["Our position on Google", "Being quoted by AI assistants", "Local searches and maps", "The content of our pages"]),
       "saas-3d": ("Where will the ad be shown?", ["On our website", "On LinkedIn", "On Instagram or TikTok", "On YouTube"])}
WHEN = ("When would you like to start?", ["As soon as possible", "In the next three months", "We are still exploring"])
SEND = '''    <p class="rq-h" aria-hidden="true"><input type="text" name="_honey" tabindex="-1" autocomplete="off"></p>
    <button type="submit" class="rq-b"><span class="rl">Send my request</span><svg viewBox="0 0 56 56" aria-hidden="true"><circle class="rg" cx="28" cy="28" r="20" fill="none" stroke="currentColor" stroke-width="3.500" stroke-linecap="round"/><path class="rk" d="M18 29l7 7 14-15" fill="none" stroke="currentColor" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="rd" aria-hidden="true">Request sent</span></button>
    <p class="rq-s" role="status"></p><span class="rq-ok" hidden>Your request has been sent. We will reply by e-mail.</span>
    <div class="rq-no" role="alert" hidden><p>The request could not be sent. Your answers are kept: send them by e-mail instead.</p><a class="pill" href="mailto:334service@gmail.com">Send by e-mail</a></div>
    <p class="tiny">Your answers are sent through FormSubmit and used only to reply to you. <a href="privacy.html">Privacy</a></p>
'''
def REQ(d):
    q = lambda n, t, o, m: f'<fieldset class="qz-s" data-q="{n}" hidden><legend>{t}</legend>' + ('<p class="qz-h">Several answers possible</p>' if m else "") + '<div class="qz-o">' + "".join(f'<label><input type="{"checkbox" if m else "radio"}" name="rq{n}"><span>{x}</span></label>' for x in o) + OTH(f"rq{n}", m) + "</div></fieldset>"
    return f'''<section class="blk" id="request"><h2>Request this service</h2>
  <p class="ab-p">Two questions, then your request reaches us directly.</p>
  <form class="qz rq" novalidate data-to="334service@gmail.com" data-endpoint="__FORM_ENDPOINT__" data-service="{plain(d["name"])}">
    <div class="qz-b" role="progressbar" aria-label="Progress" aria-valuemin="1" aria-valuemax="4" aria-valuenow="1"><i></i></div>
    <fieldset class="qz-s on"><legend>Your company</legend>
      <label class="qz-f"><span data-l="company">Company name</span><input type="text" name="company" autocomplete="organization" maxlength="120"></label><p class="qz-e" data-e="company" hidden>Enter the name of your company.</p>
      <label class="qz-f"><span data-l="email">Work e-mail</span><input type="email" name="email" autocomplete="email" inputmode="email" maxlength="160"></label><p class="qz-e" data-e="email" hidden>Enter a valid e-mail address, for example name@company.com.</p></fieldset>
    {q(0, *ASK[d["slug"]], True)}{q(1, *WHEN, False)}
    <fieldset class="qz-s" hidden><legend>Your request</legend><span data-l="service" hidden>Service</span><dl class="rq-l"></dl>
{SEND}</fieldset>
    <p class="qz-e" data-e="pick" hidden>Choose an answer to continue.</p>
    {NEXT}
  </form></section>'''
# home page: try a simulation from a company name and a sector, then the questions people ask first
TRYK = [("responder", "A customer writes at 11 p.m. and gets an answer"), ("site", "Our website comes alive in 3D"), ("fde", "Our documents answer our questions"), ("software", "The whole team follows its work on one screen"), ("automation", "An e-mail is handled without re-typing anything"), ("saas-3d", "Our company stars in a 3D ad"), ("idea", "Something else: describe your idea")]
TRY = f'''<section id="try" class="blk">
  <h2>See it with your own company</h2>
  <p class="wk-sub">Type a name, pick a scene and watch it happen. Nothing to install, no account.</p>
  <div class="try"><form class="try-f qz" novalidate data-ai="__AI_ENDPOINT__">
    <label class="qz-f"><span>Company name</span><input type="text" name="company" autocomplete="organization" maxlength="60"></label><p class="qz-e" data-e="company" hidden>Enter the name of your company.</p>
    {COMBO("try")}<p class="qz-e" data-e="sector" hidden>Choose or type your sector.</p>
    <fieldset><legend>What would you like to see happen?</legend><div class="qz-o try-k">{"".join(f'<label><input type="radio" name="kind" value="{k}"><span>{t}</span></label>' for k, t in TRYK)}</div>
      <div class="try-id" hidden><label class="qz-f"><span>Your idea, in your own words</span><textarea name="idea" rows="3" maxlength="400" placeholder="For example: customers book a table and choose their dish in 3D"></textarea></label><p class="qz-e" data-e="idea" hidden>Describe your idea in a few words.</p></div>
      <p class="qz-e" data-e="kind" hidden>Choose what you would like to see.</p></fieldset>
    <button type="submit" class="pill solid" data-need="Writing your simulation, about 20 seconds">Start the simulation</button></form>
    <div class="try-r"><div class="try-v"{S3}><div class="v-wh"><i></i><i></i><i></i><span class="v-u">Your company</span></div><div class="try-3"></div></div></div></div>
</section>
'''
# trades first in line, and the showroom: put the address of a finished 3D demo in DEMOS and its card links to it
DEMOS = {"food": "", "home": "", "football": ""}
TRADES = [("food", 24, "responder", "Restaurants", "Tables booked at any hour, and a menu that makes people hungry.", "your dish on the table, seen through the phone"),
          ("home", 22, "responder", "Estate agencies", "Every enquiry answered straight away, and the visit goes into the calendar.", "a flat visited from the sofa"),
          ("football", 37, "site", "Football clubs", "Tickets, news and supporters’ questions in one place.", "the view from the seat before buying the ticket"),
          ("gym", 40, "automation", "Gyms", "Trial sessions confirmed and members reminded, without anyone typing.", ""),
          ("law", 18, "fde", "Law firms", "The right clause found in seconds, with its source.", "")]
def TD(k, i, kind, t, x, demo):
    d = f'<a class="td-d" href="{DEMOS[k]}">See the 3D demo</a>' if DEMOS.get(k) else f'<p class="td-d"><b>3D demo in preparation</b><span>{demo}</span></p>' if demo else ""
    return f'<li class="td im-s{" on" if k == TRADES[0][0] else ""}"><img src="img/sim/{k}.webp" alt="" width="1024" height="683" loading="lazy"><div class="td-t"><h3><button type="button" aria-expanded="{"true" if k == TRADES[0][0] else "false"}">{t}</button></h3><div class="td-x"><p>{x}</p>{d}<a class="pill" href="#try" data-sector="{i}" data-kind="{kind}">See it for this trade</a></div></div></li>'
TRD = f'<section id="trades" class="blk"><h2>Made for your trade</h2><p class="wk-sub">Five trades we start with. The simulation covers more than 50 others.</p><ul class="tds">{"".join(TD(*x) for x in TRADES)}</ul></section>\n'
# reviews: immersive/reviews.json holds [{"stars": 5, "text": "...", "name": "...", "company": "..."}], only real ones, published with the client's agreement
STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.800l2.900 5.900 6.500.900-4.700 4.600 1.100 6.500L12 17.600l-5.800 3.100 1.100-6.500L2.600 9.600l6.500-.900z"/></svg>'
def STARS(k): return "".join(('<i class="on">' if n < k else "<i>") + STAR + "</i>" for n in range(5))
RV = json.load(open(R + "immersive/reviews.json", encoding="utf-8"))
RVC = "".join(f'<li class="rv-c"><p class="rv-s" role="img" aria-label="{v["stars"]}/5">{STARS(v["stars"])}</p><p>{v["text"]}</p><b>{v["name"]}</b><span>{v["company"]}</span></li>' for v in RV)
RVS = f'''<section id="reviews" class="blk"><div class="rvs"><div><h2>Client reviews</h2><p class="wk-sub">{"What our clients say, with their agreement." if RV else "The first reviews are on their way. Each one will come from a real client, with their agreement."}</p></div>
  {f'<ul class="rv-l">{RVC}</ul>' if RV else f'<p class="rv-s" aria-hidden="true">{STARS(0)}</p>'}
  <a class="pill" href="mailto:334service@gmail.com">Leave a review</a></div></section>
'''
FAQ_JS = 'import(process.argv[1]).then(m=>console.log(JSON.stringify(Object.fromEntries(Object.entries(m.FAQ).map(([l,d])=>[l,[20,7,3,8,25,22].map(i=>d.qa[i].slice(0,2))])))))'
FQ = json.loads(subprocess.check_output(["node", "--input-type=module", "-e", FAQ_JS, "file://" + os.path.abspath(R + "immersive/src/faq.js")]))
json.dump({l: {a: b for x, y in zip(FQ["en"], FQ[l]) for a, b in zip(x, y)} for l in ("fr", "es", "ar")}, open(R + "i18n/faq.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
NUMS = '<ul class="nums">' + "".join(f'<li><b><span data-n="{n}">{n}</span>{"+" if n == 50 else ""}</b><span>{t}</span></li>' for n, t in [(len(SV), "specialities"), (len(SIM), "simulations to try"), (50, "sectors"), (4, "languages")]) + "</ul>"
FAQS = '<section id="faq" class="blk"><h2>Frequent questions</h2><div class="fqs">' + "".join(f'<details class="faq"><summary>{q}</summary><p>{a}</p></details>' for q, a in FQ["en"]) + "</div></section>\n"
QZ = f'''<form class="qz" novalidate data-to="334service@gmail.com" data-endpoint="__FORM_ENDPOINT__">
      <div class="qz-b" role="progressbar" aria-label="Progress" aria-valuemin="1" aria-valuemax="{len(QS)+2}" aria-valuenow="1"><i></i></div>
      <fieldset class="qz-s on"><legend>Your company</legend>
        <label class="qz-f"><span>Company name</span><input type="text" name="company" autocomplete="organization" maxlength="120"></label>
        <p class="qz-e" data-e="company" hidden>Enter the name of your company.</p>
        <label class="qz-f"><span data-l="email">Work e-mail</span><input type="email" name="email" autocomplete="email" inputmode="email" maxlength="160"></label>
        <p class="qz-e" data-e="email" hidden>Enter a valid e-mail address, for example name@company.com.</p>
        {COMBO("qz")}
        <p class="qz-e" data-e="sector" hidden>Choose or type your sector.</p></fieldset>
      {QF}
      <fieldset class="qz-s qz-end" hidden><legend>The best starting point for you</legend>
        <div class="qz-rs">{QR}</div>
        <label class="qz-f"><span data-l="note">Anything to add? (optional)</span><textarea name="note" rows="2" maxlength="600"></textarea></label>
{SEND}</fieldset>
      <p class="qz-e" data-e="pick" hidden>Choose an answer to continue.</p>
      {NEXT}
      <span class="qz-sub" hidden>Contact request</span>
    </form>'''
HEAD_SEO = "\n".join(filter(None, [g(r'<meta property="og:type"[^>]*>'), g(r'<meta property="og:site_name"[^>]*>'), g(r'<meta property="og:title"[^>]*>'), g(r'<meta property="og:description"[^>]*>'), g(r'<meta property="og:image"[^>]*>'), g(r'<meta name="twitter:card"[^>]*>'), g(r'<!--redir-->.*?<!--/redir-->'), g(r'<script type="application/ld\+json">\s*\{"@context":"https://schema.org","@type":"ProfessionalService".*?</script>'), GCS]))
home = head(re.search(r"<title>(.*?)</title>", src).group(1), re.search(r'<meta name="description" content="([^"]*)"', src).group(1), HEAD_SEO + LDJS + "<!--FAQLD-->") + LOADER + header(True) + PROG + '<canvas id="gl" aria-hidden="true"></canvas>\n<main id="main">\n' + f'''<section class="hy" id="hero">
  <picture class="hy-bg"><source media="(max-aspect-ratio:4/5)" srcset="img/hero-334-m.webp"><img src="img/hero-334.webp" alt="334 in 3D between two chevrons, crossed by the signals of a neural network" width="1600" height="900" fetchpriority="high"></picture>
  <canvas class="hy-gl" aria-hidden="true"></canvas>
  <div class="hy-top">
    <h1><span class="ln"><span>You command.</span></span><span class="ln"><span>The machine obeys.</span></span></h1>
    <div class="hy-r"><p>334 Services is an AI agency. You say what you need done, we build the machine that does it.</p>
      <p class="h-cta"><a class="pill solid" href="#svc">Join the adventure</a> <a class="pill" href="#try">Try a simulation</a></p></div>
  </div>
  <div class="hy-s"><button type="button" class="hy-pp" aria-label="Pause the animation"><svg viewBox="0 0 20 20" aria-hidden="true"><path class="pa" d="M6 4h3v12H6zM11 4h3v12h-3z" fill="currentColor"/><path class="pg" d="M6 3.500l10 6.500-10 6.500z" fill="currentColor"/></svg></button></div>
</section>
<section id="svc">
  <div class="sv-stick">
    <div class="sv-h"><h2>Our services</h2><p>Eight ways we can help you. Use the arrows to see them all.</p></div>
    <div class="sv-band"><div class="sv-list">{"".join(S)}</div><div class="nav2 sv-nav"><button type="button" class="sv-prev" aria-label="Previous service">{LEFT}</button><button type="button" class="sv-next" aria-label="Next service">{RIGHT}</button></div></div>
    <p class="sv-note">Demo screens use simulated data</p>
  </div>
</section>
<div class="blk nums-w">{NUMS}</div>{TRD}{TRY}{BA}<section id="work" class="dk"><div class="blk">
  <h2>Work delivered</h2>
  <p class="wk-sub">Open the book and turn the pages, one project at a time.</p>
  <div class="bk" role="group" aria-label="Book of projects">{BOOKL}<div class="bk-end bk-p"><img src="logo-h.svg" alt="" width="163" height="26"><h3>The next page could be yours</h3><p>Tell us what your team would like to stop doing by hand.</p><a class="pill solid" href="#contact">Tell us about your project</a></div></div>
  <div class="nav2 bk-n"><button type="button" class="bk-prev" aria-label="Previous page">{LEFT}</button><span class="bk-pos" aria-live="polite"></span><button type="button" class="bk-next" aria-label="Next page">{RIGHT}</button></div>
  {"".join(PD)}
</div></section>
{RVS}{FAQS}<section id="contact" class="blk">
  <div class="ct">
    <div class="ct-l"><h2>Contact us</h2>
      <p class="c-p">Answer five short questions and see which service fits you, or write to us directly.</p>
      <ul class="soc">{SOCS}</ul></div>
    {QZ}
  </div>
</section>
<section id="about" class="dk"><div class="blk ab3">
  <h2>About</h2>
  <p class="ab-p">334 Services is a startup specialised in AI. We bring together eight fields of expertise, and you keep one direct contact from the first exchange to the day it goes live.</p>
  <div class="ab3-c"><img src="photo.jpg" alt="{PROFILE_ALT}" width="896" height="1195" loading="lazy">
    <p><b>Soufiane LACHGUER</b><span class="ab2-r">Founder and CEO of 334 Services</span><span>Data and AI engineer, forward deployed engineer</span></p><a class="pill" href="about.html">Full profile</a></div>
  {FOOT}{IMN()}
</div></section>
</main>
{BAR("Let us talk about your project")}
{TX}
<script src="app.js" defer></script>
</body>
</html>
'''
open(R + "src/index.html", "w", encoding="utf-8").write(voice(home))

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
      <p class="ab-name">Founder and CEO of 334 Services. Data and AI engineer, forward deployed engineer</p>
      <p class="ab-p">From the first exchange to deployment and follow-up, the same advisor is in charge of your project.</p>
      <ul class="ab-ul">{uls[0]}</ul>
      <h2 class="h3like">Tools and languages</h2>
      <ul class="ab-ul">{uls[1]}</ul>
      <p class="h-cta">{BOOK(True)} <a class="pill" href="service-responder.html#simulation">Try a simulation</a></p>
    </div>
  </div>
</section>
<section class="blk" id="steps"><h2>One advisor in charge of your project</h2>
  <p class="ab-p">From the first exchange to deployment and follow-up, the same advisor follows your topic and brings in the speciality it needs.</p>
  <ol class="acc">{ACC}</ol></section>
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
    others = links[1:]  # the first link of the data source is the old quote page
    btns = '<a class="pill solid" href="#request">Request this service</a> ' + ('<a class="pill" href="#simulation">Try the simulation</a> ' if d["slug"] in SIM else "") + "".join(f'<a class="pill" href="{h}">{t}</a> ' for h, t in others) + BOOK() + f' <button type="button" class="pill bk-add" data-add="{d["slug"]}" aria-pressed="false">{BAG}<span class="a0">Add to my selection</span><span class="a1">In my selection</span></button>'
    proto = SIMU(d["slug"]) if d["slug"] in SIM else '<section class="blk"><h2>Prototype</h2><p class="h-cta"><a class="pill solid" href="forecast.html">Try the live demo</a></p></section>' if d["slug"] == "predict" else '<section class="blk"><h2>Prototype</h2><p class="ph">{Prototype to add: live demo, video or screenshots for this service}</p></section>'
    more = "".join(f'<a class="oc" href="{o["page"]}"><span>{o["name"]}</span><b>{o["h3"]}</b></a>' for o in SV if o["i"] != d["i"])
    title = plain(d["h3"])
    page = head(title, plain(d["pb"]), GCS) + header(False) + PROG + '<main id="main" class="sp">\n' + f'''<section class="blk sp-h">
  <a class="back" href="./#svc">All services</a>
  <p class="sv-n">{d["name"]}</p>
  <h1>{d["h3"]}</h1>
  <p class="lead">{d["pb"]}</p>
  <p class="h-cta">{btns}</p><span class="cal-l" hidden>Meeting about: {{s}}</span>
</section>
<section class="dk"><div class="blk two">
  <div><h2>What you get</h2><ul class="dl">{d["dl"]}</ul></div>
  <div><h2>How it works</h2><ol class="steps">{d["steps"]}</ol></div>
</div></section>
<section class="blk sp-demo" data-demo="{d["i"]}">
  <h2>See it run</h2>
  <p class="sv-note2 tiny">Demo screens use simulated data</p>
  <div class="dm" aria-hidden="true"><div class="mb"><div class="mb-s"><canvas class="dm-d" width="1280" height="800"></canvas></div><div class="mb-b"></div></div><div class="ip"><canvas class="dm-m" width="390" height="844"></canvas></div></div>
</section>
{XRAY2 if d["slug"] == "responder" else ""}{proto}
{REQ(d)}
<section class="blk"><h2>Other services</h2><div class="oc-grid">{more}</div></section>
<section class="blk">{FOOT}{IMN()}</section>
</main>
{BAR(d["name"])}
{TX}
<script src="sub.js" defer></script>
</body>
</html>
'''
    open(R + "src/" + d["page"], "w", encoding="utf-8").write(voice(page))
print("pages generated:", 2 + len(SV))
