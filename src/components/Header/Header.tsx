import React from 'react';
import './Header.css';

const Header = () => {
  const scrollToEditor = () => {
    const editor = document.getElementById('gradient-editor');
    editor?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="site-header">
      <div className="site-header__container">
        <div className="site-header__brand">
          <div className="site-header__logo">
            <span className="site-header__logo-text">FP</span>
          </div>
          <div className="site-header__brand-info">
            <h1 className="site-header__brand-name">Frontend Paglu</h1>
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
        </nav>
      </div>
    </header>
  );
};

export default Header;

