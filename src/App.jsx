import { useEffect, useState } from "react";
import AnnouncementBar from "./components/AnnouncementBar";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import { Shop, ProductDetail, Collections, About, Contact, Cart, Checkout, Legal } from "./pages/StorePages";

function RouteView() {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => {
    const onPop = () => setPath(window.location.pathname);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  useEffect(() => { window.scrollTo(0, 0); }, [path]);
  const navigate = (to) => { window.history.pushState({}, "", to); setPath(to); };
  const ctx = { navigate, path };
  if (path.startsWith("/product/")) return <ProductDetail {...ctx} />;
  if (path === "/shop") return <Shop {...ctx} />;
  if (path === "/collections") return <Collections {...ctx} />;
  if (path === "/about") return <About {...ctx} />;
  if (path === "/contact") return <Contact {...ctx} />;
  if (path === "/cart") return <Cart {...ctx} />;
  if (path === "/checkout") return <Checkout {...ctx} />;
  if (path === "/privacy" || path === "/terms") return <Legal {...ctx} />;
  return <Home />;
}

export default function App() {
  return <div className="app"><AnnouncementBar /><Header /><RouteView /><Footer />
    <a href="https://wa.me/9198XXXXXXXX" className="whatsapp-float" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">WhatsApp</a>
  </div>;
}