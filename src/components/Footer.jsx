const groups = [
  {
    number: "01",
    title: "Shop the collection",
    links: [["All rugs","/shop"],["Bestsellers","/shop?badge=Bestseller"],["New arrivals","/shop?badge=New"],["Sale","/shop?badge=Sale"],["Collections","/collections"],["Custom rugs","/custom-rugs"],["Rug gallery","/gallery"]]
  },
  {
    number: "02",
    title: "The rug journal",
    links: [["Buying guide","/rug-buying-guide"],["Materials","/rug-materials"],["Weaving techniques","/weaving-techniques"],["Size & placement","/rug-placement"],["Styles & patterns","/rug-styles"],["Rug glossary","/rug-glossary"],["Sustainability","/sustainability"],["Interior design guide","/interior-design-guide"]]
  },
  {
    number: "03",
    title: "Here to help",
    links: [["FAQs","/faqs"],["Size guide","/size-guide"],["Care instructions","/care-instructions"],["Shipping & returns","/shipping-returns"],["Order tracking","/order-tracking"],["Payment information","/payments"],["Contact us","/contact"]]
  },
  {
    number: "04",
    title: "Our world",
    links: [["Our story","/about"],["Our team","/team"],["Craft & infrastructure","/infrastructure"],["Projects","/projects"],["Customer stories","/testimonials"],["Careers","/careers"],["Locations","/locations"],["Journal","/journal"],["Trade & wholesale","/wholesale"],["Privacy policy","/privacy"],["Terms & conditions","/terms"],["Sitemap","/sitemap"]]
  }
];

export default function Footer() {
  return (
    <footer className="footer footer-editorial">
      <div className="footer-editorial-top">
        <div className="footer-brand-panel">
          <a href="/" className="logo footer-editorial-logo" aria-label="Vasnani Rugs home">
            <span className="logo-main">Vasnani</span><span className="logo-sub">Rugs</span>
          </a>
          <span className="footer-brand-rule" aria-hidden="true" />
          <p>Considered design.<br />Timeless comfort.<br />A rug for the way you live.</p>
          <a className="footer-brand-link" href="/about">Discover our story <span aria-hidden="true">↗</span></a>
          <span className="footer-brand-mark" aria-hidden="true">V<span>R</span></span>
        </div>
        <div className="footer-editorial-content">
          <div className="footer-editorial-heading">
            <div>
              <span className="footer-eyebrow">THE VASNANI DIRECTORY</span>
              <h2>Find your <em>way</em> around.</h2>
            </div>
            <p>From choosing the right weave to caring for the one you love, everything is a little closer here.</p>
          </div>
          <nav className="footer-editorial-links" aria-label="All website links">
            {groups.map(group => (
              <section className="footer-editorial-group" key={group.number}>
                <h3><span>{group.number}</span>{group.title}</h3>
                <ul>{group.links.map(([label, href]) => <li key={href + label}><a href={href}>{label}<span aria-hidden="true">↗</span></a></li>)}</ul>
              </section>
            ))}
          </nav>
        </div>
      </div>
      <div className="footer-contact-band">
        <div><span className="footer-eyebrow">A LITTLE HELP GOES A LONG WAY</span><h2>Not sure where to start?</h2></div>
        <p>Tell us about your room, your ideas or the details you have in mind. We’ll help you take it from there.</p>
        <a href="/contact">Talk to our team <span aria-hidden="true">↗</span></a>
      </div>
      <div className="footer-social-decks" aria-label="Connect with Vasnani Rugs">
        <div className="footer-social-row">
          <span className="footer-social-label">// Portfolio Decks:</span>
          <nav aria-label="Portfolio platforms">
            <a href="https://in.pinterest.com/somyalaya/" target="_blank" rel="noreferrer">Pinterest <span aria-hidden="true">↗</span></a>
            <a href="https://www.instagram.com/somyalaya" target="_blank" rel="noreferrer">Instagram <span aria-hidden="true">↗</span></a>
            <a href="https://www.houzz.in/pro/webuser-961441707/somyalaya" target="_blank" rel="noreferrer">Houzz <span aria-hidden="true">↗</span></a>
            <a href="https://linkedin.com/" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
            <a href="https://www.facebook.com/profile.php?id=61592061051042" target="_blank" rel="noreferrer">Facebook <span aria-hidden="true">↗</span></a>
          </nav>
        </div>
        <div className="footer-social-row">
          <span className="footer-social-label">// Conversations:</span>
          <nav aria-label="Conversation platforms">
            <a href="/contact">WhatsApp <span aria-hidden="true">↗</span></a>
            <a href="https://telegram.org/" target="_blank" rel="noreferrer">Telegram <span aria-hidden="true">↗</span></a>
            <a href="https://x.com/" target="_blank" rel="noreferrer">X <span aria-hidden="true">↗</span></a>
            <a href="https://www.reddit.com/" target="_blank" rel="noreferrer">Reddit <span aria-hidden="true">↗</span></a>
            <a href="https://www.threads.net/" target="_blank" rel="noreferrer">Threads <span aria-hidden="true">↗</span></a>
          </nav>
        </div>
      </div>
      <div className="footer-editorial-bottom">
        <p>© {new Date().getFullYear()} Vasnani Rugs. All rights reserved.</p>
        <span>Made for spaces that feel like yours.</span>
        <a href="#top" onClick={e => { e.preventDefault(); window.scrollTo({top:0,behavior:"smooth"}); }}>Back to top ↑</a>
      </div>
    </footer>
  );
}
