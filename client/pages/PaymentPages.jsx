import { sizeLabel } from "../data/sizes";
import { Steps, Story, Ticket } from "../components/OrderKit";
import { useEffect, useState } from "react";
import { API, money, readCart, writeCart, cartRows, whatsappUrl } from "../lib/store";

const Page = ({ title, children }) => <main className="store-page"><div className="store-heading"><p className="eyebrow">Secure checkout</p><h1>{title}</h1></div><div className="text-page">{children}</div></main>;

const loadSdk = () => new Promise((resolve, reject) => {
  if (window.Cashfree) return resolve(window.Cashfree);
  const s = document.createElement("script");
  s.src = "https://sdk.cashfree.com/js/v3/cashfree.js";
  s.onload = () => resolve(window.Cashfree);
  s.onerror = () => { s.remove(); reject(new Error("The payment window did not load. Please try again.")); };
  document.head.appendChild(s);
});

export function Checkout() {
  const rows = cartRows(readCart());
  const total = rows.reduce((s, i) => s + i.product.price * i.qty, 0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState("");
  if (sent === "done") return <Page title="Checkout"><p>Thank you. We will confirm your order on WhatsApp. <a href="/shop">Continue shopping</a>.</p></Page>;
  if (!rows.length) return <Page title="Checkout"><p>Your cart is empty. <a href="/shop">Shop rugs</a>.</p></Page>;
  const pay = async (e) => {
    e.preventDefault();
    setBusy(true); setError("");
    try {
      const form = Object.fromEntries([...new FormData(e.currentTarget)].map(([k, v]) => [k, v.trim()]));
      form.phone = form.phone.replace(/[\s-]/g, "").replace(/^(\+91|91(?=\d{10}$)|0)/, "");
      if (form.name.length < 2 || form.address.length < 10 || !form.city || !form.state || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) || !/^[6-9]\d{9}$/.test(form.phone)) throw new Error("Please check your name, email, mobile and address.");
      const { city, state, ...customer } = form;
      customer.address = [customer.address, city, state].join(", ");
      if (!API) {
        const ref = `VR-${Date.now().toString(36).toUpperCase()}`;
        const link = whatsappUrl([`New order ${ref}`, ...rows.map((i) => `${i.product.name} ${sizeLabel(i.size)} × ${i.qty} = ${money(i.product.price * i.qty)}`), `Items total: ${money(total)}`, customer.name, `${customer.phone}, ${customer.email}`, `${customer.address} - ${customer.pincode}`].join("\n"));
        window.open(link, "_blank", "noopener");
        setSent({ ref, link });
        setBusy(false);
        return;
      }
      const res = await fetch(`${API}/api/orders`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ items: rows.map(({ id, size, qty }) => ({ id, size, qty })), customer }) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.paymentSessionId) throw new Error(data.error || "Online payment is not available right now.");
      if (data.amount > total && !window.confirm(`Total with shipping is ${money(data.amount)}. Continue to payment?`)) { setBusy(false); return; }
      const Cashfree = await loadSdk();
      const result = await Cashfree({ mode: data.mode }).checkout({ paymentSessionId: data.paymentSessionId, redirectTarget: "_self" });
      if (result?.error) throw new Error(result.error.message);
    } catch (err) {
      setError(err.message === "Failed to fetch" ? "Could not connect to the payment server." : err.message);
      setBusy(false);
    }
  };
  return <main className="order"><Steps at={1} /><h1>Delivery details</h1><div className="order-grid"><div>
    <form className="contact-form" onSubmit={pay}>
      <label>Full name<input name="name" required minLength="2" maxLength="100" autoComplete="name" /></label>
      <label>Email<input name="email" type="email" required maxLength="100" autoComplete="email" /></label>
      <label>Mobile (10 digits)<input name="phone" type="tel" required maxLength="16" autoComplete="tel-national" /></label>
      <label>Delivery address<textarea name="address" required minLength="10" maxLength="150" rows="3" autoComplete="street-address" /></label>
      <label>City<input name="city" required maxLength="45" autoComplete="address-level2" /></label>
      <label>State<input name="state" required maxLength="45" autoComplete="address-level1" /></label>
      <label>PIN code<input name="pincode" required pattern="[1-9][0-9]{5}" maxLength="6" inputMode="numeric" autoComplete="postal-code" /></label>
      <button className="btn-primary" disabled={busy}>{busy ? "Please wait…" : API ? "Pay securely with Cashfree" : "Send order on WhatsApp"}</button>
      {error && <p role="alert">{error} <a href="/contact?subject=Order%20enquiry">Send an order enquiry instead</a>.</p>}
    </form>
    {sent && <p role="status">Order reference <b>{sent.ref}</b>. Press send in WhatsApp. <a href={sent.link} target="_blank" rel="noreferrer">WhatsApp did not open?</a> <button type="button" className="btn-outline" onClick={() => { writeCart([]); setSent("done"); }}>I have sent it, clear my cart</button></p>}
    <p>Please read the <a href="/shipping-returns">shipping &amp; returns</a> and <a href="/terms">terms</a> before paying.</p>
  </div><div><Ticket rows={rows} /><Story image={3} title={API ? "Paying with Cashfree" : "Ordering on WhatsApp"}>{API ? "The next step opens Cashfree’s payment window. Keep your order ID for tracking." : "No money is taken here. Press send in WhatsApp and we will confirm your order and payment."}</Story></div></div></main>;
}

export function PaymentStatus() {
  const id = new URLSearchParams(window.location.search).get("order_id");
  const [state, setState] = useState(id ? { status: "CHECKING" } : { status: "MISSING" });
  const [tries, setTries] = useState(0);
  useEffect(() => {
    if (!id) return;
    fetch(`${API}/api/orders/${encodeURIComponent(id)}`).then(async (r) => {
      const d = await r.json();
      if (!r.ok) throw new Error();
      if (d.status === "PAID") writeCart([]);
      setState(d);
    }).catch(() => setState({ status: "UNKNOWN" }));
  }, [id, tries]);
  const text = {
    CHECKING: "Checking your payment…",
    PAID: "Payment received. Thank you for your order!",
    ACTIVE: "Payment is not complete yet. If money was debited, check again in a few minutes before paying again.",
    MISSING: "No order ID was provided.",
    UNKNOWN: "We could not verify this payment. If money was debited, contact us with your order ID.",
  }[state.status] || "This order was not paid.";
  return <Page title="Payment status">
    <Steps at={2} />
    <p role="status">{text}</p>
    {id && <p>Order ID: <b>{id}</b>{state.amount ? ` · ${money(state.amount)}` : ""}</p>}
    {id && state.status !== "PAID" && <button className="btn-outline" type="button" onClick={() => setTries((t) => t + 1)}>Check again</button>}
    <p><a href={state.status === "PAID" ? "/shop" : "/cart"}>{state.status === "PAID" ? "Continue shopping" : "Back to cart"}</a></p>
  </Page>;
}
