/* "Something else": the visitor describes an idea. With an AI address in site.config.json the server function (server/) writes the
   simulation with Claude Opus 5.6; without it, or if it fails, the words decide which simulation fits and the idea is shown in it. */
const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const KEYS = {
  "saas-3d": "publicit video spot anuncio advert commercial teaser إعلان فيديو",
  responder: "whatsapp chatbot chat assistant asistent repond answer reply respond question client customer telephone phone standard cita reserv booking book appointment rendez atencion مساعد رد حجز موعد عملاء زبائن دردشة",
  automation: "automat e-mail email mail correo factur invoice relance remind excel rapport report informe copier saisie export envoi تلقائي بريد فواتير تقرير أتمتة",
  fde: "document contrat contract pdf archive procedure fichier file dossier archivo knowledge recherch search buscar وثائق ملفات عقود بحث",
  software: "logiciel software application app outil tool planning schedule stock gestion manage suivi track commande order pedido tableau dashboard equipe team herramienta برنامج تطبيق جدول مخزون إدارة متابعة طلبات",
  site: "site web vitrine boutique shop tienda 3d anim page landing menu visite visit scroll موقع متجر صفحة قائمة ثلاثي"
};
export function guess(text) {
  const w = norm(text).split(/[^\p{L}\p{N}-]+/u).filter((x) => x.length > 1); let best = "site", top = 0;
  for (const k in KEYS) { const l = KEYS[k].split(" "); const n = w.reduce((a, x) => a + (l.some((y) => x.length > 2 || y.length < 3 ? x.replace(/^ال/, "").startsWith(y) : false) ? 1 : 0), 0); if (n > top) { top = n; best = k; } }
  return best;
}
const S = (v, n) => typeof v === "string" && v.trim() && v.length <= n;
const rows = (a, n, m) => Array.isArray(a) && a.length === n && a.every((r) => Array.isArray(r) && r.length === m && r.every((x) => S(x, 400)));
export const valid = (r) => !!r && r.kind in KEYS && S(r.headline, 90) && Array.isArray(r.offers) && r.offers.length === 3 && r.offers.every((x) => S(x, 40)) && rows(r.q, 2, 2) && rows(r.d, 2, 4) && Array.isArray(r.t) && r.t.length === 3 && r.t.every((x) => S(x, 120)) && rows([r.m], 1, 5);
export async function generate(url, body) {
  if (!url) return null; const c = new AbortController(), t = setTimeout(() => c.abort(), 45000);
  try { const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), signal: c.signal }); if (!r.ok) return null; const j = await r.json(); return valid(j) ? j : null; } catch (_) { return null; } finally { clearTimeout(t); }
}
