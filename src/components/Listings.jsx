import { Link } from 'react-router-dom';
import { listings } from '../data.js';
import { useFavorites, useTilt } from '../hooks.js';
import ImageWithFallback from './ImageWithFallback.jsx';
import Reveal from './Reveal.jsx';

const tabs = ['All', ...new Set(listings.map((l) => l.type))];

function ListingCard({ listing, saved, onToggleSave }) {
  const tilt = useTilt(7);

  return (
    <div className="listing-card" {...tilt}>
      <div className="listing-glare" aria-hidden="true"></div>
      <div className="listing-media-wrap">
        <Link to={`/listings/${listing.slug}`} className="listing-media-link" tabIndex={-1}>
          <ImageWithFallback src={listing.image} alt={listing.name} className="listing-media" />
        </Link>
        <span className="listing-tag">{listing.tag}</span>
        <button
          type="button"
          className={`fav-btn${saved ? ' saved' : ''}`}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${listing.name} from saved` : `Save ${listing.name}`}
          onClick={() => onToggleSave(listing.slug)}
        >
          <i className={`fa-${saved ? 'solid' : 'regular'} fa-heart`}></i>
        </button>
        <div className="listing-quick">
          <span><i className="fa-solid fa-bed"></i> {listing.beds}</span>
          <span><i className="fa-solid fa-bath"></i> {listing.baths}</span>
          <span><i className="fa-solid fa-ruler-combined"></i> {listing.area}</span>
        </div>
      </div>

      <div className="listing-body">
        <p className="listing-type">{listing.type}</p>
        <h3>
          <Link to={`/listings/${listing.slug}`}>{listing.name}</Link>
        </h3>
        <p className="listing-loc">
          <i className="fa-solid fa-location-dot"></i> {listing.location}
        </p>
        <div className="listing-footer">
          <p className="listing-price">
            <small>From</small>
            <strong>AED {listing.price}</strong>
          </p>
          <Link to={`/listings/${listing.slug}`} className="listing-view-link">
            Details <i className="fa-solid fa-arrow-right"></i>
          </Link>
        </div>
        <a href="#contact" className="btn btn-solid btn-block">
          Enquire Now
        </a>
      </div>
    </div>
  );
}

export default function Listings({ filter = { type: 'All', query: '' }, onFilterChange }) {
  const [favorites, toggleFavorite] = useFavorites();

  const query = filter.query.toLowerCase();
  const visible = listings.filter(
    (l) =>
      (filter.type === 'All' || l.type === filter.type) &&
      (!query || `${l.name} ${l.location}`.toLowerCase().includes(query))
  );

  const setType = (type) => onFilterChange?.({ ...filter, type });
  const clear = () => onFilterChange?.({ type: 'All', query: '' });

  return (
    <section className="section listings" id="listings">
      <div className="wrap">
        <div className="section-head">
          <div>
            <Reveal as="p" className="kicker">Handpicked for you</Reveal>
            <Reveal as="h2" delay={60}>Featured Listings</Reveal>
          </div>

          <Reveal className="filter-tabs" role="tablist" aria-label="Filter by property type" delay={120}>
            {tabs.map((t) => (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={filter.type === t}
                className={`filter-tab${filter.type === t ? ' active' : ''}`}
                onClick={() => setType(t)}
              >
                {t === 'All' ? 'All' : `${t}s`}
              </button>
            ))}
          </Reveal>
        </div>

        {(filter.query || !tabs.includes(filter.type)) && (
          <div className="filter-summary">
            Showing results
            {filter.type !== 'All' && <> for <strong>{filter.type}s</strong></>}
            {filter.query && <> matching <strong>&ldquo;{filter.query}&rdquo;</strong></>}
            <button type="button" onClick={clear}>
              <i className="fa-solid fa-xmark"></i> Clear
            </button>
          </div>
        )}

        {visible.length > 0 ? (
          <div className="listing-grid" key={`${filter.type}|${filter.query}`}>
            {visible.map((listing, i) => (
              <Reveal as="article" className="listing-cell" key={listing.slug} delay={i * 100}>
                <ListingCard
                  listing={listing}
                  saved={favorites.includes(listing.slug)}
                  onToggleSave={toggleFavorite}
                />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="listing-empty">
            <i className="fa-solid fa-house-circle-xmark"></i>
            <h3>No properties match that search yet</h3>
            <p>Tell us what you&rsquo;re after and we&rsquo;ll send you off-market options first.</p>
            <div className="listing-empty-actions">
              <button type="button" className="btn btn-outline-dark" onClick={clear}>
                Show all listings
              </button>
              <a href="#contact" className="btn btn-solid">Request a property</a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
