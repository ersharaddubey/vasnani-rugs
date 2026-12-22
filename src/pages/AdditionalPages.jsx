import { useState } from "react";

const Page = ({ eyebrow = "Vasnani Rugs", title, children }) => <main className="store-page"><div className="store-heading"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1></div><div className="text-page">{children}</div></main>;
const Section = ({ title, children }) => <section className="info-section"><h2>{title}</h2>{children}</section>;
const ContactLink = () => <p>For verified details, availability and assistance, please <a href="/contact">contact our team</a>.</p>;

export function Locations() {
  return <Page title="Our locations"><p>Vasnani Rugs welcomes enquiries from customers and trade partners. Please contact our team before visiting so we can confirm the correct showroom or office address, visitor hours and appointment availability.</p><Section title="Showroom and office enquiries"><ContactLink /></Section><Section title="Find us online"><p>Visit <a href="https://somyalaya.com/" target="_blank" rel="noreferrer">Somyalaya.com</a> or <a href="https://somyalaya.in/" target="_blank" rel="noreferrer">Somyalaya.in</a> for the group's online presence. Addresses and phone numbers are intentionally not published here until verified.</p></Section></Page>;
}
export function CustomRugs() {
 return <Page title="Custom rugs"><p>Create a rug that complements your room, palette and lifestyle. Share your preferred dimensions, colours, pattern references and intended use with our team.</p><Section title="How a custom enquiry works"><ol><li>Tell us the room dimensions and desired rug size.</li><li>Share colour preferences, inspiration images and style references.</li><li>Discuss material, construction, budget and estimated lead time.</li><li>Review the final specification and quotation before confirming.</li></ol></Section><ContactLink /></Page>;
}
export function Wholesale() {
 return <Page title="Trade & wholesale"><p>We welcome enquiries from interior designers, architects, retailers, hospitality businesses and other trade partners.</p><Section title="Tell us about your project"><p>Include your business name, destination, approximate quantities, preferred sizes, project timeline and any custom requirements when you <a href="/contact">send an enquiry</a>.</p></Section><p>Trade pricing, minimum quantities, production capacity and delivery terms are confirmed individually; no unverified rates or commitments are published here.</p></Page>;
}
export function Gallery() {
 return <Page title="Rug gallery"><p>Explore the product photographs and designs currently available in our catalogue.</p><p><a className="btn-primary" href="/shop">Browse the rug collection</a></p><Section title="Need a closer look?"><p>Ask the team for additional photographs, dimensions, material details and current availability for a specific design.</p></Section></Page>;
}
export function Projects() {
 return <Page title="Projects & spaces"><p>Rugs can help define living rooms, bedrooms, dining areas, corridors and hospitality spaces. Our catalogue can be explored by room and style.</p><Section title="Planning a project?"><p>Share room measurements, furniture layout, quantity and project schedule through our <a href="/contact">project enquiry form</a>.</p></Section><a className="btn-outline" href="/collections">Explore room collections</a></Page>;
}
export function Testimonials() {
 return <Page title="Customer stories"><p>We are preparing this space for verified customer feedback and project stories. We do not publish fabricated reviews or endorsements.</p><Section title="Share your experience"><ContactLink /></Section></Page>;
}
export function Careers() {
 return <Page title="Careers"><p>Interested in working with Vasnani Rugs? We welcome enquiries from people interested in rug design, craftsmanship, merchandising, operations and customer experience.</p><Section title="Register your interest"><p>Send your role of interest, experience and portfolio or CV through the <a href="/contact">contact page</a>. Please do not include sensitive personal information.</p></Section></Page>;
}
export function Team() {
 return <Page title="Our team"><p>Our team page will feature verified leadership, design, craft and customer-support profiles as approved for publication.</p><p>For now, please use our <a href="/contact">contact page</a> and our team will direct your enquiry.</p></Page>;
}
export function Infrastructure() {
 return <Page title="Craft & infrastructure"><p>Rug making brings together design knowledge, skilled hands and careful finishing. Product construction and material details should be checked on each individual product listing.</p><Section title="Craftsmanship"><p>Explore the weave descriptions in our <a href="/about">Our Story</a> page and contact us for product-specific information.</p></Section></Page>;
}
export function Blog() {
 return <Page title="Journal & insights"><p>Our journal is being prepared. Future articles will cover rug selection, room styling, materials, craftsmanship and care.</p><Section title="In the meantime"><p>Read our <a href="/size-guide">size guide</a> and <a href="/care-instructions">care instructions</a>.</p></Section></Page>;
}
export function OrderTracking() {
 const [reference,setReference]=useState("");
 return <Page title="Order tracking"><p>Online order tracking is not connected yet. Entering a reference here does not query an order system.</p><form className="contact-form" onSubmit={e=>{e.preventDefault();window.location.href="/contact";}}><label>Order reference<input value={reference} onChange={e=>setReference(e.target.value)} placeholder="Enter your order reference" required /></label><button className="btn-primary">Contact support</button></form><ContactLink /></Page>;
}
export function Payments() {
 return <Page title="Payments"><p>Payment methods, payment links, taxes and any applicable charges must be confirmed with the team before an order is placed.</p><Section title="Secure payment"><p>Do not share card details, OTPs, passwords or banking credentials through enquiry forms or chat. No online payment is collected by this demo checkout.</p></Section><ContactLink /></Page>;
}
export function Sitemap() {
 const links=[["Home","/"],["Shop all rugs","/shop"],["Collections","/collections"],["Custom rugs","/custom-rugs"],["Trade & wholesale","/wholesale"],["Gallery","/gallery"],["Projects","/projects"],["Our story","/about"],["Our team","/team"],["Locations","/locations"],["Careers","/careers"],["Journal","/journal"],["FAQs","/faqs"],["Size guide","/size-guide"],["Care instructions","/care-instructions"],["Shipping & returns","/shipping-returns"],["Order tracking","/order-tracking"],["Payments","/payments"],["Contact","/contact"],["Privacy policy","/privacy"],["Terms & conditions","/terms"]];
 return <Page title="Sitemap"><ul className="sitemap-list">{links.map(([label,url])=><li key={url}><a href={url}>{label}</a></li>)}</ul></Page>;
}
