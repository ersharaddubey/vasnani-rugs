const groups = [
  { title: "Shop", links: [["All rugs","/shop"],["Bestsellers","/shop?badge=Bestseller"],["New arrivals","/shop?badge=New"],["Sale","/shop?badge=Sale"],["Collections","/collections"],["Custom rugs","/custom-rugs"],["Rug gallery","/gallery"]] },
  { title: "Rug guides", links: [["Buying guide","/rug-buying-guide"],["Materials","/rug-materials"],["Weaving techniques","/weaving-techniques"],["Size & placement","/rug-placement"],["Styles & patterns","/rug-styles"],["Rug glossary","/rug-glossary"],["Sustainability","/sustainability"],["Interior design guide","/interior-design-guide"]] },
  { title: "Customer care", links: [["FAQs","/faqs"],["Size guide","/size-guide"],["Care instructions","/care-instructions"],["Shipping & returns","/shipping-returns"],["Order tracking","/order-tracking"],["Payment information","/payments"],["Contact us","/contact"]] },
  { title: "About Vasnani", links: [["Our story","/about"],["Our team","/team"],["Craft & infrastructure","/infrastructure"],["Projects","/projects"],["Customer stories","/testimonials"],["Careers","/careers"],["Locations","/locations"],["Journal","/journal"],["Trade & wholesale","/wholesale"]] },
  { title: "Information", links: [["Privacy policy","/privacy"],["Terms & conditions","/terms"],["Sitemap","/sitemap"]] }
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <a href="/" className="logo" aria-label="Vasnani Rugs home">
            <span className="logo-main">Vasnani</span><span className="logo-sub">Rugs</span>
          </a>
          <p>Thoughtfully selected rugs for the spaces you call home. Explore the collection, compare styles and speak with our team about your requirements.</p>
          <a className="footer-contact-link" href="/contact">Have a question? Get in touch <span aria-hidden="true">↗</span></a>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          {groups.map(group => (
            <div className="footer-link-group" key={group.title}>
              <h2>{group.title}</h2>
              {group.links.map(([label, href]) => <a key={href + label} href={href}>{label}</a>)}
            </div>
          ))}
        </nav>
        <div className="footer-help">
          <span className="footer-kicker">Need a hand?</span>
          <h2>Find the right rug for your space.</h2>
          <p>Ask about dimensions, materials, availability or a custom requirement.</p>
          <a className="footer-cta" href="/contact">Talk to our team <span aria-hidden="true">→</span></a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Vasnani Rugs. All rights reserved.</p>
        <div><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/sitemap">Sitemap</a></div>
        <a className="back-top" href="#top" onClick={e => { e.preventDefault(); window.scrollTo({top:0,behavior:"smooth"}); }}>Back to top ↑</a>
      </div>
    </footer>
  );
}