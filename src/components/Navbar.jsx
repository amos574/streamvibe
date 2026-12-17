export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar__brand">
        <span className="navbar__logo">STREAMVIBE</span>
        <span className="navbar__badge">HD</span>
      </div>
      <nav className="navbar__links" aria-label="Primary Navigation">
        <a href="#featured">Home</a>
        <a href="#trending">Trending</a>
        <a href="#comedy">Comedy</a>
        <a href="#scifi">Sci-Fi</a>
      </nav>
    </header>
  );
}