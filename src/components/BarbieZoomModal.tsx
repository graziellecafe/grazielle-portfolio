import { useEffect, useState } from "react";
import {
  MAPA_TRILHA_SRC,
  type CardSakura,
  type ProfissaoBarbie,
} from "../data/profissoes";

interface BarbieZoomModalProps {
  profissao: ProfissaoBarbie;
  totalEtapas: number;
  onClose: () => void;
}

function SakuraCard({ card }: { card: CardSakura }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setFlipped((prev) => !prev)}
      aria-label={`${flipped ? "Mostrar verso" : "Virar carta"}: ${card.titulo}`}
      className="perspective-1000 group h-72 w-48 shrink-0 cursor-pointer text-left focus:outline-none sm:h-80 sm:w-52">
      <div
        className={`preserve-3d relative h-full w-full transition-transform duration-700 ${
          flipped ? "rotate-y-180" : "group-hover:-translate-y-1"
        }`}>
        {/* VERSO DA CARTA (estado inicial) */}
        <div
          className="backface-hidden absolute inset-0 flex flex-col items-center justify-between overflow-hidden rounded-2xl border-2 border-pink-300 bg-gradient-to-b from-pink-100 via-rose-50 to-amber-50 bg-cover bg-center p-4 text-center shadow-[0_10px_28px_rgba(236,72,153,0.28)] transition-shadow group-hover:shadow-[0_0_26px_rgba(236,72,153,0.55)]"
          style={{ backgroundImage: "url('/cards/card-verso.png')" }}>
          <span className="rounded-full bg-white/85 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-pink-600 uppercase shadow-xs">
            ✦ Clique para virar
          </span>

          <div className="rounded-xl bg-white/85 px-3 py-2.5 shadow-xs backdrop-blur-[2px]">
            <h4 className="text-sm leading-tight font-bold text-pink-700">
              {card.titulo}
            </h4>
            <p className="mt-1 text-[11px] font-medium text-rose-500">
              {card.subtitulo}
            </p>
          </div>

          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-amber-400 bg-white/95 text-xs font-bold text-pink-600 shadow-xs">
            {card.numero}
          </span>
        </div>

        {/* FRENTE DA CARTA (revelada ao clicar) */}
        <div
          className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border-2 border-amber-300 bg-gradient-to-b from-white via-pink-50 to-amber-50 bg-cover bg-center p-4 shadow-[0_10px_30px_rgba(244,114,182,0.4)]"
          style={{ backgroundImage: "url('/cards/card-frente.png')" }}>
          <div className="flex h-full flex-col justify-between rounded-xl bg-white/88 p-3 backdrop-blur-[2px]">
            <div className="overflow-y-auto pr-0.5">
              <p className="text-[10px] font-semibold tracking-wider text-pink-500 uppercase">
                {card.subtitulo}
              </p>
              <h4 className="mt-0.5 text-sm leading-snug font-bold text-zinc-800">
                {card.titulo}
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-zinc-700">
                {card.descricao}
              </p>

              {card.itens && card.itens.length > 0 && (
                <ul className="mt-2 space-y-1 text-[11px] leading-snug text-zinc-700">
                  {card.itens.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mt-2 flex items-center justify-between border-t border-pink-200 pt-1.5 text-[10px] font-semibold text-pink-600">
              <span>Carta {card.numero}</span>
              <span>Virar ↺</span>
            </div>
          </div>
        </div>
      </div>
    </button>
  );
}

export function BarbieZoomModal({
  profissao,
  totalEtapas,
  onClose,
}: BarbieZoomModalProps) {
  const [usarFallbackMapa, setUsarFallbackMapa] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const metade = Math.ceil(profissao.cards.length / 2);
  const cardsEsquerda =
    profissao.cards.length === 1 ? [] : profissao.cards.slice(0, metade);
  const cardsDireita =
    profissao.cards.length === 1
      ? profissao.cards
      : profissao.cards.slice(metade);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-profissao-titulo"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-pink-950/55 p-4 backdrop-blur-sm">
      <div
        onClick={(event) => event.stopPropagation()}
        className="relative my-auto flex w-full max-w-6xl flex-col items-center gap-6 py-4">
        {/* Área principal: cartas à esquerda + cena com zoom + cartas à direita */}
        <div className="flex w-full flex-col items-center justify-center gap-5 lg:flex-row lg:items-center">
          {cardsEsquerda.length > 0 && (
            <div className="flex flex-wrap justify-center gap-4 lg:flex-col">
              {cardsEsquerda.map((card) => (
                <SakuraCard key={card.numero} card={card} />
              ))}
            </div>
          )}

          <div className="relative aspect-[4/3] w-full max-w-xl overflow-hidden rounded-3xl border-4 border-white/90 bg-[#fdf2f8] shadow-[0_0_45px_rgba(244,114,182,0.55)]">
            {!usarFallbackMapa ? (
              <img
                src={profissao.zoomImagemUrl}
                alt={profissao.nome}
                onError={() => setUsarFallbackMapa(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="relative h-full w-full overflow-hidden bg-[#fdf2f8]">
                <img
                  src={MAPA_TRILHA_SRC}
                  alt={profissao.nome}
                  className="absolute top-1/2 left-1/2 max-w-none select-none"
                  style={{
                    width: "225%",
                    transform: `translate(-${profissao.fallbackCentro.x}%, -${profissao.fallbackCentro.y}%)`,
                  }}
                />
              </div>
            )}
          </div>

          {cardsDireita.length > 0 && (
            <div className="flex flex-wrap justify-center gap-4 lg:flex-col">
              {cardsDireita.map((card) => (
                <SakuraCard key={card.numero} card={card} />
              ))}
            </div>
          )}
        </div>

        {/* Título rosa fora de caixa pesada + botões de saída */}
        <div className="flex flex-col items-center text-center">
          <p className="text-xs font-semibold tracking-wider text-pink-200 uppercase">
            Fase {profissao.id} de {totalEtapas} • {profissao.ano}
          </p>
          <h2
            id="modal-profissao-titulo"
            className="mt-1 text-xl font-bold text-white drop-shadow-[0_0_14px_rgba(236,72,153,0.9)] sm:text-2xl">
            {profissao.nome}
          </h2>
          <p className="text-xs font-medium text-pink-100 sm:text-sm">
            {profissao.local}
          </p>

          <button
            type="button"
            onClick={onClose}
            className="mt-4 cursor-pointer rounded-full border border-pink-200 bg-white/95 px-6 py-2 text-sm font-semibold text-pink-600 shadow-md transition hover:scale-105 hover:bg-pink-50">
            ← Voltar ao Jardim
          </button>
        </div>
      </div>
    </div>
  );
}
