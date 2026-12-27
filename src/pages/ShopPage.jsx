import { useState } from "react";
import { products } from "../data/products";
import { money } from "../lib/store";
import "./shop.css";

const size = (p) => p.size.replace(" ft", "");
const prices = [["Under ₹20,000", 0, 20000], ["₹20,000 - ₹50,000", 20000, 50000], ["₹50,000 - ₹1,00,000", 50000, 100000]];
const swatch = { Blue: "#2f6690", Red: "#c0392b", Yellow: "#d99a1e", Pink: "#d57a9a", Green: "#5f8a55", Grey: "#8d8d92", Beige: "#c8ae85" };
const groups = [
  ["ready", "Availability", (p) => (p.ready ? "Ready To Ship" : null), ["Ready To Ship"]],
  ["size", "Size (ft.)", size],
  ["color", "Color", (p) => p.family],
  ["material", "Material", (p) => p.material],
  ["price", "Price range", (p) => prices.find(([, a, b]) => p.price >= a && p.price < b)?.[0], prices.map((x) => x[0])],
  ["shape", "Shape", (p) => p.shape],
  ["weave", "Weaving techniques", (p) => p.weave],
  ["style", "Style", (p) => p.style],
  ["pattern", "Pattern", (p) => p.pattern],
  ["designer", "Designer", (p) => p.designer],
  ["collection", "Collection", (p) => p.collection],
  ["room", "Room", (p) => p.category],
];
const values = ([, , get, fixed]) => fixed || [...new Set(products.map(get))].sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
const text = (p) => [p.name, p.category, p.weave, p.color, p.family, p.material, p.style, p.pattern, p.description].join(" ").toLowerCase();

export default function ShopPage({ path }) {
  const params = new URLSearchParams(window.location.search);
  const [picked, setPicked] = useState(() => {
    const start = {};
    for (const [from, key] of [["room", "room"], ["weave", "weave"], ["style", "style"], ["badge", "collection"]]) if (params.get(from)) start[key] = [params.get(from)];
    return start;
  });
  const [q, setQ] = useState(params.get("q") || "");
  const [sort, setSort] = useState("");
  const [more, setMore] = useState(false);
  const [open, setOpen] = useState(false);
  const [readMore, setReadMore] = useState(false);
  const [liked, setLiked] = useState(() => { try { return JSON.parse(localStorage.getItem("vasnani-wishlist")) || []; } catch { return []; } });

  const toggle = (key, v) => setPicked((s) => ({ ...s, [key]: s[key]?.includes(v) ? s[key].filter((x) => x !== v) : [...(s[key] || []), v] }));
  const like = (id) => {
    const next = liked.includes(id) ? liked.filter((x) => x !== id) : [...liked, id];
    setLiked(next);
    try { localStorage.setItem("vasnani-wishlist", JSON.stringify(next)); } catch { /* storage blocked */ }
  };
  const list = products.filter((p) => text(p).includes(q.trim().toLowerCase()) && groups.every(([key, , get]) => !picked[key]?.length || picked[key].includes(get(p))));
  if (sort) list.sort((a, b) => (sort === "low" ? a.price - b.price : sort === "high" ? b.price - a.price : a.name.localeCompare(b.name)));
  const chips = groups.flatMap(([key]) => (picked[key] || []).map((v) => [key, v]));
  const clear = () => { setPicked({}); setQ(""); };

  return (
    <main className="sp">
      <div className="sp-banner"><img src={`${import.meta.env.BASE_URL}home/hero.jpg`} alt="Artisans washing a rug" /></div>
      <div className="sp-head">
        <p className="sp-crumbs"><a href="/">Home</a> / <span>Rugs</span></p>
        <h1>{path === "/search" ? "Search rugs" : "Our Rugs"}</h1>
        <p>Handmade rugs in wool, silk, cotton and more.{readMore && " Explore hand knotted, hand tufted, hand loom and flat weave pieces. Filter by size, colour, material, price and style, and ask us for custom sizes."}</p>
        <button type="button" className="sp-link" onClick={() => setReadMore(!readMore)}>{readMore ? "Read Less" : "Read More"}</button>
      </div>
      <div className="sp-body">
        <aside>
          <button type="button" className="sp-filter-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>FILTER BY {chips.length > 0 && `(${chips.length})`}</button>
          <div className={`sp-filters ${open ? "open" : ""}`}>
            <input type="search" aria-label="Search rugs" placeholder="Search rugs" value={q} onChange={(e) => setQ(e.target.value)} />
            {groups.map((g) => {
              const [key, title, get] = g;
              const all = values(g);
              return (
                <fieldset key={key}>
                  <legend>{title}</legend>
                  {(key === "size" && !more ? all.slice(0, 5) : all).map((v) => {
                    const count = products.filter((p) => get(p) === v).length;
                    return (
                      <label key={v} className={count ? "" : "off"}>
                        <input type="checkbox" disabled={!count} checked={!!picked[key]?.includes(v)} onChange={() => toggle(key, v)} />
                        {key === "color" && <i style={{ background: swatch[v] }} />}{v} <span>({count})</span>
                      </label>
                    );
                  })}
                  {key === "size" && all.length > 5 && <button type="button" className="sp-link" onClick={() => setMore(!more)}>{more ? "Show Less" : "Load More"}</button>}
                </fieldset>
              );
            })}
          </div>
        </aside>
        <section>
          <div className="sp-tools">
            <div className="sp-chips">
              {chips.map(([key, v]) => <button type="button" key={key + v} onClick={() => toggle(key, v)}>{v} ✕</button>)}
              {(chips.length > 0 || q) && <button type="button" onClick={clear}>Clear all</button>}
              <span>{list.length} {list.length === 1 ? "rug" : "rugs"}</span>
            </div>
            <select aria-label="Sort by" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="">SORT BY</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="name">Name: A to Z</option>
            </select>
          </div>
          <div className="sp-grid">
            {list.map((p) => (
              <article key={p.id}>
                <div className="sp-photo">
                  <a href={`/product/${p.id}`}><img src={p.image} alt={p.name} loading="lazy" /></a>
                  <button type="button" aria-label={`Save ${p.name}`} aria-pressed={liked.includes(p.id)} onClick={() => like(p.id)}>{liked.includes(p.id) ? "♥" : "♡"}</button>
                </div>
                <a className="sp-room" href={"/contact?subject=" + encodeURIComponent("View in my room: " + p.name)}>View in your room ⛶</a>
                <h3><a href={`/product/${p.id}`}>{p.name}</a></h3>
                <p>{p.weave} - {p.material}</p><p>{p.size}</p><b>{money(p.price)}</b>
              </article>
            ))}
          </div>
          {!list.length && <p>No rugs match these filters. <button type="button" className="sp-link" onClick={clear}>Clear all filters</button></p>}
        </section>
      </div>
    </main>
  );
}
