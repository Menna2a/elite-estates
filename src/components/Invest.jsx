import { investFeatures } from '../data.js';
import ImageWithFallback from './ImageWithFallback.jsx';
import Reveal from './Reveal.jsx';
import { spotlight } from '../hooks.js';

export default function Invest() {
  return (
    <section className="section invest">
      <div className="wrap invest-inner">
        <Reveal className="invest-media" direction="left">
          <div className="invest-frame invest-frame-back"></div>
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1000&q=80"
            alt="Aerial view of a landscaped residential development in Dubai"
          />
          <div className="invest-frame invest-frame-front"></div>
          <div className="invest-badge">
            <i className="fa-solid fa-passport"></i>
            <div>
              <strong>Golden Visa</strong>
              <span>Eligible properties available</span>
            </div>
          </div>
        </Reveal>

        <Reveal className="invest-content" direction="right" delay={100}>
          <p className="kicker">Invest with confidence</p>
          <h2>Why Invest with Us</h2>
          <p className="section-sub">Smart Investments, Secure Future.</p>

          <div className="invest-grid">
            {investFeatures.map((feature) => (
              <div className="feature-card spotlight" key={feature.title} onMouseMove={spotlight}>
                <div className="feature-icon">
                  <i className={feature.icon}></i>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </div>
            ))}
          </div>

          <a href="#contact" className="btn btn-solid">
            Invest Now <i className="fa-solid fa-arrow-right"></i>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
