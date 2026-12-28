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
    <footer className="lf">
      <div className="lf-top">
        <a href="/" className="lf-logo" aria-label="Vasanani Rugs home">Vasanani<small>Rugs</small></a>
        <p>Considered design. Timeless comfort. A rug for the way you live.</p>
        <a className="lf-btn" href="/contact">Talk to us →</a>
      </div>
      <div className="lf-grid">
        {groups.map((g) => (
          <nav key={g.title} aria-label={g.title}><h3>{g.title}</h3>{g.links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
        ))}
      </div>
      <p className="lf-copy">© {new Date().getFullYear()} Vasanani Rugs</p>
    </footer>
  );
}
