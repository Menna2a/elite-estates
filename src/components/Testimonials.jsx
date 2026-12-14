import { useEffect, useRef, useState } from 'react';
import { testimonials } from '../data.js';
import ImageWithFallback from './ImageWithFallback.jsx';
import Reveal from './Reveal.jsx';
import { spotlight } from '../hooks.js';

export default function Testimonials() {
  const containerRef = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof IntersectionObserver === 'undefined') return;

    const cards = Array.from(container.querySelectorAll('.testimonial-card'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > 0.6) {
            setActive(cards.indexOf(entry.target));
          }
        });
      },
      { root: container, threshold: [0.6] }
    );

    cards.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToIndex = (i) => {
    const card = containerRef.current?.querySelectorAll('.testimonial-card')[i];
    card?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  };

  return (
    <section className="section testimonials">
      <div className="wrap">
        <Reveal as="p" className="kicker">Client stories</Reveal>
        <Reveal as="h2" delay={40}>Testimonials</Reveal>
        <Reveal as="p" className="section-sub" delay={80}>Your Trusted Partner in Real Estate.</Reveal>

        <div className="testimonial-grid" ref={containerRef}>
          {testimonials.map((t, i) => (
            <Reveal className="testimonial-card spotlight" key={t.name} delay={i * 90} onMouseMove={spotlight}>
              <i className="fa-solid fa-quote-right quote-icon"></i>
              <ImageWithFallback src={t.avatar} alt={t.name} className="avatar" />
              <div className="stars" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }, (_, s) => (
                  <i key={s} className="fa-solid fa-star" style={{ '--s': s }}></i>
                ))}
              </div>
              <h4>{t.title}</h4>
              <p>
                &ldquo;{t.quote}&rdquo; &mdash; {t.name}
              </p>
            </Reveal>
          ))}
        </div>

        <div className="testimonial-dots">
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              type="button"
              className={`dot${i === active ? ' active' : ''}`}
              aria-label={`Go to testimonial ${i + 1}`}
              onClick={() => scrollToIndex(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
