import { useState, useEffect } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  useEffect(() => {
    document.body.classList.toggle("menu-is-open", menuOpen);
    return () => document.body.classList.remove("menu-is-open");
  }, [menuOpen]);
  const nav = [["Shop","/shop"],["Collections","/collections"],["Custom rugs","/custom-rugs"],["Our story","/about"],["Contact","/contact"]];
  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`} id="top">
      <div className="header-inner">
        <a href="/" className="logo" aria-label="Vasnani Rugs home"><span className="logo-main">Vasnani</span><span className="logo-sub">Rugs</span></a>
        <nav className={`nav ${menuOpen ? "open" : ""}`} aria-label="Main navigation">
          {nav.map(([label, href]) => <a key={href} href={href} className="nav-link" onClick={() => setMenuOpen(false)}>{label}</a>)}
          <a className="mobile-nav-extra" href="/faqs" onClick={() => setMenuOpen(false)}>Help & FAQs</a>
          <a className="mobile-nav-extra" href="/locations" onClick={() => setMenuOpen(false)}>Our locations</a>
        </nav>
        <div className="header-actions">
          <a className="icon-btn" href="/search" aria-label="Search rugs"><span aria-hidden="true">⌕</span></a>
          <a className="icon-btn cart-btn" href="/cart" aria-label="Shopping cart"><span aria-hidden="true">Bag</span></a>
          <button className={`menu-toggle ${menuOpen ? "is-open" : ""}`} type="button" onClick={() => setMenuOpen(v => !v)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>
            <span/><span/><span/>
          </button>
        </div>
      </div>
    </header>
  );
}