import { useState } from "react";
import { MAPA_TRILHA_SRC, type ProfissaoBarbie } from "../data/profissoes";

interface GardenPathProps {
  profissoes: ProfissaoBarbie[];
  selectedId: number | null;
  onSelectProfissao: (profissao: ProfissaoBarbie) => void;
}

// Mude para true temporariamente apenas se quiser ver as bordas tracejadas de calibração
const DEBUG_HOTSPOTS = false;

// Coordenadas (%) calibradas para o mapa final de 11 etapas (public/barbies/mapa-trilha.png)
const HOTSPOTS: Record<number, string> = {
  1: "top-[4.5%] left-[6%] w-[45%] h-[15%]", // Secretária Administrativa
  2: "top-[9.5%] left-[51%] w-[43%] h-[20%]", // YMCA Camp / Savannah
  3: "top-[21.5%] left-[5%] w-[44.5%] h-[18%]", // Piracanga • Viva Inkiri
  4: "top-[31%] left-[54%] w-[40%] h-[15.5%]", // Estágio Engenharia Elétrica
  5: "top-[40.5%] left-[6%] w-[39%] h-[15%]", // Monitora e Tutora UFOP
  6: "top-[47.5%] left-[52%] w-[42.5%] h-[15.5%]", // Liderança na Prática - Fundação Estudar
  7: "top-[56.5%] left-[5%] w-[40%] h-[13%]", // Diretório Acadêmico - RENOVA D.A e INTEGRA D.A
  8: "top-[63.8%] left-[53%] w-[41.5%] h-[12.2%]", // Iniciação Científica - UFOP
  9: "top-[71%] left-[5%] w-[40.5%] h-[13.3%]", // Desenvolvedora de Software FullStack
  10: "top-[76.5%] left-[53%] w-[42%] h-[17.5%]", // Thoughtworks University - Pune (Índia)
  11: "top-[84.5%] left-[9%] w-[38.5%] h-[13.5%]", // AI Engineer and Fullstack
};

export function GardenPath({
  profissoes,
  selectedId,
  onSelectProfissao,
}: GardenPathProps) {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section
      id="caminho"
      className="mx-auto w-full max-w-7xl px-0 pt-20 pb-24 sm:px-2 md:pt-24 md:pb-28">
      <div className="relative w-full bg-[#fdf2f8]">
        <img
          src={MAPA_TRILHA_SRC}
          alt="Mapa ilustrado das 11 etapas da trajetória profissional"
          draggable={false}
          className="block w-full select-none [mask-image:linear-gradient(to_right,transparent,black_2%,black_98%,transparent)]"
        />

        {profissoes.map((profissao) => {
          const coords = HOTSPOTS[profissao.id];
          if (!coords) return null;

          const isSelected = selectedId === profissao.id;
          const isHovered = hoveredId === profissao.id;

          return (
            <button
              key={profissao.id}
              id={`fase-${profissao.id}`}
              type="button"
              onClick={() => onSelectProfissao(profissao)}
              onMouseEnter={() => setHoveredId(profissao.id)}
              onMouseLeave={() => setHoveredId(null)}
              aria-label={`Abrir etapa ${profissao.id}: ${profissao.nome}`}
              className={`group absolute z-10 flex scroll-mt-24 cursor-pointer items-end justify-center rounded-[2rem] pb-1.5 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-500 ${
                isHovered || isSelected
                  ? "z-20 bg-pink-400/12 ring-2 ring-pink-400/75 shadow-[0_0_32px_rgba(236,72,153,0.38)]"
                  : "bg-transparent"
              } ${
                DEBUG_HOTSPOTS
                  ? "border-2 border-dashed border-pink-600 bg-pink-500/15"
                  : ""
              } ${coords}`}>
              {/* Indicação em rosa fora de caixa, visível ao passar o mouse */}
              <span
                className={`pointer-events-none text-center text-[11px] font-bold tracking-wide text-pink-600 transition-all duration-300 drop-shadow-[0_0_8px_rgba(255,255,255,0.98)] sm:text-sm ${
                  isHovered
                    ? "translate-y-0 opacity-100"
                    : "translate-y-1 opacity-0"
                }`}>
                {profissao.ano} • Ver {profissao.cards.length}{" "}
                {profissao.cards.length === 1 ? "card" : "cards"} ✦
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
