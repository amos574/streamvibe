import { useEffect } from "react";

export default function ShowModal({
  show,
  onClose,
  isInWatchlist,
  onToggleWatchlist
}) {
  useEffect(() => {
    if (!show) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [show, onClose]);

  if (!show) return null;

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-show-title"
    >
      <div
        className="modal-card"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close modal"
        >
          ×
        </button>

        <div className="modal-grid">
          <img
            src={show.poster}
            alt={`${show.title} poster`}
            className="modal-poster"
          />

          <div className="modal-content">
            <span className="modal-genre">{show.genre}</span>
            <h2 id="modal-show-title" className="modal-title">
              {show.title}
            </h2>

            <div className="modal-meta">
              <span className="modal-rating">★ {show.rating}</span>
              <span>{show.year}</span>
              <span className="hero__pill">HD</span>
            </div>

            <p className="modal-description">
              {show.description ||
                `${show.title} is a featured ${show.genre.toLowerCase()} series from ${show.year} streaming now on StreamVibe.`}
            </p>

            <div className="modal-actions">
              <button
                type="button"
                className={`btn-watchlist ${isInWatchlist ? "is-added" : ""}`}
                onClick={() => onToggleWatchlist(show.id)}
              >
                {isInWatchlist ? "✓ Remove from Watchlist" : "+ Add to Watchlist"}
              </button>
              <button type="button" className="btn-secondary" onClick={onClose}>
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}