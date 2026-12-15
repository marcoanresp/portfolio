// Ano automático no rodapé
document.getElementById("ano").textContent = new Date().getFullYear();

// Efeito de digitação no nome (usa o texto que está dentro do <h1 data-typed>)
const nome = document.querySelector("[data-typed]");
if (nome) {
  const texto = nome.textContent.trim();
  let i = 0;
  (function digitar() {
    nome.textContent = texto.slice(0, i++);
    if (i <= texto.length) setTimeout(digitar, 80);
  })();
}

// Menu mobile
const toggle = document.querySelector(".nav__toggle");
const links = document.querySelector(".nav__links");
toggle.addEventListener("click", () => {
  const aberto = links.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", aberto);
});
links.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    links.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", false);
  })
);

// Filtro de projetos por categoria
const filtros = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".card");
filtros.forEach((botao) => {
  botao.addEventListener("click", () => {
    filtros.forEach((b) => b.classList.remove("is-active"));
    botao.classList.add("is-active");
    const categoria = botao.dataset.filter;
    cards.forEach((card) => {
      const mostrar = categoria === "todos" || card.dataset.categoria === categoria;
      card.classList.toggle("is-hidden", !mostrar);
    });
  });
});
