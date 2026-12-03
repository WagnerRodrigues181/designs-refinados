(function () {
  "use strict";

  var C = window.SITE_CONFIG || {};
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var brl = function (n) { return "R$ " + Number(n).toLocaleString("pt-BR"); };
  var firstName = (C.nome || "").split(" ")[0];
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Personalização pelo link: ?para=Doces%20da%20Ana ---------- */
  // Aceita /delicias-da-flavia (link bonito) ou ?para=Nome
  var params = new URLSearchParams(location.search);
  var slugAtual = decodeURIComponent(location.pathname.replace(/^\/+|\/+$/g, "")).toLowerCase();
  var para = (params.get("para") || params.get("loja") || "").trim();
  var mapa = C.clientes || {};
  if (!para && /^[a-z0-9-]+$/.test(slugAtual) && slugAtual !== "index") para = slugAtual;
  if (mapa[para.toLowerCase()]) para = mapa[para.toLowerCase()];
  else if (/^[a-z0-9-]+$/.test(para) && para.indexOf("-") > -1) {
    // apelido sem cadastro: "doces-da-ana" -> "Doces da Ana"
    para = para.split("-").map(function (w, i) {
      return (i > 0 && /^(da|de|do|das|dos|e)$/.test(w)) ? w : w.charAt(0).toUpperCase() + w.slice(1);
    }).join(" ");
  }
  para = para.slice(0, 60);
  if (para) {
    var g = $("#greeting");
    g.textContent = "Olá, " + para + "! Preparei esta página para te mostrar o que posso fazer pelo seu negócio. 💛";
    g.hidden = false;
    document.title = para + ", seu cardápio digital em até 48h | " + (C.marca || "");
  }

  /* ---------- Preenche textos do config ---------- */
  $$("[data-cfg]").forEach(function (el) {
    var v = C[el.getAttribute("data-cfg")];
    if (v !== undefined && v !== null && v !== "") el.textContent = v;
  });

  /* ---------- Links do WhatsApp com mensagem pronta ---------- */
  var negocio = para ? " para a " + para : " para o meu negócio";
  var msgs = {
    geral: "Oi, " + firstName + "! Vi seu site e quero saber mais sobre o cardápio digital" + negocio + ".",
    hero: "Oi, " + firstName + "! Vi seu site e quero um cardápio digital" + negocio + " em até 48h. Como funciona?",
    natal: "Oi, " + firstName + "! Quero ter meu cardápio pronto antes do Natal" + (para ? " (" + para + ")" : "") + ". Ainda tem vaga esta semana?",
    portfolio: "Oi, " + firstName + "! Vi o catálogo da Mirian Quitutes e quero um assim" + negocio + "!",
    capa: "Oi, " + firstName + "! Quero a capa grátis do meu cardápio" + (para ? " (" + para + ")" : "") + ". Meu Instagram é: @",
    final: "Oi, " + firstName + "! Quero garantir minha vaga desta semana para o cardápio digital" + negocio + ".",
    mobilebar: "Oi, " + firstName + "! Vi seu site e quero um cardápio digital" + negocio + ". Ainda tem vaga?"
  };
  function waUrl(text) {
    return "https://wa.me/" + String(C.whatsapp || "").replace(/\D/g, "") + "?text=" + encodeURIComponent(text);
  }
  function bindWa(el) {
    var key = el.getAttribute("data-wa");
    el.href = waUrl(msgs[key] || el.getAttribute("data-wa-text") || msgs.geral);
    el.target = "_blank";
    el.rel = "noopener";
  }

  /* ---------- Pacotes ---------- */
  var plansEl = $("#plans");
  (C.pacotes || []).forEach(function (p) {
    var card = document.createElement("article");
    card.className = "plan" + (p.destaque ? " plan--featured" : "");
    card.innerHTML =
      (p.destaque ? '<span class="plan__flag">Recomendado</span>' : "") +
      '<h3 class="plan__name"></h3><p class="plan__for"></p>' +
      '<div class="plan__price"><small>R$</small><b></b></div>' +
      '<p class="plan__parc"></p><ul class="plan__list"></ul>' +
      '<a class="btn ' + (p.destaque ? "btn--wa" : "btn--outline") + '" href="#">' +
      '<svg class="ico" aria-hidden="true"><use href="#i-wa"/></svg> Quero o ' + escapeHtml(p.nome) + "</a>";
    $(".plan__name", card).textContent = p.nome;
    $(".plan__for", card).textContent = p.para || "";
    $(".plan__price b", card).textContent = Number(p.preco).toLocaleString("pt-BR");
    $(".plan__parc", card).textContent = "ou 2x de " + brl(Math.ceil(p.preco / 2)) + " (50% agora, 50% na entrega)";
    var ul = $(".plan__list", card);
    (p.itens || []).forEach(function (it) {
      var li = document.createElement("li"); li.textContent = it; ul.appendChild(li);
    });
    var a = $("a", card);
    a.setAttribute("data-wa", "plan");
    a.setAttribute("data-wa-text", "Oi, " + firstName + "! Quero o pacote " + p.nome + " (" + brl(p.preco) + ")" + negocio + ". Ainda tem vaga esta semana?");
    plansEl.appendChild(card);
  });

  $$("[data-wa]").forEach(bindWa);

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------- Instagram ---------- */
  var ig = $("#igLink");
  if (C.instagram) ig.href = "https://instagram.com/" + C.instagram.replace(/^@/, "");
  else ig.remove();

  /* ---------- Capa grátis ---------- */
  if (C.capaGratis) $("#capa-gratis").hidden = false;

  /* ---------- Depoimento real ---------- */
  if (C.depoimento && C.depoimento.texto) {
    $("#testimonialText").textContent = "“" + C.depoimento.texto + "”";
    $("#testimonialAuthor").textContent = "— " + C.depoimento.autor + (C.depoimento.negocio ? ", " + C.depoimento.negocio : "");
    $("#testimonial").hidden = false;
  }

  /* ---------- Páginas do portfólio ---------- */
  var pages = [];
  var labels = ["Capa", "Apresentação", "Bolos: massas e fatias", "Bolos: recheios", "Bolos: valores", "Doces tradicionais", "Doces especiais", "Doces gourmet", "Salgados", "Salgados (cont.)", "Informações e pedidos"];
  for (var i = 1; i <= 11; i++) {
    pages.push({ src: "assets/portfolio/mirian/pagina-" + (i < 10 ? "0" : "") + i + ".webp", label: labels[i - 1] });
  }

  var gallery = $("#gallery");
  pages.forEach(function (p, idx) {
    var b = document.createElement("button");
    b.className = "gallery__item";
    b.type = "button";
    b.setAttribute("aria-label", "Abrir página " + (idx + 1) + ": " + p.label);
    b.innerHTML = '<img loading="lazy" width="720" height="1279" alt="" /><span></span>';
    $("img", b).src = p.src;
    $("img", b).alt = "Catálogo Mirian Quitutes — " + p.label;
    $("span", b).textContent = String(idx + 1).padStart(2, "0") + " · " + p.label;
    b.addEventListener("click", function () { openLb(idx); });
    gallery.appendChild(b);
  });

  $$(".gallery__btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      gallery.scrollBy({ left: Number(btn.getAttribute("data-dir")) * gallery.clientWidth * 0.8, behavior: reduce ? "auto" : "smooth" });
    });
  });

  /* ---------- Lightbox ---------- */
  var lb = $("#lightbox"), lbImg = $("#lbImg"), lbCount = $("#lbCount"), cur = 0, lastFocus = null;
  function showLb(i) {
    cur = (i + pages.length) % pages.length;
    lbImg.src = pages[cur].src;
    lbImg.alt = "Catálogo Mirian Quitutes — " + pages[cur].label;
    lbCount.textContent = (cur + 1) + " / " + pages.length;
  }
  function openLb(i) {
    lastFocus = document.activeElement;
    showLb(i);
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    $("#lbClose").focus();
  }
  function closeLb() {
    lb.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  $("#lbClose").addEventListener("click", closeLb);
  $("#lbPrev").addEventListener("click", function () { showLb(cur - 1); });
  $("#lbNext").addEventListener("click", function () { showLb(cur + 1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") showLb(cur - 1);
    if (e.key === "ArrowRight") showLb(cur + 1);
  });
  var tx = null;
  lb.addEventListener("touchstart", function (e) { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    if (tx === null) return;
    var dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 40) showLb(cur + (dx < 0 ? 1 : -1));
    tx = null;
  });

  /* ---------- Celular do hero passando as páginas ---------- */
  var screen = $("#phoneScreen");
  var heroOrder = [0, 2, 4, 5, 7, 8, 10];
  var imgs = [screen.querySelector("img")];
  heroOrder.slice(1).forEach(function (pi) {
    var im = document.createElement("img");
    im.alt = "Catálogo Mirian Quitutes — " + pages[pi].label;
    im.width = 720; im.height = 1279;
    im.loading = "lazy";
    im.src = pages[pi].src;
    screen.appendChild(im);
    imgs.push(im);
  });
  if (!reduce) {
    var hi = 0;
    setInterval(function () {
      imgs[hi].classList.remove("is-active");
      hi = (hi + 1) % imgs.length;
      imgs[hi].classList.add("is-active");
    }, 2600);
  }
  screen.addEventListener("click", function () { openLb(heroOrder[Math.max(0, imgs.findIndex(function (im) { return im.classList.contains("is-active"); }))]); });

  /* ---------- Calculadora ---------- */
  var range = $("#ticket"), out = $("#ticketOut"), res = $("#calcResult");
  var ref = (C.pacotes || []).filter(function (p) { return p.destaque; })[0] || (C.pacotes || [])[0];
  function calc() {
    var v = Number(range.value);
    out.textContent = brl(v);
    if (!ref) return;
    var n = Math.max(1, Math.ceil(ref.preco / v));
    res.innerHTML = "";
    var big = document.createElement("strong");
    big.textContent = n === 1 ? "1 encomenda" : n + " encomendas";
    var t = document.createElement("span");
    t.textContent = ", o pacote " + ref.nome + " (" + brl(ref.preco) + ") já se pagou. Todo o resto é lucro — por meses.";
    res.appendChild(document.createTextNode("Com "));
    res.appendChild(big);
    res.appendChild(t);
  }
  range.addEventListener("input", calc);
  calc();

  /* ---------- Contador (data real e fixa do config) ---------- */
  var end = C.ofertaAte ? new Date(C.ofertaAte).getTime() : NaN;
  var cd = $("#countdown");
  function tick() {
    var diff = end - Date.now();
    if (!(diff > 0)) { cd.hidden = true; return false; }
    cd.hidden = false;
    var s = Math.floor(diff / 1000);
    $("#cdD").textContent = Math.floor(s / 86400);
    $("#cdH").textContent = String(Math.floor(s % 86400 / 3600)).padStart(2, "0");
    $("#cdM").textContent = String(Math.floor(s % 3600 / 60)).padStart(2, "0");
    $("#cdS").textContent = String(s % 60).padStart(2, "0");
    return true;
  }
  if (!isNaN(end) && tick()) setInterval(tick, 1000);

  /* ---------- Animação de entrada ---------- */
  if ("IntersectionObserver" in window && !reduce) {
    var targets = $$(".section__head, .compare__card, .benefit, .plan, .service, .steps li, .trust__card, .case__item, .calc__box, details");
    targets.forEach(function (el) { el.classList.add("reveal"); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    targets.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Barra fixa do celular aparece após o hero ---------- */
  var bar = $(".mobilebar"), hero = $(".hero");
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (en) {
      bar.classList.toggle("is-on", !en[0].isIntersecting);
    }).observe(hero);
  } else {
    bar.classList.add("is-on");
  }
})();
