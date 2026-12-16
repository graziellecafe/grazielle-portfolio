import { useState } from "react";
import { Sparkles } from "lucide-react";
import { BarbieZoomModal } from "../components/BarbieZoomModal";
import { TrailSideDecor } from "../components/TrailSideDecor";
import {
  MAPA_TRILHA_SRC,
  PROFISSOES_BARBIE,
  type ProfissaoBarbie,
} from "../data/profissoes";

export function Profissoes() {
  const [profissaoSelecionada, setProfissaoSelecionada] =
    useState<ProfissaoBarbie | null>(null);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#fdf2f8] text-zinc-800">
      <TrailSideDecor />

      {/* Caixinha transparente logo abaixo da Navbar */}
      <header className="relative z-20 mx-auto max-w-4xl px-4 pt-6 pb-2 text-center sm:pt-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-pink-200/80 bg-white/85 px-4 py-1.5 text-xs font-medium text-pink-600 shadow-sm backdrop-blur-md sm:text-sm">
          <Sparkles className="h-3.5 w-3.5 text-pink-500" />
          <span className="hidden sm:inline">
            Clique em cada Barbie na trilha para explorar minha trajetória
          </span>
          <span className="sm:hidden">
            Toque em cada Barbie para explorar minha trajetória
          </span>
        </div>
      </header>

      {/* Conteúdo central da trilha com proporção equivalente a 125% */}
      <main className="relative z-10 mx-auto flex max-w-7xl flex-col items-center px-4 pt-2 pb-20">
        <div className="relative w-full max-w-[1150px]">
          <img
            src={MAPA_TRILHA_SRC}
            alt="Trilha interativa da trajetória profissional da Grazielle"
            className="h-auto w-full drop-shadow-[0_12px_24px_rgba(0,0,0,0.18)] select-none"
          />

          {/* Áreas clicáveis invisíveis sobre cada uma das 11 Barbies */}
          {PROFISSOES_BARBIE.map((profissao) => (
            <button
              key={profissao.id}
              type="button"
              onClick={() => setProfissaoSelecionada(profissao)}
              style={{
                left: `${profissao.fallbackCentro.x}%`,
                top: `${profissao.fallbackCentro.y}%`,
              }}
              aria-label={`Abrir fase ${profissao.id}: ${profissao.nome}`}
              className="group absolute z-20 h-24 w-28 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full bg-transparent transition duration-200 hover:bg-pink-200/15 focus:outline-none sm:h-36 sm:w-44 md:h-40 md:w-48">
              <span className="pointer-events-none absolute -top-8 left-1/2 hidden -translate-x-1/2 rounded-full bg-zinc-900/90 px-3 py-1 text-[11px] font-semibold whitespace-nowrap text-white shadow group-hover:block">
                {profissao.nome}
              </span>
            </button>
          ))}
        </div>
      </main>

      {profissaoSelecionada && (
        <BarbieZoomModal
          profissao={profissaoSelecionada}
          totalEtapas={PROFISSOES_BARBIE.length}
          onClose={() => setProfissaoSelecionada(null)}
        />
      )}
    </div>
  );
}
