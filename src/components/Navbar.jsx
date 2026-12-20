import { Link } from "react-router-dom";

export default function Navbar({
  watchlistCount = 0,
  searchQuery = "",
  onSearchChange,
  onSurpriseMe
}) {
  return (
    <header className="navbar">
      <Link to="/" className="navbar__brand navbar__brand--link">
        <span className="navbar__logo">STREAMVIBE</span>
        <span className="navbar__badge">HD</span>
      </Link>

      <div className="navbar__search">
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search live TV shows..."
          aria-label="Search TV shows"
        />
        {searchQuery && (
          <button
            type="button"
            className="navbar__search-clear"
            onClick={() => onSearchChange("")}
            aria-label="Clear search"
          >
            ×
          </button>
        )}
      </div>

      <nav className="navbar__links" aria-label="Primary Navigation">
        {onSurpriseMe && (
          <button
            type="button"
            className="navbar__surprise-btn"
            onClick={onSurpriseMe}
          >
            🎲 Surprise Me
          </button>
        )}
        <Link to="/">Home</Link>
        <Link to="/watchlist" className="navbar__watchlist-link">
          Watchlist
          <span className="navbar__count">{watchlistCount}</span>
        </Link>
      </nav>
    </header>
  );
}