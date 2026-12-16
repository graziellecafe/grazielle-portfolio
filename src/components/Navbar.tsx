import { useState } from "react";
import { Menu, X } from "lucide-react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

export type PageKey = "sobre" | "profissoes" | "portfolio" | "contatos";

interface NavbarProps {
  activePage: PageKey;
  onNavigate: (page: PageKey) => void;
}

const NAV_ITEMS: { key: PageKey; label: string }[] = [
  { key: "sobre", label: "Sobre Mim" },
  { key: "profissoes", label: "Profissões" },
  { key: "portfolio", label: "Portfólio" },
  { key: "contatos", label: "Contatos" },
];

const SOCIAL_LINKS = [
  {
    name: "GitHub",
    href: "https://github.com/graziellecafe",
    icon: FaGithub,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/graziellecafe",
    icon: FaLinkedin,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/",
    icon: FaInstagram,
  },
];

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSelect = (page: PageKey) => {
    onNavigate(page);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-30 border-b border-pink-100 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Logo */}
        <button
          type="button"
          onClick={() => handleSelect("sobre")}
          className="flex cursor-pointer items-center gap-2 text-left">
          <span className="text-xl" aria-hidden="true">
            🌸
          </span>
          <div className="leading-tight">
            <span className="block font-serif text-xl font-bold text-pink-600">
              Grazi Café
            </span>
            <span className="block text-[10px] font-semibold tracking-widest text-amber-500">
              ✦ DEV &amp; AI ✦
            </span>
          </div>
        </button>

        {/* Menu Desktop */}
        <nav className="hidden items-center gap-2 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => handleSelect(item.key)}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-semibold transition-all ${
                  isActive
                    ? "bg-pink-500 text-white shadow-sm shadow-pink-300"
                    : "text-zinc-700 hover:bg-pink-50 hover:text-pink-600"
                }`}>
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Redes Sociais Desktop */}
        <div className="hidden items-center gap-3 md:flex">
          {SOCIAL_LINKS.map(({ name, href, icon: Icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              className="text-zinc-600 transition hover:scale-110 hover:text-pink-600">
              <Icon className="h-5 w-5" />
            </a>
          ))}
        </div>

        {/* Botão Menu Mobile */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Abrir menu"
          className="flex h-10 w-10 items-center justify-center rounded-full text-pink-600 hover:bg-pink-50 md:hidden">
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Menu Mobile */}
      {menuOpen && (
        <div className="border-t border-pink-100 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleSelect(item.key)}
                  className={`w-full rounded-xl px-4 py-2.5 text-left text-sm font-semibold transition ${
                    isActive
                      ? "bg-pink-500 text-white"
                      : "text-zinc-700 hover:bg-pink-50 hover:text-pink-600"
                  }`}>
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex items-center gap-4 border-t border-pink-100 pt-4">
            {SOCIAL_LINKS.map(({ name, href, icon: Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className="text-zinc-600 transition hover:text-pink-600">
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
