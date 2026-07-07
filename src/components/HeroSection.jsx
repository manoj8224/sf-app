import React from "react";
import { Leaf, ShieldCheck, Zap, CheckCircle } from "lucide-react";

const HeroSection = ({ onShopNow }) => {
  return (
    <section className="hero2-section">
      {/* Main hero row */}
      <div className="hero2-container">
        {/* Left: Text content */}
        <div className="hero2-left lp-anim lp-fade-left">
          <p className="hero2-tagline">PURE &nbsp;•&nbsp; NATURAL &nbsp;•&nbsp; TRUSTED</p>
          <h1 className="hero2-title">
            Nourish your Body,<br />Naturally
          </h1>
          <p className="hero2-subtitle">
            Handcrafted goodness from nature<br />for a healthier you.
          </p>
          <button className="hero2-btn" onClick={onShopNow}>
            Shop Now &nbsp;→
          </button>
          <div className="hero2-badges">
            <span className="hero2-badge"><span className="hero2-badge-icon">✔</span> 100% Natural</span>
            <span className="hero2-badge"><span className="hero2-badge-icon">✔</span> No Chemicals</span>
            <span className="hero2-badge"><span className="hero2-badge-icon">✔</span> Quality Tested</span>
          </div>
        </div>

        {/* Right: Circular image */}
        <div className="hero2-right lp-anim lp-fade-right">
          <div className="hero2-circle">
            <img src="/1st.png" alt="Ayurvedic Herbs and Honey" className="hero2-img" />
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="hero2-stats lp-anim lp-fade-up">
        <div className="hero2-stat">
          <div className="hero2-stat-icon">
            <Leaf size={26} color="#fff" strokeWidth={2} />
          </div>
          <h4>100% Natural</h4>
          <p>Pure ingredients<br />from nature</p>
        </div>
        <div className="hero2-stat-divider" />
        <div className="hero2-stat">
          <div className="hero2-stat-icon">
            <ShieldCheck size={26} color="#fff" strokeWidth={2} />
          </div>
          <h4>No Chemicals</h4>
          <p>No additives or<br />preservatives</p>
        </div>
        <div className="hero2-stat-divider" />
        <div className="hero2-stat">
          <div className="hero2-stat-icon">
            <Zap size={26} color="#fff" strokeWidth={2} />
          </div>
          <h4>Traditional</h4>
          <p>Rooted in time-<br />tested recipes</p>
        </div>
        <div className="hero2-stat-divider" />
        <div className="hero2-stat">
          <div className="hero2-stat-icon">
            <CheckCircle size={26} color="#fff" strokeWidth={2} />
          </div>
          <h4>Quality Tested</h4>
          <p>Lab-tested for<br />purity &amp; safety</p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
