function PageBanner() {
  return (
    <header className="page-banner">
      <div className="page-banner-content">
        <p className="banner-kicker">Operations</p>
        <h1 className="banner-title">Room Inventory &amp; Bookings</h1>
        <p className="banner-subtitle">
          Add rooms, adjust nightly rates, and track guest availability in one
          place.
        </p>
        <a href="#room-inventory" className="banner-cta">
          Manage Rooms
        </a>
      </div>
    </header>
  );
}

export default PageBanner;
