import { useEffect, useState } from "react";
import { products } from "../data/products";
import { money, navigate, readCart, writeCart } from "../lib/store";
import "./product.css";

const ask = (text) => "/contact?subject=" + encodeURIComponent(text);
const guides = {
  "Living Room": ["Let the front legs of the sofa rest on the rug so the seating area feels connected.", [["3×5", "Small accent"], ["5×8", "Compact seating"], ["8×10", "All furniture on rug"]]],
  "Dining Room": ["Leave enough rug around the table so chairs stay on it when pulled out.", [["5×8", "4 seater"], ["6×9", "6 seater"], ["9×12", "8 seater"]]],
  Bedroom: ["Extend the rug beyond the sides and foot of the bed for a soft landing.", [["4×6", "Bedside"], ["6×9", "Under double bed"], ["8×10", "Under king bed"]]],
  Hallway: ["Keep a border of floor on both sides and make sure doors open freely.", [["2.5×7", "Short passage"], ["2.5×8", "Runner"], ["2.5×10", "Long passage"]]],
};
const Fold = ({ title, children, open }) => <details className="pp-fold" open={open}><summary>{title}</summary><div>{children}</div></details>;
const Card = ({ p }) => <a className="pp-card" href={`/product/${p.id}`}><img src={p.image} alt={p.name} loading="lazy" /><span>{p.name}</span><b>{money(p.price)}</b></a>;

export default function ProductPage({ path }) {
  const p = products.find((x) => x.id === Number(path.split("/")[2]));
  const [qty, setQty] = useState(1);
  const [view, setView] = useState(0);
  const [pick, setPick] = useState("");
  const [room, setRoom] = useState(guides[p?.category] ? p.category : "Living Room");
  const [recent] = useState(() => { try { return JSON.parse(localStorage.getItem("vasnani-recent")) || []; } catch { return []; } });
  useEffect(() => {
    if (!p) return;
    try { localStorage.setItem("vasnani-recent", JSON.stringify([p.id, ...recent.filter((i) => i !== p.id)].slice(0, 6))); } catch { /* storage blocked */ }
  }, [p, recent]);
  if (!p) return <main className="store-page"><div className="store-heading"><h1>Product not found</h1></div><a href="/shop">Return to shop</a></main>;

  const max = p.unique ? 1 : 10;
  const [w, h] = p.size.replace(" ft", "").split("×").map(Number);
  const add = () => {
    const cart = readCart();
    const found = cart.find((x) => x.id === p.id);
    if (found) found.qty = Math.min(max, found.qty + qty); else cart.push({ id: p.id, qty });
    writeCart(cart);
    navigate("/cart");
  };
  // Detail views are zoomed areas of the one catalogue photo.
  const views = [["center", 1], ["left top", 2], ["center", 2.4], ["right bottom", 2]].map(([at, z]) => ({ transformOrigin: at, transform: `scale(${z})` }));
  const sizes = [...new Set([p.size.replace(" ft", ""), "4×6", "5×8", "6×9", "8×10", "9×12"])];
  const whatsapp = "https://wa.me/919119602103?text=" + encodeURIComponent("I am interested in " + p.name);
  const own = p.size.replace(" ft", "");
  const chosen = pick || own;
  const custom = chosen !== own;
  const sizeAsk = "https://wa.me/919119602103?text=" + encodeURIComponent(`Please share the price of ${p.name} in ${chosen} ft`);
  const seen = recent.filter((i) => i !== p.id).map((i) => products.find((x) => x.id === i)).filter(Boolean).slice(0, 5);
  const related = [...products].filter((x) => x.id !== p.id).sort((a, b) => (b.weave === p.weave) - (a.weave === p.weave)).slice(0, 5);

  return (
    <main className="pp">
      <div className="pp-wrap">
        <nav className="pp-crumbs" aria-label="Breadcrumb"><a href="/">Home</a> / <a href={`/shop?room=${encodeURIComponent(p.category)}`}>{p.category}</a> / <span>{p.name}</span></nav>
        <div className="pp-top">
          <section className="pp-left">
            <div className="pp-gallery">
              <div className="pp-thumbs">{views.map((style, i) => <button type="button" key={i} aria-label={`View ${i + 1}`} aria-pressed={view === i} onClick={() => setView(i)}><img src={p.image} style={style} className={i ? "zoom" : ""} alt="" /></button>)}</div>
              <div className="pp-main"><img src={p.image} style={views[view]} className={view ? "zoom" : ""} alt={p.name} /></div>
            </div>
            <Fold title="Description"><p>{p.description}</p></Fold>
            <Fold title="Rug care & maintenance"><p>Vacuum gently, blot spills at once and avoid soaking. <a href="/care-instructions">Full care guide</a></p></Fold>
            <Fold title="Shipping details"><p>Orders above ₹25,000 ship free. We share the delivery estimate after you order. <a href="/shipping-returns">Shipping & refunds</a></p></Fold>
            <Fold title="Additional info"><p>{p.artisan ? `Woven by ${p.artisan.name}, ${p.artisan.village}, in about ${p.artisan.days} days. ` : ""}Handmade rugs can vary slightly in size and colour.</p></Fold>
          </section>
          <section>
            <h1>{p.name} {p.weave} Rug</h1>
            <p className="pp-tags"><span>✋ Handmade</span><span>🎨 {p.color}</span></p>
            <p className="pp-price">{custom ? "Price on request" : money(p.price)}</p>
            <p className="pp-label">Size</p>
            <div className="pp-sizes">{sizes.map((s) => <button type="button" key={s} className={chosen === s ? "on" : ""} aria-pressed={chosen === s} onClick={() => setPick(s)}>{s} ft</button>)}</div>
            <p className="pp-note">{custom ? `${chosen} ft is made on request. Ask us for its price.` : "This size is listed at the price above."}</p>
            {custom ? <a className="pp-add" href={sizeAsk} target="_blank" rel="noreferrer">Ask price for {chosen} ft on WhatsApp</a> : <>
              <div className="pp-qty">Quantity<span><button type="button" aria-label="Decrease" onClick={() => setQty(Math.max(1, qty - 1))}>−</button><b>{qty}</b><button type="button" aria-label="Increase" onClick={() => setQty(Math.min(max, qty + 1))}>+</button></span></div>
              <button type="button" className="pp-add" onClick={add}>Add to cart</button>
            </>}
            <div className="pp-expert">
              <div><b>TALK TO OUR EXPERT</b><span><a href="tel:+919119602103">Call</a><a href={whatsapp} target="_blank" rel="noreferrer">WhatsApp</a><a className="dark" href={ask("Appointment for " + p.name)}>Book an appointment</a></span></div>
              <p>Ask us to help you find the right rug for your space.</p>
            </div>
            <dl className="pp-specs">
              <div><dt>PSFT</dt><dd>{custom ? "On request" : `${money(Math.round(p.price / (w * h)))} / sqft`}</dd></div>
              <div><dt>WEAVING</dt><dd>{p.weave}</dd></div>
              <div><dt>SIZE</dt><dd>{chosen} ft</dd></div>
              <div><dt>MATERIAL</dt><dd>{p.material}</dd></div>
            </dl>
            <p className="pp-tags"><a href="/custom-rugs">📦 Customised sizes</a><a href="/care-instructions">🔒 Care guidance</a><a href="/shipping-returns">🚚 Free delivery above ₹25,000</a></p>
          </section>
        </div>
      </div>
      <section className="pp-guide">
        <div className="pp-wrap pp-two">
          <div>
            <b>Rug Size Guide</b>
            <div className="pp-tabs">{Object.keys(guides).map((r) => <button type="button" key={r} aria-pressed={room === r} onClick={() => setRoom(r)}>{r}</button>)}</div>
            <h2>{room} Rug Size</h2><p>{guides[room][0]}</p>
          </div>
          <div className="pp-plans">{guides[room][1].map(([size, use], i) => <figure key={size}><i style={{ width: `${45 + i * 20}%` }} /><figcaption>{size} ft · {use}</figcaption></figure>)}</div>
        </div>
      </section>
      <div className="pp-wrap">
        <h2>Discover more of our collection</h2>
        <div className="pp-cards">{related.map((x) => <Card key={x.id} p={x} />)}</div>
        {seen.length > 0 && <><h2>Recently viewed products</h2><div className="pp-cards">{seen.map((x) => <Card key={x.id} p={x} />)}</div></>}
        <div className="pp-two pp-craft">
          <img src="https://images.unsplash.com/photo-1572123979839-3749e9973aba?auto=format&fit=crop&w=1200&q=70" alt="Colourful handmade rug" />
          <div><h2>Made by hand</h2><p>Each rug passes through skilled hands, from the loom to washing and finishing.</p><a className="pp-outline" href="/about">Explore our story</a></div>
        </div>
        <h2>Customer reviews</h2>
        <p>No reviews for this rug yet. <a href={ask("Review of " + p.name)}>Share your experience</a>.</p>
      </div>
      <div className="pp-bar"><a href={whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>{custom ? <a href={sizeAsk} target="_blank" rel="noreferrer">Ask price</a> : <button type="button" onClick={add}>Add to cart</button>}</div>
    </main>
  );
}
