import { Steps, Story, Ticket } from "../components/OrderKit";
import { useEffect, useState } from "react";
import { products, rooms, weaves } from "../data/products";

import { getSiteContent } from "../lib/siteContent";
import { API, money, readCart, writeCart, cartRows, whatsappUrl } from "../lib/store";
const wrap = (eyebrow, title, children) => <main className="store-page"><div className="store-heading"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1></div>{children}</main>;
const Info = ({title, children}) => <section className="info-section"><h2>{title}</h2>{children}</section>;

const roomNotes = {
  "Living Room": "Start with the seating area. Let at least the front legs of the sofa and chairs rest on the rug, and pick a resilient fibre such as wool for daily use.",
  "Dining Room": "Allow about 60–75 cm beyond the table so chairs stay on the rug when pulled out. A low pile or flat weave makes moving chairs and cleaning easier.",
  Bedroom: "Let the rug extend past the sides and foot of the bed, or use two runners beside it. Softer textures suit this low-traffic room.",
  "Kids Room": "Choose a low, easy-to-vacuum surface and use a non-slip pad. Ask us about fibre and dye details before ordering.",
  Hallway: "Pick a runner that leaves a border of floor on both sides and clears every door. A dense, low pile handles footfall well.",
};

export function Collections() {
  return wrap("Find your fit", "Collections", <>
    <div className="text-page">
      <p>Every room asks something different of a rug. Choose a room below to see its designs, or read on to decide which size and weave will work for you.</p>
    </div>
    <div className="rooms-grid">{rooms.map((r) => <a className="room-card" href={r.count ? `/shop?room=${encodeURIComponent(r.name)}` : `/contact?subject=${encodeURIComponent(r.name + " rug")}`} key={r.name}><img src={r.image} alt={r.name} /><div className="room-info"><h3>{r.name}</h3><span>{r.count ? `${r.count} ${r.count === 1 ? "design" : "designs"}` : "Enquire"}</span></div></a>)}</div>
    <div className="text-page">
      <Info title="Choosing by room">{rooms.map((r) => <p key={r.name}><strong>{r.name}.</strong> {roomNotes[r.name]}</p>)}</Info>
      <Info title="Choosing by weave">{weaves.map((w) => <p key={w.name}><a href={`/shop?weave=${encodeURIComponent(w.name)}`}>{w.name}</a>: {w.desc}</p>)}</Info>
      <Info title="Before you decide">
        <p>Mark the rug’s outline on the floor with tape and check door clearance. Our <a href="/size-guide">size guide</a> and <a href="/rug-materials">materials guide</a> can help.</p>
        <p>Need a different size or colour? <a href="/custom-rugs">Send a custom enquiry</a>.</p>
      </Info>
    </div>
  </>);
}

export function About() {
  return wrap("Our story", "Crafted with care, made to be lived with",
    <div className="text-page">
      <p>Vasanani Rugs is built around a simple idea: a handmade rug should earn its place on the floor — through honest materials, clear sizing and construction that matches how you actually use the room.</p>
      <Info title="What we stand for">
        <p>We work with weaving traditions that still depend on skilled hands: hand-knotting for longevity and detail, hand-tufting for soft comfort and practical timelines, and flatweaves for graphic, low-profile spaces. Every recommendation starts with your dimensions, traffic and light — not a generic trend label.</p>
      </Info>
      <Info title="The craft behind every rug">
        <div className="craft-grid">{weaves.map(w => <article className="craft-card" key={w.name}><h3>{w.name}</h3><p>{w.desc}</p></article>)}</div>
      </Info>
      <Info title="From studio to your door">
        <p>We help you compare size and fibre, confirm details in writing for custom work, and pack finished pieces for safe transit. After delivery, care guidance is matched to the construction you chose.</p>
      </Info>
      <Info title="Talk with us">
        <p>Call or WhatsApp <strong>+91 9119602103</strong> / <strong>+91 7042537799</strong>, or email <strong>Contact@vasanani.com</strong>. Prefer a form? Use the contact page with a room photo attached in your description.</p>
      </Info>
      <a className="btn-primary" href="/collections">Explore collections</a>{" "}
      <a className="btn-outline" href="/rug-buying-guide">Read the buying guide</a>
    </div>
  );
}

export function Contact() {
 const [status,setStatus]=useState("");
 const info=getSiteContent().contact;
 const phones=[info.phone1,info.phone2].filter(Boolean);
 const digits=n=>n.replace(/\D/g,"");
 const subject=new URLSearchParams(window.location.search).get("subject")||"";
 const send=async e=>{e.preventDefault();const form=e.currentTarget;const f=Object.fromEntries(new FormData(form));
  if(!API){window.open(whatsappUrl(`Enquiry from ${f.name}\n${[f.email,f.phone].filter(Boolean).join(" / ")}\n${f.message}`),"_blank","noopener");setStatus("WhatsApp is opening with your message. Press send there to reach us.");return;}
  setStatus("Sending…");
  try{const r=await fetch(`${API}/api/enquiries`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:f.name,contact:[f.email,f.phone].filter(Boolean).join(" / "),message:f.message})});if(!r.ok)throw new Error();form.reset();setStatus("Thank you. Your enquiry has been received.");}
  catch{setStatus("Your enquiry could not be sent. Please call, WhatsApp or email us using the details above.");}};
 return wrap("We are here to help","Contact Vasanani Rugs",<div className="text-page"><p>{info.intro}</p>
  <Info title="Reach us directly">
   {phones.map(n=><p key={n}>{n}: <a href={`tel:+${digits(n)}`}>Call</a> or <a href={`https://wa.me/${digits(n)}`} target="_blank" rel="noreferrer">WhatsApp</a></p>)}
   <p>Email: <a href={`mailto:${info.email}`}>{info.email}</a></p>
  </Info>
  <Info title="Help us answer faster"><ul><li>Room type and the space available, in feet or centimetres.</li><li>Colours, style or the rug name you have in mind.</li><li>Your budget range and when you need it.</li><li>For an existing order, your order ID.</li></ul><p>You can share room photos with us on WhatsApp.</p></Info>
  <Info title="Quick answers"><p><a href="/size-guide">Size guide</a>, <a href="/shipping-returns">shipping and returns</a>, <a href="/care-instructions">rug care</a> and <a href="/faqs">FAQs</a>.</p></Info>
  <h2>Send an enquiry</h2><form className="contact-form" onSubmit={send}><label>Name<input required name="name" autoComplete="name"/></label><label>Email<input required type="email" name="email" autoComplete="email"/></label><label>Phone (optional)<input name="phone" type="tel" autoComplete="tel"/></label><label>How can we help?<textarea required name="message" rows="5" maxLength="1000" defaultValue={subject}/></label><button className="btn-primary">Submit enquiry</button>{status&&<p role="status">{status}</p>}</form></div>);
}

export function Cart() {
  const [items, setItems] = useState(readCart);
  const update = (next) => { setItems(next); writeCart(next); };
  useEffect(() => { const sync = () => setItems(readCart()); window.addEventListener("storage", sync); return () => window.removeEventListener("storage", sync); }, []);
  const rows = cartRows(items);
  if (!rows.length) return <main className="order"><h1>Your bag is empty</h1><Story image={1} title="Find your first rug">Browse by size, colour and weave. <a href="/shop">Shop rugs</a></Story></main>;
  return <main className="order"><Steps at={0} /><h1>Your bag</h1><div className="order-grid"><div>{rows.map((i) => <article className="bag-item" key={i.id + i.size}><img src={i.product.image} alt={i.product.name} /><div><h3>{i.product.name}</h3><p>{i.product.size} · {money(i.product.price)}</p><label>Quantity <select value={i.qty} onChange={(e) => update(items.map((x) => x.id === i.id && x.size === i.size ? { ...x, qty: Number(e.target.value) } : x))}>{Array.from({ length: i.product.unique ? 1 : 10 }, (_, n) => <option key={n + 1}>{n + 1}</option>)}</select></label><button type="button" className="link" onClick={() => update(items.filter((x) => !(x.id === i.id && x.size === i.size)))}>Remove</button></div><b>{money(i.product.price * i.qty)}</b></article>)}</div><div><Ticket rows={rows}><a className="btn-primary" href="/checkout">Add delivery details</a></Ticket><Story image={2} title="Check the size first">Mark the rug’s outline on your floor with tape. <a href="/size-guide">Size guide</a></Story></div></div></main>;
}

export function SizeGuide() {
  return wrap("Find the right fit", "Rug size guide",
    <div className="text-page">
      <p>Use this as a starting point, then measure your own room. Handmade sizes can vary slightly — confirm the exact centimetres listed on each product.</p>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Size (feet)</th><th>Approx. in cm</th><th>Where it works</th></tr></thead>
          <tbody>
            <tr><td>2×3 ft</td><td>60 × 90 cm</td><td>Door mat spot, bathroom, bedside</td></tr>
            <tr><td>3×5 ft</td><td>90 × 150 cm</td><td>Entry, beside a bed</td></tr>
            <tr><td>4×6 ft</td><td>120 × 180 cm</td><td>Study corner, under a coffee table</td></tr>
            <tr><td>5×7 / 5×8 ft</td><td>150 × 210 / 150 × 240 cm</td><td>Small living room, single bed</td></tr>
            <tr><td>6×9 ft</td><td>180 × 270 cm</td><td>Medium living room</td></tr>
            <tr><td>8×10 ft</td><td>240 × 300 cm</td><td>Queen bed, 6-seat dining</td></tr>
            <tr><td>9×12 ft</td><td>270 × 360 cm</td><td>King bed, large living room</td></tr>
            <tr><td>10×14 ft</td><td>300 × 420 cm</td><td>Very large or open-plan rooms</td></tr>
            <tr><td>2.5×6 to 2.5×12 ft</td><td>75 × 180 to 75 × 360 cm</td><td>Hallways and bedside runners</td></tr>
          </tbody>
        </table>
      </div>
      <Info title="How much space to leave"><p>Living room: front legs of seating on the rug. Dining: at least 60 cm past the table on every side. Hallway: about 15 cm of floor on each side.</p></Info>
      <Info title="Need a non-standard size?"><p>Custom lengths and villa-scale pieces are available on enquiry. Share a floor sketch via the <a href="/contact">contact page</a>.</p></Info>
    </div>
  );
}

export function CareInstructions() {
  return wrap("Keep it beautiful", "Rug care instructions",
    <div className="text-page">
      <p>Care depends on fibre, construction, dyes and backing. Always follow any notes supplied with your specific rug.</p>
      <Info title="Everyday care">
        <ul>
          <li>Vacuum regularly with suction suited to the pile; avoid aggressive beater bars on delicate or high-pile pieces.</li>
          <li>Rotate 180° every 6–12 months to even out wear and sun exposure.</li>
          <li>Use a quality rug pad to reduce slip and abrasion on hard floors.</li>
          <li>Limit prolonged harsh sunlight where dyes may fade over time.</li>
        </ul>
      </Info>
      <Info title="Spills and stains">
        <ul>
          <li>Blot immediately with a clean, absorbent white cloth — do not rub.</li>
          <li>Work from the outside of the spill toward the centre.</li>
          <li>Test any cleaner on a hidden corner first.</li>
          <li>Avoid soaking, bleach and harsh solvents. For wool, silk or valuable pieces, use a rug-cleaning professional.</li>
        </ul>
      </Info>
      <Info title="Storage">
        <p>Clean and dry completely. Roll (do not fold), wrap in breathable material, and store cool and dry, away from pests and damp.</p>
      </Info>
    </div>
  );
}

export function ShippingReturns() {
  return wrap("Before you order", "Shipping, cancellation & refunds",
    <div className="text-page">
      <Info title="Shipping and delivery">
        <ul>
          <li>Timing depends on stock versus made-to-order status and your address. We confirm estimates after order.</li>
          <li>Orders above ₹25,000 ship free within the stated service area unless noted otherwise.</li>
          <li>Provide a complete address and a reachable mobile number for courier coordination.</li>
          <li>Inspect packaging on delivery and report visible damage promptly with photos.</li>
        </ul>
      </Info>
      <Info title="Cancellation">
        <p>Contact us with your order ID before dispatch. Custom and made-to-order rugs may not be cancellable once weaving has started.</p>
      </Info>
      <Info title="Returns and refunds">
        <p>Contact us before returning anything. We confirm eligibility and share instructions. Approved refunds go to the original payment method.</p>
      </Info>
      <Info title="Contact">
        <p>Call or WhatsApp +91 9119602103 or +91 7042537799, or email Contact@vasanani.com.</p>
      </Info>
    </div>
  );
}

const questions = [
  ["How do I choose the right size?", "Measure the room and mark the footprint with tape. In living rooms, aim for front legs of seating on the rug. In dining rooms, leave about 60–75 cm beyond the table for chairs."],
  ["Hand-knotted vs hand-tufted?", "Hand-knotted rugs are tied knot by knot and show the pattern on the back — long-wearing and detailed. Hand-tufted rugs are punched into a backing and finished with a secondary backing — softer timelines and a plush face."],
  ["Best material for a family living room?", "Wool is the usual choice: resilient and comfortable for regular vacuuming. Keep delicate silk faces for lower-traffic rooms."],
  ["Do you offer custom sizes?", "Yes. Share dimensions, photos and preferred style for a written quote before production."],
  ["How long does delivery take?", "Ready stock ships after payment clearance; made-to-order follows the quote. Transit depends on destination."],
  ["Can I return a rug?", "Contact us first with your order ID. Custom pieces may not be returnable once weaving has started. Do not ship returns without instructions."],
  ["How should I clean my rug?", "Vacuum gently, blot spills, rotate periodically. See Care instructions for fibre-specific notes."],
  ["Will the colour match my screen?", "Screens and handmade dyes vary. Request current photos and view colour in your own light when possible."],
  ["How do I order?", API ? "Add to cart, checkout, pay securely via Cashfree, and keep your order reference." : "Add to cart, fill in checkout and send the order on WhatsApp. We confirm the order and payment there."],
  ["Do you work with designers?", "Yes — use the wholesale or contact pages with quantities, drawings and timelines."],
];

export function FAQs() {
  const [open, setOpen] = useState(0);
  return wrap("A little help", "Frequently asked questions",
    <div className="faq-list">
      {questions.map(([q, a], i) => (
        <section className="faq-item" key={q}>
          <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            <span>{q}</span><span>{open === i ? "−" : "+"}</span>
          </button>
          {open === i && <p>{a}</p>}
        </section>
      ))}
      <p className="faq-contact">Still have a question? <a href="/contact">Contact our team</a>.</p>
    </div>
  );
}

export function Legal({ path }) {
  const privacy = path === "/privacy";
  return wrap("Information", privacy ? "Privacy policy" : "Terms & conditions",
    <div className="text-page">
      {privacy ? (
        <>
          <p>This policy explains how Vasanani uses the information you give us.</p>
          <Info title="Orders and enquiries on WhatsApp"><p>When a form opens WhatsApp, the details you typed are sent to us only when you press send, and WhatsApp’s own privacy terms apply.</p></Info>
          <Info title="Information we collect">
            <p>Your name, email, mobile number, delivery address and message when you order or enquire. Your cart is stored in your browser.</p>
          </Info>
          <Info title="How we use it">
            <p>To process orders, take payment and answer questions. This site does not store payment details. Delivery partners receive what they need to ship.</p>
          </Info>
          <Info title="Your choices">
            <p>Call or WhatsApp +91 9119602103 or +91 7042537799, or email Contact@vasanani.com to access, correct or delete your information.</p>
          </Info>
        </>
      ) : (
        <>
          <p>By using this website or placing an order, you agree to these terms.</p>
          <Info title="Orders and prices">
            <p>Prices are in Indian rupees. Orders depend on availability. If we cannot fulfil a paid order, we refund the amount paid.</p>
          </Info>
          <Info title="Payment"><p>{API ? "Online payments are processed by Cashfree Payments." : "Orders are sent on WhatsApp. We confirm payment details with you directly."}</p></Info>
          <Info title="Product appearance">
            <p>Handmade rugs can vary slightly in size, colour and texture. Colours may differ across screens — ask for current photographs when needed.</p>
          </Info>
          <Info title="Shipping, cancellation and refunds">
            <p>See our <a href="/shipping-returns">shipping and refund policy</a>.</p>
          </Info>
        </>
      )}
    </div>
  );
}
