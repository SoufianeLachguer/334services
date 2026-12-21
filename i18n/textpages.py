"""Pages de texte (support, mentions légales, confidentialité) : FR et EN, écrites à la main."""
MAIL = '<a href="mailto:334service@gmail.com">334service@gmail.com</a>'
CAL = '<a href="https://cal.com/services-334-6i5db9/proposal-call">cal.com/services-334-6i5db9</a>'
TODO = {"fr": '<mark class="todo">À COMPLÉTER</mark>', "en": '<mark class="todo">TO COMPLETE</mark>'}
BACK = {"fr": "Retour à 334 Services", "en": "Back to 334 Services"}
PAGES = {
"support.html": {
 "robots": "index,follow",
 "en": {"title": "Support", "desc": "How to reach 334 Services, what to expect, and what the Run plan covers.", "h1": "Support", "intro": "How to reach me, and what to expect.",
  "sections": [
   ("How to reach me", [("ul", [f"Email: {MAIL}", f"A call: choose 15, 30 or 60 minutes at {CAL}", '<a href="https://www.linkedin.com/company/334-services/">LinkedIn company page</a>'])]),
   ("Quotes", ["Every quote request receives a detailed quote within 48 hours."]),
   ("What the Run plan covers", ["Retraining, accuracy tracking, alert tuning and support as your data changes. From €190/month, no minimum term, cancel any month."]),
   ("What is not covered", ["New features and new data sources are quoted separately before any work starts."]),
  ]},
 "fr": {"title": "Support", "desc": "Comment joindre 334 Services, à quoi vous attendre et ce que couvre le suivi.", "h1": "Support", "intro": "Comment me joindre, et à quoi vous attendre.",
  "sections": [
   ("Comment me joindre", [("ul", [f"E-mail : {MAIL}", f"Un appel : choisissez 15, 30 ou 60 minutes sur {CAL}", '<a href="https://www.linkedin.com/company/334-services/">Page LinkedIn de l\'entreprise</a>'])]),
   ("Devis", ["Chaque demande de devis reçoit un devis détaillé sous 48 heures."]),
   ("Ce que couvre le suivi (Run)", ["Réentraînement, suivi de la précision, réglage des alertes et support à mesure que vos données évoluent. À partir de 190 €/mois, sans engagement, résiliable chaque mois."]),
   ("Ce qui n'est pas couvert", ["Les nouvelles fonctionnalités et les nouvelles sources de données font l'objet d'un devis séparé avant tout travail."]),
  ]},
},
"legal.html": {
 "robots": "noindex,follow",
 "en": {"title": "Legal notice", "desc": "Legal notice of the 334 Services website.", "h1": "Legal notice", "intro": "Information about the publisher and host of this site.",
  "sections": [
   ("Publisher", ["334 Services, run by Soufiane Lachguer. Publication director: Soufiane Lachguer.", f"Contact: {MAIL}"]),
   ("Business details", [("dl", [("Legal form", TODO["en"]), ("SIRET", TODO["en"]), ("Registered address", TODO["en"]), ("VAT number", TODO["en"])])]),
   ("Hosting", ["GitHub Pages, operated by GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA."]),
   ("Intellectual property", ["The texts, design, logo and demo of this site belong to 334 Services. Any reproduction without permission is prohibited."]),
   ("Personal data", ['See the <a href="privacy.html">privacy page</a>.']),
  ]},
 "fr": {"title": "Mentions légales", "desc": "Mentions légales du site 334 Services.", "h1": "Mentions légales", "intro": "Informations sur l'éditeur et l'hébergeur de ce site.",
  "sections": [
   ("Éditeur", ["334 Services, exploité par Soufiane Lachguer. Directeur de la publication : Soufiane Lachguer.", f"Contact : {MAIL}"]),
   ("Informations sur l'entreprise", [("dl", [("Forme juridique", TODO["fr"]), ("SIRET", TODO["fr"]), ("Adresse", TODO["fr"]), ("N° de TVA", TODO["fr"])])]),
   ("Hébergement", ["GitHub Pages, exploité par GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis."]),
   ("Propriété intellectuelle", ["Les textes, le design, le logo et la démo de ce site appartiennent à 334 Services. Toute reproduction sans autorisation est interdite."]),
   ("Données personnelles", ['Voir la page <a href="privacy.html">confidentialité</a>.']),
  ]},
},
"privacy.html": {
 "robots": "index,follow",
 "en": {"title": "Privacy", "desc": "What data this site collects, why, and your rights.", "h1": "Privacy", "intro": "What this site does and does not collect.",
  "sections": [
   ("Who is responsible", [f"Soufiane Lachguer, for 334 Services. Contact: {MAIL}"]),
   ("Forms", ["The quote and contact forms work inside your browser. Nothing is sent until you send the email yourself, and the email contains only what you typed. I use it to answer your request, and I delete it on request."]),
   ("Audience measurement", ["The site uses GoatCounter, which sets no cookies and stores no personal identifier. It counts visits, pages, referring sites, countries, and clicks on the main buttons."]),
   ("Booking a call", ["Calls are booked on Cal.com, which collects the name and email you enter there, under its own privacy policy."]),
   ("Fonts", ["The site loads its fonts from Google Fonts, so your browser contacts Google servers when a page loads."]),
   ("Cookies and storage", ["This site sets no cookies. It remembers your language choice in your browser (local storage)."]),
   ("Your rights", ["You can ask for access, correction or deletion of your data at any time by writing to the address above. You can also complain to the CNIL (cnil.fr)."]),
  ]},
 "fr": {"title": "Confidentialité", "desc": "Les données que ce site collecte, pourquoi, et vos droits.", "h1": "Confidentialité", "intro": "Ce que ce site collecte, et ce qu'il ne collecte pas.",
  "sections": [
   ("Responsable", [f"Soufiane Lachguer, pour 334 Services. Contact : {MAIL}"]),
   ("Formulaires", ["Les formulaires de devis et de contact fonctionnent dans votre navigateur. Rien n'est envoyé tant que vous n'envoyez pas vous-même l'e-mail, et il ne contient que ce que vous avez saisi. Je l'utilise pour répondre à votre demande et je le supprime sur demande."]),
   ("Mesure d'audience", ["Le site utilise GoatCounter, qui ne dépose aucun cookie et ne stocke aucun identifiant personnel. L'outil compte les visites, les pages, les sites d'origine, les pays et les clics sur les boutons principaux."]),
   ("Prise de rendez-vous", ["Les appels se réservent sur Cal.com, qui collecte le nom et l'e-mail que vous y saisissez, selon sa propre politique de confidentialité."]),
   ("Polices", ["Le site charge ses polices depuis Google Fonts : votre navigateur contacte donc les serveurs de Google à l'ouverture d'une page."]),
   ("Cookies et stockage", ["Ce site ne dépose aucun cookie. Il mémorise votre choix de langue dans votre navigateur (stockage local)."]),
   ("Vos droits", ["Vous pouvez demander à tout moment l'accès, la rectification ou la suppression de vos données en écrivant à l'adresse ci-dessus. Vous pouvez aussi saisir la CNIL (cnil.fr)."]),
  ]},
},
}
CSS = """:root{--navy:#172a39;--paper:#e9e4e0;--coral:#fc563c;--soft:#f7f5f3;--mute:#3d494e;--line:rgba(23,42,57,.14)}
*{box-sizing:border-box;margin:0;padding:0}
body{background:var(--paper);color:var(--navy);font:400 1.0625rem/1.65 "Instrument Sans",system-ui,sans-serif;padding:1.5rem}
a{color:var(--navy);font-weight:600}
:focus-visible{outline:3px solid var(--coral);outline-offset:2px}
.page{max-width:46rem;margin:auto}
.top{display:flex;justify-content:space-between;align-items:center;gap:1rem}
h1,h2{font-family:Archivo,system-ui,sans-serif;letter-spacing:-.02em}
h1{font-size:clamp(2rem,5vw,3rem);line-height:1.05;margin:1.5rem 0 .5rem}
h2{font-size:1.25rem;margin:2rem 0 .5rem}
.intro{color:var(--mute);margin-bottom:.5rem}
p,ul,dl{margin:.4rem 0}ul{padding-inline-start:1.3rem}li{margin:.25rem 0}
dl{display:grid;grid-template-columns:max-content 1fr;gap:.35rem 1.25rem}dt{font-weight:600}
.todo{background:#ffe3a3;padding:.05rem .4rem;border-radius:.3rem;font-weight:600}
.lang{position:relative;font-weight:600;font-size:.95rem}
.lang summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:.4rem;padding:.35rem .6rem;border:1px solid var(--line);border-radius:.5rem;background:var(--soft)}
.lang summary::-webkit-details-marker{display:none}
.lang summary::after{content:"";width:.4rem;height:.4rem;border:solid currentColor;border-width:0 2px 2px 0;rotate:45deg;margin:-.2rem .1rem 0 .2rem}
.lang img{border-radius:2px;box-shadow:0 0 0 1px rgba(23,42,57,.15)}
.lang ul{position:absolute;inset-inline-end:0;top:calc(100% + .4rem);background:#fff;border:1px solid var(--line);border-radius:.6rem;box-shadow:0 14px 30px rgba(23,42,57,.18);padding:.35rem;min-width:10rem;z-index:40;list-style:none}
.lang li{margin:0}.lang li a{display:flex;align-items:center;gap:.55rem;padding:.45rem .6rem;border-radius:.4rem;text-decoration:none;color:var(--navy)}
.lang li a:hover{background:var(--paper)}
@media (pointer:coarse),(max-width:40rem){.lang summary{min-height:44px}}"""
def body(sections):
    out = []
    for h, items in sections:
        out.append(f"<h2>{h}</h2>")
        for it in items:
            if isinstance(it, str): out.append(f"<p>{it}</p>")
            elif it[0] == "ul": out.append("<ul>" + "".join(f"<li>{x}</li>" for x in it[1]) + "</ul>")
            elif it[0] == "dl": out.append("<dl>" + "".join(f"<dt>{k}</dt><dd>{v}</dd>" for k, v in it[1]) + "</dl>")
    return "\n".join(out)
