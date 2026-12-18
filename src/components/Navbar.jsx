export default function Navbar({ watchlistCount = 0 }) {
  return (
    <header className="navbar">
      <div className="navbar__brand">
        <span className="navbar__logo">STREAMVIBE</span>
        <span className="navbar__badge">HD</span>
      </div>
      <nav className="navbar__links" aria-label="Primary Navigation">
        <a href="#featured">Home</a>
        <a href="#watchlist" className="navbar__watchlist-link">
          Watchlist
          <span className="navbar__count">{watchlistCount}</span>
        </a>
        <a href="#catalogue">Browse</a>
        <a href="#trending">Trending</a>
      </nav>
    </header>
  );
}