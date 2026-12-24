"""Pages de texte (support, confidentialité) : EN, FR, ES et AR, écrites à la main."""
MAIL = '<a href="mailto:334service@gmail.com">334service@gmail.com</a>'
CAL = '<a href="https://cal.com/services-334-6i5db9/proposal-call">cal.com/services-334-6i5db9</a>'
LI = 'https://www.linkedin.com/company/334-services/'
BACK = {"fr": "Retour à 334 Services", "en": "Back to 334 Services", "es": "Volver a 334 Services", "ar": "العودة إلى 334 Services"}
PAGES = {
"support.html": {
 "robots": "index,follow",
 "en": {"title": "Support", "desc": "How to reach 334 Services, what to expect, and what follow-up covers.", "h1": "Support", "intro": "How to reach us, and what to expect.",
  "sections": [
   ("How to reach us", [("ul", [f"Email: {MAIL}", f"A call: choose 15, 30 or 60 minutes at {CAL}", f'<a href="{LI}">LinkedIn company page</a>'])]),
   ("Requests", ["Every request receives a reply within 48 hours."]),
   ("What follow-up covers", ["Retraining, accuracy tracking, alert tuning and support as your data changes. No minimum term, cancel any month."]),
   ("What is not covered", ["New features and new data sources are agreed separately before any work starts."]),
   ("Time zone", ["Booking times are shown in your own time zone. Our reference time zone is Europe/Paris."]),
  ]},
 "fr": {"title": "Support", "desc": "Comment joindre 334 Services, à quoi vous attendre et ce que couvre le suivi.", "h1": "Support", "intro": "Comment nous joindre, et dans quels délais.",
  "sections": [
   ("Comment nous joindre", [("ul", [f"E-mail : {MAIL}", f"Un appel : choisissez 15, 30 ou 60 minutes sur {CAL}", f'<a href="{LI}">Page LinkedIn de l\'entreprise</a>'])]),
   ("Demandes", ["Chaque demande reçoit une réponse sous 48 heures."]),
   ("Ce que couvre le suivi", ["Réentraînement, suivi de la précision, réglage des alertes et support à mesure que vos données évoluent. Sans engagement, résiliable chaque mois."]),
   ("Ce qui n'est pas couvert", ["Les nouvelles fonctionnalités et les nouvelles sources de données font l'objet d'un accord séparé avant tout travail."]),
   ("Fuseau horaire", ["Les créneaux de rendez-vous s'affichent dans votre fuseau horaire. Notre fuseau de référence est Europe/Paris."]),
  ]},
 "es": {"title": "Soporte", "desc": "Cómo contactar con 334 Services, qué esperar y qué cubre el seguimiento.", "h1": "Soporte", "intro": "Cómo contactarnos y en qué plazos.",
  "sections": [
   ("Cómo contactarnos", [("ul", [f"Correo: {MAIL}", f"Una llamada: elija 15, 30 o 60 minutos en {CAL}", f'<a href="{LI}">Página de LinkedIn de la empresa</a>'])]),
   ("Solicitudes", ["Cada solicitud recibe una respuesta en 48 horas."]),
   ("Qué cubre el seguimiento", ["Reentrenamiento, seguimiento de la precisión, ajuste de alertas y soporte a medida que cambian sus datos. Sin permanencia, cancelable cualquier mes."]),
   ("Qué no está cubierto", ["Las nuevas funcionalidades y las nuevas fuentes de datos se acuerdan aparte antes de empezar cualquier trabajo."]),
   ("Zona horaria", ["Los horarios de reserva se muestran en su zona horaria. Nuestra zona horaria de referencia es Europe/Paris."]),
  ]},
 "ar": {"title": "الدعم", "desc": "كيف تتواصل مع 334 Services، وماذا تتوقع، وما الذي تغطيه خدمة المتابعة.", "h1": "الدعم", "intro": "طرق التواصل معنا ومواعيد الرد.",
  "sections": [
   ("كيف تتواصلون معنا", [("ul", [f"البريد الإلكتروني: {MAIL}", f"مكالمة: اختر 15 أو 30 أو 60 دقيقة عبر {CAL}", f'<a href="{LI}">صفحة الشركة على LinkedIn</a>'])]),
   ("الطلبات", ["نرد على كل طلب خلال 48 ساعة."]),
   ("ما الذي تغطيه المتابعة", ["إعادة التدريب، ومتابعة الدقة، وضبط التنبيهات، والدعم مع تطور بياناتك. دون حد أدنى للمدة، ويمكن الإلغاء في أي شهر."]),
   ("ما لا تشمله", ["الميزات ومصادر البيانات الجديدة يُتفق عليها بشكل منفصل قبل بدء أي عمل."]),
   ("المنطقة الزمنية", ["تظهر مواعيد الحجز بحسب منطقتك الزمنية. منطقتنا الزمنية المرجعية هي Europe/Paris."]),
  ]},
},
"privacy.html": {
 "robots": "index,follow",
 "en": {"title": "Privacy", "desc": "What data this site collects, why, and your rights.", "h1": "Privacy", "intro": "What this site does and does not collect.",
  "sections": [
   ("Who is responsible", [f"Soufiane Lachguer, for 334 Services. Contact: {MAIL}"]),
   ("Forms", ["The simulations stay in your browser. So do your selection of services and the projects you save: they are kept on your device only, until you remove them.", "The contact form and the “Request this service” form send your company name, your sector, your e-mail address, your answers and your selection to our mailbox through FormSubmit (formsubmit.co), an external service that delivers the message. We use them only to answer you, and delete them if you ask.", "The questions and answers at the bottom right work without any external service. A question you pass on to the contact form is kept only until you close the tab."]),
   ("Audience measurement", ["The site uses GoatCounter, which sets no cookies and stores no personal identifier. It counts visits, pages, referring sites, countries, and clicks on the main buttons."]),
   ("Booking a call", ["Calls are booked on Cal.com, which collects the name and email you enter there, under its own privacy policy."]),
   ("Fonts", ["The fonts are hosted on this site, so loading a page does not contact Google."]),
   ("Cookies and storage", ["This site sets no cookies. It remembers your language choice in your browser (local storage)."]),
   ("Your rights", ["You can ask for access, correction or deletion of your data at any time by writing to the address above. You can also complain to the CNIL (cnil.fr)."]),
  ]},
 "fr": {"title": "Confidentialité", "desc": "Les données que ce site collecte, pourquoi, et vos droits.", "h1": "Confidentialité", "intro": "Ce que ce site collecte, et ce qu'il ne collecte pas.",
  "sections": [
   ("Responsable", [f"Soufiane Lachguer, pour 334 Services. Contact : {MAIL}"]),
   ("Formulaires", ["Les simulations restent dans votre navigateur. Votre sélection de services et vos projets favoris aussi : ils sont conservés uniquement sur votre appareil, jusqu’à ce que vous les retiriez.", "Le formulaire de contact et le formulaire « Demander ce service » transmettent le nom de votre entreprise, votre secteur, votre adresse e-mail, vos réponses et votre sélection à notre messagerie par FormSubmit (formsubmit.co), un service externe qui achemine le message. Ces données servent uniquement à vous répondre et nous les supprimons sur demande.", "L’espace de questions en bas à droite fonctionne sans service externe. Une question transmise au formulaire de contact n’est conservée que jusqu’à la fermeture de l’onglet."]),
   ("Mesure d'audience", ["Le site utilise GoatCounter, qui ne dépose aucun cookie et ne stocke aucun identifiant personnel. L'outil compte les visites, les pages, les sites d'origine, les pays et les clics sur les boutons principaux."]),
   ("Prise de rendez-vous", ["Les appels se réservent sur Cal.com, qui collecte le nom et l'e-mail que vous y saisissez, selon sa propre politique de confidentialité."]),
   ("Polices", ["Les polices sont hébergées sur ce site : l'ouverture d'une page ne contacte pas Google."]),
   ("Cookies et stockage", ["Ce site ne dépose aucun cookie. Il mémorise votre choix de langue dans votre navigateur (stockage local)."]),
   ("Vos droits", ["Vous pouvez demander à tout moment l'accès, la rectification ou la suppression de vos données en écrivant à l'adresse ci-dessus. Vous pouvez aussi saisir la CNIL (cnil.fr)."]),
  ]},
 "es": {"title": "Privacidad", "desc": "Qué datos recoge este sitio, para qué y cuáles son sus derechos.", "h1": "Privacidad", "intro": "Lo que este sitio recoge y lo que no.",
  "sections": [
   ("Responsable", [f"Soufiane Lachguer, para 334 Services. Contacto: {MAIL}"]),
   ("Formularios", ["Las simulaciones permanecen en su navegador. También su selección de servicios y sus proyectos guardados: se conservan solo en su dispositivo hasta que los quite.", "El formulario de contacto y el formulario «Solicitar este servicio» envían el nombre de su empresa, su sector, su correo, sus respuestas y su selección a nuestro buzón mediante FormSubmit (formsubmit.co), un servicio externo que entrega el mensaje. Solo los usamos para responderle y los eliminamos si nos lo pide.", "El espacio de preguntas de abajo a la derecha funciona sin servicios externos. Una pregunta que pase al formulario de contacto se conserva solo hasta que cierre la pestaña."]),
   ("Medición de audiencia", ["El sitio usa GoatCounter, que no instala cookies ni guarda ningún identificador personal. Cuenta visitas, páginas, sitios de origen, países y clics en los botones principales."]),
   ("Reserva de llamadas", ["Las llamadas se reservan en Cal.com, que recoge el nombre y el correo que usted introduce allí, según su propia política de privacidad."]),
   ("Tipografías", ["Las tipografías están alojadas en este sitio: abrir una página no contacta con Google."]),
   ("Cookies y almacenamiento", ["Este sitio no instala cookies. Recuerda su elección de idioma en su navegador (almacenamiento local)."]),
   ("Sus derechos", ["Puede solicitar en cualquier momento el acceso, la rectificación o la supresión de sus datos escribiendo a la dirección indicada arriba. También puede presentar una reclamación ante la CNIL (cnil.fr)."]),
  ]},
 "ar": {"title": "الخصوصية", "desc": "ما البيانات التي يجمعها هذا الموقع، ولماذا، وما حقوقك.", "h1": "الخصوصية", "intro": "ما يجمعه هذا الموقع وما لا يجمعه.",
  "sections": [
   ("الجهة المسؤولة", [f"Soufiane Lachguer، لصالح 334 Services. للتواصل: {MAIL}"]),
   ("النماذج", ["تبقى عمليات المحاكاة داخل متصفحكم، وكذلك اختياراتكم من الخدمات والمشاريع المحفوظة: تُحفظ على جهازكم فقط إلى أن تزيلوها.", "يرسل نموذج التواصل ونموذج «طلب هذه الخدمة» اسم شركتكم وقطاعكم وبريدكم الإلكتروني وإجاباتكم واختياراتكم إلى بريدنا عبر FormSubmit (formsubmit.co)، وهي خدمة خارجية توصل الرسالة. نستخدم هذه البيانات للرد عليكم فقط، ونحذفها إذا طلبتم ذلك.", "تعمل مساحة الأسئلة في أسفل اليمين دون أي خدمة خارجية. والسؤال الذي تنقلونه إلى نموذج التواصل يُحفظ حتى إغلاق علامة التبويب فقط."]),
   ("قياس الزيارات", ["يستخدم الموقع أداة GoatCounter التي لا تضع ملفات تعريف الارتباط ولا تحفظ أي معرّف شخصي. وهي تحصي الزيارات والصفحات والمواقع المُحيلة والدول والنقرات على الأزرار الرئيسية."]),
   ("حجز المكالمات", ["تُحجز المكالمات عبر Cal.com الذي يجمع الاسم والبريد الإلكتروني اللذين تدخلهما هناك وفق سياسة الخصوصية الخاصة به."]),
   ("الخطوط", ["الخطوط مستضافة على هذا الموقع، لذلك لا يتصل متصفحك بـ Google عند فتح الصفحة."]),
   ("ملفات تعريف الارتباط والتخزين", ["لا يضع هذا الموقع أي ملفات تعريف ارتباط. ويحفظ اختيارك للغة في متصفحك (التخزين المحلي)."]),
   ("حقوقك", ["يمكنك في أي وقت طلب الاطلاع على بياناتك أو تصحيحها أو حذفها بالكتابة إلى العنوان أعلاه. ويمكنك أيضًا تقديم شكوى إلى الهيئة الفرنسية CNIL (cnil.fr)."]),
  ]},
},
}
CSS = """:root{--navy:#172a39;--paper:#e9e4e0;--coral:#fc563c;--soft:#f7f5f3;--mute:#3d494e;--line:rgba(23,42,57,.14)}
*{box-sizing:border-box;margin:0;padding:0}
body{background:var(--paper);color:var(--navy);font:400 1.0625rem/1.65 "Public Sans",system-ui,sans-serif;padding:1.5rem}
a{color:var(--navy);font-weight:600}
:focus-visible{outline:3px solid var(--coral);outline-offset:2px}
.page{max-width:46rem;margin:auto}
.top{display:flex;justify-content:space-between;align-items:center;gap:1rem}
h1,h2{font-family:"Bricolage Grotesque",system-ui,sans-serif;letter-spacing:-.02em}
h1{font-size:clamp(2rem,5vw,3rem);line-height:1.05;margin:1.5rem 0 .5rem}
h2{font-size:1.25rem;margin:2rem 0 .5rem}
.intro{color:var(--mute);margin-bottom:.5rem}
p,ul,dl{margin:.4rem 0}ul{padding-inline-start:1.3rem}li{margin:.25rem 0}
dl{display:grid;grid-template-columns:max-content 1fr;gap:.35rem 1.25rem}dt{font-weight:600}
@media(max-width:560px){dl{grid-template-columns:1fr;gap:.1rem}dt{margin-top:.7rem}dd,li,p{overflow-wrap:anywhere}}
.todo{background:#ffe3a3;padding:.05rem .4rem;border-radius:.3rem;font-weight:600}
.lang{position:relative;font-weight:600;font-size:.95rem}
.lang summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:.4rem;padding:.35rem .6rem;border:1px solid var(--line);border-radius:4px;background:var(--soft)}
.lang summary::-webkit-details-marker{display:none}
.lang summary::after{content:"";width:.4rem;height:.4rem;border:solid currentColor;border-width:0 2px 2px 0;rotate:45deg;margin:-.2rem .1rem 0 .2rem}
.lang img{border-radius:2px;box-shadow:0 0 0 1px rgba(23,42,57,.15)}
.lang ul{position:absolute;inset-inline-end:0;top:calc(100% + .4rem);background:#fff;border:1px solid var(--line);border-radius:4px;box-shadow:0 14px 30px rgba(23,42,57,.18);padding:.35rem;min-width:10rem;z-index:40;list-style:none}
.lang li{margin:0}.lang li a{display:flex;align-items:center;gap:.55rem;padding:.45rem .6rem;border-radius:.4rem;text-decoration:none;color:var(--navy)}
.lang li a:hover{background:var(--paper)}
@media (pointer:coarse),(max-width:40rem){.lang summary,.lang a{min-height:44px}.back,nav a,footer a,.brand,.top>a{display:inline-flex;align-items:center;min-height:44px}}"""
def body(sections):
    out = []
    for h, items in sections:
        out.append(f"<h2>{h}</h2>")
        for it in items:
            if isinstance(it, str): out.append(f"<p>{it}</p>")
            elif it[0] == "ul": out.append("<ul>" + "".join(f"<li>{x}</li>" for x in it[1]) + "</ul>")
            elif it[0] == "dl": out.append("<dl>" + "".join(f"<dt>{k}</dt><dd>{v}</dd>" for k, v in it[1]) + "</dl>")
    return "\n".join(out)

# pages légales et compléments RGPD (textpages2)
import textpages2
PAGES.update(textpages2.PAGES2)
for _l, _extra in textpages2.EXTRA_PRIVACY.items():
    _d = PAGES["privacy.html"][_l]
    _rights = _extra[2][0]
    _d["sections"] = [x for x in _d["sections"] if x[0] != _rights] + _extra
    _d["intro"] = _d["intro"]
SKIP = {"fr": "Aller au contenu", "en": "Skip to content", "es": "Saltar al contenido", "ar": "انتقل إلى المحتوى"}
def footer_nav(lang, current):
    links = "".join(f'<a href="{p}">{textpages2.NAV[p][lang]}</a>' for p in textpages2.NAV if p != current)
    return f'<nav class="legal" aria-label="Legal">{links}</nav>'
CSS += "\n.legal{display:flex;flex-wrap:wrap;gap:.4rem 1.4rem;margin-top:3rem;padding-top:1rem;border-top:1px solid var(--line)}.legal a{font-weight:500}\n.skip{position:absolute;top:-4rem;left:.5rem;background:#fc563c;color:#172a39;padding:.6rem 1rem;z-index:9}.skip:focus{top:.5rem}\n@media print{.top,.legal{display:none}body{background:#fff;color:#000}}"

CSS += """
body{padding:0}
.hd{padding:1.2rem 1.5rem 2rem}
.in{max-width:46rem;margin:auto}
.hd .top{display:flex;align-items:center;gap:1rem;flex-wrap:wrap}
.brand{display:flex;align-items:center;gap:.6rem;text-decoration:none;font:700 1.1rem "Bricolage Grotesque",system-ui,sans-serif;direction:ltr;margin-inline-end:auto}
.brand img{display:block}
.hd .back{font-weight:500;opacity:.85;font-size:.95rem}
.hd h1{margin-top:2.6rem}
.hd .intro{max-width:36rem}
.page{padding:1rem 1.5rem 3rem}
.page>*{max-width:46rem;margin-inline:auto}
.page h2{border-top:1px solid var(--line);padding-top:1.4rem;margin-top:2rem}
.page h2:first-child{border-top:0;margin-top:1rem}
.ft{background:var(--navy);color:var(--paper);padding:2rem 1.5rem 2.5rem}
.ft .legal{margin:0 0 1.2rem;padding:0;border:0}.ft a{color:var(--paper)}.ft small{color:#bfc4c6}
"""
