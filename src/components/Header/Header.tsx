import { useState } from "react";
import "./Header.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">

      <div className="container header-container">

        <a href="#inicio" className="logo">
          <img
            src="/images/logo.png"
            alt="Vanti Cosméticos"
          />
        </a>

        <nav className={`navigation ${menuOpen ? "active" : ""}`}>

          <a href="#beneficios" onClick={() => setMenuOpen(false)}>
            Benefícios
          </a>

          <a href="#fragrancia" onClick={() => setMenuOpen(false)}>
            Fragrância
          </a>

          <a href="#como-funciona" onClick={() => setMenuOpen(false)}>
            Como usar
          </a>

          <a href="#faq" onClick={() => setMenuOpen(false)}>
            FAQ
          </a>

          <a
            href="#comprar"
            className="header-button mobile-button"
            onClick={() => setMenuOpen(false)}
          >
            Comprar Agora
          </a>

        </nav>

        <a
          href="#comprar"
          className="header-button desktop-button"
        >
          Comprar Agora
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

      </div>

    </header>
  );
}

export default Header;