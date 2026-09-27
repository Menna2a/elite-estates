import { whyUsFeatures } from '../data.js';
import Reveal from './Reveal.jsx';

export default function WhyUs() {
  return (
    <section className="section why-us" id="why-us">
      <div className="wrap">
        <Reveal as="h2">Why Us?</Reveal>
        <Reveal as="p" className="section-sub" delay={80}>Turning Dreams into Addresses</Reveal>

        <div className="feature-grid">
          {whyUsFeatures.map((feature, i) => (
            <Reveal className="feature-card" key={feature.title} delay={i * 80}>
              <div className="feature-icon">
                <i className={feature.icon}></i>
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </Reveal>
          ))}
        </div>

        <p className="cta-line">Let us help you find your dream property today!</p>
        <div className="center">
          <a href="#contact" className="btn btn-solid">
            Enquire Now
          </a>
        </div>
      </div>
    </section>
  );
}
