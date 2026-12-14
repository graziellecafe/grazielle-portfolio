import { useState } from "react";
import { PROFISSOES_BARBIE } from "./data/profissoes";
import type { ProfissaoBarbie } from "./data/profissoes";
import { Navbar } from "./components/Navbar";
import { GardenPath } from "./components/GardenPath";
import { BarbieZoomModal } from "./components/BarbieZoomModal";

export function App() {
  const [selectedProfissao, setSelectedProfissao] =
    useState<ProfissaoBarbie | null>(null);

  const scrollToFase = (profissao: ProfissaoBarbie) => {
    const element = document.getElementById(`fase-${profissao.id}`);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    setSelectedProfissao(profissao);
  };

  return (
    <div
      id="topo"
      className="min-h-screen w-full bg-gradient-to-b from-rose-50 via-zinc-100 to-pink-100/80 pb-24 text-zinc-800">
      <Navbar />

      <div className="mx-auto mt-8 max-w-3xl px-4 text-center">
        <span className="inline-block rounded-full border border-pink-300 bg-white/80 px-4 py-1 text-xs font-semibold text-pink-600 shadow-xs">
          1º clique: destaque com cards de costas • 2º clique: revela todos os
          cards
        </span>
        <h1 className="mt-3 text-2xl font-bold text-zinc-800 md:text-3xl">
          Minha Trajetória Profissional
        </h1>
        <p className="mt-1.5 text-xs text-zinc-600 md:text-sm">
          Siga o caminho do jardim e clique nas bonecas para explorar cada fase.
        </p>
      </div>

      <GardenPath
        profissoes={PROFISSOES_BARBIE}
        selectedId={selectedProfissao?.id ?? null}
        onSelectProfissao={setSelectedProfissao}
      />

      {/* Linha do Tempo fixa na base */}
      <footer className="fixed bottom-4 left-1/2 z-30 w-[94%] max-w-2xl -translate-x-1/2 rounded-2xl border border-pink-200/90 bg-white/95 px-5 py-2.5 shadow-lg backdrop-blur-md">
        <div className="mb-1.5 flex items-center justify-between text-[11px] font-medium text-zinc-500">
          <span>Início da Jornada</span>
          <span className="font-semibold text-pink-600">
            Linha do Tempo: Do mais antigo ao mais recente
          </span>
          <span>TWU Índia</span>
        </div>

        <div className="relative flex items-center justify-between px-2">
          <div className="absolute right-2 left-2 h-1 rounded-full bg-zinc-200" />
          {PROFISSOES_BARBIE.map((item) => {
            const isSelected = selectedProfissao?.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToFase(item)}
                title={`${item.id}. ${item.nome}`}
                className={`relative z-10 cursor-pointer rounded-full transition-all ${
                  isSelected
                    ? "h-4 w-4 bg-pink-500 ring-4 ring-pink-200"
                    : "h-2.5 w-2.5 bg-zinc-400 hover:bg-pink-400"
                }`}
              />
            );
          })}
        </div>
      </footer>

      {selectedProfissao && (
        <BarbieZoomModal
          key={selectedProfissao.id}
          profissao={selectedProfissao}
          totalFases={PROFISSOES_BARBIE.length}
          onClose={() => setSelectedProfissao(null)}
        />
      )}
    </div>
  );
}

export default App;
