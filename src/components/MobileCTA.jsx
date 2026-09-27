import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function MobileCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className={`mobile-cta${visible ? ' visible' : ''}`}>
      <Link to="/#contact" className="btn btn-solid btn-block">
        Enquire Now
      </Link>
    </div>
  );
}
