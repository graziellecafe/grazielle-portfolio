export type TecnologiaKey =
  | "HTML5"
  | "CSS3"
  | "JavaScript"
  | "TypeScript"
  | "React"
  | "Node.js";

export interface ProjetoPortfolio {
  id: number;
  titulo: string;
  subtitulo: string;
  imagemUrl: string;
  link: string;
  tecnologias: TecnologiaKey[];
}

export const PROJETOS_PORTFOLIO: ProjetoPortfolio[] = [
  {
    id: 1,
    titulo: "Login Form",
    subtitulo: "Interface de autenticação moderna e responsiva",
    imagemUrl: "/portfolio/login-form.png",
    link: "https://login-form-two-rose.vercel.app/",
    tecnologias: ["HTML5", "CSS3"],
  },
  {
    id: 2,
    titulo: "Tom's Jazz School",
    subtitulo: "Landing page para escola de música",
    imagemUrl: "/portfolio/tom-jazz-school.png",
    link: "https://graziellecafe.github.io/landing-page/",
    tecnologias: ["HTML5", "CSS3"],
  },
  {
    id: 3,
    titulo: "Bikcraft",
    subtitulo: "Site institucional de bicicletas elétricas sob medida",
    imagemUrl: "/portfolio/bikcraft.png",
    link: "https://bikcraft-lyart.vercel.app/",
    tecnologias: ["HTML5", "CSS3"],
  },
  {
    id: 4,
    titulo: "Portfólio - Alura",
    subtitulo: "Página de portfólio desenvolvida no programa Alura + Oracle",
    imagemUrl: "/portfolio/portfolio-alura.png",
    link: "https://portfolio-alura-oracle-alpha.vercel.app/",
    tecnologias: ["HTML5", "CSS3"],
  },
];
