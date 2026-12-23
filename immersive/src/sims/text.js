/* Words of the simulations. Each language is written for its own readers, not translated line by line. */
import { en } from "./en.js"; import { fr } from "./fr.js"; import { es } from "./es.js"; import { ar } from "./ar.js";
export const TEXT = {}; for (const [k, d] of Object.entries({ en, fr, es, ar })) { TEXT[k] = { ui: d.ui }; for (const n in d) if (n !== "ui") TEXT[k][n] = { ...d[n], ui: d.ui }; }
