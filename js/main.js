// Inicialização geral
document.documentElement.classList.add("js");

el("nomes").textContent = CONFIG.nomes.join(" & ");
el("frase").textContent = CONFIG.frase;
el("capa").innerHTML = `<img src="${CONFIG.fotoCapa}" alt="Foto do casal">`;
comFallback(el("capa").querySelector("img"));

Timers.iniciar();
criarCarousel(el("capitulos"), CONFIG.capitulos);
criarCarousel(el("cliques"), CONFIG.cliques);
iniciarInteracoes();

// Luzes de fada
for (let i = 0; i < 28; i++) {
  const luz = document.createElement("span");
  luz.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;animation-delay:-${Math.random() * 12}s`;
  el("luzes").append(luz);
}

// Entrada suave das seções na rolagem
const observador = new IntersectionObserver(itens =>
  itens.forEach(i => i.isIntersecting && i.target.classList.add("on")), { threshold: .05 });
document.querySelectorAll(".reveal").forEach(s => observador.observe(s));
