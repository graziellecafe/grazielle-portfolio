import type { ProfissaoBarbie } from "../data/profissoes";

interface TimelineProps {
  profissoes: ProfissaoBarbie[];
  selectedId: number | null;
}

export function Timeline({ profissoes, selectedId }: TimelineProps) {
  const scrollToStage = (id: number) => {
    const element = document.getElementById(`fase-${id}`);
    element?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <nav
      aria-label="Linha do tempo das profissões"
      className="fixed bottom-4 left-1/2 z-40 w-[94%] max-w-3xl -translate-x-1/2 rounded-full border border-pink-200/90 bg-white/90 px-4 py-2.5 shadow-lg backdrop-blur-sm sm:px-6">
      <div className="mb-1.5 flex items-center justify-between text-[10px] font-semibold sm:text-xs">
        <span className="text-zinc-500">Início da Jornada</span>
        <span className="hidden text-pink-600 sm:inline">
          Linha do Tempo: 11 etapas
        </span>
        <span className="text-zinc-500">AI Engineer</span>
      </div>

      <div className="relative flex items-center justify-between">
        <div className="absolute right-1 left-1 h-0.5 bg-pink-200" />

        {profissoes.map((profissao) => {
          const isActive = selectedId === profissao.id;

          return (
            <button
              key={profissao.id}
              type="button"
              onClick={() => scrollToStage(profissao.id)}
              title={`${profissao.id}. ${profissao.nome} (${profissao.ano})`}
              aria-label={`Ir para etapa ${profissao.id}: ${profissao.nome}`}
              className={`group relative z-10 h-3 w-3 cursor-pointer rounded-full transition-all duration-200 sm:h-3.5 sm:w-3.5 ${
                isActive
                  ? "scale-125 bg-pink-600 ring-4 ring-pink-200"
                  : "bg-pink-300 hover:scale-125 hover:bg-pink-500"
              }`}>
              <span className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 rounded-lg bg-pink-600 px-2.5 py-1 text-[10px] font-medium whitespace-nowrap text-white shadow-md group-hover:block">
                {profissao.id}. {profissao.nome}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
