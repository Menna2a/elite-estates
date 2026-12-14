import { useEffect, useRef, useState } from 'react';
import { heroStats, propertyTypes } from '../data.js';
import { prefersReducedMotion, useCountUp, useInView } from '../hooks.js';

const rotatingWords = ['Homes', 'Villas', 'Penthouses', 'Investments'];

function Stat({ value, suffix, label, start }) {
  const n = useCountUp(value, start);
  return (
    <div className="hero-stat">
      <strong>
        {n.toLocaleString()}
        <span>{suffix}</span>
      </strong>
      <small>{label}</small>
    </div>
  );
}

export default function Hero({ onSearch }) {
  const heroRef = useRef(null);
  const [wordIndex, setWordIndex] = useState(0);
  const [statsRef, statsInView] = useInView({ threshold: 0.4 });

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const id = setInterval(() => setWordIndex((i) => (i + 1) % rotatingWords.length), 2600);
    return () => clearInterval(id);
  }, []);

  // Subtle parallax: the background drifts against the cursor.
  const handleMouseMove = (e) => {
    const el = heroRef.current;
    if (!el || prefersReducedMotion()) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--px', `${x * -24}px`);
    el.style.setProperty('--py', `${y * -16}px`);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    onSearch?.({ type: data.get('type') || 'All', query: (data.get('location') || '').trim() });
    document.getElementById('listings')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="top" ref={heroRef} onMouseMove={handleMouseMove}>
      <div className="hero-parallax" aria-hidden="true">
        <div className="hero-media"></div>
      </div>
      <div className="hero-overlay"></div>
      <div className="hero-glow hero-glow-1" aria-hidden="true"></div>
      <div className="hero-glow hero-glow-2" aria-hidden="true"></div>

      <div className="wrap hero-content">
        <p className="eyebrow">
          <span className="eyebrow-pulse"></span>
          <i className="fa-solid fa-location-dot"></i> Burj Al Arab, Dubai, UAE
        </p>
        <h1>
          Discover Exceptional{' '}
          <span className="rotating-word" aria-live="polite">
            <span key={wordIndex} className="rotating-word-inner">
              {rotatingWords[wordIndex]}
            </span>
          </span>
          <br />
          Across the UAE.
        </h1>
        <p className="hero-lead">
          Hand-picked residences, villas and off-plan opportunities — with expert guidance from first viewing to
          handover.
        </p>
        <div className="hero-ctas">
          <a href="#listings" className="btn btn-gold">
            Explore Properties <i className="fa-solid fa-arrow-right"></i>
          </a>
          <a href="#roi" className="btn btn-glass">
            <i className="fa-solid fa-calculator"></i> Estimate Returns
          </a>
        </div>

        <div className="hero-stats" ref={statsRef}>
          {heroStats.map((s) => (
            <Stat key={s.label} {...s} start={statsInView} />
          ))}
        </div>
      </div>

      <div className="wrap">
        <form className="search-bar" onSubmit={handleSearch}>
          <div className="search-field">
            <label className="field-label" htmlFor="hero-location">
              <i className="fa-solid fa-location-dot"></i> Location
            </label>
            <input id="hero-location" type="text" placeholder="e.g. Jumeirah" name="location" />
          </div>
          <div className="search-divider"></div>
          <div className="search-field">
            <label className="field-label" htmlFor="hero-type">
              <i className="fa-solid fa-house"></i> Property Type
            </label>
            <div className="select-wrap">
              <select id="hero-type" name="type" defaultValue="All">
                <option value="All">Any type</option>
                {propertyTypes.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
              <i className="fa-solid fa-chevron-down"></i>
            </div>
          </div>
          <div className="search-divider"></div>
          <div className="search-field">
            <label className="field-label" htmlFor="hero-budget">
              <i className="fa-solid fa-dollar-sign"></i> Budget
            </label>
            <input id="hero-budget" type="text" placeholder="Determine your budget" name="budget" />
          </div>
          <button type="submit" className="btn btn-gold search-submit">
            <i className="fa-solid fa-magnifying-glass"></i> Search
          </button>
        </form>
      </div>

      <a href="#listings" className="scroll-cue" aria-label="Scroll to listings">
        <span></span>
      </a>
    </section>
  );
}
