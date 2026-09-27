export default function Hero() {
  const handleSearch = (e) => {
    e.preventDefault();
    document.getElementById('listings')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="top">
      <div className="hero-media" aria-hidden="true"></div>
      <div className="hero-overlay"></div>

      <div className="wrap hero-content">
        <p className="eyebrow">
          <i className="fa-solid fa-location-dot"></i> Burj Al Arab, Dubai, UAE
        </p>
        <h1>
          Discover Exceptional Properties
          <br />
          Across the UAE.
        </h1>
        <a href="#listings" className="btn btn-outline-light">
          Explore Now <i className="fa-solid fa-arrow-right"></i>
        </a>
      </div>

      <div className="wrap">
        <form className="search-bar" onSubmit={handleSearch}>
          <div className="search-field">
            <span className="field-label">
              <i className="fa-solid fa-location-dot"></i> Location
            </span>
            <input type="text" placeholder="Search Location" name="location" />
          </div>
          <div className="search-divider"></div>
          <div className="search-field">
            <span className="field-label">
              <i className="fa-solid fa-house"></i> Property Type
            </span>
            <select name="type" defaultValue="Apartment">
              <option>Apartment</option>
              <option>Villa</option>
              <option>Townhouse</option>
              <option>Penthouse</option>
            </select>
          </div>
          <div className="search-divider"></div>
          <div className="search-field">
            <span className="field-label">
              <i className="fa-solid fa-dollar-sign"></i> Budget
            </span>
            <input type="text" placeholder="Determine your budget" name="budget" />
          </div>
          <button type="submit" className="btn btn-solid search-submit">
            Explore Now <i className="fa-solid fa-arrow-right"></i>
          </button>
        </form>
      </div>
    </section>
  );
}
