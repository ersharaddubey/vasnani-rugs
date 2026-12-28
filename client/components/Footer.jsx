import "./footer.css";

const menus = [
  ["Shop", [["All rugs","/shop"],["Bestsellers","/shop?badge=Bestseller"],["New arrivals","/shop?badge=New"],["Sale","/shop?badge=Sale"],["Collections","/collections"],["Custom rugs","/custom-rugs"],["Rug gallery","/gallery"]]],
  ["Rug guides", [["Buying guide","/rug-buying-guide"],["Materials","/rug-materials"],["Weaving techniques","/weaving-techniques"],["Size and placement","/rug-placement"],["Styles and patterns","/rug-styles"],["Rug glossary","/rug-glossary"],["Sustainability","/sustainability"],["Interior design guide","/interior-design-guide"]]],
  ["Help", [["FAQs","/faqs"],["Size guide","/size-guide"],["Care instructions","/care-instructions"],["Shipping and returns","/shipping-returns"],["Order tracking","/order-tracking"],["Payment information","/payments"],["Contact us","/contact"]]],
];
const company = [["Our story","/about"],["Our team","/team"],["Craft and infrastructure","/infrastructure"],["Projects","/projects"],["Customer stories","/testimonials"],["Careers","/careers"],["Locations","/locations"],["Journal","/journal"],["Trade and wholesale","/wholesale"]];
const socials = [["Pinterest","/portfolio#pinterest"],["Instagram","/portfolio#instagram"],["Houzz","/portfolio#houzz"],["LinkedIn","/portfolio#linkedin"],["Facebook","/portfolio#facebook"],["WhatsApp","/conversations#whatsapp"],["Telegram","/conversations#telegram"],["X","/conversations#x"],["Reddit","/conversations#reddit"],["Threads","/conversations#threads"]];
const legal = [["Privacy policy","/privacy"],["Terms and conditions","/terms"],["Sitemap","/sitemap"]];

const Links = ({ items }) => items.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>);

export default function Footer() {
  return (
    <footer className="vf">
      <div className="vf-dome">
        <a href="/" className="vf-logo" aria-label="Vasanani Rugs home">Vasanani <span>Rugs</span></a>
        <h2>Find the rug for your room.</h2>
        <p>Tell us about your room and we’ll help with size, weave and colour.</p>
        <a className="vf-btn" href="/contact">Talk to our team</a>
      </div>

      <nav className="vf-menus" aria-label="Footer">
        {menus.map(([title, links]) => (
          <section key={title}>
            <h3>{title}</h3>
            <ul><Links items={links} /></ul>
          </section>
        ))}
      </nav>

      <div className="vf-row">
        <h3>About Vasanani</h3>
        <ul className="vf-pills"><Links items={company} /></ul>
      </div>
      <div className="vf-row">
        <h3>Follow and chat</h3>
        <ul className="vf-pills vf-social"><Links items={socials} /></ul>
      </div>

      <div className="vf-bottom">
        <p>© {new Date().getFullYear()} Vasanani Rugs. All rights reserved.</p>
        <ul><Links items={legal} /></ul>
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Back to top ↑</button>
      </div>
      <div className="vf-fringe" aria-hidden="true" />
    </footer>
  );
}
