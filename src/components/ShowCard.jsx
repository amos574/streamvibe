export default function ShowCard({ show }) {
  return (
    <article className="show-card">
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
      </div>
    </article>
  );
}