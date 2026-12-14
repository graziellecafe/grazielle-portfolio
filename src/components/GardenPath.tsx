import { useState } from "react";
import type { ProfissaoBarbie } from "../data/profissoes";

interface GardenPathProps {
  profissoes: ProfissaoBarbie[];
  selectedId: number | null;
  onSelectProfissao: (profissao: ProfissaoBarbie) => void;
}

interface HotspotCoords {
  scene: string;
  label: string;
  align: "left" | "right";
}

// Mude para true temporariamente apenas se quiser enxergar os limites das áreas clicáveis
const DEBUG_HOTSPOTS = false;

// Coordenadas em % relativas ao mapa limpo (public/barbies/mapa-trilha.png)
const HOTSPOTS: Record<number, HotspotCoords> = {
  1: {
    scene: "top-[5.5%] left-[5%] w-[38%] h-[13.5%]",
    label: "top-[10%] left-[44.5%] max-w-[44%]",
    align: "left",
  },
  2: {
    scene: "top-[13.5%] left-[56%] w-[38%] h-[15%]",
    label: "top-[20.5%] right-[45.5%] max-w-[42%]",
    align: "right",
  },
  3: {
    scene: "top-[21.5%] left-[4.5%] w-[37%] h-[19.5%]",
    label: "top-[31.2%] left-[43%] max-w-[45%]",
    align: "left",
  },
  4: {
    scene: "top-[34.5%] left-[55.5%] w-[39%] h-[16.5%]",
    label: "top-[42.2%] right-[45.5%] max-w-[42%]",
    align: "right",
  },
  5: {
    scene: "top-[46.5%] left-[5%] w-[37%] h-[14.5%]",
    label: "top-[53.2%] left-[43%] max-w-[45%]",
    align: "left",
  },
  6: {
    scene: "top-[56.5%] left-[55%] w-[39%] h-[15.5%]",
    label: "top-[63.8%] right-[45.5%] max-w-[42%]",
    align: "right",
  },
  7: {
    scene: "top-[67%] left-[5%] w-[37.5%] h-[17%]",
    label: "top-[74.8%] left-[43.5%] max-w-[45%]",
    align: "left",
  },
  8: {
    scene: "top-[77.5%] left-[52%] w-[41%] h-[18%]",
    label: "top-[85.5%] right-[47%] max-w-[41%]",
    align: "right",
  },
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
      className="mx-auto w-full max-w-5xl px-0 pt-20 pb-20 md:px-4 md:pt-24 md:pb-24">
      <div className="relative w-full overflow-hidden rounded-3xl bg-[#fdf2f8]">
        <img
          src="/barbies/mapa-trilha.png"
          alt="Mapa ilustrado da trajetória profissional"
          draggable={false}
          className="block w-full select-none"
        />

        {profissoes.map((profissao) => {
          const coords = HOTSPOTS[profissao.id];
          if (!coords) return null;

          const isSelected = selectedId === profissao.id;
          const isHovered = hoveredId === profissao.id;
          const debugStyle = DEBUG_HOTSPOTS
            ? "border-2 border-dashed border-pink-600 bg-pink-500/15"
            : "";

          return (
            <div key={profissao.id}>
              {/* Área clicável sobre a cena da Barbie */}
              <button
                id={`fase-${profissao.id}`}
                type="button"
                onClick={() => onSelectProfissao(profissao)}
                onMouseEnter={() => setHoveredId(profissao.id)}
                onMouseLeave={() => setHoveredId(null)}
                aria-label={`Abrir detalhes de ${profissao.nome}`}
                className={`absolute z-10 scroll-mt-24 cursor-pointer rounded-3xl transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-500 ${
                  isHovered || isSelected
                    ? "bg-pink-400/10 ring-2 ring-pink-300/75 shadow-[0_0_28px_rgba(244,114,182,0.28)]"
                    : ""
                } ${debugStyle} ${coords.scene}`}
              />

              {/* Texto em rosa direto no fundo (sem box), com efeito rosa ao passar o mouse */}
              <button
                type="button"
                onClick={() => onSelectProfissao(profissao)}
                onMouseEnter={() => setHoveredId(profissao.id)}
                onMouseLeave={() => setHoveredId(null)}
                aria-label={`Abrir etapa ${profissao.id}: ${profissao.nome}`}
                className={`absolute z-20 cursor-pointer bg-transparent p-1 transition-all duration-300 focus:outline-none ${
                  isHovered ? "scale-[1.04]" : "scale-100"
                } ${coords.align === "right" ? "text-right" : "text-left"} ${debugStyle} ${coords.label}`}>
                <span
                  className={`block text-[10px] font-semibold tracking-wide transition-all duration-300 sm:text-xs ${
                    isHovered
                      ? "text-pink-600 drop-shadow-[0_0_10px_rgba(236,72,153,0.55)]"
                      : "text-pink-500"
                  }`}>
                  {profissao.ano}
                </span>

                <span
                  className={`block text-xs leading-tight font-bold transition-all duration-300 sm:text-sm md:text-base lg:text-lg ${
                    isHovered
                      ? "text-pink-500 drop-shadow-[0_0_14px_rgba(236,72,153,0.85)]"
                      : "text-pink-600"
                  }`}>
                  {profissao.nome}
                </span>

                <span
                  className={`mt-0.5 block text-[10px] font-medium transition-all duration-300 sm:text-xs ${
                    isHovered
                      ? "text-pink-600 opacity-100 drop-shadow-[0_0_10px_rgba(244,114,182,0.75)]"
                      : "text-pink-500/80 opacity-85"
                  }`}>
                  {profissao.local}
                </span>
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
