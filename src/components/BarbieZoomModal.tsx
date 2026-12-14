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

interface SakuraCardProps {
  card: CardSakura;
  side: "left" | "right";
  defaultLogoUrl?: string;
  defaultLogoAlt?: string;
}

function SakuraCard({
  card,
  side,
  defaultLogoUrl,
  defaultLogoAlt,
}: SakuraCardProps) {
  const [flipped, setFlipped] = useState(false);
  const [flipCount, setFlipCount] = useState(0);
  const [logoErro, setLogoErro] = useState(false);

  const logoUrl = card.logoUrl ?? defaultLogoUrl;
  const logoAlt = card.logoAlt ?? defaultLogoAlt ?? card.titulo;

  const handleFlip = () => {
    setFlipped((prev) => !prev);
    setFlipCount((prev) => prev + 1);
  };

  const gradientId = `sakuraPinkGlow-${card.numero}-${side}`;
  const orbitGradientId = `cardOrbitGrad-${card.numero}-${side}`;
  const isLeft = side === "left";

  // Leque com 2 sombras atrás da carta principal (total de 3 camadas visíveis)
  const backCard1Class = isLeft
    ? "-translate-x-5 translate-y-1.5 -rotate-[9deg] group-hover:-translate-x-7 group-hover:-rotate-[12deg]"
    : "translate-x-5 translate-y-1.5 rotate-[9deg] group-hover:translate-x-7 group-hover:rotate-[12deg]";

  const backCard2Class = isLeft
    ? "-translate-x-9 translate-y-3 -rotate-[16deg] group-hover:-translate-x-12 group-hover:-rotate-[20deg]"
    : "translate-x-9 translate-y-3 rotate-[16deg] group-hover:translate-x-12 group-hover:rotate-[20deg]";

  const mainTiltClass = flipped
    ? "rotate-0"
    : isLeft
      ? "lg:-rotate-3 group-hover:rotate-0"
      : "lg:rotate-3 group-hover:rotate-0";

  return (
    <div className="group relative flex items-center justify-center px-6 py-2">
      {/* 3ª camada (sombra mais distante atrás, formando leque de 3 cartas) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute h-72 w-48 rounded-2xl border border-pink-300/60 bg-[length:100%_100%] bg-center bg-no-repeat opacity-40 shadow-[0_6px_20px_rgba(236,72,153,0.22)] transition-all duration-500 sm:h-80 sm:w-52 ${backCard2Class}`}
        style={{ backgroundImage: "url('/cards/card-verso.png')" }}
      />

      {/* 2ª camada (sombra intermediária atrás) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute h-72 w-48 rounded-2xl border border-pink-300/80 bg-[length:100%_100%] bg-center bg-no-repeat opacity-70 shadow-[0_8px_24px_rgba(236,72,153,0.3)] transition-all duration-500 sm:h-80 sm:w-52 ${backCard1Class}`}
        style={{ backgroundImage: "url('/cards/card-verso.png')" }}
      />

      {/* Linhas finas de luz rosa claro circulando o contorno retangular do card + brilhinhos */}
      <svg
        aria-hidden="true"
        viewBox="0 0 220 340"
        className={`pointer-events-none absolute z-30 h-[19rem] w-[13rem] overflow-visible transition-transform duration-500 sm:h-[21rem] sm:w-[14rem] ${mainTiltClass}`}
        fill="none">
        <defs>
          <linearGradient
            id={orbitGradientId}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#fbcfe8" stopOpacity="1" />
            <stop offset="100%" stopColor="#f9a8d4" stopOpacity="0.9" />
          </linearGradient>
        </defs>

        {/* Contorno rosa bem delicado ao redor do card */}
        <rect
          x="8"
          y="8"
          width="204"
          height="324"
          rx="20"
          stroke="#fbcfe8"
          strokeWidth="1"
          strokeOpacity="0.45"
        />

        {/* Flash fino girando ao redor da borda do card */}
        <rect
          x="8"
          y="8"
          width="204"
          height="324"
          rx="20"
          pathLength={100}
          stroke={`url(#${orbitGradientId})`}
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeDasharray="24 76"
          className="animate-card-orbit"
          style={{
            filter: "drop-shadow(0 0 6px rgba(249, 168, 212, 0.95))",
          }}
        />

        {/* Estrelinhas branco/transparentes suaves próximas ao card */}
        <path
          d={
            isLeft
              ? "M-6 58 L-4 64 L2 66 L-4 68 L-6 74 L-8 68 L-14 66 L-8 64 Z"
              : "M226 52 L228.5 59 L235.5 61.5 L228.5 64 L226 71 L223.5 64 L216.5 61.5 L223.5 59 Z"
          }
          fill="#ffffff"
          fillOpacity="0.85"
          className="animate-sparkle"
          style={{
            filter: "drop-shadow(0 0 5px rgba(255, 255, 255, 0.9))",
          }}
        />
        <path
          d={
            isLeft
              ? "M14 334 L15.8 339 L20.8 340.8 L15.8 342.6 L14 347.6 L12.2 342.6 L7.2 340.8 L12.2 339 Z"
              : "M204 332 L206 338 L212 340 L206 342 L204 348 L202 342 L196 340 L202 338 Z"
          }
          fill="#ffffff"
          fillOpacity="0.7"
          className="animate-sparkle"
          style={{
            animationDelay: "1.2s",
            filter: "drop-shadow(0 0 5px rgba(251, 207, 232, 0.9))",
          }}
        />
      </svg>

      {/* Flash mais intenso disparado ao clicar para virar o card */}
      {flipCount > 0 && (
        <div
          key={flipCount}
          aria-hidden="true"
          className="pointer-events-none absolute -inset-4 z-30 flex items-center justify-center">
          <div className="animate-sakura-burst absolute inset-2 rounded-[1.75rem] border border-pink-200/95 shadow-[0_0_20px_rgba(249,168,212,0.9)]" />

          <svg
            viewBox="0 0 220 340"
            className="h-full w-full overflow-visible"
            fill="none">
            <rect
              x="12"
              y="12"
              width="196"
              height="316"
              rx="22"
              stroke={`url(#${gradientId})`}
              strokeWidth="2.8"
              strokeLinecap="round"
              className="animate-sakura-line"
              style={{
                filter: "drop-shadow(0 0 10px rgba(244, 114, 182, 0.95))",
              }}
            />
            <defs>
              <linearGradient
                id={gradientId}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="50%" stopColor="#fbcfe8" />
                <stop offset="100%" stopColor="#f472b6" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      )}

      {/* Carta principal (1ª camada clicável) */}
      <button
        type="button"
        onClick={handleFlip}
        aria-label={`${flipped ? "Mostrar verso" : "Virar carta"}: ${card.titulo}`}
        className={`perspective-1000 relative z-20 h-72 w-48 shrink-0 cursor-pointer text-left transition-transform duration-500 focus:outline-none sm:h-80 sm:w-52 ${mainTiltClass}`}>
        <div
          className={`preserve-3d relative h-full w-full transition-transform duration-700 ease-out ${
            flipped ? "rotate-y-180" : "group-hover:-translate-y-1"
          }`}>
          {/* VERSO DA CARTA (estado inicial) */}
          <div
            className="backface-hidden absolute inset-0 flex flex-col items-center justify-between overflow-hidden rounded-2xl border-2 border-pink-300 bg-gradient-to-b from-pink-100 via-rose-50 to-amber-50 bg-[length:100%_100%] bg-center bg-no-repeat p-4 text-center shadow-[0_10px_28px_rgba(236,72,153,0.32)] transition-shadow group-hover:shadow-[0_0_28px_rgba(244,114,182,0.7)]"
            style={{ backgroundImage: "url('/cards/card-verso.png')" }}>
            <span className="rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-pink-600 uppercase shadow-sm">
              ✦ Clique para virar
            </span>

            <div className="rounded-xl bg-white/90 px-3 py-2.5 shadow-sm backdrop-blur-[2px]">
              <h4 className="text-sm leading-tight font-bold text-pink-700">
                {card.titulo}
              </h4>
              <p className="mt-1 text-[11px] font-medium text-rose-500">
                {card.subtitulo}
              </p>
            </div>

            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-amber-400 bg-white/95 text-xs font-bold text-pink-600 shadow-sm">
              {card.numero}
            </span>
          </div>

          {/* FRENTE DA CARTA (parte escrita revelada ao clicar) */}
          <div
            className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border-2 border-amber-300 bg-gradient-to-b from-white via-pink-50 to-amber-50 bg-[length:100%_100%] bg-center bg-no-repeat p-4 shadow-[0_10px_32px_rgba(244,114,182,0.48)]"
            style={{ backgroundImage: "url('/cards/card-frente.png')" }}>
            <div className="flex h-full min-h-0 flex-col justify-between rounded-xl bg-white/92 p-3 backdrop-blur-[2px]">
              <div className="min-h-0 flex-1 overflow-y-auto pr-0.5">
                {/* Logo opcional (da profissão ou específica do card, em public/logos/) */}
                {logoUrl && !logoErro && (
                  <div className="mb-2 flex shrink-0 items-center justify-center border-b border-pink-100 pb-1.5">
                    <img
                      src={logoUrl}
                      alt={logoAlt}
                      draggable={false}
                      onError={() => setLogoErro(true)}
                      className="h-9 w-auto max-w-[130px] object-contain mix-blend-multiply select-none"
                    />
                  </div>
                )}

                <p className="text-[10px] font-semibold tracking-wider text-pink-500 uppercase">
                  {card.subtitulo}
                </p>
                <h4 className="mt-0.5 text-sm leading-snug font-bold text-zinc-800">
                  {card.titulo}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-700">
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

              <div className="mt-2 flex shrink-0 items-center justify-between border-t border-pink-200 pt-1.5 text-[10px] font-semibold text-pink-600">
                <span>Carta {card.numero}</span>
                <span>Virar ↺</span>
              </div>
            </div>
          </div>
        </div>
      </button>
    </div>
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
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-pink-950/30 p-4 backdrop-blur-[4px] transition-all duration-300">
      <div
        onClick={(event) => event.stopPropagation()}
        className="relative my-auto flex w-full max-w-6xl flex-col items-center gap-4 py-2">
        {/* Layout: Cartas à esquerda + Barbie central com círculo rosa claro + Cartas à direita */}
        <div className="relative flex w-full flex-col items-center justify-center gap-6 lg:flex-row lg:items-center lg:gap-4">
          {cardsEsquerda.length > 0 && (
            <div className="relative z-10 flex flex-wrap justify-center gap-4 lg:flex-col">
              {cardsEsquerda.map((card) => (
                <SakuraCard
                  key={card.numero}
                  card={card}
                  side="left"
                  defaultLogoUrl={profissao.logoUrl}
                  defaultLogoAlt={profissao.logoAlt}
                />
              ))}
            </div>
          )}

          {/* Barbie central com círculo fino rosa claro + estrelinhas branco/transparentes */}
          <div className="animate-barbie-zoom relative z-10 flex items-center justify-center px-4 py-2">
            <svg
              aria-hidden="true"
              viewBox="0 0 420 420"
              className="pointer-events-none absolute h-[320px] w-[320px] overflow-visible sm:h-[430px] sm:w-[430px]"
              fill="none">
              <defs>
                <linearGradient
                  id="barbieThinRing"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                  <stop offset="50%" stopColor="#fbcfe8" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#f9a8d4" stopOpacity="0.88" />
                </linearGradient>
                <filter
                  id="barbieRingAura"
                  x="-30%"
                  y="-30%"
                  width="160%"
                  height="160%">
                  <feGaussianBlur stdDeviation="6" />
                </filter>
                <filter
                  id="barbieRingGlow"
                  x="-25%"
                  y="-25%"
                  width="150%"
                  height="150%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Aura luminosa suave apenas na linha do círculo (centro 100% vazado) */}
              <circle
                cx="210"
                cy="210"
                r="176"
                stroke="#f9a8d4"
                strokeWidth="7"
                strokeOpacity="0.5"
                filter="url(#barbieRingAura)"
              />

              {/* Círculo rosa claro fino e brilhante */}
              <circle
                cx="210"
                cy="210"
                r="176"
                stroke="url(#barbieThinRing)"
                strokeWidth="2.2"
                strokeOpacity="0.92"
                filter="url(#barbieRingGlow)"
              />

              {/* Flash branco-rosa deslizando suavemente pelo círculo */}
              <circle
                cx="210"
                cy="210"
                r="176"
                pathLength={100}
                stroke="#ffffff"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeDasharray="20 80"
                strokeOpacity="0.9"
                className="animate-pink-flash"
                filter="url(#barbieRingGlow)"
              />

              {/* Estrelinhas branco/transparentes ao redor do círculo */}
              <path
                d="M356 116 L359 124 L367 127 L359 130 L356 138 L353 130 L345 127 L353 124 Z"
                fill="#ffffff"
                fillOpacity="0.85"
                className="animate-sparkle"
                filter="url(#barbieRingGlow)"
              />
              <path
                d="M74 96 L76.2 102 L82.2 104.2 L76.2 106.4 L74 112.4 L71.8 106.4 L65.8 104.2 L71.8 102 Z"
                fill="#ffffff"
                fillOpacity="0.7"
                className="animate-sparkle"
                style={{ animationDelay: "0.7s" }}
                filter="url(#barbieRingGlow)"
              />
              <path
                d="M54 274 L56.5 281 L63.5 283.5 L56.5 286 L54 293 L51.5 286 L44.5 283.5 L51.5 281 Z"
                fill="#ffffff"
                fillOpacity="0.8"
                className="animate-sparkle"
                style={{ animationDelay: "1.3s" }}
                filter="url(#barbieRingGlow)"
              />
              <path
                d="M366 296 L368 301.5 L373.5 303.5 L368 305.5 L366 311 L364 305.5 L358.5 303.5 L364 301.5 Z"
                fill="#ffffff"
                fillOpacity="0.65"
                className="animate-sparkle"
                style={{ animationDelay: "1.9s" }}
                filter="url(#barbieRingGlow)"
              />

              {/* Pontinhos luminosos sutis */}
              <circle
                cx="104"
                cy="62"
                r="2.2"
                fill="#ffffff"
                fillOpacity="0.7"
                className="animate-sparkle"
                style={{ animationDelay: "0.4s" }}
              />
              <circle
                cx="332"
                cy="74"
                r="1.8"
                fill="#ffffff"
                fillOpacity="0.65"
                className="animate-sparkle"
                style={{ animationDelay: "1.6s" }}
              />
              <circle
                cx="374"
                cy="214"
                r="2"
                fill="#fbcfe8"
                fillOpacity="0.75"
                className="animate-sparkle"
                style={{ animationDelay: "1.1s" }}
              />
            </svg>

            {!usarFallbackMapa ? (
              <img
                src={profissao.zoomImagemUrl}
                alt={profissao.nome}
                draggable={false}
                onError={() => setUsarFallbackMapa(true)}
                className="relative z-10 h-[44vh] max-h-[460px] w-auto object-contain select-none drop-shadow-[0_14px_24px_rgba(0,0,0,0.28)] sm:h-[52vh]"
              />
            ) : (
              /* Fallback circular suave apenas para etapas que ainda não têm PNG recortado */
              <div className="relative z-10 h-72 w-72 overflow-hidden rounded-full border-2 border-pink-200/90 bg-[#fdf2f8] shadow-[0_0_30px_rgba(244,114,182,0.55)] sm:h-[350px] sm:w-[350px]">
                <img
                  src={MAPA_TRILHA_SRC}
                  alt={profissao.nome}
                  className="absolute top-1/2 left-1/2 max-w-none select-none"
                  style={{
                    width: "260%",
                    transform: `translate(-${profissao.fallbackCentro.x}%, -${profissao.fallbackCentro.y}%)`,
                  }}
                />
              </div>
            )}
          </div>

          {cardsDireita.length > 0 && (
            <div className="relative z-10 flex flex-wrap justify-center gap-4 lg:flex-col">
              {cardsDireita.map((card) => (
                <SakuraCard
                  key={card.numero}
                  card={card}
                  side="right"
                  defaultLogoUrl={profissao.logoUrl}
                  defaultLogoAlt={profissao.logoAlt}
                />
              ))}
            </div>
          )}
        </div>

        {/* Painel inferior translúcido */}
        <div className="relative z-20 flex w-full max-w-xl flex-col items-center rounded-2xl border border-white/60 bg-white/80 px-6 py-4 text-center shadow-lg backdrop-blur-md">
          <p className="text-[10px] font-bold tracking-wider text-pink-500 uppercase">
            Fase {profissao.id} de {totalEtapas} • {profissao.ano}
          </p>
          <h2
            id="modal-profissao-titulo"
            className="mt-1 text-lg font-bold text-zinc-800 sm:text-xl">
            {profissao.nome}
          </h2>
          <p className="text-xs font-medium text-zinc-500">{profissao.local}</p>

          <div className="mt-3.5 flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-full border border-zinc-200 bg-white px-5 py-1.5 text-xs font-semibold text-zinc-600 shadow-sm transition hover:scale-105 hover:bg-zinc-50">
              Fechar Detalhes ✕
            </button>
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-full border border-pink-200 bg-pink-500 px-5 py-1.5 text-xs font-semibold text-white shadow-md transition hover:scale-105 hover:bg-pink-600">
              Voltar ao Jardim ←
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
