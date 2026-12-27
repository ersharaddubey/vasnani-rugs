import { products } from "../data/products";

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
    return Array.isArray(c) ? c.filter((i) => products.some((p) => p.id === i?.id) && Number.isInteger(i.qty) && i.qty > 0) : [];
  } catch { return []; }
}
export function writeCart(items) {
  try { localStorage.setItem("vasnani-cart", JSON.stringify(items)); } catch { /* storage blocked */ }
  window.dispatchEvent(new Event("cart-change"));
}
export const cartRows = (items) => items.map((i) => ({ ...i, product: products.find((p) => p.id === i.id) }));
