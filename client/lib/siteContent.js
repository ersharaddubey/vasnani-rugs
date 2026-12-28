/** Editable site copy stored in the browser (admin). Falls back to built-in defaults. */

const KEY = "vasnani-site-content-v1";

export const defaultContent = {
  announcement: "Complimentary shipping on orders above ₹25,000 · Handmade rugs · Custom sizes on request",
  home: {
    heroTitle: "Handmade rugs for rooms you actually live in",
    heroText:
      "Vasanani Rugs brings handcrafted carpets — knotted, tufted and flatwoven — sized and specified for Indian homes, villas and considered commercial spaces. Measure once, choose fibre with intent, and let the textile settle the room.",
    heroCtaPrimary: "Shop rugs",
    heroCtaSecondary: "Custom enquiry",
    collectionTitle: "Explore the collection",
    collectionSub: "From modern fields to classical structure — filter by room, weave and material in the shop.",
    roomsTitle: "Shop by room",
    roomsSub: "Placement starts with how you use the space — not only the photograph of the rug.",
    helpTitle: "Not sure where to start?",
    helpText: "Read the buying guide, compare materials, or send a photo of your room — we will suggest sizes and constructions that fit.",
  },
  contact: {
    phone1: "+91 9119602103",
    phone2: "+91 7042537799",
    email: "Contact@vasanani.com",
    intro: "Have a question about a rug, size or custom requirement? Send an enquiry and our team can follow up.",
  },
  about: {
    title: "Crafted with care, made to be lived with",
    body: "Vasanani Rugs is built around a simple idea: a handmade rug should earn its place on the floor — through honest materials, clear sizing and construction that matches how you actually use the room.",
  },
  footer: {
    tagline: "Handmade rugs for considered homes and projects.",
  },
};

function readRaw() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export function getSiteContent() {
  const o = readRaw();
  return {
    ...defaultContent,
    ...o,
    home: { ...defaultContent.home, ...(o.home || {}) },
    contact: { ...defaultContent.contact, ...(o.contact || {}) },
    about: { ...defaultContent.about, ...(o.about || {}) },
    footer: { ...defaultContent.footer, ...(o.footer || {}) },
  };
}

export function saveSiteContent(next) {
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage blocked */
  }
  window.dispatchEvent(new Event("site-content-change"));
}

export function resetSiteContent() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* */
  }
  window.dispatchEvent(new Event("site-content-change"));
}
