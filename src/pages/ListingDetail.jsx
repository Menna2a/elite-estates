import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { contact, listings } from '../data.js';
import ImageWithFallback from '../components/ImageWithFallback.jsx';
import Reveal from '../components/Reveal.jsx';
import Lightbox from '../components/Lightbox.jsx';

export default function ListingDetail() {
  const { slug } = useParams();
  const listing = listings.find((l) => l.slug === slug);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  if (!listing) {
    return (
      <section className="section">
        <div className="wrap" style={{ textAlign: 'center' }}>
          <h2>Listing not found</h2>
          <p>We couldn&rsquo;t find that property. It may have been sold or the link is out of date.</p>
          <Link to="/" className="btn btn-solid">Back to home</Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <div className="detail-hero">
        <ImageWithFallback
          src={listing.images[0]}
          alt={listing.name}
          className="detail-hero-img"
        />
        <div className="detail-hero-shade" aria-hidden="true"></div>
        <button type="button" className="detail-hero-btn" onClick={() => setLightboxIndex(0)}>
          <i className="fa-solid fa-images"></i> View all {listing.images.length} photos
        </button>
      </div>

      <section className="section detail-section">
        <div className="wrap detail-grid">
          <div className="detail-main">
            <Link to="/#listings" className="detail-back">
              <i className="fa-solid fa-arrow-left"></i> Back to listings
            </Link>

            <h1 className="detail-title">{listing.name}</h1>
            <p className="listing-loc">
              <i className="fa-solid fa-location-dot"></i> {listing.location}
            </p>

            <div className="detail-stats">
              <div><i className="fa-solid fa-bed"></i><span>{listing.beds}</span><small>Beds</small></div>
              <div><i className="fa-solid fa-bath"></i><span>{listing.baths}</span><small>Baths</small></div>
              <div><i className="fa-solid fa-ruler-combined"></i><span>{listing.area}</span><small>Area</small></div>
            </div>

            <p className="detail-description">{listing.description}</p>

            <h3>Gallery</h3>
            <div className="detail-gallery">
              {listing.images.map((src, i) => (
                <button
                  type="button"
                  key={src}
                  className="detail-gallery-item"
                  onClick={() => setLightboxIndex(i)}
                  aria-label={`Open photo ${i + 1} of ${listing.images.length}`}
                >
                  <ImageWithFallback
                    src={src}
                    alt={`${listing.name} photo ${i + 1}`}
                    className="detail-gallery-img"
                  />
                  <span className="detail-gallery-zoom"><i className="fa-solid fa-magnifying-glass-plus"></i></span>
                </button>
              ))}
            </div>

            <h3>Amenities</h3>
            <ul className="amenity-list">
              {listing.amenities.map((a) => (
                <li key={a}>
                  <i className="fa-solid fa-circle-check"></i> {a}
                </li>
              ))}
            </ul>

            <div className="detail-floorplan">
              <i className="fa-solid fa-compass-drafting"></i>
              <div>
                <h4>Floor plans</h4>
                <p>Detailed floor plans are available on request &mdash; get in touch and we&rsquo;ll send them straight over.</p>
              </div>
            </div>
          </div>

          <Reveal as="aside" direction="right" className="detail-sidebar">
            <p className="detail-price-label">Prices start from</p>
            <p className="detail-price">AED {listing.price}</p>
            <Link to="/#contact" className="btn btn-solid btn-block">Enquire Now</Link>
            <a href={`tel:${contact.phoneHref}`} className="btn btn-outline-dark btn-block">Call an agent</a>
          </Reveal>
        </div>
      </section>

      {lightboxIndex !== null && (
        <Lightbox
          images={listing.images}
          index={lightboxIndex}
          alt={listing.name}
          onChange={setLightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </>
  );
}
