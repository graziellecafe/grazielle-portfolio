export interface CartaSakura {
  id: string;
  titulo: string;
  subtitulo: string;
  icone: string;
  frenteTexto: string;
  versoTitulo: string;
  versoItens: string[];
}

export const sobreMimData = {
  badgeTopo: "Edição de Colecionador • V1",
  titulo: "Oi! Eu sou a Grazi",
  subtitulo: "E sim, eu sou mil e uma pessoas em uma só.",
  imagemCaixa: "/barbies/barbie-sobre-mim.png",
  tagsRapidas: [
    "📍 Nova Lima, MG",
    "🎓 Eng. Elétrica • UFOP",
    "💻 Backend • Frontend • AI Engineer",
  ],
  paragrafosIntro: [
    "Antes de você explorar a minha trilha de profissões, já vou dar um spoiler: a minha trajetória não foi exatamente uma linha reta — e eu tenho muito orgulho disso.",
    'Antes de escrever a minha primeira linha de código em produção, eu já vivi muitas "versões" de mim mesma: fiz técnico em Administração, trabalhei como secretária administrativa, fui monitora de acampamento nos Estados Unidos, vivi experiências incríveis em movimentos sociais e no Diretório Acadêmico da UFOP, dei aulas de monitoria e tutoria de disciplinas pesadíssimas de Engenharia Elétrica e até mergulhei em pesquisa científica.',
    "Foi exatamente na Engenharia Elétrica que a minha cabeça se apaixonou por resolver problemas complexos — e não demorou muito para eu descobrir que o software era o lugar onde eu poderia unir lógica, criatividade e impacto real. Fiz a transição de carreira para a tecnologia, passei por projetos desafiadores como desenvolvedora FullStack, vivi a experiência transformadora da Thoughtworks University em Pune, na Índia, e hoje sigo me aprofundando para unir Backend, Frontend e AI Engineering.",
  ],
  tituloPorque: "Mas afinal, por que Barbie Profissões e Sakura Card Captors?",
  paragrafosPorque: [
    'Porque a Barbie cresceu dizendo que "nós podemos ser tudo o que quisermos" — e a minha vida é a prova viva disso. Em vez de tentar esconder cada curva do meu caminho para caber em um currículo tradicional, decidi celebrar cada fase como uma versão colecionável de quem eu sou. Já a Sakura Card Captors entra como a parte mágica dessa história: cada experiência, linguagem, erro e conquista que eu coleciono vira uma nova "carta" no meu baralho, pronta para ser usada no próximo desafio.',
    "No fim das contas, esse portfólio é um convite para você me conhecer além das linhas de código: uma engenheira por formação, desenvolvedora por paixão, eterna aprendiz por natureza — e pronta para construir a próxima fase dessa história com o seu time. Agora sim, bora passear pela minha trilha de profissões! ✨",
  ],
  especificacoesCaixa: [
    {
      label: "Combustível",
      valor: "Café, desafios técnicos e aprender as coisas do zero.",
    },
    {
      label: "Acessórios inclusos",
      valor: "MacBook, post-its, cadernos de estudo e muita resiliência.",
    },
    {
      label: "Frase de efeito",
      valor: '"Você é o único representante do seu sonho na face da terra."',
    },
  ],
};

export const cartasSakura: CartaSakura[] = [
  {
    id: "codigo",
    titulo: "A Carta do Código",
    subtitulo: "THE CODE",
    icone: "💻",
    frenteTexto: "Toque para revelar as tecnologias",
    versoTitulo: "FullStack & AI Engineering",
    versoItens: [
      "Frontend: React, TypeScript & Tailwind CSS",
      "Backend: Node.js, C# (.NET) e Java",
      "AI Engineering: LLMs, Agentes e Gemini API",
    ],
  },
  {
    id: "engenharia",
    titulo: "A Carta da Engenharia",
    subtitulo: "THE SPARK",
    icone: "⚡",
    frenteTexto: "Toque para revelar a base analítica",
    versoTitulo: "Engenharia Elétrica • UFOP",
    versoItens: [
      "TCC nota 10 em controle PID (MATLAB)",
      "Monitora e Tutora de Sistemas de Potência",
      "Pensamento sistêmico e resolução de problemas",
    ],
  },
  {
    id: "mundo",
    titulo: "A Carta do Mundo",
    subtitulo: "THE JOURNEY",
    icone: "✈️",
    frenteTexto: "Toque para revelar as vivências",
    versoTitulo: "Experiências Internacionais",
    versoItens: [
      "Thoughtworks University — Pune, Índia",
      "YMCA Summer Camp — Savannah, EUA",
      "Inglês avançado (C1) e trabalho multicultural",
    ],
  },
  {
    id: "criatividade",
    titulo: "A Carta da Essência",
    subtitulo: "THE DREAM",
    icone: "🌸",
    frenteTexto: "Toque para revelar o lado humano",
    versoTitulo: "Liderança & Comunidade",
    versoItens: [
      "Diretório Acadêmico & Fundação Estudar",
      "Comunidades de mulheres na tecnologia",
      "Crochê, estudos no LinkedIn e mente curiosa",
    ],
  },
];
