import { useMemo, useState } from "react";
import { products, rooms, weaves } from "../data/products";
import ProductCard from "../components/ProductCard";

const money = n => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
const wrap = (eyebrow, title, children) => <main className="store-page"><div className="store-heading"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1></div>{children}</main>;
const Info = ({title, children}) => <section className="info-section"><h2>{title}</h2>{children}</section>;

export function Shop({path}) {
  const params = new URLSearchParams(window.location.search);
  const [q, setQ] = useState(params.get("q") || "");
  const [room, setRoom] = useState(params.get("room") || "All");
  const [sort, setSort] = useState("featured");
  const [badge, setBadge] = useState(params.get("badge") || "");
  const [weave, setWeave] = useState("All");
  const [color, setColor] = useState("All");
  const list = useMemo(() => {
    let a = products.filter(p => {
      const searchable = [p.name,p.category,p.weave,p.color,p.description].join(" ").toLowerCase();
      return (room === "All" || p.category === room) && (weave === "All" || p.weave === weave) && (color === "All" || p.color === color) && (!badge || p.badge === badge) && searchable.includes(q.trim().toLowerCase());
    });
    if (sort === "low") a.sort((x,y) => x.price-y.price);
    if (sort === "high") a.sort((x,y) => y.price-x.price);
    return a;
  }, [q, room, weave, color, sort, badge]);
  const clearFilters = () => { setQ(""); setRoom("All"); setWeave("All"); setColor("All"); setSort("featured"); setBadge(""); };
  return wrap("THE COLLECTION", path === "/search" ? "Search rugs" : "Rugs, chosen with intention", <>
    <div className="catalog-intro"><p>Explore by room, weave, colour or name. Use the filters to narrow the edit and open any piece for its available specifications.</p><a href="/rug-buying-guide">Not sure where to begin? Read our buying guide ↗</a></div>
    <div className="catalog-tools">
      <form className="catalog-search" onSubmit={e=>e.preventDefault()}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></svg>
        <input aria-label="Search rugs" value={q} onChange={e=>setQ(e.target.value)} placeholder="Try “blue”, “living room” or “hand knotted”"/>
        {q && <button type="button" onClick={()=>setQ("")}>Clear</button>}
      </form>
      <div className="catalog-filters">
        <label>Room<select aria-label="Filter by room" value={room} onChange={e=>setRoom(e.target.value)}>{["All",...new Set(products.map(p=>p.category))].map(x=><option key={x}>{x}</option>)}</select></label>
        <label>Weave<select aria-label="Filter by weave" value={weave} onChange={e=>setWeave(e.target.value)}>{["All",...new Set(products.map(p=>p.weave))].map(x=><option key={x}>{x}</option>)}</select></label>
        <label>Colour<select aria-label="Filter by colour" value={color} onChange={e=>setColor(e.target.value)}>{["All",...new Set(products.map(p=>p.color))].map(x=><option key={x}>{x}</option>)}</select></label>
        <label>Sort<select aria-label="Sort products" value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label>
        <button type="button" className="catalog-reset" onClick={clearFilters}>Reset filters ↺</button>
      </div>
    </div>
    <div className="catalog-results"><p><strong>{list.length}</strong> {list.length===1?"rug":"rugs"} found</p><span>Showing catalogue items matching your selection</span></div>
    {list.length ? <div className="products-grid">{list.map(p=><ProductCard key={p.id} product={p}/>)}</div> : <div className="catalog-empty"><h2>No rugs found</h2><p>Try a broader search or clear one of the filters.</p><button type="button" className="btn-outline" onClick={clearFilters}>Clear all filters</button></div>}
  </>);
}

export function ProductDetail({path}) {
  const id=Number(path.split("/")[2]), p=products.find(x=>x.id===id);
  const [qty,setQty]=useState(1);
  if(!p) return wrap("Collection","Product not found",<a className="btn-outline" href="/shop">Return to shop</a>);
  const add=()=>{const cart=JSON.parse(localStorage.getItem("vasnani-cart")||"[]");const found=cart.find(x=>x.id===p.id);if(found)found.qty+=qty;else cart.push({id:p.id,qty});localStorage.setItem("vasnani-cart",JSON.stringify(cart));window.location.href="/cart";};
  return wrap("THE VASNANI COLLECTION",p.name,<>
    <nav className="product-breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/shop">Shop</a><span>/</span><span>{p.name}</span></nav>
    <div className="product-detail product-detail-premium">
      <div className="product-detail-visual"><img src={p.image} alt={p.name}/>{p.badge&&<span className="badge badge-bestseller">{p.badge}</span>}<p>Catalogue image · Refer to the product team for current photographs and availability.</p>
        <div className="product-visualizer-cta"><a href="/shop">See this rug in your room ↗</a><span> · Visualizer coming soon — request a mockup from our team</span></div>
      </div>
      <div className="product-detail-panel">
        <p className="eyebrow">{p.category} / {p.color}</p><h2>{p.name}</h2><p className="detail-price">{money(p.price)}</p>
        {p.originalPrice>p.price&&<p className="product-original-price">Reference price <s>{money(p.originalPrice)}</s></p>}
        <p className="product-description">{p.description}</p>
        {p.artisan && <div className="product-artisan-block"><strong>Handcrafted by {p.artisan.name}</strong><span>{p.artisan.village} · Approx. {p.artisan.days} days of weaving</span></div>}
        <div className="product-spec-grid"><div><span>WEAVE</span><b>{p.weave}</b></div><div><span>SIZE</span><b>{p.size}</b></div><div><span>COLOUR</span><b>{p.color}</b></div><div><span>ROOM</span><b>{p.category}</b></div></div>
        <p className="product-spec-note">Fibre composition, pile height, backing and care details are not listed in the current catalogue. Please confirm these specifications before purchase.</p>
        <label className="product-quantity">Quantity <input type="number" min="1" value={qty} onChange={e=>setQty(Math.max(1,Number(e.target.value)||1))}/></label>
        <button className="btn-primary" onClick={add}>Add to Cart</button>
        {p.sampleAvailable && <a className="btn-outline" href={"/contact?subject="+encodeURIComponent("Sample request for "+p.name)}>Request colour sample</a>}
        <a className="btn-outline" href={"/contact?subject="+encodeURIComponent("Enquiry about "+p.name)}>Ask about this rug</a>
        <div className="product-service-notes"><p><b>Need a different size?</b> <a href="/custom-rugs">Discuss a custom requirement ↗</a></p><p><b>Choosing for a room?</b> <a href="/rug-placement">Read placement advice ↗</a></p><p><b>Authenticity</b> Every handmade rug ships with a certificate of authenticity.</p></div>
      </div>
    </div>
    <section className="product-detail-more"><div><span>PRODUCT CARE</span><h3>Check before you clean</h3><p>Cleaning advice depends on the exact fibre, dyes and backing. Ask for the product-specific care instructions.</p><a href="/care-instructions">Read the care guide ↗</a></div><div><span>MORE TO EXPLORE</span><h3>Compare materials & weaves</h3><p>Understand how construction and fibre affect appearance, maintenance and everyday use.</p><a href="/weaving-techniques">Explore weaving techniques ↗</a></div></section>
  </>);
}

export function Collections() { return wrap("Find your fit","Collections",<div className="rooms-grid">{rooms.map(r=><a className="room-card" href={`/shop?room=${encodeURIComponent(r.name)}`} key={r.name}><img src={r.image} alt={r.name}/><div className="room-info"><h3>{r.name}</h3><span>{r.count} designs</span></div></a>)}</div>); }

export function About() { return wrap("Our story","Crafted with care, made to be lived with",<div className="text-page"><p>Vasnani Rugs celebrates the artistry of rug making and the character that handcrafted pieces bring to a home. Our collection brings together timeless patterns, considered colours and traditional weaving techniques.</p><Info title="The craft behind every rug"><div className="craft-grid">{weaves.map(w=><article className="craft-card" key={w.name}><h3>{w.name}</h3><p>{w.desc}</p></article>)}</div></Info><Info title="Made for your space"><p>Explore rugs by room, compare sizes and styles, and contact our team for help with product details or custom requirements.</p></Info><a className="btn-primary" href="/collections">Explore collections</a></div>); }

export function Contact() {
 const [sent,setSent]=useState(false);
 return wrap("We are here to help","Contact Vasnani Rugs",<div className="text-page"><p>Have a question about a rug, size or custom requirement? Send an enquiry and our team can follow up.</p><form className="contact-form" onSubmit={e=>{e.preventDefault();setSent(true)}}><label>Name<input required name="name" autoComplete="name"/></label><label>Email<input required type="email" name="email" autoComplete="email"/></label><label>Phone (optional)<input name="phone" type="tel" autoComplete="tel"/></label><label>How can we help?<textarea required name="message" rows="5"/></label><button className="btn-primary">Submit enquiry</button>{sent&&<p role="status">Thank you. Your message has been prepared in this demo. Please use the business's verified contact channel to send it; this form is not connected to a server yet.</p>}</form></div>);
}

export function Cart() {
 const [items,setItems]=useState(()=>JSON.parse(localStorage.getItem("vasnani-cart")||"[]"));
 const update=next=>{setItems(next);localStorage.setItem("vasnani-cart",JSON.stringify(next));};
 const rows=items.map(i=>({...i,product:products.find(p=>p.id===i.id)})).filter(i=>i.product);
 const total=rows.reduce((s,i)=>s+i.product.price*i.qty,0);
 return wrap("Your selection","Shopping cart",rows.length?<><div className="cart-list">{rows.map(i=><div className="cart-row" key={i.id}><img src={i.product.image} alt={i.product.name}/><div><b>{i.product.name}</b><p>{money(i.product.price)}</p><label>Qty <input type="number" min="1" value={i.qty} onChange={e=>update(items.map(x=>x.id===i.id?{...x,qty:Math.max(1,Number(e.target.value)||1)}:x))}/></label></div><b>{money(i.product.price*i.qty)}</b><button type="button" onClick={()=>update(items.filter(x=>x.id!==i.id))}>Remove</button></div>)}</div><div className="cart-total"><h2>Total: {money(total)}</h2><a className="btn-primary" href="/checkout">Proceed to checkout</a></div></>:<p>Your cart is empty. <a href="/shop">Explore rugs</a>.</p>);
}

export function Checkout() {
 const cart=JSON.parse(localStorage.getItem("vasnani-cart")||"[]");
 const rows=cart.map(i=>({...i,product:products.find(p=>p.id===i.id)})).filter(i=>i.product);
 const total=rows.reduce((s,i)=>s+i.product.price*i.qty,0);
 return wrap("Almost there","Checkout",rows.length?<div className="checkout-panel"><h2>Order summary</h2>{rows.map(i=><p key={i.id}>{i.product.name} × {i.qty} — {money(i.product.price*i.qty)}</p>)}<h3>Total: {money(total)}</h3><p>This storefront currently supports an enquiry-based checkout only. No payment is collected and no order is submitted online.</p><a className="btn-primary" href="/contact">Send order enquiry</a></div>:<p>Your cart is empty. <a href="/shop">Shop rugs</a>.</p>);
}

export function SizeGuide() { return wrap("Find the right fit","Rug size guide",<div className="text-page"><p>Use this guide as a starting point. Measure your room and furniture before choosing a rug; actual dimensions and availability should be confirmed for each product.</p><div className="table-wrap"><table><thead><tr><th>Common size</th><th>Typical placement</th><th>Helpful tip</th></tr></thead><tbody><tr><td>2×3 ft / 3×5 ft</td><td>Entryways and small accents</td><td>Keep the door swing clear.</td></tr><tr><td>4×6 ft</td><td>Small seating areas and bedrooms</td><td>Place beside or partly under furniture.</td></tr><tr><td>5×8 ft</td><td>Compact living rooms</td><td>Try to keep the front legs of seating on the rug.</td></tr><tr><td>6×9 ft</td><td>Medium living and dining areas</td><td>Allow chairs to remain on the rug when pulled out.</td></tr><tr><td>8×10 ft and above</td><td>Larger living spaces</td><td>Measure the full furniture grouping first.</td></tr></tbody></table></div><Info title="Need help choosing?"><p>Share your room measurements and furniture layout through the <a href="/contact">contact page</a> and ask about suitable options.</p></Info></div>); }

export function CareInstructions() { return wrap("Keep it beautiful","Rug care instructions",<div className="text-page"><p>Care depends on fibre, construction, dyes and backing. Always follow the care advice supplied with your specific rug.</p><Info title="Everyday care"><ul><li>Vacuum gently and regularly; avoid aggressive beater bars on delicate rugs.</li><li>Rotate the rug periodically to help distribute everyday wear and sunlight exposure.</li><li>Use a suitable rug pad where appropriate to reduce slipping and abrasion.</li><li>Keep the rug dry and avoid prolonged direct sunlight where possible.</li></ul></Info><Info title="Spills and stains"><ul><li>Blot spills promptly with a clean, dry, absorbent cloth; do not rub.</li><li>Test any cleaning product on an inconspicuous area first.</li><li>Avoid soaking the rug or using bleach and harsh chemicals.</li><li>For valuable, wool, silk or delicate rugs, contact a qualified rug-cleaning professional.</li></ul></Info><Info title="Storage"><p>Ensure the rug is completely clean and dry before storage. Roll rather than fold, wrap in breathable material and store in a cool, dry place.</p></Info></div>); }

export function ShippingReturns() { return wrap("Before you order","Shipping & returns",<div className="text-page"><p>Shipping timelines, charges, delivery coverage and return eligibility can vary by product and destination. Please confirm the applicable terms with Vasnani Rugs before placing an order.</p><Info title="Shipping"><ul><li>Delivery estimate and shipping charges should be confirmed at order enquiry.</li><li>Please provide a complete delivery address and a reachable contact number.</li><li>Inspect the outer packaging at delivery and report visible transit damage promptly.</li></ul></Info><Info title="Returns and exchanges"><ul><li>Contact the team before sending any item back.</li><li>Do not dispatch a return until written return instructions and address are confirmed.</li><li>Custom-made, altered or made-to-order products may have different eligibility; confirm before purchase.</li></ul></Info><p><b>Important:</b> This is starter information, not a confirmed commercial policy. Replace it with the business's actual shipping, cancellation, refund and return terms before accepting online orders.</p><a className="btn-outline" href="/contact">Ask about an order</a></div>); }

const questions=[
 ["How do I choose the right rug size?","Measure your room and furniture first, then use our size guide as a starting point. Contact the team to confirm dimensions for a specific rug."],
 ["Are the rugs handmade?","The catalogue describes different weaving styles. Check the product details for the construction listed for each item."],
 ["Can I request a custom size or colour?","Use the contact page to enquire. Customisation options, pricing and lead times must be confirmed for the specific design."],
 ["How should I clean my rug?","Care varies by material and construction. Follow the product-specific care advice and consult a professional for delicate rugs."],
 ["How long does delivery take?","Delivery timing and charges depend on the destination and item. Confirm the estimate with the team before ordering."],
 ["Can I return or exchange a rug?","Please confirm eligibility and the applicable terms with the team before purchase. Do not ship a return without instructions."],
 ["How do I place an order?","Add items to your cart and continue to the enquiry checkout. The current storefront does not take online payment or submit orders automatically."]
];
export function FAQs() { const [open,setOpen]=useState(0); return wrap("A little help","Frequently asked questions",<div className="faq-list">{questions.map(([q,a],i)=><section className="faq-item" key={q}><button type="button" aria-expanded={open===i} onClick={()=>setOpen(open===i?-1:i)}><span>{q}</span><span>{open===i?"−":"+"}</span></button>{open===i&&<p>{a}</p>}</section>)}<p className="faq-contact">Still have a question? <a href="/contact">Contact our team</a>.</p></div>); }

export function Legal({path}) { const privacy=path==="/privacy"; return wrap("Information",privacy?"Privacy policy":"Terms & conditions",<div className="text-page">{privacy?<><p>This starter policy explains how information submitted through this demo storefront may be used. The business must update it to reflect its actual data collection, storage, processors, retention and contact practices.</p><Info title="Information you provide"><p>Contact details and enquiry information may be used to respond to your request. Do not submit payment card details or sensitive personal information through this site.</p></Info><Info title="Your choices"><p>For questions about personal information, contact the business through its verified contact channel.</p></Info></>:<><p>Product descriptions, images, prices and availability are illustrative and may change. An enquiry does not constitute an accepted order.</p><Info title="Orders and payment"><p>Any order, delivery, payment, cancellation or return is subject to terms confirmed directly by the business. This demo checkout does not process payments.</p></Info><Info title="Product appearance"><p>Colours may appear different across screens. Confirm product dimensions, materials and condition before purchase.</p></Info></>}<p>These are starter pages and should be reviewed for legal and operational accuracy before the storefront is launched for customers.</p></div>); }
