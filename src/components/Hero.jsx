export default function Hero({ featured }) {
  return (
    <section id="featured" className="hero">
      <div className="hero__content">
        <div className="hero__tag">FEATURED PREMIERE • {featured.genre.toUpperCase()}</div>
        <h1 className="hero__title">{featured.title}</h1>
        <div className="hero__meta">
          <span className="hero__rating">★ {featured.rating}</span>
          <span>{featured.year}</span>
          <span className="hero__pill">4K Ultra HD</span>
        </div>
        <p className="hero__description">
          When an encrypted signal breaches a global orbital relay, a rogue systems engineer has 24 hours to decode the transmission before the network goes dark.
        </p>
      </div>

      <div className="hero__player-wrapper">
        <video
          className="hero__video"
          controls
          preload="metadata"
          poster={featured.poster}
        >
          <source src="/hero-trailer.mp4" type="video/mp4" />
          <source
            src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
            type="video/mp4"
          />
          Your browser does not support the HTML5 video tag.
        </video>
      </div>
    </section>
  );
}