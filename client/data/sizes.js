// Shared by the storefront and the payment server, so both charge the same price.
// Keys are feet ("5×8", "4 round") unless they say cm. Everything is displayed in cm.
export const POPULAR = ["170×240 cm", "200×300 cm", "250×300 cm", "250×350 cm", "300×400 cm"];
export const AREA = ["2×3", "2.5×4", "3×5", "4×6", "5×7", "5×8", "6×9", "7×10", "8×10", "8×11", "9×12", "10×14"];
export const SQUARES = ["4×4", "6×6", "8×8", "10×10"];
export const ROUNDS = ["4 round", "6 round", "8 round"];
export const RUNNERS = ["2×6", "2×8", "2×12", "3×12"];
export const ALL_SIZES = [...POPULAR, ...AREA, ...SQUARES, ...ROUNDS, ...RUNNERS];

export const ownSize = (p) => p.size.replace(" ft", "");
// Sizes are in feet ("5×8") or centimetres ("170×240 cm", used by bulk upload).
const numbers = (s) => String(s).split(/[×x-]/).map((n) => parseFloat(n));
export const isCm = (s) => /cm/i.test(s) || numbers(s)[0] > 40;
const feet = (s) => numbers(s).map((n) => (isCm(s) ? n / 30.48 : n));
const isRound = (s) => /round/i.test(s);
const area = (s) => (isRound(s) ? (Math.PI / 4) * feet(s)[0] ** 2 : feet(s).reduce((a, n) => a * n, 1));
export const cm = (s) => feet(s).map((n) => Math.round(n * 30.48)).join(" × ") + " cm";
// Display is always in cm. Size keys stay as they are (cart, orders and the server use them).
export const sizeLabel = (s) => cm(s).replace(/ × /g, "×") + (isRound(s) ? " round" : "");

export function sizeGroups(p) {
  if (p.unique) return [["One of a kind", [ownSize(p)]]];
  const own = ownSize(p);
  const runner = p.shape === "Runner" || RUNNERS.includes(own) || own.startsWith("2.5×");
  const groups = runner
    ? [["Runners", [...RUNNERS]]]
    : [["Popular sizes", [...POPULAR]], ["Area rugs", [...AREA]], ["Squares", [...SQUARES]], ["Rounds", [...ROUNDS]], ["Runners", [...RUNNERS]]];
  // A rug's own listed size is always offered, even if it is not a standard one.
  if (!groups.some(([, list]) => list.includes(own))) groups[0][1].unshift(own);
  return groups;
}

// Listed size keeps its listed price; other sizes use the same rate per sq ft, rounded to ₹100.
export function priceFor(p, size = ownSize(p)) {
  if (!sizeGroups(p).some(([, list]) => list.includes(size))) return null;
  return size === ownSize(p) ? p.price : Math.round((p.price / area(ownSize(p))) * area(size) / 100) * 100;
}
export const sqft = area;
