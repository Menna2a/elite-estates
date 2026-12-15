import { faqs } from '../data.js';
import Reveal from './Reveal.jsx';

export default function Faq() {
  return (
    <section className="section faq" id="faqs">
      <div className="wrap">
        <Reveal as="p" className="kicker">Good to know</Reveal>
        <Reveal as="h2" delay={40}>Frequently Asked Questions</Reveal>
        <Reveal as="p" className="section-sub" delay={80}>
          The essentials of buying property in Dubai.
        </Reveal>

        <div className="faq-list">
          {faqs.map((item, i) => (
            <Reveal as="details" className="faq-item" key={item.q} delay={i * 60}>
              <summary>
                {item.q}
                <i className="fa-solid fa-plus" aria-hidden="true"></i>
              </summary>
              <p>{item.a}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
