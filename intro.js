/* Abertura em quatro atos:
   1. Palavras gigantes se decodificam em cortes secos: Stories, Produto, WhatsApp (o funil).
   2. MENTORIA surge enorme em lime.
   3. As letras viram janelas para a capa.
   4. A câmera mergulha no "I" e cai dentro da capa.
   Só na tela, uma vez por sessão; qualquer toque, tecla ou rolagem pula. */
(() => {
  const html = document.documentElement;
  const ov = document.getElementById("intro");
  if (!ov) return;
  if (!html.classList.contains("intro") || !ov.animate) {
    ov.remove();
    html.classList.add("go");
    return;
  }
  try { sessionStorage.setItem("intro", "1"); } catch (e) {}

  const OUT = "cubic-bezier(0.23, 1, 0.32, 1)";
  const INOUT = "cubic-bezier(0.77, 0, 0.175, 1)";
  const q = (s) => ov.querySelector(s);
  const stage = q(".i-stage"), word = q(".i-word"), lab = q(".i-lab"), glow = q(".i-glow");
  const bar = q(".i-bar i"), count = q(".i-count"), svg = q(".i-knock");
  const anims = [], timers = [];
  let feito = false, raf = 0;

  const anim = (el, frames, opts) => {
    const a = el.animate(frames, { fill: "both", ...opts });
    anims.push(a);
    return a;
  };
  const depois = (ms, fn) => timers.push(setTimeout(fn, ms));
  const capa = () => html.classList.add("go");
  const eventos = ["pointerdown", "keydown", "wheel", "touchstart"];
  const limpar = () => {
    feito = true;
    timers.forEach(clearTimeout);
    cancelAnimationFrame(raf);
    capa();
    ov.remove();
    eventos.forEach((e) => removeEventListener(e, pular));
  };
  const pular = () => {
    if (feito) return;
    feito = true;
    timers.forEach(clearTimeout);
    cancelAnimationFrame(raf);
    capa();
    ov.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, easing: "ease-out", fill: "forwards" }).onfinish = () => {
      anims.forEach((a) => a.cancel());
      limpar();
    };
  };
  eventos.forEach((e) => addEventListener(e, pular, { passive: true }));

  /* letras embaralhadas que travam da esquerda para a direita */
  const GLIFOS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*0123456789";
  const decodificar = (texto, dur) => {
    const t0 = performance.now();
    let ultimo = 0;
    const passo = (agora) => {
      const p = Math.min(1, (agora - t0) / dur);
      if (agora - ultimo > 40 || p === 1) {
        ultimo = agora;
        const fixas = Math.floor(p * texto.length);
        word.textContent = [...texto].map((c, i) => (i < fixas ? c : GLIFOS[(Math.random() * GLIFOS.length) | 0])).join("");
      }
      if (p < 1) raf = requestAnimationFrame(passo);
    };
    raf = requestAnimationFrame(passo);
  };

  /* contador de 00 a 100 sincronizado com a barra */
  const contar = (dur) => {
    const t0 = performance.now();
    const passo = (agora) => {
      const p = Math.min(1, (agora - t0) / dur);
      count.textContent = String(Math.round(p * 100)).padStart(2, "0");
      if (p < 1) requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
  };

  /* MENTORIA vazada: preto com as letras recortadas, mais uma cópia lime por cima */
  const NS = "http://www.w3.org/2000/svg";
  const montarSvg = () => {
    const W = innerWidth, H = innerHeight;
    const fs = Math.min(W * 0.235, H * 0.46);
    const c = document.createElement("canvas").getContext("2d");
    c.font = `${fs}px Anton`;
    const m = c.measureText("O");
    const base = H / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.innerHTML = `<defs><mask id="i-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}">
        <rect width="${W}" height="${H}" fill="#fff"/>
        <text x="${W / 2}" y="${base}" text-anchor="middle" font-family="Anton" font-size="${fs}" fill="#000">MENTORIA</text></mask></defs>
      <rect width="${W}" height="${H}" fill="#000" mask="url(#i-mask)"/>
      <text class="i-fill" x="${W / 2}" y="${base}" text-anchor="middle" font-family="Anton" font-size="${fs}" fill="#c8f442">MENTORIA</text>`;
    const t = svg.querySelector(".i-fill");
    let cx = W / 2;
    try { const e = t.getExtentOfChar(6); cx = e.x + e.width / 2; } catch (e) {}
    const cy = base - (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2;
    return { t, cx, cy };
  };

  const rodar = () => {
    if (feito) return;
    const PALAVRAS = [["01 · Conteúdo", "STORIES"], ["02 · Entrada", "PRODUTO"], ["03 · Qualificação", "WHATSAPP"]];
    const CORTE = 560, INICIO = 200, FIM_PALAVRAS = INICIO + CORTE * PALAVRAS.length;

    anim(q(".i-top"), [{ opacity: 0 }, { opacity: 1 }], { duration: 500, delay: 60, easing: OUT });
    anim(bar, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: FIM_PALAVRAS, easing: "linear" });
    contar(FIM_PALAVRAS);

    /* Ato 1: cortes secos */
    PALAVRAS.forEach(([rotulo, texto], i) => {
      depois(INICIO + i * CORTE, () => {
        lab.textContent = rotulo;
        decodificar(texto, 340);
        anim(word, [{ transform: "scale(1.12)", opacity: 0.2 }, { transform: "none", opacity: 1 }], { duration: 420, easing: OUT });
        anim(lab, [{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], { duration: 380, easing: OUT });
        anim(glow, [{ opacity: 0.2 + i * 0.25, transform: `scale(${0.55 + i * 0.2})` }, { opacity: 0.12 + i * 0.22, transform: `scale(${0.6 + i * 0.2})` }], { duration: CORTE, easing: OUT });
      });
    });

    /* Ato 2: MENTORIA */
    let alvo;
    depois(FIM_PALAVRAS, () => {
      alvo = montarSvg();
      [word, lab, glow, bar.parentNode, count, q(".i-top")].forEach((el) => (el.style.visibility = "hidden"));
      svg.style.visibility = "visible";
      anim(svg, [{ transform: "scale(1.18)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 520, easing: OUT });
    });

    /* Ato 3: as letras viram janelas para a capa */
    depois(FIM_PALAVRAS + 620, () => {
      stage.style.visibility = "hidden";
      anim(alvo.t, [{ opacity: 1 }, { opacity: 0 }], { duration: 380, easing: "ease" });
    });

    /* Ato 4: a câmera mergulha na haste do I, que é uma janela */
    depois(FIM_PALAVRAS + 1050, () => {
      svg.style.transformOrigin = `${alvo.cx}px ${alvo.cy}px`;
      anim(svg, [{ transform: "scale(1)" }, { transform: "scale(90)" }], { duration: 1150, easing: INOUT }).onfinish = limpar;
    });
    depois(FIM_PALAVRAS + 1250, capa);
  };

  Promise.race([
    Promise.all([document.fonts.load("400 100px Anton"), document.fonts.load("600 16px Inter")]),
    new Promise((r) => setTimeout(r, 1500)),
  ]).then(rodar, rodar);
})();
