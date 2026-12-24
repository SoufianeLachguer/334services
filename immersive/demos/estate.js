/* "334 Estate": a house visited in 360 degrees through real photographs (Poly Haven, CC0). Points are directions in each photograph: [yaw, pitch] in degrees. */
import { LANG, HOME, h, btn, MARK, dialog, failed, want } from "./ui.js";
import { pano, rad } from "./pano.js";
const T = {
  en: { t: "334 Estate", back: "Back to 334", title: "A house with a view of the water", sub: "Four real rooms, photographed in 360 degrees", rooms: { living: "Living room", dining: "Dining room", bedroom: "Bedroom", bathroom: "Bathroom" }, look: "Drag to look around", go: "Go to", plan: "Rooms", visit: "Book a viewing", pick: "When would you like to come?", slots: ["Tuesday, 6 pm", "Thursday, 12:30 pm", "Saturday, 10 am"], ok: "Viewing requested", okp: "In a real tour, the agent gets your request with the rooms you looked at longest. Here, nothing is sent.", note: "Demonstration by 334 with real photographs from different places, gathered into one imaginary house.", full: "Full screen", close: "Close", zoom: ["Zoom in", "Zoom out"],
    i: { garden: ["Onto the garden", "Three glass doors open the living room onto the lawn."], stove: ["Wood stove", "It heats this corner of the living room in winter."], water: ["View of the water", "The terrace runs along the glass door."], grill: ["Indoor barbecue", "You can grill here whatever the weather."], terrace: ["Private terrace", "A sliding door, straight out from the bed."], wardrobe: ["Built-in wardrobe", "Three doors and three drawers, up to the ceiling."], bath: ["Bath under the roof", "With its own hand shower."], shower: ["Walk-in shower", "No step, behind a glass wall."], light: ["Roof window", "Daylight all day, and it opens for fresh air."] } },
  fr: { t: "334 Estate", back: "Retour à 334", title: "Une maison avec vue sur l’eau", sub: "Quatre vraies pièces, photographiées à 360°", rooms: { living: "Salon", dining: "Salle à manger", bedroom: "Chambre", bathroom: "Salle de bains" }, look: "Glissez pour regarder autour de vous", go: "Aller :", plan: "Pièces", visit: "Réserver une visite", pick: "Quand souhaitez-vous venir ?", slots: ["Mardi à 18 h", "Jeudi à 12 h 30", "Samedi à 10 h"], ok: "Visite demandée", okp: "Dans une vraie visite, l’agent reçoit votre demande avec les pièces que vous avez le plus regardées. Ici, rien n’est envoyé.", note: "Démonstration réalisée par 334 avec de vraies photos de lieux différents, réunies en une maison imaginaire.", full: "Plein écran", close: "Fermer", zoom: ["Zoomer", "Dézoomer"],
    i: { garden: ["De plain-pied sur le jardin", "Trois portes vitrées ouvrent le salon sur la pelouse."], stove: ["Poêle à bois", "Il chauffe ce coin du salon en hiver."], water: ["Vue sur l’eau", "La terrasse longe la baie vitrée."], grill: ["Barbecue intérieur", "Pour griller par tous les temps."], terrace: ["Terrasse privée", "Une baie coulissante, juste en face du lit."], wardrobe: ["Placard intégré", "Trois portes et trois tiroirs, jusqu’au plafond."], bath: ["Baignoire sous les toits", "Avec sa douchette."], shower: ["Douche à l’italienne", "Sans marche, derrière une paroi de verre."], light: ["Fenêtre de toit", "La lumière du jour, et de l’air frais."] } },
  es: { t: "334 Estate", back: "Volver a 334", title: "Una casa con vistas al agua", sub: "Cuatro estancias reales, fotografiadas en 360°", rooms: { living: "Salón", dining: "Comedor", bedroom: "Dormitorio", bathroom: "Baño" }, look: "Arrastre para mirar a su alrededor", go: "Ir a:", plan: "Estancias", visit: "Reservar una visita", pick: "¿Cuándo le gustaría venir?", slots: ["Martes, 18:00", "Jueves, 12:30", "Sábado, 10:00"], ok: "Visita solicitada", okp: "En una visita real, el agente recibe su solicitud con las estancias que más ha mirado. Aquí no se envía nada.", note: "Demostración de 334 con fotografías reales de lugares distintos, reunidas en una casa imaginaria.", full: "Pantalla completa", close: "Cerrar", zoom: ["Acercar", "Alejar"],
    i: { garden: ["A pie de jardín", "Tres puertas acristaladas abren el salón al césped."], stove: ["Estufa de leña", "Calienta este rincón del salón en invierno."], water: ["Vistas al agua", "La terraza recorre todo el ventanal."], grill: ["Barbacoa interior", "Para asar haga el tiempo que haga."], terrace: ["Terraza privada", "Una puerta corredera, justo enfrente de la cama."], wardrobe: ["Armario empotrado", "Tres puertas y tres cajones, hasta el techo."], bath: ["Bañera bajo el tejado", "Con su ducha de mano."], shower: ["Ducha a ras de suelo", "Sin escalón, tras una mampara de cristal."], light: ["Ventana de tejado", "Luz natural y aire fresco."] } },
  ar: { t: "334 Estate", back: "العودة إلى 334", title: "منزل يطل على الماء", sub: "أربع غرف حقيقية مصوّرة بزاوية 360 درجة", rooms: { living: "غرفة الجلوس", dining: "غرفة الطعام", bedroom: "غرفة النوم", bathroom: "الحمّام" }, look: "اسحبوا للنظر حولكم", go: "إلى", plan: "الغرف", visit: "احجزوا زيارة", pick: "متى تودّون الزيارة؟", slots: ["الثلاثاء، 6 مساءً", "الخميس، 12:30 ظهراً", "السبت، 10 صباحاً"], ok: "تم طلب الزيارة", okp: "في جولة حقيقية، يصل طلبكم إلى الوكيل مع الغرف التي أطلتم النظر إليها. هنا لا يُرسَل أي شيء.", note: "عرض توضيحي من 334 بصور حقيقية لأماكن مختلفة جُمعت في منزل متخيَّل.", full: "ملء الشاشة", close: "إغلاق", zoom: ["تكبير", "تصغير"],
    i: { garden: ["إطلالة على الحديقة", "ثلاثة أبواب زجاجية تفتح غرفة الجلوس على العشب."], stove: ["مدفأة حطب", "تدفئ هذا الركن من غرفة الجلوس شتاءً."], water: ["إطلالة على الماء", "تمتد الشرفة على طول الواجهة الزجاجية."], grill: ["شواية داخلية", "للشواء مهما كان الطقس."], terrace: ["شرفة خاصة", "باب منزلق مقابل السرير مباشرة."], wardrobe: ["خزانة مدمجة", "ثلاثة أبواب وثلاثة أدراج حتى السقف."], bath: ["حوض استحمام تحت السقف", "مع دش يدوي."], shower: ["دش بلا عتبة", "خلف جدار زجاجي."], light: ["نافذة سقف", "ضوء النهار وهواء منعش."] } },
}[LANG];
/* at = first look, to = the way to other rooms, pins = details */
const R = {
  living: { at: [75, -5], to: { dining: [-107, -9], bedroom: [-37, -9] }, pins: { garden: [62, -2], stove: [104, -12] } },
  dining: { at: [-45, -4], to: { living: [-155, -9] }, pins: { water: [-12, -1], grill: [75, 0] } },
  bedroom: { at: [100, -6], to: { living: [178, -12] }, pins: { terrace: [47, -4], wardrobe: [-131, 2] } },
  bathroom: { at: [-10, -6], to: { bedroom: [120, -8] }, pins: { bath: [-17, -27], shower: [-137, -4], light: [22, 11] } },
};
const KEYS = Object.keys(R);

/* ---- page ---- */
const st = h("main", "st"), pins = h("div", "pins"), look = h("p", "look", T.look), cardB = h("p", ""), cardT = h("h2", ""), info = h("div", "info", cardT, cardB); info.hidden = true; info.setAttribute("role", "status");
const xi = btn("info-x", "×", () => { info.hidden = true; }); xi.setAttribute("aria-label", T.close); info.append(xi);
const br = h("span", "br"); br.dir = "ltr"; br.innerHTML = `${MARK} Estate`; const back = h("a", "bk", T.back); back.href = HOME; const top = h("header", "top", br, back);
const plan = h("div", "plan"), zone = {}; plan.setAttribute("role", "group"); plan.setAttribute("aria-label", T.plan);
for (const k of KEYS) { const i = h("img"); i.src = `${k}-s.webp`; i.alt = ""; i.width = 480; i.height = 320; plan.append(zone[k] = btn("zn", "", () => enter(k))); zone[k].append(i, h("b", "", T.rooms[k])); }
const ask = () => { const d = dialog(h("h2", "", T.pick), ...T.slots.map((s) => btn("slot", s, () => { d.close(); const e = dialog(h("h2", "", T.ok), h("p", "slot-on", s), h("p", "", T.okp)); e.addEventListener("close", () => e.remove()); e.showModal(); }))); d.addEventListener("close", () => d.remove()); d.showModal(); };
const pn = h("aside", "pn", h("h1", "", T.title), h("p", "sub", T.sub), plan, btn("go", T.visit, ask), want(), h("p", "sm", T.note));
const zin = btn("zb", "+", () => V.zoom(-14)), zout = btn("zb", "−", () => V.zoom(14)), fs = btn("zb", "", () => (document.fullscreenElement ? document.exitFullscreen() : st.requestFullscreen()));
fs.innerHTML = '<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M3 7.500V3h4.500M12.500 3H17v4.500M17 12.500V17h-4.500M7.500 17H3v-4.500" fill="none" stroke="currentColor" stroke-width="2"/></svg>'; zin.setAttribute("aria-label", T.zoom[0]); zout.setAttribute("aria-label", T.zoom[1]); fs.setAttribute("aria-label", T.full);
const tools = h("div", "tools", zin, zout); if (st.requestFullscreen) tools.append(fs);
st.append(pins, look, info, tools); document.body.append(st, top, pn);

/* ---- visit ---- */
let room = "", marks = [], going = false;
const V = pano(st, { ontouch: () => look.classList.add("off"), onframe: () => { for (const m of marks) { const p = V.at(m.y, m.p), on = p && p[2] && !going; m.el.classList.toggle("off", !on); if (on) m.el.style.transform = `translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px)`; } } });
const pin = (c, label, [y, p], f) => { const el = btn("pin off " + c, "", f); el.append(h("i", ""), h("span", "", label)); pins.append(el); marks.push({ el, y: rad(y), p: rad(p) }); return el; };
function dress(k) {
  pins.replaceChildren(); marks = []; for (const [to, d] of Object.entries(R[k].to)) pin("door", T.rooms[to], d, () => enter(to)).setAttribute("aria-label", `${T.go} ${T.rooms[to]}`);
  for (const [i, d] of Object.entries(R[k].pins)) pin("det", T.i[i][0], d, () => { cardT.textContent = T.i[i][0]; cardB.textContent = T.i[i][1]; info.hidden = false; V.turn(rad(d[0]), rad(d[1] * .8)); });
  for (const z of KEYS) zone[z].setAttribute("aria-pressed", z === k);
}
async function enter(k) {
  if (going || k === room) return; going = true; info.hidden = true; if (room) look.classList.add("off"); const d = room && R[room].to[k];
  try { await V.load(k); if (d) await new Promise((ok) => V.turn(rad(d[0]), rad(d[1] * .6), 0, 500, ok)); await V.show(k, R[k].at); } catch (e) { going = false; if (!room) failed(); return; }
  room = k; going = false; dress(k); history.replaceState(null, "", "#" + k); V.need(); for (const z of Object.keys(R[k].to)) V.load(z);
}
addEventListener("keydown", (e) => { if (e.key === "Escape") info.hidden = true; });
document.title = "334 Estate"; st.classList.add("wait"); enter(KEYS.includes(location.hash.slice(1)) ? location.hash.slice(1) : "living").then(() => st.classList.remove("wait"));
window.demo = { enter, get room() { return room; }, get busy() { return going; }, look(y, p, f = 75) { V.idle = false; V.look(y, p, f); } };
