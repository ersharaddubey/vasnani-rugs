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
    const items = products.filter((p) => p.badge === badge).slice(0, 3);
    return items.length > 0 && (
      <section className="vh-wrap vh-shelf">
        <div className="vh-shelf-head"><h2>{title}</h2><a href={`/shop?badge=${badge}`}>View all</a></div>
        <div className="vh-shelf-grid">{items.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      </section>
    );
  };

  const head = (eyebrow, title, script) => (
    <div className="lm-title"><span>{eyebrow}</span><h2>{title} {script && <em>{script}</em>}</h2></div>
  );
  const services = [
    ["◇", "Hand-knotted rugs", "knotted", "/shop?weave=Hand%20Knotted", "Tied by hand, for rooms where longevity matters."],
    ["❖", "Hand-tufted comfort", "tufted", "/shop?weave=Hand%20Tufted", "A plush, soft surface for bedrooms and lounges."],
    ["✎", "Custom rugs", "custom", "/custom-rugs", "Your size, palette and fibre, confirmed in writing."],
    ["▦", "Trade and wholesale", "living", "/wholesale", "Support for designers, hotels and projects."],
  ];
  const steps = [["Discover", "Share your room and needs"], ["Select", "Choose weave, size and colour"], ["Confirm", "Get the details in writing"], ["Make", "We prepare your rug"], ["Enjoy", "Lay it down at home"]];
  const faqs = [
    ["How do I choose the right size?", "In a living room, keep at least the front legs of the seating on the rug. In a dining room, allow 60–75 cm beyond the table.", "/size-guide"],
    ["Can I order a custom size?", "Yes. Share your dimensions, photos and preferred style for a written quote.", "/custom-rugs"],
    ["How should I care for my rug?", "Care depends on fibre and weave. Our care page explains routine cleaning and spills.", "/care-instructions"],
    ["Is shipping free?", "Shipping is free on orders above ₹25,000.", "/shipping-returns"],
  ];

  return (
    <main className="vh lm">
      <ul className="vh-wrap lm-trust">
        <li><b>Handmade</b>Knotted, tufted and flatwoven</li>
        <li><b>Custom sizes</b>Made on request</li>
        <li><b>Free shipping</b>On orders above ₹25,000</li>
        <li><b>Expert help</b>Call or WhatsApp us</li>
      </ul>

      {head("What we do", "Thoughtful rugs for", "how you live.")}
      <div className="vh-wrap lm-cards">
        {services.map(([icon, title, image, href, text]) => (
          <a className="lm-card" href={href} key={title}>
            <i aria-hidden="true">{icon}</i>
            <img src={img(image)} alt={title} loading="lazy" />
            <h3>{title}</h3><p>{text}</p><span>Learn more →</span>
          </a>
        ))}
      </div>

      {shelf("New arrivals", "New")}
      {shelf("Best sellers", "Bestseller")}

      {head(h.roomsSub, h.roomsTitle)}
      <div className="vh-wrap lm-rooms">
        {rooms.map(([title, image, href, text]) => (
          <a href={href} key={title}><img src={img(image)} alt={title} loading="lazy" /><h3>{title}</h3><p>{text}</p></a>
        ))}
      </div>

      <section className="vh-wrap lm-story">
        <span className="vx-frame vx-blob"><img className="lm-blob" src={img("modern")} alt="Modern rug in a living space" loading="lazy" /></span>
        <div>
          <span className="lm-eyebrow">Our craft</span>
          <h2>Designing floors with heart.</h2>
          <p>A rug sets the mood of a room. We help you weigh weave, fibre, colour and size so the piece you choose suits the way you live.</p>
          <a href="/about">More about us →</a>
        </div>
        <span className="vx-frame vx-blob alt"><img className="lm-blob alt" src={img("hallway")} alt="Runner in a hallway" loading="lazy" /></span>
      </section>

      <section className="lm-band">
        {head("Our process", "A simple process.", "A lovely result.")}
        <ol className="vh-wrap lm-steps">{steps.map(([t, d]) => <li key={t}><b>{t}</b>{d}</li>)}</ol>
      </section>

      {head("Good to know", "Questions, answered.")}
      <div className="vh-wrap lm-faq">
        {faqs.map(([q, a, href]) => <details key={q}><summary>{q}</summary><p>{a} <a href={href}>Read more →</a></p></details>)}
      </div>

      <section className="vh-wrap lm-cta">
        <div><h2>{h.helpTitle}</h2><p>{h.helpText}</p></div>
        <a href="/contact">Talk to us →</a>
      </section>
    </main>
  );
}
