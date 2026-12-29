// Colour detection from the rug photo, unique names and filter tags. Runs in the browser.
export const PATTERNS = ["Abstract", "Geometric", "Floral", "Solid", "Striped", "Textured", "Traditional", "Distressed", "Tribal"];
export const SWATCH = {
  Ivory: "#eee8da", Beige: "#c8ae85", Gold: "#b98f35", Yellow: "#d9b51e", Orange: "#cf6f2e", Rust: "#9c4a2b",
  Red: "#b3342b", Maroon: "#6b2634", Pink: "#d57a9a", Purple: "#6f4e85", Blue: "#2f6690", Navy: "#223458",
  Teal: "#23797a", Green: "#5f8a55", Olive: "#7d7a3c", Brown: "#6f4b33", Grey: "#8d8d92", Charcoal: "#3f3f44", Black: "#1c1c1c",
};

const WORDS = ("Aria Noor Meher Zoya Ira Kiara Saanvi Anaya Tara Vanya Rhea Myra Amara Ayla Nyra Inaya Sehar Falak Roohi Mahira " +
  "Aurora Ember Lumen Mirage Solace Haven Drift Cascade Tide Horizon Canyon Dune Mesa Fjord Lagoon Meadow Grove Willow Cedar Juniper " +
  "Saffron Indigo Monsoon Sawan Chandni Dhoop Sagar Nadi Parbat Vann Gulmohar Kesar Chinar Kamal Mogra Neelam Panna Moti Heera Sitara " +
  "Verona Siena Milano Lisbon Porto Kyoto Oslo Zurich Vienna Seville Amalfi Capri Sorrento Marbella Cannes Lucca Ravello Toledo Granada Bergen " +
  "Opal Onyx Quartz Agate Jasper Topaz Garnet Coral Pearl Amber Cobalt Azure Sable Flint Slate Ochre Umber Sienna Linen Velour " +
  "Echo Rhythm Whisper Reverie Serene Muse Aura Halo Nimbus Zephyr Breeze Frost Dawn Dusk Twilight Eclipse Nova Orion Lyra Vega").split(" ");

export function colorName(r, g, b) {
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 510;
  const s = max === min ? 0 : (max - min) / (255 - Math.abs(max + min - 255));
  let h = 0;
  if (max !== min) {
    const d = max - min;
    h = max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h *= 60;
  }
  if (l < 0.13) return "Black";
  if (l > 0.85) return "Ivory";
  if (s < 0.14) return l < 0.35 ? "Charcoal" : l > 0.72 ? "Ivory" : "Grey";
  if (h < 12 || h >= 345) return l < 0.33 ? "Maroon" : l > 0.62 ? "Pink" : "Red";
  if (h < 48) {
    if (l < 0.38) return "Brown";
    if (s < 0.55) return l > 0.5 ? "Beige" : "Brown";
    return h < 24 ? "Rust" : h < 38 ? "Orange" : "Gold";
  }
  if (h < 68) return s < 0.45 ? (l > 0.5 ? "Beige" : "Olive") : "Yellow";
  if (h < 160) return h < 90 && l < 0.45 ? "Olive" : "Green";
  if (h < 195) return "Teal";
  if (h < 255) return l < 0.3 ? "Navy" : "Blue";
  if (h < 320) return "Purple";
  return l < 0.4 ? "Maroon" : "Pink";
}

/** RGBA pixel data -> up to 3 main colours plus a tone for filtering. */
export function readColors(data) {
  const count = {};
  let total = 0, light = 0, warm = 0;
  for (let i = 0; i < data.length; i += 4) {
    const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
    const name = colorName(r, g, b);
    count[name] = (count[name] || 0) + 1;
    light += (r + g + b) / 765;
    warm += r - b;
    total++;
  }
  const sorted = Object.entries(count).sort((a, b) => b[1] - a[1]);
  const colors = sorted.filter(([, n], i) => i === 0 || n / total >= 0.12).slice(0, 3).map(([name]) => name);
  const tone = [light / total > 0.55 ? "Light" : light / total < 0.38 ? "Dark" : "Medium", warm / total > 12 ? "Warm" : "Cool"];
  return { colors, tone };
}

/** A first guess from the pixels (80x80). The admin checks it before updating. */
export function guessPattern(data, size = 80) {
  const light = [], rows = Array(size).fill(0), cols = Array(size).fill(0);
  for (let i = 0; i < data.length; i += 4) {
    const v = (data[i] + data[i + 1] + data[i + 2]) / 3, n = i / 4;
    light.push(v);
    rows[Math.floor(n / size)] += v / size;
    cols[n % size] += v / size;
  }
  const spread = (list) => {
    const mean = list.reduce((a, b) => a + b, 0) / list.length;
    return Math.sqrt(list.reduce((a, b) => a + (b - mean) ** 2, 0) / list.length);
  };
  const all = spread(light), r = spread(rows), c = spread(cols);
  if (all < 12) return "Solid";
  if (Math.max(r, c) > all * 0.6 && Math.max(r, c) > Math.min(r, c) * 3) return "Striped";
  return all < 26 ? "Textured" : "Abstract";
}

/** Looks at the centre of the photo so that the floor around the rug is left out. */
export function analyzeImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = 80;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, img.width * 0.3, img.height * 0.3, img.width * 0.4, img.height * 0.5, 0, 0, 80, 80);
        const { data } = ctx.getImageData(0, 0, 80, 80);
        resolve({ ...readColors(data), pattern: guessPattern(data) });
      } catch (e) { reject(e); }
    };
    img.onerror = () => reject(new Error("Image could not be read."));
    img.src = url.replace("/image/upload/", "/image/upload/w_300,c_limit/");
  });
}

/** A word not used by any other product name. */
export function uniqueWord(used, start) {
  for (let round = 1; ; round++) {
    for (let i = 0; i < WORDS.length; i++) {
      const word = WORDS[(start + i) % WORDS.length] + (round > 1 ? ` ${round}` : "");
      if (!used.has(word)) { used.add(word); return word; }
    }
  }
}

// The product page adds "<weave> Rug", giving "... Modern Hand Tufted Rug".
export const buildName = (word, colors, pattern) =>
  [word, colors.slice(0, 2).join(" & "), pattern, "Modern"].filter(Boolean).join(" ");

export function buildDescription({ name, weave, colors, pattern, material }) {
  return `${name} ${weave} Rug in ${colors.join(", ").toLowerCase()}. A ${pattern ? pattern.toLowerCase() + " " : ""}modern carpet in ${String(material || "wool").toLowerCase()} for living rooms, bedrooms and dining spaces. Available in multiple sizes.`;
}

/** Small copy of the whole photo, used to spot the same picture uploaded twice. */
export function fingerprint(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = 32;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, 32, 32);
        resolve({ ratio: img.width / img.height, data: ctx.getImageData(0, 0, 32, 32).data });
      } catch (e) { reject(e); }
    };
    img.onerror = () => reject(new Error("Image could not be read."));
    img.src = url.replace("/image/upload/", "/image/upload/w_300,c_limit/");
  });
}

/** Same shape and almost identical pixels. A colour variant of a design differs far more. */
export function samePhoto(a, b) {
  if (Math.abs(a.ratio - b.ratio) > 0.02) return false;
  let diff = 0;
  for (let i = 0; i < a.data.length; i++) diff += Math.abs(a.data[i] - b.data[i]);
  return diff / a.data.length < 3;
}
