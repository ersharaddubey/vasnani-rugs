// Shared by the storefront and the payment server, so both charge the same price.
export const AREA = ["2×3", "3×5", "4×6", "5×7", "5×8", "6×9", "8×10", "9×12", "10×14"];
export const RUNNERS = ["2.5×6", "2.5×8", "2.5×10", "2.5×12"];

export const ownSize = (p) => p.size.replace(" ft", "");
const area = (s) => s.split("×").reduce((a, n) => a * Number(n), 1);
export const cm = (s) => s.split("×").map((n) => Math.round(Number(n) * 30.48)).join(" × ") + " cm";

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
