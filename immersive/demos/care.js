/* "334 Care": a waiting room. A patient takes a number and follows the wait on a phone, the front desk calls in the right order, the screen on the wall shows numbers only. Everything runs in the page with imaginary patients. The photograph is a real waiting room. */
import { LANG, HOME, CALM, h, btn, MARK, want } from "./ui.js";
const T = {
  en: { back: "Back to 334", title: "Everyone knows when it is their turn", tabs: ["Patient", "Front desk"], hi: "Good morning", why: "Why are you here today?", sv: { C: "Consultation", B: "Blood test", P: "Prescription" }, rooms: { 1: "Room 1", 2: "Room 2", 3: "Room 3", 4: "Desk 4" }, pr: "I am pregnant, elderly or have a disability", take: "Take a number", num: "Your number", ahead: (n) => (n === 0 ? "You are next" : n === 1 ? "1 person before you" : `${n} people before you`), wait: (m) => `about ${m} min`, free: "You can step out: this page tells you when to come back.", soon: "Please come back to the waiting room, you are almost next.", turn: "It is your turn", go: (r) => `Go to ${r}`, again: "Take another number", you: "you",
    now: "Now called", then: "Next", call: "Call next", q: (n) => (n === 1 ? "1 person waiting" : `${n} people waiting`), long: (m) => `Longest wait: ${m} min`, rs: { u: "Urgent, flagged by the nurse", p: "Priority", l: "Waiting for more than 40 min", n: "In order of arrival" }, ur: "Mark as urgent", no: "Absent", empty: "Nobody is waiting", inr: "free", min: (m) => `${m} min`, called: (n, r) => `Number ${n} is called to ${r}`,
    note: "Demonstration: imaginary patients, and one minute lasts five seconds. The screen shows numbers, never names. A caregiver always decides what is urgent. Photo:", res: "logos blurred" },
  fr: { back: "Retour à 334", title: "Chacun sait quand vient son tour", tabs: ["Patient", "Accueil"], hi: "Bonjour", why: "Quel est le motif de votre venue ?", sv: { C: "Consultation", B: "Prise de sang", P: "Ordonnance" }, rooms: { 1: "Salle 1", 2: "Salle 2", 3: "Salle 3", 4: "Guichet 4" }, pr: "Je suis enceinte, une personne âgée ou en situation de handicap", take: "Prendre un numéro", num: "Votre numéro", ahead: (n) => (n === 0 ? "Vous êtes le prochain numéro" : n === 1 ? "1 personne avant vous" : `${n} personnes avant vous`), wait: (m) => `environ ${m} min`, free: "Vous pouvez sortir : cette page vous dira quand revenir.", soon: "Revenez en salle d’attente, c’est bientôt à vous.", turn: "C’est votre tour", go: (r) => `Direction : ${r}`, again: "Prendre un autre numéro", you: "vous",
    now: "Appelé maintenant", then: "Ensuite", call: "Appeler", q: (n) => (n === 1 ? "1 personne attend" : `${n} personnes attendent`), long: (m) => `Plus longue attente : ${m} min`, rs: { u: "Urgent, signalé par l’infirmière", p: "Prioritaire", l: "Attend depuis plus de 40 min", n: "Par ordre d’arrivée" }, ur: "Signaler une urgence", no: "Absent", empty: "Personne n’attend", inr: "libre", min: (m) => `${m} min`, called: (n, r) => `Le numéro ${n} est appelé : ${r}`,
    note: "Démonstration : patients imaginaires, et une minute dure cinq secondes. L’écran affiche des numéros, jamais de noms. Un soignant décide toujours de ce qui est urgent. Photo :", res: "logos floutés" },
  es: { back: "Volver a 334", title: "Cada uno sabe cuándo le toca", tabs: ["Paciente", "Recepción"], hi: "Buenos días", why: "¿Cuál es el motivo de su visita?", sv: { C: "Consulta", B: "Análisis de sangre", P: "Receta" }, rooms: { 1: "Sala 1", 2: "Sala 2", 3: "Sala 3", 4: "Mostrador 4" }, pr: "Estoy embarazada, soy una persona mayor o tengo una discapacidad", take: "Tomar un número", num: "Su número", ahead: (n) => (n === 0 ? "Usted es el siguiente número" : n === 1 ? "1 persona antes que usted" : `${n} personas antes que usted`), wait: (m) => `unos ${m} min`, free: "Puede salir: esta página le avisará cuándo volver.", soon: "Vuelva a la sala de espera, casi le toca.", turn: "Es su turno", go: (r) => `Diríjase a: ${r}`, again: "Tomar otro número", you: "usted",
    now: "Llamando ahora", then: "Después", call: "Llamar", q: (n) => (n === 1 ? "1 persona espera" : `${n} personas esperan`), long: (m) => `Espera más larga: ${m} min`, rs: { u: "Urgente, avisado por enfermería", p: "Prioritario", l: "Espera desde hace más de 40 min", n: "Por orden de llegada" }, ur: "Marcar como urgente", no: "Ausente", empty: "Nadie espera", inr: "libre", min: (m) => `${m} min`, called: (n, r) => `Se llama al número ${n}: ${r}`,
    note: "Demostración: pacientes imaginarios, y un minuto dura cinco segundos. La pantalla muestra números, nunca nombres. El personal sanitario decide siempre qué es urgente. Fotografía:", res: "logotipos difuminados" },
  ar: { back: "العودة إلى 334", title: "كل مريض يعرف متى يحين دوره", tabs: ["المريض", "الاستقبال"], hi: "صباح الخير", why: "ما سبب زيارتكم اليوم؟", sv: { C: "استشارة", B: "تحليل دم", P: "وصفة طبية" }, rooms: { 1: "القاعة 1", 2: "القاعة 2", 3: "القاعة 3", 4: "الشباك 4" }, pr: "أنا حامل أو من كبار السن أو في وضعية إعاقة", take: "خذوا رقماً", num: "رقمكم", ahead: (n) => (n === 0 ? "رقمكم هو التالي" : n === 1 ? "شخص واحد قبلكم" : n === 2 ? "شخصان قبلكم" : `${n} أشخاص قبلكم`), wait: (m) => `نحو ${m} د`, free: "يمكنكم الخروج، فهذه الصفحة ستخبركم متى تعودون.", soon: "عودوا إلى قاعة الانتظار، اقترب دوركم.", turn: "حان دوركم", go: (r) => `توجهوا إلى ${r}`, again: "خذوا رقماً آخر", you: "أنتم",
    now: "النداء الآن", then: "التالي", call: "نادوا التالي", q: (n) => (n === 1 ? "شخص واحد ينتظر" : `عدد المنتظرين: ${n}`), long: (m) => `أطول انتظار: ${m} د`, rs: { u: "حالة مستعجلة أبلغت عنها الممرضة", p: "أولوية", l: "ينتظر منذ أكثر من 40 دقيقة", n: "حسب ترتيب الوصول" }, ur: "حالة مستعجلة", no: "غائب", empty: "لا أحد ينتظر", inr: "شاغر", min: (m) => `${m} د`, called: (n, r) => `نداء على الرقم ${n}: ${r}`,
    note: "عرض تجريبي: المرضى خياليون، والدقيقة تساوي خمس ثوانٍ. تعرض الشاشة أرقاماً لا أسماء. والطاقم الطبي هو من يقرر دائماً ما هو مستعجل. الصورة:", res: "مع تمويه الشعارات" },
}[LANG];

/* ---- the queue: urgent first, then priority or a wait of more than 40 minutes, then the order of arrival ---- */
const AVG = { C: 12, B: 6, P: 3 }, ROOMS = { 1: "C", 2: "C", 3: "B", 4: "P" }, last = { C: 26, B: 14, P: 8 };
let Q = [["C", 24, 43, 0], ["C", 25, 31, 1], ["B", 13, 12, 0], ["C", 26, 9, 0], ["B", 14, 5, 0], ["P", 8, 2, 0]].map(([s, n, m, p]) => ({ s, n: s + n, m, p })), me = null, serial = 0;
const R = Object.fromEntries(Object.entries({ 1: ["C22", 3], 2: ["C23", 7], 3: ["B12", 4], 4: ["P7", 1] }).map(([k, [n, left]]) => [k, { n, left, at: ++serial }]));
const rank = (x) => (x.u ? 0 : x.p || x.m > 40 ? 1 : 2), why = (x) => (x.u ? "u" : x.p ? "p" : x.m > 40 ? "l" : "n");
const line = (s) => Q.filter((x) => !s || x.s === s).sort((a, b) => rank(a) - rank(b) || b.m - a.m || (a === me) - (b === me));
/* the wait is the work before you, shared between the rooms that do it */
function wait(x) { const rs = Object.keys(ROOMS).filter((r) => ROOMS[r] === x.s).map((r) => (R[r].n ? R[r].left : 0)), i = line(x.s).indexOf(x); for (let k = 0; k < i; k++) { rs.sort((a, b) => a - b); rs[0] += AVG[x.s]; } return Math.max(1, Math.round(Math.min(...rs))); }

/* ---- page ---- */
const br = h("span", "br"); br.dir = "ltr"; br.innerHTML = `${MARK} Care`; const back = h("a", "bk", T.back); back.href = HOME;
const im = h("img", "ph"); im.src = "room.webp"; im.alt = ""; im.width = 1536; im.height = 1022;
const nowN = h("b", "nn"), nowR = h("span", "nr"), nxt = h("p", "nx"), brd = h("div", "brd", h("small", "", T.now), nowN, nowR, nxt), chairs = h("div", "chs"), sc = h("div", "sc", im, brd, chairs), live = h("p", "vh"); live.setAttribute("role", "status"); chairs.setAttribute("aria-hidden", "true");
/* chairs of the photograph, in percent; the last one, the red stool, is kept for the visitor */
const SEAT = [[79.8, 54.3], [83.6, 57], [86.9, 59.4], [15.6, 71.5], [12.4, 81.5], [90.2, 62.3], [94.3, 66.5], [2.6, 92], [82.6, 83]];
const link = (t, u) => { const a = h("a", "", t); a.href = u; a.target = "_blank"; a.rel = "noopener"; return a; };
const tabs = h("div", "tabs", ...T.tabs.map((t, i) => btn("", t, () => tab(i)))), pat = h("section", "pat"), desk = h("section", "desk"), rms = h("div", "rms"), sum = h("p", "sum"), lst = h("ul", "lst"); desk.append(rms, sum, lst);
const note = h("p", "sm", T.note + " ", link("CMRF Crumlin", "https://www.flickr.com/photos/cmrf_crumlin/4837513697"), LANG === "ar" ? "، " : ", ", link("CC BY 2.0", "https://creativecommons.org/licenses/by/2.0/"), `${LANG === "ar" ? "،" : ","} ${T.res}.`);
document.body.append(h("main", "st", h("header", "top", br, back), sc), h("aside", "pn", h("h1", "", T.title), tabs, pat, desk, want(), note, live));
const tab = (i) => { [...tabs.children].forEach((b, k) => b.setAttribute("aria-pressed", k === i)); pat.hidden = i !== 0; desk.hidden = i !== 1; };

/* patient: reason, then ticket, then the call */
let sv = "C"; const pri = h("input"); pri.type = "checkbox"; pri.id = "pri"; const pl = h("label", "pl", pri, h("span", "", T.pr)); pl.htmlFor = "pri";
const why_ = h("div", "wy", ...Object.keys(T.sv).map((k) => { const b = btn("sv", T.sv[k], () => { sv = k; ask(); }); b.dataset.k = k; return b; })); why_.setAttribute("role", "group"); why_.setAttribute("aria-label", T.why);
const tk = { n: h("b", "tn"), a: h("p", "ta"), w: h("p", "tw"), s: h("p", "ts"), i: h("i", "ti") };
function ask() { [...why_.children].forEach((b) => b.setAttribute("aria-pressed", b.dataset.k === sv)); }
function start() { me = null; pat.className = "pat"; pat.replaceChildren(h("p", "hi", T.hi), h("h2", "", T.why), why_, pl, btn("go", T.take, take)); ask(); }
function take() {
  me = { s: sv, n: sv + ++last[sv], m: 0, p: pri.checked, me: 1 }; Q.push(me); me.w0 = wait(me); pat.className = "pat tk"; pat.replaceChildren(h("p", "tl", `${T.num}, ${T.sv[sv]}`), tk.n, h("div", "tb", tk.i), tk.w, tk.a, tk.s); draw(); tk.s.tabIndex = -1; tk.s.focus({ preventScroll: true });
}
function call(r, x) {
  if (!x) return; Q.splice(Q.indexOf(x), 1); R[r] = { n: x.n, left: Math.max(1, Math.round(AVG[x.s] * (.75 + Math.random() * .5))), at: ++serial, me: x === me }; brd.classList.remove("ring"); void brd.offsetWidth; brd.classList.add("ring"); live.textContent = T.called(x.n, T.rooms[r]);
  if (x === me) { me = null; tab(0); pat.className = "pat tk on"; pat.replaceChildren(h("p", "tl", T.turn), h("b", "tn", x.n), h("p", "tw", T.go(T.rooms[r])), btn("go", T.again, start)); if (navigator.vibrate) try { navigator.vibrate(200); } catch (_) {} }
  draw();
}
const tags = new Map();
function draw() {
  const [r, c] = Object.entries(R).filter(([, x]) => x.n).sort((a, b) => b[1].at - a[1].at)[0] || []; nowN.textContent = c ? c.n : "–"; nowR.textContent = r ? T.rooms[r] : ""; const L = line(); nxt.textContent = L.length ? `${T.then} ` : ""; L.slice(0, 3).forEach((x) => nxt.append(h("bdi", x === me ? "y" : "", x.n)));
  if (me) { const n = line(me.s).indexOf(me), w = wait(me); tk.n.textContent = me.n; tk.a.textContent = T.ahead(n); tk.w.textContent = T.wait(w); tk.s.textContent = w > 4 ? T.free : T.soon; pat.classList.toggle("near", w <= 4); tk.i.style.width = Math.max(6, Math.min(100, 100 * (1 - w / (me.w0 + 1)))) + "%"; }
  /* one mark on a chair per person waiting */
  const used = new Set([...tags.values()].map((t) => t.i)); for (const [x, t] of tags) if (!Q.includes(x)) { t.e.classList.add("out"); setTimeout(() => t.e.remove(), 400); tags.delete(x); used.delete(t.i); }
  for (const x of Q) { let t = tags.get(x); if (!t) { const i = x === me ? 8 : SEAT.findIndex((_, k) => k < 8 && !used.has(k)); if (i < 0) continue; used.add(i); t = { i, e: h("span", "ch") }; t.e.style.left = SEAT[i][0] + "%"; t.e.style.top = SEAT[i][1] + "%"; chairs.append(t.e); tags.set(x, t); } t.e.textContent = x === me ? `${x.n} ${T.you}` : x.n; t.e.className = "ch " + (x === me ? "y" : why(x)); }
  rms.replaceChildren(...Object.keys(ROOMS).map((k) => { const x = R[k], nx = line(ROOMS[k])[0], b = btn("rm", "", () => call(k, line(ROOMS[k])[0])); b.disabled = !nx; b.append(h("span", "", T.rooms[k]), h("b", "", x.n || T.inr), h("em", "", nx ? `${T.call} ${nx.n}` : T.empty)); return b; }));
  sum.textContent = Q.length ? `${T.q(Q.length)}. ${T.long(Math.max(...Q.map((x) => x.m)))}` : T.empty;
  lst.replaceChildren(...L.map((x) => { const k = why(x), a = btn("ac", T.no, () => { Q.splice(Q.indexOf(x), 1); if (x === me) start(); draw(); }), li = h("li", k, h("b", "", x.n), h("div", "", h("span", "", T.rs[k]), h("small", "", `${T.sv[x.s]}, ${T.min(x.m)}`))); const u = btn("ac", T.ur, () => { x.u = 1; draw(); }); u.setAttribute("aria-label", `${T.ur}, ${x.n}`); a.setAttribute("aria-label", `${T.no}, ${x.n}`); li.append(h("p", "", ...(x.u ? [] : [u]), a)); return li; }));
}
/* one minute of the demonstration lasts five seconds; a room that is free calls the next number by itself */
let min = 0; const NEW = [0, ["C", 0], 0, ["B", 0], 0, 0, ["C", 1], 0, ["P", 0], 0, ["B", 0], 0];
function tick() {
  if (document.hidden || desk.contains(document.activeElement) && document.activeElement.matches(":focus-visible")) return; Q.forEach((x) => x.m++); const a = NEW[++min % NEW.length]; if (a && Q.length < 7) Q.push({ s: a[0], n: a[0] + ++last[a[0]], m: 0, p: a[1] });
  for (const k in ROOMS) { const x = R[k]; if (x.n && --x.left <= 0) { const nx = line(ROOMS[k])[0]; if (nx) call(k, nx); else R[k] = { n: "", left: 0, at: 0 }; } else if (!x.n) call(k, line(ROOMS[k])[0]); } draw();
}
document.title = "334 Care"; start(); tab(0); draw(); setInterval(tick, 5000); window.demo = { take, tab, tick, call, line, get Q() { return Q; }, R };
