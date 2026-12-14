import { useEffect, useState } from "react";
import type { CardProfissao, ProfissaoBarbie } from "../data/profissoes";

interface BarbieZoomModalProps {
  profissao: ProfissaoBarbie;
  totalFases: number;
  onClose: () => void;
}

const CARD_VERSO_URL = "/cards/card-verso.png";
const CARD_FRENTE_URL = "/cards/card-frente.png";

function getDesktopCardPosition(
  index: number,
  total: number,
  isFlipped: boolean
): string {
  if (total === 1) {
    return isFlipped
      ? "right-[5%] top-[47%] z-30 w-[23%] -translate-y-1/2 rotate-0 scale-105"
      : "right-[5%] top-[47%] z-20 w-[22%] -translate-y-1/2 rotate-6 hover:scale-105";
  }

  if (total === 2) {
    if (index === 0) {
      return isFlipped
        ? "left-[3.5%] top-[47%] z-30 w-[23%] -translate-y-1/2 rotate-0 scale-105"
        : "left-[3.5%] top-[47%] z-20 w-[22%] -translate-y-1/2 -rotate-6 hover:scale-105";
    }
    return isFlipped
      ? "right-[3.5%] top-[47%] z-30 w-[23%] -translate-y-1/2 rotate-0 scale-105"
      : "right-[3.5%] top-[47%] z-20 w-[22%] -translate-y-1/2 rotate-6 hover:scale-105";
  }

  if (index === 0) {
    return isFlipped
      ? "left-[2.5%] top-[47%] z-30 w-[20%] -translate-y-1/2 rotate-0 scale-105"
      : "left-[2.5%] top-[47%] z-20 w-[19.5%] -translate-y-1/2 -rotate-6 hover:scale-105";
  }

  if (index === 1) {
    return isFlipped
      ? "right-[13.5%] top-[44%] z-30 w-[20%] -translate-y-1/2 rotate-0 scale-105"
      : "right-[13.5%] top-[44%] z-20 w-[19.5%] -translate-y-1/2 rotate-2 hover:scale-105";
  }

  return isFlipped
    ? "right-[2%] top-[52%] z-30 w-[20%] -translate-y-1/2 rotate-0 scale-105"
    : "right-[2%] top-[52%] z-20 w-[19.5%] -translate-y-1/2 rotate-[7deg] hover:scale-105";
}

interface SakuraCardProps {
  card: CardProfissao;
  index: number;
  isFlipped: boolean;
  onToggle: () => void;
  className?: string;
}

function SakuraCard({
  card,
  index,
  isFlipped,
  onToggle,
  className = "",
}: SakuraCardProps) {
  const numero = card.badge || String(index + 1).padStart(2, "0");

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={isFlipped}
      aria-label={`Carta ${numero}: ${card.titulo}. Clique para ${
        isFlipped ? "virar de costas" : "revelar detalhes"
      }`}
      className={`perspective-1200 aspect-[2/3] cursor-pointer bg-transparent p-0 text-left transition-all duration-500 ease-out focus:outline-none ${className}`}>
      <div
        className={`preserve-3d relative h-full w-full transition-transform duration-700 ease-in-out ${
          isFlipped ? "rotate-y-0" : "rotate-y-180"
        }`}>
        {/* VERSO DA CARTA (arte com sol central + número no semicírculo inferior) */}
        <div className="backface-hidden rotate-y-180 absolute inset-0 overflow-hidden rounded-[5.5%] shadow-[0_12px_26px_rgba(131,56,74,0.28)] transition-shadow duration-300 hover:shadow-[0_0_26px_6px_rgba(244,114,182,0.75)]">
          <img
            src={CARD_VERSO_URL}
            alt=""
            draggable={false}
            className="h-full w-full object-fill select-none"
          />
          <span className="pointer-events-none absolute bottom-[2.6%] left-1/2 -translate-x-1/2 text-[clamp(10px,1.25vw,16px)] leading-none font-bold tracking-wide text-[#7c3448]">
            {numero}
          </span>
        </div>

        {/* FRENTE DA CARTA (moldura com miolo claro + brilho rosa + textos do código) */}
        <div
          className={`backface-hidden rotate-y-0 absolute inset-0 overflow-hidden rounded-[5.5%] ${
            isFlipped
              ? "animate-card-pink-glow"
              : "shadow-[0_12px_26px_rgba(131,56,74,0.25)]"
          }`}>
          <img
            src={CARD_FRENTE_URL}
            alt=""
            draggable={false}
            className="h-full w-full object-fill select-none"
          />

          {/* Feixe de brilho diagonal ativado a cada abertura */}
          {isFlipped && (
            <div className="animate-card-shimmer pointer-events-none absolute inset-y-0 left-0 z-20 w-1/2 bg-gradient-to-r from-transparent via-pink-200/85 to-transparent" />
          )}

          {/* Área de texto alinhada ao miolo claro da moldura */}
          <div className="absolute inset-x-[17%] top-[13.5%] bottom-[13%] z-10 flex flex-col items-center justify-center overflow-y-auto px-1 text-center">
            <h3 className="text-[clamp(10px,1.08vw,14px)] leading-tight font-bold text-[#6e2d3f]">
              {card.titulo}
            </h3>
            <p className="mt-1 text-[clamp(8.5px,0.82vw,11px)] leading-snug font-semibold text-pink-600">
              {card.subtitulo}
            </p>
            <div className="my-1.5 h-px w-10 shrink-0 bg-amber-300/80" />
            <p className="text-[clamp(8.5px,0.82vw,11px)] leading-relaxed text-zinc-700">
              {card.descricao}
            </p>
          </div>

          <span className="pointer-events-none absolute bottom-[2.6%] left-1/2 z-10 -translate-x-1/2 text-[clamp(10px,1.25vw,16px)] leading-none font-bold tracking-wide text-[#7c3448]">
            {numero}
          </span>
        </div>
      </div>
    </button>
  );
}

export function BarbieZoomModal({
  profissao,
  totalFases,
  onClose,
}: BarbieZoomModalProps) {
  const [flippedIds, setFlippedIds] = useState<number[]>([]);
  const [isGreeting, setIsGreeting] = useState(false);

  const cenaAmpliadaUrl = profissao.imagemZoomUrl ?? profissao.imagemUrl;
  const allFlipped =
    profissao.cards.length > 0 && flippedIds.length === profissao.cards.length;

  // Reseta cartas viradas se trocar de profissão
  useEffect(() => {
    setFlippedIds([]);
  }, [profissao.id]);

  // Fecha com a tecla ESC
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const triggerIndiaGreeting = () => {
    if (!profissao.isNamasteIndia) return;
    setIsGreeting(false);
    requestAnimationFrame(() => setIsGreeting(true));
  };

  const handleToggleCard = (cardId: number) => {
    triggerIndiaGreeting();
    setFlippedIds((prev) =>
      prev.includes(cardId)
        ? prev.filter((id) => id !== cardId)
        : [...prev, cardId]
    );
  };

  const handleToggleAll = () => {
    triggerIndiaGreeting();
    setFlippedIds(allFlipped ? [] : profissao.cards.map((card) => card.id));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={profissao.nome}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#fdf2f8]/95 p-2 backdrop-blur-xs sm:p-4"
      onClick={onClose}>
      {/* Palco Desktop / Tablet (md+): zoom direto 16:9 sem caixa modal */}
      <div
        className="animate-scene-zoom relative hidden aspect-video w-full max-w-6xl overflow-hidden rounded-3xl bg-[#fdf2f8] shadow-[0_20px_60px_rgba(190,24,93,0.14)] md:block"
        onClick={(event) => event.stopPropagation()}>
        <img
          src={cenaAmpliadaUrl}
          alt={profissao.nome}
          onAnimationEnd={() => setIsGreeting(false)}
          className={`absolute inset-0 z-0 h-full w-full object-cover select-none ${
            isGreeting ? "animate-namaste-greeting" : ""
          }`}
        />

        {/* Cartas clicáveis posicionadas nas laterais da Barbie */}
        {profissao.cards.map((card, index) => {
          const isFlipped = flippedIds.includes(card.id);
          return (
            <SakuraCard
              key={card.id}
              card={card}
              index={index}
              isFlipped={isFlipped}
              onToggle={() => handleToggleCard(card.id)}
              className={`absolute ${getDesktopCardPosition(
                index,
                profissao.cards.length,
                isFlipped
              )}`}
            />
          );
        })}

        {/* Barra discreta flutuante na base */}
        <div className="absolute bottom-3 left-1/2 z-40 flex max-w-[92%] -translate-x-1/2 items-center gap-3 rounded-full border border-pink-200/90 bg-white/88 px-4 py-1.5 shadow-md backdrop-blur-xs">
          <span className="truncate text-xs font-bold text-[#6e2d3f] lg:text-sm">
            {profissao.id}/{totalFases} • {profissao.nome} ({profissao.ano})
          </span>
          <button
            type="button"
            onClick={handleToggleAll}
            className="shrink-0 cursor-pointer rounded-full bg-pink-100 px-3 py-1 text-[11px] font-semibold text-pink-700 transition hover:bg-pink-200">
            {allFlipped ? "Fechar todas ↺" : "Virar todas ✦"}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 cursor-pointer rounded-full bg-pink-500 px-3.5 py-1 text-[11px] font-semibold text-white transition hover:bg-pink-600">
            Voltar ←
          </button>
        </div>
      </div>

      {/* Versão Mobile (< md): imagem em zoom no topo + cartas 3D clicáveis abaixo */}
      <div
        className="animate-scene-zoom my-auto flex w-full max-w-md flex-col items-center gap-4 py-4 md:hidden"
        onClick={(event) => event.stopPropagation()}>
        <div className="w-full overflow-hidden rounded-2xl bg-[#fdf2f8] shadow-md">
          <img
            src={cenaAmpliadaUrl}
            alt={profissao.nome}
            onAnimationEnd={() => setIsGreeting(false)}
            className={`block aspect-video w-full object-cover ${
              isGreeting ? "animate-namaste-greeting" : ""
            }`}
          />
        </div>

        <div className="text-center">
          <span className="text-xs font-semibold text-pink-600">
            Fase {profissao.id} de {totalFases} • {profissao.ano}
          </span>
          <h2 className="text-lg font-bold text-[#6e2d3f]">{profissao.nome}</h2>
          <p className="text-xs text-zinc-500">
            Toque em cada carta para virar
          </p>
        </div>

        <div className="grid w-full grid-cols-2 gap-3 px-1">
          {profissao.cards.map((card, index) => (
            <SakuraCard
              key={card.id}
              card={card}
              index={index}
              isFlipped={flippedIds.includes(card.id)}
              onToggle={() => handleToggleCard(card.id)}
              className="w-full"
            />
          ))}
        </div>

        <div className="flex items-center gap-2 pt-1">
          <button
            type="button"
            onClick={handleToggleAll}
            className="cursor-pointer rounded-full bg-pink-100 px-4 py-2 text-xs font-semibold text-pink-700">
            {allFlipped ? "Fechar todas ↺" : "Virar todas ✦"}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-full bg-pink-500 px-4 py-2 text-xs font-semibold text-white">
            Voltar ao Jardim ←
          </button>
        </div>
      </div>
    </div>
  );
}
