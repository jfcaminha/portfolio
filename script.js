// Links de contato
const contatos = [
  { nome: "GitHub",    icone: "i-github",    link: "https://github.com/jfcaminha" },
  { nome: "LinkedIn",  icone: "i-linkedin",  link: "https://www.linkedin.com/in/joão-felipe-caminha-soares-76a1a3427" },
  { nome: "Instagram", icone: "i-instagram", link: "https://www.instagram.com/jfcaminhaa" }
];

// Para adicionar um projeto, copie um bloco e troque as informações
const projetos = [
  {
    nome: "Cofre Seguro",
    descricao: "Projeto 1 da cadeira de FP: um cofre controlado por um sistema em Python e comandado por um agente de IA.",
    tecnologias: ["Python", "Agente de IA"],
    icone: "i-python",
    link: "projetos.html#cofre-seguro"
  },
  {
    nome: "Este portfólio",
    descricao: "Meu site pessoal, que funciona no computador e no celular.",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    icone: "i-css",
    link: "https://github.com/jfcaminha/portfolio"
  }
];

// Cria um elemento HTML com classe e texto
function criar(tag, classe, texto) {
  const elemento = document.createElement(tag);
  if (classe) elemento.className = classe;
  if (texto) elemento.textContent = texto;
  return elemento;
}

// Cria um ícone a partir dos <symbol> do index.html
function criarIcone(id) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  const use = document.createElementNS(ns, "use");
  svg.setAttribute("stroke", "url(#grad)");
  svg.setAttribute("aria-hidden", "true");
  use.setAttribute("href", "#" + id);
  svg.appendChild(use);
  return svg;
}

// Faz o link abrir em uma nova aba (menos o de e-mail)
function configurarLink(elemento, link) {
  elemento.href = link;
  if (link.startsWith("http")) {
    elemento.target = "_blank";
    elemento.rel = "noopener";
  }
}

// Os cartões e os contatos só existem no index.html
const listaProjetos = document.getElementById("listaProjetos");

if (listaProjetos) projetos.forEach(function (projeto) {
  const cartao = criar("article", "cartao");

  const caixaIcone = criar("div", "icone");
  caixaIcone.appendChild(criarIcone(projeto.icone));

  const tecnologias = criar("ul", "tecnologias");
  projeto.tecnologias.forEach(function (nome) {
    tecnologias.appendChild(criar("li", "", nome));
  });

  cartao.append(caixaIcone, criar("h4", "", projeto.nome), criar("p", "", projeto.descricao), tecnologias);

  // O botão só aparece quando o projeto tem link
  if (projeto.link) {
    const botao = criar("a", "selo", "Ver projeto");
    configurarLink(botao, projeto.link);
    cartao.appendChild(botao);
  }

  listaProjetos.appendChild(cartao);
});

const listaContatos = document.getElementById("contatos");

if (listaContatos) contatos.forEach(function (contato) {
  const item = criar("a", "contato-link");
  configurarLink(item, contato.link);

  item.append(criarIcone(contato.icone), criar("span", "", contato.nome));

  listaContatos.appendChild(item);
});

// Menu e link ativo

const topo = document.getElementById("topo");
const menu = document.getElementById("menu");
const menuBotao = document.getElementById("menuBotao");
const linksMenu = menu.querySelectorAll("a");
const secoes = document.querySelectorAll("main section[id]");

function aoRolar() {
  const rolagem = window.scrollY;
  const maximo = document.documentElement.scrollHeight - window.innerHeight;

  topo.classList.toggle("rolou", rolagem > 30);

  // Descobre em qual seção a pessoa está
  let atual = "";
  secoes.forEach(function (secao) {
    if (secao.getBoundingClientRect().top < window.innerHeight * 0.4) atual = secao.id;
  });
  if (maximo > 0 && rolagem >= maximo - 4) atual = "contato";

  // Só mexe nos links que levam para uma parte desta mesma página
  linksMenu.forEach(function (link) {
    const destino = link.getAttribute("href");
    if (!destino.startsWith("#")) return;
    link.classList.toggle("ativo", destino === "#" + atual);
  });
}

window.addEventListener("scroll", aoRolar, { passive: true });
aoRolar();

function mudarMenu(abrir) {
  menu.classList.toggle("aberto", abrir);
  menuBotao.classList.toggle("aberto", abrir);
  menuBotao.setAttribute("aria-expanded", abrir);
  menuBotao.setAttribute("aria-label", abrir ? "Fechar menu" : "Abrir menu");
  if (abrir) topo.classList.add("rolou");
  else aoRolar();
}

menuBotao.addEventListener("click", function () {
  mudarMenu(!menu.classList.contains("aberto"));
});

// Fecha o menu do celular depois de clicar em um link
linksMenu.forEach(function (link) {
  link.addEventListener("click", function () { mudarMenu(false); });
});

// Ano do rodapé
document.getElementById("ano").textContent = new Date().getFullYear();

// Aparecer ao rolar a página
if ("IntersectionObserver" in window) {
  const observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (!entrada.isIntersecting) return;

      entrada.target.classList.add("visivel");
      observador.unobserve(entrada.target); // anima só uma vez
    });
  }, { threshold: 0.15 });

  const itens = ".secao-titulo, .sobre-texto, .secao .cartao, .alem, .contato, .links-estudo li";

  document.querySelectorAll(itens).forEach(function (elemento) {
    elemento.classList.add("revelar");
    observador.observe(elemento);
  });
}
