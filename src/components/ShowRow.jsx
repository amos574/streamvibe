import ShowCard from "./ShowCard";

export default function ShowRow({
  id,
  title,
  shows,
  onSelectShow,
  watchlist,
  onToggleWatchlist,
  emptyMessage
}) {
  return (
    <section id={id} className="show-row">
      <h2 className="show-row__title">{title}</h2>

      {shows.length === 0 ? (
        <div className="show-row__empty">
          {emptyMessage || "No shows match this selection."}
        </div>
      ) : (
        <div className="show-row__scroller">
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
    </section>
  );
}