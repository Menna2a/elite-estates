import { investFeatures } from '../data.js';
import ImageWithFallback from './ImageWithFallback.jsx';
import Reveal from './Reveal.jsx';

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
        </Reveal>

        <Reveal className="invest-content" direction="right" delay={100}>
          <h2>Why Invest with Us</h2>
          <p className="section-sub">Smart Investments, Secure Future.</p>

          <div className="invest-grid">
            {investFeatures.map((feature, i) => (
              <div className="feature-card" key={feature.title} style={{ transitionDelay: `${i * 60}ms` }}>
                <div className="feature-icon">
                  <i className={feature.icon}></i>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </div>
            ))}
          </div>

          <a href="#contact" className="btn btn-solid">
            Invest Now
          </a>
        </Reveal>
      </div>
    </section>
  );
}
