export interface CardSakura {
  numero: string;
  titulo: string;
  subtitulo: string;
  descricao: string;
  itens?: string[];
  /** Opcional: sobrescreve a logo da profissão apenas neste card específico */
  logoUrl?: string;
  logoAlt?: string;
}

export interface ProfissaoBarbie {
  id: number;
  nome: string;
  ano: string;
  local: string;
  zoomImagemUrl: string;
  /** Opcional: logo padrão em public/logos/ aplicada automaticamente em TODOS os cards desta profissão */
  logoUrl?: string;
  logoAlt?: string;
  /** Centro (%) da cena dentro de mapa-trilha.png para zoom provisório antes de existir o PNG individual */
  fallbackCentro: {
    x: number;
    y: number;
  };
  cards: CardSakura[];
}

export const MAPA_TRILHA_SRC = "/barbies/mapa-trilha.png";

export const PROFISSOES_BARBIE: ProfissaoBarbie[] = [
  {
    id: 1,
    nome: "Secretária Administrativa",
    ano: "2018",
    local: "Administração & Atendimento",
    zoomImagemUrl: "/barbies/1-secretaria-zoom.png",
    fallbackCentro: { x: 28, y: 12 },
    cards: [
      {
        numero: "01",
        titulo: "Rotinas Administrativas",
        subtitulo: "Organização & Processos",
        logoUrl: "/logos/clinica-meira.png",
        logoAlt: "Logo Clínica Dra. Meira Souza",
        descricao:
          "Gestão de agendas, documentos, planilhas e organização do fluxo diário de atendimento.",
      },
      {
        numero: "02",
        titulo: "Comunicação & Suporte",
        subtitulo: "Atendimento ao Público",
        logoUrl: "/logos/immersus-idioma.png",
        logoAlt: "Logo Immersus Idiomas",
        descricao:
          "Desenvolvimento de escuta ativa, clareza na comunicação e resolução rápida de imprevistos.",
      },
    ],
  },
  {
    id: 2,
    nome: "Counselor YMCA — Savannah, Georgia (EUA)",
    ano: "2019",
    local: "Savannah, Geórgia — EUA",
    zoomImagemUrl: "/barbies/2-ymca-savannah-zoom.png",
    logoUrl: "/logos/ymca.png",
    logoAlt: "Logo YMCA",
    fallbackCentro: { x: 73, y: 19 },
    cards: [
      {
        numero: "01",
        titulo: "Camp Counselor",
        subtitulo: "Liderança & Recreação",
        descricao:
          "Supervisão de crianças e condução de atividades ao ar livre, esportes e dinâmicas de equipe em ambiente internacional.",
      },
      {
        numero: "02",
        titulo: "Imersão Cultural",
        subtitulo: "Autonomia & Inglês",
        descricao:
          "Vivência prática de comunicação em inglês, adaptabilidade e colaboração com pessoas de diferentes países.",
      },
    ],
  },
  {
    id: 3,
    nome: "Piracanga • Viva Inkiri",
    ano: "2016",
    local: "Piracanga, Bahia",
    zoomImagemUrl: "/barbies/3-piracanga-bahia-zoom.png",
    logoUrl: "/logos/piracanga.png",
    logoAlt: "Logo UNI Inkiri Piracanga",
    fallbackCentro: { x: 27, y: 31 },
    cards: [
      {
        numero: "01",
        titulo: "Arte & Movimento",
        subtitulo: "Tecido Acrobático, Teatro & Música",
        descricao:
          "Experiência voltada à expressão corporal, criatividade, escuta e trabalho coletivo na comunidade Viva Inkiri.",
      },
      {
        numero: "02",
        titulo: "Trabalhos Manuais",
        subtitulo: "Crochê & Autoconhecimento",
        descricao:
          "Conexão entre paciência, foco artesanal e sustentabilidade no cotidiano em comunidade.",
      },
    ],
  },
  {
    id: 4,
    nome: "Estágio Engenharia Elétrica",
    ano: "2020",
    local: "Sistemas Fotovoltaicos",
    zoomImagemUrl: "/barbies/4-estagio-eletrica-zoom.png",
    logoUrl: "/logos/oak-energia.png",
    logoAlt: "Logo Oak Energia",
    fallbackCentro: { x: 75, y: 39 },
    cards: [
      {
        numero: "01",
        titulo: "Energia Solar",
        subtitulo: "Apoio em Sistemas Fotovoltaicos",
        descricao:
          "Suporte técnico na leitura de plantas, dimensionamento e acompanhamento de projetos de energia solar.",
      },
      {
        numero: "02",
        titulo: "Prática de Engenharia",
        subtitulo: "Projetos & Documentação",
        descricao:
          "Contato direto com documentação técnica, normas elétricas e viabilidade de instalações.",
      },
    ],
  },
  {
    id: 5,
    nome: "Monitora e Tutora em SEP1 e Eletrônica de Potência",
    ano: "2021",
    local: "UFOP — Engenharia Elétrica",
    zoomImagemUrl: "/barbies/5-monitora-ufop-zoom.png",
    logoUrl: "/logos/ufop.png",
    logoAlt: "Logo UFOP",
    fallbackCentro: { x: 26, y: 48 },
    cards: [
      {
        numero: "01",
        titulo: "Didática Técnica",
        subtitulo: "SEP1 & Eletrônica de Potência",
        descricao:
          "Apoio a estudantes na resolução de exercícios, revisão de circuitos elétricos, ligações trifásicas (Y/Δ) e análise de sistemas.",
      },
      {
        numero: "02",
        titulo: "Ensino & Liderança",
        subtitulo: "Plantões & Acompanhamento",
        descricao:
          "Consolidação de base teórica forte ao traduzir conceitos complexos de engenharia em explicações acessíveis.",
      },
    ],
  },
  {
    id: 6,
    nome: "Liderança na Prática — Fundação Estudar",
    ano: "2021",
    local: "Fundação Estudar",
    zoomImagemUrl: "/barbies/6-fundacao-estudar-zoom.png",
    logoUrl: "/logos/fundacao-estudar.png",
    logoAlt: "Logo Fundação Estudar",
    fallbackCentro: { x: 73, y: 55 },
    cards: [
      {
        numero: "01",
        titulo: "Mentoria & 4 Pilares",
        subtitulo: "Metodologia na Prática",
        descricao: "Atuação como mentora apresentando os objetivos do curso:",
        itens: [
          "1. Mentalidade de Sonho Grande para objetivos ambiciosos.",
          "2. Execução com foco, simplicidade e eficácia.",
          "3. Conexão com pessoas talentosas e diversas.",
          "4. Equilíbrio entre criatividade, inovação e pragmatismo.",
        ],
      },
      {
        numero: "02",
        titulo: "Operação & Bastidores",
        subtitulo: "Vendas & Patrocínios",
        descricao: "Participação ativa na viabilização completa das turmas:",
        itens: [
          "Equipe de vendas e divulgação do programa.",
          "Pesquisa e prospecção de patrocinadores.",
          "Cadastro e credenciamento dos participantes.",
          "Suporte direto nas dinâmicas e atividades do curso.",
        ],
      },
    ],
  },
  {
    id: 7,
    nome: "Diretório Acadêmico — RENOVA D.A e INTEGRA D.A",
    ano: "2022",
    local: "Diretoria de Assistência Estudantil • UFOP",
    zoomImagemUrl: "/barbies/7-diretorio-academico-zoom.png",
    logoUrl: "/logos/ufop.png",
    logoAlt: "Logo UFOP",
    fallbackCentro: { x: 25, y: 63 },
    cards: [
      {
        numero: "01",
        titulo: "Assistência Estudantil",
        subtitulo: "Acolhimento & Permanência",
        descricao:
          "Atuação na Diretoria de Assistência Estudantil ouvindo demandas e construindo iniciativas de apoio aos alunos.",
      },
      {
        numero: "02",
        titulo: "Direitos Humanos & Inclusão",
        subtitulo: "Representação Coletiva",
        descricao:
          "Articulação com a comunidade acadêmica em pautas de diversidade, inclusão social e direitos estudantis.",
      },
    ],
  },
  {
    id: 8,
    nome: "Iniciação Científica — UFOP",
    ano: "2022 – 2023",
    local: "Controle e Automação • Engenharia Elétrica",
    zoomImagemUrl: "/barbies/8-iniciacao-cientifica-zoom.png",
    logoUrl: "/logos/ufop.png",
    logoAlt: "Logo UFOP",
    fallbackCentro: { x: 74, y: 70 },
    cards: [
      {
        numero: "01",
        titulo: "Tema da Pesquisa",
        subtitulo: "Processos de Moagem",
        descricao:
          "“Análise da eficiência de desacopladores e técnicas de projeto de controladores PI SISO para processos de moagem.”",
      },
      {
        numero: "02",
        titulo: "Controle & Automação",
        subtitulo: "Modelagem & Simulação",
        descricao:
          "Comparação de estratégias de controle industrial, análise de desempenho dinâmico e rigor científico na Engenharia Elétrica.",
      },
    ],
  },
  {
    id: 9,
    nome: "Desenvolvedora de Software FullStack",
    ano: "2021 – 2025",
    local: "dti digital & Thoughtworks",
    zoomImagemUrl: "/barbies/9-dev-fullstack-zoom.png",
    fallbackCentro: { x: 26, y: 78 },
    cards: [
      {
        numero: "01",
        titulo: "dti digital",
        subtitulo: "Estágio Fullstack",
        logoUrl: "/logos/dti-digital.png",
        logoAlt: "Logo dti digital",
        descricao:
          "Desenvolvimento com React, Node.js, C# e .NET em projetos web, automação de leitura do DOU e rastreamento de uso de plugin Adobe Photoshop.",
      },
      {
        numero: "02",
        titulo: "Thoughtworks — Front-end",
        subtitulo: "React & Storybook",
        logoUrl: "/logos/thoughtworks.png",
        logoAlt: "Logo Thoughtworks",
        descricao:
          "Manutenção de plataforma de e-commerce para a GAP e criação de documentação de componentes React com Storybook.",
      },
      {
        numero: "03",
        titulo: "Thoughtworks — Fullstack",
        subtitulo: "C#/.NET Core & React",
        logoUrl: "/logos/thoughtworks.png",
        logoAlt: "Logo Thoughtworks",
        descricao:
          "Desenvolvimento de módulos para a IPSOS e refatoração de aplicações para a Corteva em times ágeis.",
      },
    ],
  },
  {
    id: 10,
    nome: "Thoughtworks University (TWU — Índia)",
    ano: "2025",
    local: "Pune, Índia",
    zoomImagemUrl: "/barbies/10-twu-india-zoom.png",
    logoUrl: "/logos/thoughtworks.png",
    logoAlt: "Logo Thoughtworks",
    fallbackCentro: { x: 74, y: 85 },
    cards: [
      {
        numero: "01",
        titulo: "Imersão Global",
        subtitulo: "4 semanas em Pune",
        descricao:
          "Programa internacional de formação em engenharia de software colaborando diariamente com times multiculturais.",
      },
      {
        numero: "02",
        titulo: "Práticas de Engenharia",
        subtitulo: "Qualidade & Agilidade",
        descricao:
          "Aprofundamento em boas práticas de desenvolvimento, testes, pair programming e entrega contínua de valor.",
      },
    ],
  },
  {
    id: 11,
    nome: "AI Engineer and Fullstack",
    ano: "Atual",
    local: "Back-end & Engenharia de IA",
    zoomImagemUrl: "/barbies/11-ai-engineer-zoom.png",
    fallbackCentro: { x: 29, y: 91 },
    cards: [
      {
        numero: "01",
        titulo: "Engenharia de Software",
        subtitulo: "Back-end & FullStack",
        descricao:
          "Evolução contínua em arquitetura back-end, estruturas de dados, algoritmos e aplicações escaláveis com C#/.NET, Node.js, TypeScript e React.",
      },
      {
        numero: "02",
        titulo: "Engenharia de IA",
        subtitulo: "Próximo Capítulo",
        descricao:
          "Estudos aplicados em fluxos com inteligência artificial, agentes, RAG e integração de LLMs a produtos reais.",
      },
    ],
  },
];
