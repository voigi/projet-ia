import React, { useState } from 'react';
import './Navbar.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faTimes } from '@fortawesome/free-solid-svg-icons';

const navLinks = [
  { title: 'Accueil', url: '#' },
  { title: 'Définition', url: '#bio' },
  { title: 'Usages', url: '#container-w' },
  { title: 'Activité', url: '#contact' },
];

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="navbar">
      <a href="#" className="navbar-logo">Qu'est-ce que l'IA</a>
      
      <div className="menu-icon" onClick={toggleMobileMenu}>
        <FontAwesomeIcon icon={isMobileMenuOpen ? faTimes : faBars} />
      </div>

      <ul className={`navbar-links ${isMobileMenuOpen ? 'active' : ''}`}>
        {navLinks.map((link, index) => (
          <li key={index}>
            <a href={link.url} onClick={() => isMobileMenuOpen && toggleMobileMenu()}>{link.title}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;
