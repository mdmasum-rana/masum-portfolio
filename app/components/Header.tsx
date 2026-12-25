"use client";

import { useState } from "react";

type HeaderProps = {
  darkMode: boolean;
  onThemeToggle: () => void;
};

export function Header({ darkMode, onThemeToggle }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="nav-wrap">
      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="MASUM home">
          M<span>.</span>
        </a>
        <div className={menuOpen ? "nav-links nav-links-open" : "nav-links"}>
          {[
            ["About", "#about"],
            ["Skills", "#skills"],
            ["Projects", "#projects"],
            ["Contact", "#contact"],
          ].map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
        </div>
        <a
          className="nav-contact"
          href="https://github.com/mdmasum-rana"
          target="_blank"
          rel="noreferrer"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 2C6.477 2 2 6.486 2 12.02c0 4.425 2.865 8.18 6.839 9.504.5.094.682-.217.682-.483 0-.237-.009-.866-.013-1.7-2.782.606-3.369-1.344-3.369-1.344-.454-1.159-1.11-1.467-1.11-1.467-.908-.622.069-.609.069-.609 1.004.071 1.532 1.034 1.532 1.034.892 1.533 2.341 1.09 2.91.833.091-.648.349-1.09.635-1.341-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.563 9.563 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.027 1.595 1.027 2.688 0 3.848-2.338 4.695-4.566 4.943.359.31.678.921.678 1.856 0 1.341-.012 2.421-.012 2.752 0 .268.18.578.688.48A10.02 10.02 0 0 0 22 12.02C22 6.486 17.523 2 12 2Z" />
          </svg>
          <span className="nav-contact-label">GitHub</span>
          <span aria-hidden="true">↗</span>
        </a>
        <button
          className="theme-toggle"
          type="button"
          aria-label={darkMode ? "Switch to light theme" : "Switch to dark theme"}
          aria-pressed={darkMode}
          onClick={onThemeToggle}
        >
          <span aria-hidden="true">{darkMode ? "☀" : "☾"}</span>
        </button>
        <button
          className={menuOpen ? "menu-toggle menu-toggle-open" : "menu-toggle"}
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((current) => !current)}
        >
          <span />
          <span />
        </button>
      </nav>
    </header>
  );
}
