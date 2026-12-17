import ShowCard from "./ShowCard";

export default function ShowRow({ id, title, shows }) {
  return (
    <section id={id} className="show-row">
      <h2 className="show-row__title">{title}</h2>
      <div className="show-row__scroller">
        {shows.map((show) => (
          <ShowCard key={show.id} show={show} />
        ))}
      </div>
    </section>
  );
}