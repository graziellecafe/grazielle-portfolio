import { useState, type FormEvent } from "react";
import {
  Sparkles,
  Mail,
  Copy,
  Check,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { FaLinkedin, FaGithub, FaWhatsapp } from "react-icons/fa";
import { TrailSideDecor } from "../components/TrailSideDecor";

// ⬇️ TROQUE AQUI PELOS SEUS DADOS REAIS
const MEU_EMAIL = "graziellecafe@gmail.com";
const MEU_LINKEDIN = "https://www.linkedin.com/in/graziellecafe";
const MEU_GITHUB = "https://github.com/graziellecafe";
const MEU_WHATSAPP = "https://wa.me/5531994978767"; // 55 + DDD + número

export function Contatos() {
  const [copiado, setCopiado] = useState(false);

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  const handleCopiarEmail = async () => {
    try {
      await navigator.clipboard.writeText(MEU_EMAIL);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2500);
    } catch {
      window.location.href = `mailto:${MEU_EMAIL}`;
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(MEU_EMAIL)}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: nome,
            email: email,
            message: mensagem,
            _subject: `Nova mensagem do Portfólio — ${nome}`,
            _template: "table",
          }),
        }
      );

      if (response.ok) {
        setStatus("success");
        setNome("");
        setEmail("");
        setMensagem("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-72px)] w-full overflow-x-clip bg-[#fdf2f8] text-zinc-800">
      <TrailSideDecor />

      {/* Caixinha transparente abaixo da Navbar */}
      <header className="relative z-20 mx-auto max-w-4xl px-4 pt-6 pb-2 text-center sm:pt-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-pink-200/80 bg-white/85 px-4 py-1.5 text-xs font-medium text-pink-600 shadow-sm backdrop-blur-md sm:text-sm">
          <Sparkles className="h-3.5 w-3.5 text-pink-500" />
          <span>Vamos conversar e criar algo incrível</span>
          <Sparkles className="h-3.5 w-3.5 text-pink-500" />
        </div>
      </header>

      {/* Duas Cartas Sakura lado a lado */}
      <main className="relative z-20 mx-auto max-w-5xl px-4 pt-6 pb-20">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* CARTA 1: Canais Diretos */}
          <div className="relative lg:col-span-5">
            <div className="pointer-events-none absolute -inset-2 -z-10 animate-pulse rounded-[2rem] bg-gradient-to-tr from-pink-400/35 via-amber-200/45 to-pink-500/35 blur-xl" />

            <div className="h-full rounded-[1.75rem] border-2 border-amber-300/90 bg-gradient-to-b from-amber-50 via-[#fff7fb] to-pink-100/90 p-2 shadow-[0_20px_50px_rgba(236,72,153,0.2)]">
              <div className="flex h-full flex-col justify-between rounded-[1.35rem] border border-amber-300/80 bg-white/95 px-6 py-7">
                <div>
                  <div className="mb-2 flex items-center justify-center gap-2 text-amber-400">
                    <span className="h-[1px] w-8 bg-gradient-to-r from-transparent to-amber-300" />
                    <Sparkles className="h-4 w-4 text-amber-400" />
                    <span className="h-[1px] w-8 bg-gradient-to-l from-transparent to-amber-300" />
                  </div>

                  <h1 className="text-center text-2xl font-bold text-rose-950">
                    Canais Diretos
                  </h1>
                  <p className="mt-1 text-center text-xs text-zinc-500 sm:text-sm">
                    Escolha por onde prefere falar comigo
                  </p>

                  {/* Botões de contato */}
                  <div className="mt-6 flex flex-col gap-3">
                    <a
                      href={MEU_LINKEDIN}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2.5 rounded-full border border-pink-200 bg-gradient-to-r from-pink-50 via-white to-pink-50 px-5 py-3 text-sm font-semibold text-rose-950 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-pink-400 hover:shadow-md">
                      <FaLinkedin className="h-5 w-5 text-pink-600" />
                      LinkedIn
                    </a>

                    <a
                      href={MEU_GITHUB}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2.5 rounded-full border border-pink-200 bg-gradient-to-r from-pink-50 via-white to-pink-50 px-5 py-3 text-sm font-semibold text-rose-950 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-pink-400 hover:shadow-md">
                      <FaGithub className="h-5 w-5 text-pink-600" />
                      GitHub
                    </a>

                    <a
                      href={MEU_WHATSAPP}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2.5 rounded-full border border-pink-200 bg-gradient-to-r from-pink-50 via-white to-pink-50 px-5 py-3 text-sm font-semibold text-rose-950 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-pink-400 hover:shadow-md">
                      <FaWhatsapp className="h-5 w-5 text-pink-600" />
                      WhatsApp
                    </a>

                    <button
                      type="button"
                      onClick={handleCopiarEmail}
                      className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-pink-200 bg-gradient-to-r from-pink-50 via-white to-pink-50 px-5 py-3 text-rose-950 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-pink-400 hover:shadow-md active:scale-98">
                      <span className="flex items-center gap-2 text-sm font-semibold">
                        {copiado ? (
                          <>
                            <Check className="h-4 w-4 text-emerald-600" />
                            <span className="text-emerald-700">
                              E-mail copiado!
                            </span>
                          </>
                        ) : (
                          <>
                            <Mail className="h-4 w-4 text-pink-600" />
                            <span>Copiar E-mail</span>
                            <Copy className="h-3.5 w-3.5 text-pink-400" />
                          </>
                        )}
                      </span>
                      <span className="mt-0.5 text-xs text-zinc-500">
                        {MEU_EMAIL}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Selo de localização */}
                <div className="mt-6 flex justify-center">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/80 bg-amber-50/80 px-4 py-1.5 text-xs font-semibold text-amber-900">
                    <MapPin className="h-3.5 w-3.5 text-amber-600" />
                    Nova Lima / BH • Remoto
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* CARTA 2: Formulário Envie uma Mensagem */}
          <div className="relative lg:col-span-7">
            <div className="pointer-events-none absolute -inset-2 -z-10 animate-pulse rounded-[2rem] bg-gradient-to-tr from-pink-400/35 via-amber-200/45 to-pink-500/35 blur-xl" />

            <div className="h-full rounded-[1.75rem] border-2 border-amber-300/90 bg-gradient-to-b from-amber-50 via-[#fff7fb] to-pink-100/90 p-2 shadow-[0_20px_50px_rgba(236,72,153,0.2)]">
              <div className="flex h-full flex-col justify-between rounded-[1.35rem] border border-amber-300/80 bg-white/95 px-6 py-7 sm:px-8">
                <div>
                  <div className="mb-2 flex items-center justify-center gap-2 text-amber-400">
                    <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-amber-300" />
                    <Sparkles className="h-4 w-4 text-amber-400" />
                    <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-amber-300" />
                  </div>

                  <h2 className="text-center text-2xl font-bold text-rose-950">
                    Envie uma Mensagem
                  </h2>
                  <p className="mt-1 text-center text-xs text-zinc-500 sm:text-sm">
                    Preencha os campos abaixo que ela chega direto no meu e-mail
                  </p>

                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div>
                      <label
                        htmlFor="contato-nome"
                        className="mb-1.5 block text-xs font-semibold text-rose-950 sm:text-sm">
                        Seu Nome
                      </label>
                      <input
                        id="contato-nome"
                        type="text"
                        required
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        placeholder="Digite seu nome..."
                        className="w-full rounded-xl border border-pink-200 bg-white px-4 py-2.5 text-sm text-zinc-800 outline-none transition focus:border-pink-400 focus:ring-2 focus:ring-pink-200"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contato-email"
                        className="mb-1.5 block text-xs font-semibold text-rose-950 sm:text-sm">
                        Seu E-mail
                      </label>
                      <input
                        id="contato-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="seu.email@exemplo.com"
                        className="w-full rounded-xl border border-pink-200 bg-white px-4 py-2.5 text-sm text-zinc-800 outline-none transition focus:border-pink-400 focus:ring-2 focus:ring-pink-200"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contato-mensagem"
                        className="mb-1.5 block text-xs font-semibold text-rose-950 sm:text-sm">
                        Sua Mensagem
                      </label>
                      <textarea
                        id="contato-mensagem"
                        rows={4}
                        required
                        value={mensagem}
                        onChange={(e) => setMensagem(e.target.value)}
                        placeholder="Escreva sua mensagem aqui..."
                        className="w-full resize-none rounded-xl border border-pink-200 bg-white px-4 py-2.5 text-sm text-zinc-800 outline-none transition focus:border-pink-400 focus:ring-2 focus:ring-pink-200"
                      />
                    </div>

                    {status === "success" && (
                      <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-700 sm:text-sm">
                        <CheckCircle2 className="h-4 w-4 shrink-0" />
                        <span>
                          Mensagem enviada com sucesso! Obrigada pelo contato 🌸
                        </span>
                      </div>
                    )}

                    {status === "error" && (
                      <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700 sm:text-sm">
                        <AlertCircle className="h-4 w-4 shrink-0" />
                        <span>
                          Ops! Não consegui enviar agora. Tente novamente ou use
                          os canais diretos ao lado.
                        </span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-pink-500 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-pink-500/30 transition-all duration-300 hover:scale-[1.01] hover:brightness-105 active:scale-98 disabled:cursor-not-allowed disabled:opacity-60">
                      <Send className="h-4 w-4" />
                      {status === "sending" ? "Enviando..." : "Enviar Mensagem"}
                    </button>
                  </form>
                </div>

                <div className="mt-5 flex items-center justify-center gap-2 text-amber-300">
                  <span className="h-[1px] w-12 bg-gradient-to-r from-transparent to-amber-300" />
                  <span className="text-[10px]">✦</span>
                  <span className="h-[1px] w-12 bg-gradient-to-l from-transparent to-amber-300" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
