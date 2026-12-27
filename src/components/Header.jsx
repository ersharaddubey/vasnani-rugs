import { useEffect, useState } from "react";
import { BASE, readCart } from "../lib/store";

const nav = [["Home", "/"], ["About Us", "/about"], ["Product", "/shop"], ["Account", "/account"], ["Custom-rugs", "/custom-rugs"]];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [, refresh] = useState(0);
  useEffect(() => {
    const update = () => { setOpen(false); refresh((n) => n + 1); };
    window.addEventListener("popstate", update);
    window.addEventListener("cart-change", update);
    return () => { window.removeEventListener("popstate", update); window.removeEventListener("cart-change", update); };
  }, []);
  const path = window.location.pathname.slice(BASE.length).replace(/\/+$/, "") || "/";
  const count = readCart().reduce((s, i) => s + i.qty, 0);
  return (
    <header className="vhd" id="top">
      <div className="vhd-top"><div className="vh-wrap">
        <div className="vhd-social"><a href="/portfolio" aria-label="Social profiles">⤳</a><a href="/portfolio#instagram" aria-label="Instagram">◎</a><a href="/portfolio#youtube" aria-label="YouTube">▶</a></div>
        <div className="vhd-contact">
          <a href="https://wa.me/919119602103" target="_blank" rel="noreferrer"><i>✆</i>+91 9119602103</a>
          <a href="mailto:Contact@Vasanani.com"><i>✉</i>Contact@Vasanani.com</a>
          <a href="https://wa.me/917042537799" target="_blank" rel="noreferrer"><i>✆</i>+91 7042537799</a>
        </div>
      </div></div>
      <div className="vhd-nav"><div className="vh-wrap">
        <a href="/" className="vhd-logo"><img src={`${import.meta.env.BASE_URL}home/logo.jpg`} alt="Vasanani home" /></a>
        <button type="button" className="vhd-menu" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>☰</button>
        <nav className={open ? "open" : ""} aria-label="Main navigation">
          {nav.map(([label, href]) => <a key={href} href={href} className={path === href ? "active" : ""}>{label}</a>)}
        </nav>
        <a href="/cart" className="vhd-icon" aria-label={`Cart, ${count} items`}>🛍<b>{count}</b></a>
        <a href="/search" className="vhd-icon" aria-label="Search">🔍︎</a>
      </div></div>
    </header>
  );
}
