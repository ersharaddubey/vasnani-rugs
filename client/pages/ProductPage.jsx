import { useEffect, useState } from "react";
import { products } from "../data/products";
import { money, navigate, readCart, writeCart } from "../lib/store";
import { otherUnit, ownSize, priceFor, sizeGroups, sizeLabel, sqft } from "../data/sizes";
import RoomPreview from "../components/RoomPreview";
import "./product.css";

const ask = (text) => "/contact?subject=" + encodeURIComponent(text);
const Fold = ({ title, children, open }) => <details className="pp-fold" open={open}><summary>{title}</summary><div>{children}</div></details>;
const Card = ({ p }) => <a className="pp-card" href={`/product/${p.id}`}><img src={p.image} alt={p.name} loading="lazy" /><span>{p.name}</span><b>{money(p.price)}</b></a>;

export default function ProductPage({ path }) {
  const p = products.find((x) => x.id === Number(path.split("/")[2]));
  const [qty, setQty] = useState(1);
  const [pick, setPick] = useState("");
  const [recent] = useState(() => { try { return JSON.parse(localStorage.getItem("vasnani-recent")) || []; } catch { return []; } });
  useEffect(() => {
    if (!p) return;
    try { localStorage.setItem("vasnani-recent", JSON.stringify([p.id, ...recent.filter((i) => i !== p.id)].slice(0, 6))); } catch { /* storage blocked */ }
  }, [p, recent]);
  if (!p) return <main className="store-page"><div className="store-heading"><h1>Product not found</h1></div><a href="/shop">Return to shop</a></main>;

  const max = p.unique ? 1 : 10;
  const whatsapp = "https://wa.me/919119602103?text=" + encodeURIComponent("I am interested in " + p.name);
  const chosen = pick || ownSize(p);
  const price = priceFor(p, chosen);
  const add = () => {
    const cart = readCart();
    const found = cart.find((x) => x.id === p.id && x.size === chosen);
    if (found) found.qty = Math.min(max, found.qty + qty); else cart.push({ id: p.id, size: chosen, qty });
    writeCart(cart);
    navigate("/cart");
  };
  const seen = recent.filter((i) => i !== p.id).map((i) => products.find((x) => x.id === i)).filter(Boolean).slice(0, 4);
  const related = [...products].filter((x) => x.id !== p.id).sort((a, b) => (b.weave === p.weave) - (a.weave === p.weave)).slice(0, 4);

  return (
    <main className="pp">
      <div className="pp-wrap">
        <nav className="pp-crumbs" aria-label="Breadcrumb"><a href="/">Home</a> / <a href={`/shop?room=${encodeURIComponent(p.category)}`}>{p.category}</a> / <span>{p.name}</span></nav>
        <div className="pp-top">
          <section className="pp-left">
            <div className="pp-gallery">
              <div className="pp-main"><img src={p.image} alt={p.name} /></div>
            </div>
            <Fold title="Description"><p>{p.description}</p></Fold>
            <Fold title="Rug care & maintenance"><p>Vacuum gently, blot spills at once and avoid soaking. <a href="/care-instructions">Full care guide</a></p></Fold>
            <Fold title="Shipping details"><p>Orders above ₹25,000 ship free. We share the delivery estimate after you order. <a href="/shipping-returns">Shipping & refunds</a></p></Fold>
            <Fold title="Additional info"><p>{p.artisan ? `Woven by ${p.artisan.name}, ${p.artisan.village}, in about ${p.artisan.days} days. ` : ""}Handmade rugs can vary slightly in size and colour.</p></Fold>
          </section>
          <section>
            <h1>{p.name} {p.weave} Rug</h1>
            <p className="pp-tags"><span>✋ Handmade</span><span>🎨 {p.color}</span></p>
            <p className="pp-price">{money(price)} <small>for {sizeLabel(chosen)} ({otherUnit(chosen)})</small></p>
            {sizeGroups(p).map(([label, list]) => <div key={label}>
              <p className="pp-label">{label}, in feet</p>
              <div className="pp-sizes">{list.map((x) => <button type="button" key={x} className={chosen === x ? "on" : ""} aria-pressed={chosen === x} onClick={() => setPick(x)}>{x}<small>{money(priceFor(p, x))}</small></button>)}</div>
            </div>)}
            <p className="pp-note">{chosen === ownSize(p) ? "This is the listed size." : "Made to order in this size. We confirm the delivery time after you order."} <a href="#size-guide">Which size fits?</a></p>
            <div className="pp-qty">Quantity<span><button type="button" aria-label="Decrease" onClick={() => setQty(Math.max(1, qty - 1))}>−</button><b>{qty}</b><button type="button" aria-label="Increase" onClick={() => setQty(Math.min(max, qty + 1))}>+</button></span></div>
            <button type="button" className="pp-add" onClick={add}>Add to cart — {money(price * qty)}</button>
            <div className="pp-expert">
              <div><b>TALK TO OUR EXPERT</b><span><a href="tel:+919119602103">Call</a><a href={whatsapp} target="_blank" rel="noreferrer">WhatsApp</a><a className="dark" href={ask("Appointment for " + p.name)}>Book an appointment</a></span></div>
              <p>Ask us to help you find the right rug for your space.</p>
            </div>
            <dl className="pp-specs">
              <div><dt>PSFT</dt><dd>{money(Math.round(price / sqft(chosen)))} / sqft</dd></div>
              <div><dt>WEAVING</dt><dd>{p.weave}</dd></div>
              <div><dt>SIZE</dt><dd>{sizeLabel(chosen)}</dd></div>
              <div><dt>MATERIAL</dt><dd>{p.material}</dd></div>
            </dl>
            <p className="pp-tags"><a href="/custom-rugs">📦 Customised sizes</a><a href="/care-instructions">🔒 Care guidance</a><a href="/shipping-returns">🚚 Free delivery above ₹25,000</a></p>
          </section>
        </div>
      </div>
      <section className="pp-guide" id="size-guide">
        <div className="pp-wrap">
          <RoomPreview key={p.id} product={p} onPickSize={(size) => { setPick(size); window.scrollTo({ top: 0, behavior: "smooth" }); }} />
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
      <div className="pp-bar"><a href={whatsapp} target="_blank" rel="noreferrer">WhatsApp</a><button type="button" onClick={add}>Add {sizeLabel(chosen)} to cart</button></div>
    </main>
  );
}
