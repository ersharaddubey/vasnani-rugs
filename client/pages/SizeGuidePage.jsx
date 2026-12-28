import { cm } from "../data/sizes";
import "./size-guide.css";

// Diagrams are top views drawn to scale: all numbers are centimetres.
const R = (x, y, w, h, c = "f", r = 8) => ({ x, y, w, h, c, r }); // x = centre, y = top edge
const dims = (size) => cm(size).replace(" cm", "").split(" × ").map(Number); // [short, long]

const sofa = (top, w = 210) => [R(0, top, w, 85), R(0, top, w, 24, "d")];
const living = (w) => (W, H) => [...sofa(-H / 2 - 50, w), R(0, -20, 110, 60, "t", 30)];
const sectional = (W, H) => [...sofa(-H / 2 - 40, 240), R(80, -H / 2 + 45, 80, 100), R(-40, -10, 100, 60, "t", 30)];
const bed = (w) => (W, H) => {
  const top = -H / 2 - 45;
  return [R(0, top, w, 198), R(0, top, w, 16, "d"), R(-w / 4, top + 24, w / 2 - 16, 34, "t"), R(w / 4, top + 24, w / 2 - 16, 34, "t"),
    R(0, top + 120, w, 60, "d", 4), R(-w / 2 - 28, top, 44, 44, "t"), R(w / 2 + 28, top, 44, 44, "t")];
};
const bedside = (W, H) => [R(0, -110, 152, 210), R(0, -110, 152, 16, "d")];
const dining = (w, h, perSide, ends, round) => () => {
  const chairs = [];
  for (let i = 0; i < perSide; i++) {
    const x = -w / 2 + (w / perSide) * (i + 0.5);
    chairs.push(R(x, -h / 2 - 32, 44, 44, "f", 14), R(x, h / 2 - 12, 44, 44, "f", 14));
  }
  if (ends) chairs.push(R(-w / 2 - 10, -22, 44, 44, "f", 14), R(w / 2 + 10, -22, 44, 44, "f", 14));
  return [...chairs, R(0, -h / 2, w, h, "t", round ? h / 2 : 10)];
};
const openPlan = (W, H) => [...sofa(-H / 2 - 40, 230), R(-W / 2 - 20, -60, 80, 80), R(W / 2 + 20, -60, 80, 80), R(0, -10, 130, 70, "t", 35)];
const counter = (W, H) => [R(0, -H / 2 - 75, W + 60, 60, "t"), R(0, -H / 2 - 66, 55, 40, "d")];
const door = (W, H) => [R(0, -H / 2 - 30, 110, 14, "d", 3)];
const passage = (W, H) => [R(0, -H / 2 - 30, W + 20, 12, "d", 2), R(0, H / 2 + 18, W + 20, 12, "d", 2)];
const desk = (W, H) => [R(0, -55, 130, 60, "t"), R(0, 15, 55, 55, "f", 20)];
const kids = (W, H) => [R(-W / 2 + 10, -H / 2 - 30, 90, 190), R(-W / 2 + 10, -H / 2 - 20, 60, 30, "t"), R(W / 2 - 40, -20, 40, 40, "d", 20)];

const ROOMS = [
  { id: "living", name: "Living room", tip: "Keep at least the front legs of the sofa and chairs on the rug.", items: [
    ["Small living room", "5×8", living(170)], ["Three-seater sofa", "6×9", living(210)], ["L-shaped sofa", "8×10", sectional]] },
  { id: "bedroom", name: "Bedroom", tip: "Let the rug show 45–90 cm at the sides and foot of the bed.", items: [
    ["Queen bed", "8×10", bed(152)], ["King bed", "9×12", bed(183)], ["Bedside runner", "2.5×6", bedside, 130]] },
  { id: "dining", name: "Dining room", tip: "Allow about 60 cm past the table so chairs stay on the rug when pulled out.", items: [
    ["4 seats", "8×10", dining(100, 100, 1, true, true)], ["6 seats", "9×12", dining(180, 90, 2, true)], ["8 seats", "10×14", dining(240, 100, 3, true)]] },
  { id: "hall", name: "Hall", tip: "In a large hall, size the rug to the seating group, not to the walls.", items: [
    ["Medium hall", "8×10", openPlan], ["Large hall", "9×12", openPlan], ["Very large or open plan", "10×14", openPlan]] },
  { id: "kitchen", name: "Kitchen", tip: "Choose a flat weave that is easy to clean, with a non-slip pad, clear of the stove flame.", items: [
    ["In front of the sink", "2×3", counter], ["Short counter", "2.5×6", counter], ["Long counter", "2.5×8", counter]] },
  { id: "entry", name: "Entry and passage", tip: "Check door clearance, and leave floor showing on both sides of a runner.", items: [
    ["Entrance", "3×5", door], ["Passage", "2.5×8", passage], ["Long corridor", "2.5×12", passage]] },
  { id: "study", name: "Study and kids room", tip: "Use a low pile under a desk chair so it rolls and slides easily.", items: [
    ["Home office", "5×8", desk], ["Small kids room", "5×7", kids], ["Large kids room", "6×9", kids]] },
];

function Plan({ title, size, furniture, offset = 0 }) {
  const [H, W] = dims(size);
  // A bedside runner lies along the bed, so it is drawn upright next to it.
  const rug = offset ? { x: offset - H / 2, y: -W / 2, w: H, h: W } : { x: -W / 2, y: -H / 2, w: W, h: H };
  return (
    <svg viewBox="-290 -215 580 400" role="img" aria-label={`${title}: top view with a ${cm(size)} rug`}>
      <rect className="sg-rug" x={rug.x} y={rug.y} width={rug.w} height={rug.h} rx="6" />
      <rect className="sg-rug-line" x={rug.x + 9} y={rug.y + 9} width={rug.w - 18} height={rug.h - 18} rx="3" />
      {furniture(W, H).map((p, i) => <rect key={i} className={`sg-${p.c}`} x={p.x - p.w / 2} y={p.y} width={p.w} height={p.h} rx={p.r} />)}
    </svg>
  );
}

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
