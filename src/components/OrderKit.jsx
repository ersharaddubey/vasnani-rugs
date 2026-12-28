import { banners } from "../data/products";
import { money } from "../lib/store";
import "./order.css";

export const Steps = ({ at }) => <ol className="steps">{["Bag", "Delivery", "Payment"].map((s, i) => <li key={s} aria-current={i === at ? "step" : undefined}>{s}</li>)}</ol>;

export const Story = ({ image = 0, title, children }) => <aside className="story"><img src={banners[image]} alt="Antique hand-knotted carpet" loading="lazy" /><div><h2>{title}</h2><p>{children}</p></div></aside>;

export const Ticket = ({ rows, children }) => <section className="ticket" aria-label="Order summary"><h2>Your order</h2>{rows.map((i) => <p key={i.id}><img src={i.product.image} alt="" /><span>{i.product.name} × {i.qty}</span><b>{money(i.product.price * i.qty)}</b></p>)}<p className="sum"><span>Items total</span><b>{money(rows.reduce((s, i) => s + i.product.price * i.qty, 0))}</b></p>{children}</section>;
