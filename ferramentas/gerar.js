/*
  Gera a capa-presente e o mockup para cada negócio.

  Uso:  node ferramentas/gerar.js ferramentas/negocios.json
  Saída: ferramentas/saida/<slug>-capa.png  e  <slug>-mockup.png

  Campos de cada negócio no JSON:
    nome        (obrigatório) "Doces da Ana"
    logo        caminho da logo do cliente (relativo a ferramentas/), ex. "clientes/may-logo.png"
    novaLogo    { nome, subtitulo, fundo, texto, destaque, creme, icone } → redesenha a logo (logo.html)
    pagina      { titulo, subtitulo, secoes: [{ nome, itens: [{ nome, desc, preco, n }] }], nota } → página interna
    slogan      "Doces artesanais desde 2015"
    paleta      vinho | chocolate | rosa | salvia | azul | preto | lavanda | terracota | menta
    icone       chapeu | cupcake | bolo | coracao | coxinha | pao | xicara
    fonte       "script" (padrão, cursiva) ou "serif" (para nomes longos)
    titulo      "Cardápio" (ou "Catálogo", "Menu de Natal"...)
    categorias  "Bolos · Doces · Salgados"
    chamada     "Encomendas pelo WhatsApp"
*/
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

const slug = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

(async () => {
  const lista = JSON.parse(fs.readFileSync(process.argv[2] || path.join(__dirname, "negocios.json"), "utf8"));
  const outDir = path.join(__dirname, "saida");
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch();

  for (const n of lista) {
    const s = slug(n.nome);
    const capa = path.join(outDir, s + "-capa.png");
    const mock = path.join(outDir, s + "-mockup.png");

    if (n.novaLogo) {
      const lp = path.join(outDir, s + "-logo.png");
      const pl = await browser.newPage({ viewport: { width: 1080, height: 1080 } });
      await pl.goto("file://" + path.join(__dirname, "logo.html") + "#" + encodeURIComponent(JSON.stringify(n.novaLogo)));
      await pl.waitForSelector("body[data-ready='1']", { timeout: 20000 });
      await pl.screenshot({ path: lp, omitBackground: true });
      await pl.close();
      n.logo = "file://" + lp;
    }
    if (n.logo && !/^file:/.test(n.logo)) n.logo = "file://" + path.resolve(__dirname, n.logo);
    let pagina = null;
    if (n.pagina) {
      pagina = path.join(outDir, s + "-pagina.png");
      const pp = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
      await pp.goto("file://" + path.join(__dirname, "pagina.html") + "#" + encodeURIComponent(JSON.stringify(n)));
      await pp.waitForSelector("body[data-ready='1']", { timeout: 20000 });
      await pp.screenshot({ path: pagina });
      await pp.close();
    }

    const p1 = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
    await p1.goto("file://" + path.join(__dirname, "capa.html") + "#" + encodeURIComponent(JSON.stringify(n)));
    await p1.waitForSelector("body[data-ready='1']", { timeout: 20000 });
    await p1.screenshot({ path: capa });
    await p1.close();

    const p2 = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
    await p2.goto("file://" + path.join(__dirname, "mockup.html") + "#" + encodeURIComponent(JSON.stringify({ ...n, capaArquivo: "file://" + capa, paginaArquivo: pagina ? "file://" + pagina : undefined })));
    await p2.waitForSelector("body[data-ready='1']", { timeout: 20000 });
    await p2.screenshot({ path: mock });
    await p2.close();

    console.log("✓", n.nome, "→", path.relative(process.cwd(), mock));
  }
  await browser.close();
})();
