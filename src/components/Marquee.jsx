import { marqueeAreas } from '../data.js';

export default function Marquee() {
  // The list is rendered twice so the CSS loop can scroll seamlessly.
  const items = [...marqueeAreas, ...marqueeAreas];
  return (
    <div className="marquee" aria-label="Areas we cover">
      <div className="marquee-track">
        {items.map((area, i) => (
          <span key={i} className="marquee-item" aria-hidden={i >= marqueeAreas.length}>
            {area}
            <i className="fa-solid fa-diamond"></i>
          </span>
        ))}
      </div>
    </div>
  );
}
