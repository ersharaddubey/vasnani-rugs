// Shared by the storefront and the payment server, so both charge the same price.
export const AREA = ["2×3", "3×5", "4×6", "5×7", "5×8", "6×9", "8×10", "9×12", "10×14"];
export const RUNNERS = ["2.5×6", "2.5×8", "2.5×10", "2.5×12"];

export const ownSize = (p) => p.size.replace(" ft", "");
// Sizes are in feet ("5×8") or centimetres ("170×240 cm", used by bulk upload).
const numbers = (s) => String(s).split(/[×x-]/).map((n) => parseFloat(n));
export const isCm = (s) => /cm/i.test(s) || numbers(s)[0] > 40;
const feet = (s) => numbers(s).map((n) => (isCm(s) ? n / 30.48 : n));
const area = (s) => feet(s).reduce((a, n) => a * n, 1);
export const cm = (s) => feet(s).map((n) => Math.round(n * 30.48)).join(" × ") + " cm";
export const sizeLabel = (s) => (isCm(s) ? String(s) : `${s} ft`);
export const otherUnit = (s) => (isCm(s) ? feet(s).map((n) => n.toFixed(1)).join(" × ") + " ft" : cm(s));

export function sizeGroups(p) {
  if (p.unique) return [["One of a kind", [ownSize(p)]]];
  const own = ownSize(p);
  const runner = p.shape === "Runner" || own.startsWith("2.5×");
  const groups = runner ? [["Runners", [...RUNNERS]]] : [["Area rugs", [...AREA]], ["Runners", [...RUNNERS]]];
  if (!groups.some(([, list]) => list.includes(own))) groups[0][1].unshift(own);
  return groups;
}

// Listed size keeps its listed price; other sizes use the same rate per sq ft, rounded to ₹100.
export function priceFor(p, size = ownSize(p)) {
  if (!sizeGroups(p).some(([, list]) => list.includes(size))) return null;
  return size === ownSize(p) ? p.price : Math.round((p.price / area(ownSize(p))) * area(size) / 100) * 100;
}
export const sqft = area;
