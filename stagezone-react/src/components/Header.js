import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, UserRound, Home, Phone, Briefcase } from 'lucide-react';
import stageLogo from '../img/stage.png';
import './Header.css';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  const isActive = (path) => location.pathname === path;

  return (
    <header className="ultra-header">
      <div className="header-inner">
        <div className="logo-wrapper">
          <Link to="/" onClick={closeMenu}>
            <img src={stageLogo} alt="StageZone Logo" className="logo" />
          </Link>
        </div>

        <button className="menu-button" onClick={toggleMenu}>
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        <nav className={`nav-wrapper ${menuOpen ? 'open' : ''}`}>
          <ul className="nav-list">
            <li>
              <Link to="/" onClick={closeMenu} className={isActive('/') ? 'active' : ''}>
                <Home size={18} /> Início
              </Link>
            </li>
            <li>
              <Link to="/servicos" onClick={closeMenu} className={isActive('/servicos') ? 'active' : ''}>
                <Briefcase size={18} /> Serviços
              </Link>
            </li>
            <li>
              <Link to="/contato" onClick={closeMenu} className={isActive('/contato') ? 'active' : ''}>
                <Phone size={18} /> Contato
              </Link>
            </li>
            <li>
              <Link to="/Login" onClick={closeMenu} className="cta">
                <UserRound size={18} /> Seja Membro
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
