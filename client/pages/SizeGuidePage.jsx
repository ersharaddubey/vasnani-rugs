import { cm } from "../data/sizes";
import { Plan, ROOMS } from "../components/RoomPlan";

export default function SizeGuide() {
  return (
    <main className="store-page sg">
      <div className="store-heading"><h1>Rug size guide</h1></div>
      <p className="sg-intro">Best sizes for each part of your home. Measure your room first and mark the outline on the floor with tape.</p>
      <nav className="sg-nav" aria-label="Rooms">{ROOMS.map((r) => <a key={r.id} href={`#${r.id}`}>{r.name}</a>)}</nav>
      {ROOMS.map((room) => (
        <section key={room.id} id={room.id} className="sg-room">
          <h2>{room.name}</h2>
          <p>{room.tip}</p>
          <div className="sg-grid">
            {room.items.map(([title, size, furniture, offset]) => (
              <article key={title} className="sg-card">
                <h3>{title}</h3>
                <Plan title={title} size={size} furniture={furniture} offset={offset} />
                <b>{cm(size)}</b>
                <span>{size} ft</span>
              </article>
            ))}
          </div>
        </section>
      ))}
      <p className="sg-intro">Handmade sizes can vary slightly. For a custom size, <a href="/contact">send us a floor sketch</a>.</p>
    </main>
  );
}
