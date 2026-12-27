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
  return (
    <main className="vh">
      <section className="vh-hero">
        <div className="vh-wrap vh-hero-grid">
          <div>
            <h1>Handmade rugs for rooms you actually live in</h1>
            <p>
              Vasanani Rugs brings handcrafted carpets — knotted, tufted and flatwoven — sized and specified for Indian homes, villas and considered commercial spaces. Measure once, choose fibre with intent, and let the textile settle the room.
            </p>
            <div className="vh-buttons">
              <a className="vh-btn green" href="/shop">Shop rugs</a>
              <a className="vh-btn outline" href="/custom-rugs">Custom enquiry</a>
            </div>
          </div>
          <img src={img("hero")} alt="Artisans washing a handmade rug" />
        </div>
      </section>

      <div className="vh-title">
        <h2>Explore the collection</h2>
        <p>From modern fields to classical structure — filter by room, weave and material in the shop.</p>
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
        <h2>Shop by room</h2>
        <p>Placement starts with how you use the space — not only the photograph of the rug.</p>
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
        <h2 style={{ fontFamily: "Playfair Display, Georgia, serif", fontSize: "clamp(1.5rem,3vw,2rem)", marginBottom: 12 }}>Not sure where to start?</h2>
        <p style={{ color: "#71695e", maxWidth: 520, margin: "0 auto 24px" }}>
          Read the buying guide, compare materials, or send a photo of your room — we will suggest sizes and constructions that fit.
        </p>
        <div className="vh-buttons" style={{ justifyContent: "center" }}>
          <a className="vh-btn green" href="/rug-buying-guide">Buying guide</a>
          <a className="vh-btn outline" href="/contact">Talk to us</a>
        </div>
      </section>
    </main>
  );
}
