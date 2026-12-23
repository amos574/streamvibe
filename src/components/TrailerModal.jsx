import { useEffect } from "react";

// Real YouTube trailer video IDs for popular/spotlight TVMaze shows
const TRAILER_IDS = {
  "Under the Dome": "f_Y5YeYrqUk",
  "Person of Interest": "WYDWSNFAauQ",
  "Bitten": "8v0T9yN0p6s",
  "Arrow": "XQS7JkQmlx8",
  "True Detective": "fVQUcaO4AvE",
  "The 100": "ia1Fbg96vL0",
  "Homeland": "KyFmS3wRPCQ",
  "Glee": "5y_y1k7s4gM",
  "Revenge": "kL6r9R6X9nQ",
  "Grimm": "2rVy3RBJmNo",
  "Gotham": "0d1zpt6k5OI",
  "Lost Girl": "9lZ4V3r2G3Q",
  "The Flash": "Yj0l7iGKh8g",
  "Continuum": "9y7Y2W6W7qU",
  "Constantine": "uPE2oB6iW2Q",
  "Penny Dreadful": "YFXHfEqMcis",
  "The Strain": "D_4vG8f1c9E",
  "The Last Ship": "o8x9V7u1G8Y",
  "Breaking Bad": "HhesaQXLuRY",
  "Stranger Things": "b9EkMc79ZSU"
};

export default function TrailerModal({ show, onClose }) {
  useEffect(() => {
    if (!show) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [show, onClose]);

  if (!show) return null;

  const videoId = TRAILER_IDS[show.title];
  const youtubeSearchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(
    `${show.title} official trailer`
  )}`;

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${show.title} trailer`}
    >
      <div
        className="modal-card"
        style={{ maxWidth: "860px", width: "92%", padding: "1.5rem" }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close trailer"
        >
          ×
        </button>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "0.75rem",
            marginBottom: "1rem",
            paddingRight: "2.5rem"
          }}
        >
          <div>
            <span className="modal-genre">Official Trailer</span>
            <h2
              style={{
                fontSize: "1.4rem",
                fontWeight: 800,
                marginTop: "0.25rem"
              }}
            >
              {show.title}
            </h2>
          </div>

          <a
            href={
              videoId
                ? `https://www.youtube.com/watch?v=${videoId}`
                : youtubeSearchUrl
            }
            target="_blank"
            rel="noreferrer"
            className="btn-watchlist details-link-btn"
          >
            Open on YouTube ↗
          </a>
        </div>

        <div
          style={{
            width: "100%",
            aspectRatio: "16 / 9",
            borderRadius: "12px",
            overflow: "hidden",
            background: "#000",
            border: "1px solid rgba(255,255,255,0.12)"
          }}
        >
          {videoId ? (
            <iframe
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
              title={`${show.title} official trailer`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{ width: "100%", height: "100%", border: 0 }}
            />
          ) : (
            <video
              src={`${import.meta.env.BASE_URL}hero-trailer.mp4`}
              poster={show.backdrop || show.poster}
              controls
              autoPlay
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block"
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}