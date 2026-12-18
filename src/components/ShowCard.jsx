export default function ShowCard({
  show,
  onSelect,
  isInWatchlist,
  onToggleWatchlist
}) {
  return (
    <article
      className="show-card show-card--interactive"
      onClick={() => onSelect(show)}
    >
      <div className="show-card__poster-wrap">
        <img
          src={show.poster}
          alt={`${show.title} poster`}
          className="show-card__poster"
          loading="lazy"
        />
        <span className="show-card__genre-badge">{show.genre}</span>
      </div>

      <div className="show-card__info">
        <h3 className="show-card__title">{show.title}</h3>
        <div className="show-card__meta">
          <span>{show.year}</span>
          <span className="show-card__rating">★ {show.rating}</span>
        </div>

        <button
          type="button"
          className={`show-card__watchlist-btn ${isInWatchlist ? "is-added" : ""}`}
          onClick={(event) => {
            event.stopPropagation();
            onToggleWatchlist(show.id);
          }}
        >
          {isInWatchlist ? "✓ Remove" : "+ Watchlist"}
        </button>
      </div>
    </article>
  );
}