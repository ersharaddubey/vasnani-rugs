import { useEffect, useState } from "react";
import { getSiteContent } from "../lib/siteContent";

const img = (n) => `${import.meta.env.BASE_URL}home/${n}.jpg`;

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
    "modern",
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

  return (
    <main className="vh">
      <section className="vh-hero">
        <div className="vh-wrap vh-hero-grid">
          <div>
            <h1>{h.heroTitle}</h1>
            <p>{h.heroText}</p>
            <div className="vh-buttons">
              <a className="vh-btn green" href="/shop">{h.heroCtaPrimary || "Shop rugs"}</a>
              <a className="vh-btn outline" href="/custom-rugs">{h.heroCtaSecondary || "Custom enquiry"}</a>
            </div>
          </div>
          <img src={img("hero")} alt="Artisans washing a handmade rug" />
        </div>
      </section>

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
          <img src={img(image)} alt={title} />
        </section>
      ))}

      <div className="vh-title deals">
        <h2>{h.roomsTitle}</h2>
        <p>{h.roomsSub}</p>
      </div>
      <div className="vh-wrap vh-rooms">
        {rooms.map(([title, image, href, text]) => (
          <a href={href} key={title}>
            <img src={img(image)} alt={title} />
            <h3>{title}</h3>
            <p>{text}</p>
          </a>
        ))}
      </div>

      <section className="vh-wrap" style={{ padding: "40px 0 80px", textAlign: "center" }}>
        <h2 style={{ fontFamily: "Playfair Display, Georgia, serif", fontSize: "clamp(1.5rem,3vw,2rem)", marginBottom: 12 }}>{h.helpTitle}</h2>
        <p style={{ color: "#71695e", maxWidth: 520, margin: "0 auto 24px" }}>{h.helpText}</p>
        <div className="vh-buttons" style={{ justifyContent: "center" }}>
          <a className="vh-btn green" href="/rug-buying-guide">Buying guide</a>
          <a className="vh-btn outline" href="/contact">Talk to us</a>
        </div>
      </section>
    </main>
  );
}
