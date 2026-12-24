"""Generates src/index.html (home), src/about.html and src/service-*.html from the content of src/classic.html.
Run:  python3 immersive/gen_pages.py   then   python3 i18n/build.py
No text is invented here: every sentence comes from classic.html or is a new string translated in i18n/*.json."""
import json, re, os, subprocess, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + "/"
src = open(R + "src/classic.html", encoding="utf-8").read()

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
# three families; "i" stays the number of the screens (screens.js), only the order of the page changes
FAM = [("AI and automation", ["fde", "responder", "automation"]), ("Software and data", ["software", "predict"]), ("Digital experiences", ["site", "saas-3d", "seo"])]
for n, (_, l) in enumerate(FAM):
    for d in SV:
        if d["slug"] in l: d["f"] = n
SV.sort(key=lambda d: (d["f"], FAM[d["f"]][1].index(d["slug"])))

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
<link rel="preload" href="fonts/funnel-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="fonts/imm.css">
<link rel="stylesheet" href="imm.css">
<link rel="stylesheet" href="sims.css">
<!--SEO-->
{extra}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
'''

def MENU(home):
    p = "" if home else "./"
    return '<details class="mn"><summary aria-label="Menu"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="m1" d="M4 8h16M4 16h16"/><path class="m2" d="M6 6l12 12M18 6L6 18"/></svg></summary><nav aria-label="Menu">' + "".join(f'<a href="{p}#{k}">{t}</a>' for k, t in [("trades", "Made for your trade"), ("svc", "Services"), ("try", "Try a demo"), ("work", "Projects"), ("reviews", "Client reviews"), ("faq", "Frequent questions"), ("contact", "Contact"), ("about", "About")]) + BOOK(True) + "</nav></details>"

def BAR(t): return f'<div class="bbar"><b>{t}</b>{BOOK(True)}</div>'

def header(home):
    return '<header class="hd"><a class="brand' + ("" if home else " mini") + '" href="./" aria-label="334 Services"><span><img src="logo-h.svg" alt="" width="163" height="26"></span></a>' + nav(home) + "<!--LANGMENU-->" + MENU(home) + "</header>\n"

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
SMT = "They show neither our clients nor our premises, and their authors do not endorse us."
BY2 = ("CC BY 2.0", "https://creativecommons.org/licenses/by/2.0/")
# photos of the trades: author, page, licence
FL = "https://www.flickr.com/photos/"
CRED = {"t-clinic": ("Micah Sittig", FL + "msittig/5389243125", *BY2), "t-sign": ("European Southern Observatory", FL + "esoastronomy/5375781378", *BY2), "t-hotel": ("Simon_sees", FL + "39551170@N02/11267201646", *BY2),
        "s-message": ("WEB.DE", FL + "webde/20708707595", *BY2), "s-papers": ("Mike Mozart", FL + "jeepersmedia/12896181524", *BY2), "s-team": ("Seth Sawyers", FL + "sidewalk_flying/2211175132", *BY2), "s-invoices": ("Keith Williamson", FL + "elwillo/5101091597", *BY2),
        "s-repair": ("Keith Williamson", FL + "elwillo/5306295850", *BY2), "s-coffee": ("GoToVan", FL + "gotovan/10378228883", *BY2), "s-search": ("Thomas Rydberg", FL + "trydberg/7398054862", *BY2),
        "t-dish": ("思弦 張", "https://www.flickr.com/photos/small_0323/5736643534", *BY2), "t-stadium": ("Cltjames", "https://commons.wikimedia.org/wiki/File:Adrar_Stadium_Agadir,_FIFA_CWC_2013.jpg", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/"),
        "health": ("CMRF Crumlin", "https://www.flickr.com/photos/cmrf_crumlin/4837513697", *BY2), "t-truck": ("Toni Carvajal", "https://www.flickr.com/photos/toni_carvajal/6865334991", *BY2), "t-jewel": ("The Met", "https://www.metmuseum.org/art/collection/search/106575", "CC0", "https://creativecommons.org/publicdomain/zero/1.0/"),
        **{k: (*W[k]["by"][:2], *BY2) for k in ("office", "hotel")}}
def IMN(ks=()):
    cr = ", ".join(f'<a href="{c[1]}" target="_blank" rel="noopener">{c[0]}</a> <a href="{c[3]}" target="_blank" rel="noopener">{c[2]}</a>' for c in (CRED[k] for k in ks))
    ph = f'<span>Photos of the trades, resized or cropped:</span> {cr}. <span>{SMT}</span> <span>The SNCF Voyageurs and Transilien logos show where our founder worked on two projects. They belong to SNCF, which does not endorse this site.</span> ' if ks else ""
    return f'<p class="im-n" id="images"><b aria-hidden="true">*</b> <span>Illustration images.</span> {ph}<span>The simulations use invented companies, people and figures. Product names belong to their owners.</span></p>'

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
def LOGO(name, fill, defs=""):
    d = re.search(r' d="([^"]+)"', open(R + "immersive/logos/%s.svg" % name, encoding="utf-8").read()).group(1)
    return f'<svg viewBox="0 0 24 24" aria-hidden="true">{defs}<path fill="{fill}" d="{d}"/></svg>'
TOOLI = {"Python": LOGO("python", "#3776AB"), "n8n": LOGO("n8n", "#EA4B71"), "Scala": LOGO("scala", "#DC322F"), "Pandas": LOGO("pandas", "#150458"), "scikit-learn": LOGO("scikitlearn", "#E8791B"), "Jira": LOGO("jira", "#0052CC"), "HubSpot": LOGO("hubspot", "#FF5C35"), "Google Cloud": LOGO("googlecloud", "#4285F4"), "JavaScript": LOGO("javascript", "#B59B00")}
S, BL, BR, BT = [], [], [], []
# who each project was made for: a logo with the division, or one line
CF = "Client whose name is kept confidential"
KC = "Client project, name kept confidential"
WHO = [("SNCF Voyageurs, TER", "img/client-ter.webp", 640, 164, "TER division, an assignment led by our founder"), (CF, "img/client-confidential-agents.webp", 560, 234, KC), (CF, "img/client-confidential-forecast.webp", 560, 364, KC), ("SNCF Voyageurs, Transilien", "img/client-transilien.webp", 800, 186, "Transilien division, an assignment led by our founder")] + [("Personal project and interactive demo",)] + [("Personal project",)] * 3
# technologies: only what the text or the screen of the project shows
TECH = [["Python", "SQL", "Scala", "LightGBM", "LLM", "RAG", "Power BI", "Power Apps", "Power Automate", "Météo-France data"],
        ["n8n", "Python", "LLM", "RAG", "Vector database", "Webhooks", "HubSpot", "Jira", "ERP", "Human validation"],
        ["Python", "Pandas", "scikit-learn", "LSTM", "Random Forest", "ARIMA", "Feature engineering", "NOAA data", "MAE / RMSE"],
        ["SQL", "Python", "Power BI", "Consistency rules", "Anomaly detection", "Mobile alerts"],
        ["JavaScript", "Linear regression", "Backtesting", "Prediction interval", "Anomaly detection", "What-if simulation"],
        ["Collaborative filtering", "NLP", "MovieLens", "IMDb", "Rotten Tomatoes", "Preprocessing", "EDA", "MAE / RMSE", "AWS", "Google Cloud"],
        ["CNN", "Deep learning", "Face detection", "Conv2D", "MaxPooling", "ReLU", "Image preprocessing", "Confusion matrix"],
        ["NLP", "Text classification", "Intent recognition", "Entity recognition", "Sentiment analysis", "Conversation memory", "Human escalation", "Real-time web interface"]]
# results: the figures of the demonstration screens, always shown with NOTE. Never present them as measured at a client.
RES = [[("+42%", "traffic announced for the next day"), ("+18 min", "delay expected, wind and events combined"), ("76%", "delay risk between 4:30 and 7:30 pm")],
       [("98.4%", "of requests sorted correctly"), ("$0.024", "of AI cost per request"), ("−39%", "on that cost after optimisation")],
       [("0.88 °C", "mean error with LSTM, the best model"), ("1.14 °C", "with Random Forest"), ("1.79 °C", "with ARIMA")],
       [("94.2%", "of duty days respect the rest period"), ("92.5%", "respect the rest between two shifts"), ("3", "anomalies flagged, two of them critical")],
       [("±15", "orders of mean daily error"), ("62%", "less error than “same day last week”"), ("8 weeks", "of test the model had never seen")],
       [("96%", "match for the first film suggested"), ("42", "swipes to build the taste profile"), ("6", "films suggested")],
       [("89.4%", "accuracy"), ("88.7%", "precision"), ("89.1%", "recall")],
       [("98%", "confidence on the intent detected"), ("4", "readings per message: intent, entities, sentiment, context"), ("1", "switch to hand over to a person")]]
NOTE = "Example figures from the demonstration, not results measured at a client."
NOTES = {4: "Calculated by the demo on simulated orders.", 5: "Example figures from the demonstration.", 6: "Example figures from the demonstration.", 7: "Example figures from the demonstration."}
# what the work makes possible: never a measured result
GAIN = ["Operations teams know what to expect tomorrow, and why, before the day starts.",
        "Each request reaches the right team without being read one by one, and every answer can be checked.",
        "The method is chosen on evidence, and anyone can redo the comparison.",
        "Inconsistencies show up by themselves instead of being hunted down line by line.",
        "You know how far to trust the forecast before placing an order.",
        "The same principle suggests the right product in an online shop.",
        "The same method can sort product photos or spot a defect.",
        "Customers get an answer at once, and your team keeps the cases that need a person."]
# on a phone a page has two views: the project (bk-1), then the solution and the figures (bk-2); a computer shows both at once
def V1(x): return f'<div class="bk-1">{x}</div>'
def V2(x): return f'<div class="bk-2">{x}</div>'
MORE = '<button type="button" class="bk-more" aria-expanded="false"><span class="m0">See the solution</span><span class="m1">Back to the project</span></button>'
def GAINH(t): return V1(f'<h4>What it changes</h4><p class="bk-w">{t}</p>')
def RESH(rows, note, real=False): return V2(f'<h4>{"Results" if real else "Example figures"}</h4><dl class="bk-r">' + "".join(f"<div><dt>{b}</dt><dd>{a}</dd></div>" for a, b in rows) + f'</dl><p class="bk-x">{note}</p>')
def TECHH(l): return V2('<h4>Technologies</h4><p class="bk-t">' + "".join(f'<span>{TOOLI.get(x, "")}{x}</span>' for x in l) + "</p>")
for d in SV:
    S.append(f'<article class="sv-item" data-i="{d["i"]}" data-f="{d["f"]}" id="{d["sid"]}"><p class="sv-n">{d["name"]}</p><h3>{d["h3"]}</h3><p class="sv-pb">{d["pb"]}</p><p class="sv-go"><a class="pill" href="{d["page"]}">Learn more</a></p></article>')
for i, (img, alt, t) in enumerate(projs):
    h3 = re.search(r"<h3>(.*?)</h3>", t, re.S).group(1); need = re.search(r'<p class="need">(.*?)</p>', t, re.S).group(1)
    tm = re.search(r'<ul class="tools">(.*?)</ul>', t, re.S); tools = re.findall(r"<li>(.*?)</li>", tm.group(1), re.S) if tm else ["Python", "Forecast"]
    where = re.search(r'<p class="where">(.*?)</p>', t, re.S); did = re.search(r'<ul class="did">(.*?)</ul>', t, re.S)
    prv = re.search(r'<p class="proves">(.*?)</p>', t, re.S); go2 = re.search(r'<p class="go"><a class="btn" href="([^"]*)"', t, re.S)
    W0 = WHO[i]; dl = re.findall(r"<li>(.*?)</li>", did.group(1), re.S)[:3] if did else []; bim = "img/book-" + os.path.basename(img).replace("-1600", "").split(".")[0].replace("project-", "") + ".webp"
    TAG = '<p class="bk-c">' + (f'<img src="{W0[1]}" alt="{W0[0]}" width="{W0[2]}" height="{W0[3]}">' + (f"<span>{W0[4]}</span>" if W0[4] else "") if len(W0) > 1 else f"<b>{W0[0]}</b>") + "</p>"
    HRT = f'<button type="button" class="hrt" data-like="{i}" aria-pressed="false" aria-label="Save this project"><svg viewBox="0 0 24 24" aria-hidden="true"><defs><clipPath id="hc{i}"><path d="M12 20.500C5 15.500 2.800 12 2.800 8.700A4.900 4.900 0 0 1 12 6.300a4.900 4.900 0 0 1 9.200 2.400c0 3.300-2.200 6.800-9.200 11.800z"/></clipPath></defs><g clip-path="url(#hc{i})"><path class="hf" d="M-24 4q6-3 12 0t12 0 12 0 12 0 12 0 12 0V30H-24z"/></g><path class="ho" d="M12 20.500C5 15.500 2.800 12 2.800 8.700A4.900 4.900 0 0 1 12 6.300a4.900 4.900 0 0 1 9.200 2.400c0 3.300-2.200 6.800-9.200 11.800z"/></svg></button>'
    PIC = f'<figure class="im-s"><img data-src="{bim}" alt="{alt}" width="1344" height="756"></figure>'
    q = (re.search(r"\?s=([a-z]+)", go2.group(1)) if go2 else None); rel = {"auto": "automation"}.get(q.group(1), q.group(1)) if q else "predict"
    BL.append(f'<div class="bk-p bk-b">{TAG}{PIC}<h3>{h3}</h3><p class="bk-g">{HRT}</p></div>')
    BR.append(f'<div class="bk-p bk-f"><div class="bk-m">{TAG}{PIC}<h3>{h3}</h3></div>{V1(f'<h4>The problem</h4><p class="bk-w">{need}</p>')}{V2("<h4>The solution</h4><ul>" + "".join("<li>" + x + "</li>" for x in dl) + "</ul>")}{GAINH(GAIN[i])}{RESH(RES[i], NOTES.get(i, NOTE))}{TECHH(TECH[i])}{MORE}<p class="bk-g"><a class="bk-a" href="{"forecast.html" if i == 4 else f"service-{rel}.html"}">{"Open the forecast" if i == 4 else "See the related service"}</a> <span class="bk-m">{HRT.replace(f'hc{i}', f'hd{i}')}</span></p></div>'); BT.append(plain(h3))
# phone assistant of a dental practice (Paris, name kept confidential): one film per language with its subtitles drawn in, made by immersive/video (build.py picks the language)
VID = '<div class="vd-w"><video class="vd" controls playsinline preload="none" poster="video/call-en.webp" width="1920" height="1080" aria-label="Video with sound: the AI assistant takes a call for a dental practice"><source src="video/call-en-m.mp4" type="video/mp4" media="(max-width:800px)"><source src="video/call-en.mp4" type="video/mp4"></video><button type="button" class="vd-s" hidden>Turn the sound on</button></div>'
DT, DH = '<p class="bk-c"><img src="img/client-confidential-dental.webp" alt="Client whose name is kept confidential" width="560" height="498"><span>Client project, dental practice in Paris</span></p>', "The dental receptionist is an AI"
DK = re.search(r'<button type="button" class="hrt".*?</button>', BL[0], re.S).group(0).replace('data-like="0"', 'data-like="8"').replace("hc0", "hc8")
BL.insert(1, f'<div class="bk-p bk-b">{DT}{VID}<h3>{DH}</h3><p class="bk-g">{DK}</p></div>')
BR.insert(1, f'<div class="bk-p bk-f"><div class="bk-m">{DT}{VID}<h3>{DH}</h3></div>{V1('<h4>The problem</h4><p class="bk-w">Answer every call, spot the emergencies and book appointments without interrupting a treatment.</p>')}<div class="bk-2"><h4>The solution</h4><ul><li>A voice assistant that picks up, asks for the reason and has the patient rate the pain</li><li>Two slots offered from the calendar, then the appointment confirmed and the patient’s details noted</li><li>An honest answer when the caller asks whether it is an AI</li></ul></div>{GAINH("The team stays with the patients in the chair while every call is answered.")}{RESH([("1 min 18", "for the whole call"), ("2", "slots offered to the patient"), ("1", "appointment confirmed, no human involved")], "Measured on the call in the video.", True)}{TECHH(["Voice AI", "Speech recognition", "Speech synthesis", "LLM", "Online calendar", "Urgency rules"])}{MORE}<p class="bk-g"><a class="bk-a" href="service-responder.html#call">See the related service</a> <span class="bk-m">{DK.replace("hc8", "hd8")}</span></p></div>')
BT.insert(1, DH)
# ticketing of the Adrar stadium with Sonarges (its name and logo: agreement confirmed by Soufix on 2026-12-24). A demonstration, not in service: always say so
AT, AH = '<p class="bk-c"><img src="img/client-sonarges.webp" alt="Sonarges" width="900" height="212"><span>Project of 334 with Sonarges, at the demonstration stage</span></p>', "The Adrar stadium in Agadir, seen from your seat"
AP = '<div class="bk-x" data-embed="Choose your seat in the Adrar stadium"><figure class="im-s"><img data-src="img/book-adrar.webp" alt="The stands and the pitch of the Adrar stadium in Agadir" width="1344" height="756"></figure></div>'  # book.js puts the real demonstration there when the page is open
AK = DK.replace('data-like="8"', 'data-like="9"').replace("hc8", "hc9")
BL.append(f'<div class="bk-p bk-b">{AT}{AP}<h3>{AH}</h3><p class="bk-g">{AK}</p></div>')
BR.append(f'''<div class="bk-p bk-f"><div class="bk-m">{AT}{AP}<h3>{AH}</h3></div>{V1('<h4>The problem</h4><p class="bk-w">Supporters pay for a seat without knowing what they will see from it.</p>')}<div class="bk-2"><h4>The solution</h4><ul><li>A plan of the stadium where you pick a block and a free seat</li><li>The view from that seat, to turn in every direction before paying</li><li>A ticket summary, ready to be connected to a ticket office</li></ul></div>{V1('<h4>Where the project stands</h4><p class="bk-w">The stadium, in Agadir, is being renovated for the 2030 World Cup. This tool is a demonstration and is not in service yet.</p>')}{V2('<h4>In the demonstration</h4><dl class="bk-r"><div><dt>blocks to choose from</dt><dd>28</dd></div><div><dt>to look around from the seat</dt><dd>360°</dd></div><div><dt>languages</dt><dd>4</dd></div></dl><p class="bk-x">Seats, prices and views are estimates, to be replaced with the official plan. Photo: <a href="https://commons.wikimedia.org/wiki/File:Adrar_Stadium_Agadir,_FIFA_CWC_2013.jpg" target="_blank" rel="noopener">Cltjames</a>, CC BY-SA 4.0, advertising blurred.</p>')}{TECHH(["3D modelling", "WebGL", "JavaScript", "OpenStreetMap"])}{MORE}<p class="bk-g"><a class="bk-a" href="demos/stadium/index.html?l=en">Open it full screen</a> <span class="bk-m">{AK.replace("hc9", "hd9")}</span></p></div>''')
BT.append(AH)
ORD = [9, 0, 4, 1, 2, 3, 5, 6, 7, 8]  # his order: stadium, TER, Transilien, dental practice, AI agents, forecast, then personal projects
BL, BR, BT = ([x[k] for k in ORD] for x in (BL, BR, BT))
CALLV = f'''<section class="blk simb" id="call"><h2>Listen to it take a call</h2>
  <p class="ab-p">A dental practice in Paris, a patient in pain. The assistant rates the urgency, finds a slot and books the appointment. Turn the sound on: the call is in French, with subtitles.</p>
  {VID}
  <p class="tiny">The name of the practice is kept confidential.</p></section>'''
# leaves of the book: the cover, then the text of a project on the front and the picture of the next one on the back
CVR = '<div class="bk-p bk-f bk-cv"><div class="bk-lb"><img src="logo-h.svg" alt="334 Services" width="163" height="26"><p class="bk-ti">Work delivered</p></div><p class="bk-op">Open the book</p></div>'
FR, BK = [CVR] + BR, BL + ['<div class="bk-p bk-b bk-pl"><img src="logo.svg" alt="" width="160" height="160"></div>']
BOOKL = "".join(f'<div class="bk-l" data-i="{i}" data-t="{([""] + BT)[i]}">{a}{b}</div>' for i, (a, b) in enumerate(zip(FR, BK)))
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
# product simulations (immersive/src/sims, sims3d): the texts of the products live there, in four languages
SIMN = json.loads(subprocess.check_output(["node", "--input-type=module", "-e", "const m={};for(const l of ['en','fr','es','ar']){const d=(await import(process.argv[1]+l+'.js'))[l];m[l]=Object.fromEntries(Object.entries(d).filter(([k])=>k!='ui').map(([k,v])=>[k,v.title]))}console.log(JSON.stringify(m))", "file://" + os.path.abspath(R + "immersive/src/sims") + "/"]))
json.dump({l: {SIMN["en"][k]: SIMN[l][k] for k in SIMN["en"]} for l in ("fr", "es", "ar")}, open(R + "i18n/sims.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
JS3 = ' data-js="sims.js" data-s3="sims3d.js"'
SIM = {"fde": "An assistant that knows your contracts and procedures, answers with its source and prepares the next step.", "software": "A planning tool built around the way your teams work, ready for the days when nothing goes as planned.",
       "responder": "One inbox for WhatsApp, e-mail and your website. The assistant solves what it can and hands the rest to your team.", "automation": "Invoices read, checked against the order and posted, with a person deciding whenever something does not match.",
       "predict": "What you will sell, when you will run out, and how much to order. Move the sliders and the forecast follows.", "site": "A product site your visitors can turn, open and customise. This one is for a watch: yours will be about you.",
       "seo": "Why AI assistants quote others instead of you, what to change on the page, and how we follow the result.", "saas-3d": "A complete 15-second film drawn in 3D, in the three formats your campaigns need."}
def SIMU(k, h="Try it with your company", x=None, i="simulation", n="Simulated data. The company name you type stays in your browser."): return f'''<section class="blk simb" id="{i}"><h2>{h}</h2>
  <p class="ab-p">{x or SIM[k]}</p>
  <div class="simx" data-simx="{k}"{JS3}></div>
  <p class="tiny">{n}</p></section>'''
# website service: a whole site to scroll inside the window (source in immersive/fizzi, Apache 2.0: keep the credit and the licence link)
SODA = SIMU("soda", "Visit a site like yours could be", "Move over the window and scroll: the product follows the reader from the first screen to the last. This one sells soda; yours will be about you.",
            n='Demonstration for a fictional brand, adapted by 334 from <a href="https://github.com/digitalfairy/fizzi-soda-brand" target="_blank" rel="noopener">fizzi-soda-brand</a> by digitalfairy, <a href="demos/334-drink/LICENSE" target="_blank" rel="noopener">Apache 2.0 licence</a>.')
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
# home page: the simulations side by side, then six fields that each open the simulation closest to their problem
# kind, service page, photograph (img/sim, real people and places, faces blurred), then the moment of the day the tool is made for: a scene, never a testimonial
PICK = [('soda', 'site', None, 'Your site is the first handshake', 'This one sells a soda. Scroll inside it: the can follows your finger from the first screen to the last. Yours will tell your own story.'),
        ('responder', 'responder', 's-message', '11:04 p.m., a customer writes', 'Her kitchen door arrived cracked, and the fitter comes on Friday. Your team is asleep. She still gets a real answer, tonight.'),
        ('fde', 'fde', 's-papers', '“Where did we put that contract?”', 'Everyone has searched these shelves at least once. Here, you ask the question the way you would ask a colleague, and the page opens.'),
        ('report', 'automation', 's-team', 'Monday morning, everyone has a different figure', 'One says the month is good, the other says it isn’t. The group’s figures, on one page, end the argument before the coffee gets cold.'),
        ('automation', 'automation', 's-invoices', 'The pile nobody wants to start', 'Invoices read one by one, on a corner of the table, on a Sunday. The tool reads them, checks them against the order and only shows you the odd ones.'),
        ('software', 'software', 's-repair', '7:40 a.m., a technician calls in sick', 'Four customers were counting on him today. The schedule finds who can go, without you making twenty phone calls.'),
        ('predict', 'predict', 's-coffee', 'The day the coffee runs out', 'A regular walks in, and there is none left. The tool sees it coming weeks ahead and tells you how much to order, and when.'),
        ('saas-3d', 'saas-3d', None, 'Fifteen seconds to be understood', 'A short film that explains your product to someone who has never heard of it. Press play, then imagine yours.'),
        ('seo', 'seo', 's-search', 'She doesn’t open Google any more, she asks', 'A future customer puts her question to an AI, from a park bench. Either your name is in the answer, or someone else’s is.')]
SIMN["en"]["soda"] = SIMN["en"]["site"]
def STY(k, f, h, t):
    im = f'<div class="im-s"><img data-src="img/sim/{f}.webp" alt="" width="960" height="640"></div>' if f else ""
    return f'<div class="sty{"" if f else " sty-n"}" data-for="{k}"{"" if k == PICK[0][0] else " hidden"}>{im}<div><h3>{h}</h3><p>{t}</p></div></div>'

TRY = f'''<section id="try" class="blk">
  <h2>See it with your own company</h2>
  <p class="wk-sub">Nine moments that happen in every company, and the tool that takes care of each one. Write your company name at the top of the window and it becomes yours.</p>
  <div class="pick"><div class="pick-t" role="group" aria-label="Choose a simulation">{"".join(f'<button type="button" data-kind="{k}" data-href="service-{p}.html{"#reporting" if k == "report" else ""}" aria-pressed="false">{SIMN["en"][k]}</button>' for k, p, *_ in PICK)}</div>
    {"".join(STY(k, f, h, t) for k, _, f, h, t in PICK)}
    <div class="pick-v"{JS3}></div>
    <p class="h-cta pick-c"><a class="pill solid pick-m" href="service-site.html">See this service</a> <a class="pill" href="#contact">Describe another need</a></p></div>
  <p class="tiny">Simulated data. The company name you type stays in your browser.</p>
</section>
'''
# the first two cards open original demonstrations of their own (immersive/demos), the others the product switcher above
TRADES = [("t-dish", "demos/restaurant/index.html?l=en", "Restaurants", "Your guests turn the dish with a finger, then see it on their table at its real size. Your waiters get an alert when a table waits too long or needs cleaning.", "Open the 3D menu", ("demos/tables/index.html?l=en", "See the waiters’ alerts")),
          ("t-stadium", "demos/stadium/index.html?l=en", "Sport and ticketing", "Your supporters pick a block, sit down and turn their head: they see the pitch as they will on match day, before they pay. Shown with the Adrar stadium in Agadir.", "Choose a seat in the stadium"),
          ("estate", "demos/estate/index.html?l=en", "Real estate", "Your buyers start in the garden, open the door and visit room by room, from their sofa. They only travel for the homes they already like.", "Visit the house"),
          ("t-clinic", "demos/care/index.html?l=en", "Health and care", "“Is it busy right now?” Your patients ask on WhatsApp, get an honest waiting time and a message when it calms down. They wait at home, not on a chair.", "Read the conversation"),
          ("t-truck", "demos/route/index.html?l=en", "Transport and logistics", "The strait closes because of the wind, and eleven trucks are on the road. See which customers are affected, compare the ways round and send the instructions.", "Take the control room", ("demos/load/index.html?l=en", "Load a container in 3D")),
          ("t-jewel", "demos/atelier/index.html?l=en", "Luxury and retail", "Your customers pass a finger over a piece and it turns to show its back. They see the cut and the fabric before they visit the shop.", "Enter the collection"),
          ("t-sign", "demos/clause/index.html?l=en", "Consulting, law and finance", "A contract to sign before tonight. The tool points to the risky clauses, explains them in plain words and prepares the report for your client.", "Analyse a contract"),
          ("t-hotel", "demos/stay/index.html?l=en", "Hotels and leisure", "Your guests walk through the room, the terrace and the pool before they book. They arrive knowing they chose well.", "Visit the hotel")]
def TD(n, k, sim, t, x, a, more=None): return f'<li class="td im-s{"" if n else " on"}"><img src="img/sim/{k}.webp" alt="" width="1024" height="683" loading="lazy"><div class="td-t"><h3><button type="button" aria-expanded="{"false" if n else "true"}">{t}</button></h3><div class="td-x"><p>{x}</p><a class="td-a" {f'href="{sim}"' if "/" in sim else f'href="#try" data-sim="{sim}"'}>{a}</a>{f'<a class="td-a" href="{more[0]}">{more[1]}</a>' if more else ""}</div></div></li>'
TRD = f'<section id="trades" class="blk"><h2>Made for your trade</h2><p class="wk-sub">Every field has its own daily headache. Open yours and try the tool for yourself.</p><ul class="tds">{"".join(TD(n, *x) for n, x in enumerate(TRADES))}</ul></section>\n'
# reviews: immersive/reviews.json holds [{"stars": 5, "text": "...", "name": "...", "company": "..."}], only real ones, published with the client's agreement
STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.800l2.900 5.900 6.500.900-4.700 4.600 1.100 6.500L12 17.600l-5.800 3.100 1.100-6.500L2.600 9.600l6.500-.900z"/></svg>'
# a mark may end in a half: the star is then filled on half its width
def STARS(k): return "".join(f'<i style="--f:{100 * max(0, min(1, k - n)):.0f}%">{STAR}{STAR.replace("<svg", '<svg class="sf"', 1)}</i>' for n in range(5))
RV = json.load(open(R + "immersive/reviews.json", encoding="utf-8"))
def REVIEW(v):
    text = f'<p>{v["text"]}</p>' if v["text"] else ""
    company = f'<span>{v["company"]}</span>' if v["company"] else ""
    logo = f'<img src="{v["logo"][0]}" alt="" width="{v["logo"][1]}" height="{v["logo"][2]}" loading="lazy">' if v.get("logo") else ""
    return f'<li class="rv-c"><p class="rv-n"><span class="rv-s" aria-hidden="true">{STARS(v["stars"])}</span><b>{v["stars"]:g}/5</b></p>{text}<p class="rv-w"><b><bdi>{v["name"]}</bdi></b>{logo}</p>{company}</li>'
RVC = "".join(map(REVIEW, RV))
RVS = f'''<section id="reviews" class="blk"><div class="rvs"><div><h2>Client reviews</h2><p class="wk-sub">{"What our clients say, with their agreement." if RV else "The first reviews are on their way. Each one will come from a real client, with their agreement."}</p></div>
  {f'<ul class="rv-l">{RVC}</ul>' if RV else f'<p class="rv-s" aria-hidden="true">{STARS(0)}</p>'}
  <button type="button" class="pill" data-review>Leave a review</button></div></section>
<dialog class="rvd" aria-labelledby="rvd-t"><button type="button" class="rvd-x" aria-label="Close">×</button>
  <form class="rvf" novalidate data-to="334service@gmail.com" data-endpoint="__FORM_ENDPOINT__">
    <h2 id="rvd-t">Your review</h2>
    <fieldset class="rvk"><legend>Your mark</legend><div class="rvk-s"><span class="rv-s" aria-hidden="true">{STARS(0)}</span>{"".join(f'<input type="radio" name="stars" value="{n / 2:g}" aria-label="{n / 2:g}/5">' for n in range(1, 11))}</div><output class="rvk-o" aria-live="polite"></output></fieldset><p class="qz-e" data-e="stars" hidden>Choose your stars.</p>
    <label class="qz-f"><span>First and last name</span><input type="text" name="name" autocomplete="name" maxlength="80" required></label><p class="qz-e" data-e="name" hidden>Enter your first and last name.</p>
    <label class="qz-f"><span>Company name (optional)</span><input type="text" name="company" autocomplete="organization" maxlength="80"></label>
    <p class="rq-h" aria-hidden="true"><input type="text" name="_honey" tabindex="-1" autocomplete="off"></p>
    <p class="rvf-n">By sending it, you agree that your name, your company and your mark appear on this site.</p>
    <button type="submit" class="rq-b"><span class="rl">Send my review</span><svg viewBox="0 0 56 56" aria-hidden="true"><circle class="rg" cx="28" cy="28" r="20" fill="none" stroke="currentColor" stroke-width="3.500" stroke-linecap="round"/><path class="rk" d="M18 29l7 7 14-15" fill="none" stroke="currentColor" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="rd" aria-hidden="true">Thank you</span></button>
    <p class="rvf-s" role="status"></p><p class="rvf-no" hidden>The review could not be sent. <a href="mailto:334service@gmail.com">Send it by e-mail</a></p>
    <p class="rvf-w" hidden>Thank you. Your review is on your screen. Everyone will see it once we have checked it.</p>
  </form></dialog>
'''
FAQ_JS = 'import(process.argv[1]).then(m=>console.log(JSON.stringify(Object.fromEntries(Object.entries(m.FAQ).map(([l,d])=>[l,[20,7,3,8,25,22].map(i=>d.qa[i].slice(0,2))])))))'
FQ = json.loads(subprocess.check_output(["node", "--input-type=module", "-e", FAQ_JS, "file://" + os.path.abspath(R + "immersive/src/faq.js")]))
json.dump({l: {a: b for x, y in zip(FQ["en"], FQ[l]) for a, b in zip(x, y)} for l in ("fr", "es", "ar")}, open(R + "i18n/faq.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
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
RDV = f'<a class="rdv" href="{CAL}" target="_blank" rel="noopener">{CALI}<span>Book an appointment</span></a>'
HEAD_SEO = "\n".join(filter(None, [g(r'<meta property="og:type"[^>]*>'), g(r'<meta property="og:site_name"[^>]*>'), g(r'<meta property="og:title"[^>]*>'), g(r'<meta property="og:description"[^>]*>'), g(r'<meta property="og:image"[^>]*>'), g(r'<meta name="twitter:card"[^>]*>'), g(r'<!--redir-->.*?<!--/redir-->'), g(r'<script type="application/ld\+json">\s*\{"@context":"https://schema.org","@type":"ProfessionalService".*?</script>'), GCS]))
home = head(re.search(r"<title>(.*?)</title>", src).group(1), re.search(r'<meta name="description" content="([^"]*)"', src).group(1), HEAD_SEO + LDJS + "<!--FAQLD-->") + LOADER + header(True) + PROG + '<canvas id="gl" aria-hidden="true"></canvas>\n<main id="main">\n' + f'''<section class="hy" id="hero">
  <picture class="hy-bg"><source media="(max-aspect-ratio:4/5)" srcset="img/hero-334-m.webp"><img src="img/hero-334.webp" alt="334 in 3D between two chevrons, crossed by the signals of a neural network" width="1600" height="900" fetchpriority="high"></picture>
  <canvas class="hy-gl" aria-hidden="true"></canvas>
  <div class="hy-top">
    <h1><span class="ln"><span>You command.</span></span><span class="ln"><span>The machine obeys.</span></span></h1>
    <div class="hy-r"><p>334 Services is the AI agency for small businesses, shops and professional firms. We build the agents, software and websites that do the work for you.</p>
      <p class="h-cta"><a class="pill solid" href="#try">Try a demo</a> <a class="pill" href="#svc">See our services</a> {RDV}</p></div>
  </div>
  <div class="hy-s"><button type="button" class="hy-pp" aria-label="Pause the animation"><svg viewBox="0 0 20 20" aria-hidden="true"><path class="pa" d="M6 4h3v12H6zM11 4h3v12h-3z" fill="currentColor"/><path class="pg" d="M6 3.500l10 6.500-10 6.500z" fill="currentColor"/></svg></button></div>
</section>
{TRD}<section id="svc">
  <div class="sv-stick">
    <div class="sv-h"><h2>Our services</h2><p>Eight services in three families. Pick yours.</p><div class="sv-f" role="group" aria-label="Families of services">{"".join(f'<button type="button" data-f="{n}" aria-pressed="false">{t}</button>' for n, (t, _) in enumerate(FAM))}</div></div>
    <div class="sv-band"><div class="sv-list">{"".join(S)}</div><div class="nav2 sv-nav"><button type="button" class="sv-prev" aria-label="Previous service">{LEFT}</button><button type="button" class="sv-next" aria-label="Next service">{RIGHT}</button></div></div>
    <p class="sv-note">Demo screens use simulated data</p>
  </div>
</section>
{TRY}<section id="work" class="dk"><div class="blk">
  <h2>Work delivered</h2>
  <p class="wk-sub">Open the book and turn the pages, one project at a time.</p>
  <div class="bk" role="group" aria-label="Book of projects">{BOOKL}<div class="bk-end bk-p"><img src="logo-h.svg" alt="" width="163" height="26"><h3>The next page could be yours</h3><p>Tell us what your team would like to stop doing by hand.</p><a class="pill solid" href="#contact">Tell us about your project</a></div></div>
  <div class="nav2 bk-n"><button type="button" class="bk-prev" aria-label="Previous page">{LEFT}</button><span class="bk-pos" aria-live="polite"></span><button type="button" class="bk-next" aria-label="Next page">{RIGHT}</button></div>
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
  {FOOT}{IMN([x[0] for x in TRADES if x[0] in CRED] + [x[2] for x in PICK if x[2]])}
</div></section>
</main>
{BAR("Let us talk about your project")}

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
      <p class="h-cta">{BOOK(True)} <a class="pill" href="service-responder.html#simulation">Try a demo</a></p>
    </div>
  </div>
</section>
<section class="blk" id="steps"><h2>One advisor in charge of your project</h2>
  <p class="ab-p">From the first exchange to deployment and follow-up, the same advisor follows your topic and brings in the speciality it needs.</p>
  <ol class="acc">{ACC}</ol></section>
<section class="blk"><p class="foot2">{FOOT}</p></section>
</main>

<script src="sub.js" defer></script>
</body>
</html>
'''
open(R + "src/about.html", "w", encoding="utf-8").write(about)

# ------------------------------------------------------------------ SERVICE PAGES
for d in SV:
    PAGE_SVC = True
    links = d["links"]
    others = [l for l in links[1:] if "quote" not in l[0]]  # the first link of the data source is the old quote page
    btns = '<a class="pill solid" href="#request">Request this service</a> ' + ('<a class="pill" href="#simulation">Try the demo</a> ' if d["slug"] in SIM else "") + "".join(f'<a class="pill" href="{h}">{t}</a> ' for h, t in others) + BOOK()
    proto = (SODA if d["slug"] == "site" else SIMU(d["slug"])) + (SIMU("report", "Your reporting, ready before the meeting", "The whole group on one page: click a region, see what caused the gap, and get the committee report.", "reporting") if d["slug"] == "automation" else CALLV if d["slug"] == "responder" else "")
    more = "".join(f'<a class="oc" href="{o["page"]}"><span>{o["name"]}</span><b>{o["h3"]}</b></a>' for o in SV if o["i"] != d["i"])
    title = plain(d["h3"])
    page = head(title, plain(d["pb"]), GCS) + header(False) + PROG + '<main id="main" class="sp">\n' + f'''<section class="blk sp-h">
  <a class="back" href="./#svc">All services</a>
  <p class="sv-n">{d["name"]}</p>
  <div class="sp-g"><h1>{d["h3"]}</h1>
  <div><p class="lead">{d["pb"]}</p>
  <p class="h-cta">{btns}</p></div></div><span class="cal-l" hidden>Meeting about: {{s}}</span>
</section>
{proto}
<section class="dk"><div class="blk two">
  <div><h2>What you get</h2><ul class="dl">{d["dl"]}</ul></div>
  <div><h2>How it works</h2><ol class="steps">{d["steps"]}</ol></div>
</div></section>
{XRAY2 if d["slug"] == "responder" else ""}
{REQ(d)}
<section class="blk"><h2>Other services</h2><div class="oc-grid">{more}</div></section>
<section class="blk">{FOOT}{IMN()}</section>
</main>
{BAR(d["name"])}

<script src="sub.js" defer></script>
</body>
</html>
'''
    open(R + "src/" + d["page"], "w", encoding="utf-8").write(voice(page))
print("pages generated:", 2 + len(SV))
