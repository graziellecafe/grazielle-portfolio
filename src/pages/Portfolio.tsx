import { useState, useEffect, useCallback } from "react";
import {
  Sparkles,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from "lucide-react";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs } from "react-icons/fa";
import { TrailSideDecor } from "../components/TrailSideDecor";
import {
  PROJETOS_PORTFOLIO,
  type ProjetoPortfolio,
  type TecnologiaKey,
} from "../data/portfolio";

const TECH_BADGES: Record<
  TecnologiaKey,
  { bg: string; label: string; icon: React.ReactNode }
> = {
  HTML5: {
    bg: "bg-[#E34F26]",
    label: "HTML5",
    icon: <FaHtml5 className="h-4 w-4" />,
  },
  CSS3: {
    bg: "bg-[#1572B6]",
    label: "CSS3",
    icon: <FaCss3Alt className="h-4 w-4" />,
  },
  JavaScript: {
    bg: "bg-[#F7DF1E] text-zinc-900",
    label: "JAVASCRIPT",
    icon: <FaJs className="h-4 w-4" />,
  },
  TypeScript: {
    bg: "bg-[#3178C6]",
    label: "TYPESCRIPT",
    icon: <span className="text-xs font-extrabold">TS</span>,
  },
  React: {
    bg: "bg-[#20232A] text-[#61DAFB]",
    label: "REACT",
    icon: <FaReact className="h-4 w-4" />,
  },
  "Node.js": {
    bg: "bg-[#339933]",
    label: "NODE.JS",
    icon: <FaNodeJs className="h-4 w-4" />,
  },
};

function CardProjeto({
  projeto,
  posicao,
  onSelect,
}: {
  projeto: ProjetoPortfolio;
  posicao: "left" | "center" | "right";
  onSelect?: () => void;
}) {
  const [imgErro, setImgErro] = useState(false);

  useEffect(() => {
    setImgErro(false);
  }, [projeto.imagemUrl]);

  const isCenter = posicao === "center";

  const positionClasses = isCenter
    ? "z-30 scale-100 opacity-100 translate-x-0 rotate-0"
    : posicao === "left"
      ? "z-10 hidden md:block -translate-x-[62%] lg:-translate-x-[68%] scale-[0.84] -rotate-6 opacity-65 hover:opacity-85 hover:-rotate-3 cursor-pointer"
      : "z-10 hidden md:block translate-x-[62%] lg:translate-x-[68%] scale-[0.84] rotate-6 opacity-65 hover:opacity-85 hover:rotate-3 cursor-pointer";

  return (
    <div
      onClick={!isCenter ? onSelect : undefined}
      className={`absolute top-1/2 left-1/2 w-[90vw] max-w-[400px] -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ease-out sm:w-[400px] ${positionClasses}`}>
      {/* Brilho mágico ao redor da carta central */}
      {isCenter && (
        <div className="pointer-events-none absolute -inset-2.5 -z-10 animate-pulse rounded-[2rem] bg-gradient-to-tr from-pink-400/50 via-amber-200/60 to-pink-500/50 blur-xl" />
      )}

      {/* Moldura externa estilo Carta Sakura */}
      <div
        className={`relative rounded-[1.75rem] border-2 p-2 transition-shadow duration-500 ${
          isCenter
            ? "border-amber-300/90 bg-gradient-to-b from-amber-50 via-[#fff7fb] to-pink-100/90 shadow-[0_20px_50px_rgba(236,72,153,0.28)]"
            : "border-amber-200/70 bg-white/80 shadow-lg backdrop-blur-xs"
        }`}>
        {/* Moldura interna dourada */}
        <div className="relative flex flex-col items-center rounded-[1.35rem] border border-amber-300/80 bg-white/95 px-5 pt-4 pb-5">
          {/* Ornamento topo */}
          <div className="mb-1 flex items-center gap-2 text-amber-400">
            <span className="h-[1px] w-8 bg-gradient-to-r from-transparent to-amber-300" />
            <Sparkles className="h-4 w-4 text-amber-400" />
            <span className="h-[1px] w-8 bg-gradient-to-l from-transparent to-amber-300" />
          </div>

          {/* Título */}
          <h2 className="text-center text-xl font-bold tracking-tight text-rose-950 sm:text-2xl">
            {projeto.titulo}
          </h2>
          <p className="mt-0.5 text-center text-xs text-zinc-500">
            {projeto.subtitulo}
          </p>

          {/* Preview clicável do projeto */}
          <a
            href={projeto.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Abrir projeto ${projeto.titulo}`}
            onClick={(e) => {
              if (!isCenter) e.preventDefault();
            }}
            className={`group relative mt-4 block aspect-[4/3] w-full overflow-hidden rounded-2xl border-2 border-pink-200/80 bg-gradient-to-br from-pink-50 to-purple-50 shadow-inner ${
              isCenter ? "cursor-pointer" : "pointer-events-none"
            }`}>
            {!imgErro ? (
              <img
                src={projeto.imagemUrl}
                alt={`Preview do projeto ${projeto.titulo}`}
                onError={() => setImgErro(true)}
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center text-pink-400">
                <Sparkles className="mb-2 h-8 w-8 opacity-70" />
                <span className="text-xs font-medium text-pink-600">
                  Salve o print em{" "}
                  <code className="rounded bg-pink-100 px-1 py-0.5">
                    public{projeto.imagemUrl}
                  </code>
                </span>
              </div>
            )}

            {/* Overlay sutil ao passar o mouse na imagem */}
            {isCenter && (
              <div className="absolute inset-0 flex items-center justify-center bg-pink-950/0 transition-colors duration-300 group-hover:bg-pink-950/25">
                <span className="translate-y-2 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-pink-600 opacity-0 shadow-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  Clique para abrir ↗
                </span>
              </div>
            )}
          </a>

          {/* Selos das linguagens utilizadas */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            {projeto.tecnologias.map((tech) => {
              const badge = TECH_BADGES[tech];
              return (
                <span
                  key={tech}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-[11px] font-bold tracking-wider text-white shadow-xs transition-transform duration-200 hover:-translate-y-0.5 ${badge.bg}`}>
                  {badge.icon}
                  {badge.label}
                </span>
              );
            })}
          </div>

          {/* Botão Acessar Projeto */}
          <a
            href={projeto.link}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              if (!isCenter) e.preventDefault();
            }}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-pink-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-pink-500/30 transition-all duration-300 hover:scale-[1.02] hover:brightness-105 active:scale-95">
            Acessar Projeto
            <ExternalLink className="h-4 w-4" />
          </a>

          {/* Ornamento base */}
          <div className="mt-3 flex items-center gap-2 text-amber-300">
            <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-amber-300" />
            <span className="text-[10px]">✦</span>
            <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-amber-300" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function Portfolio() {
  const [indiceAtual, setIndiceAtual] = useState(0);
  const total = PROJETOS_PORTFOLIO.length;

  const handlePrev = useCallback(() => {
    setIndiceAtual((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleNext = useCallback(() => {
    setIndiceAtual((prev) => (prev + 1) % total);
  }, [total]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handlePrev, handleNext]);

  const prevIndex = (indiceAtual - 1 + total) % total;
  const nextIndex = (indiceAtual + 1) % total;

  return (
    <div className="relative min-h-[calc(100vh-72px)] w-full overflow-x-clip bg-[#fdf2f8] text-zinc-800">
      <TrailSideDecor />

      {/* Caixinha transparente abaixo da Navbar */}
      <header className="relative z-20 mx-auto max-w-4xl px-4 pt-6 pb-2 text-center sm:pt-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-pink-200/80 bg-white/85 px-4 py-1.5 text-xs font-medium text-pink-600 shadow-sm backdrop-blur-md sm:text-sm">
          <Sparkles className="h-3.5 w-3.5 text-pink-500" />
          <span>Explore meus projetos em destaque</span>
          <Sparkles className="h-3.5 w-3.5 text-pink-500" />
        </div>
      </header>

      {/* Palco do carrossel de 3 cartas */}
      <main className="relative z-20 mx-auto flex max-w-6xl flex-col items-center px-4 pt-4 pb-16">
        <div className="relative h-[520px] w-full sm:h-[550px]">
          {/* Seta Esquerda */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Projeto anterior"
            className="absolute top-1/2 left-1 z-40 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-pink-200 bg-white/90 text-pink-600 shadow-lg backdrop-blur-md transition hover:scale-110 hover:bg-pink-50 active:scale-95 sm:left-4 md:left-8">
            <ChevronLeft className="h-6 w-6" />
          </button>

          {/* Carta da esquerda */}
          <CardProjeto
            key={`left-${PROJETOS_PORTFOLIO[prevIndex].id}`}
            projeto={PROJETOS_PORTFOLIO[prevIndex]}
            posicao="left"
            onSelect={handlePrev}
          />

          {/* Carta central em destaque (começa no Login Form) */}
          <CardProjeto
            key={`center-${PROJETOS_PORTFOLIO[indiceAtual].id}`}
            projeto={PROJETOS_PORTFOLIO[indiceAtual]}
            posicao="center"
          />

          {/* Carta da direita */}
          <CardProjeto
            key={`right-${PROJETOS_PORTFOLIO[nextIndex].id}`}
            projeto={PROJETOS_PORTFOLIO[nextIndex]}
            posicao="right"
            onSelect={handleNext}
          />

          {/* Seta Direita */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Próximo projeto"
            className="absolute top-1/2 right-1 z-40 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-pink-200 bg-white/90 text-pink-600 shadow-lg backdrop-blur-md transition hover:scale-110 hover:bg-pink-50 active:scale-95 sm:right-4 md:right-8">
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>

        {/* Bolinhas de paginação */}
        <div className="mt-2 flex items-center gap-2.5">
          {PROJETOS_PORTFOLIO.map((proj, idx) => {
            const ativo = idx === indiceAtual;
            return (
              <button
                key={proj.id}
                type="button"
                onClick={() => setIndiceAtual(idx)}
                aria-label={`Ir para ${proj.titulo}`}
                className={`h-2.5 cursor-pointer rounded-full transition-all duration-300 ${
                  ativo
                    ? "w-7 bg-pink-500 shadow-sm shadow-pink-400"
                    : "w-2.5 bg-pink-200 hover:bg-pink-300"
                }`}
              />
            );
          })}
        </div>
      </main>
    </div>
  );
}
