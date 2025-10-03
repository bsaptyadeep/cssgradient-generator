import React from 'react';
import './Guide.css';

const Guide = () => {
  return (
    <section id="guide" className="guide">
      <div className="guide__container">
        <h2 className="guide__title">Complete Guide to Linear Gradients</h2>
        
        <div className="guide__section">
          <h3 className="guide__section-title">
            <span className="guide__icon">🎨</span>
            Why Linear Gradients Matter in Modern Design
          </h3>
          <p className="guide__text">
            Linear gradients have become a cornerstone of modern web design, offering a powerful way to 
            create depth, visual interest, and brand identity. They can transform flat, mundane interfaces 
            into vibrant, engaging experiences that capture user attention and guide the eye naturally 
            across your content.
          </p>
          <p className="guide__text">
            Whether you're designing hero sections, buttons, cards, or entire backgrounds, gradients add 
            a professional polish that solid colors simply can't match. They're versatile, scalable, and 
            with CSS, they're incredibly performant.
          </p>
        </div>

        <div className="guide__section">
          <h3 className="guide__section-title">
            <span className="guide__icon">🚀</span>
            Common Use Cases
          </h3>
          <div className="guide__use-cases">
            <div className="use-case">
              <h4 className="use-case__title">Hero Sections</h4>
              <p className="use-case__description">
                Create eye-catching backgrounds that set the tone for your entire website
              </p>
            </div>
            <div className="use-case">
              <h4 className="use-case__title">Buttons & CTAs</h4>
              <p className="use-case__description">
                Make your call-to-action buttons stand out with vibrant gradient backgrounds
              </p>
            </div>
            <div className="use-case">
              <h4 className="use-case__title">Cards & Components</h4>
              <p className="use-case__description">
                Add subtle gradients to cards for a modern, layered appearance
              </p>
            </div>
            <div className="use-case">
              <h4 className="use-case__title">Text Effects</h4>
              <p className="use-case__description">
                Apply gradients to text using background-clip for stunning typography
              </p>
            </div>
          </div>
        </div>

        <div className="guide__section">
          <h3 className="guide__section-title">
            <span className="guide__icon">⚡</span>
            Performance Tips
          </h3>
          <ul className="guide__list">
            <li>CSS gradients are rendered by the browser and don't require image files, making them extremely lightweight</li>
            <li>Use fewer color stops when possible to reduce rendering complexity</li>
            <li>Consider using gradients instead of large background images for better performance</li>
            <li>Test gradients on various devices to ensure they render smoothly</li>
            <li>Combine gradients with backdrop-filter for modern glass morphism effects</li>
          </ul>
        </div>

        <div className="guide__section">
          <h3 className="guide__section-title">
            <span className="guide__icon">🌐</span>
            Browser Compatibility
          </h3>
          <p className="guide__text">
            Linear gradients have excellent browser support across all modern browsers including Chrome, 
            Firefox, Safari, Edge, and mobile browsers. The CSS syntax we generate is widely supported 
            and requires no vendor prefixes for current browser versions.
          </p>
          <div className="guide__compatibility">
            <div className="compatibility-badge">Chrome ✓</div>
            <div className="compatibility-badge">Firefox ✓</div>
            <div className="compatibility-badge">Safari ✓</div>
            <div className="compatibility-badge">Edge ✓</div>
            <div className="compatibility-badge">Mobile ✓</div>
          </div>
        </div>

        <div className="guide__section">
          <h3 className="guide__section-title">
            <span className="guide__icon">💡</span>
            CSS vs Tailwind: When to Use Each
          </h3>
          <div className="guide__comparison">
            <div className="comparison-card">
              <h4 className="comparison-card__title">Standard CSS</h4>
              <ul className="comparison-card__list">
                <li>✓ Better for complex, reusable gradients</li>
                <li>✓ Easier to maintain in CSS variables</li>
                <li>✓ Works in any project setup</li>
                <li>✓ Better for animations</li>
              </ul>
            </div>
            <div className="comparison-card">
              <h4 className="comparison-card__title">Tailwind CSS</h4>
              <ul className="comparison-card__list">
                <li>✓ Perfect for one-off designs</li>
                <li>✓ No additional CSS files needed</li>
                <li>✓ Great for rapid prototyping</li>
                <li>✓ Utility-first approach</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="guide__section">
          <h3 className="guide__section-title">
            <span className="guide__icon">📝</span>
            Pro Tips
          </h3>
          <div className="guide__tips">
            <div className="tip-card">
              <strong>Smart Color Selection:</strong> Use colors with similar brightness levels for smoother transitions
            </div>
            <div className="tip-card">
              <strong>Angle Matters:</strong> 90° creates top-to-bottom, 0° creates left-to-right, and 45° creates diagonal gradients
            </div>
            <div className="tip-card">
              <strong>Less is More:</strong> Start with 2-3 colors and only add more stops when needed
            </div>
            <div className="tip-card">
              <strong>Test Readability:</strong> If using gradients behind text, ensure sufficient contrast
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Guide;

