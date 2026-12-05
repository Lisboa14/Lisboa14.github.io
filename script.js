// Preenche os dados que quiseres publicar. Os campos vazios ficam ocultos.
const contactos = {
  email: "",
  telefone: "", // Exemplo de formato: +351…
  morada: "",
  linkedin: "",
};

const projetos = {
  gymfinder: {
    repositorio: "https://github.com/Lisboa14/GymFinder",
    funcionalidades: [
      "Pesquisa por nome, cidade ou morada na lista de ginásios.",
      "Mapa interativo com marcadores, visualização 3D e ligações para direções.",
      "API em FastAPI para servir os dados da base de dados PostgreSQL.",
    ],
  },
  financegestor: {
    repositorio: "https://github.com/Lisboa14/FinanceGestor",
    funcionalidades: [
      "Registo e categorização de despesas, com filtros por categoria e data.",
      "Acompanhamento de orçamentos mensais, poupanças e metas.",
      "Gráficos com Matplotlib e consulta de dados financeiros através de perguntas em linguagem natural.",
    ],
  },
  markpad: {
    repositorio: "https://github.com/Lisboa14/Markpad",
    funcionalidades: [
      "Edição e pré-visualização de Markdown lado a lado.",
      "Inserção de fórmulas LaTeX com modelos e pré-visualização do resultado.",
      "Abertura e gravação de ficheiros de texto em UTF-8 no ambiente de trabalho.",
    ],
  },
  passgenerator: {
    repositorio: "https://github.com/Lisboa14/PassGenerator",
    funcionalidades: [
      "Geração com tipos de caracteres configuráveis ou a partir de palavras escolhidas.",
      "Análise da composição e deteção de padrões em palavras-passe.",
      "Cópia para a área de transferência a partir do terminal.",
    ],
  },
  deskbuddy: {
    repositorio: "https://github.com/Lisboa14/DeskBuddy",
    funcionalidades: [
      "Atalhos para abrir aplicações favoritas a partir do menu do assistente.",
      "Rotinas predefinidas e personalizáveis para agrupar aplicações.",
      "Temporizadores de 25 ou 50 minutos para foco e de 5 minutos para pausa.",
    ],
  },
};

const filtros = document.querySelector(".filters");
const botoesFiltro = [...filtros.querySelectorAll("button")];
const grupos = [...document.querySelectorAll("[data-group]")];
const estadoFiltro = document.querySelector("#filter-status");

for (const botao of botoesFiltro) {
  botao.addEventListener("click", () => {
    const filtro = botao.dataset.filter;
    let total = 0;

    for (const grupo of grupos) {
      grupo.hidden = filtro !== "all" && grupo.dataset.group !== filtro;
      if (!grupo.hidden) total += grupo.querySelectorAll("[data-project]").length;
    }

    for (const opcao of botoesFiltro) opcao.setAttribute("aria-pressed", opcao === botao);
    estadoFiltro.textContent = total === 1 ? "1 projeto visível." : `${total} projetos visíveis.`;
  });
}
filtros.hidden = false;

const dialogo = document.querySelector("#project-dialog");

if (typeof dialogo.showModal === "function") {
  const titulo = document.querySelector("#dialog-title");
  const tipo = document.querySelector("#dialog-type");
  const descricao = document.querySelector("#dialog-description");
  const lista = document.querySelector("#dialog-features");
  const repositorio = document.querySelector("#dialog-link");

  for (const cartao of document.querySelectorAll("[data-project]")) {
    const projeto = projetos[cartao.dataset.project];
    if (!projeto) continue;

    const botao = cartao.querySelector(".detail-button");
    botao.addEventListener("click", () => {
      titulo.textContent = cartao.querySelector("h4").textContent;
      tipo.textContent = cartao.querySelector(".project-type").textContent;
      descricao.textContent = cartao.querySelector("h4 + p").textContent;
      lista.replaceChildren(...projeto.funcionalidades.map(texto => {
        const item = document.createElement("li");
        item.textContent = texto;
        return item;
      }));
      repositorio.href = projeto.repositorio;
      dialogo.showModal();
    });
    botao.hidden = false;
  }
}

const email = contactos.email.trim();
const telefone = contactos.telefone.trim();
const morada = contactos.morada.trim();
const linkedin = contactos.linkedin.trim();
const dadosContacto = document.querySelector("#contact-details");

if (email) {
  const link = document.querySelector("#email-link");
  link.href = `mailto:${email}`;
  link.hidden = false;
}
if (linkedin) {
  const link = document.querySelector("#linkedin-link");
  link.href = linkedin;
  link.hidden = false;
}
if (telefone) {
  const link = document.createElement("a");
  link.href = `tel:${telefone.replace(/[^+\d]/g, "")}`;
  link.textContent = telefone;
  dadosContacto.append(link);
}
if (morada) {
  const texto = document.createElement("span");
  texto.textContent = morada;
  dadosContacto.append(texto);
}
dadosContacto.hidden = !dadosContacto.childElementCount;

const tela = document.querySelector("#orb");
const contexto = tela.getContext("2d");

if (contexto) {
  desenharEsfera();
  if ("ResizeObserver" in window) {
    new ResizeObserver(desenharEsfera).observe(tela);
  } else {
    window.addEventListener("resize", desenharEsfera);
  }
}

function desenharEsfera() {
  const { width: largura, height: altura } = tela.getBoundingClientRect();
  if (!largura || !altura) return;

  const densidade = Math.min(window.devicePixelRatio || 1, 2);
  tela.width = Math.round(largura * densidade);
  tela.height = Math.round(altura * densidade);
  contexto.setTransform(densidade, 0, 0, densidade, 0, 0);
  contexto.translate(largura * .51, altura * .49);

  const raio = Math.min(largura * .27, altura * .31);
  const angulo = -.41;
  const inclinacao = -.29;
  const volta = Math.PI * 2;

  const brilho = contexto.createRadialGradient(-raio * .25, -raio * .28, 1, 0, 0, raio * 1.22);
  brilho.addColorStop(0, "#8d5b2580");
  brilho.addColorStop(.82, "#7a512433");
  brilho.addColorStop(1, "#7a512400");
  contexto.fillStyle = brilho;
  contexto.fillRect(-raio * 1.25, -raio * 1.25, raio * 2.5, raio * 2.5);

  contexto.strokeStyle = "#e3b362ad";
  contexto.lineWidth = 1;
  contexto.beginPath();
  contexto.arc(0, 0, raio, 0, volta);
  contexto.stroke();

  function projetar(x, y, z) {
    const alto = y * Math.cos(inclinacao) - z * Math.sin(inclinacao);
    const frente = y * Math.sin(inclinacao) + z * Math.cos(inclinacao);

    return [
      raio * (x * Math.cos(angulo) - alto * Math.sin(angulo)),
      raio * (x * Math.sin(angulo) + alto * Math.cos(angulo)),
      frente,
    ];
  }

  function curva(ponto) {
    let anterior = ponto(0);
    for (let passo = 1; passo <= 96; passo++) {
      const atual = ponto(passo * volta / 96);
      contexto.strokeStyle = anterior[2] + atual[2] > 0 ? "#f1c778a0" : "#c995512b";
      contexto.beginPath();
      contexto.moveTo(anterior[0], anterior[1]);
      contexto.lineTo(atual[0], atual[1]);
      contexto.stroke();
      anterior = atual;
    }
  }

  for (let passo = -6; passo <= 6; passo++) {
    const latitude = passo * Math.PI / 15;
    curva(t => projetar(Math.cos(t) * Math.cos(latitude), Math.sin(latitude), Math.sin(t) * Math.cos(latitude)));
  }
  for (let passo = 0; passo < 14; passo++) {
    const longitude = passo * Math.PI / 14;
    curva(t => projetar(Math.cos(t) * Math.cos(longitude), Math.sin(t), Math.cos(t) * Math.sin(longitude)));
  }

  contexto.strokeStyle = "#f4c777a3";
  contexto.beginPath();
  contexto.ellipse(0, 0, raio * 1.57, raio * .35, -.53, 0, volta);
  contexto.stroke();

  contexto.strokeStyle = "#e5bd6f55";
  contexto.setLineDash([2, 5]);
  contexto.beginPath();
  contexto.ellipse(0, 0, raio * 1.45, raio * .50, .58, 0, volta);
  contexto.stroke();
  contexto.setLineDash([]);

  for (const [x, y, tamanho] of [[-1.36, .75, 2.4], [1.32, -.78, 2.9], [-1.34, -.95, 1.4], [1.23, .89, 1.6], [.78, -1.03, 1.2]]) {
    contexto.fillStyle = "#f9d991";
    contexto.shadowColor = "#e3a745";
    contexto.shadowBlur = 10;
    contexto.beginPath();
    contexto.arc(x * raio, y * raio, tamanho, 0, volta);
    contexto.fill();
  }
}
