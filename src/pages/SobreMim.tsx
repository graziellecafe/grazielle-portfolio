import { useState } from "react";
import { Sparkles, ArrowRight, RotateCw } from "lucide-react";
import { sobreMimData, cartasSakura } from "../data/sobreMim";
import { TrailSideDecor } from "../components/TrailSideDecor";

interface SobreMimProps {
  onIrParaTrilha: () => void;
}

export function SobreMim({ onIrParaTrilha }: SobreMimProps) {
  const [cartasViradas, setCartasViradas] = useState<Record<string, boolean>>(
    {}
  );

  const toggleCarta = (id: string) => {
    setCartasViradas((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-gradient-to-b from-pink-50 via-rose-50/40 to-pink-100/60 pb-20">
      <TrailSideDecor />

      <main className="relative z-10 mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-12">
        {/* HERO: Caixa da Barbie + História */}
        <section className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(280px,380px)_1fr] lg:gap-12">
          {/* Coluna Esquerda: Imagem PNG da Caixa */}
          <div className="flex flex-col items-center">
            <div className="relative flex justify-center">
              <div className="absolute inset-4 rounded-full bg-pink-300/30 blur-3xl" />
              <img
                src={sobreMimData.imagemCaixa}
                alt="Barbie Grazielle — Desenvolvedora de Software + AI Developer"
                className="relative z-10 max-h-[520px] w-auto object-contain drop-shadow-2xl transition-transform duration-500 hover:scale-[1.03] sm:max-h-[580px]"
              />
            </div>

            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {sobreMimData.tagsRapidas.map((tag, idx) => (
                <span
                  key={idx}
                  className="rounded-full border border-pink-200 bg-white/90 px-3 py-1 text-xs font-medium text-pink-700 shadow-sm backdrop-blur-sm">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Coluna Direita: Texto Sobre Mim */}
          <div className="rounded-3xl border border-pink-200/80 bg-white/90 p-6 shadow-xl shadow-pink-200/30 backdrop-blur-md sm:p-8 lg:p-10">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-pink-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-pink-600">
              <Sparkles className="h-3.5 w-3.5" />
              {sobreMimData.badgeTopo}
            </div>

            <h1
              className="text-3xl text-pink-600 sm:text-4xl lg:text-5xl"
              style={{ fontFamily: "'Pacifico', cursive" }}>
              {sobreMimData.titulo}
            </h1>

            <p className="mt-2 text-base font-semibold text-slate-700 sm:text-lg">
              {sobreMimData.subtitulo}
            </p>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-700 sm:text-[15.5px]">
              {sobreMimData.paragrafosIntro.map((texto, idx) => (
                <p key={idx}>{texto}</p>
              ))}
            </div>

            {/* Destaque do Porquê Barbie + Sakura */}
            <div className="mt-6 rounded-2xl border border-pink-200/70 bg-gradient-to-br from-pink-50/90 to-amber-50/60 p-5">
              <h2
                className="mb-3 text-base font-bold text-pink-700 sm:text-lg"
                style={{ fontFamily: "'Cinzel Decorative', serif" }}>
                ✦ {sobreMimData.tituloPorque}
              </h2>
              <div className="space-y-3 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                {sobreMimData.paragrafosPorque.map((texto, idx) => (
                  <p key={idx}>{texto}</p>
                ))}
              </div>
            </div>

            {/* Botão principal levando para a trilha */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onIrParaTrilha}
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-pink-300/50 transition hover:from-pink-600 hover:to-rose-600 active:scale-95 sm:text-base">
                Explorar minha Trilha de Profissões
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </section>

        {/* SEÇÃO 2: Cartas Clow clicáveis */}
        <section className="mt-16">
          <div className="mb-8 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-600">
              ✦ Baralho da Grazi ✦
            </p>
            <h2
              className="mt-1 text-2xl font-bold text-pink-700 sm:text-3xl"
              style={{ fontFamily: "'Cinzel Decorative', serif" }}>
              Minhas Cartas Clow
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Clique em cada carta para virar e descobrir um pouco mais sobre
              mim
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {cartasSakura.map((carta) => {
              const virada = !!cartasViradas[carta.id];
              return (
                <button
                  key={carta.id}
                  type="button"
                  onClick={() => toggleCarta(carta.id)}
                  className="group relative min-h-[270px] w-full cursor-pointer rounded-3xl border-2 border-amber-300/80 bg-gradient-to-b from-amber-50/90 via-white to-pink-50/90 p-5 text-left shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400">
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-amber-300/60 p-4">
                    {!virada ? (
                      <div className="flex h-full flex-col items-center justify-between py-2 text-center">
                        <span className="text-[10px] font-bold tracking-[0.25em] text-amber-600">
                          ✦ {carta.subtitulo} ✦
                        </span>

                        <div className="my-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-pink-200 bg-pink-50 text-3xl shadow-inner transition-transform group-hover:scale-110">
                          {carta.icone}
                        </div>

                        <div>
                          <h3
                            className="text-base font-bold text-pink-700"
                            style={{
                              fontFamily: "'Cinzel Decorative', serif",
                            }}>
                            {carta.titulo}
                          </h3>
                          <p className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                            <RotateCw className="h-3 w-3 text-pink-400" />
                            {carta.frenteTexto}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="flex h-full flex-col justify-between">
                        <div>
                          <div className="mb-2 flex items-center justify-between">
                            <span className="text-lg">{carta.icone}</span>
                            <span className="text-[10px] font-bold uppercase tracking-widest text-amber-600">
                              {carta.subtitulo}
                            </span>
                          </div>
                          <h3 className="mb-3 text-sm font-bold text-pink-700">
                            {carta.versoTitulo}
                          </h3>
                          <ul className="space-y-2 text-xs leading-relaxed text-slate-700">
                            {carta.versoItens.map((item, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <span className="mt-1 text-pink-400">✦</span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <p className="mt-3 text-right text-[11px] font-medium text-pink-500">
                          Toque para voltar ↺
                        </p>
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* SEÇÃO 3: Especificações da Caixa */}
        <section className="mt-14 rounded-3xl border border-pink-200/80 bg-white/85 p-6 shadow-md backdrop-blur-md sm:p-8">
          <p className="mb-4 text-center text-xs font-bold uppercase tracking-[0.2em] text-pink-500">
            Verso da Caixa • Especificações da Boneca
          </p>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {sobreMimData.especificacoesCaixa.map((spec, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-pink-100 bg-pink-50/50 p-4 text-center">
                <p className="text-xs font-bold uppercase tracking-wider text-pink-600">
                  {spec.label}
                </p>
                <p className="mt-1.5 text-sm text-slate-700">{spec.valor}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
