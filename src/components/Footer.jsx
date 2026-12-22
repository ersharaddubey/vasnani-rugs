export default function Footer() {
  const groups = [
    { title: "Shop", links: [["All Rugs","/shop"],["Bestsellers","/shop?badge=Bestseller"],["New Arrivals","/shop?badge=New"],["Sale","/shop?badge=Sale"],["Collections","/collections"],["Custom Rugs","/custom-rugs"],["Gallery","/gallery"]] },
    { title: "Customer Care", links: [["FAQs","/faqs"],["Size Guide","/size-guide"],["Care Instructions","/care-instructions"],["Shipping & Returns","/shipping-returns"],["Order Tracking","/order-tracking"],["Payments","/payments"],["Contact","/contact"]] },
    { title: "Company", links: [["Our Story","/about"],["Our Team","/team"],["Craft & Infrastructure","/infrastructure"],["Projects","/projects"],["Customer Stories","/testimonials"],["Careers","/careers"],["Our Locations","/locations"],["Journal","/journal"],["Trade & Wholesale","/wholesale"]] },
    { title: "Legal", links: [["Privacy Policy","/privacy"],["Terms & Conditions","/terms"],["Sitemap","/sitemap"]] }
  ];
  return <footer className="footer"><div className="footer-top">
    <div className="footer-brand"><a href="/" className="logo"><span className="logo-main">Vasnani</span><span className="logo-sub">Rugs</span></a><p>Premium rugs and carpets. Explore collections, learn about craftsmanship and enquire about the right rug for your space.</p><div className="socials"><a href="/contact" aria-label="Instagram contact">IG</a><a href="/contact" aria-label="Facebook contact">FB</a><a href="/contact" aria-label="Pinterest contact">PI</a></div></div>
    <div className="footer-links">{groups.map(group=><div key={group.title}><h4>{group.title}</h4>{group.links.map(([label,href])=><a key={href+label} href={href}>{label}</a>)}</div>)}</div>
    <div className="footer-newsletter"><h4>Need assistance?</h4><p>Ask us about product details, custom requirements and availability.</p><a className="btn-outline" href="/contact">Contact our team</a></div>
  </div><div className="footer-bottom"><p>© {new Date().getFullYear()} Vasnani Rugs. All rights reserved.</p><p><a href="/privacy">Privacy</a> · <a href="/terms">Terms</a> · <a href="/sitemap">Sitemap</a></p></div></footer>;
}