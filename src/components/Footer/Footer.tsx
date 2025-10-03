import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer__container">
        <div className="site-footer__main">
          <div className="site-footer__brand">
            <div className="site-footer__logo">
              <span className="site-footer__logo-text">FP</span>
            </div>
            <p className="site-footer__description">
              Creating beautiful gradients for the modern web, one color at a time.
            </p>
          </div>

          <div className="site-footer__links">
            <div className="site-footer__link-group">
              <h4 className="site-footer__link-title">Product</h4>
              <a href="#features" className="site-footer__link">Features</a>
              <a href="#guide" className="site-footer__link">Guide</a>
              <a href="#gradient-editor" className="site-footer__link">Editor</a>
            </div>

            <div className="site-footer__link-group">
              <h4 className="site-footer__link-title">Legal</h4>
              <a href="#" className="site-footer__link">Privacy Policy</a>
              <a href="#" className="site-footer__link">Terms of Use</a>
            </div>

            <div className="site-footer__link-group">
              <h4 className="site-footer__link-title">Connect</h4>
              <a 
                href="https://linkedin.com/in/yourprofile" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="site-footer__social-link"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__copyright">
            © {currentYear} Frontend Paglu. All rights reserved.
          </p>
          <p className="site-footer__credit">
            Made with <span className="site-footer__heart">❤️</span> for developers and designers
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

