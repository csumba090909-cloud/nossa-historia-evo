// Cálculo em tempo real dos dois cronômetros
const el = id => document.getElementById(id);

const Timers = (() => {
  // Soma meses sem estourar o fim do mês (31/01 + 1 mês = 28/02)
  function somarMeses(data, n) {
    const d = new Date(data);
    d.setDate(1);
    d.setMonth(d.getMonth() + n);
    const ultimo = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    d.setDate(Math.min(data.getDate(), ultimo));
    return d;
  }

  // Retorna [anos, meses, dias, horas, minutos, segundos]
  function decorrido(inicio, agora) {
    if (agora < inicio) return [0, 0, 0, 0, 0, 0];
    let meses = (agora.getFullYear() - inicio.getFullYear()) * 12 + agora.getMonth() - inicio.getMonth();
    if (somarMeses(inicio, meses) > agora) meses--;
    const s = Math.floor((agora - somarMeses(inicio, meses)) / 1000);
    return [Math.floor(meses / 12), meses % 12, Math.floor(s / 86400),
      Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60];
  }

  const meiaNoite = d => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
  const diasEntre = (a, b) => Math.round((meiaNoite(b) - meiaNoite(a)) / 864e5);
  const falta = d => d === 0 ? "É hoje: " : d === 1 ? "Falta 1 dia para " : `Faltam ${d} dias para `;

  // Próxima repetição a cada `passo` meses (1 = mesversário, 12 = aniversário)
  function proximo(t, agora, passo) {
    let n = passo;
    while (diasEntre(agora, somarMeses(t.inicio, n)) < 0) n += passo;
    return { n, nome: t.nome, data: somarMeses(t.inicio, n), anterior: somarMeses(t.inicio, n - passo) };
  }

  function marcos(lista, agora) {
    const porData = (a, b) => a.data - b.data;
    const meses = lista.map(t => proximo(t, agora, 1)).sort(porData);
    const m = meses[0];
    const anterior = Math.max(...meses.map(x => x.anterior));
    el("marco-texto").textContent = `${falta(diasEntre(agora, m.data))}${m.n} ${m.n === 1 ? "mês" : "meses"} ${m.nome}`;
    el("marco-barra").value = (agora - anterior) / (m.data - anterior);
    const a = lista.map(t => proximo(t, agora, 12)).sort(porData)[0];
    const anos = a.n / 12;
    el("aniversario-texto").textContent = `${falta(diasEntre(agora, a.data))}${anos} ${anos === 1 ? "ano" : "anos"} ${a.nome}`;
  }

  function iniciar() {
    const lista = [
      { titulo: "Primeiro Beijo", nome: "do primeiro beijo", inicio: new Date(CONFIG.primeiroBeijo) },
      { titulo: "Dias Namorando Juntos", nome: "de namoro", inicio: new Date(CONFIG.namoro), total: true }
    ];
    const rotulos = ["Anos", "Meses", "Dias", "Horas", "Minutos", "Segundos"];
    const raiz = el("timers");
    raiz.innerHTML = lista.map(t => `<article class="card">
      ${t.total ? '<p class="total"><strong></strong><span class="script">dias escrevendo essa história</span></p>' : ""}
      <h3>${t.titulo}</h3><p>desde ${t.inicio.toLocaleDateString("pt-BR")}</p>
      <div class="grade">${rotulos.map(r => `<div><b>00</b><small>${r}</small></div>`).join("")}</div>
    </article>`).join("");

    const atualizar = () => {
      const agora = new Date();
      lista.forEach((t, i) => {
        const card = raiz.children[i];
        const numeros = card.querySelectorAll("b");
        decorrido(t.inicio, agora).forEach((v, j) => numeros[j].textContent = String(v).padStart(2, "0"));
        if (t.total) card.querySelector("strong").textContent = Math.max(0, diasEntre(t.inicio, agora));
      });
      marcos(lista, agora);
    };
    atualizar();
    setInterval(atualizar, 1000);
  }
  return { iniciar };
})();
