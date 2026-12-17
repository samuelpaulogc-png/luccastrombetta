(() => {
  const $ = (id) => document.getElementById(id);

  /* demonstração do WhatsApp */
  const perguntas = [
    ["Quanto o seu negócio fatura por mês?", [["Até R$\u00a010 mil", 0], ["R$\u00a010 a 50 mil", 2], ["Acima de R$\u00a050 mil", 3]]],
    ["O que mais limita o seu crescimento hoje?", [["Trazer clientes", 2], ["Atender e vender", 2], ["Definir o que vender", 0]]],
    ["Em quanto tempo quer resolver isso?", [["Em 30 dias", 2], ["Em 90 dias", 1], ["Sem prazo", 0]]],
    ["Considera um acompanhamento individual?", [["Sim", 3], ["Talvez", 1], ["Agora não", 0]]],
  ];
  const talk = $("talk");
  const passos = [...$("auto").children];
  const acender = (n) => passos.forEach((p, i) => p.classList.toggle("on", i < n));
  const el = (tag, cls, html) => {
    const e = document.createElement(tag);
    e.className = cls;
    e.innerHTML = html;
    talk.append(e);
    talk.scrollTop = talk.scrollHeight;
    return e;
  };
  const opcoes = (msg, lista, cb) => {
    const bt = document.createElement("div");
    bt.className = "bt";
    lista.forEach(([t, v]) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = t;
      b.onclick = () => {
        [...bt.children].forEach((x) => (x.disabled = true));
        b.classList.add("on");
        cb(v, t);
      };
      bt.append(b);
    });
    msg.append(bt);
    talk.scrollTop = talk.scrollHeight;
    return bt;
  };
  let pontos = 0;
  const perguntar = (n) => {
    if (n === perguntas.length) return liberar();
    acender(3);
    const m = el("div", "m", `<small>${n + 1} de 4</small><p>${perguntas[n][0]}</p>`);
    opcoes(m, perguntas[n][1], (v) => { pontos += v; setTimeout(() => perguntar(n + 1), 450); });
  };
  const liberar = () => {
    acender(4);
    el("div", "m", '<p><b>Acesso liberado, Rafael.</b> Bem-vindo.</p><div class="bt"><span class="go">Entrar na área de membros</span></div>');
    const r = pontos >= 7 ? "Prioridade alta: mentoria individual" : pontos >= 4 ? "Prioridade média: conversa de contexto" : "Nutrição: área de membros e comunidade";
    const t = el("div", "tagl", `O que a equipe recebe<b>${r}</b>`);
    opcoes(t, [["Recomeçar demonstração", 0]], iniciar);
  };
  const iniciar = () => {
    pontos = 0;
    talk.innerHTML = "";
    acender(2);
    const m = el("div", "m card", '<div class="art"><span>Rafael,</span><span>seu acesso</span><span class="lime">está pronto</span></div><p>Quatro toques na tela e ele é liberado aqui mesmo.</p>');
    opcoes(m, [["Liberar meu acesso", 0]], () => setTimeout(() => perguntar(0), 450)).firstChild.classList.add("go");
  };
  iniciar();

  /* simulação */
  const PRECOS = [27, 47, 67, 97], RESPOSTA = 0.9, FECHA = 0.1, GRUPO = 0.1;
  const brl = (v) => "R$\u00a0" + Math.round(v).toLocaleString("pt-BR");
  const preco = (v) => "R$\u00a0" + v.toLocaleString("pt-BR", { minimumFractionDigits: v % 1 ? 2 : 0 });
  const num = (v) => v.toLocaleString("pt-BR");
  const chao = (v) => Math.floor(v + 1e-9);
  const calcular = () => {
    const p = PRECOS[+$("s0").value];
    const [v, q, m] = ["s1", "s2", "s4"].map((i) => +$(i).value);
    const resp = chao(v * RESPOSTA);
    const quali = chao((resp * q) / 100);
    const ind = chao(quali * FECHA);
    const gru = chao((quali - ind) * GRUPO);
    const r = [v * p, ind * m, (gru * m) / 2];
    $("tv").textContent = $("n1").textContent = $("o1").textContent = num(v);
    $("n2").textContent = num(resp);
    $("n3").textContent = num(quali);
    $("n4").textContent = num(ind);
    $("n5").textContent = num(gru);
    r.forEach((x, i) => ($("m" + (i + 1)).textContent = brl(x)));
    $("m4").textContent = brl(r[0] + r[1] + r[2]);
    $("o0").textContent = $("pp").textContent = preco(p);
    $("o2").textContent = $("pq").textContent = q + "%";
    $("o4").textContent = $("pm").textContent = brl(m);
  };
  ["s0", "s1", "s2", "s4"].forEach((i) => $(i).addEventListener("input", calcular));
  calcular();

  const ajustar = () => {
    const z = Math.min(1, (innerHeight - 144) / 770, (innerWidth - 184) / 1416);
    document.documentElement.style.setProperty("--z", Math.max(0.6, z).toFixed(3));
  };
  addEventListener("resize", ajustar);
  ajustar();

  const pgs = [...document.querySelectorAll(".pg")];
  addEventListener("keydown", (e) => {
    if (e.target.matches("input")) return;
    const d = { ArrowRight: 1, PageDown: 1, ArrowLeft: -1, PageUp: -1 }[e.key];
    if (!d) return;
    e.preventDefault();
    const at = pgs.findIndex((p) => p.getBoundingClientRect().bottom > innerHeight / 2);
    pgs[Math.max(0, Math.min(pgs.length - 1, at + d))].scrollIntoView({ behavior: "smooth" });
  });
})();
