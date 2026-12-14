import type { ProfissaoBarbie } from "../data/profissoes";

interface GardenPathProps {
  profissoes: ProfissaoBarbie[];
  selectedId: number | null;
  onSelectProfissao: (profissao: ProfissaoBarbie) => void;
}

export function GardenPath({
  profissoes,
  selectedId,
  onSelectProfissao,
}: GardenPathProps) {
  return (
    <section
      id="caminho"
      className="relative mx-auto w-full max-w-6xl px-0 py-6 md:px-4 md:py-10">
      <div className="flex flex-col">
        {profissoes.map((profissao, index) => {
          const isEven = index % 2 === 1;
          const isSelected = selectedId === profissao.id;

          return (
            <div
              key={profissao.id}
              id={`fase-${profissao.id}`}
              className="relative -mt-px w-full first:mt-0">
              <button
                type="button"
                onClick={() => onSelectProfissao(profissao)}
                aria-label={`Ampliar etapa ${profissao.id}: ${profissao.nome}`}
                className={`group relative block w-full cursor-pointer overflow-hidden text-left transition-transform duration-300 focus:outline-none ${
                  isSelected ? "z-20 scale-[1.01]" : "z-10 hover:z-20"
                }`}>
                <img
                  src={profissao.imagemUrl}
                  alt={profissao.nome}
                  className="block w-full bg-[#fdf2f8] object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />

                {/* Etiqueta discreta flutuando no lado livre da ilustração */}
                <div
                  className={`pointer-events-none absolute bottom-3 z-20 max-w-[260px] rounded-2xl border border-pink-200/90 bg-white/85 px-3.5 py-2 shadow-sm backdrop-blur-xs transition group-hover:border-pink-400 group-hover:bg-white sm:bottom-5 sm:max-w-xs sm:px-4 sm:py-2.5 ${
                    isEven ? "left-3 sm:left-6" : "right-3 sm:right-6"
                  }`}>
                  <div className="flex items-center gap-1.5 text-[10px] font-semibold text-pink-600 sm:text-xs">
                    <span className="rounded-full bg-pink-100 px-2 py-0.5">
                      Etapa {profissao.id}
                    </span>
                    <span>•</span>
                    <span>{profissao.ano}</span>
                  </div>
                  <h3 className="mt-1 text-xs font-bold text-zinc-800 sm:text-sm md:text-base">
                    {profissao.nome}
                  </h3>
                  <span className="mt-0.5 inline-block text-[10px] font-medium text-pink-600 sm:text-xs">
                    Clique para dar zoom ({profissao.cards.length}{" "}
                    {profissao.cards.length === 1 ? "card" : "cards"}) ✦
                  </span>
                </div>
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
