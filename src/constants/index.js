export const EMAIL = "viniciusa.dev@gmail.com";

export const mySocials = [
  {
    name: "GitHub",
    href: "https://github.com/ctrl-vini/",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/vinicius-a-dev/",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/src.vini/",
  },
];

// `slug` vira o endereço da página, `theme` a cor e `shape` o modelo 3D.
// `featured` coloca o projeto na página inicial.
export const projects = [
  {
    slug: "gestao-una",
    featured: true,
    theme: "una",
    shape: "celular",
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
    images: [
      { src: "/assets/projects/gestao-una-dashboard.webp", alt: "Painel do app Gestão UNA" },
      { src: "/assets/projects/gestao-una-vendas.webp", alt: "Tela de vendas do app Gestão UNA" },
    ],
  },
  {
    slug: "duckoder",
    featured: true,
    theme: "duck",
    shape: "pato",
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
    images: [
      { src: "/assets/projects/duckoder.webp", alt: "Tela do Duckoder", width: 1290, height: 911 },
    ],
  },
  {
    slug: "conexao-delas",
    theme: "delas",
    shape: "flor",
    title: "Conexão Delas",
    tag: "App de empreendedorismo feminino",
    description:
      "Aproxima clientes de mulheres empreendedoras da região, com vitrine por cidade, galeria de fotos e contato direto pelo WhatsApp.",
    contents: [
      "Desenvolvi o aplicativo em Flutter e a API REST em Django, com PostgreSQL.",
      "São quatro perfis de acesso, cada um com suas telas: cliente, empreendedora, colaboradora e administradora.",
      "A empreendedora se cadastra em três etapas e só aparece na vitrine depois que a equipe aprova o perfil.",
    ],
    technologies: ["Flutter", "Django REST", "PostgreSQL"],
    links: [],
    preview: "phone",
    images: [
      {
        src: "/assets/projects/conexao-delas-vitrine.webp",
        alt: "Vitrine do app Conexão Delas, com negócios por cidade",
        width: 573,
        height: 1280,
        phone: true,
      },
      {
        src: "/assets/projects/conexao-delas-perfil.webp",
        alt: "Perfil de um negócio no app Conexão Delas",
        width: 640,
        height: 1428,
        phone: true,
      },
      {
        src: "/assets/projects/conexao-delas-servico.webp",
        alt: "Última etapa do cadastro de empreendedora",
        width: 640,
        height: 1428,
        phone: true,
      },
      {
        src: "/assets/projects/conexao-delas-acesso.webp",
        alt: "Tela de acesso do app Conexão Delas",
        width: 640,
        height: 1428,
        phone: true,
      },
    ],
  },
  {
    slug: "acessif",
    theme: "acessif",
    shape: "chave",
    title: "AcessIF",
    tag: "App de gestão de salas",
    description:
      "Controle de salas e laboratórios do Instituto Federal do Ceará pelo celular, do agendamento à devolução da chave.",
    contents: [
      "Liderei o time e atuei no app em Flutter e na API em Django.",
      "A pessoa aloca a sala por QR Code ou agenda por data e hora, e devolve pelo próprio app.",
      "O app mostra quais salas estão livres ou ocupadas, reúne as alocações em um calendário e guarda o histórico.",
    ],
    technologies: ["Flutter", "Django"],
    links: [],
    preview: "phone",
    images: [
      {
        src: "/assets/projects/acessif-inicio.webp",
        alt: "Início do app AcessIF, com salas recentes e alocações",
        width: 640,
        height: 1422,
        phone: true,
      },
      {
        src: "/assets/projects/acessif-alocar.webp",
        alt: "Escolha entre alocar com QR Code e agendar uma sala",
        width: 640,
        height: 1422,
        phone: true,
      },
      {
        src: "/assets/projects/acessif-calendario.webp",
        alt: "Espaços disponíveis e calendário de alocações",
        width: 640,
        height: 1422,
        phone: true,
      },
      {
        src: "/assets/projects/acessif-espacos.webp",
        alt: "Lista de salas com a situação de cada uma",
        width: 640,
        height: 1422,
        phone: true,
      },
    ],
  },
  {
    slug: "smartconv",
    theme: "conv",
    shape: "certidao",
    title: "SmartCONV",
    tag: "Sistema web para prefeituras",
    description:
      "Reúne em um só lugar as certidões, os cadastros e os documentos de que uma prefeitura precisa para manter seus convênios.",
    contents: [
      "Automatizei fluxos com Selenium e PyAutoGUI, que passaram a rodar sem intervenção humana.",
      "Os robôs buscam certidões e dados fiscais em sites do governo, como o TCE e o CAUC, e trazem tudo para o sistema.",
      "Cada documento tem prazo, situação e histórico, do envio à aprovação, e cada função tem suas permissões.",
    ],
    technologies: ["Django", "Angular", "Selenium", "PyAutoGUI"],
    links: [],
    preview: "window",
    images: [
      {
        src: "/assets/projects/smartconv-certidoes.webp",
        alt: "Lista de certidões de convênio no SmartCONV, com situação e download",
        width: 2044,
        height: 1069,
      },
      {
        src: "/assets/projects/smartconv-documentos.webp",
        alt: "Documentos de um convênio no SmartCONV, com prazo, situação e status",
        width: 1892,
        height: 904,
      },
      {
        src: "/assets/projects/smartconv-permissoes.webp",
        alt: "Permissões de leitura e escrita por função no SmartCONV",
        width: 2044,
        height: 1110,
      },
    ],
  },
  {
    slug: "smartedu",
    theme: "edu",
    shape: "capelo",
    title: "SmartEDU",
    tag: "Sistema web e mobile para prefeituras",
    description: "Gestão educacional para prefeituras, com acesso pelo computador e pelo celular.",
    contents: [
      "Trabalhei em todas as frentes: app em Flutter, web em Angular e API REST em Django.",
      "O acesso se adapta ao computador e ao celular, com cadastro próprio e entrada como visitante.",
    ],
    technologies: ["Django", "Flutter", "Angular"],
    links: [],
    preview: "window",
    images: [
      {
        src: "/assets/projects/smartedu-login.webp",
        alt: "Tela de login do SmartEDU no computador",
        width: 1900,
        height: 908,
      },
      {
        src: "/assets/projects/smartedu-login-celular.webp",
        alt: "Tela de login do SmartEDU no celular",
        width: 922,
        height: 1769,
        phone: true,
      },
    ],
  },
];

export const projectList = [
  {
    title: "Gestão UNA",
    about: "App de gestão para MEI",
    stack: "Flutter, Java, Angular",
    slug: "gestao-una",
  },
  {
    title: "Duckoder",
    about: "Código para ESP32 e Arduino",
    stack: "Python, FastAPI, Ollama",
    slug: "duckoder",
  },
  {
    title: "Conexão Delas",
    about: "Vitrine de empreendedoras",
    stack: "Flutter, Django, PostgreSQL",
    slug: "conexao-delas",
  },
  {
    title: "AcessIF",
    about: "Gestão de salas e laboratórios",
    stack: "Flutter, Django",
    slug: "acessif",
  },
  {
    title: "SmartCONV",
    about: "Automação de convênios",
    stack: "Django, Angular, Selenium",
    slug: "smartconv",
  },
  {
    title: "SmartEDU",
    about: "Gestão educacional para prefeituras",
    stack: "Django, Flutter, Angular",
    slug: "smartedu",
  },
];

// `ref` é o rótulo no git log e `branch` desenha a experiência fora da linha principal.
// A página inicial mostra só os 3 primeiros itens de `contents`.
export const experiences = [
  {
    title: "Líder Técnico de Desenvolvimento",
    ref: "HEAD -> main",
    job: "CATEC Soluções",
    via: "(via IART)",
    jobUrl: "https://catecsolucoes.com.br/",
    date: "2025 até hoje",
    contents: [
      "Sou o responsável técnico pelo aplicativo Flutter (Android e iOS) do ecossistema Gestão Una / TonôMEI, plataforma SaaS multi-tenant para MEI, em Clean Architecture modular com BLoC/Cubit.",
      "Automatizei o pipeline de release com GitHub Actions e Fastlane, com build assinado, versionamento automático e envio para TestFlight e Google Play.",
      "Lidero um time de cerca de 5 pessoas, com mentoria, code reviews e runbooks técnicos.",
      "Escrevi testes unitários e de widget em Flutter, executados no CI/CD.",
      "Conduzi a publicação na Google Play e a preparação para a App Store, com certificados da Apple, service account do Google Play e gestão de credenciais em Secrets.",
      "Contribuí com o desenvolvimento das APIs REST em Java 21 / Spring Boot, com multitenancy por schema, autenticação JWT e migrações Flyway sobre PostgreSQL.",
      "Implementei em Python um assistente de WhatsApp com IA local (LLM self-hosted e RAG) para dúvidas sobre legislação do MEI.",
      "Atuei no front-end web em Angular (monorepo Nx), na vitrine pública dos empreendedores e no fluxo de deep link do site para o app nativo.",
      "Entreguei funcionalidades de emissão e acompanhamento de DAS/PGMEI, DASN-SIMEI, certidões e vitrine digital de produtos e serviços.",
    ],
  },
  {
    title: "Tech Recruiter",
    ref: "recrutamento",
    branch: true,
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
    ref: "main",
    job: "Instituto Iracema",
    via: "(via IART)",
    jobUrl: "https://institutoiracema.org.br/pt/",
    date: "2023 a 2025",
    contents: [
      "Desenvolvi soluções web e mobile sob medida, vendidas para empresas e prefeituras, do levantamento de requisitos ao deploy.",
      "Publiquei aplicativos na Google Play e App Store.",
      "Automatizei fluxos e tarefas de UI com Selenium e PyAutoGUI (SmartCONV), que passaram a rodar sem intervenção humana.",
      "Projetei arquiteturas e implementei APIs RESTful com Django REST (Python).",
      "Implementei interfaces web com Angular (TypeScript) e funcionalidades mobile com Flutter (Dart).",
      "Configurei pipelines de CI/CD e deploys automatizados com GitHub Actions, Heroku e SSH.",
      "Mentorei desenvolvedores juniores, realizei code reviews e garanti padrões de qualidade.",
    ],
  },
];

export const reviews = [
  {
    name: "Herleson Pontes",
    role: "Chefe de Pesquisa, IART",
    body: "Além das habilidades técnicas, destaco as soft skills que tornam Vinicius apto a integrar equipes de desenvolvimento ou pesquisa aplicadas: comunicação clara, adaptabilidade a ambientes dinâmicos, pensamento crítico e proatividade na identificação de melhorias.",
    img: "/assets/colleagues/herlesonpontes.webp",
    url: "http://herlesonpontes.com.br/",
  },
  {
    name: "Bruno Lucas",
    role: "Desenvolvedor, Canix",
    body: "Vinícius é um ativo inestimável para a equipe. Sua dedicação, esforço e talento fazem dele um profissional exemplar.",
    img: "/assets/colleagues/brunolucas.webp",
    url: "https://www.linkedin.com/in/brunolucasdev/",
  },
  {
    name: "Caio Ferreira",
    role: "Desenvolvedor, IART",
    body: "Vinicius é um líder inspirador, que conduz com empatia, firmeza e clareza. Enfrenta desafios com estratégia e transforma problemas em oportunidades. Valoriza a equipe, promove colaboração e motiva todos a darem o melhor de si.",
    img: "/assets/colleagues/caioferreira.webp",
    url: "https://www.linkedin.com/in/devcaioferreira/",
  },
];

export const tools = [
  [
    { name: "Flutter", icon: "flutter" },
    { name: "Java", icon: "java" },
    { name: "Spring", icon: "spring" },
    { name: "Python", icon: "python" },
    { name: "TypeScript", icon: "typescript" },
    { name: "PostgreSQL", icon: "postgresql" },
    { name: "Android Studio", icon: "androidstudio" },
  ],
  [
    { name: "React", icon: "react" },
    { name: "Django", icon: "django" },
    { name: "Angular", icon: "angular" },
    { name: "Git", icon: "git" },
    { name: "Xcode", icon: "xcode" },
    { name: "JavaScript", icon: "javascript" },
    { name: "Tailwind", icon: "tailwindcss" },
  ],
];
