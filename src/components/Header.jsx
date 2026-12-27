import { useState, useEffect } from "react";
import { navigate, readCart } from "../lib/store";
import { products } from "../data/products";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const countCart = () => readCart().reduce((n, i) => n + i.qty, 0);
  const [count, setCount] = useState(countCart);
  useEffect(() => {
    const sync = () => setCount(countCart());
    window.addEventListener("cart-change", sync);
    window.addEventListener("storage", sync);
    return () => { window.removeEventListener("cart-change", sync); window.removeEventListener("storage", sync); };
  }, []);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  useEffect(() => {
    document.body.classList.toggle("menu-is-open", menuOpen);
    return () => document.body.classList.remove("menu-is-open");
  }, [menuOpen]);
  useEffect(() => {
    const onKey = (event) => { if (event.key === "Escape") { setSearchOpen(false); setMenuOpen(false); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => {
    const close = () => { setSearchOpen(false); setMenuOpen(false); };
    window.addEventListener("popstate", close);
    return () => window.removeEventListener("popstate", close);
  }, []);
  const nav = [["Shop","/shop"],["Collections","/collections"],["Rug guides","/rug-buying-guide"],["Custom rugs","/custom-rugs"],["Our story","/about"],["Contact","/contact"]];
  const matches = query.trim()
    ? products.filter(p => [p.name,p.category,p.weave,p.color,p.description].join(" ").toLowerCase().includes(query.trim().toLowerCase())).slice(0,4)
    : products.filter(p => p.badge === "Bestseller").slice(0,3);
  const submitSearch = (event) => {
    event.preventDefault();
    setSearchOpen(false);
    navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  };
  return (
    <header className={`header ${scrolled ? "scrolled" : ""} ${searchOpen ? "search-is-open" : ""}`} id="top">
      <div className="header-inner">
        <a href="/" className="logo" aria-label="Vasanani Rugs home"><span className="logo-main">Vasanani</span><span className="logo-sub">Rugs</span></a>
        <nav className={`nav ${menuOpen ? "open" : ""}`} aria-label="Main navigation">
          {nav.map(([label, href]) => <a key={href} href={href} className="nav-link" onClick={() => setMenuOpen(false)}>{label}</a>)}
          <a className="mobile-nav-extra" href="/rug-materials" onClick={() => setMenuOpen(false)}>Materials guide</a>
          <a className="mobile-nav-extra" href="/rug-placement" onClick={() => setMenuOpen(false)}>Rug placement</a>
          <a className="mobile-nav-extra" href="/faqs" onClick={() => setMenuOpen(false)}>Help & FAQs</a>
          <a className="mobile-nav-extra" href="/locations" onClick={() => setMenuOpen(false)}>Our locations</a>
        </nav>
        <div className="header-actions">
          <button className={`header-search-trigger ${searchOpen ? "active" : ""}`} type="button" onClick={() => setSearchOpen(v => !v)} aria-label={searchOpen ? "Close search" : "Search rugs"} aria-expanded={searchOpen}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></svg><span>Search</span>
          </button>
          <a className="icon-btn cart-btn" href="/cart" aria-label={`Shopping cart, ${count} items`}><span aria-hidden="true">Bag</span>{count > 0 && <span className="cart-count">{count}</span>}</a>
          <button className={`menu-toggle ${menuOpen ? "is-open" : ""}`} type="button" onClick={() => setMenuOpen(v => !v)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>
            <span/><span/><span/>
          </button>
        </div>
      </div>
      {searchOpen && <div className="header-search-panel">
        <div className="header-search-panel-inner">
          <div className="search-panel-heading"><div><span className="search-kicker">THE VASANANI EDIT</span><h2>Find a rug that feels right.</h2></div><button type="button" className="search-close" onClick={() => setSearchOpen(false)} aria-label="Close search">×</button></div>
          <form className="header-search-form" onSubmit={submitSearch}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></svg>
            <input autoFocus value={query} onChange={e => setQuery(e.target.value)} placeholder="Search by rug name, room, colour or weave" aria-label="Search by rug name, room, colour or weave"/>
            {query && <button type="button" onClick={() => setQuery("")}>Clear</button>}
            <button type="submit" className="search-submit">Explore</button>
          </form>
          <div className="search-suggestions">
            <span>{query.trim() ? "MATCHING RUGS" : "POPULAR PICKS"}</span>
            {matches.length ? matches.map(p => <a href={`/product/${p.id}`} key={p.id}><img src={p.image} alt=""/><span><b>{p.name}</b><small>{p.category} · {p.weave}</small></span><i>↗</i></a>) : <p>No close matches yet. Try a room, colour or weave.</p>}
          </div>
          <div className="search-quick-links"><a href="/shop">Shop all rugs ↗</a><a href="/rug-materials">Explore materials ↗</a><a href="/size-guide">Find your size ↗</a></div>
        </div>
      </div>}
    </header>
  );
}
