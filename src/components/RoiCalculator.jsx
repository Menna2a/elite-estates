import { useState } from 'react';
import Reveal from './Reveal.jsx';

const fmt = (n) => 'AED ' + Math.round(n).toLocaleString('en-US');

function Slider({ id, label, value, min, max, step, display, onChange }) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="roi-field">
      <div className="roi-field-head">
        <label htmlFor={id}>{label}</label>
        <output htmlFor={id}>{display}</output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ '--fill': `${pct}%` }}
      />
    </div>
  );
}

export default function RoiCalculator() {
  const [price, setPrice] = useState(1500000);
  const [yieldPct, setYieldPct] = useState(6.5);
  const [growthPct, setGrowthPct] = useState(4);
  const [years, setYears] = useState(5);

  const annualRent = price * (yieldPct / 100);
  const futureValue = price * Math.pow(1 + growthPct / 100, years);
  const totalRent = annualRent * years;
  const totalReturn = futureValue - price + totalRent;
  const roiPct = (totalReturn / price) * 100;

  // One bar per year: property value plus rent collected so far.
  const bars = Array.from({ length: years }, (_, i) => {
    const y = i + 1;
    return price * Math.pow(1 + growthPct / 100, y) + annualRent * y;
  });
  const maxBar = Math.max(...bars);

  return (
    <section className="section roi" id="roi">
      <div className="roi-bg" aria-hidden="true"></div>
      <div className="wrap roi-inner">
        <Reveal className="roi-copy" direction="left">
          <p className="kicker kicker-light">Investment calculator</p>
          <h2>See what your property could earn</h2>
          <p className="roi-lead">
            Drag the sliders to estimate rental income and capital growth over time.
          </p>

          <div className="roi-controls">
            <Slider
              id="roi-price"
              label="Property price"
              value={price}
              min={500000}
              max={15000000}
              step={100000}
              display={fmt(price)}
              onChange={setPrice}
            />
            <Slider
              id="roi-yield"
              label="Rental yield"
              value={yieldPct}
              min={3}
              max={10}
              step={0.1}
              display={`${yieldPct.toFixed(1)}%`}
              onChange={setYieldPct}
            />
            <Slider
              id="roi-growth"
              label="Annual appreciation"
              value={growthPct}
              min={0}
              max={10}
              step={0.5}
              display={`${growthPct.toFixed(1)}%`}
              onChange={setGrowthPct}
            />
            <Slider
              id="roi-years"
              label="Holding period"
              value={years}
              min={1}
              max={15}
              step={1}
              display={`${years} yr${years > 1 ? 's' : ''}`}
              onChange={setYears}
            />
          </div>
        </Reveal>

        <Reveal className="roi-card" direction="right" delay={100}>
          <div className="roi-headline">
            <span>Estimated total return</span>
            <strong>{fmt(totalReturn)}</strong>
            <em className="roi-pill">
              <i className="fa-solid fa-arrow-trend-up"></i> {roiPct.toFixed(1)}% over {years} yr{years > 1 ? 's' : ''}
            </em>
          </div>

          <div className="roi-chart" aria-hidden="true">
            {bars.map((v, i) => (
              <div className="roi-bar" key={i} style={{ '--h': `${(v / maxBar) * 100}%`, '--i': i }}>
                <span>Y{i + 1}</span>
              </div>
            ))}
          </div>

          <dl className="roi-breakdown">
            <div>
              <dt>Annual rental income</dt>
              <dd>{fmt(annualRent)}</dd>
            </div>
            <div>
              <dt>Rent collected</dt>
              <dd>{fmt(totalRent)}</dd>
            </div>
            <div>
              <dt>Projected value</dt>
              <dd>{fmt(futureValue)}</dd>
            </div>
          </dl>

          <a href="#contact" className="btn btn-gold btn-block">
            Talk to an investment advisor <i className="fa-solid fa-arrow-right"></i>
          </a>
          <p className="roi-disclaimer">
            Illustrative estimate only, before fees, service charges and taxes. Not financial advice.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
