import { FaGithub, FaLinkedinIn, FaInstagram } from "react-icons/fa";

export function Navbar() {
  return (
    <header className="sticky top-4 z-40 mx-auto flex w-[94%] max-w-5xl items-center justify-between rounded-2xl border border-pink-200/80 bg-white/90 px-6 py-3.5 shadow-md backdrop-blur-md">
      <a
        href="#topo"
        className="flex items-center gap-2.5 text-2xl text-pink-500 transition hover:text-pink-600 md:text-3xl">
        <span className="font-barbie tracking-wide drop-shadow-xs">
          Grazielle Profissões
        </span>
      </a>

      <nav className="hidden items-center gap-7 text-sm font-medium text-zinc-600 md:flex">
        <a href="#sobre" className="transition hover:text-pink-600">
          Sobre Mim
        </a>
        <a
          href="#caminho"
          className="border-b-2 border-pink-500 pb-0.5 font-semibold text-pink-600">
          Profissões
        </a>
        <a href="#projetos" className="transition hover:text-pink-600">
          Projetos
        </a>
        <a href="#contato" className="transition hover:text-pink-600">
          Contato
        </a>
      </nav>

      {/* Atualize os links abaixo com seus perfis */}
      <div className="flex items-center gap-3 text-zinc-600">
        <a
          href="https://github.com"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          className="rounded-lg p-1.5 transition hover:bg-pink-50 hover:text-pink-600">
          <FaGithub size={16} aria-hidden="true" />
        </a>
        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          className="rounded-lg p-1.5 transition hover:bg-pink-50 hover:text-pink-600">
          <FaLinkedinIn size={16} aria-hidden="true" />
        </a>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram"
          className="rounded-lg p-1.5 transition hover:bg-pink-50 hover:text-pink-600">
          <FaInstagram size={16} aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}
