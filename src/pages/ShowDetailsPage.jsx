import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  fetchShowById,
  fetchShowCast,
  fetchShowEpisodes
} from "../services/tvmaze";

export default function ShowDetailsPage({
  watchlist,
  onToggleWatchlist,
  onWatchTrailer
}) {
  const { id } = useParams();
  const [show, setShow] = useState(null);
  const [cast, setCast] = useState([]);
  const [episodes, setEpisodes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");

    Promise.all([
      fetchShowById(id),
      fetchShowCast(id),
      fetchShowEpisodes(id)
    ])
      .then(([showData, castData, epData]) => {
        if (active) {
          setShow(showData);
          setCast(castData);
          setEpisodes(epData);
        }
      })
      .catch((err) => {
        if (active) setError(err.message || "Unable to load show details.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="page-state">
        <div className="spinner" />
        <p>Loading show details, cast & episodes...</p>
      </div>
    );
  }

  if (error || !show) {
    return (
      <div className="page-state">
        <h2>{error || "Show not found"}</h2>
        <Link to="/" className="btn-secondary details-link-btn">
          ← Back to Home
        </Link>
      </div>
    );
  }

  const isInWatchlist = watchlist.includes(show.id);

  return (
    <main className="details-page">
      <Link to="/" className="details-back">
        ← Back to Browse
      </Link>

      <div className="details-card">
        <img
          src={show.backdrop || show.poster}
          alt={`${show.title} poster`}
          className="details-poster"
        />

        <div className="details-info">
          <div className="details-genres">
            {(show.genres.length ? show.genres : [show.genre]).map((g) => (
              <span key={g} className="modal-genre">
                {g}
              </span>
            ))}
          </div>

          <h1 className="details-title">{show.title}</h1>

          <div className="modal-meta">
            <span className="modal-rating">★ {show.rating}</span>
            <span>{show.year}</span>
            <span>{show.runtime} min</span>
            <span className="hero__pill">{show.status}</span>
          </div>

          <p className="details-description">{show.description}</p>

          <div className="details-facts">
            <div>
              <span className="fact-label">Network</span>
              <span>{show.network}</span>
            </div>
            <div>
              <span className="fact-label">Language</span>
              <span>{show.language}</span>
            </div>
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className={`btn-watchlist ${isInWatchlist ? "is-added" : ""}`}
              onClick={() => onToggleWatchlist(show.id)}
            >
              {isInWatchlist
                ? "✓ Remove from Watchlist"
                : "+ Add to Watchlist"}
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => onWatchTrailer?.(show)}
            >
              ▶ Watch Trailer
            </button>
            {show.officialSite && (
              <a
                href={show.officialSite}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary details-link-btn"
              >
                Official Site ↗
              </a>
            )}
          </div>
        </div>
      </div>

      {cast.length > 0 && (
        <section className="details-section">
          <h2 className="show-row__title">Top Cast</h2>
          <div className="cast-grid">
            {cast.map((member) => (
              <div key={member.id} className="cast-card">
                <img
                  src={member.image}
                  alt={member.name}
                  className="cast-card__img"
                />
                <div className="cast-card__info">
                  <div className="cast-card__name">{member.name}</div>
                  <div className="cast-card__role">{member.character}</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {episodes.length > 0 && (
        <section className="details-section">
          <h2 className="show-row__title">Episode Guide</h2>
          <div className="episode-list">
            {episodes.map((ep) => (
              <div key={ep.id} className="episode-card">
                <span className="episode-num">
                  S{ep.season}E{ep.number}
                </span>
                <div className="episode-meta">
                  <div className="episode-title">{ep.name}</div>
                  <div className="episode-sub">
                    {ep.airdate || "TBA"} • {ep.runtime} min
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}