import React, { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";

const ImageWithLoader = ({ src, alt, className }) => {
  const [loaded, setLoaded] = useState(false);
  return (
    <>
      {!loaded && <div className={`image-placeholder ${className}`} />}
      <img
        src={src}
        alt={alt}
        className={className}
        onLoad={() => setLoaded(true)}
        style={{ opacity: loaded ? 1 : 0, transition: 'opacity 0.3s ease' }}
      />
    </>
  );
};

const OurStory = ({ onNavigateToProducts }) => {
  const pageRef = useRef(null);

  useEffect(() => {
    const el = pageRef.current;
    if (!el) return;

    const targets = el.querySelectorAll('.lp-anim');
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('lp-visible');
          } else {
            entry.target.classList.remove('lp-visible');
          }
        });
      },
      { threshold: 0.12 }
    );

    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="our-story-page" ref={pageRef}>
      <section className="story-hero-section">
        <div className="story-hero-layout">
          <div className="story-hero-text lp-anim lp-fade-left">
            <span className="story-hero-label">OUR STORY</span>
            <h1 className="story-hero-title">Fresh by Nature, Made with Care</h1>
            <p className="story-hero-copy">
              Rooted in tradition and driven by purpose, Svasthya Fresh brings you the purest gifts of nature for a healthier tomorrow.
            </p>
            <button
              type="button"
              className="story-hero-cta"
              onClick={() => onNavigateToProducts && onNavigateToProducts("All")}
            >
              Explore Our Products
            </button>
          </div>
          <div className="story-hero-figure lp-anim lp-fade-right">
            <div className="hero-book-illustration">
              <ImageWithLoader src="/story-book-hero.png" alt="Ayurvedic herbs and book illustration" />
            </div>
          </div>
        </div>
      </section>

      <section className="promise-section-story">
        <div className="promise-story-container lp-anim lp-fade-up">
          <div className="promise-story-image">
            <ImageWithLoader src="/wild_honey.png" alt="Honey jar with honey dipper" />
          </div>
          <div className="promise-story-content">
            <span className="subtitle-promise">OUR PROMISE</span>
            <h2 className="promise-story-title">Why Choose Svasthya Fresh?</h2>
            <p className="promise-story-text">
              We go beyond just selling products. We are committed to bringing you the purest form of nature, ensuring every drop of honey and every bite of chikki is a step towards a healthier lifestyle.
            </p>
            <div className="promise-features-grid">
              <div className="promise-feature-item">
                <span className="check-icon"><Check size={16} /></span>
                <span>Direct from Farmers</span>
              </div>
              <div className="promise-feature-item">
                <span className="check-icon"><Check size={16} /></span>
                <span>100% Traceable</span>
              </div>
              <div className="promise-feature-item">
                <span className="check-icon"><Check size={16} /></span>
                <span>No Middlemen</span>
              </div>
              <div className="promise-feature-item">
                <span className="check-icon"><Check size={16} /></span>
                <span>Chemical Free</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="values-cards-section">
        <div className="values-cards-header">
          <p className="values-section-label">What we stand for</p>
        </div>
        <div className="values-cards-container lp-anim lp-fade-up lp-delay-1">
          <div className="value-card-story">
            <div className="value-card-icon">
              <span className="value-icon-circle">✓</span>
            </div>
            <h3>Authenticity</h3>
            <div className="card-divider"></div>
            <p>We don't cut corners. If it's not authentic, it doesn't make it to our shelves.</p>
            <a href="#" className="value-card-link">Learn More →</a>
          </div>
          <div className="value-card-story">
            <div className="value-card-icon">
              <span className="value-icon-circle">🍃</span>
            </div>
            <h3>Sustainability</h3>
            <div className="card-divider"></div>
            <p>We ensure our packaging and sourcing methods give back to the planet.</p>
            <a href="#" className="value-card-link">Learn More →</a>
          </div>
          <div className="value-card-story">
            <div className="value-card-icon">
              <span className="value-icon-circle">🤝</span>
            </div>
            <h3>Community</h3>
            <div className="card-divider"></div>
            <p>Empowering local farmers and artisans by providing them fair value.</p>
            <a href="#" className="value-card-link">Learn More →</a>
          </div>
        </div>
      </section>

      <section className="quote-section">
        <blockquote className="story-quote lp-anim lp-fade-up lp-delay-2">
          "We believe in purity, authenticity and health"
        </blockquote>
      </section>
    </div>
  );
};

export default OurStory;
