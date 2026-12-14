import { useState } from 'react';
import Reveal from './Reveal.jsx';
import { trustSignals } from '../data.js';

const initialForm = { fname: '', lname: '', email: '', phone: '' };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [note, setNote] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | sent

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Demo-only: replace with a real request to your backend, a form
    // service (Formspree, Getform), or a Vercel serverless function
    // (e.g. /api/contact) when you're ready to receive submissions.
    setStatus('sending');
    setNote('');
    setTimeout(() => {
      setStatus('sent');
      setNote("Thanks! We've received your details and will call you back shortly.");
      setForm(initialForm);
      setTimeout(() => setStatus('idle'), 3500);
    }, 900);
  };

  return (
    <section className="section contact" id="contact">
      <div className="wrap contact-inner">
        <Reveal className="contact-copy" direction="left">
          <p className="kicker">Get in touch</p>
          <h2>Contact Us</h2>
          <p>Let's find your dream house together!</p>
          <p>Contact us today.</p>
          <ul className="contact-perks">
            <li><i className="fa-solid fa-clock"></i> Call back within one working day</li>
            <li><i className="fa-solid fa-user-tie"></i> A dedicated property advisor</li>
            <li><i className="fa-solid fa-lock"></i> Your details are never shared</li>
          </ul>
        </Reveal>

        <Reveal as="form" className="contact-form" direction="right" delay={100} onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-field">
              <label htmlFor="fname">First Name</label>
              <input
                id="fname"
                name="fname"
                type="text"
                placeholder="First Name"
                value={form.fname}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-field">
              <label htmlFor="lname">Last Name</label>
              <input
                id="lname"
                name="lname"
                type="text"
                placeholder="Last Name"
                value={form.lname}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="phone">Phone Number</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            className={`btn btn-solid btn-block submit-btn is-${status}`}
            disabled={status === 'sending'}
          >
            {status === 'sending' && (<><span className="spinner" aria-hidden="true"></span> Sending…</>)}
            {status === 'sent' && (<><i className="fa-solid fa-check"></i> Request sent</>)}
            {status === 'idle' && (<>Get a Call Back! <i className="fa-solid fa-phone-volume"></i></>)}
          </button>
          <p className="form-note" role="status" aria-live="polite">
            {note}
          </p>
        </Reveal>
      </div>

      <div className="wrap contact-trust">
        {trustSignals.map((item) => (
          <Reveal as="div" className="trust-item" key={item.title} delay={60}>
            <i className={item.icon}></i>
            <div>
              <strong>{item.title}</strong>
              <span>{item.detail}</span>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="wrap">
        <Reveal className="contact-map">
          <iframe
            title="EliteEstates office location"
            src="https://maps.google.com/maps?q=Dubai%2C%20United%20Arab%20Emirates&z=12&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </Reveal>
      </div>
    </section>
  );
}
