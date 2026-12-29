import { products } from "../data/products";
import { ownSize, priceFor, sizeLabel } from "../data/sizes";

export const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");
export const API = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");
export const money = (n) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
export function navigate(to) {
  window.history.pushState({}, "", BASE + to);
  window.dispatchEvent(new PopStateEvent("popstate"));
}
export function readCart() {
  try {
    const c = JSON.parse(localStorage.getItem("vasnani-cart") || "[]");
    if (!Array.isArray(c)) return [];
    return c.flatMap((i) => {
      const p = products.find((x) => x.id === i?.id);
      if (!p || !Number.isInteger(i.qty) || i.qty < 1) return [];
      const size = i.size || ownSize(p);
      return priceFor(p, size) ? [{ id: p.id, size, qty: i.qty }] : [];
    });
  } catch { return []; }
}
export function writeCart(items) {
  try { localStorage.setItem("vasnani-cart", JSON.stringify(items)); } catch { /* storage blocked */ }
  window.dispatchEvent(new Event("cart-change"));
}
export const cartRows = (items) => items.map((i) => {
  const p = products.find((x) => x.id === i.id);
  return { ...i, product: { ...p, size: sizeLabel(i.size), price: priceFor(p, i.size) } };
});

export const SHOP_PHONE = "919119602103";
export const whatsappUrl = (text) => `https://wa.me/${SHOP_PHONE}?text=${encodeURIComponent(text)}`;
