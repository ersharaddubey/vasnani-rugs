import { useState, useEffect } from "react";
export default function Header() {
  const [scrolled,setScrolled]=useState(false), [menuOpen,setMenuOpen]=useState(false);
  useEffect(()=>{const fn=()=>setScrolled(window.scrollY>20);window.addEventListener("scroll",fn);return()=>window.removeEventListener("scroll",fn)},[]);
  const nav=[["Shop","/shop"],["Collections","/collections"],["About","/about"],["Contact","/contact"]];
  return <header className={`header ${scrolled?"scrolled":""}`}><div className="header-inner">
    <a href="/" className="logo"><span className="logo-main">Vasnani</span><span className="logo-sub">Rugs</span></a>
    <nav className={`nav ${menuOpen?"open":""}`}>{nav.map(([label,href])=><a key={href} href={href} className="nav-link" onClick={()=>setMenuOpen(false)}>{label}</a>)}</nav>
    <div className="header-actions"><a className="icon-btn" href="/shop" aria-label="Search">⌕</a><a className="icon-btn cart-btn" href="/cart" aria-label="Cart">♧</a>
    <button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Menu"><span/><span/><span/></button></div>
  </div></header>;
}