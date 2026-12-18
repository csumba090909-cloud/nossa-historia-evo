// Lightbox, cartas, motivos, linha do tempo, música e chuva de corações
function abrirLightbox(img) {
  const caixa = el("lightbox");
  caixa.querySelector("img").src = img.src;
  caixa.querySelector("img").alt = img.alt;
  caixa.querySelector("p").textContent = img.alt;
  caixa.showModal();
}

function iniciarInteracoes() {
  const caixa = el("lightbox");
  caixa.addEventListener("click", e => { if (e.target === caixa || e.target.tagName === "BUTTON") caixa.close(); });

  el("cartas").innerHTML = CONFIG.cartas.map(c => `<details class="card carta">
    <summary>✉ ${c.titulo}</summary><p>${c.texto}</p><p class="script">Com amor, ${CONFIG.nomes[0]}</p>
  </details>`).join("");

  let fila = [];
  el("sortear").onclick = () => {
    if (!fila.length) fila = [...CONFIG.motivos].sort(() => Math.random() - .5);
    const p = el("motivo");
    p.textContent = fila.pop();
    p.classList.remove("surge");
    void p.offsetWidth; // reinicia a animação
    p.classList.add("surge");
  };

  el("timeline").innerHTML = CONFIG.linhaDoTempo.map(m =>
    `<li><small>${m.data}</small><h3>${m.titulo}</h3><p>${m.texto}</p></li>`).join("");

  // Música: só toca quando a pessoa pede
  const audio = new Audio();
  audio.loop = true;
  const botao = el("musica");
  botao.onclick = async () => {
    if (!audio.paused) { audio.pause(); botao.textContent = "♪ Música"; return; }
    try {
      if (!audio.src) audio.src = CONFIG.musica;
      await audio.play();
      botao.textContent = "❚❚ Pausar";
    } catch {
      botao.textContent = "Sem música ainda";
    }
  };

  el("surpresa").onclick = () => {
    el("final").textContent = CONFIG.mensagemFinal;
    for (let i = 0; i < 50; i++) {
      const c = document.createElement("span");
      c.className = "coracao";
      c.textContent = "♥";
      c.style.cssText = `left:${Math.random() * 95}vw;font-size:${14 + Math.random() * 22}px;animation-delay:${Math.random() * 2}s;color:var(${i % 2 ? "--ouro" : "--marsala"})`;
      c.onanimationend = () => c.remove();
      document.body.append(c);
    }
  };
}
