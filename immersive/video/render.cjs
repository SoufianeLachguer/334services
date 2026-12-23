/* Draws the dental call film: only the pictures that change. node render.cjs PORT lang wide|tall outdir [t1,t2 for a test] */
const { chromium } = require("playwright"), fs = require("fs"); const [, , port, l, f, out, test] = process.argv;
(async () => { fs.mkdirSync(out, { recursive: true }); const tall = f === "tall", b = await chromium.launch(), p = await b.newPage({ viewport: { width: tall ? 1080 : 1920, height: tall ? 1350 : 1080 } }); p.on("pageerror", (e) => console.log("ERR", e.message));
  await p.goto(`http://localhost:${port}/immersive/video/call.html?l=${l}&f=${f}`); let F = await p.evaluate(() => window.ready); if (test) F = test.split(",").map((t) => Math.round(t * 30)); let list = "";
  for (let i = 0; i < F.length; i++) { await p.evaluate((t) => draw(t), F[i] / 30); const n = `${String(F[i]).padStart(5, "0")}.jpg`; await p.screenshot({ path: `${out}/${n}`, type: "jpeg", quality: 95 }); list += `file '${n}'\nduration ${(((F[i + 1] ?? 2362) - F[i]) / 30).toFixed(5)}\n`; }
  fs.writeFileSync(`${out}/list.txt`, list); console.log(l, f, F.length); await b.close(); })();
