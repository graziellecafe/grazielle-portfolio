export interface CardProfissao {
  id: number;
  badge: string;
  titulo: string;
  subtitulo: string;
  descricao: string;
}

export interface ProfissaoBarbie {
  id: number;
  nome: string;
  ano: string;
  local: string;
  resumo: string;
  imagemUrl: string;
  imagemZoomUrl?: string;
  isNamasteIndia?: boolean;
  cards: CardProfissao[];
}

export const PROFISSOES_BARBIE: ProfissaoBarbie[] = [
  {
    id: 1,
    nome: "Secretária Administrativa",
    ano: "2018",
    local: "Escola de Idiomas & Clínica Médica",
    resumo:
      "Atuação na rotina administrativa, atendimento ao público, organização de agendas e suporte operacional em escola de idiomas e clínica médica.",
    imagemUrl: "/barbies/1-secretaria.jpg",
    imagemZoomUrl: "/barbies/1-secretaria-zoom.jpg",
    cards: [
      {
        id: 101,
        badge: "01",
        titulo: "Secretária de Escola de Inglês",
        subtitulo: "Atendimento, Matrículas e Rotina Escolar",
        descricao:
          "Recepção de alunos e responsáveis, realização de matrículas, organização de turmas e apoio administrativo à equipe pedagógica.",
      },
      {
        id: 102,
        badge: "02",
        titulo: "Secretária de Clínica Médica",
        subtitulo: "Agendamentos, Recepção e Prontuários",
        descricao:
          "Gestão de agendas médicas, acolhimento de pacientes, confirmação de consultas e controle administrativo de prontuários.",
      },
    ],
  },
  {
    id: 2,
    nome: "Counselor YMCA (Savannah, EUA)",
    ano: "2019",
    local: "Savannah, Geórgia • EUA",
    resumo:
      "Experiência internacional em acampamentos da YMCA em Savannah (EUA), conduzindo atividades ao ar livre com crianças e treinando novos membros.",
    imagemUrl: "/barbies/2-ymca-savannah.jpg",
    imagemZoomUrl: "/barbies/2-ymca-savannah-zoom.jpg",
    cards: [
      {
        id: 201,
        badge: "01",
        titulo: "Counselor de Camp",
        subtitulo: "Atividades ao Ar Livre e Tirolesa",
        descricao:
          "Supervisão de grupos, condução de dinâmicas, esportes e tirolesa com foco em segurança, acolhimento e integração.",
      },
      {
        id: 202,
        badge: "02",
        titulo: "Capacitação & Treinamento",
        subtitulo: "Preparação de Novos Membros",
        descricao:
          "Apoio no treinamento prático e cultural de novos counselors para atuação nos acampamentos nos Estados Unidos.",
      },
    ],
  },
  {
    id: 3,
    nome: "Universidade Viva Inkiri — Piracanga (Bahia)",
    ano: "2016",
    local: "Piracanga, Maraú • Bahia",
    resumo:
      "Vivência comunitária e artística em Piracanga na Bahia, unindo expressão corporal, teatro, crochê, música e convivência sustentável.",
    imagemUrl: "/barbies/3-piracanga-bahia.jpg",
    imagemZoomUrl: "/barbies/3-piracanga-bahia-zoom.jpg",
    cards: [
      {
        id: 301,
        badge: "01",
        titulo: "Artes Cênicas & Movimento",
        subtitulo: "Teatro e Tecido Acrobático",
        descricao:
          "Práticas corporais, expressão cênica e movimento em ambiente comunitário conectado à natureza.",
      },
      {
        id: 302,
        badge: "02",
        titulo: "Artesanato & Vida em Comunidade",
        subtitulo: "Crochê, Música e Convivência",
        descricao:
          "Criação manual com crochê, vivências musicais e troca coletiva na comunidade de Piracanga.",
      },
    ],
  },
  {
    id: 4,
    nome: "Apoio em Sistemas Fotovoltaicos",
    ano: "2020",
    local: "Energia Solar • Engenharia",
    resumo:
      "Apoio técnico em projetos e sistemas de energia solar fotovoltaica, leitura de plantas e acompanhamento de estruturas elétricas.",
    imagemUrl: "/barbies/4-fotovoltaicos.jpg",
    imagemZoomUrl: "/barbies/4-fotovoltaicos-zoom.jpg",
    cards: [
      {
        id: 401,
        badge: "01",
        titulo: "Sistemas Fotovoltaicos",
        subtitulo: "Módulos Solares e Dimensionamento",
        descricao:
          "Apoio na análise de arranjos fotovoltaicos, documentação técnica e organização de informações de projeto.",
      },
      {
        id: 402,
        badge: "02",
        titulo: "Leitura de Plantas",
        subtitulo: "Segurança e Normas Técnicas",
        descricao:
          "Conferência de esquemas, EPIs e boas práticas aplicadas a instalações elétricas e solares.",
      },
    ],
  },
  {
    id: 5,
    nome: "Monitora: Engenharia Elétrica",
    ano: "2021",
    local: "UFOP • Engenharia Elétrica",
    resumo:
      "Monitoria acadêmica em Engenharia Elétrica, apoiando estudantes em conceitos fundamentais, resolução de exercícios e organização de estudos.",
    imagemUrl: "/barbies/5-monitora-eletrica.jpg",
    imagemZoomUrl: "/barbies/5-monitora-eletrica-zoom.jpg",
    cards: [
      {
        id: 501,
        badge: "01",
        titulo: "Sistemas Elétricos de Potência",
        subtitulo: "Monitoria e Apoio Acadêmico",
        descricao:
          "Explicação de conceitos teóricos, revisão de listas de exercícios e tira-dúvidas com os alunos.",
      },
      {
        id: 502,
        badge: "02",
        titulo: "Didática & Mentoria",
        subtitulo: "Comunicação Técnica Clara",
        descricao:
          "Tradução de temas complexos de engenharia elétrica para explicações acessíveis e estruturadas.",
      },
    ],
  },
  {
    id: 6,
    nome: "Diretora — Assistência Estudantil",
    ano: "2022",
    local: "Representação e Políticas Estudantis",
    resumo:
      "Atuação na liderança e defesa da assistência estudantil, inclusão social, direitos humanos e permanência de estudantes.",
    imagemUrl: "/barbies/6-assistencia-estudantil.jpg",
    imagemZoomUrl: "/barbies/6-assistencia-estudantil-zoom.jpg",
    cards: [
      {
        id: 601,
        badge: "01",
        titulo: "Assistência Estudantil",
        subtitulo: "Permanência e Apoio Coletivo",
        descricao:
          "Articulação de pautas voltadas ao acolhimento, bolsas, moradia e condições dignas de estudo.",
      },
      {
        id: 602,
        badge: "02",
        titulo: "Direitos Humanos & Inclusão",
        subtitulo: "Mobilização e Representatividade",
        descricao:
          "Promoção de espaços inclusivos, escuta ativa da comunidade acadêmica e construção coletiva.",
      },
    ],
  },
  {
    id: 7,
    nome: "Desenvolvedora de Software",
    ano: "Atual",
    local: "Front-end & Full-stack • Web e Mobile",
    resumo:
      "Desenvolvimento de aplicações web e mobile com React, TypeScript, Node.js e C#, com foco em arquitetura limpa, qualidade e experiência do usuário.",
    imagemUrl: "/barbies/7-desenvolvedora-software.jpg",
    imagemZoomUrl: "/barbies/7-desenvolvedora-software-zoom.jpg",
    cards: [
      {
        id: 701,
        badge: "01",
        titulo: "Front-end & UI",
        subtitulo: "React, TypeScript e Tailwind",
        descricao:
          "Construção de interfaces responsivas, componentes reutilizáveis e interações fluidas no navegador.",
      },
      {
        id: 702,
        badge: "02",
        titulo: "Back-end & Integrações",
        subtitulo: "Node.js, C# e APIs",
        descricao:
          "Desenvolvimento de serviços, regras de negócio, integração com bancos de dados e boas práticas de engenharia.",
      },
    ],
  },
  {
    id: 8,
    nome: "Thoughtworks University (TWU — Índia)",
    ano: "2025",
    local: "Pune, Índia",
    resumo:
      "Imersão internacional de quatro semanas em Pune, na Índia, vivenciando engenharia colaborativa, cultura global e troca técnica.",
    imagemUrl: "/barbies/8-twu-india-namaste.jpg",
    imagemZoomUrl: "/barbies/8-twu-india-namaste-zoom.jpg",
    isNamasteIndia: true,
    cards: [
      {
        id: 801,
        badge: "01",
        titulo: "TWU Pune • Índia",
        subtitulo: "Imersão Global e Cultura",
        descricao:
          "Troca intercultural intensa e colaboração com times de diferentes países durante o programa em Pune.",
      },
      {
        id: 802,
        badge: "02",
        titulo: "Práticas Técnicas",
        subtitulo: "Engenharia Ágil em Equipe",
        descricao:
          "Trabalho em pares, entrega contínua, resolução conjunta de desafios e evolução técnica contínua.",
      },
    ],
  },
];
