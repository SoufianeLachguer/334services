import re,html
R='/home/user/334services/'
s=open(R+'src/classic.html',encoding='utf-8').read()
svcs=re.findall(r'<article class="svc[^"]*" id="(s-[a-z]+)">(.*?)</article>',s,re.S)
def inner(tag,cls,x):
    m=re.search(r'<%s class="%s">(.*?)</%s>'%(tag,cls,tag),x,re.S);return m.group(1) if m else ''
S=[]
for i,(sid,x) in enumerate(svcs):
    name=re.sub(r'<svg.*?</svg>','',inner('p','name',x),flags=re.S)
    h3=re.search(r'<h3>(.*?)</h3>',x,re.S).group(1)
    pb=inner('p','pb',x);entry=inner('p','entry',x)
    go=re.search(r'<a class="btn" href="([^"]*)"[^>]*>(.*?)</a>',x,re.S)
    S.append(f'<article class="sv-item" data-i="{i}" id="{sid}"><p class="sv-n">{re.sub(r"^\d+\s*·\s*","",name)}</p><h3>{h3}</h3><p class="sv-pb">{pb}</p><p class="sv-pr">{entry}</p><p class="sv-go"><a class="pill" href="{go.group(1)}">{go.group(2)}</a></p></article>')
projs=re.findall(r'<article class="case proj"><figure class="pv".*?<img src="([^"]*)"[^>]*alt="([^"]*)".*?<div class="ptxt">(.*?)</div></article>',s,re.S)
P=[];CC=[];CP=[];PD=[]
for i,(src,alt,t) in enumerate(projs):
    h3=re.search(r'<h3>(.*?)</h3>',t,re.S).group(1);need=re.search(r'<p class="need">(.*?)</p>',t,re.S).group(1)
    tm=re.search(r'<ul class="tools">(.*?)</ul>',t,re.S);tools=re.findall(r'<li>(.*?)</li>',tm.group(1),re.S) if tm else ['Python','Forecast']
    where=re.search(r'<p class="where">(.*?)</p>',t,re.S);did=re.search(r'<ul class="did">(.*?)</ul>',t,re.S);prv=re.search(r'<p class="proves">(.*?)</p>',t,re.S);go2=re.search(r'<p class="go"><a class="btn" href="([^"]*)"',t,re.S)
    PD.append(f'<div class="pj-data" data-i="{i}" hidden><div class="pj-img"><img src="{src}" alt="{alt}" width="1600" height="1000"><p class="pj-cta"><a class="pill solid" href="{go2.group(1) if go2 else "quote.html"}">Request a similar project</a> <a class="pill" href="https://cal.com/services-334-6i5db9/quick-call">Book 15 minutes</a></p></div><div class="pj-body"><p class="where">{where.group(1) if where else ""}</p><h3>{h3}</h3><h4>The need</h4><p>{need}</p><h4>What I did</h4><ul class="did">{did.group(1) if did else ""}</ul><h4>The result</h4><p class="ph">{{Result to add: figures, time saved, client feedback}}</p><ul class="tools">{"".join("<li>"+x+"</li>" for x in tools)}</ul><p class="proves">{prv.group(1) if prv else ""}</p></div></div>')
    CC.append(f'<figure class="cc" data-i="{i}"><img src="{src}" alt="{alt}" loading="lazy" width="1600" height="1000"></figure>')
    CP.append(f'<div class="cap" data-i="{i}"><h3>{h3}</h3><p class="wneed">{need}</p><p class="wtool">{" · ".join("<span>"+x+"</span>" for x in tools[:3])}</p><p><button type="button" class="pill solid" data-open="{i}">See the details</button></p></div>')
ARW=lambda d:'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="%s" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'%d
LEFT,RIGHT=ARW("M15 5l-7 7 7 7"),ARW("M9 5l7 7-7 7")
plans=re.findall(r'<article class="case"><h3>(.*?)</h3><p class="price">(.*?)</p><p>(.*?)</p><p class="inc">(.*?)</p></article>',s,re.S)
PL=[f'<div class="pr"><h3>{a}</h3><p class="pp">{b}</p><p class="pd">{c}</p><p class="pi">{d}</p></div>' for a,b,c,d in plans]
assert len(S)==7 and len(CC)==8 and len(PL)==5,(len(S),len(CC),len(PL))
def g(rx):
    m=re.search(rx,src_classic,re.S);return m.group(0) if m else ''
src_classic=s_classic=open(R+'src/classic.html',encoding='utf-8').read()
HEAD=g(r'<title>.*?</title>')+'\n'+g(r'<meta name="description"[^>]*>')
HEAD2='\n'.join([g(r'<meta property="og:type"[^>]*>'),g(r'<meta property="og:site_name"[^>]*>'),g(r'<meta property="og:title"[^>]*>'),g(r'<meta property="og:description"[^>]*>'),g(r'<meta property="og:image"[^>]*>'),g(r'<meta name="twitter:card"[^>]*>'),g(r'<!--redir-->.*?<!--/redir-->'),g(r'<script type="application/ld\+json">\s*\{"@context":"https://schema.org","@type":"ProfessionalService".*?</script>'),g(r'<script data-goatcounter[^>]*></script>')])
TX=open('/tmp/gen3/tx.html',encoding='utf-8').read()
page=f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
{HEAD}
<meta name="theme-color" content="#090d13">
<link rel="icon" href="logo.svg">
<link rel="stylesheet" href="fonts/fonts.css">
<link rel="stylesheet" href="fonts/imm.css">
<link rel="stylesheet" href="imm.css">
<!--SEO-->
{HEAD2}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="hd"><a class="brand" href="./"><img src="logo.svg" alt="" width="28" height="28"> 334 Services</a><nav aria-label="Sections"><a href="#svc">Services</a><a href="#work">Projects</a><a href="#pricing">Pricing</a><a class="pill sm" href="#contact">Contact</a></nav><!--LANGMENU--></header>
<div id="prog" aria-hidden="true">P 000</div>
<canvas id="gl" aria-hidden="true"></canvas>
<main id="main">
<section class="h" id="hero">
  <div class="h-in">
    <h1><span class="ln"><span>An AI engineer</span></span><span class="ln"><span>inside <em>your team</em></span></span></h1>
    <p class="h-sub"><strong>One AI agency, one senior engineer.</strong> AI agents, prediction and custom software, until it works.</p>
    <p class="h-cta"><a class="pill solid" href="https://cal.com/services-334-6i5db9/quick-call">Book 15 minutes</a> <a class="pill" href="quote.html">Request a quote</a></p>
    <a class="h-who" href="#about"><img src="photo.jpg" alt="Soufiane Lachguer" width="112" height="112"><span><b>Soufiane Lachguer</b>Your single point of contact, from first call to handover</span></a>
  </div>
</section>
<section id="svc">
  <div class="sv-stick">
    <p class="sv-h">Seven ways I put AI to work in your business</p>
    <div class="sv-band"><div class="sv-list">{"".join(S)}</div><div class="nav2 sv-nav"><button type="button" class="sv-prev" aria-label="Previous service">{LEFT}</button><button type="button" class="sv-next" aria-label="Next service">{RIGHT}</button></div></div>
    <p class="sv-note">Demo screens use simulated data</p>
  </div>
</section>
<section id="work" class="blk">
  <h2>Work <em>delivered</em></h2>
  <p class="wk-sub">Click a project to see the need, what I built and the result.</p>
  <div class="cyl" role="group" aria-roledescription="carousel" aria-label="Projects"><div class="cyl-stage"><div class="cyl-ring">{"".join(CC)}</div></div></div>
  <div class="nav2"><button type="button" class="cyl-prev" aria-label="Previous project">{LEFT}</button><button type="button" class="cyl-next" aria-label="Next project">{RIGHT}</button></div>
  <div class="cyl-cap" aria-live="polite">{"".join(CP)}</div>
  {"".join(PD)}
</section>
<section id="pricing" class="blk">
  <h2>Pricing <em>excl.</em> VAT</h2>
  <div class="pr-list">{"".join(PL)}</div>
  <p class="pr-vat">France: add 20% VAT. Other countries: VAT shown in the quote.</p>
</section>
<section id="about" class="blk">
  <div class="ab-grid">
    <figure class="ab-ph"><img src="photo.jpg" alt="Soufiane Lachguer" width="896" height="1195" loading="lazy"></figure>
    <div class="ab-tx">
      <h2>One person solves <em>your problem</em></h2>
      <p class="ab-name"><b>Soufiane Lachguer</b>Data and AI engineer, forward deployed engineer</p>
      <p class="ab-p">From the first call to the handover, you talk to the same person: the one who builds it. No intermediary, no hand-offs.</p>
      <ul class="ab-ul"><li><b>Engineer</b>Data Science and AI, ESIEE Paris, with an Arts et Métiers background</li><li><b>Master's</b>Data Analysis and Innovation, Université Gustave Eiffel</li><li><b>Field</b>Data and AI for rail operations, then freelance forecasting and AI agents</li><li><b>Method</b>Work with the people on the ground, measure first, state the margin of error, hand over</li><li><b>Languages</b>French, English, Arabic, basic Spanish</li></ul>
      <p class="h-cta"><a class="pill solid" href="https://cal.com/services-334-6i5db9/quick-call">Book 15 minutes</a> <a class="pill" href="quote.html">Request a quote</a></p>
    </div>
  </div>
</section>
<section id="contact" class="blk">
  <h2>Tell me where your team <em>loses</em> time</h2>
  <p class="c-p">A few lines in the quote form are enough. Free quote within 48 hours, no commitment.</p>
  <p class="c-mail"><a href="mailto:334service@gmail.com">334service@gmail.com</a></p>
  <p class="h-cta"><a class="pill solid" href="quote.html">Request a quote</a> <a class="pill" href="https://cal.com/services-334-6i5db9/quick-call">Book a call</a> <a class="pill" href="https://www.linkedin.com/company/334-services/">LinkedIn</a></p>
  <p class="foot">334 Services, by Soufiane Lachguer · Paris, France · <a href="support.html">Support</a> · <a href="legal.html">Legal notice</a> · <a href="terms.html">Terms</a> · <a href="privacy.html">Privacy</a> · <a href="cookies.html">Cookies</a> · <a href="classic.html">Classic version</a></p>
</section>
</main>
{TX}
<script src="app.js" defer></script>
</body>
</html>
'''
open(R+'src/index.html','w',encoding='utf-8').write(page)
print(len(page))
