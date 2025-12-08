import React from 'react';
import './Header.css';

const Header = () => {
  const scrollToEditor = () => {
    const editor = document.getElementById('gradient-editor');
    editor?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToCTA = () => {
    const cta = document.getElementById('cta');
    cta?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="site-header">
      <div className="site-header__container">
        <div className="site-header__brand">
          <div className="site-header__logo">
            <span className="site-header__logo-text">ZB</span>
          </div>
          <div className="site-header__brand-info">
            <h1 className="site-header__brand-name">Zustbio</h1>
            <p className="site-header__tagline">Linear Gradient Generator</p>
          </div>
        </div>
        
        <nav className="site-header__nav">
          <button onClick={scrollToEditor} className="site-header__nav-link">
            Editor
          </button>
          <a href="#features" className="site-header__nav-link">
            Features
          </a>
          <a href="#guide" className="site-header__nav-link">
            Guide
          </a>
          <button onClick={scrollToCTA} className="site-header__npm-button">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            NPM Package
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;

