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

const main = [["Contact Us","/contact"],["Privacy-policy","/privacy"],["About","/about"]];
const legal = [["Shipping-and-delivery","/shipping-returns"],["Terms-and-conditions","/terms"],["Cancellation-and-refund","/shipping-returns"]];
const list = (links) => <ul>{links.map(([label, href]) => <li key={label}><a href={href}>{label}</a></li>)}</ul>;

export default function Footer() {
  return (
    <footer className="vft">
      <div className="vh-wrap vft-grid">
        <div><p>Mon-Fri 9am-6pm</p><p>Time: 10AM - 5PM IST</p><p>Support Mail <a href="mailto:Contact@vasanani.com">Contact@vasanani.com</a></p></div>
        {list(main)}
        {list(legal)}
      </div>
      <details className="vh-wrap vft-more"><summary>All pages</summary><div>{groups.flatMap((g) => g.links).map(([label, href]) => <a key={label} href={href}>{label}</a>)}</div></details>
      <div className="vh-wrap vft-bottom">
        <div><a href="/portfolio#youtube">YouTube</a><a href="/portfolio#instagram">Instagram</a><a href="/portfolio#linkedin">LinkedIn</a></div>
        <p>Copyright © {new Date().getFullYear()} Vasanani</p>
      </div>
      <a className="vft-chat" href="https://wa.me/919119602103" target="_blank" rel="noreferrer">✆ How can I help you?</a>
    </footer>
  );
}
