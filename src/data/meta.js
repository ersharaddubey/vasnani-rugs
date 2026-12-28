import { products } from "./products.js";
const T = (title, description) => [`${title} | Vasanani Rugs`, description];
export const meta = {
  "/": ["Vasanani Rugs | Handmade Rugs and Carpets", "Hand-knotted, hand-tufted and flatwoven rugs for homes and projects, with size and care guides."],
  ...Object.fromEntries(`cart checkout payment-status search account shop collections about contact gallery projects testimonials careers team infrastructure journal locations wholesale custom-rugs order-tracking payments sitemap faqs size-guide care-instructions shipping-returns rug-materials weaving-techniques rug-buying-guide rug-placement rug-styles rug-glossary sustainability interior-design-guide portfolio conversations rug-resources privacy terms`.split(" ").map((s) => {
    const name = (s[0].toUpperCase() + s.slice(1)).replace(/-/g, " ");
    return ["/" + s, T(name, `${name} at Vasanani Rugs: handmade rugs, sizes, materials and help choosing.`)];
  })),
  ...Object.fromEntries(products.map((p) => [`/product/${p.id}`, T(`${p.name} ${p.weave} Rug`, p.description)])),
};
