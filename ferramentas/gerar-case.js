// Gera ferramentas/saida/caso-mirian.png (imagem de prova social para follow-up)
const { chromium } = require("playwright");
const path = require("path");
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  await p.goto("file://" + path.join(__dirname, "case.html"), { waitUntil: "networkidle" });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: path.join(__dirname, "saida", "caso-mirian.png") });
  await b.close();
  console.log("ok");
})();
