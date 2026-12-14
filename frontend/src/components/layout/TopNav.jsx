function TopNav({ isApiConnected }) {
  return (
    <nav className="top-nav">
      <div className="top-nav-inner">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 21h18" />
              <path d="M5 21V7l8-4v18" />
              <path d="M19 21V11l-6-4" />
              <path d="M9 9v.01" />
              <path d="M9 12v.01" />
              <path d="M9 15v.01" />
              <path d="M9 18v.01" />
            </svg>
          </span>
          <div className="brand-copy">
            <span className="brand-title">Hotel Room Manager</span>
            <span className="brand-subtitle">Front Desk</span>
          </div>
        </div>

        <div className="top-nav-actions">
          <div className="nav-links">
            <a href="#room-form" className="nav-link">
              Add Room
            </a>
            <a href="#room-inventory" className="nav-link">
              Rooms
            </a>
          </div>

          <span
            className={`connection-badge ${
              isApiConnected ? "connection-online" : "connection-offline"
            }`}
          >
            <span className="status-dot" aria-hidden="true" />
            {isApiConnected ? "API Connected" : "API Offline"}
          </span>
        </div>
      </div>
    </nav>
  );
}

export default TopNav;
