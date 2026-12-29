import { Story } from "../components/OrderKit";
import { useEffect, useState } from "react";
import { matchRug, products, roomName, roomsOf, ROOMS } from "../data/products";
import { SWATCH as swatch } from "../lib/autoTag";
import { money } from "../lib/store";
import { ownSize, priceFor, sizeGroups, sizeLabel } from "../data/sizes";
import "./shop.css";

const size = (p) => sizeGroups(p).flatMap(([, list]) => list);
const prices = [["Under ₹20,000", 0, 20000], ["₹20,000 - ₹50,000", 20000, 50000], ["₹50,000 - ₹1,00,000", 50000, 100000]];
const groups = [
  ["ready", "Availability", (p) => (p.ready ? "Ready To Ship" : null), ["Ready To Ship"]],
  ["size", "Size (cm)", size],
  ["color", "Color", (p) => (p.colors?.length ? p.colors : p.family)],
  ["multi", "Colour mix", (p) => (p.colors?.length > 1 ? "Multicolour" : p.colors?.length ? "Single colour" : null)],
  ["combo", "Colour combination", (p) => (p.colors?.length > 1 ? p.colors.slice(0, 2).join(" & ") : null)],
  ["tone", "Tone", (p) => p.tone],
  ["material", "Material", (p) => p.material],
  ["price", "Price range", (p) => prices.find(([, a, b]) => p.price >= a && p.price < b)?.[0], prices.map((x) => x[0])],
  ["shape", "Shape", (p) => p.shape],
  ["weave", "Weaving techniques", (p) => p.weave],
  ["style", "Style", (p) => p.style],
  ["pattern", "Pattern", (p) => p.pattern],
  ["designer", "Designer", (p) => p.designer],
  ["collection", "Collection", (p) => p.collection],
  ["room", "Room", roomsOf, ROOMS],
];
const values = ([, , get, fixed]) => fixed || [...new Set(products.flatMap(get).filter(Boolean))].sort((a, b) => a.localeCompare(b, "en", { numeric: true }));

export default function ShopPage({ path }) {
  const params = new URLSearchParams(window.location.search);
  const [picked, setPicked] = useState(() => {
    const start = {};
    for (const [from, key] of [["room", "room"], ["weave", "weave"], ["style", "style"], ["badge", "collection"]]) if (params.get(from)) start[key] = [key === "room" ? roomName(params.get(from)) : params.get(from)];
    for (const [key] of groups) if (params.getAll(key).length) start[key] = params.getAll(key);
    return start;
  });
  const [q, setQ] = useState(params.get("q") || "");
  const [sort, setSort] = useState(params.get("sort") || "");
  const [more, setMore] = useState(false);
  const [open, setOpen] = useState(false);
  const [liked, setLiked] = useState(() => { try { return JSON.parse(localStorage.getItem("vasnani-wishlist")) || []; } catch { return []; } });

  const toggle = (key, v) => setPicked((s) => ({ ...s, [key]: s[key]?.includes(v) ? s[key].filter((x) => x !== v) : [...(s[key] || []), v] }));
  const like = (id) => {
    const next = liked.includes(id) ? liked.filter((x) => x !== id) : [...liked, id];
    setLiked(next);
    try { localStorage.setItem("vasnani-wishlist", JSON.stringify(next)); } catch { /* storage blocked */ }
  };
  const list = products.filter((p) => matchRug(p, q.trim()) && groups.every(([key, , get]) => !picked[key]?.length || [].concat(get(p)).some((v) => picked[key].includes(v))));
  const chosen = (p) => picked.size?.find((s) => priceFor(p, s));
  const cost = (p) => (chosen(p) ? priceFor(p, chosen(p)) : p.price);
  useEffect(() => {
    const next = new URLSearchParams();
    for (const [key, list] of Object.entries(picked)) list.forEach((v) => next.append(key, v));
    if (q) next.set("q", q);
    if (sort) next.set("sort", sort);
    window.history.replaceState(window.history.state, "", window.location.pathname + (String(next) ? `?${next}` : ""));
  }, [picked, q, sort]);
  if (sort) list.sort((a, b) => (sort === "low" ? cost(a) - cost(b) : sort === "high" ? cost(b) - cost(a) : a.name.localeCompare(b.name)));
  const chips = groups.flatMap(([key]) => (picked[key] || []).map((v) => [key, v]));
  const clear = () => { setPicked({}); setQ(""); };

  return (
    <main className="shop">
      <header className="shop-hero">
        <div>
          <h1>{path === "/search" ? "Search rugs" : "Rugs woven by hand, chosen for your room"}</h1>
          <p>Filter by size, colour, material and weave.</p>
          <a href="/size-guide">Find your size</a>
        </div>
        {products.slice(0, 2).map((p) => <a key={p.id} href={`/product/${p.id}`}><img src={p.image} alt={p.name} /><span>{p.name}</span></a>)}
      </header>
      <div className="shop-body">
        <aside>
          <button type="button" className="shop-filter-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>FILTER BY {chips.length > 0 && `(${chips.length})`}</button>
          <div className={`shop-filters ${open ? "open" : ""}`}>
            <input type="search" aria-label="Search rugs" placeholder="Search rugs" value={q} onChange={(e) => setQ(e.target.value)} />
            {groups.map((g) => {
              const [key, title, get] = g;
              const all = values(g);
              if (!all.length) return null;
              return (
                <fieldset key={key}>
                  <legend>{title}</legend>
                  {(key === "size" && !more ? all.slice(0, 5) : all).map((v) => {
                    const count = products.filter((p) => [].concat(get(p)).includes(v)).length;
                    return (
                      <label key={v} className={count ? "" : "off"}>
                        <input type="checkbox" disabled={!count} checked={!!picked[key]?.includes(v)} onChange={() => toggle(key, v)} />
                        {key === "color" && <i style={{ background: swatch[v] }} />}{key === "size" ? sizeLabel(v) : v} <span>({count})</span>
                      </label>
                    );
                  })}
                  {key === "size" && all.length > 5 && <button type="button" className="shop-link" onClick={() => setMore(!more)}>{more ? "Show Less" : "Load More"}</button>}
                </fieldset>
              );
            })}
          </div>
        </aside>
        <section>
          <div className="shop-tools">
            <div className="shop-chips">
              {chips.map(([key, v]) => <button type="button" key={key + v} onClick={() => toggle(key, v)}>{key === "size" ? sizeLabel(v) : v} ✕</button>)}
              {(chips.length > 0 || q) && <button type="button" onClick={clear}>Clear all</button>}
              <span>{list.length} {list.length === 1 ? "rug" : "rugs"}</span>
            </div>
            <select aria-label="Sort by" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="">SORT BY</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="name">Name: A to Z</option>
            </select>
          </div>
          <div className="shop-grid">
            {list.map((p) => (
              <article key={p.id}>
                <div className="shop-photo">
                  <a href={`/product/${p.id}`}><img src={p.image} alt={p.name} loading="lazy" /></a>
                  <button type="button" aria-label={`Save ${p.name}`} aria-pressed={liked.includes(p.id)} onClick={() => like(p.id)}>{liked.includes(p.id) ? "♥" : "♡"}</button>
                </div>
                <a className="shop-room" href={"/contact?subject=" + encodeURIComponent("View in my room: " + p.name)}>View in your room ⛶</a>
                <h3><a href={`/product/${p.id}`}>{p.name}</a></h3>
                <p>{p.weave} - {p.material}</p><p>{chosen(p) ? sizeLabel(chosen(p)) : sizeLabel(ownSize(p))}</p><b>{money(cost(p))}</b>
              </article>
            ))}
          </div>
          {!list.length && <p>No rugs match these filters. <button type="button" className="shop-link" onClick={clear}>Clear all filters</button></p>}
        </section>
      </div>
    <div className="order"><Story image={4} title="Not sure which rug fits?">Tell us your room size and colours. <a href="/contact">Ask for advice</a></Story></div>
</main>
  );
}
