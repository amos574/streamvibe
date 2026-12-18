import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ShowRow from "./components/ShowRow";
import ShowModal from "./components/ShowModal";
import { shows } from "./data/shows";

const GENRES = ["All", "Sci-Fi", "Drama", "Comedy", "Thriller"];

export default function App() {
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [selectedShow, setSelectedShow] = useState(null);
  const [watchlist, setWatchlist] = useState([]);

  const featuredShow = shows[0];

  const handleToggleWatchlist = (showId) => {
    setWatchlist((prev) =>
      prev.includes(showId)
        ? prev.filter((id) => id !== showId)
        : [...prev, showId]
    );
  };

  const watchlistShows = shows.filter((show) => watchlist.includes(show.id));
  const filteredShows =
    selectedGenre === "All"
      ? shows
      : shows.filter((show) => show.genre === selectedGenre);

  const trendingShows = shows.filter((show) => show.trending);
  const comedyShows = shows.filter((show) => show.genre === "Comedy");
  const sciFiShows = shows.filter((show) => show.genre === "Sci-Fi");

  return (
    <div className="app">
      <Navbar watchlistCount={watchlist.length} />

      <main>
        <Hero featured={featuredShow} />

        <div className="rows-container">
          <ShowRow
            id="watchlist"
            title="My Watchlist"
            shows={watchlistShows}
            onSelectShow={setSelectedShow}
            watchlist={watchlist}
            onToggleWatchlist={handleToggleWatchlist}
            emptyMessage="Your watchlist is empty. Click '+ Watchlist' on any show to save it here."
          />

          <section id="catalogue" className="genre-section">
            <div className="genre-bar" role="group" aria-label="Filter by genre">
              {GENRES.map((genre) => (
                <button
                  key={genre}
                  type="button"
                  className={`genre-btn ${
                    selectedGenre === genre ? "is-active" : ""
                  }`}
                  onClick={() => setSelectedGenre(genre)}
                >
                  {genre}
                </button>
              ))}
            </div>

            <ShowRow
              id="filtered"
              title={
                selectedGenre === "All"
                  ? "Browse All Shows"
                  : `${selectedGenre} Shows`
              }
              shows={filteredShows}
              onSelectShow={setSelectedShow}
              watchlist={watchlist}
              onToggleWatchlist={handleToggleWatchlist}
            />
          </section>

          <ShowRow
            id="trending"
            title="Trending Now"
            shows={trendingShows}
            onSelectShow={setSelectedShow}
            watchlist={watchlist}
            onToggleWatchlist={handleToggleWatchlist}
          />
          <ShowRow
            id="comedy"
            title="Comedy Hits"
            shows={comedyShows}
            onSelectShow={setSelectedShow}
            watchlist={watchlist}
            onToggleWatchlist={handleToggleWatchlist}
          />
          <ShowRow
            id="scifi"
            title="Sci-Fi & Tech"
            shows={sciFiShows}
            onSelectShow={setSelectedShow}
            watchlist={watchlist}
            onToggleWatchlist={handleToggleWatchlist}
          />
        </div>
      </main>

      <ShowModal
        show={selectedShow}
        onClose={() => setSelectedShow(null)}
        isInWatchlist={
          selectedShow ? watchlist.includes(selectedShow.id) : false
        }
        onToggleWatchlist={handleToggleWatchlist}
      />
    </div>
  );
}