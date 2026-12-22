import { useState, useEffect } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    {
      label: "Shop",
      links: [
        { name: "All Rugs", href: "#shop" },
        { name: "Bestsellers", href: "#bestsellers" },
        { name: "New Arrivals", href: "#new" },
        { name: "Sale", href: "#sale" },
      ],
    },
    {
      label: "By Room",
      links: [
        { name: "Living Room", href: "#rooms" },
        { name: "Dining Room", href: "#rooms" },
        { name: "Bedroom", href: "#rooms" },
        { name: "Hallway", href: "#rooms" },
      ],
    },
    {
      label: "By Weave",
      links: [
        { name: "Hand Knotted", href: "#craft" },
        { name: "Hand Tufted", href: "#craft" },
        { name: "Hand Loom", href: "#craft" },
        { name: "Flat Weave", href: "#craft" },
      ],
    },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      <div className="header-inner">
        <a href="#" className="logo">
          <span className="logo-main">Vasnani</span>
          <span className="logo-sub">Rugs</span>
        </a>

        <nav className={`nav ${menuOpen ? "open" : ""}`}>
          {navItems.map((item) =>
            item.links ? (
              <div
                key={item.label}
                className="nav-item has-dropdown"
                onMouseEnter={() => setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button className="nav-link">
                  {item.label}
                  <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                    <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </button>
                <div className={`dropdown ${activeDropdown === item.label ? "show" : ""}`}>
                  {item.links.map((link) => (
                    <a key={link.name} href={link.href} onClick={() => setMenuOpen(false)}>
                      {link.name}
                    </a>
                  ))}
                </div>
              </div>
            ) : (
              <a
                key={item.label}
                href={item.href}
                className="nav-link"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            )
          )}
        </nav>

        <div className="header-actions">
          <button className="icon-btn" aria-label="Search">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.3-4.3" />
            </svg>
          </button>
          <button className="icon-btn cart-btn" aria-label="Cart">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 6h15l-1.5 9H8L6 6z" />
              <circle cx="9" cy="20" r="1.5" />
              <circle cx="18" cy="20" r="1.5" />
              <path d="M6 6L5 3H2" />
            </svg>
            <span className="cart-count">0</span>
          </button>
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            <span className={menuOpen ? "open" : ""}></span>
            <span className={menuOpen ? "open" : ""}></span>
            <span className={menuOpen ? "open" : ""}></span>
          </button>
        </div>
      </div>
    </header>
  );
}
