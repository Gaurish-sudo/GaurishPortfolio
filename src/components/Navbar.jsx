import { useState } from "react";
import {
  Sun,
  Moon,
  Mail,
  Code2,
  ExternalLink,
  Menu,
  X
} from "lucide-react";

export default function Navbar({ theme, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">

      <a href="#home" className="logo" onClick={closeMenu}>
        GP<span>.</span>
      </a>

      <button
        className="mobile-menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
      >
        {menuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      <div className={`nav-links ${menuOpen ? "open" : ""}`}>
        <a href="#home" onClick={closeMenu}>Home</a>
        <a href="#about" onClick={closeMenu}>About</a>
        <a href="#skills" onClick={closeMenu}>Skills</a>
        <a href="#projects" onClick={closeMenu}>Projects</a>
        <a href="#education" onClick={closeMenu}>Education</a>
        <a href="#contact" onClick={closeMenu}>Contact</a>
      </div>

      <div className="nav-actions">

        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label="Toggle theme"
        >
          {theme === "dark" ? (
            <Sun size={19} />
          ) : (
            <Moon size={19} />
          )}
        </button>

        <div className="nav-socials">
          <a href="https://github.com/Gaurish-sudo" target="_blank" rel="noreferrer">
            <Code2 size={19} />
          </a>

          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
            <ExternalLink size={19} />
          </a>

          <a href="mailto:your-email@example.com">
            <Mail size={19} />
          </a>
        </div>

      </div>
    </nav>
  );
}