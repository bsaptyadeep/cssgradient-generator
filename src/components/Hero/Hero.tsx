import React from 'react';
import './Hero.css';

const Hero = () => {
  const scrollToEditor = () => {
    const editor = document.getElementById('gradient-editor');
    editor?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero">
      <div className="hero__background"></div>
      <div className="hero__container">
        <h1 className="hero__title">
          Create Stunning CSS Linear Gradients
          <span className="hero__title-highlight"> in Seconds</span>
        </h1>
        <p className="hero__subtitle">
          The ultimate gradient generator for developers and designers. Export to CSS or Tailwind, 
          with real-time preview and unlimited customization.
        </p>
        <div className="hero__cta">
          <button onClick={scrollToEditor} className="hero__button hero__button--primary">
            Start Creating
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <polyline points="19 12 12 19 5 12"></polyline>
            </svg>
          </button>
          <a href="#guide" className="hero__button hero__button--secondary">
            Learn More
          </a>
        </div>
        <div className="hero__features">
          <div className="hero__feature">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
            <span>Real-time Preview</span>
          </div>
          <div className="hero__feature">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
            <span>CSS & Tailwind Export</span>
          </div>
          <div className="hero__feature">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
            <span>Unlimited Color Stops</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

