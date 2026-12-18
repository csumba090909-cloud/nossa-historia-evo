// Evolução: abertura, mural Polaroid, carta lacrada, raspadinha, quiz, vales, mesversário e segredo
(() => {
  const C = CONFIG, $ = id => document.getElementById(id);
  const mk = (t, c = "", h = "") => { const e = document.createElement(t); e.className = c; e.innerHTML = h; if (t === "button") e.type = "button"; return e; };
  const chuva = (n, s = "♥") => { for (let i = 0; i < n; i++) { const c = mk("span", "coracao", s); c.style.cssText = `left:${Math.random() * 95}vw;font-size:${14 + Math.random() * 20}px;animation-delay:${Math.random() * 2}s;color:var(${i % 2 ? "--ouro" : "--marsala"})`; c.onanimationend = () => c.remove(); document.body.append(c); } };
  const modal = mk("dialog", "caixa", '<p class="script"></p><button class="btn" type="button">Fechar</button>');
  modal.onclick = e => { if (e.target === modal || e.target.tagName === "BUTTON") modal.close(); };
  document.body.append(modal);
  const sec = (id, t, n) => { const s = mk("section", "", `<h2>${t}</h2>`); s.id = id; s.append(n); return s; };

  // 1. Abertura (a música começa no mesmo clique, sem bloqueio do navegador)
  const ent = mk("div", "entrada", `<div><h1>Nossa História</h1><p class="script">${C.nomes.join(" & ")}</p>${C.senhaEntrada ? '<input id="senha" inputmode="numeric" maxlength="8" placeholder="• • • •" aria-label="Senha">' : ""}<button class="btn" type="button">Abrir Nossa História</button><small>${C.senhaEntrada ? C.dicaSenha || "" : ""}</small></div>`);
  document.body.append(ent); document.body.classList.add("trava");
  ent.querySelector(".btn").onclick = () => {
    const s = $("senha");
    if (s && s.value.trim() !== C.senhaEntrada) { ent.querySelector("small").textContent = "Quase! " + (C.dicaSenha || ""); return; }
    ent.classList.add("abre"); document.body.classList.remove("trava");
    setTimeout(() => ent.remove(), 900); $("musica").click(); chuva(14);
  };

  // 2. Mural Polaroid com as 13 fotos
  const fotos = [{ foto: C.fotoCapa, data: "O começo", titulo: "Onde tudo começou", legenda: "O primeiro capítulo de nós dois." }, ...C.capitulos, ...C.cliques];
  const mural = mk("div", "mural");
  fotos.forEach((f, i) => {
    const p = mk("button", "pola", `<span class="miolo"><span class="frente"><img src="${f.foto}" alt="${f.titulo}" loading="lazy"><b>${f.titulo}</b></span><span class="verso"><small>${f.data}</small><em>${f.verso || f.legenda}</em><i class="script">— ${C.nomes[0]}</i></span></span>`);
    p.style.setProperty("--r", ((i % 5) - 2) * 1.6 + "deg");
    p.onclick = () => p.classList.toggle("vira");
    comFallback(p.querySelector("img")); mural.append(p);
  });

  // 3. Envelope com lacre de cera
  const env = mk("div", "envelope", `<div class="corpo"><div class="aba"></div><button class="lacre" type="button" aria-label="Abrir a carta">♥</button></div><div class="folha"><p>${C.cartaLacrada.join("</p><p>")}</p><p class="script">Com amor, ${C.nomes[0]}</p></div>`);
  env.querySelector(".lacre").onclick = () => { env.classList.add("aberto"); chuva(10); };

  // 4. Raspadinha (canvas, touch-action: none no CSS)
  const raspe = mk("div", "raspe", `<p class="script">${C.raspadinha}</p><canvas></canvas>`);
  const cv = raspe.querySelector("canvas"), x = cv.getContext("2d");
  let down = false, feito = false;
  const pintar = () => {
    cv.width = raspe.offsetWidth; cv.height = raspe.offsetHeight;
    const g = x.createLinearGradient(0, 0, cv.width, cv.height);
    g.addColorStop(0, "#C99A4A"); g.addColorStop(.5, "#F2D9A0"); g.addColorStop(1, "#8C233C");
    x.globalCompositeOperation = "source-over"; x.fillStyle = g; x.fillRect(0, 0, cv.width, cv.height);
    x.fillStyle = "#2A0810"; x.font = "600 18px sans-serif"; x.textAlign = "center"; x.fillText("raspe aqui ♥", cv.width / 2, cv.height / 2 + 6);
  };
  const raspar = e => { if (!down || feito) return; const r = cv.getBoundingClientRect(); x.globalCompositeOperation = "destination-out"; x.beginPath(); x.arc(e.clientX - r.left, e.clientY - r.top, 22, 0, 7); x.fill(); };
  const fim = () => {
    if (!down) return; down = false; if (feito) return;
    const d = x.getImageData(0, 0, cv.width, cv.height).data; let v = 0;
    for (let i = 3; i < d.length; i += 64) if (!d[i]) v++;
    if (v / (d.length / 64) > .6) { feito = true; raspe.classList.add("feito"); chuva(26, "✦"); }
  };
  cv.onpointerdown = e => { down = true; cv.setPointerCapture(e.pointerId); raspar(e); };
  cv.onpointermove = raspar; cv.onpointerup = cv.onpointercancel = fim;

  // 5. Quiz do casal
  let q = 0, pts = 0;
  const quiz = mk("div", "card quiz");
  const mostra = () => {
    const p = C.quiz[q];
    if (!p) {
      const tudo = pts === C.quiz.length;
      quiz.innerHTML = `<p class="script">${pts} de ${C.quiz.length} ♥</p><p>${tudo ? C.quizSegredo : "Quase lá! Eu sei que você sabe, tente de novo."}</p><button class="btn" type="button">Jogar de novo</button>`;
      quiz.querySelector("button").onclick = () => { q = pts = 0; mostra(); };
      if (tudo) chuva(24); return;
    }
    quiz.innerHTML = `<small>${q + 1}/${C.quiz.length}</small><h3>${p.p}</h3>${p.o.map((o, i) => `<button class="btn op" type="button" data-i="${i}">${o}</button>`).join("")}<p class="fb" aria-live="polite"></p>`;
    quiz.querySelectorAll(".op").forEach(b => b.onclick = () => {
      const ok = +b.dataset.i === p.c; pts += ok;
      quiz.querySelectorAll(".op").forEach((o, i) => { o.disabled = true; o.classList.toggle("certa", i === p.c); });
      quiz.querySelector(".fb").innerHTML = (ok ? p.elogio : "Quase! Era " + p.o[p.c] + ".") + ' <button class="btn" type="button">Próxima</button>';
      quiz.querySelector(".fb button").onclick = () => { q++; mostra(); };
    });
  };

  // 6. Vales (estado salvo no navegador)
  let salvo = {}; try { salvo = JSON.parse(localStorage.getItem("vales") || "{}"); } catch { }
  const vales = mk("div", "vales");
  C.vales.forEach(v => {
    const c = mk("article", "vale", `<h3>${v.titulo}</h3><p>${v.detalhe}</p><button class="btn" type="button">Resgatar vale</button><span class="carimbo"></span>`);
    const atualizar = () => { if (!salvo[v.id]) return; c.classList.add("usado"); c.querySelector(".carimbo").textContent = "UTILIZADO · " + salvo[v.id]; c.querySelector(".btn").hidden = true; };
    c.querySelector(".btn").onclick = () => { salvo[v.id] = new Date().toLocaleDateString("pt-BR"); try { localStorage.setItem("vales", JSON.stringify(salvo)); } catch { } atualizar(); chuva(8); };
    atualizar(); vales.append(c);
  });

  $("evolucao").append(sec("mural", "Nosso mural", mural), sec("lacre", "Uma carta lacrada", env), sec("raspe-sec", "Raspe e descubra", raspe), sec("quiz", "Quanto você conhece a nossa história?", quiz), sec("vales", "Vales para você", vales));
  mostra(); requestAnimationFrame(pintar);

  // 7. Faixa de mesversário (dias 10 e 17, pela data do aparelho)
  const dia = new Date().getDate();
  if (dia === 10 || dia === 17) { document.body.prepend(mk("div", "faixa", `✦ ${dia === 10 ? C.msg10 : C.msg17} ✦`)); chuva(20); }

  // 8. Segredo: 5 toques no coração
  const h = mk("button", "segredo", "♥"); h.setAttribute("aria-label", "Coração");
  $("frase").after(h);
  let t = 0, z;
  h.onclick = () => { clearTimeout(z); z = setTimeout(() => t = 0, 1500); if (++t === 5) { t = 0; chuva(60, "✦"); modal.querySelector("p").textContent = C.segredo; modal.showModal(); } };
})();
