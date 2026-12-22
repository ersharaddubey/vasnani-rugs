import { useState } from "react";
import { products, rooms, weaves } from "../data/products";

const Page = ({ eyebrow = "Vasnani Rugs", title, intro, children }) => (
  <main className="store-page">
    <header className="store-heading"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1>{intro && <p className="page-intro">{intro}</p>}</header>
    {children}
  </main>
);
const Section = ({ title, children }) => <section className="info-section"><h2>{title}</h2>{children}</section>;
const ContactLink = () => <p>For verified details, availability and assistance, please <a href="/contact">contact our team</a>.</p>;

export function Locations() {
  return <Page title="Our locations" intro="Planning a visit or looking to connect with our team? Please confirm location and appointment details with us first.">
    <div className="feature-panel"><span className="feature-number">01</span><div><h2>Showroom and office enquiries</h2><p>We will confirm the appropriate address, visitor hours and appointment availability directly before you travel.</p><a className="text-link" href="/contact">Request location details ↗</a></div></div>
    <Section title="Connect online"><p>Explore the group's online presence at <a href="https://somyalaya.com/" target="_blank" rel="noreferrer">Somyalaya.com</a> and <a href="https://somyalaya.in/" target="_blank" rel="noreferrer">Somyalaya.in</a>. Addresses and phone numbers are not displayed here until verified.</p></Section>
  </Page>;
}
export function CustomRugs() {
  return <Page eyebrow="Made for your space" title="Custom rugs" intro="A considered starting point for a rug that suits your room, dimensions and design direction.">
    <div className="process-grid">{[["01","Share your space","Tell us the room dimensions, furniture layout and intended use."],["02","Choose the details","Discuss colours, patterns, materials and construction preferences."],["03","Review the proposal","Confirm the specification, quotation and estimated lead time."],["04","Proceed with clarity","Move forward only after the final details are agreed in writing."]].map(([n,t,d])=><article className="process-card" key={n}><span>{n}</span><h2>{t}</h2><p>{d}</p></article>)}</div>
    <Section title="Start a custom enquiry"><p>It helps to include a room photo, approximate measurements, preferred palette and inspiration references.</p><a className="btn-primary" href="/contact">Discuss a custom rug</a></Section>
  </Page>;
}
export function Wholesale() {
  return <Page eyebrow="For trade partners" title="Trade & wholesale" intro="A dedicated enquiry route for interior designers, architects, retailers and hospitality projects.">
    <div className="feature-panel"><span className="feature-number">B2B</span><div><h2>Tell us about your requirements</h2><p>Include your business name, delivery destination, approximate quantities, preferred sizes, project timeline and custom requirements.</p><a className="btn-primary" href="/contact">Send a trade enquiry</a></div></div>
    <Section title="Discussed individually"><p>Trade pricing, minimum quantities, production capacity and delivery terms are confirmed for each enquiry. No unverified rates or commitments are published here.</p></Section>
  </Page>;
}
export function Gallery() {
  return <Page eyebrow="Explore the details" title="Rug gallery" intro="Browse the designs currently shown in our catalogue. Open any piece to see its available product information.">
    <div className="gallery-grid">{products.map(p=><a className="gallery-card" href={`/product/${p.id}`} key={p.id}><img src={p.image} alt={p.name} loading="lazy"/><span><b>{p.name}</b><small>{p.category} · {p.weave}</small></span></a>)}</div>
    <Section title="Looking for a particular style?"><p>Ask the team for additional photographs, dimensions, material details and current availability for a specific design.</p><a className="text-link" href="/contact">Ask about a rug ↗</a></Section>
  </Page>;
}
export function Projects() {
  return <Page eyebrow="Ideas for interiors" title="Projects & spaces" intro="Explore rugs by the way you use a room, then discuss the details for your own space.">
    <div className="project-grid">{rooms.map((r,i)=><a className="project-card" href={`/shop?room=${encodeURIComponent(r.name)}`} key={r.name}><img src={r.image} alt={r.name} loading="lazy"/><span className="project-card-copy"><small>SPACE 0{i+1}</small><b>{r.name}</b><span>Explore suitable rugs ↗</span></span></a>)}</div>
    <Section title="Planning a project?"><p>Share room measurements, furniture layout, quantity and project schedule through our <a href="/contact">project enquiry form</a>.</p></Section>
  </Page>;
}
export function Testimonials() {
  return <Page eyebrow="Customer voices" title="Customer stories" intro="A place for genuine experiences and completed-project feedback.">
    <div className="empty-editorial"><span>Coming soon</span><h2>Real stories deserve to be told accurately.</h2><p>We are preparing this space for verified customer feedback and project stories. We do not publish fabricated reviews or endorsements.</p><a className="text-link" href="/contact">Share your experience ↗</a></div>
  </Page>;
}
export function Careers() {
  return <Page eyebrow="Work with us" title="Careers" intro="Interested in design, craftsmanship, merchandising, operations or customer experience?">
    <div className="feature-panel"><span className="feature-number">JOIN</span><div><h2>Register your interest</h2><p>Send the role you are interested in, a short introduction and relevant portfolio or CV through our contact page. Please avoid sharing sensitive personal information.</p><a className="btn-primary" href="/contact">Get in touch</a></div></div>
  </Page>;
}
export function Team() {
  return <Page eyebrow="The people behind the work" title="Our team" intro="We believe clear, accurate information matters more than invented profiles.">
    <div className="empty-editorial"><span>Team profiles</span><h2>Meet the people behind Vasnani Rugs.</h2><p>Verified leadership, design, craft and customer-support profiles will be added here once approved for publication.</p><ContactLink /></div>
  </Page>;
}
export function Infrastructure() {
  return <Page eyebrow="Materials & making" title="Craft & infrastructure" intro="Understand the techniques listed across our rug collection and ask us for product-specific details.">
    <div className="craft-grid">{weaves.map(w=><article className="craft-card" key={w.name}><span className="craft-index">CRAFT / 0{weaves.indexOf(w)+1}</span><h3>{w.name}</h3><p>{w.desc}</p></article>)}</div>
    <Section title="Product-specific information"><p>Material, construction, origin and finishing details can vary by design. Please check the individual product information and contact us if you need clarification.</p><a className="text-link" href="/shop">Explore the collection ↗</a></Section>
  </Page>;
}
export function Blog() {
  const articles = [
    ["01","Choosing the right rug size","Measure the room and furniture grouping before deciding where the rug should sit.","/size-guide"],
    ["02","Simple habits for rug care","A few careful habits can help protect a rug between professional cleans.","/care-instructions"],
    ["03","Finding a palette that feels right","Use existing furniture, natural light and room finishes to guide your colour choice.","/collections"]
  ];
  return <Page eyebrow="Notes & inspiration" title="Journal & insights" intro="Practical starting points for choosing, placing and caring for rugs.">
    <div className="journal-grid">{articles.map(([n,t,d,url])=><article className="journal-card" key={n}><span>{n} / GUIDE</span><h2>{t}</h2><p>{d}</p><a className="text-link" href={url}>Read the guide ↗</a></article>)}</div>
  </Page>;
}
export function OrderTracking() {
  const [reference,setReference]=useState("");
  return <Page eyebrow="Customer care" title="Order tracking" intro="Need an update on an order? Send your reference to the team so they can check it.">
    <form className="contact-form tracking-form" onSubmit={e=>{e.preventDefault();window.location.href=`/contact?subject=${encodeURIComponent("Order status: "+reference)}`;}}>
      <label>Order reference<input value={reference} onChange={e=>setReference(e.target.value)} placeholder="e.g. your order number" required/></label>
      <button className="btn-primary">Continue to support</button>
      <p className="form-note">This form does not connect to a live order system or display delivery status.</p>
    </form>
  </Page>;
}
export function Payments() {
  return <Page eyebrow="Customer care" title="Payments & billing" intro="Please confirm payment methods, taxes, charges and payment instructions with the team before placing an order.">
    <div className="feature-panel"><span className="feature-number">SAFE</span><div><h2>Protect your payment information</h2><p>Never share card details, OTPs, passwords or banking credentials through enquiry forms or chat. The current demo checkout does not collect online payments.</p><ContactLink /></div></div>
  </Page>;
}
export function Sitemap() {
  const groups=[["Shop", [["Home","/"],["Shop all rugs","/shop"],["Collections","/collections"],["Custom rugs","/custom-rugs"],["Gallery","/gallery"]]],["Company", [["Our story","/about"],["Team","/team"],["Craft & infrastructure","/infrastructure"],["Projects","/projects"],["Customer stories","/testimonials"],["Careers","/careers"],["Locations","/locations"],["Journal","/journal"],["Trade & wholesale","/wholesale"]]],["Customer care", [["FAQs","/faqs"],["Size guide","/size-guide"],["Care instructions","/care-instructions"],["Shipping & returns","/shipping-returns"],["Order tracking","/order-tracking"],["Payments","/payments"],["Contact","/contact"]]],["Legal", [["Privacy policy","/privacy"],["Terms & conditions","/terms"]]]];
  return <Page eyebrow="Explore the website" title="Sitemap" intro="All the main sections and information pages, gathered in one place."><div className="sitemap-grid">{groups.map(([group,links])=><section key={group}><h2>{group}</h2>{links.map(([label,url])=><a href={url} key={url}>{label} ↗</a>)}</section>)}</div></Page>;
}
