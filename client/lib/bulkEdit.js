import { ownSize, sqft } from "../data/sizes.js";

export const DETAIL_FIELDS = [
  ["category", "Room", ["Living Room", "Bedroom", "Dining Room", "Hall", "Kitchen", "Entry & Passage", "Study Room", "Kids Room"]],
  ["weave", "Weave", ["Hand Knotted", "Hand Tufted", "Flat Weave", "Hand Loom"]],
  ["material", "Material", ["Wool", "Wool and silk", "Silk", "Cotton", "Jute", "Viscose"]],
  ["style", "Style", ["Traditional", "Modern", "Transitional", "Tribal", "Contemporary"]],
  ["badge", "Badge", ["Bestseller", "New", "Sale", "Premium"]],
  ["collection", "Collection"],
  ["pattern", "Pattern", ["Abstract", "Geometric", "Floral", "Solid", "Striped", "Textured", "Traditional", "Distressed", "Tribal"]],
  ["color", "Color (comma separated)"],
  ["description", "Description"],
];

/** New listed price of one product. Other sizes follow it at the same rate per sq ft. */
export function newPrice(p, { mode, value, size }) {
  const v = Number(value);
  if (value === "" || !Number.isFinite(v)) return p.price;
  let next = p.price;
  if (mode === "size" && v > 0) next = (v / sqft(size)) * sqft(ownSize(p));
  if (mode === "rate" && v > 0) next = v * sqft(ownSize(p));
  if (mode === "percent" && v > -100) next = p.price * (1 + v / 100);
  return Number.isFinite(next) ? Math.round(next) : p.price;
}

/** Apply price and details to the selected ids. Empty detail fields stay unchanged. */
export function applyBulk(list, ids, price, details) {
  const filled = Object.fromEntries(Object.entries(details).filter(([, v]) => String(v).trim() !== ""));
  return list.map((p) => {
    if (!ids.has(p.id)) return p;
    const next = newPrice(p, price);
    // Keep the same discount against the struck-through price.
    const originalPrice = next === p.price || !(p.price > 0)
      ? p.originalPrice
      : Math.max(next, Math.round(((p.originalPrice || p.price) / p.price) * next));
    const colors = filled.color?.split(/[,&]/).map((c) => c.trim()).filter(Boolean);
    return { ...p, ...filled, ...(colors?.length && { colors, family: colors[0] }), price: next, originalPrice };
  });
}
