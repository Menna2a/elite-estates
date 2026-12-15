import { useState } from 'react';
import { Link } from 'react-router-dom';
import { footerColumns } from '../data.js';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="site-footer">
      <div className="wrap footer-top">
        <div className="footer-brand">
          <Link to="/" className="logo logo-light">EliteEstates</Link>
          <p>Subscribe to our newsletter</p>
        </div>

        <form className="newsletter" onSubmit={handleSubmit}>
          <label htmlFor="newsletter-email">Email Address</label>
          <div className="newsletter-input">
            <input
              id="newsletter-email"
              type="email"
              placeholder={subscribed ? "You're subscribed!" : 'Email Address'}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" aria-label="Subscribe">
              <i className="fa-solid fa-arrow-right"></i>
            </button>
          </div>
        </form>
      </div>

      <div className="wrap footer-cols">
        {footerColumns.map((col) => (
          <div key={col.title}>
            <h4>{col.title}</h4>
            <p>
              {col.href ? (
                <a href={col.href}>{col.lines[0]}</a>
              ) : (
                col.lines.map((line, i) => (
                  <span key={line}>
                    {line}
                    {i < col.lines.length - 1 && <br />}
                  </span>
                ))
              )}
            </p>
          </div>
        ))}
      </div>

      <div className="wrap footer-bottom">
        <div className="social-links">
          <a href="#" aria-label="Twitter"><i className="fa-brands fa-twitter"></i></a>
          <a href="#" aria-label="Instagram"><i className="fa-brands fa-instagram"></i></a>
          <a href="#" aria-label="LinkedIn"><i className="fa-brands fa-linkedin-in"></i></a>
          <a href="#" aria-label="Facebook"><i className="fa-brands fa-facebook-f"></i></a>
        </div>
        <div className="footer-legal">
          <p>&copy; {new Date().getFullYear()} All Rights Reserved to EliteEstates</p>
          <p className="footer-credit">Concept project designed and built by Menna Mohamed</p>
        </div>
      </div>
    </footer>
  );
}
