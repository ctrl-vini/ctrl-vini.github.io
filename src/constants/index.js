export const mySocials = [
  {
    name: "GitHub",
    href: "https://github.com/ctrl-vini/",
    icon: "/assets/socials/github.svg",
  },
  {
    name: "Linkedin",
    href: "https://www.linkedin.com/in/vinicius-a-dev/",
    icon: "/assets/socials/linkedIn.svg",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/src.vini/",
    icon: "/assets/socials/instagram.svg",
  },
];

export const projects = [
  {
    title: "Gestão UNA",
    tag: "App publicado na Google Play",
    description:
      "Gestão para microempreendedores (MEI): vendas, estoque, despesas, situação fiscal e vitrine pública em um só aplicativo.",
    contents: [
      "Sou o responsável técnico pelo app Flutter e lidero um time de cerca de 5 pessoas.",
      "Release automatizado com GitHub Actions e Fastlane, com testes unitários e de widget no CI.",
      "APIs em Java e Spring Boot, com multitenancy por schema no PostgreSQL.",
    ],
    technologies: ["Flutter", "BLoC", "Java", "Spring Boot", "PostgreSQL", "Angular", "Fastlane"],
    links: [
      {
        name: "Ver na Google Play",
        href: "https://play.google.com/store/apps/details?id=br.com.catecsolucoes.gestaouna",
      },
    ],
    preview: "phone",
    background: "#1b005c",
    images: [
      "assets/projects/gestao-una-dashboard.webp",
      "assets/projects/gestao-una-vendas.webp",
    ],
  },
  {
    title: "Duckoder",
    tag: "Projeto de código aberto",
    description:
      "O aluno explica a um pato de borracha o que a placa deve fazer e recebe o código pronto para a IDE, com o desenho das ligações. Funciona com ESP32 e Arduino.",
    contents: [
      "Gera o código com a API do Claude ou com um modelo local pelo Ollama, sem depender da internet.",
      "Na avaliação do projeto, o melhor modelo local gerou código funcional em 83% das primeiras respostas e em 87% após o refinamento.",
      "102 testes automatizados e deploy na AWS com GitHub Actions.",
    ],
    technologies: ["Python", "FastAPI", "JavaScript", "API do Claude", "Ollama", "Docker", "AWS"],
    links: [
      { name: "Testar agora", href: "https://www.duckoder.com.br" },
      { name: "Ver o código", href: "https://github.com/ctrl-vini/duckoder" },
      { name: "Ler o artigo", href: "https://github.com/ctrl-vini/rdc-tcc" },
    ],
    preview: "window",
    background: "linear-gradient(135deg, #cc6033, #ca2f8c)",
    images: ["assets/projects/duckoder.webp"],
  },
];

export const experiences = [
  {
    title: "Líder Técnico de Desenvolvimento",
    job: "CATEC Soluções\n(via IART)",
    jobUrl: "https://catecsolucoes.com.br/",
    date: "2025-Presente",
    contents: [
      "Sou o responsável técnico pelo aplicativo Flutter (Android e iOS) do ecossistema Gestão Una / TonôMEI, plataforma SaaS multi-tenant para MEI, em Clean Architecture modular com BLoC/Cubit.",
      "Automatizei o pipeline de release com GitHub Actions e Fastlane, com build assinado, versionamento automático e envio para TestFlight e Google Play.",
      "Escrevi testes unitários e de widget em Flutter, executados no CI/CD.",
      "Conduzi a publicação na Google Play e a preparação para a App Store, com certificados da Apple, service account do Google Play e gestão de credenciais em Secrets.",
      "Contribuí com o desenvolvimento das APIs REST em Java 21 / Spring Boot, com multitenancy por schema, autenticação JWT e migrações Flyway sobre PostgreSQL.",
      "Implementei em Python um assistente de WhatsApp com IA local (LLM self-hosted e RAG) para dúvidas sobre legislação do MEI.",
      "Atuei no front-end web em Angular (monorepo Nx), na vitrine pública dos empreendedores e no fluxo de deep link do site para o app nativo.",
      "Entreguei funcionalidades de emissão e acompanhamento de DAS/PGMEI, DASN-SIMEI, certidões e vitrine digital de produtos e serviços.",
      "Liderei um time de cerca de 5 pessoas, com mentoria, code reviews e runbooks técnicos.",
    ],
  },
  {
    title: "Tech Recruiter",
    job: "Mavila Consulting",
    jobUrl: "https://www.linkedin.com/company/mavila-consulting/",
    date: "2025",
    contents: [
      "Conduzi sourcing e prospecção no LinkedIn, buscando talentos em vários países e fusos horários.",
      "Comunicação diária em inglês com candidatos e stakeholders, garantindo clareza e profissionalismo.",
      "Coordenei processos de seleção e comunicação via Slack, e-mail e reuniões com times técnicos.",
    ],
  },
  {
    title: "Desenvolvedor FullStack",
    job: "Instituto Iracema\n(via IART)",
    jobUrl: "https://institutoiracema.org.br/pt/",
    date: "2023-2025",
    contents: [
      "Desenvolvi soluções web e mobile sob medida, vendidas para empresas e prefeituras, do levantamento de requisitos ao deploy.",
      "Projetei arquiteturas e implementei APIs RESTful com Django REST (Python).",
      "Implementei interfaces web com Angular (TypeScript) e funcionalidades mobile com Flutter (Dart).",
      "Publiquei aplicativos na Google Play e App Store (BelePass, AcesseContábil).",
      "Automatizei fluxos e tarefas de UI com Selenium e PyAutoGUI (SmartCONV), que passaram a rodar sem intervenção humana.",
      "Configurei pipelines de CI/CD e deploys automatizados com GitHub Actions, Heroku e SSH.",
      "Mentorei desenvolvedores juniores, realizei code reviews e garanti padrões de qualidade.",
      "Principais projetos: SmartEDU (gestão educacional), SmartCONV (automação de convênios), BelePass, AcesseContábil, AcessIF.",
    ],
  },
];

export const reviews = [
  {
    name: "Herleson Pontes",
    username: "Chefe de Pesquisa @IART",
    body: "Além das habilidades técnicas, destaco as soft skills que tornam Vinicius apto a integrar equipes de desenvolvimento ou pesquisa aplicadas: comunicação clara, adaptabilidade a ambientes dinâmicos, pensamento crítico e proatividade na identificação de melhorias.",
    img: "assets/colleagues/herlesonpontes.png",
    url: "http://herlesonpontes.com.br/",
  },
  {
    name: "Bruno Lucas",
    username: "Desenvolvedor @Canix",
    body: "Vinícius é um ativo inestimável para a equipe. Sua dedicação, esforço e talento fazem dele um profissional exemplar.",
    img: "assets/colleagues/brunolucas.jpg",
    url: "https://www.linkedin.com/in/brunolucasdev/",
  },
  {
    name: "Caio Ferreira",
    username: "Desenvolvedor @IART",
    body: "Vinicius é um líder inspirador, que conduz com empatia, firmeza e clareza. Enfrenta desafios com estratégia e transforma problemas em oportunidades. Valoriza a equipe, promove colaboração e motiva todos a darem o melhor de si.",
    img: "assets/colleagues/caioferreira.jpg",
    url: "https://www.linkedin.com/in/devcaioferreira/",
  },
];
