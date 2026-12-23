import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Hero({
  featuredShows = [],
  watchlist = [],
  onToggleWatchlist,
  onWatchTrailer
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (featuredShows.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % featuredShows.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [featuredShows.length]);

  const featured = featuredShows[index];
  if (!featured) return null;

  const isInWatchlist = watchlist.includes(featured.id);

  const handlePrev = () => {
    setIndex((prev) =>
      prev === 0 ? featuredShows.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % featuredShows.length);
  };

  return (
    <section id="featured" className="hero hero--spotlight">
      <div className="hero__content" key={featured.id}>
        <span className="hero__tag">
          SPOTLIGHT {index + 1}/{featuredShows.length} •{" "}
          {featured.genre?.toUpperCase()}
        </span>
        <h1 className="hero__title">{featured.title}</h1>

        <div className="hero__meta">
          <span className="hero__rating">★ {featured.rating}</span>
          <span>{featured.year}</span>
          <span className="hero__pill">{featured.language || "English"}</span>
          <span className="hero__pill">HD</span>
        </div>

        <p className="hero__description">{featured.description}</p>

        <div className="modal-actions" style={{ marginTop: "1.35rem" }}>
          <Link
            to={`/show/${featured.id}`}
            className="btn-watchlist details-link-btn"
          >
            View Full Details →
          </Link>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => onWatchTrailer?.(featured)}
          >
            ▶ Watch Trailer
          </button>
          <button
            type="button"
            className={`btn-secondary ${isInWatchlist ? "is-added" : ""}`}
            onClick={() => onToggleWatchlist?.(featured.id)}
          >
            {isInWatchlist ? "✓ In Watchlist" : "+ Add to Watchlist"}
          </button>
        </div>

        {featuredShows.length > 1 && (
          <div className="hero__controls">
            <button
              type="button"
              className="hero__nav-btn"
              onClick={handlePrev}
              aria-label="Previous show"
            >
              ‹
            </button>
            <div className="hero__dots">
              {featuredShows.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  className={`hero__dot ${i === index ? "is-active" : ""}`}
                  onClick={() => setIndex(i)}
                  aria-label={`Show ${item.title}`}
                />
              ))}
            </div>
            <button
              type="button"
              className="hero__nav-btn"
              onClick={handleNext}
              aria-label="Next show"
            >
              ›
            </button>
          </div>
        )}
      </div>

      <div className="hero__player-wrapper">
        <img
          src={featured.backdrop || featured.poster}
          alt={`${featured.title} banner`}
          className="hero__video hero__image-fade"
          key={`img-${featured.id}`}
        />
      </div>
    </section>
  );
}