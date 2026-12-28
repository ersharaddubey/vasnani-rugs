import { API, whatsappUrl } from "../lib/store";
import { navigate } from "../lib/store";
import { useState } from "react";
import { products, rooms, weaves } from "../data/products";

const Page = ({ eyebrow = "Vasanani Rugs", title, intro, children }) => (
  <main className="store-page">
    <header className="store-heading"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1>{intro && <p className="page-intro">{intro}</p>}</header>
    {children}
  </main>
);
const Section = ({ title, children }) => <section className="info-section"><h2>{title}</h2>{children}</section>;
const ContactLink = () => <p className="guide-cta">Need product-specific advice? <a href="/contact">Contact our team</a> with your room details and we will help you choose.</p>;

const CardGrid = ({ items }) => (
  <div className="guide-card-grid">
    {items.map(([title, body]) => (
      <article className="guide-card" key={title}><h3>{title}</h3><p>{body}</p></article>
    ))}
  </div>
);

export function Locations() {
  return (
    <Page eyebrow="Visit & connect" title="Our locations" intro="Whether you want to see rugs in person or plan a project discussion, start with an appointment so we can prepare the right pieces for you.">
      <div className="feature-panel">
        <span className="feature-number">01</span>
        <div>
          <h2>Showroom visits by appointment</h2>
          <p>We host private viewings so you can compare materials, pile height and colour under good light. Share your room photos and approximate sizes in advance — we will pull relevant samples and available stock.</p>
          <a className="text-link" href="/contact">Request an appointment ↗</a>
        </div>
      </div>
      <Section title="What to bring to a visit">
        <ul>
          <li>Room dimensions and a quick floor sketch (door swings matter).</li>
          <li>Photos of the space in daylight and evening light.</li>
          <li>Furniture footprint notes — sofa, bed, dining table size.</li>
          <li>Preferred palette or fabric/paint samples if you have them.</li>
        </ul>
      </Section>
      <Section title="Trade and project meetings">
        <p>Interior designers, architects and hospitality teams can book a focused session for specifications, lead times and wholesale terms. See also our <a href="/wholesale">trade desk</a> and <a href="/interior-design-guide">specification guide</a>.</p>
      </Section>
      <ContactLink />
    </Page>
  );
}

export function CustomRugs() {
  return (
    <Page eyebrow="Made for your space" title="Custom rugs" intro="A custom rug starts with your room — dimensions, traffic, palette and the feeling you want underfoot. We translate that into a clear specification before any weaving begins.">
      <div className="process-grid">
        {[
          ["01", "Share your space", "Send room size, furniture layout, photos and how the area is used daily (family living, formal dining, hotel corridor)."],
          ["02", "Choose construction", "Hand-knotted for longevity and detail, hand-tufted for softer profiles and faster timelines, or flatweave for graphic, low-profile spaces."],
          ["03", "Colour & material", "Wool for resilience, wool-silk for sheen in low-traffic rooms, or natural fibres for casual texture. We confirm dye approach and sample where needed."],
          ["04", "Quote & lead time", "You receive a written proposal with size, construction, materials, price and estimated production window before you commit."],
          ["05", "Weaving & finishing", "Artisans work to the agreed graph. After weaving, the rug is washed, sheared and finished so the pile and edges are ready for your floor."],
          ["06", "Delivery & aftercare", "We coordinate packing and shipping, and share care guidance matched to the fibre and construction you chose."],
        ].map(([n, t, d]) => (
          <article className="process-card" key={n}><span>{n}</span><h2>{t}</h2><p>{d}</p></article>
        ))}
      </div>
      <Section title="What custom work is ideal for">
        <CardGrid items={[
          ["Odd or large sizes", "Runners for long corridors, oversized living rooms, bay windows and villa staircases where standard sizes fall short."],
          ["Matched interiors", "Hotels, restaurants and residences that need a palette aligned with upholstery, stone or wall colour."],
          ["Logo or motif work", "Subtle brand marks or architectural motifs for commercial lobbies — always confirmed in a weaving graph first."],
        ]} />
      </Section>
      <Section title="Start a custom enquiry">
        <p>Include approximate measurements, a room photo, preferred colours and any reference images. The more precise the brief, the clearer the quotation.</p>
        <a className="btn-primary" href="/contact?subject=Custom%20rug%20enquiry">Discuss a custom rug</a>
      </Section>
    </Page>
  );
}

export function Wholesale() {
  return (
    <Page eyebrow="Trade & projects" title="Wholesale and trade" intro="We work with interior designers, architects, retailers and hospitality teams who need reliable construction details, lead times and consistent quality across multiple pieces.">
      <Section title="Who we support">
        <CardGrid items={[
          ["Interior designers", "Residential and commercial projects with clear specs, sample support and coordinated deliveries."],
          ["Hospitality & offices", "Lobbies, suites and workspaces that need durable pile, sensible cleaning plans and volume pricing where applicable."],
          ["Retail partners", "Curated assortments for showrooms — confirm ranges, margins and restock windows with our trade team."],
        ]} />
      </Section>
      <Section title="What to include in a trade enquiry">
        <ul>
          <li>Project type, quantity and destination city.</li>
          <li>Preferred sizes, construction (knotted / tufted / flatweave) and material.</li>
          <li>Target delivery window and any compliance needs for public spaces.</li>
          <li>Whether you need samples, mood boards or a site visit.</li>
        </ul>
        <a className="btn-primary" href="/contact?subject=Wholesale%20enquiry">Open a trade enquiry</a>
      </Section>
      <Section title="Specification support">
        <p>Use our <a href="/interior-design-guide">interior design guide</a> for briefing checklists, and the <a href="/rug-materials">materials</a> and <a href="/weaving-techniques">weaving</a> pages when comparing options with clients.</p>
      </Section>
    </Page>
  );
}

export function Gallery() {
  const picks = products.slice(0, 9);
  return (
    <Page eyebrow="Visual library" title="Rug gallery" intro="A closer look at texture, pattern scale and colour. Open any piece for construction details, or filter the full shop by room and weave.">
      <div className="gallery-grid">
        {picks.map((p) => (
          <a className="gallery-card" href={"/product/" + p.id} key={p.id}>
            <img src={p.image} alt={p.name} loading="lazy" />
            <span><b>{p.name}</b><small>{p.weave} · {p.material}</small></span>
          </a>
        ))}
      </div>
      <Section title="Browse with intent">
        <p>Looking for a specific room or weave? Start in the <a href="/shop">shop</a>, explore by <a href="/collections">room collection</a>, or ask us to pull options for your dimensions.</p>
        <a className="btn-primary" href="/shop">Shop all rugs</a>
      </Section>
    </Page>
  );
}

export function Projects() {
  return (
    <Page eyebrow="Spaces in context" title="Projects" intro="Rugs do their best work when they respond to architecture — light, circulation and furniture. These notes show how we think about placement on real projects.">
      <div className="project-grid">
        {[
          ["Living rooms that hold conversation", "A medium-pile wool rug under the front legs of sofas ties seating together without fighting the architecture. We favour calm grounds with a border or soft medallion when the room already has strong art."],
          ["Dining that tolerates daily use", "Low to medium pile keeps chairs moving smoothly. Leave 60–75 cm of rug beyond the table edge so chairs stay on the textile when pulled out."],
          ["Quiet bedrooms", "Extend the rug beyond the sides and foot of the bed for a soft landing. Wool blends stay comfortable year-round; avoid high-sheen yarns in heavy sun."],
          ["Hospitality corridors", "Runners need dense construction, secure underlay and colours that hide traffic. Flatweaves and low-pile knotted pieces are practical workhorses."],
        ].map(([title, body], i) => (
          <a className="project-card" href="/contact?subject=Project%20enquiry" key={title}>
            <div className="project-card-copy">
              <small>PROJECT / 0{i + 1}</small>
              <b>{title}</b>
              <span>{body}</span>
            </div>
          </a>
        ))}
      </div>
      <Section title="Plan a project with us">
        <p>Share plans or sketches, quantities and the intended finish date. We will outline construction options and a realistic production window.</p>
        <a className="btn-primary" href="/contact?subject=Project%20enquiry">Start a project brief</a>
      </Section>
    </Page>
  );
}

export function Testimonials() {
  const stories = [
    ["Anika R., Mumbai", "Living room · 8×10 hand-tufted wool", "We needed something soft underfoot that still looked tailored. The team helped us pick a size that sat under the sofa legs and left a clean border of floor. The colour matches our curtains far better in person than on screen — glad we asked for extra photos."],
    ["Design studio, Bengaluru", "Hotel corridor runners", "Clear lead times and consistent pile height across twelve runners. Communication on dye lot matching saved us from a visible break between floors."],
    ["Vikram & Meera, Pune", "Custom dining rug", "Odd room proportions made standard sizes useless. Custom sizing and a low pile meant chairs slide easily. Installation day was straightforward."],
  ];
  return (
    <Page eyebrow="Customer stories" title="What clients notice" intro="Real feedback on sizing, colour accuracy and the practical details that matter once a rug is on the floor.">
      <div className="journal-grid">
        {stories.map(([who, meta, quote]) => (
          <article className="journal-card" key={who}>
            <p className="eyebrow">{meta}</p>
            <h2>{who}</h2>
            <p>“{quote}”</p>
          </article>
        ))}
      </div>
      <Section title="Share your experience">
        <p>Ordered with us and want to share photos of your room? We would love to see how the rug lives in your space.</p>
        <a className="btn-outline" href="/contact?subject=Customer%20story">Send your story</a>
      </Section>
    </Page>
  );
}

export function Careers() {
  return (
    <Page eyebrow="Join the studio" title="Careers" intro="We are a small team focused on craft, clear communication and careful logistics. When roles open, they tend to sit at the intersection of product, client service and operations.">
      <Section title="The kind of work we value">
        <CardGrid items={[
          ["Product curiosity", "Comfort explaining weave, fibre and size to someone choosing their first handmade rug."],
          ["Operational care", "Orders, packing notes and delivery coordination done without drama."],
          ["Visual sensibility", "An eye for photography, layout and how colour reads in different light."],
        ]} />
      </Section>
      <div className="feature-panel">
        <span className="feature-number">JOIN</span>
        <div>
          <h2>Register your interest</h2>
          <p>Send the role you are interested in, a short introduction and a relevant portfolio or CV through our contact page. Please avoid sharing sensitive personal information beyond what is needed for an initial conversation.</p>
          <a className="btn-primary" href="/contact?subject=Career%20interest">Get in touch</a>
        </div>
      </div>
    </Page>
  );
}

export function Team() {
  return (
    <Page eyebrow="People behind the work" title="Our team" intro="Design, weaving coordination, client guidance and fulfilment — each role exists so a rug arrives as specified and settles well into your room.">
      <CardGrid items={[
        ["Client guidance", "Helping you compare size, construction and colour against real room photos and daily use."],
        ["Craft coordination", "Working with weaving partners on graphs, dye direction and finishing quality."],
        ["Studio operations", "Quotes, timelines, packing standards and aftercare information you can rely on."],
      ]} />
      <Section title="Talk to a person">
        <p>Prefer a conversation over a form? Call or WhatsApp <strong>+91 9119602103</strong> / <strong>+91 7042537799</strong>, or email <strong>Contact@vasanani.com</strong>.</p>
        <a className="btn-primary" href="/contact">Contact the team</a>
      </Section>
    </Page>
  );
}

export function Infrastructure() {
  return (
    <Page eyebrow="Craft & capability" title="Craft and infrastructure" intro="Handmade rugs depend on skilled hands, reliable materials and finishing that protects the textile for years of use. Here is how we think about the path from yarn to packed shipment.">
      <div className="process-grid">
        {[
          ["Materials", "Wool, cotton foundations and specialty yarns sourced for resilience and colour clarity. Fibre choice is matched to room traffic and cleaning expectations."],
          ["Weaving", "Hand-knotted, hand-tufted and flatweave programmes with partners who understand graph accuracy and consistent tension."],
          ["Finishing", "Washing, shearing and edge work that stabilise the pile and present a clean silhouette on the floor."],
          ["Quality checks", "Size tolerance, colour against reference, backing integrity and packaging suited to long-distance transit."],
          ["Logistics", "Protective packing, clear labelling and coordination with delivery partners so the rug arrives ready to unroll."],
          ["Aftercare", "Care notes matched to fibre and construction, plus a route back to the team if something needs attention."],
        ].map(([t, d], i) => (
          <article className="process-card" key={t}><span>0{i + 1}</span><h2>{t}</h2><p>{d}</p></article>
        ))}
      </div>
      <ContactLink />
    </Page>
  );
}

export function Blog() {
  const posts = [
    ["How to measure a room for a rug", "A simple method using tape, door clearances and furniture legs — before you fall in love with a size that will not fit."],
    ["Wool vs viscose: which belongs where", "Sheen is tempting in a showroom. Traffic, moisture and cleaning habits decide what will still look good in two years."],
    ["Why the back of the rug matters", "Knot structure, foundation and finishing tell you as much as the face pattern. Here is what to look for."],
    ["Layering rugs without visual noise", "Flatweave under a smaller accent piece can work — if scale, colour temperature and pile height are considered together."],
  ];
  return (
    <Page eyebrow="The rug journal" title="Notes from the studio" intro="Practical writing on materials, sizing and living with handmade textiles — written for people choosing a rug they will keep.">
      <div className="journal-grid">
        {posts.map(([title, body]) => (
          <article className="journal-card" key={title}>
            <h2>{title}</h2>
            <p>{body}</p>
            <a href="/rug-buying-guide">Read related guides ↗</a>
          </article>
        ))}
      </div>
      <Section title="Start with the essentials">
        <p>New to handmade rugs? Begin with the <a href="/rug-buying-guide">buying guide</a>, then refine with <a href="/rug-materials">materials</a> and <a href="/rug-placement">placement</a>.</p>
      </Section>
    </Page>
  );
}

export function OrderTracking() {
  const [id, setId] = useState("");
  return (
    <Page eyebrow="Orders" title="Order tracking" intro="Have your order reference ready. For the latest status, reach the team directly — we will confirm dispatch and courier details from our records.">
      <Section title="Track with our team">
        <p>Email or WhatsApp your order ID and registered mobile number. We respond with the current stage: confirmed, in production, dispatched or delivered.</p>
        <form className="contact-form" onSubmit={(e) => { e.preventDefault(); window.open(whatsappUrl("Please share the status of my order " + id), "_blank", "noopener"); }}>
          <label>Order ID<input value={id} onChange={(e) => setId(e.target.value)} placeholder="Your order reference" required /></label>
          <button className="btn-primary" type="submit">Ask on WhatsApp</button>
        </form>
      </Section>
      <Section title="Typical timeline">
        <ul>
          <li><strong>Ready stock</strong> — packing and dispatch windows confirmed after payment clearance.</li>
          <li><strong>Made to order</strong> — production time varies by size and construction; the quote states the estimate.</li>
          <li><strong>Transit</strong> — courier timelines depend on destination; keep your phone reachable for delivery.</li>
        </ul>
      </Section>
    </Page>
  );
}

export function Payments() {
  if (!API) return <Page eyebrow="Payments" title="Payment information" intro="Orders are sent to us on WhatsApp. We confirm the total and how to pay there."><ContactLink /></Page>;
  return (
    <Page eyebrow="Secure payments" title="Payment information" intro="Online payments on this site are processed by Cashfree. Card, UPI and net-banking details are entered on their secure pages — not stored by Vasanani Rugs.">
      <Section title="How checkout works">
        <ol>
          <li>Add rugs to your cart and proceed to checkout.</li>
          <li>Enter delivery details carefully — they appear on the invoice and shipping label.</li>
          <li>You are redirected to Cashfree to complete payment.</li>
          <li>On success, you receive confirmation; keep the order reference for tracking.</li>
        </ol>
      </Section>
      <div className="feature-panel">
        <span className="feature-number">SAFE</span>
        <div>
          <h2>Protect your payment information</h2>
          <p>Never share card details, OTPs, passwords or banking credentials through enquiry forms or chat. Pay online only through checkout. If someone claiming to represent us asks for an OTP, stop and contact us on the numbers published on this site.</p>
          <ContactLink />
        </div>
      </div>
      <Section title="Invoices and refunds">
        <p>Prices are in Indian rupees. Refunds for eligible cancellations or approved returns are issued to the original payment method after confirmation. See <a href="/shipping-returns">shipping and returns</a> for process details.</p>
      </Section>
    </Page>
  );
}
