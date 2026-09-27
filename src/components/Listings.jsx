import { Link } from 'react-router-dom';
import { listings } from '../data.js';
import ImageWithFallback from './ImageWithFallback.jsx';
import Reveal from './Reveal.jsx';

export default function Listings() {
  return (
    <section className="section listings" id="listings">
      <div className="wrap">
        <Reveal as="h2">Featured Listings</Reveal>

        <div className="listing-grid">
          {listings.map((listing, i) => (
            <Reveal as="article" className="listing-card" key={listing.name} delay={i * 100}>
              <Link to={`/listings/${listing.slug}`} className="listing-media-link">
                <ImageWithFallback
                  src={listing.image}
                  alt={listing.name}
                  className="listing-media"
                />
              </Link>
              <div className="listing-body">
                <h3>{listing.name}</h3>
                <p className="listing-loc">
                  <i className="fa-solid fa-location-dot"></i> {listing.location}
                </p>
                <p className="listing-price">
                  Prices start from <strong>$ {listing.price}</strong>
                </p>
                <Link to={`/listings/${listing.slug}`} className="listing-view-link">
                  View Details <i className="fa-solid fa-arrow-right"></i>
                </Link>
                <a href="#contact" className="btn btn-solid btn-block">
                  Enquire Now
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
