// Frases, promessas e playlist
(() => {
  const $ = id => document.getElementById(id);

  // Frases (amor / força)
  const listas = { amor: CONFIG.frasesAmor, forca: CONFIG.frasesForca };
  let aba = "amor", ultima = -1;
  const sortear = () => {
    const l = listas[aba]; let i;
    do { i = Math.floor(Math.random() * l.length); } while (i === ultima && l.length > 1);
    ultima = i; $("frase-texto").textContent = l[i];
  };
  document.querySelectorAll("[data-aba]").forEach(b => b.onclick = () => {
    aba = b.dataset.aba;
    document.querySelectorAll("[data-aba]").forEach(x => x.classList.toggle("ativa", x === b));
    sortear();
  });
  $("outra-frase").onclick = sortear; sortear();
  $("promessas").innerHTML = CONFIG.promessas.map((p, i) => `<li><b>${i + 1}</b><span>${p}</span></li>`).join("");

  // Playlist
  const player = new Audio(); let atual = -1;
  const busca = m => encodeURIComponent(`${m.titulo} ${m.artista}`);
  const lista = $("playlist");
  lista.innerHTML = CONFIG.musicas.map((m, i) => `<li class="faixa">
    <div class="capa-disco"><span>${i + 1}</span><img alt="Capa de ${m.titulo}" ${m.capa ? `src="${m.capa}"` : "hidden"}></div>
    <div class="info"><strong>${m.titulo}</strong><small>${m.artista}</small><p>${m.dedicatoria}</p>
      <div class="acoes"><button class="btn tocar" type="button">▶ Ouvir trecho</button>
      <a href="${m.link || "https://open.spotify.com/search/" + busca(m)}" target="_blank" rel="noopener">Spotify</a>
      <a href="https://www.youtube.com/results?search_query=${busca(m)}" target="_blank" rel="noopener">YouTube</a></div></div></li>`).join("");
  const faixas = [...lista.children];

  const parar = () => { player.pause(); faixas.forEach(f => { f.classList.remove("tocando"); f.querySelector(".tocar").textContent = "▶ Ouvir trecho"; }); atual = -1; };
  player.onended = parar;

  CONFIG.musicas.forEach(async (m, i) => {
    const img = faixas[i].querySelector("img");
    img.onerror = () => { img.hidden = true; };
    if (!m.capa || !m.audio) { // busca automática (iTunes) quando faltar capa ou áudio
      try {
        const termo = encodeURIComponent(m.busca || `${m.titulo} ${m.artista}`);
        const r = await fetch("https://itunes.apple.com/search?media=music&entity=song&limit=10&term=" + termo);
        const res = (await r.json()).results;
        const n = t => t.toLowerCase().replace(/[’‘]/g, "'");
        const ok = res.filter(x => n(x.trackName) === n(m.titulo) || n(x.trackName).startsWith(n(m.titulo) + " ("));
        const s = ok.find(x => n(x.artistName).includes(n(m.artista).split(/[ ,&·]/)[0])) || ok[0] || res[0];
        if (s) { m.capa ||= s.artworkUrl100.replace("100x100", "600x600"); m.audio ||= s.previewUrl; }
      } catch (e) { /* sem internet ou bloqueado: fica o disco decorativo */ }
    }
    if (m.capa) { img.src = m.capa; img.hidden = false; }
    const btn = faixas[i].querySelector(".tocar");
    if (!m.audio) btn.hidden = true;
    btn.onclick = () => {
      const pausar = atual === i; parar();
      if (pausar) return;
      player.src = m.audio; player.play().catch(() => {}); atual = i;
      faixas[i].classList.add("tocando"); btn.textContent = "❚❚ Pausar";
    };
  });
})();
