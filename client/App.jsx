import { products } from "./data/products";
import { lazy, Suspense, useEffect, useState } from "react";
import AnnouncementBar from "./components/AnnouncementBar";
import Header from "./components/Header";
import Footer from "./components/Footer";
import PageBoxes from "./components/PageBoxes";
import PageSlider from "./components/PageSlider";
import Home from "./pages/Home";
import { Portfolio, Conversations, RugResources } from "./pages/CommunityPages";
import { Collections, About, Contact, Cart, Legal, CareInstructions, ShippingReturns, FAQs } from "./pages/StorePages";
import SizeGuide from "./pages/SizeGuidePage";
import ProductDetail from "./pages/ProductPage";
import Shop from "./pages/ShopPage";
import { Checkout, PaymentStatus } from "./pages/PaymentPages";
import { meta as pageTitles } from "./data/meta";
import { BASE, navigate } from "./lib/store";
import { Locations, CustomRugs, Wholesale, Gallery, Projects, Testimonials, Careers, Team, Infrastructure, Blog, OrderTracking, Payments, Sitemap, RugMaterials, WeavingTechniques, RugBuyingGuide, RugPlacement, RugStyles, RugGlossary, Sustainability, InteriorDesignGuide } from "./pages/AdditionalPages";
// Browser-side password only: product/content edits stay in this browser; uploads need the server ADMIN_KEY.
const AdminPage = lazy(() => import("./pages/AdminPage"));

function RouteView() {
  const getRoutePath = () => window.location.pathname.slice(BASE.length).replace(/\/+$/, "") || "/";
  const [path, setPath] = useState(getRoutePath);
  const [search, setSearch] = useState(window.location.search);
  useEffect(() => {
    const onPop = () => { setPath(getRoutePath()); setSearch(window.location.search); };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  useEffect(() => {
    const target = window.location.hash && document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView(); else window.scrollTo(0, 0);
    const pages = {
      "/": ["Vasanani Rugs | Thoughtful Rugs for Considered Spaces", "Explore rugs, collections and practical guides to materials, weaving, room placement and care from Vasanani Rugs."],
      "/shop": ["Shop Rugs | Vasanani Rugs", "Explore rugs by room, weave, colour and design. Compare available catalogue details and find a rug for your space."],
      "/rug-buying-guide": ["Rug Buying Guide | Vasanani Rugs", "A seven-step guide to choosing rug size, material, construction, colour and product specifications."],
      "/rug-materials": ["Rug Materials Guide | Vasanani Rugs", "Compare wool, cotton, silk, viscose, natural fibres and synthetic rug materials."],
      "/weaving-techniques": ["Rug Weaving Techniques | Vasanani Rugs", "Understand hand-knotted, hand-tufted, hand-loomed and flat-woven rug construction."],
      "/rug-placement": ["Rug Placement Guide | Vasanani Rugs", "Plan rug placement for living rooms, dining rooms, bedrooms, hallways and home offices."],
      "/rug-styles": ["Rug Styles & Patterns | Vasanani Rugs", "Explore traditional, geometric, abstract, minimal, tribal and natural rug design styles."],
      "/rug-glossary": ["Rug Glossary | Vasanani Rugs", "A clear reference to pile, warp, weft, knot density, backing and other rug terms."],
      "/sustainability": ["Rug Longevity & Responsible Buying | Vasanani Rugs", "Learn what to ask about materials, product life, repair, care and environmental claims."],
      "/interior-design-guide": ["Rug Specification Guide | Vasanani Rugs", "A practical rug specification checklist for designers, architects and project teams."],
      "/admin": ["Admin | Vasanani Rugs", "Product catalogue admin for Vasanani Rugs."],
      "/admin/bulk-upload": ["Bulk Product Upload | Vasanani Admin", "Bulk folder scan, mapping and product preview for Vasanani Rugs."]
    };
    const rug = path.startsWith("/product/") && products.find((x) => x.id === Number(path.split("/")[2]));
    const pageMeta = (rug && [`${rug.name} ${rug.weave} Rug | Vasanani Rugs`, String(rug.description || "").slice(0, 160)]) || pageTitles[path] || pages[path] || ["Vasanani Rugs | Rugs for Your Space", "Explore the Vasanani Rugs collection, product information and customer guides."];
    document.title = pageMeta[0];
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = pageMeta[1];
  }, [path, search]);
  useEffect(() => {
    const jump = () => document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
    window.addEventListener("popstate", jump);
    return () => window.removeEventListener("popstate", jump);
  }, []);
  const ctx = { path, key: path + search };
  if (path.startsWith("/product/")) return <ProductDetail {...ctx} />;
  if (path === "/shop" || path === "/search") return <Shop {...ctx} />;
  if (path === "/collections") return <Collections {...ctx} />;
  if (path === "/about") return <About {...ctx} />;
  if (path === "/contact") return <Contact {...ctx} />;
  if (path === "/account") return <main className="store-page"><div className="store-heading"><h1>Account</h1></div><div className="text-page"><p>Online sign-in is not available yet.</p><p><a href="/order-tracking">Track an order</a></p><p><a href="/cart">View your cart</a></p></div></main>;
  if (path === "/cart") return <Cart {...ctx} />;
  if (path === "/checkout") return <Checkout />;
  if (path === "/payment-status") return <PaymentStatus key={search} />;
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
  if (path === "/admin" || path === "/admin/bulk-upload") {
    const initialSection = path === "/admin/bulk-upload" ? "bulk-upload" : undefined;
    return (
      <Suspense fallback={<p>Loading…</p>}>
        <AdminPage initialSection={initialSection} />
      </Suspense>
    );
  }
  if (path === "/") return <Home />;
  return <main className="store-page"><div className="store-heading"><h1>Page not found</h1></div><p><a href="/">Back to home</a></p></main>;
}

export default function App() {
  useEffect(() => {
    const fix = () => BASE && document.querySelectorAll('a[href^="/"]').forEach((a) => {
      const href = a.getAttribute("href");
      if (!href.startsWith(BASE + "/")) a.setAttribute("href", BASE + href);
    });
    fix();
    const observer = new MutationObserver(fix);
    observer.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["href"] });
    const onClick = (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = event.target.closest?.("a[href]");
      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download") || anchor.getAttribute("href").startsWith("#")) return;
      const url = new URL(anchor.href);
      if (url.origin !== window.location.origin || !url.pathname.startsWith(BASE + "/")) return;
      event.preventDefault();
      navigate(url.pathname.slice(BASE.length) + url.search + url.hash);
    };
    document.addEventListener("click", onClick);
    return () => { observer.disconnect(); document.removeEventListener("click", onClick); };
  }, []);
  const getPath = () => window.location.pathname.slice(BASE.length).replace(/\/+$/, "") || "/";
  const [path, setPath] = useState(getPath);
  useEffect(() => {
    const onPop = () => setPath(getPath());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  if (path === "/admin" || path === "/admin/bulk-upload") return <div className="app admin-app"><RouteView /></div>;
  return <div className="app"><AnnouncementBar /><Header />{!/^\/(cart|checkout|payment-status|account|shop|search|product\/)/.test(path) && <PageSlider key={path} path={path} />}<RouteView />{!/^\/($|cart|checkout|payment-status)/.test(path) && <PageBoxes path={path} />}<Footer /></div>;
}
