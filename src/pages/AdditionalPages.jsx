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


const GuideCards = ({ items }) => <div className="guide-card-grid">{items.map(([tag,title,body,href])=><a className="guide-card" href={href} key={title}><span>{tag}</span><h3>{title}</h3><p>{body}</p><b>Explore guide ↗</b></a>)}</div>;
const SourceNote = () => <p className="guide-disclaimer">These are general buying and care guidelines. Fibre performance and cleaning instructions vary by the exact rug, dyes, backing and finish. Always use the product specification and supplier care label as the final reference.</p>;
const ResearchLinks = () => <div className="research-links"><span>FURTHER READING</span><a href="https://www.jonathany.com/pages/rug-guide" target="_blank" rel="noreferrer">Rug construction, materials & care — Jonathan Y ↗</a><a href="https://www.thecompanystore.com/rug-buying-guide.html" target="_blank" rel="noreferrer">Rug buying and material guide — The Company Store ↗</a><a href="https://www.greenfront.com/rug-guide/materials-constructions/" target="_blank" rel="noreferrer">Materials and construction — Green Front ↗</a></div>;

export function RugMaterials() {
  const rows=[
    ["Wool","Resilient, warm and naturally soil-resistant; a versatile option for many living spaces.","Check pile, density, shedding expectations and the maker's cleaning advice."],
    ["Cotton","Often used in flat-woven and lighter constructions; accepts colour well and can feel relaxed.","Check whether the rug is washable; larger pieces may need professional cleaning."],
    ["Silk","Known for fine detail and a distinctive light-reflecting sheen.","More delicate and usually better reserved for lower-traffic spaces or accent use."],
    ["Viscose","Adds a silk-like lustre and can create a soft visual highlight.","Moisture and spills can be difficult; avoid assuming it is suitable for busy rooms."],
    ["Jute & sisal","Plant-based fibres with a tactile, organic surface character.","Absorbency and texture differ; protect from excess moisture and check the room suitability."],
    ["Synthetic fibres","Can offer practical colour consistency and straightforward routine care, depending on fibre and construction.","Compare the exact fibre, backing, pile and care instructions rather than relying on the word synthetic."]
  ];
  return <Page eyebrow="THE MATERIAL LIBRARY" title="Know what your rug is made of" intro="Fibre affects feel, appearance, care and where a rug performs best. Start with the material, then check the exact product specification.">
    <div className="guide-lead"><span>01 / MATERIALS</span><h2>Choose for the way you live.</h2><p>A rug is a combination of surface fibre, foundation, construction and finish. No single material is best for every room or household.</p></div>
    <div className="material-grid">{rows.map(([name,benefit,care],i)=><article className="material-card" key={name}><span>0{i+1}</span><h2>{name}</h2><p>{benefit}</p><small>{care}</small></article>)}</div>
    <Section title="Three questions to ask before choosing"><ol className="guide-list"><li>What is the room's foot traffic and likelihood of spills?</li><li>Do you prefer a soft pile, a smooth flat weave or a textured natural fibre?</li><li>What care method is appropriate for this exact rug?</li></ol></Section>
    <SourceNote/><ResearchLinks/><a className="btn-primary" href="/shop">Explore rugs ↗</a>
  </Page>;
}
export function WeavingTechniques() {
  const methods=[
    ["Hand-knotted","Individual knots are tied around the warp yarns and secured row by row. The method can create intricate pattern detail and a distinct reverse-side structure.","Ask about knot density, pile fibre, foundation and finishing."],
    ["Hand-tufted","Yarn is inserted through a stretched foundation cloth with a hand-operated tufting tool, then secured with a backing system.","Ask what backing and adhesive system is used, and what care it requires."],
    ["Hand-woven / hand-loomed","Warp and weft yarns interlace on a loom. Depending on the weave, the surface may be low pile or textured.","Ask whether the construction is flat or pile-forming and whether it is reversible."],
    ["Flat-woven","Warp and weft form the visible surface without a cut pile. Kilims and dhurries are familiar examples.","Often visually lighter; use an appropriate rug pad if the floor is slippery."]
  ];
  return <Page eyebrow="HOW RUGS ARE MADE" title="Understand the weave" intro="Construction changes the surface, pattern possibilities, weight, feel and care needs. Compare methods rather than assuming one label tells the whole story.">
    <div className="technique-list">{methods.map(([name,body,ask],i)=><article className="technique-row" key={name}><span>0{i+1}</span><div><h2>{name}</h2><p>{body}</p><small><b>Ask the maker:</b> {ask}</small></div></article>)}</div>
    <Section title="Read the product description carefully"><p>Terms such as hand-knotted, hand-tufted and hand-loomed describe different processes. Confirm the stated construction for each design; do not infer it from the appearance of a photograph alone.</p><a className="text-link" href="/rug-glossary">Learn the rug terminology ↗</a></Section>
    <SourceNote/><ResearchLinks/>
  </Page>;
}
export function RugBuyingGuide() {
  const steps=[
    ["01","Start with the room","Note the room's dimensions, furniture footprint, door swings and the amount of daily foot traffic."],
    ["02","Choose a practical fibre","Match material to the room's use, expected spills, pets, sunlight and the cleaning you can maintain."],
    ["03","Understand construction","Compare hand-knotted, hand-tufted, hand-loomed and flat-woven construction; each has different characteristics."],
    ["04","Get the scale right","A rug should relate to the furniture group, not simply fill the largest possible floor area."],
    ["05","Set a colour direction","Use existing flooring, upholstery, wall colour and natural light to choose a palette that belongs in the room."],
    ["06","Check the specification","Confirm exact dimensions, fibre composition, pile height, backing, origin and care instructions where available."],
    ["07","Confirm the practical details","Before ordering, clarify availability, delivery, return eligibility, customisation and all charges in writing."]
  ];
  return <Page eyebrow="THE BUYER'S FIELD GUIDE" title="A more considered way to choose a rug" intro="Use this seven-step checklist to move from inspiration to a well-informed decision—without choosing on appearance alone.">
    <div className="buying-steps">{steps.map(([n,title,body])=><article key={n}><span>{n}</span><div><h2>{title}</h2><p>{body}</p></div></article>)}</div>
    <div className="guide-callout"><span>BEFORE YOU BUY</span><h2>Ask for the details that matter.</h2><p>Request a close-up photograph, exact measurements and product-specific material and care information. If colour accuracy matters, ask whether a sample or additional daylight photograph is available.</p><a className="btn-primary" href="/contact">Ask about a rug ↗</a></div>
    <GuideCards items={[["MEASURE","Rug size guide","Plan dimensions for living rooms, dining rooms and bedrooms.","/size-guide"],["CARE","Care instructions","Understand everyday maintenance and spill response.","/care-instructions"],["MATERIALS","Material library","Compare fibre characteristics before you choose.","/rug-materials"]]}/>
    <ResearchLinks/>
  </Page>;
}
export function RugPlacement() {
  const roomsGuide=[
    ["Living room","For a unified seating zone, look for a rug large enough to sit under at least the front legs of the main sofa and chairs. Keep the arrangement balanced and leave a consistent border of visible floor where possible."],
    ["Dining room","Allow chairs to remain on the rug when pulled back from the table. Measure the table with chairs in their occupied position before choosing the rug size."],
    ["Bedroom","A larger rug can extend beyond the sides and foot of the bed; alternatively, use runners or smaller rugs where the room layout is tight."],
    ["Hallway & entry","Choose a runner that leaves a visible floor margin at the sides and does not obstruct doors. Use a suitable non-slip underlay on smooth floors."],
    ["Home office","A low-pile, stable surface is often easier for rolling chairs and desk movement. Check chair clearance and the rug's backing."]
  ];
  return <Page eyebrow="ROOM PLANNING" title="Place the rug with purpose" intro="The right placement makes a room feel connected. Measure the furniture footprint, not only the empty floor.">
    <div className="placement-grid">{roomsGuide.map(([title,body],i)=><article key={title}><span>ROOM / 0{i+1}</span><h2>{title}</h2><p>{body}</p></article>)}</div>
    <Section title="A quick measuring routine"><ol className="guide-list"><li>Mark the intended rug outline with painter's tape.</li><li>Open doors, pull dining chairs out and check walking routes.</li><li>Measure the taped footprint and compare it with available rug sizes.</li><li>Check the finished rug thickness against door clearance and transitions.</li></ol></Section>
    <SourceNote/><ResearchLinks/><a className="btn-outline" href="/size-guide">Open the size guide ↗</a>
  </Page>;
}
export function RugStyles() {
  const styles=[
    ["Traditional & heritage","Medallions, borders, floral motifs and layered ornament. Use as a focal point or to add visual depth to a restrained room."],
    ["Geometric","Repeating lines, grids, diamonds and angular forms. Useful for adding structure and rhythm to contemporary interiors."],
    ["Abstract & expressive","Painterly shapes, irregular forms and blended colour fields. Consider the rug as artwork for the floor."],
    ["Minimal & solid","Quiet colour, subtle texture and restrained pattern. Texture and fibre become more important when the palette is simple."],
    ["Tribal & kilim-inspired","Bold symbols, stripes and flat-woven references. Check the exact weave and whether the piece is reversible."],
    ["Natural & organic","Earth-led colours and visible fibre texture. Balance tactile surfaces with the room's other materials."]
  ];
  return <Page eyebrow="DESIGN LANGUAGE" title="Find a style that feels like yours" intro="A rug can anchor a palette, add contrast or bring pattern into a quiet room. Begin with the mood you want the space to have.">
    <div className="style-editorial-grid">{styles.map(([title,body],i)=><article key={title}><span>STYLE / 0{i+1}</span><h2>{title}</h2><p>{body}</p></article>)}</div>
    <Section title="Build a balanced palette"><p>Pick one existing element to respond to—artwork, upholstery, timber tone or wall colour. Repeat one or two colours from that element in the rug, then let texture provide contrast. Always consider how daylight and warm artificial lighting change the appearance of colour.</p></Section>
    <a className="btn-primary" href="/collections">Explore collections ↗</a>
  </Page>;
}
export function RugGlossary() {
  const terms=[
    ["Pile","The visible surface yarn that forms the face of a pile rug."],
    ["Pile height","The height of the surface yarn above the foundation; it affects feel, appearance and ease of cleaning."],
    ["Warp","The lengthwise foundation yarns held under tension on a loom."],
    ["Weft","The crosswise yarns interlaced through the warp to build the textile structure."],
    ["Foundation","The structural base of a rug, commonly formed from warp and weft yarns."],
    ["Knot density","A measure of how closely knots are packed in a hand-knotted rug; it is one factor among fibre, design and workmanship."],
    ["Flat weave","A construction where the surface is formed by interlaced yarns rather than a raised cut pile."],
    ["Shedding","Loose surface fibres released during early use or normal wear; the amount varies by fibre and construction."],
    ["Backing","A secondary layer or finish attached to the reverse of some rugs; its material and adhesive may affect care."],
    ["Rug pad / underlay","A layer placed beneath a rug to help limit movement and protect the floor and rug."]
  ];
  return <Page eyebrow="THE RUG DICTIONARY" title="Rug terms, made clear" intro="A quick reference to the words used in product descriptions and conversations with rug specialists.">
    <dl className="glossary-list">{terms.map(([term,definition])=><div key={term}><dt>{term}</dt><dd>{definition}</dd></div>)}</dl>
    <Section title="Need a term explained for a particular rug?"><p>Send us the product name and the specification you are reviewing. We can help you understand what the listed details mean.</p><a className="text-link" href="/contact">Ask a question ↗</a></Section>
    <ResearchLinks/>
  </Page>;
}
export function Sustainability() {
  return <Page eyebrow="BUY WITH CLARITY" title="A thoughtful approach to longevity" intro="Sustainability is not a label to assume from a fibre or a photograph. It is a set of choices about materials, making, use, care and the life of a product.">
    <div className="sustainability-grid">{[
      ["Choose for the room","A rug that suits its traffic and exposure is more likely to remain useful. Match fibre, construction and pile to the actual space."],
      ["Ask about materials","Request exact fibre percentages, backing composition, dye information and any recycled-content certification rather than relying on broad claims."],
      ["Care for what you own","Regular gentle maintenance, prompt spill response and suitable professional cleaning can help extend a rug's usable life."],
      ["Repair before replacing","For valuable pieces, ask whether edge repair, fringe repair or specialist restoration is possible."],
      ["Look beyond the surface","Ask about origin, production method, worker standards and independently verifiable certifications where these are important to your decision."],
      ["Keep the documentation","Retain the product specification and care instructions so future cleaning and repair decisions are informed."]
    ].map(([title,body])=><article key={title}><span>CONSIDER</span><h2>{title}</h2><p>{body}</p></article>)}</div>
    <p className="guide-disclaimer">Vasnani Rugs does not make blanket environmental or ethical certification claims on this guide page. Ask for product-specific evidence before relying on any such claim.</p>
    <ResearchLinks/>
  </Page>;
}
export function InteriorDesignGuide() {
  return <Page eyebrow="FOR DESIGNERS & PROJECT TEAMS" title="Specify rugs with confidence" intro="A practical briefing framework for interior designers, architects, hospitality teams and anyone coordinating multiple rooms.">
    <div className="specification-panel"><h2>What to capture in a rug schedule</h2><div className="spec-grid">{[["Room & use","Room name, traffic level, user needs and cleaning frequency."],["Dimensions","Target size, furniture footprint, door clearances and installation tolerances."],["Material & weave","Fibre composition, construction, pile height and backing."],["Colour & pattern","Reference palette, pattern scale, sample approval and lighting conditions."],["Performance","Slip resistance, chair movement, maintenance and suitability for the environment."],["Commercial details","Quantity, destination, required date, budget range and approval contact."]].map(([title,body])=><article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div></div>
    <Section title="For hospitality and high-use spaces"><p>Do not specify a rug on appearance alone. Confirm the supplier's performance information, cleaning requirements, fire and safety documentation where applicable, and suitability for the intended environment with the project team.</p></Section>
    <Section title="Prepare a clear enquiry"><p>Share plans or dimensions, room photographs, quantities, preferred palette, target delivery date and any compliance requirements. Commercial terms and production feasibility must be confirmed for each project.</p><a className="btn-primary" href="/wholesale">Trade & wholesale enquiries ↗</a></Section>
  </Page>;
}

export function Sitemap() {
  const groups=[["Shop", [["Home","/"],["Shop all rugs","/shop"],["Collections","/collections"],["Custom rugs","/custom-rugs"],["Gallery","/gallery"]]],["Rug knowledge", [["Buying guide","/rug-buying-guide"],["Materials","/rug-materials"],["Weaving techniques","/weaving-techniques"],["Size & placement","/rug-placement"],["Styles & patterns","/rug-styles"],["Rug glossary","/rug-glossary"],["Sustainability","/sustainability"],["Interior design guide","/interior-design-guide"]]],["Company", [["Our story","/about"],["Team","/team"],["Craft & infrastructure","/infrastructure"],["Projects","/projects"],["Customer stories","/testimonials"],["Careers","/careers"],["Locations","/locations"],["Journal","/journal"],["Trade & wholesale","/wholesale"]]],["Customer care", [["FAQs","/faqs"],["Size guide","/size-guide"],["Care instructions","/care-instructions"],["Shipping & returns","/shipping-returns"],["Order tracking","/order-tracking"],["Payments","/payments"],["Contact","/contact"]]],["Legal", [["Privacy policy","/privacy"],["Terms & conditions","/terms"]]]];
  return <Page eyebrow="Explore the website" title="Sitemap" intro="All the main sections and information pages, gathered in one place."><div className="sitemap-grid">{groups.map(([group,links])=><section key={group}><h2>{group}</h2>{links.map(([label,url])=><a href={url} key={url}>{label} ↗</a>)}</section>)}</div></Page>;
}
