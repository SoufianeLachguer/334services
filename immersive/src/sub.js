import { initUX } from "./ux.js";
import { initLive } from "./live.js";
import { initRequest } from "./request.js";
import { initMicro } from "./micro.js";
const $ = (s, r = document) => r.querySelector(s);
const root = document.documentElement;
const prog = $("#prog"), pi = $("i", prog), pb = $("b", prog);
function upd() { const max = Math.max(1, root.scrollHeight - innerHeight), k = Math.min(1, Math.max(0, scrollY / max)); pi.style.transform = "scaleX(" + k.toFixed(3) + ")"; pb.textContent = Math.round(k * 100) + "%"; }
addEventListener("scroll", upd, { passive: true }); upd();
initUX();
initLive();
initRequest();
initMicro();
