// Banco de dados científico com 6 tipos de conchas desenhadas em SVG pixelado
const TIPOS_CONCHAS = {
  vieira: {
    id: "vieira",
    nome: "Vieira (Bivalve em Leque)",
    dica: "Tem formato de leque com sulcos que saem da base e duas abas laterais.",
    explicacaoAcerto: "Isso! A vieira é um bivalve que usa o formato de leque para nadar batendo as valvas.",
    explicacaoErro: "Ops! Essa concha não tem o formato de leque com abas da Vieira. (-15s)",
    svg: '<svg viewBox="0 0 16 16" width="52" height="52" shape-rendering="crispEdges"><rect x="5" y="2" width="6" height="2" fill="#f4a261"/><rect x="3" y="4" width="10" height="2" fill="#e76f51"/><rect x="2" y="6" width="12" height="4" fill="#f4a261"/><rect x="4" y="10" width="8" height="2" fill="#e76f51"/><rect x="4" y="12" width="8" height="2" fill="#d62828"/><rect x="7" y="4" width="2" height="8" fill="#ffe8d6"/></svg>'
  },
  caracol: {
    id: "caracol",
    nome: "Caracol Marinho (Gastrópode)",
    dica: "Concha enrolada em espiral redonda com uma abertura lateral.",
    explicacaoAcerto: "Muito bem! Gastrópodes como esse caracol têm uma única concha enrolada em espiral.",
    explicacaoErro: "Cuidado! O Caracol Marinho tem formato arredondado em espiral. (-15s)",
    svg: '<svg viewBox="0 0 16 16" width="52" height="52" shape-rendering="crispEdges"><rect x="5" y="3" width="6" height="2" fill="#9b5de5"/><rect x="3" y="5" width="10" height="6" fill="#f15bb5"/><rect x="5" y="11" width="6" height="2" fill="#9b5de5"/><rect x="6" y="6" width="4" height="4" fill="#fee440"/><rect x="7" y="7" width="2" height="2" fill="#2b2118"/></svg>'
  },
  torre: {
    id: "torre",
    nome: "Concha Torre (Turritela)",
    dica: "Bem comprida e pontuda, parecida com um parafuso ou torre.",
    explicacaoAcerto: "Acertou! A turritela é um gastrópode com espiral bem alongada e pontiaguda.",
    explicacaoErro: "Essa não! Procure a concha bem comprida e pontuda como um parafuso. (-15s)",
    svg: '<svg viewBox="0 0 16 16" width="52" height="52" shape-rendering="crispEdges"><rect x="7" y="1" width="2" height="2" fill="#e9c46a"/><rect x="6" y="3" width="4" height="3" fill="#f4a261"/><rect x="5" y="6" width="6" height="3" fill="#e9c46a"/><rect x="4" y="9" width="8" height="3" fill="#f4a261"/><rect x="3" y="12" width="10" height="2" fill="#e76f51"/></svg>'
  },
  mexilhao: {
    id: "mexilhao",
    nome: "Mexilhão (Bivalve Alongado)",
    dica: "Concha lisa, escura (azul-arroxeada) e com formato de gota alongada.",
    explicacaoAcerto: "Excelente! O mexilhão vive preso às rochas e tem casca escura em formato de gota.",
    explicacaoErro: "Errou! O Mexilhão tem cor escura e formato de gota alongada. (-15s)",
    svg: '<svg viewBox="0 0 16 16" width="52" height="52" shape-rendering="crispEdges"><rect x="7" y="2" width="2" height="2" fill="#3a0ca3"/><rect x="6" y="4" width="4" height="3" fill="#4361ee"/><rect x="5" y="7" width="6" height="4" fill="#3a0ca3"/><rect x="6" y="11" width="4" height="3" fill="#4cc9f0"/></svg>'
  },
  dente: {
    id: "dente",
    nome: "Dente-de-Elefante (Escafópode)",
    dica: "Parece uma pequena presa branca curvada e aberta nas duas pontas.",
    explicacaoAcerto: "Perfeito! Os escafópodes têm concha tubular curvada que lembra uma presa.",
    explicacaoErro: "Não é essa! O Dente-de-Elefante é branco, fino e curvado como uma presa. (-15s)",
    svg: '<svg viewBox="0 0 16 16" width="52" height="52" shape-rendering="crispEdges"><rect x="10" y="2" width="2" height="3" fill="#ffffff"/><rect x="8" y="5" width="3" height="3" fill="#f8f9fa"/><rect x="6" y="8" width="3" height="3" fill="#e9ecef"/><rect x="4" y="11" width="4" height="3" fill="#dee2e6"/></svg>'
  },
  berbigao: {
    id: "berbigao",
    nome: "Berbigão (Bivalve Coração)",
    dica: "Arredondado e estufado, com listras marcadas e formato que lembra um coração.",
    explicacaoAcerto: "Boa! O berbigão tem duas valvas bem arredondadas que juntas parecem um coração.",
    explicacaoErro: "Ops! Procure a concha arredondada com listras horizontais do Berbigão. (-15s)",
    svg: '<svg viewBox="0 0 16 16" width="52" height="52" shape-rendering="crispEdges"><rect x="4" y="3" width="3" height="2" fill="#ffb703"/><rect x="9" y="3" width="3" height="2" fill="#ffb703"/><rect x="3" y="5" width="10" height="4" fill="#fb8500"/><rect x="4" y="9" width="8" height="3" fill="#ffb703"/><rect x="6" y="12" width="4" height="2" fill="#fb8500"/></svg>'
  }
};

// Configuração das 6 fases (muda de país histórico a cada 2 fases)
const FASES = [
  {
    numero: 1,
    paisId: "gales",
    paisTitulo: "País de Gales — Castelo Costeiro",
    alvo: "vieira",
    qtdAlvo: 3,
    qtdTotal: 8
  },
  {
    numero: 2,
    paisId: "gales",
    paisTitulo: "País de Gales — Baía das Marés",
    alvo: "caracol",
    qtdAlvo: 4,
    qtdTotal: 10
  },
  {
    numero: 3,
    paisId: "franca",
    paisTitulo: "França — Falésias da Normandia",
    alvo: "torre",
    qtdAlvo: 4,
    qtdTotal: 12
  },
  {
    numero: 4,
    paisId: "franca",
    paisTitulo: "França — Farol da Bretanha",
    alvo: "mexilhao",
    qtdAlvo: 5,
    qtdTotal: 14
  },
  {
    numero: 5,
    paisId: "grecia",
    paisTitulo: "Grécia — Templo do Mar Egeu",
    alvo: "dente",
    qtdAlvo: 5,
    qtdTotal: 16
  },
  {
    numero: 6,
    paisId: "grecia",
    paisTitulo: "Grécia — Porto Antigo",
    alvo: "berbigao",
    qtdAlvo: 6,
    qtdTotal: 18
  }
];

// Estado principal do jogo
let indiceFaseAtual = 0;
let tempoRestante = 180; // 3 minutos (180 segundos)
let intervaloRelogio = null;
let encontradasNaFase = 0;
let pontos = 0;
let jogoAtivo = false;
let tempoInicioMs = 0;

// Elementos da interface
const appEl = document.getElementById("app");
const textoPaisEl = document.getElementById("texto-pais");
const textoFaseEl = document.getElementById("texto-fase");
const textoTempoEl = document.getElementById("texto-tempo");
const modeloConchaEl = document.getElementById("modelo-concha");
const nomeConchaAlvoEl = document.getElementById("nome-concha-alvo");
const dicaConchaAlvoEl = document.getElementById("dica-concha-alvo");
const progressoConchasEl = document.getElementById("progresso-conchas");
const cenarioPraiaEl = document.getElementById("cenario-praia");
const arenaConchasEl = document.getElementById("arena-conchas");
const barraFeedbackEl = document.getElementById("barra-feedback");

const telaInicioEl = document.getElementById("tela-inicio");
const telaFimEl = document.getElementById("tela-fim");
const tituloFimEl = document.getElementById("titulo-fim");
const mensagemFimEl = document.getElementById("mensagem-fim");
const pontuacaoFinalEl = document.getElementById("pontuacao-final");
const tempoFinalEl = document.getElementById("tempo-final");

const btnIniciar = document.getElementById("btn-iniciar");
const btnReiniciar = document.getElementById("btn-reiniciar");
const btnTema = document.getElementById("btn-tema");

// Formata segundos para MM:SS
function formatarTempo(segundos) {
  const segSeguros = Math.max(0, segundos);
  const min = Math.floor(segSeguros / 60);
  const seg = segSeguros % 60;
  return String(min).padStart(2, "0") + ":" + String(seg).padStart(2, "0");
}

// Atualiza o visor do relógio
function atualizarRelogioUI() {
  textoTempoEl.textContent = formatarTempo(tempoRestante);
}

// Exibe mensagem educativa na barra inferior
function mostrarFeedback(texto, tipo) {
  barraFeedbackEl.textContent = texto;
  barraFeedbackEl.className = "barra-feedback";
  if (tipo) {
    barraFeedbackEl.classList.add(tipo);
  }
}

// Embaralha uma lista (algoritmo Fisher-Yates)
function embaralhar(lista) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

// Monta a fase atual na praia
function carregarFase(indice) {
  const fase = FASES[indice];
  const dadosAlvo = TIPOS_CONCHAS[fase.alvo];
  encontradasNaFase = 0;

  // Atualiza textos e cenário do país
  textoPaisEl.textContent = fase.paisTitulo;
  textoFaseEl.textContent = "Fase " + fase.numero + "/" + FASES.length;
  cenarioPraiaEl.setAttribute("data-pais", fase.paisId);

  // Atualiza o quadro modelo
  modeloConchaEl.innerHTML = dadosAlvo.svg;
  nomeConchaAlvoEl.textContent = dadosAlvo.nome;
  dicaConchaAlvoEl.textContent = dadosAlvo.dica;
  progressoConchasEl.textContent = "Encontradas: 0 / " + fase.qtdAlvo;

  // Prepara lista de conchas para espalhar na areia
  const listaConchas = [];
  for (let i = 0; i < fase.qtdAlvo; i++) {
    listaConchas.push(dadosAlvo);
  }

  const outrasChaves = Object.keys(TIPOS_CONCHAS).filter(function(chave) {
    return chave !== fase.alvo;
  });

  while (listaConchas.length < fase.qtdTotal) {
    const chaveAleatoria = outrasChaves[Math.floor(Math.random() * outrasChaves.length)];
    listaConchas.push(TIPOS_CONCHAS[chaveAleatoria]);
  }

  const conchasEmbaralhadas = embaralhar(listaConchas);
  arenaConchasEl.innerHTML = "";

  conchasEmbaralhadas.forEach(function(concha) {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "botao-concha";
    botao.setAttribute("aria-label", "Concha: " + concha.nome);
    botao.innerHTML = concha.svg;

    botao.addEventListener("click", function() {
      clicarNaConcha(botao, concha, dadosAlvo, fase);
    });
    arenaConchasEl.appendChild(botao);
  });

  notificarAlturaPortal();
}

// Trata o clique do jogador em uma concha na areia
function clicarNaConcha(botao, conchaClicada, dadosAlvo, fase) {
  if (!jogoAtivo || botao.disabled) return;

  if (conchaClicada.id === dadosAlvo.id) {
    // Acerto!
    botao.disabled = true;
    botao.classList.add("coletada");
    encontradasNaFase += 1;
    pontos += 100;

    progressoConchasEl.textContent = "Encontradas: " + encontradasNaFase + " / " + fase.qtdAlvo;
    mostrarFeedback(dadosAlvo.explicacaoAcerto, "sucesso");

    // Verifica se completou todas as conchas da fase
    if (encontradasNaFase >= fase.qtdAlvo) {
      avancarFase();
    }
  } else {
    // Erro: desconta 15 segundos e explica o porquê
    tempoRestante = Math.max(0, tempoRestante - 15);
    atualizarRelogioUI();

    botao.classList.remove("errada");
    void botao.offsetWidth;
    botao.classList.add("errada");

    mostrarFeedback(dadosAlvo.explicacaoErro + " Você clicou em: " + conchaClicada.nome + ".", "erro");

    if (tempoRestante <= 0) {
      finalizarJogo(false);
    }
  }
}

// Passa para a próxima fase ou encerra com vitória
function avancarFase() {
  if (indiceFaseAtual + 1 < FASES.length) {
    indiceFaseAtual += 1;
    carregarFase(indiceFaseAtual);
  } else {
    finalizarJogo(true);
  }
}

// Inicia ou reinicia uma partida
function iniciarJogo() {
  indiceFaseAtual = 0;
  tempoRestante = 180;
  pontos = 0;
  jogoAtivo = true;
  tempoInicioMs = Date.now();

  telaInicioEl.classList.add("oculto");
  telaFimEl.classList.add("oculto");
  atualizarRelogioUI();
  mostrarFeedback("Observe o modelo acima e clique em todas as conchas iguais na areia!", "");
  carregarFase(0);

  clearInterval(intervaloRelogio);
  intervaloRelogio = setInterval(function() {
    if (!jogoAtivo) return;
    tempoRestante -= 1;
    atualizarRelogioUI();

    if (tempoRestante <= 0) {
      finalizarJogo(false);
    }
  }, 1000);
}

// Finaliza o jogo e envia o resultado ao portal
function finalizarJogo(venceu) {
  jogoAtivo = false;
  clearInterval(intervaloRelogio);

  // Bônus por tempo restante se venceu
  if (venceu) {
    pontos += tempoRestante * 5;
  }

  const totalConchasJogo = FASES.reduce(function(soma, f) {
    return soma + f.qtdAlvo;
  }, 0);
  const maximoPontos = totalConchasJogo * 100 + 180 * 5;
  const tempoGastoMs = Date.now() - tempoInicioMs;

  tituloFimEl.textContent = venceu ? "PARABÉNS! COLEÇÃO COMPLETA!" : "O TEMPO ACABOU!";
  mensagemFimEl.textContent = venceu
    ? "Você identificou todas as espécies de conchas nas praias históricas!"
    : "Continue praticando a observação das formas das conchas e tente de novo!";
  pontuacaoFinalEl.textContent = String(pontos);
  tempoFinalEl.textContent = formatarTempo(tempoRestante);

  telaFimEl.classList.remove("oculto");
  notificarAlturaPortal();

  // Envia pontuação final ao portal escolar
  window.parent.postMessage(
    {
      type: "vrgame:finish",
      score: pontos,
      maxScore: maximoPontos,
      timeMs: tempoGastoMs,
      detail: { jogo: "pega-conchas" }
    },
    "*"
  );
}

// Alterna entre tema claro e escuro
function alternarTema(temaForcado) {
  const temaAtual = appEl.getAttribute("data-tema");
  const novoTema = temaForcado || (temaAtual === "claro" ? "escuro" : "claro");
  appEl.setAttribute("data-tema", novoTema);
}

btnIniciar.addEventListener("click", iniciarJogo);
btnReiniciar.addEventListener("click", iniciarJogo);
btnTema.addEventListener("click", function() {
  alternarTema();
});

// --- Contrato de comunicação com o portal ---
function notificarAlturaPortal() {
  const altura = document.documentElement.scrollHeight;
  window.parent.postMessage({ type: "vrgame:resize", height: altura }, "*");
}

window.addEventListener("message", function(evento) {
  const dados = evento.data;
  if (!dados || typeof dados !== "object") return;

  if (dados.type === "vrgame:theme") {
    const temaRecebido = dados.theme === "dark" || dados.theme === "escuro" ? "escuro" : "claro";
    alternarTema(temaRecebido);
  }

  if (dados.type === "vrgame:fullscreen") {
    if (dados.fullscreen && !document.fullscreenElement && appEl.requestFullscreen) {
      appEl.requestFullscreen().catch(function() {});
    } else if (!dados.fullscreen && document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(function() {});
    }
  }
});

window.addEventListener("resize", notificarAlturaPortal);

window.addEventListener("DOMContentLoaded", function() {
  window.parent.postMessage({ type: "vrgame:ready" }, "*");
  notificarAlturaPortal();
});