import { useEffect, useState } from "react";
import AnnouncementBar from "./components/AnnouncementBar";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import { Portfolio, Conversations, RugResources } from "./pages/CommunityPages";
import { Shop, ProductDetail, Collections, About, Contact, Cart, Checkout, Legal, SizeGuide, CareInstructions, ShippingReturns, FAQs } from "./pages/StorePages";
import { Locations, CustomRugs, Wholesale, Gallery, Projects, Testimonials, Careers, Team, Infrastructure, Blog, OrderTracking, Payments, Sitemap, RugMaterials, WeavingTechniques, RugBuyingGuide, RugPlacement, RugStyles, RugGlossary, Sustainability, InteriorDesignGuide } from "./pages/AdditionalPages";

function RouteView() {
  const getRoutePath = () => window.location.pathname.replace(/^\/vasnani-rugs(?=\/|$)/, "") || "/";
  const [path, setPath] = useState(getRoutePath);
  useEffect(() => {
    const onPop = () => setPath(getRoutePath());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  useEffect(() => {
    window.scrollTo(0, 0);
    const pages = {
      "/": ["Vasnani Rugs | Thoughtful Rugs for Considered Spaces", "Explore rugs, collections and practical guides to materials, weaving, room placement and care from Vasnani Rugs."],
      "/shop": ["Shop Rugs | Vasnani Rugs", "Explore rugs by room, weave, colour and design. Compare available catalogue details and find a rug for your space."],
      "/rug-buying-guide": ["Rug Buying Guide | Vasnani Rugs", "A seven-step guide to choosing rug size, material, construction, colour and product specifications."],
      "/rug-materials": ["Rug Materials Guide | Vasnani Rugs", "Compare wool, cotton, silk, viscose, natural fibres and synthetic rug materials."],
      "/weaving-techniques": ["Rug Weaving Techniques | Vasnani Rugs", "Understand hand-knotted, hand-tufted, hand-loomed and flat-woven rug construction."],
      "/rug-placement": ["Rug Placement Guide | Vasnani Rugs", "Plan rug placement for living rooms, dining rooms, bedrooms, hallways and home offices."],
      "/rug-styles": ["Rug Styles & Patterns | Vasnani Rugs", "Explore traditional, geometric, abstract, minimal, tribal and natural rug design styles."],
      "/rug-glossary": ["Rug Glossary | Vasnani Rugs", "A clear reference to pile, warp, weft, knot density, backing and other rug terms."],
      "/sustainability": ["Rug Longevity & Responsible Buying | Vasnani Rugs", "Learn what to ask about materials, product life, repair, care and environmental claims."],
      "/interior-design-guide": ["Rug Specification Guide | Vasnani Rugs", "A practical rug specification checklist for designers, architects and project teams."]
    };
    const pageMeta = pages[path] || ["Vasnani Rugs | Rugs for Your Space", "Explore the Vasnani Rugs collection, product information and customer guides."];
    document.title = pageMeta[0];
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = pageMeta[1];
  }, [path]);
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
  if (path === "/rug-materials") return <RugMaterials />;
  if (path === "/weaving-techniques") return <WeavingTechniques />;
  if (path === "/rug-buying-guide") return <RugBuyingGuide />;
  if (path === "/rug-placement") return <RugPlacement />;
  if (path === "/rug-styles") return <RugStyles />;
  if (path === "/rug-glossary") return <RugGlossary />;
  if (path === "/sustainability") return <Sustainability />;
  if (path === "/interior-design-guide") return <InteriorDesignGuide />;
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
  if (path === "/portfolio") return <Portfolio />;
  if (path === "/conversations") return <Conversations />;
  if (path === "/rug-resources") return <RugResources />;
  if (path === "/privacy" || path === "/terms") return <Legal {...ctx} />;
  return <Home />;
}

export default function App() {
  useEffect(() => {
    const onInternalNavigation = (event) => {
      const anchor = event.target.closest?.("a[href]");
      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin || !url.pathname.startsWith("/") || url.pathname.startsWith("/vasnani-rugs/") || url.pathname === "/vasnani-rugs") return;
      event.preventDefault();
      const nextPath = url.pathname === "/" ? "/vasnani-rugs/" : "/vasnani-rugs" + url.pathname;
      window.history.pushState({}, "", nextPath + url.search + url.hash);
      window.dispatchEvent(new PopStateEvent("popstate"));
    };
    document.addEventListener("click", onInternalNavigation);
    return () => document.removeEventListener("click", onInternalNavigation);
  }, []);
  return <div className="app"><AnnouncementBar /><Header /><RouteView /><Footer /></div>;
}