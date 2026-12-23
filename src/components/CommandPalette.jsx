import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { searchShows } from "../services/tvmaze";

export default function CommandPalette({ isOpen, onClose, initialShows = [] }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(initialShows.slice(0, 6));
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setResults(initialShows.slice(0, 6));
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen, initialShows]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      setResults(initialShows.slice(0, 6));
      return;
    }

    setLoading(true);
    const timer = setTimeout(() => {
      searchShows(trimmed)
        .then((data) => setResults(data.slice(0, 8)))
        .catch(() => setResults([]))
        .finally(() => setLoading(false));
    }, 250);

    return () => clearTimeout(timer);
  }, [query, initialShows]);

  if (!isOpen) return null;

  const handleSelect = (showId) => {
    onClose();
    navigate(`/show/${showId}`);
  };

  return (
    <div
      className="cmd-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Quick search command palette"
    >
      <div className="cmd-box" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-input-row">
          <span className="cmd-icon">⌘</span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to any live show (e.g. Breaking Bad, Arrow)..."
            className="cmd-input"
          />
          <button type="button" className="cmd-esc" onClick={onClose}>
            ESC
          </button>
        </div>

        <div className="cmd-results">
          {loading && <div className="cmd-empty">Searching TVMaze...</div>}
          {!loading && results.length === 0 && (
            <div className="cmd-empty">No shows found for "{query}".</div>
          )}
          {!loading &&
            results.map((show) => (
              <button
                key={show.id}
                type="button"
                className="cmd-item"
                onClick={() => handleSelect(show.id)}
              >
                <img
                  src={show.poster}
                  alt=""
                  className="cmd-item__img"
                />
                <div className="cmd-item__meta">
                  <div className="cmd-item__title">{show.title}</div>
                  <div className="cmd-item__sub">
                    ★ {show.rating} • {show.year} • {show.genre}
                  </div>
                </div>
                <span className="cmd-item__arrow">↵</span>
              </button>
            ))}
        </div>
      </div>
    </div>
  );
}