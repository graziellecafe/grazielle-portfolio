import { useState } from "react";
import { Navbar, type PageKey } from "./components/Navbar";
import { SobreMim } from "./pages/SobreMim";
import { Profissoes } from "./pages/Profissoes";
import { Portfolio } from "./pages/Portfolio";
import { Contatos } from "./pages/Contatos";

export function App() {
  const [activePage, setActivePage] = useState<PageKey>("sobre");

  return (
    <div className="min-h-screen bg-[#fdf2f8]">
      <div className="relative z-30">
        <Navbar activePage={activePage} onNavigate={setActivePage} />
      </div>

      {activePage === "sobre" && (
        <SobreMim onIrParaTrilha={() => setActivePage("profissoes")} />
      )}
      {activePage === "profissoes" && <Profissoes />}
      {activePage === "portfolio" && <Portfolio />}
      {activePage === "contatos" && <Contatos />}
    </div>
  );
}

export default App;
