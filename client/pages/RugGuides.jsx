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

export function RugMaterials() {
  return (
    <Page eyebrow="Fibre & feel" title="Rug materials" intro="Material decides how a rug feels underfoot, how it ages in sun and traffic, and how you clean it. Choose for the room you have — not only the sample you loved in isolation.">
      <div className="guide-lead">
        <span>QUICK ORIENTATION</span>
        <h2>Start with use, then refine by touch.</h2>
        <p>High-traffic family rooms favour resilient wool. Formal, low-traffic spaces can take silk highlights. Kitchens and entries need fibres that tolerate moisture and frequent vacuuming.</p>
      </div>
      <CardGrid items={[
        ["Wool", "The workhorse of handmade rugs: resilient, naturally soil-resistant, warm and repairable. Ideal for living rooms, bedrooms and most residential traffic. Vacuum with suction suited to pile; avoid aggressive beater bars on delicate finishes."],
        ["Silk & silk blends", "Fine sheen and sharp pattern definition. Best in low-traffic, dry rooms. Pure silk needs careful professional cleaning; many designs use silk only for highlights on a wool field."],
        ["Cotton", "Common in foundations (warp and weft) and in flatweaves. Breathable and stable when well constructed. Cotton faces suit casual spaces more than heavy, muddy traffic."],
        ["Jute & natural plant fibres", "Earthy texture and a casual look. Better for dry areas; prolonged moisture can affect plant fibres. Pair with appropriate underlay."],
        ["Viscose / bamboo silk", "Attractive sheen at a softer price point. Can crush or water-spot more readily than wool — use in lighter-traffic zones and follow care notes closely."],
        ["Blends", "Wool-silk or wool-viscose combinations balance durability and lustre. Always ask which fibre sits in the pile versus the foundation."],
      ]} />
      <Section title="Questions worth asking">
        <ul>
          <li>What fibre is in the pile, and what is in the foundation?</li>
          <li>Is any “silk” highlight real silk or a plant-based alternative?</li>
          <li>What cleaning method is recommended for this exact construction?</li>
        </ul>
        <ContactLink />
      </Section>
    </Page>
  );
}

export function WeavingTechniques() {
  return (
    <Page eyebrow="How rugs are made" title="Weaving techniques" intro="Construction affects price, lead time, edge finish and how long a rug keeps its structure. Three families cover most of what you will see in our collection.">
      <CardGrid items={[
        ["Hand-knotted", "Individual knots tied around warp threads, then secured with weft. Labour-intensive and long-wearing. The pattern is visible on the back. Knot density (KPSI) influences detail, not comfort alone — a well-made lower-density rug can outperform a poorly finished fine one."],
        ["Hand-tufted", "Yarn punched through a backing cloth with a tufting tool, then locked with adhesive and a secondary backing. Faster than knotted work, with a soft surface. Edges and backing quality matter for longevity."],
        ["Flatweave (kilim, dhurrie)", "No pile — weft faces create the pattern. Lightweight, often reversible, excellent for layering and high-traffic zones where a low profile is preferred."],
      ]} />
      <Section title="Finishing steps that matter">
        <p>After weaving, rugs are typically washed, dried, sheared to an even pile and finished at the edges. Washing reveals true colour; shearing controls the hand-feel; proper edges stop premature wear.</p>
      </Section>
      <Section title="Choosing a technique">
        <ul>
          <li><strong>Heirloom & detail</strong> — hand-knotted.</li>
          <li><strong>Soft comfort, clearer timelines</strong> — hand-tufted.</li>
          <li><strong>Graphic, light, practical</strong> — flatweave.</li>
        </ul>
        <a className="btn-outline" href="/shop">Browse by weave in the shop</a>
      </Section>
    </Page>
  );
}

export function RugBuyingGuide() {
  return (
    <Page eyebrow="Before you buy" title="Rug buying guide" intro="A clear sequence — measure, choose construction, confirm fibre, then judge colour in the light you actually live with.">
      <div className="process-grid">
        {[
          ["01", "Measure the room", "Note length, width, door arcs and radiator or vent clearances. Mark a tape outline on the floor to test scale."],
          ["02", "Decide traffic", "Family lounge, quiet bedroom or formal dining — traffic drives pile height and fibre."],
          ["03", "Pick construction", "Knotted, tufted or flatweave. Match technique to lifespan expectations and budget."],
          ["04", "Confirm materials", "Pile and foundation fibres, dye approach, and any specialty yarns."],
          ["05", "Check colour carefully", "Request current photos. View samples in daylight and evening light; screens vary."],
          ["06", "Plan underlay & care", "A good rug pad protects floor and textile. Know the cleaning method before the rug arrives."],
        ].map(([n, t, d]) => (
          <article className="process-card" key={n}><span>{n}</span><h2>{t}</h2><p>{d}</p></article>
        ))}
      </div>
      <Section title="Quality signals">
        <ul>
          <li>Even edges and secure fringes or finished ends — not loosely glued shortcuts.</li>
          <li>On knotted rugs, a coherent pattern on the back.</li>
          <li>Colour that continues down the pile, not only on the tips.</li>
          <li>Honest size tolerance notes for handmade work.</li>
        </ul>
      </Section>
      <Section title="Go deeper">
        <p>Continue with <a href="/rug-placement">placement</a>, <a href="/rug-materials">materials</a>, <a href="/size-guide">size guide</a> and <a href="/care-instructions">care</a>.</p>
      </Section>
    </Page>
  );
}

export function RugPlacement() {
  return (
    <Page eyebrow="Scale & layout" title="Size and placement" intro="Placement is where a good rug either anchors a room or floats awkwardly. Use furniture legs and circulation paths as your guides.">
      <CardGrid items={[
        ["Living rooms", "Aim for at least the front legs of sofas and chairs on the rug. In larger rooms, all legs on the rug creates a generous island. Leave a consistent border of floor where architecture allows."],
        ["Dining rooms", "Extend roughly 60–75 cm beyond the table on all sides so chairs remain on the rug when pulled out. Choose lower pile for ease of movement."],
        ["Bedrooms", "Run the rug under the lower two-thirds of the bed, with overhang on the sides and foot. Twin bedside rugs are an alternative in tight rooms."],
        ["Hallways", "Leave a small border of floor on both sides. Confirm door clearance. Secure with an underlay suited to runners."],
      ]} />
      <Section title="Common sizing starting points">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Room idea</th><th>Often works</th><th>Notes</th></tr></thead>
            <tbody>
              <tr><td>Compact seating</td><td>152×244 cm</td><td>Front legs on rug</td></tr>
              <tr><td>Main living</td><td>244×305 / 274×366 cm</td><td>Match sofa length</td></tr>
              <tr><td>Dining 6-seater</td><td>244×305 cm</td><td>Check chair pull-out</td></tr>
              <tr><td>King bed</td><td>274×366 cm</td><td>Or large runner set</td></tr>
            </tbody>
          </table>
        </div>
      </Section>
      <ContactLink />
    </Page>
  );
}

export function RugStyles() {
  return (
    <Page eyebrow="Pattern language" title="Styles and patterns" intro="Style is more than a mood board label — it is scale of motif, contrast and how busy the rest of the room already is.">
      <CardGrid items={[
        ["Traditional", "Medallions, borders and floral or vine work rooted in classical weaving vocabularies. Grounds a room with history; pair with calmer upholstery if the pattern is dense."],
        ["Transitional", "Softer traditional structures with updated colour or simplified motifs — bridges classic furniture and contemporary art."],
        ["Contemporary / modern", "Geometry, abstract fields, open space and restrained palettes. Lets architecture and furniture lead."],
        ["Tribal & geometric", "Bold repeats, symbolic motifs and strong contrast. Excellent as a focal layer over plain flooring."],
        ["Solid & textured", "Colour and pile variation without strong pattern — useful under patterned sofas or busy curtains."],
      ]} />
      <Section title="Mixing patterns">
        <p>If curtains or upholstery are active, choose a quieter field. If walls and furniture are simple, a stronger medallion or geometric can carry the room. Repeat one colour from the rug elsewhere for cohesion.</p>
        <a className="btn-primary" href="/shop">Explore styles in the shop</a>
      </Section>
    </Page>
  );
}

export function RugGlossary() {
  const terms = [
    ["KPSI", "Knots per square inch — a density measure for hand-knotted rugs. Higher density supports finer detail; quality of wool and finishing still matter."],
    ["Pile", "The cut or looped surface you walk on. Height affects softness, vacuuming and how chairs move."],
    ["Warp & weft", "Foundation threads: warps run lengthways under tension; wefts cross them. Cotton and wool are common."],
    ["Selvedge", "The reinforced side edges of a rug."],
    ["Medallion", "A central motif anchoring many traditional designs."],
    ["Border", "Framing bands around the field; helps the rug read finished against the floor."],
    ["Abrash", "Natural, subtle colour variation from dye lots or hand dyeing — often valued, not a defect."],
    ["Kilim / dhurrie", "Flatwoven textiles without pile."],
    ["Hand-tufted", "Yarn punched into a backing and secured, distinct from hand-knotted structure."],
    ["Underlay / pad", "Layer beneath the rug for safety, comfort and floor protection."],
  ];
  return (
    <Page eyebrow="Shared language" title="Rug glossary" intro="Short definitions so conversations about construction and design stay precise.">
      <div className="guide-card-grid">
        {terms.map(([t, d]) => (
          <article className="guide-card" key={t}><h3>{t}</h3><p>{d}</p></article>
        ))}
      </div>
    </Page>
  );
}

export function Sustainability() {
  return (
    <Page eyebrow="Materials & longevity" title="Sustainability notes" intro="The most responsible rug is one that is well made, correctly specified and cared for so it stays in use. We avoid blanket certification claims; ask for product-specific detail when it matters to your project.">
      <CardGrid items={[
        ["Longevity first", "A durable construction that matches real traffic reduces replacement cycles. Hand-knotted wool in the right room can serve decades with care."],
        ["Fibre choices", "Natural fibres such as wool are renewable and repairable when maintained. Synthetic content should be disclosed when present."],
        ["Finish & chemistry", "Ask about dyes and finishing if you have sensitive indoor-air requirements — especially for commercial projects."],
        ["Packaging & transport", "Protective packing prevents damage that would otherwise force returns or early replacement."],
      ]} />
      <p className="guide-disclaimer">Vasanani Rugs does not make blanket environmental or ethical certification claims on this page. Request product-specific evidence before relying on any such claim in a specification.</p>
      <ContactLink />
    </Page>
  );
}

export function InteriorDesignGuide() {
  return (
    <Page eyebrow="For designers & project teams" title="Specify rugs with confidence" intro="A practical briefing framework for interior designers, architects, hospitality teams and anyone coordinating multiple rooms.">
      <Section title="Brief checklist">
        <div className="guide-card-grid">
          {[
            ["Dimensions", "Clear floor size, obstacles, door swings and preferred rug footprint."],
            ["Construction", "Knotted, tufted or flatweave — with pile height and backing notes."],
            ["Colour & pattern", "Reference palette, pattern scale, sample approval and lighting conditions."],
            ["Performance", "Slip resistance, chair movement, maintenance and suitability for the environment."],
            ["Commercial details", "Quantity, destination, required date, budget range and approval contact."],
            ["Documentation", "Any fire, safety or indoor-air requirements for public or multi-unit projects."],
          ].map(([title, body]) => (
            <article className="guide-card" key={title}><h3>{title}</h3><p>{body}</p></article>
          ))}
        </div>
      </Section>
      <Section title="Hospitality and high-use spaces">
        <p>Do not specify on appearance alone. Confirm performance information, cleaning requirements and suitability with the project team before locking a schedule.</p>
      </Section>
      <Section title="Send a clear enquiry">
        <p>Share plans or dimensions, room photographs, quantities, preferred palette and target delivery date.</p>
        <a className="btn-primary" href="/wholesale">Trade & wholesale enquiries ↗</a>
      </Section>
    </Page>
  );
}

export function Sitemap() {
  const groups = [
    ["Shop", [["Home", "/"], ["Shop all rugs", "/shop"], ["Collections", "/collections"], ["Custom rugs", "/custom-rugs"], ["Gallery", "/gallery"]]],
    ["Rug knowledge", [["Buying guide", "/rug-buying-guide"], ["Materials", "/rug-materials"], ["Weaving techniques", "/weaving-techniques"], ["Size & placement", "/rug-placement"], ["Styles & patterns", "/rug-styles"], ["Rug glossary", "/rug-glossary"], ["Sustainability", "/sustainability"], ["Interior design guide", "/interior-design-guide"]]],
    ["Company", [["Our story", "/about"], ["Team", "/team"], ["Craft & infrastructure", "/infrastructure"], ["Projects", "/projects"], ["Customer stories", "/testimonials"], ["Careers", "/careers"], ["Locations", "/locations"], ["Journal", "/journal"], ["Trade & wholesale", "/wholesale"]]],
    ["Customer care", [["FAQs", "/faqs"], ["Size guide", "/size-guide"], ["Care instructions", "/care-instructions"], ["Shipping & returns", "/shipping-returns"], ["Order tracking", "/order-tracking"], ["Payments", "/payments"], ["Contact", "/contact"]]],
    ["Legal", [["Privacy policy", "/privacy"], ["Terms & conditions", "/terms"]]],
  ];
  return (
    <Page eyebrow="Explore the website" title="Sitemap" intro="All the main sections and information pages, gathered in one place.">
      <div className="sitemap-grid">
        {groups.map(([group, links]) => (
          <section key={group}>
            <h2>{group}</h2>
            {links.map(([label, url]) => (
              <a href={url} key={url}>{label} ↗</a>
            ))}
          </section>
        ))}
      </div>
    </Page>
  );
}
