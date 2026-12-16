import { useState } from "react";
import { Menu, X } from "lucide-react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

export type PageKey = "sobre" | "profissoes";

interface NavbarProps {
  activePage: PageKey;
  onNavigate: (page: PageKey) => void;
}

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSelect = (page: PageKey) => {
    onNavigate(page);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-pink-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        {/* LOGO BARBIE + SAKURA */}
        <button
          type="button"
          onClick={() => handleSelect("sobre")}
          className="flex items-center gap-2 text-left focus:outline-none">
          <span className="text-2xl leading-none">🌸</span>
          <div className="flex flex-col leading-none">
            <span
              className="text-2xl text-pink-500 drop-shadow-sm sm:text-[26px]"
              style={{ fontFamily: "'Pacifico', cursive" }}>
              Grazi Café
            </span>
            <span
              className="mt-0.5 text-[9px] font-bold tracking-[0.22em] text-amber-600"
              style={{ fontFamily: "'Cinzel Decorative', serif" }}>
              ✦ DEV & AI ✦
            </span>
          </div>
        </button>

        {/* LINKS DESKTOP */}
        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            onClick={() => handleSelect("sobre")}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
              activePage === "sobre"
                ? "bg-pink-500 text-white shadow-sm"
                : "text-slate-700 hover:bg-pink-50 hover:text-pink-600"
            }`}>
            Sobre Mim
          </button>

          <button
            type="button"
            onClick={() => handleSelect("profissoes")}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
              activePage === "profissoes"
                ? "bg-pink-500 text-white shadow-sm"
                : "text-slate-700 hover:bg-pink-50 hover:text-pink-600"
            }`}>
            Profissões
          </button>
        </div>

        {/* REDES SOCIAIS DESKTOP */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href="https://github.com/graziellecafe"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-slate-600 transition hover:text-pink-500">
            <FaGithub className="h-5 w-5" />
          </a>
          <a
            href="https://www.linkedin.com/in/graziellecafe"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-slate-600 transition hover:text-pink-500">
            <FaLinkedin className="h-5 w-5" />
          </a>
          <a
            href="https://www.instagram.com/grazielle.cafe"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="text-slate-600 transition hover:text-pink-500">
            <FaInstagram className="h-5 w-5" />
          </a>
        </div>

        {/* BOTÃO MENU MOBILE */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Abrir menu"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-pink-50 text-pink-600 md:hidden">
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* MENU DROPDOWN MOBILE */}
      {menuOpen && (
        <div className="border-t border-pink-100 bg-white/95 px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => handleSelect("sobre")}
              className={`w-full rounded-xl px-4 py-2.5 text-left text-sm font-semibold ${
                activePage === "sobre"
                  ? "bg-pink-500 text-white"
                  : "text-slate-700 hover:bg-pink-50"
              }`}>
              Sobre Mim
            </button>

            <button
              type="button"
              onClick={() => handleSelect("profissoes")}
              className={`w-full rounded-xl px-4 py-2.5 text-left text-sm font-semibold ${
                activePage === "profissoes"
                  ? "bg-pink-500 text-white"
                  : "text-slate-700 hover:bg-pink-50"
              }`}>
              Profissões
            </button>
          </div>

          <div className="mt-4 flex items-center gap-4 border-t border-pink-100 pt-3">
            <a
              href="https://github.com/graziellecafe"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-slate-600 hover:text-pink-500">
              <FaGithub className="h-5 w-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/graziellecafe"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-slate-600 hover:text-pink-500">
              <FaLinkedin className="h-5 w-5" />
            </a>
            <a
              href="https://www.instagram.com/graziellecafe"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="text-slate-600 hover:text-pink-500">
              <FaInstagram className="h-5 w-5" />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
