import { useEffect, useState } from "react";
import AnnouncementBar from "./components/AnnouncementBar";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import { Shop, ProductDetail, Collections, About, Contact, Cart, Checkout, Legal, SizeGuide, CareInstructions, ShippingReturns, FAQs } from "./pages/StorePages";
import { Locations, CustomRugs, Wholesale, Gallery, Projects, Testimonials, Careers, Team, Infrastructure, Blog, OrderTracking, Payments, Sitemap } from "./pages/AdditionalPages";

function RouteView() {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => {
    const onPop = () => setPath(window.location.pathname);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  useEffect(() => { window.scrollTo(0, 0); }, [path]);
  const ctx = { path };
  if (path.startsWith("/product/")) return <ProductDetail {...ctx} />;
  if (path === "/shop" || path === "/search") return <Shop {...ctx} />;
  if (path === "/collections") return <Collections {...ctx} />;
  if (path === "/about") return <About {...ctx} />;
  if (path === "/contact") return <Contact {...ctx} />;
  if (path === "/cart") return <Cart {...ctx} />;
  if (path === "/checkout") return <Checkout {...ctx} />;
  if (path === "/size-guide") return <SizeGuide />;
  if (path === "/care-instructions") return <CareInstructions />;
  if (path === "/shipping-returns") return <ShippingReturns />;
  if (path === "/faqs") return <FAQs />;
  if (path === "/locations") return <Locations />;
  if (path === "/custom-rugs") return <CustomRugs />;
  if (path === "/wholesale") return <Wholesale />;
  if (path === "/gallery") return <Gallery />;
  if (path === "/projects") return <Projects />;
  if (path === "/testimonials") return <Testimonials />;
  if (path === "/careers") return <Careers />;
  if (path === "/team") return <Team />;
  if (path === "/infrastructure") return <Infrastructure />;
  if (path === "/journal") return <Blog />;
  if (path === "/order-tracking") return <OrderTracking />;
  if (path === "/payments") return <Payments />;
  if (path === "/sitemap") return <Sitemap />;
  if (path === "/privacy" || path === "/terms") return <Legal {...ctx} />;
  return <Home />;
}

export default function App() {
  return <div className="app"><AnnouncementBar /><Header /><RouteView /><Footer /></div>;
}