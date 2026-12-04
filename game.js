// Banco de dados científico com 6 tipos de conchas desenhadas em SVG pixelado
const TIPOS_CONCHAS = {
  vieira: {
    id: "vieira",
    nome: "Vieira (Bivalve em Leque)",
    dica: "Tem formato de leque com sulcos que saem da base e duas abas laterais.",
    explicacaoAcerto: "Isso! A vieira é um bivalve que usa o formato de leque para nadar batendo as valvas.",
    explicacaoErro: "Ops! Essa concha não tem o formato de leque com abas da Vieira. (-15s)",
    svg: `<svg viewBox="0 0 16 16" width="52" height="52" shape-rendering="crispEdges">
      <rect x="5" y="2" width="6" height="2" fill="#f4a261"/>
      <rect x="3" y="4" width="10" height="2" fill="#e76f51"/>
      <rect x="2" y="6" width="12" height="4" fill="#f4a261"/>
      <rect x="4" y="10" width="8" height="2" fill="#e76f51"/>
      <rect x="4" y="12" width="8" height="2" fill="#d62828"/>
      <rect x="7" y="4" width="2" height="8" fill="#ffe8d6"/>
    </svg>`
  },
  caracol: {
    id: "caracol",
    nome: "Caracol Marinho (Gastrópode)",
    dica: "Concha enrolada em espiral redonda com uma abertura lateral.",
    explicacaoAcerto: "Muito bem! Gastrópodes como esse caracol têm uma única concha enrolada em espiral.",
    explicacaoErro: "Cuidado! O Caracol Marinho tem formato arredondado em espiral. (-15s)",
    svg: `<svg viewBox="0 0 16 16" width="52" height="52" shape-rendering="crispEdges">
      <rect x="5" y="3" width="6" height="2" fill="#9b5de5"/>
      <rect x="3" y="5" width="10" height="6" fill="#f15bb5"/>
      <rect x="5" y="11" width="6" height="2" fill="#9b5de5"/>
      <rect x="6" y="6" width="4" height="4" fill="#fee440"/>
      <rect x="7" y="7" width="2" height="2" fill="#2b2118"/>
    </svg>`
  },
  torre: {
    id: "torre",
    nome: "Concha Torre (Turritela)",
    dica: "Bem comprida e pontuda, parecida com um parafuso ou torre.",
    explicacaoAcerto: "Acertou! A turritela é um gastrópode com espiral bem alongada e pontiaguda.",
    explicacaoErro: "Essa não! Procure a concha bem comprida e pontuda como um parafuso. (-15s)",
    svg: `<svg viewBox="0 0 16 16" width="52" height="52" shape-rendering="crispEdges">
      <rect x="7" y="1" width="2" height="2" fill="#e9c46a"/>
      <rect x="6" y="3" width="4" height="3" fill="#f4a261"/>
      <rect x="5" y="6" width="6" height="3" fill="#e9c46a"/>
      <rect x="4" y="9" width="8" height="3" fill="#f4a261"/>
      <rect x="3" y="12" width="10" height="2" fill="#e76f51"/>
    </svg>`
  },
  mexilhao: {
    id: "mexilhao",
    nome: "Mexilhão (Bivalve Alongado)",
    dica: "Concha lisa, escura (azul-arroxeada) e com formato de gota alongada.",
    explicacaoAcerto: "Excelente! O mexilhão vive preso às rochas e tem casca escura em formato de gota.",
    explicacaoErro: "Errou! O Mexilhão tem cor escura e formato de gota alongada. (-15s)",
    svg: `<svg viewBox="0 0 16 16" width="52" height="52" shape-rendering="crispEdges">
      <rect x="7" y="2" width="2" height="2" fill="#3a0ca3"/>
      <rect x="6" y="4" width="4" height="3" fill="#4361ee"/>
      <rect x="5" y="7" width="6" height="4" fill="#3a0ca3"/>
      <rect x="6" y="11" width="4" height="3" fill="#4cc9f0"/>
    </svg>`
  },
  dente: {
    id: "dente",
    nome: "Dente-de-Elefante (Escafópode)",
    dica: "Parece uma pequena presa branca curvada e aberta nas duas pontas.",
    explicacaoAcerto: "Perfeito! Os escafópodes têm concha tubular curvada que lembra uma presa.",
    explicacaoErro: "Não é essa! O Dente-de-Elefante é branco, fino e curvado como uma presa. (-15s)",
    svg: `<svg viewBox="0 0 16 16" width="52" height="52" shape-rendering="crispEdges">
      <rect x="10" y="2" width="2" height="3" fill="#ffffff"/>
      <rect x="8" y="5" width="3" height="3" fill="#f8f9fa"/>
      <rect x="6" y="8" width="3" height="3" fill="#e9ecef"/>
      <rect x="4" y="11" width="4" height="3" fill="#dee2e6"/>
    </svg>`
  },
  berbigao: {
    id: "ber