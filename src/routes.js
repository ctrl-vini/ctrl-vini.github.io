// Usado pelo roteador e pelo build, que gera um HTML com título e descrição por página.
export const SITE = "https://ctrl-vini.github.io";

export const routes = {
  "/": {
    name: "home",
    title: "Vinicius Alves | Desenvolvedor Full-stack e Mobile",
    description:
      "Portfólio de Vinicius Alves, desenvolvedor full-stack e mobile em São Paulo: Flutter, Java, Spring Boot, Angular e Python.",
  },
  "/projetos/": {
    name: "projetos",
    title: "Projetos | Vinicius Alves",
    description:
      "Aplicativos, sistemas web e automações em que Vinicius Alves trabalhou, do Gestão UNA ao Duckoder.",
  },
  "/projetos/gestao-una/": {
    name: "gestao-una",
    title: "Gestão UNA | Vinicius Alves",
    description:
      "Gestão para microempreendedores (MEI): vendas, estoque, despesas, situação fiscal e vitrine pública em um só aplicativo.",
  },
  "/projetos/duckoder/": {
    name: "duckoder",
    title: "Duckoder | Vinicius Alves",
    description:
      "O aluno explica a um pato de borracha o que a placa deve fazer e recebe o código pronto para ESP32 e Arduino.",
  },
  "/projetos/conexao-delas/": {
    name: "conexao-delas",
    title: "Conexão Delas | Vinicius Alves",
    description:
      "Aplicativo que aproxima clientes de mulheres empreendedoras da região, com vitrine por cidade e contato pelo WhatsApp.",
  },
  "/projetos/acessif/": {
    name: "acessif",
    title: "AcessIF | Vinicius Alves",
    description:
      "Controle de salas e laboratórios do Instituto Federal do Ceará pelo celular, do agendamento à devolução da chave.",
  },
  "/projetos/smartconv/": {
    name: "smartconv",
    title: "SmartCONV | Vinicius Alves",
    description:
      "Certidões, cadastros e documentos de convênios de prefeituras em um só lugar, com buscas automáticas em sites do governo.",
  },
  "/projetos/smartedu/": {
    name: "smartedu",
    title: "SmartEDU | Vinicius Alves",
    description: "Gestão educacional para prefeituras, com acesso pelo computador e pelo celular.",
  },
  "/sobre/": {
    name: "sobre",
    title: "Sobre | Vinicius Alves",
    description:
      "Experiência e ferramentas de Vinicius Alves, desenvolvedor full-stack e mobile em São Paulo.",
  },
  "/contato/": {
    name: "contato",
    title: "Contato | Vinicius Alves",
    description: "Fale com Vinicius Alves sobre um novo projeto.",
  },
};

export const normalize = (path) => (path.endsWith("/") ? path : `${path}/`);

export const pathOf = (name) => Object.keys(routes).find((path) => routes[path].name === name);

export const labelOf = (path) => (path === "/" ? "cd ~" : `cd ~${path.slice(0, -1)}`);
