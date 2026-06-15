import React, { useState } from 'react';
import './Navbar.css';

function Navbar({ darkMode, onToggleDarkMode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ['About', '#about'],
    ['Experience', '#experience'],
    ['Projects', '#projects'],
    ['Skills', '#skills'],
    ['Education', '#education'],
    ['Certifications', '#certifications'],
    ['Contact', '#contact']
  ];

  return (
    <nav className="navbar">
      <div className="container nav-container">
        <a href="#hero" className="logo" onClick={() => setMenuOpen(false)}>
          <span className="logo-mark">RA</span>
          <span>Rehan Akram</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`nav-panel ${menuOpen ? 'open' : ''}`}>
          <ul className="nav-links">
            {links.map(([label, href]) => (
              <li key={href}>
                <a href={href} onClick={() => setMenuOpen(false)}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <button className="theme-toggle" onClick={onToggleDarkMode} aria-label="Toggle dark mode">
            <span className="theme-icon">{darkMode ? 'Light' : 'Dark'}</span>
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
