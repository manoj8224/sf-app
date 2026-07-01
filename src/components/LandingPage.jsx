import React, { useState, useEffect, useRef } from "react";
import { Leaf, ShieldCheck, Zap, CheckCircle } from "lucide-react";
import HeroSection from "./HeroSection";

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

const LandingPage = ({ onNavigateToProducts, scrollToSection, onNavigateToOurStory, hasBanner = true }) => {
  const pageRef = useRef(null);

  // Intersection Observer: toggle .lp-visible as elements enter/leave viewport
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
            // Remove so animation replays next time element enters view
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
    <div className={`landing-page ${hasBanner ? "" : "landing-page--no-banner"}`} ref={pageRef}>
      {/* Hero Section */}
      <HeroSection
        onShopNow={() => onNavigateToProducts("All")}
      />

      {/* Essentials Section */}
      <section id="essentials" className="essentials-section">
        <div className="essentials-content lp-anim lp-fade-left">
          <h4 className="subtitle-green">PURE. LOCAL. HONEST.</h4>
          <h2 className="section-title-large">
            Natural &amp; organic
            <br />
            essentials for a healthier,
            <br />
            happier you.
          </h2>
          <p className="essentials-text">
            Small-batch honey and traditional treats crafted
            <br />
            with transparency, traceability and zero shortcuts
          </p>
          <div className="essentials-buttons">
            <button className="btn-secondary" onClick={() => onNavigateToProducts("All")}>Shop bestsellers &gt;</button>
            <button className="btn-secondary" onClick={() => {
              if (typeof scrollToSection === 'function') {
                scrollToSection('why-svasthya');
              } else {
                const element = document.getElementById("why-svasthya");
                if (element) element.scrollIntoView({ behavior: "smooth" });
              }
            }}>Why Svasthya Fresh &gt;</button>
          </div>
          <ul className="essentials-features">
            <li className="lp-anim lp-fade-up lp-delay-1">Harvested from trusted beekeepers</li>
            <li className="lp-anim lp-fade-up lp-delay-2">Lab-tested for purity</li>
            <li className="lp-anim lp-fade-up lp-delay-3">Delivered fresh to your door</li>
          </ul>
        </div>
        <div className="essentials-image lp-anim lp-fade-right">
          <img src="/2nd.jpg" alt="Tea Set" className="arch-image" />
        </div>
      </section>

      {/* Products Section */}
      <section className="products-section brown-bg text-center">
        <h2 className="section-title-white lp-anim lp-fade-up">Our Products</h2>
        <div className="title-divider-white">
          <span className="diamond-white"></span>
        </div>
        <p className="products-subtitle lp-anim lp-fade-up lp-delay-1">
          Discover our range of pure, natural, and honest products
          <br />
          crafted with care for your healthy lifestyle.
        </p>

        <div className="products-grid-wrapper">
          <div className="products-grid products-grid-horizontal">
            {/* Natural Honey Card */}
            <div className="product-card lp-anim lp-fade-up lp-delay-1">
              <div className="product-image-wrap">
                <img src="/wild_honey.png" alt="Natural Honey" />
              </div>
              <div className="product-info">
                <h3>Natural Honey</h3>
                <p>Pure &amp; Unprocessed</p>
                <button
                  className="btn-product btn-product-brown"
                  onClick={() => onNavigateToProducts("Honey")}
                >
                  View Product &gt;
                </button>
              </div>
            </div>

            {/* Traditional Chikki Card */}
            <div className="product-card lp-anim lp-fade-up lp-delay-2">
              <div className="product-image-wrap">
                <img src="/chikki_pic.png" alt="Traditional Chikki" />
              </div>
              <div className="product-info">
                <h3>Traditional Chikki</h3>
                <p>Crunchy &amp; Nutritious</p>
                <button
                  className="btn-product btn-product-brown"
                  onClick={() => onNavigateToProducts("Chikki")}
                >
                  View Product &gt;
                </button>
              </div>
            </div>

            {/* Pure Desi Ghee Card */}
            <div className="product-card lp-anim lp-fade-up lp-delay-3">
              <div className="product-image-wrap">
                <img src="/ghee_pic.png" alt="Pure Desi Ghee" />
              </div>
              <div className="product-info">
                <h3>Pure Desi Ghee</h3>
                <p>Pure &amp; Wholesome</p>
                <button
                  className="btn-product btn-product-brown"
                  onClick={() => onNavigateToProducts("Ghee")}
                >
                  View Product &gt;
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Coming Soon Teaser */}
      <section className="landing-soon-section text-center" style={{ borderBottom: '1px solid #D2C4BB', backgroundColor: '#FDFCF6' }}>
        <h2 className="landing-soon-title lp-anim lp-fade-up">
          <span className="landing-soon-title-line"></span>
          Coming Soon
          <span className="landing-soon-title-line"></span>
        </h2>

        <div className="landing-soon-grid">
          {/* Card 1 */}
          <div className="landing-soon-card lp-anim lp-fade-up lp-delay-2" style={{ backgroundImage: "url('/4a.jpg')" }}>
            <div className="landing-soon-card-overlay"></div>
            <div className="landing-soon-badge">COMING SOON</div>
            
            <div className="landing-soon-card-content">
              <h3 className="landing-soon-col-title">Healthy Bowls</h3>
              <p className="landing-soon-col-sub">Millet • Protein •<br/>Diabetic Friendly</p>
              
              <button className="landing-soon-notify-btn">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>
                Notify Me
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2"><path d="m9 18 6-6-6-6"/></svg>
              </button>
            </div>
          </div>

          {/* Card 2 */}
          <div className="landing-soon-card lp-anim lp-fade-up lp-delay-3" style={{ backgroundImage: "url('/4b.jpg')" }}>
            <div className="landing-soon-card-overlay"></div>
            <div className="landing-soon-badge">COMING SOON</div>
            
            <div className="landing-soon-card-content">
              <h3 className="landing-soon-col-title">Cold Pressed Juices</h3>
              <p className="landing-soon-col-sub">Fresh &amp; Natural •<br/>No Preservatives</p>
              
              <button className="landing-soon-notify-btn">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>
                Notify Me
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2"><path d="m9 18 6-6-6-6"/></svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits-section text-center">
        <h2 className="section-title-brown lp-anim lp-fade-up">Natural Benefits</h2>
        <div className="landing-title-divider">
          <span className="diamond"></span>
        </div>

        <div className="benefits-grid">
          <div className="benefit-item lp-anim lp-fade-up lp-delay-1">
            <div className="benefit-icon">
              <Leaf size={24} color="#FFF" />
            </div>
            <p>100% Natural</p>
          </div>
          <div className="benefit-item lp-anim lp-fade-up lp-delay-2">
            <div className="benefit-icon">
              <ShieldCheck size={24} color="#FFF" />
            </div>
            <p>No Chemicals</p>
          </div>
          <div className="benefit-item lp-anim lp-fade-up lp-delay-3">
            <div className="benefit-icon">
              <Zap size={24} color="#FFF" />
            </div>
            <p>Traditional</p>
          </div>
          <div className="benefit-item lp-anim lp-fade-up lp-delay-4">
            <div className="benefit-icon">
              <CheckCircle size={24} color="#FFF" />
            </div>
            <p>Quality Tested</p>
          </div>
        </div>
      </section>

      {/* Promise Section */}
      <section id="why-svasthya" className="promise-section brown-bg">
        <div className="promise-content lp-anim lp-fade-left">
          <h4 className="subtitle-white">OUR PROMISE</h4>
          <h2 className="section-title-large-white">
            Why Choose Svasthya
            <br />
            Fresh?
          </h2>
          <p className="promise-text">
            We go beyond just selling products. We are
            <br />
            committed to bringing you the purest form of
            <br />
            nature, ensuring every drop of honey and every
            <br />
            bite of chikki is a step towards a healthier
            <br />
            lifestyle.
          </p>
          <button className="btn-light" onClick={() => {
            if (onNavigateToOurStory) onNavigateToOurStory();
          }}>Read Our Story &gt;</button>
        </div>
        <div className="promise-image lp-anim lp-fade-right">
          <img src="/5th.png" alt="Vegetables" className="rounded-img" />
        </div>
      </section>

      {/* Story Section */}
      <section id="our-story" className="story-section text-center">
        <img
          src="/honey_jar.png"
          alt="Traditional Honey"
          className="story-side-image story-side-image--left lp-anim lp-fade-left"
        />
        
        <div className="story-container">
          <div className="story-header lp-anim lp-fade-up">
            <h2 className="section-title-brown">Rooted in Tradition</h2>
            <div className="story-divider" aria-hidden="true">
              <span className="story-divider-diamond"></span>
            </div>
            <p>
              Bringing you the goodness of traditional, healthy foods sourced directly
              <br/>
              from local farmers. Pure. Simple. Svasthya.
            </p>
          </div>

          <div className="story-features lp-anim lp-fade-up lp-delay-1">
            <div className="story-feature">
              <div className="story-feature-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#7C3225" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-user"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              </div>
              <h4>Local Farmers</h4>
              <p>Supporting our farming community</p>
            </div>
            
            <div className="story-feature-divider"></div>

            <div className="story-feature">
              <div className="story-feature-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#7C3225" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-book-open"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
              </div>
              <h4>Traditional Recipes</h4>
              <p>Time-tested methods passed down</p>
            </div>
            
            <div className="story-feature-divider"></div>

            <div className="story-feature">
              <div className="story-feature-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#7C3225" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-flask-conical"><path d="M10 2v7.31"/><path d="M14 9.3V1.99"/><path d="M8.5 2h7"/><path d="M14 9.3a6.5 6.5 0 1 1-4 0"/><path d="M5.52 16h12.96"/></svg>
              </div>
              <h4>Handpicked Ingredients</h4>
              <p>Carefully selected for purity</p>
            </div>

            <div className="story-feature-divider"></div>

            <div className="story-feature">
              <div className="story-feature-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#6b8e23" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-leaf"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>
              </div>
              <h4>100% Natural</h4>
              <p>Nothing artificial, only nature</p>
            </div>
          </div>
        </div>

        <img
          src="/ghee_bowl.png"
          alt="Traditional Ghee"
          className="story-side-image story-side-image--right lp-anim lp-fade-right"
        />
      </section>
    </div>
  );
};

export default LandingPage;
