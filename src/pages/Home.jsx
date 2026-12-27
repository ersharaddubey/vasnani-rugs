import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";
import { getSiteContent } from "../lib/siteContent";

const photos = {
  modern: "https://images.unsplash.com/photo-1698936061086-2bf99c7b9fc5?auto=format&fit=crop&w=1200&q=70",
  knotted: "https://images.unsplash.com/photo-1600166898405-da9535204843?auto=format&fit=crop&w=1200&q=70",
  custom: "https://images.unsplash.com/photo-1695632953654-78815eee7296?auto=format&fit=crop&w=1200&q=70",
  living: "https://images.unsplash.com/photo-1693578616322-c8abe6c7393d?auto=format&fit=crop&w=1200&q=70",
  bedroom: "https://images.unsplash.com/photo-1714926618653-39de3cf5b691?auto=format&fit=crop&w=1200&q=70",
  hallway: "https://images.unsplash.com/photo-1594040226829-7f251ab46d80?auto=format&fit=crop&w=1200&q=70",
  dining: "https://images.unsplash.com/photo-1534889156217-d643df14f14a?auto=format&fit=crop&w=1200&q=70",
  bathroom: "https://images.unsplash.com/photo-1572427734891-5592aae758b2?auto=format&fit=crop&w=1200&q=70",
  stairs: "https://images.unsplash.com/photo-1603913996638-c01100417b4a?auto=format&fit=crop&w=1200&q=70",
  tufted: "https://images.unsplash.com/photo-1671576563965-23993d69eb17?auto=format&fit=crop&w=1200&q=70",
};
const img = (n) => photos[n];

const features = [
  [
    "Modern rugs with quiet confidence",
    "modern",
    "/shop?style=Modern",
    "Clean geometry, considered colour and a soft hand — modern rugs that support architecture instead of competing with it. Ideal when your furniture and art already lead the room.",
  ],
  [
    "Hand-knotted craft",
    "knotted",
    "/shop?weave=Hand%20Knotted",
    "Each knot is tied by hand for structure you can feel in the handle and see on the reverse. Chosen for living rooms and spaces where longevity matters as much as pattern.",
  ],
  [
    "Hand-tufted comfort",
    "tufted",
    "/shop?weave=Hand%20Tufted",
    "A plush surface with clearer production timelines than fine knotted work. Soft underfoot for bedrooms and lounge seating, finished with care at the edges and backing.",
  ],
  [
    "Custom rugs for exact spaces",
    "custom",
    "/custom-rugs",
    "Odd dimensions, villa staircases, hospitality corridors or a palette matched to stone and fabric — we specify construction, fibre and size in writing before weaving begins.",
  ],
];

const rooms = [
  ["Living rooms", "living", "/shop?room=Living%20Room", "Anchor seating so front legs rest on the rug. Medium-pile wool keeps conversation areas warm without fighting the rest of the interior."],
  ["Bedrooms", "bedroom", "/shop?room=Bedroom", "Extend beyond the sides and foot of the bed for a soft landing each morning. Comfortable wool blends suit year-round use."],
  ["Hallways", "hallway", "/shop?room=Hallway", "Runners that respect door swings and leave a slim border of floor. Dense, low profiles handle daily traffic."],
  ["Dining rooms", "dining", "/shop?room=Dining%20Room", "Size for chair pull-out — typically 60–75 cm beyond the table. Lower pile makes seating practical."],
  ["Bathrooms", "bathroom", "/contact?subject=Bathroom%20rugs", "Small, absorbent mats near basins and tubs. Ask us about fibres suited to occasional moisture."],
  ["Stairs", "stairs", "/contact?subject=Stair%20runners", "Stair runners improve traction on smooth treads. Custom lengths and secure installation planning available on enquiry."],
];

export default function Home() {
  const [c, setC] = useState(() => getSiteContent());
  useEffect(() => {
    const sync = () => setC(getSiteContent());
    window.addEventListener("site-content-change", sync);
    return () => window.removeEventListener("site-content-change", sync);
  }, []);
  const h = c.home;
  const shelf = (title, badge) => {
    const items = products.filter((p) => p.badge === badge).slice(0, 4);
    return items.length > 0 && (
      <section className="vh-wrap vh-shelf">
        <div className="vh-shelf-head"><h2>{title}</h2><a href={`/shop?badge=${badge}`}>View all</a></div>
        <div className="vh-shelf-grid">{items.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      </section>
    );
  };

  return (
    <main className="vh">
      <ul className="vh-wrap vh-trust">
        <li><b>Handmade</b>Knotted, tufted and flatwoven</li>
        <li><b>Custom sizes</b>Made on request</li>
        <li><b>Free shipping</b>On orders above ₹25,000</li>
        <li><b>Expert help</b>Call or WhatsApp us</li>
      </ul>

      {shelf("New arrivals", "New")}
      {shelf("Best sellers", "Bestseller")}

      <div className="vh-title">
        <h2>{h.collectionTitle}</h2>
        <p>{h.collectionSub}</p>
      </div>

      {features.map(([title, image, href, text], i) => (
        <section className={`vh-wrap vh-feature ${i % 2 ? "flip" : ""}`} key={title}>
          <div className="vh-copy">
            <h2>{title}</h2>
            <p>{text}</p>
            <div className="vh-buttons">
              <a className="vh-btn red" href={href}>Explore</a>
              <a className="vh-btn soft" href="/rug-buying-guide">Buying guide</a>
            </div>
          </div>
          <img src={img(image)} alt={title} loading="lazy" />
        </section>
      ))}

      <div className="vh-title deals">
        <h2>{h.roomsTitle}</h2>
        <p>{h.roomsSub}</p>
      </div>
      <div className="vh-wrap vh-rooms">
        {rooms.map(([title, image, href, text]) => (
          <a href={href} key={title}>
            <img src={img(image)} alt={title} loading="lazy" />
            <h3>{title}</h3>
            <p>{text}</p>
          </a>
        ))}
      </div>

      <section className="vh-wrap vh-pro">
        <h2>For designers, architects and projects</h2>
        <div>
          <a href="/custom-rugs"><h3>Custom sizing</h3><p>Share your dimensions, photos and preferred style for a written quote.</p></a>
          <a href="/wholesale"><h3>Trade and wholesale</h3><p>Send quantities, drawings and timelines for your project.</p></a>
          <a href="/interior-design-guide"><h3>Specification guide</h3><p>A practical rug checklist for designers and project teams.</p></a>
        </div>
      </section>

      <section className="vh-wrap" style={{ padding: "40px 0 80px", textAlign: "center" }}>
        <h2 style={{ fontSize: "clamp(1.5rem,3vw,2rem)", marginBottom: 12 }}>{h.helpTitle}</h2>
        <p style={{ color: "var(--color-muted)", maxWidth: 520, margin: "0 auto 24px" }}>{h.helpText}</p>
        <div className="vh-buttons" style={{ justifyContent: "center" }}>
          <a className="vh-btn green" href="/rug-buying-guide">Buying guide</a>
          <a className="vh-btn outline" href="/contact">Talk to us</a>
        </div>
      </section>
    </main>
  );
}
