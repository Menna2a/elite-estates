import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { contact, navLinks } from '../data.js';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
      <div className="wrap header-inner">
        <Link to="/" className="logo">
          <span className="logo-mark"><i className="fa-solid fa-building"></i></span>
          Elite<span className="logo-accent">Estates</span>
        </Link>

        <nav className={`main-nav${open ? ' open' : ''}`}>
          {navLinks.map((link) => (
            <Link key={link.label} to={`/${link.href}`} onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <a href={`mailto:${contact.email}`} aria-label="Email us" className="icon-btn">
            <i className="fa-regular fa-envelope"></i>
          </a>
          <a href={`tel:${contact.phoneHref}`} aria-label="Call us" className="icon-btn">
            <i className="fa-solid fa-phone"></i>
          </a>
          <button
            className="nav-toggle"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
      <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true"></div>
    </header>
  );
}
