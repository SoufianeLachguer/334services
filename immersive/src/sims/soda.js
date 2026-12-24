/* A complete website to visit inside the simulation window (demos/334-drink, source in immersive/fizzi), with its own scroll.
   The page never gets stuck on it: the wheel goes to the site only once the mouse has moved over it; on a phone, one touch opens it and a button leaves it. */
import { h, ic, RM, LANG } from "./core.js";
const T = {
  en: { site: "Demonstration site", tab: "334 Drink, a soda brand", open: "Full page", go: "Explore the site", out: "Leave the site", wait: "The site is loading", steps: [["The welcome", "The cans arrive with the first words. Scroll inside the window and they gather."], ["The dive", "The can falls through the clouds, and the sentence flies past it."], ["The flavours", "Use the arrows: the can spins and the whole page changes colour."], ["The story", "One reason to buy at a time, and the product follows the reader."]] },
  fr: { site: "Site de démonstration", tab: "334 Drink, une marque de sodas", open: "Pleine page", go: "Explorer le site", out: "Quitter le site", wait: "Le site se charge", steps: [["L’accueil", "Les canettes arrivent avec les premiers mots. Faites défiler dans la fenêtre : elles se rassemblent."], ["Le plongeon", "La canette traverse les nuages et la phrase défile autour d’elle."], ["Les saveurs", "Utilisez les flèches : la canette tourne et toute la page change de couleur."], ["L’histoire", "Un argument à la fois, et le produit accompagne la lecture."]] },
  es: { site: "Sitio de demostración", tab: "334 Drink, una marca de refrescos", open: "Página completa", go: "Explorar el sitio", out: "Salir del sitio", wait: "El sitio se está cargando", steps: [["La bienvenida", "Las latas llegan con las primeras palabras. Desplácese dentro de la ventana y se reunirán."], ["El salto", "La lata atraviesa las nubes y la frase pasa volando a su lado."], ["Los sabores", "Use las flechas: la lata gira y toda la página cambia de color."], ["La historia", "Un argumento cada vez, y el producto acompaña la lectura."]] },
  ar: { site: "موقع تجريبي", tab: "\u2066334 Drink\u2069، علامة مشروبات غازية", open: "صفحة كاملة", go: "تصفّحوا الموقع", out: "الخروج من الموقع", wait: "جارٍ تحميل الموقع", steps: [["الاستقبال", "تصل العلب مع الكلمات الأولى. مرّروا داخل النافذة لتجتمع أمامكم."], ["الغوص", "تعبر العلبة الغيوم، وتمرّ الجملة من حولها."], ["النكهات", "استخدموا الأسهم: تدور العلبة وتتغيّر ألوان الصفحة كلها."], ["القصة", "فكرة واحدة في كل مرة، والمنتج يرافق القارئ."]] },
};
export function soda(box) {
  const t = T[LANG] || T.en, url = box.dataset.js.replace(/sims\.js.*$/, "") + "demos/334-drink/index.html?l=" + LANG, touch = matchMedia("(hover:none)").matches;
  const R = h("div", "s-r"), W = h("div", "s-win"), body = h("div", "s-b s-soda"), nav = h("ol", "s-steps"), cap = h("p", "s-cap"), veil = h("div", "so-veil"), wait = h("p", "so-wait", t.wait);
  const open = h("a", "s-tb", ic("full"), h("span", "", t.open)), out = h("button", "s-tb so-out", h("span", "", t.out)), go = h("button", "s-tb so-out", h("span", "", t.go));
  open.href = url; open.target = "_blank"; open.rel = "noopener"; open.setAttribute("aria-label", t.open); out.type = go.type = "button"; out.hidden = true;
  W.append(h("div", "s-bar", h("span", "s-ti", touch ? "334 Drink" : t.tab), touch ? go : null, out, open), body); body.append(wait, veil);
  cap.setAttribute("aria-live", "polite"); R.dataset.kind = "soda"; R.append(W, h("div", "s-foot", nav, cap)); box.replaceChildren(R);
  let site, cur = -1, on = false, way = 0, lx = null, ly, moved = 0;
  const S = t.steps.map((x, i) => { const b = h("button", "", h("i"), h("span", "", x[0])); b.type = "button"; b.onclick = () => { mark(i); if (site && site.goTo) { moved = Date.now(); site.goTo(i); } }; nav.append(h("li", "", b)); return b; });
  const mark = (k) => { if (k === cur) return; cur = k; S.forEach((b, i) => { b.setAttribute("aria-current", i === k ? "step" : "false"); b.classList.toggle("past", i < k); }); cap.textContent = t.steps[k][1]; if (!RM) cap.animate([{ opacity: 0 }, { opacity: 1 }], 220); };
  const enter = (v) => { on = v; way = 0; lx = null; veil.hidden = v; if (touch) { out.hidden = !v; go.hidden = v; } };
  mark(0);
  // mouse: a real movement over the window opens the site, unless the page itself has just been scrolled
  let paged = 0; addEventListener("scroll", () => { paged = Date.now(); way = 0; lx = null; }, { passive: true });
  if (touch) { go.onclick = veil.onclick = () => enter(true); out.onclick = () => enter(false); }
  else { veil.addEventListener("pointermove", (e) => { if (!site || Date.now() - paged < 350) return; if (lx !== null) way += Math.abs(e.clientX - lx) + Math.abs(e.clientY - ly); lx = e.clientX; ly = e.clientY; if (way > 24) enter(true); }); veil.addEventListener("click", () => site && enter(true)); body.addEventListener("mouseleave", () => enter(false)); }
  const start = () => {
    const f = h("iframe"); f.title = t.site + ", " + t.tab; f.src = url; body.prepend(f);
    f.addEventListener("load", () => {
      const w = f.contentWindow; let n = 0;
      const ready = () => { if (!w.chapters || w.chapters()[2] <= 0) return ++n < 150 ? setTimeout(ready, 200) : wait.remove(); site = w; wait.remove(); body.classList.add("ok"); };
      ready();
      w.addEventListener("scroll", () => { if (!site || Date.now() - moved < 1200) return; const c = site.chapters(), y = w.scrollY + w.innerHeight * 0.45; let k = 0; c.forEach((v, i) => { if (y >= v) k = i; }); mark(k); }, { passive: true });
    });
  };
  const io = new IntersectionObserver((e) => { const v = e[e.length - 1].isIntersecting; if (v && !R.dataset.on) { R.dataset.on = 1; start(); } if (!v && on) enter(false); }, { rootMargin: "200px 0px" }); io.observe(W);
  return { stop() { io.disconnect(); } };
}
