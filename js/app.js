/* =========================================================
   APP — toda a interação do site
   (não precisa mexer aqui; os textos estão em js/conteudo.js)
   ========================================================= */

(function () {
  "use strict";

  if (typeof CONTEUDO === "undefined") {
    console.error("Arquivo js/conteudo.js não carregou.");
    return;
  }

  const C = CONTEUDO;
  const $ = (sel, raiz = document) => raiz.querySelector(sel);
  const reduzirMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const CHAVE_RESPOSTAS = "micaela:v1:respostas";
  const CHAVE_CARTA = "micaela:v1:carta";

  function criar(tag, classe, texto) {
    const n = document.createElement(tag);
    if (classe) n.className = classe;
    if (texto !== undefined && texto !== null) n.textContent = texto;
    return n;
  }

  function vibrar(ms) {
    if (navigator.vibrate) { try { navigator.vibrate(ms); } catch (e) {} }
  }

  function lerStorage(chave, padrao) {
    try {
      const bruto = localStorage.getItem(chave);
      return bruto ? JSON.parse(bruto) : padrao;
    } catch (e) { return padrao; }
  }

  function salvarStorage(chave, valor) {
    try { localStorage.setItem(chave, JSON.stringify(valor)); } catch (e) {}
  }

  /* =======================================================
     1. CAPA
     ======================================================= */

  function montarCapa() {
    $("#portada-nome").textContent = C.nome;
    $("#portada-sub").textContent = C.capa.subtitulo;
    $("#abrir-texto").textContent = C.capa.botao;
    document.querySelector(".portada-para").textContent = C.capa.para;
    document.title = C.capa.para + " " + C.nome;
  }

  function configurarPortada() {
    const portada = $("#portada");
    const botao = $("#abrir");

    function abrir() {
      portada.classList.add("saindo");
      vibrar(12);
      window.setTimeout(() => {
        portada.hidden = true;
        document.body.classList.remove("travado");
        revelarVisiveis();
      }, 700);
    }

    document.body.classList.add("travado");
    botao.addEventListener("click", abrir);
    portada.addEventListener("click", (e) => {
      if (e.target === portada) abrir();
    });
  }

  /* =======================================================
     2. LINHA DO TEMPO
     ======================================================= */

  function montarHistoria() {
    $("#historia-etiqueta").textContent = C.historia.etiqueta;
    $("#historia-titulo").textContent = C.historia.titulo;
    $("#historia-sub").textContent = C.historia.subtitulo;

    const lista = $("#historia-lista");
    lista.textContent = "";

    C.historia.itens.forEach((item, i) => {
      const li = criar("li", "momento");
      li.style.setProperty("--atraso", (i * 0.12) + "s");

      const quando = criar("span", "momento-quando", item.quando);
      const titulo = criar("h3", "momento-titulo", item.titulo);
      const texto = criar("p", "momento-texto", item.texto);

      li.append(quando, titulo, texto);
      lista.appendChild(li);
    });
  }

  /* =======================================================
     3. CARTÕES
     ======================================================= */

  function montarGostos() {
    $("#gostos-etiqueta").textContent = C.gostos.etiqueta;
    $("#gostos-titulo").textContent = C.gostos.titulo;
    $("#gostos-sub").textContent = C.gostos.subtitulo;

    const lista = $("#gostos-lista");
    lista.textContent = "";

    C.gostos.itens.forEach((item, i) => {
      const cartao = criar("button", "cartao");
      cartao.type = "button";
      cartao.style.setProperty("--atraso", (i * 0.05) + "s");
      cartao.setAttribute("aria-label", item.titulo + ". Toque para leer.");

      const emoji = criar("span", "cartao-emoji", item.emoji);
      emoji.setAttribute("aria-hidden", "true");
      const titulo = criar("span", "cartao-titulo", item.titulo);
      const mais = criar("span", "cartao-mais", "leer más");

      cartao.append(emoji, titulo, mais);
      cartao.addEventListener("click", () => abrirFolha(item));
      lista.appendChild(cartao);
    });
  }

  /* =======================================================
     4. BOTTOM SHEET
     ======================================================= */

  const folha = $("#folha");
  const fundo = $("#folha-fundo");
  let ultimoFoco = null;

  function abrirFolha(item) {
    ultimoFoco = document.activeElement;
    $("#folha-emoji").textContent = item.emoji;
    $("#folha-titulo").textContent = item.titulo;
    $("#folha-texto").textContent = item.texto;

    fundo.hidden = false;
    folha.setAttribute("aria-hidden", "false");
    document.body.classList.add("travado");
    vibrar(8);

    requestAnimationFrame(() => {
      fundo.classList.add("ativa");
      folha.classList.add("aberta");
      $("#folha-fechar").focus({ preventScroll: true });
    });
  }

  function fecharFolha() {
    fundo.classList.remove("ativa");
    folha.classList.remove("aberta");
    folha.setAttribute("aria-hidden", "true");
    document.body.classList.remove("travado");

    window.setTimeout(() => { fundo.hidden = true; }, 300);
    if (ultimoFoco && ultimoFoco.focus) ultimoFoco.focus({ preventScroll: true });
  }

  function configurarFolha() {
    $("#folha-fechar").addEventListener("click", fecharFolha);
    fundo.addEventListener("click", fecharFolha);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && folha.classList.contains("aberta")) fecharFolha();
    });
  }

  /* =======================================================
     5. QUIZ
     ======================================================= */

  function montarQuiz() {
    $("#quiz-etiqueta").textContent = C.quiz.etiqueta;
    $("#quiz-titulo").textContent = C.quiz.titulo;
    $("#quiz-sub").textContent = C.quiz.subtitulo;

    const caixa = $("#quiz-caixa");
    const perguntas = C.quiz.perguntas;
    let indice = 0;

    function desenharBolinhas(container) {
      const linha = criar("div", "quiz-bolinhas");
      perguntas.forEach((_, i) => {
        let classe = "quiz-bolinha";
        if (i < indice) classe += " feita";
        if (i === indice) classe += " atual";
        linha.appendChild(criar("span", classe));
      });
      container.appendChild(linha);
    }

    function render() {
      caixa.textContent = "";

      if (indice >= perguntas.length) {
        renderFinal();
        return;
      }

      const q = perguntas[indice];

      const topo = criar("div", "quiz-topo");
      desenharBolinhas(topo);
      const contagem = criar("span", "quiz-contagem", (indice + 1) + "/" + perguntas.length);
      contagem.style.fontSize = "0.72rem";
      contagem.style.color = "rgba(244,233,241,.45)";
      contagem.style.letterSpacing = ".08em";
      topo.appendChild(contagem);
      caixa.appendChild(topo);

      const pergunta = criar("p", "quiz-pergunta", q.pergunta);
      caixa.appendChild(pergunta);

      const opcoes = criar("div", "quiz-opcoes");
      const botoes = [];

      q.opcoes.forEach((op) => {
        const b = criar("button", "quiz-opcao", op.texto);
        b.type = "button";
        b.addEventListener("click", () => escolher(op, botoes, caixa, op.resposta));
        botoes.push(b);
        opcoes.appendChild(b);
      });

      caixa.appendChild(opcoes);
    }

    function escolher(opcao, botoes, container, resposta) {
      if (container.dataset.travado === "1") return;
      container.dataset.travado = "1";

      botoes.forEach((b) => {
        b.disabled = true;
        if (b.textContent === opcao.texto) b.classList.add("escolhida");
        else b.classList.add("apagada");
      });

      vibrar(10);

      const balao = criar("p", "quiz-resposta", resposta);
      container.appendChild(balao);

      const proximo = criar(
        "button",
        "quiz-proximo",
        indice === perguntas.length - 1 ? "Ver el final →" : "Siguiente →"
      );
      proximo.type = "button";
      proximo.addEventListener("click", () => {
        indice += 1;
        container.dataset.travado = "0";
        render();
        caixa.scrollIntoView({ behavior: reduzirMovimento ? "auto" : "smooth", block: "center" });
      });

      container.appendChild(proximo);
    }

    function renderFinal() {
      const fim = criar("div", "quiz-fim");

      const emoji = criar("div", "quiz-fim-emoji", "🌙");
      emoji.setAttribute("aria-hidden", "true");
      fim.appendChild(emoji);

      fim.appendChild(
        criar(
          "p",
          null,
          "Eso es todo. Gracias por jugar conmigo. Ahora siguen las preguntas importantes… las que sí importan."
        )
      );

      const deNovo = criar("button", "quiz-proximo", "Jugar otra vez");
      deNovo.type = "button";
      deNovo.style.marginTop = "0";
      deNovo.addEventListener("click", () => {
        indice = 0;
        caixa.dataset.travado = "0";
        render();
      });

      fim.appendChild(deNovo);
      caixa.appendChild(fim);
    }

    render();
  }

  /* =======================================================
     6. PERGUNTAS
     ======================================================= */

  let respostas = {};

  function montarPerguntas() {
    $("#perguntas-etiqueta").textContent = C.perguntas.etiqueta;
    $("#perguntas-titulo").textContent = C.perguntas.titulo;
    $("#perguntas-sub").textContent = C.perguntas.subtitulo;

    const form = $("#perguntas-form");
    form.textContent = "";
    respostas = lerStorage(CHAVE_RESPOSTAS, {}) || {};

    C.perguntas.itens.forEach((item, i) => {
      const campo = criar("div", "campo");
      campo.style.setProperty("--atraso", (i * 0.06) + "s");

      const id = "pergunta-" + i;
      const label = criar("label", "campo-label");
      label.setAttribute("for", id);
      label.appendChild(criar("span", "campo-num", (i + 1) + "."));
      label.appendChild(document.createTextNode(item.pergunta));
      campo.appendChild(label);

      const area = document.createElement("textarea");
      area.id = id;
      area.rows = 3;
      area.placeholder = item.dica || "";
      area.value = respostas[i] || "";
      area.addEventListener("input", () => {
        respostas[i] = area.value;
        salvarStorage(CHAVE_RESPOSTAS, respostas);
        crescer(area);
      });

      campo.appendChild(area);
      form.appendChild(campo);

      requestAnimationFrame(() => crescer(area));
    });

    form.addEventListener("submit", (e) => e.preventDefault());

    const botaoWhats = $("#enviar-whats");
    botaoWhats.textContent = C.perguntas.botao;
    $("#copiar").textContent = C.perguntas.botaoCopia;

    if (!C.whatsapp) {
      botaoWhats.hidden = true;
    }
  }

  function crescer(area) {
    area.style.height = "auto";
    area.style.height = Math.max(96, area.scrollHeight) + "px";
  }

  function montarMensagem() {
    const linhas = [C.assinaturaMensagem, ""];
    C.perguntas.itens.forEach((item, i) => {
      const r = (respostas[i] || "").trim();
      linhas.push((i + 1) + ") " + item.pergunta);
      linhas.push("→ " + (r || "(sin respuesta)"));
      linhas.push("");
    });
    return linhas.join("\n").trim();
  }

  function temResposta() {
    return Object.keys(respostas).some((k) => (respostas[k] || "").trim().length > 0);
  }

  function avisar(texto) {
    const fb = $("#feedback");
    fb.textContent = texto;
    window.clearTimeout(avisar.t);
    avisar.t = window.setTimeout(() => { fb.textContent = ""; }, 3200);
  }

  function configurarEnvio() {
    $("#enviar-whats").addEventListener("click", () => {
      if (!temResposta()) { avisar(C.perguntas.vazio); return; }
      const numero = String(C.whatsapp).replace(/\D/g, "");
      if (!numero) { copiar(); return; }
      const url = "https://wa.me/" + numero + "?text=" + encodeURIComponent(montarMensagem());

      /* link em vez de window.open: funciona melhor dentro do
         navegador do Instagram/WhatsApp */
      const link = document.createElement("a");
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener";
      document.body.appendChild(link);
      link.click();
      link.remove();
    });

    $("#copiar").addEventListener("click", copiar);
  }

  async function copiar() {
    if (!temResposta()) { avisar(C.perguntas.vazio); return; }
    const texto = montarMensagem();
    let copiou = false;

    /* 1ª tentativa: API moderna (precisa de HTTPS ou localhost) */
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(texto);
        copiou = true;
      }
    } catch (e) { /* segue para o plano B */ }

    /* Plano B: funciona em quase todo navegador */
    if (!copiou) {
      try {
        const aux = document.createElement("textarea");
        aux.value = texto;
        aux.setAttribute("readonly", "");
        aux.style.position = "fixed";
        aux.style.top = "0";
        aux.style.left = "-9999px";
        aux.style.opacity = "0";
        document.body.appendChild(aux);
        aux.focus();
        aux.select();
        aux.setSelectionRange(0, texto.length);
        copiou = document.execCommand("copy");
        document.body.removeChild(aux);
      } catch (e) { copiou = false; }
    }

    if (copiou) {
      vibrar(14);
      avisar(C.perguntas.copiado);
    } else {
      avisar("No se pudo copiar 😅 Probá el botón de WhatsApp.");
    }
  }

  /* =======================================================
     7. CARTA
     ======================================================= */

  function montarCarta() {
    $("#carta-etiqueta").textContent = C.carta.etiqueta;
    $("#carta-titulo").textContent = C.carta.titulo;
    $("#carta-selo-texto").textContent = C.carta.selo;

    const corpo = $("#carta-corpo");
    corpo.textContent = "";

    C.carta.paragrafos.forEach((texto) => {
      corpo.appendChild(criar("p", null, texto));
    });

    corpo.classList.add("oculta");
  }

  function abrirCarta() {
    const corpo = $("#carta-corpo");
    const selo = $("#carta-selo");

    selo.classList.add("aberto");
    corpo.classList.remove("oculta");
    salvarStorage(CHAVE_CARTA, true);
    vibrar(16);

    const paragrafos = corpo.querySelectorAll("p");
    paragrafos.forEach((p, i) => {
      p.style.transitionDelay = (i * 0.12) + "s";
    });

    requestAnimationFrame(() => {
      requestAnimationFrame(() => corpo.classList.add("mostrada"));
    });

    window.setTimeout(() => {
      corpo.scrollIntoView({ behavior: reduzirMovimento ? "auto" : "smooth", block: "start" });
    }, 260);
  }

  function configurarCarta() {
    $("#carta-selo").addEventListener("click", abrirCarta);

    if (lerStorage(CHAVE_CARTA, false)) {
      const corpo = $("#carta-corpo");
      $("#carta-selo").style.display = "none";
      corpo.classList.remove("oculta");
      corpo.classList.add("mostrada");
    }
  }

  /* =======================================================
     8. FINAL + CONFETE
     ======================================================= */

  function montarFinal() {
    $("#final-titulo").textContent = C.final.titulo;
    $("#final-sub").textContent = C.final.subtitulo;

    let toques = 0;
    const extra = $("#final-extra");
    const coracao = $("#coracao");

    coracao.addEventListener("click", () => {
      toques += 1;
      vibrar(18);
      soltarConfete();
      coracao.style.animation = "none";
      void coracao.offsetWidth;
      coracao.style.animation = "";

      if (toques === C.final.toques) {
        extra.textContent = C.final.extra;
        extra.classList.add("visivel");
      }
    });
  }

  /* ---------- confete em canvas ---------- */

  const canvas = $("#confete");
  const ctx = canvas.getContext("2d");
  const CORES = ["#ff7aa8", "#ffb6cb", "#b79cf7", "#fdf1ea", "#ffd166", "#ff5c8a"];
  let particulas = [];
  let rodando = false;

  function ajustarCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function soltarConfete() {
    ajustarCanvas();

    const largura = window.innerWidth;
    const origemX = largura / 2;
    const quantidade = reduzirMovimento ? 30 : 70;

    for (let i = 0; i < quantidade; i++) {
      const angulo = (-Math.PI / 2) + (Math.random() - 0.5) * 2.1;
      const forca = 5 + Math.random() * 8;
      particulas.push({
        x: origemX + (Math.random() - 0.5) * 90,
        y: window.innerHeight * 0.62,
        vx: Math.cos(angulo) * forca,
        vy: Math.sin(angulo) * forca - Math.random() * 3,
        giro: Math.random() * Math.PI,
        vGiro: reduzirMovimento ? 0 : (Math.random() - 0.5) * 0.25,
        tamanho: 5 + Math.random() * 7,
        cor: CORES[(Math.random() * CORES.length) | 0],
        vida: 1,
        forma: Math.random() > 0.45 ? "ret" : "circ"
      });
    }

    if (!rodando) {
      rodando = true;
      requestAnimationFrame(animarConfete);
    }
  }

  function animarConfete() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    particulas.forEach((p) => {
      p.vy += 0.22;
      p.vx *= 0.995;
      p.x += p.vx;
      p.y += p.vy;
      p.giro += p.vGiro;
      p.vida -= 0.0055;

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.vida);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.giro);
      ctx.fillStyle = p.cor;

      if (p.forma === "ret") {
        ctx.fillRect(-p.tamanho / 2, -p.tamanho / 4, p.tamanho, p.tamanho / 2);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.tamanho / 2.6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });

    particulas = particulas.filter((p) => p.vida > 0 && p.y < window.innerHeight + 60);

    if (particulas.length) {
      requestAnimationFrame(animarConfete);
    } else {
      rodando = false;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }

  window.addEventListener("resize", () => {
    if (!rodando) ajustarCanvas();
  });

  /* =======================================================
     9. SAUDADE (botão que foge)
     ======================================================= */

  function montarSaudade() {
    const S = C.saudade;

    $("#saudade-etiqueta").textContent = S.etiqueta;
    $("#saudade-titulo").textContent = S.titulo;

    const textos = $("#saudade-textos");
    textos.textContent = "";
    S.paragrafos.forEach((t) => textos.appendChild(criar("p", null, t)));

    $("#saudade-pergunta").textContent = S.pergunta;
    $("#saudade-resposta-titulo").textContent = S.respostaTitulo;
    $("#saudade-resposta-texto").textContent = S.respostaTexto;

    const sim = $("#saudade-sim");
    const nao = $("#saudade-nao");
    const caixa = $("#saudade-caixa");
    const resposta = $("#saudade-resposta");
    const dica = $("#saudade-dica");

    sim.textContent = S.sim;
    nao.textContent = S.nao;

    sim.addEventListener("click", () => {
      caixa.hidden = true;
      resposta.hidden = false;
      $("#saudade-emoji").textContent = "💗";
      vibrar(24);
      soltarConfete();
      resposta.scrollIntoView({
        behavior: reduzirMovimento ? "auto" : "smooth",
        block: "center"
      });
    });

    let fugas = 0;
    let ultimaFuga = 0;

    function fugir() {
      const agora = Date.now();
      if (agora - ultimaFuga < 220) return;
      ultimaFuga = agora;

      /* volta pra posição original só pra medir, depois voa */
      nao.style.transform = "none";
      const r = nao.getBoundingClientRect();
      const rSim = sim.getBoundingClientRect();
      const rc = $(".saudade-cartao").getBoundingClientRect();

      /* a fuga fica dentro do cartão (e da tela), pra não cair
         em cima de outros textos */
      const m = 14;
      const minX = Math.max(rc.left + m, m);
      const minY = Math.max(rc.top + m, m);
      const maxX = Math.max(minX, Math.min(rc.right, window.innerWidth) - r.width - m);
      const maxY = Math.max(minY, Math.min(rc.bottom, window.innerHeight) - r.height - m);

      let alvoX = minX;
      let alvoY = minY;

      for (let i = 0; i < 14; i++) {
        alvoX = minX + Math.random() * Math.max(1, maxX - minX);
        alvoY = minY + Math.random() * Math.max(1, maxY - minY);

        const encostaNoSim =
          alvoX < rSim.right + 14 &&
          alvoX + r.width > rSim.left - 14 &&
          alvoY < rSim.bottom + 14 &&
          alvoY + r.height > rSim.top - 14;

        if (!encostaNoSim) break;
      }

      fugas += 1;
      const escala = Math.max(0.55, 1 - fugas * 0.06);
      const giro = (Math.random() * 18 - 9).toFixed(1);

      if (fugas === 1) nao.classList.add("fugindo");

      nao.style.transform =
        "translate(" + (alvoX - r.left) + "px," + (alvoY - r.top) + "px) " +
        "rotate(" + giro + "deg) scale(" + escala + ")";

      if (fugas === S.fugasParaProvocar) dica.textContent = S.provocacao;
      if (fugas > 1) vibrar(6);
    }

    nao.addEventListener("pointerenter", fugir);
    nao.addEventListener("pointerdown", (e) => { e.preventDefault(); fugir(); });
    nao.addEventListener("touchstart", (e) => { e.preventDefault(); fugir(); }, { passive: false });
    nao.addEventListener("click", (e) => { e.preventDefault(); fugir(); });
    nao.addEventListener("focus", fugir);
  }

  /* =======================================================
     10. PROGRESSO E ENTRADA DAS SEÇÕES
     ======================================================= */

  let observador = null;

  function revelarVisiveis() {
    document.querySelectorAll(".aparece:not(.visivel)").forEach((n) => {
      const r = n.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.95) n.classList.add("visivel");
    });
  }

  function configurarAnimacoes() {
    if ("IntersectionObserver" in window) {
      observador = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("visivel");
            observador.unobserve(entrada.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

      document.querySelectorAll(".aparece").forEach((n) => observador.observe(n));
    } else {
      document.querySelectorAll(".aparece").forEach((n) => n.classList.add("visivel"));
    }
  }

  function configurarProgresso() {
    const barra = $("#barra");
    let pendente = false;

    function atualizar() {
      const altura = document.documentElement.scrollHeight - window.innerHeight;
      const pct = altura > 0 ? (window.scrollY / altura) * 100 : 0;
      barra.style.width = Math.min(100, Math.max(0, pct)) + "%";

      if (observador) revelarVisiveis();
      pendente = false;
    }

    window.addEventListener("scroll", () => {
      if (!pendente) {
        pendente = true;
        requestAnimationFrame(atualizar);
      }
    }, { passive: true });

    atualizar();
  }

  /* =======================================================
     11. INICIALIZAÇÃO
     ======================================================= */

  function iniciar() {
    montarCapa();
    montarHistoria();
    montarGostos();
    montarQuiz();
    montarPerguntas();
    montarCarta();
    montarFinal();
    montarSaudade();

    configurarPortada();
    configurarFolha();
    configurarEnvio();
    configurarCarta();
    configurarAnimacoes();
    configurarProgresso();

    ajustarCanvas();

    if ("serviceWorker" in navigator && location.protocol === "https:") {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("sw.js").catch(() => {});
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
})();
