import React, { useState } from 'react';
import './CTA.css';

export default function CTA() {
  const [copied, setCopied] = useState(false);

  const handleInstallClick = () => {
    window.open('https://www.npmjs.com/package/@zustbio-ui/design-tools', '_blank');
  };

  const handleCopyCommand = async () => {
    try {
      await navigator.clipboard.writeText('npm install @zustbio-ui/design-tools');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <section id="cta" className="cta">
      <div className="cta__container">
        <div className="cta__content">
          <div className="cta__icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z" fill="currentColor"/>
            </svg>
          </div>
          
          <h2 className="cta__title">
            Use This Linear Gradient Selector in Your Frontend Project
          </h2>
          
          <p className="cta__description">
            Install the complete gradient editor component in your React application. 
            Get the same powerful, customizable gradient selector with zero configuration.
          </p>
          
          <div className="cta__actions">
            <button className="cta__button" onClick={handleInstallClick}>
              <span className="cta__button-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              <span className="cta__button-text">Install from NPM</span>
              <span className="cta__button-arrow">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
            </button>
            
            <div className="cta__code">
              <code>npm install @zustbio-ui/design-tools</code>
              <button 
                className="cta__code-copy" 
                onClick={handleCopyCommand}
                aria-label="Copy npm install command"
              >
                {copied ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8 4v12a2 2 0 002 2h8a2 2 0 002-2V7.242a2 2 0 00-.602-1.43L16.083 2.57A2 2 0 0014.685 2H10a2 2 0 00-2 2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M16 18v2a2 2 0 01-2 2H6a2 2 0 01-2-2V9a2 2 0 012-2h2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
        
        <div className="cta__decoration">
          <div className="cta__decoration-circle cta__decoration-circle--1"></div>
          <div className="cta__decoration-circle cta__decoration-circle--2"></div>
          <div className="cta__decoration-circle cta__decoration-circle--3"></div>
        </div>
      </div>
    </section>
  );
}

