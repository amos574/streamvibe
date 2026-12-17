import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ShowRow from "./components/ShowRow";
import { shows } from "./data/shows";

export default function App() {
  const featuredShow = shows[0];
  const trendingShows = shows.filter((show) => show.trending);
  const comedyShows = shows.filter((show) => show.genre === "Comedy");
  const sciFiShows = shows.filter((show) => show.genre === "Sci-Fi");

  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero featured={featuredShow} />
        <div className="rows-container">
          <ShowRow id="trending" title="Trending Now" shows={trendingShows} />
          <ShowRow id="comedy" title="Comedy Hits" shows={comedyShows} />
          <ShowRow id="scifi" title="Sci-Fi & Tech" shows={sciFiShows} />
        </div>
      </main>
    </div>
  );
}