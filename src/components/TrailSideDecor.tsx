const PETALAS = [
  { id: 1, left: "8%", delay: "0s", duration: "11s", size: "w-3 h-2" },
  { id: 2, left: "18%", delay: "2.4s", duration: "13s", size: "w-2.5 h-1.5" },
  { id: 3, left: "26%", delay: "5.2s", duration: "10.5s", size: "w-3 h-2" },
  { id: 4, left: "74%", delay: "1.2s", duration: "12s", size: "w-2.5 h-1.5" },
  { id: 5, left: "84%", delay: "3.8s", duration: "11.5s", size: "w-3 h-2" },
  { id: 6, left: "92%", delay: "6.1s", duration: "13.5s", size: "w-2.5 h-1.5" },
];

export function TrailSideDecor() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none">
      {/* Fundo realista de gramado, céu rosa pastel e circuitos */}
      <img
        src="/cenario/fundo-gramado.jpg"
        alt=""
        className="h-full w-full object-cover object-bottom"
      />

      {/* Árvore de cerejeira grande - esquerda (balançando no vento) */}
      <img
        src="/cenario/cerejeira-esquerda.png"
        alt=""
        className="animate-sakura-wind absolute -bottom-6 -left-16 hidden w-72 drop-shadow-[0_12px_18px_rgba(0,0,0,0.22)] md:block lg:-left-10 lg:w-96 xl:-left-4 xl:w-[440px]"
      />

      {/* Árvore de cerejeira grande - direita (balançando no vento) */}
      <img
        src="/cenario/cerejeira-direita.png"
        alt=""
        style={{ animationDelay: "1.5s" }}
        className="animate-sakura-wind-slow absolute -right-16 -bottom-6 hidden w-72 drop-shadow-[0_12px_18px_rgba(0,0,0,0.22)] md:block lg:-right-10 lg:w-96 xl:-right-4 xl:w-[440px]"
      />

      {/* Pétalas de cerejeira caindo suavemente pelas laterais */}
      {PETALAS.map((petala) => (
        <span
          key={petala.id}
          style={{
            left: petala.left,
            animationDelay: petala.delay,
            animationDuration: petala.duration,
          }}
          className={`animate-petal-fall absolute -top-6 rounded-full bg-gradient-to-br from-pink-200 via-pink-300 to-rose-300 shadow-sm ${petala.size}`}
        />
      ))}
    </div>
  );
}
