import { useState } from "react";
import { BarbieZoomModal } from "./components/BarbieZoomModal";
import { GardenPath } from "./components/GardenPath";
import { Navbar } from "./components/Navbar";
import { Timeline } from "./components/Timeline";
import { PROFISSOES_BARBIE, type ProfissaoBarbie } from "./data/profissoes";

export function App() {
  const [selectedProfissao, setSelectedProfissao] =
    useState<ProfissaoBarbie | null>(null);

  return (
    <div className="min-h-screen bg-[#fdf2f8]">
      <Navbar />

      <main>
        <GardenPath
          profissoes={PROFISSOES_BARBIE}
          selectedId={selectedProfissao?.id ?? null}
          onSelectProfissao={setSelectedProfissao}
        />
      </main>

      <Timeline
        profissoes={PROFISSOES_BARBIE}
        selectedId={selectedProfissao?.id ?? null}
      />

      {selectedProfissao && (
        <BarbieZoomModal
          key={selectedProfissao.id}
          profissao={selectedProfissao}
          totalEtapas={PROFISSOES_BARBIE.length}
          onClose={() => setSelectedProfissao(null)}
        />
      )}
    </div>
  );
}

export default App;
