import { Link } from "react-router-dom";
import ShowCard from "../components/ShowCard";

export default function WatchlistPage({
  shows,
  watchlist,
  onSelectShow,
  onToggleWatchlist
}) {
  return (
    <main className="watchlist-page">
      <div className="watchlist-page__header">
        <div>
          <h1 className="show-row__title">My Watchlist</h1>
          <p className="watchlist-page__sub">
            {shows.length} {shows.length === 1 ? "show" : "shows"} saved locally
          </p>
        </div>
        <Link to="/" className="btn-secondary details-link-btn">
          ← Browse Shows
        </Link>
      </div>

      {shows.length === 0 ? (
        <div className="show-row__empty">
          Your watchlist is empty. Browse shows on the home page and click{" "}
          <strong>+ Watchlist</strong> to save them here.
        </div>
      ) : (
        <div className="show-grid">
          {shows.map((show) => (
            <ShowCard
              key={show.id}
              show={show}
              onSelect={onSelectShow}
              isInWatchlist={watchlist.includes(show.id)}
              onToggleWatchlist={onToggleWatchlist}
            />
          ))}
        </div>
      )}
    </main>
  );
}