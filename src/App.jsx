import { useEffect, useState } from "react";
import { Route, Routes, useNavigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ShowRow from "./components/ShowRow";
import ShowModal from "./components/ShowModal";
import TrailerModal from "./components/TrailerModal";
import CommandPalette from "./components/CommandPalette";
import ShowDetailsPage from "./pages/ShowDetailsPage";
import WatchlistPage from "./pages/WatchlistPage";
import { fetchShows, searchShows } from "./services/tvmaze";
import { shows as fallbackShows } from "./data/shows";

const GENRES = ["All", "Drama", "Sci-Fi", "Comedy", "Thriller", "Crime"];
const WATCHLIST_KEY = "streamvibe_watchlist";

export default function App() {
  const [shows, setShows] = useState(fallbackShows);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState(null);
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [selectedShow, setSelectedShow] = useState(null);
  const [trailerShow, setTrailerShow] = useState(null);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const [watchlist, setWatchlist] = useState(() => {
    try {
      const saved = localStorage.getItem(WATCHLIST_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(watchlist));
  }, [watchlist]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };

    const onScroll = () => {
      const total =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");

    fetchShows(36)
      .then((apiShows) => {
        if (active && apiShows.length > 0) {
          setShows(apiShows);
        }
      })
      .catch(() => {
        if (active) {
          setError("Live API unavailable — showing local catalogue.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      setSearchResults(null);
      return;
    }

    const timer = setTimeout(() => {
      searchShows(trimmed)
        .then((results) => setSearchResults(results))
        .catch(() => setSearchResults([]));
    }, 350);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleToggleWatchlist = (showId) => {
    setWatchlist((prev) =>
      prev.includes(showId)
        ? prev.filter((id) => id !== showId)
        : [...prev, showId]
    );
  };

  const handleSurpriseMe = () => {
    if (!shows.length) return;
    const pick = shows[Math.floor(Math.random() * shows.length)];
    navigate(`/show/${pick.id}`);
  };

  const spotlightShows = shows.slice(0, 5);
  const allKnownShows = searchResults
    ? [
        ...shows,
        ...searchResults.filter((r) => !shows.some((s) => s.id === r.id))
      ]
    : shows;
  const watchlistShows = allKnownShows.filter((show) =>
    watchlist.includes(show.id)
  );
  const activeList = searchResults ?? shows;
  const filteredShows =
    selectedGenre === "All"
      ? activeList
      : activeList.filter(
          (show) =>
            show.genre === selectedGenre ||
            show.genres?.includes(selectedGenre)
        );

  const trendingShows = shows.filter((show) => show.trending);
  const comedyShows = shows.filter(
    (show) => show.genre === "Comedy" || show.genres?.includes("Comedy")
  );
  const sciFiShows = shows.filter(
    (show) =>
      show.genre === "Sci-Fi" ||
      show.genres?.includes("Science-Fiction") ||
      show.genres?.includes("Sci-Fi")
  );

  return (
    <div className="app">
      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <Navbar
        watchlistCount={watchlist.length}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSurpriseMe={handleSurpriseMe}
      />

      <Routes>
        <Route
          path="/"
          element={
            <main>
              <Hero
                featuredShows={spotlightShows}
                watchlist={watchlist}
                onToggleWatchlist={handleToggleWatchlist}
                onWatchTrailer={setTrailerShow}
              />

              <div className="rows-container">
                {error && <div className="api-banner">{error}</div>}
                {loading && (
                  <div className="inline-loading">
                    <div className="spinner spinner--sm" />
                    <span>Fetching live catalogue from TVMaze...</span>
                  </div>
                )}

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
                  <div
                    className="genre-bar"
                    role="group"
                    aria-label="Filter by genre"
                  >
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
                      searchResults
                        ? `Search Results for "${searchQuery.trim()}"`
                        : selectedGenre === "All"
                        ? "Browse All Shows"
                        : `${selectedGenre} Shows`
                    }
                    shows={filteredShows}
                    onSelectShow={setSelectedShow}
                    watchlist={watchlist}
                    onToggleWatchlist={handleToggleWatchlist}
                    emptyMessage={
                      searchResults
                        ? `No shows found for "${searchQuery.trim()}".`
                        : "No shows match this genre."
                    }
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
          }
        />

        <Route
          path="/watchlist"
          element={
            <WatchlistPage
              shows={watchlistShows}
              watchlist={watchlist}
              onSelectShow={setSelectedShow}
              onToggleWatchlist={handleToggleWatchlist}
            />
          }
        />

        <Route
          path="/show/:id"
          element={
            <ShowDetailsPage
              watchlist={watchlist}
              onToggleWatchlist={handleToggleWatchlist}
              onWatchTrailer={setTrailerShow}
            />
          }
        />
      </Routes>

      <ShowModal
        show={selectedShow}
        onClose={() => setSelectedShow(null)}
        isInWatchlist={
          selectedShow ? watchlist.includes(selectedShow.id) : false
        }
        onToggleWatchlist={handleToggleWatchlist}
      />

      <TrailerModal
        show={trailerShow}
        onClose={() => setTrailerShow(null)}
      />

      <CommandPalette
        isOpen={cmdOpen}
        onClose={() => setCmdOpen(false)}
        initialShows={shows}
      />
    </div>
  );
}