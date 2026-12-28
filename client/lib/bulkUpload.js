/**
 * Bulk Product Upload utilities
 * Folder scanning, name parsing, product generation, validation, and Phase 2 publish helpers.
 */

const IMAGE_EXT = /\.(jpe?g|png|webp|gif|avif)$/i;
const UNSUPPORTED_EXT = /\.(heic|heif|tiff?|bmp|svg|pdf|mp4|mov|zip|rar|7z|docx?|xlsx?|txt|csv)$/i;

/** Default folder → price map (admin-supplied latest prices). */
export const DEFAULT_FOLDER_PRICE_MAP = {
  "170-240 50k": 50000,
  "200-300 70k": 70000,
  "250-300 80k": 80000,
  "250-350 1L": 100000,
  "300-400 1.5L": 150000,
};

/**
 * Parse a folder name into size label + price.
 * Configurable; never invents missing values.
 * Examples: "170-240 50k", "250-350 1L", "300-400 1.5L"
 */
export function parseFolderName(folderName, priceMap = DEFAULT_FOLDER_PRICE_MAP) {
  const name = String(folderName || "").trim();
  const result = {
    folderName: name,
    size: null,
    price: null,
    priceLabel: null,
    parseOk: false,
    notes: [],
  };

  if (!name) {
    result.notes.push("Empty folder name");
    return result;
  }

  // Prefer exact map match first
  if (priceMap[name] != null && Number.isFinite(Number(priceMap[name]))) {
    result.price = Number(priceMap[name]);
    result.priceLabel = formatInr(result.price);
    const sizeMatch = name.match(/^(\d+(?:\.\d+)?\s*[-–x×]\s*\d+(?:\.\d+)?)/i);
    result.size = sizeMatch ? sizeMatch[1].replace(/\s+/g, "").replace(/[x×]/gi, "-") : name;
    result.parseOk = true;
    return result;
  }

  // Generic pattern: "<size> <priceToken>"
  const m = name.match(
    /^(\d+(?:\.\d+)?\s*[-–x×]\s*\d+(?:\.\d+)?)\s+(.+)$/i
  );
  if (m) {
    result.size = m[1].replace(/\s+/g, "").replace(/[x×]/gi, "-");
    const token = m[2].trim();
    const parsedPrice = parsePriceToken(token);
    if (parsedPrice != null) {
      result.price = parsedPrice;
      result.priceLabel = formatInr(parsedPrice);
      result.parseOk = true;
    } else {
      result.notes.push(`Could not parse price token "${token}"`);
    }
    return result;
  }

  const sizeOnly = name.match(/^(\d+(?:\.\d+)?\s*[-–x×]\s*\d+(?:\.\d+)?)$/i);
  if (sizeOnly) {
    result.size = sizeOnly[1].replace(/\s+/g, "").replace(/[x×]/gi, "-");
    result.notes.push("Price missing from folder name — set manually");
    return result;
  }

  result.notes.push("Unrecognized folder format — set size and price manually");
  return result;
}

function parsePriceToken(token) {
  const t = String(token).trim().toLowerCase().replace(/,/g, "").replace(/\s/g, "");
  if (!t) return null;
  const lakh = t.match(/^(\d+(?:\.\d+)?)\s*(?:l|lakh|lac)$/);
  if (lakh) return Math.round(Number(lakh[1]) * 100000);
  const k = t.match(/^(\d+(?:\.\d+)?)\s*k$/);
  if (k) return Math.round(Number(k[1]) * 1000);
  const n = Number(t.replace(/[₹rs.]/gi, ""));
  if (Number.isFinite(n) && n > 0) return Math.round(n);
  return null;
}

export function formatInr(n) {
  if (n == null || !Number.isFinite(Number(n))) return "—";
  return "₹" + Number(n).toLocaleString("en-IN");
}

export function scanDirectoryFiles(fileList, parentHint = "modern") {
  const files = Array.from(fileList || []);
  const folders = new Map();
  const rootImages = [];
  let totalImages = 0;
  let totalUnsupported = 0;

  for (const file of files) {
    const rel = file.webkitRelativePath || file.name;
    const parts = rel.split("/").filter(Boolean);
    if (parts.some((p) => p.startsWith(".") || p === "__MACOSX")) continue;
    const isImage = IMAGE_EXT.test(file.name);
    const isUnsupported = !isImage && (UNSUPPORTED_EXT.test(file.name) || file.type);
    let folderName = "_root";
    if (parts.length >= 3) {
      folderName = parts[1];
    } else if (parts.length === 2) {
      const first = parts[0];
      if (/^\d/.test(first) || DEFAULT_FOLDER_PRICE_MAP[first]) {
        folderName = first;
      } else {
        folderName = "_root";
      }
    }
    if (isImage) {
      totalImages += 1;
      const entry = {
        file,
        name: file.name,
        path: rel,
        size: file.size,
        type: file.type || "image/*",
        previewUrl: null,
        key: `${folderName}::${rel}::${file.size}`,
      };
      if (folderName === "_root") {
        rootImages.push(entry);
      } else {
        if (!folders.has(folderName)) {
          folders.set(folderName, { name: folderName, images: [], unsupported: [] });
        }
        folders.get(folderName).images.push(entry);
      }
    } else if (isUnsupported || file.size > 0) {
      totalUnsupported += 1;
      if (folderName !== "_root") {
        if (!folders.has(folderName)) {
          folders.set(folderName, { name: folderName, images: [], unsupported: [] });
        }
        folders.get(folderName).unsupported.push({ name: file.name, path: rel });
      }
    }
  }

  const folderList = [...folders.values()].sort((a, b) =>
    a.name.localeCompare(b.name, undefined, { numeric: true })
  );

  return {
    parentName: parentHint,
    folders: folderList,
    rootImages,
    totalImages,
    totalUnsupported,
    fileCount: files.length,
  };
}

export function buildFolderMappings(scan, priceMap = DEFAULT_FOLDER_PRICE_MAP) {
  return (scan.folders || []).map((f) => {
    const parsed = parseFolderName(f.name, priceMap);
    return {
      folderName: f.name,
      detectedSize: parsed.size || "",
      detectedPrice: parsed.price,
      priceLabel: parsed.priceLabel || "",
      currency: "INR",
      imageCount: f.images.length,
      unsupportedCount: f.unsupported.length,
      parseOk: parsed.parseOk,
      notes: parsed.notes,
      status: parsed.parseOk ? "mapped" : "needs-review",
      size: parsed.size || "",
      price: parsed.price,
    };
  });
}

export function generateProductDrafts({
  scan,
  mappings,
  common,
  collectionName = "Modern",
  idStart = 10000,
}) {
  const mapByFolder = new Map(mappings.map((m) => [m.folderName, m]));
  const drafts = [];
  let nextId = idStart;
  const usedSlugs = new Set();

  for (const folder of scan.folders || []) {
    const map = mapByFolder.get(folder.name) || {
      size: "",
      price: null,
      folderName: folder.name,
    };

    folder.images.forEach((img, idx) => {
      const baseName = img.name.replace(IMAGE_EXT, "").replace(/[_-]+/g, " ").trim();
      const title =
        baseName && baseName.length > 2
          ? `${collectionName} ${baseName}`
          : `${collectionName} ${map.size || folder.name} #${idx + 1}`;

      let slug = slugify(title);
      let n = 1;
      while (usedSlugs.has(slug)) {
        n += 1;
        slug = `${slugify(title)}-${n}`;
      }
      usedSlugs.add(slug);

      drafts.push({
        id: nextId++,
        slug,
        tempKey: img.key,
        name: title,
        titleEditable: true,
        image: null,
        imageFile: img.file,
        imageName: img.name,
        imagePath: img.path,
        previewUrl: img.previewUrl,
        folderName: folder.name,
        size: map.size || "",
        price: map.price != null ? Number(map.price) : null,
        originalPrice: map.price != null ? Number(map.price) : null,
        description: common.description || "",
        care: common.care || "",
        shipping: common.shipping || "",
        additional: common.additional || "",
        material: common.material || "Wool",
        weave: common.weave || "Hand Knotted",
        category: common.category || "Living Room",
        collection: common.collection || collectionName,
        status: common.status || "draft",
        ready: common.status === "ready",
        color: "",
        badge: null,
        family: "",
        style: "Modern",
        pattern: "",
        designer: "Vasanani",
        shape: "Rectangle",
        sampleAvailable: true,
        artisan: {
          name: "Vasanani atelier",
          village: "India",
          days: 21,
        },
        excluded: false,
        selected: false,
      });
    });
  }

  return drafts;
}

function slugify(s) {
  return String(s)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80) || "product";
}

export function validateDrafts(drafts, common, mappings) {
  const errors = [];
  const warnings = [];
  const active = (drafts || []).filter((d) => !d.excluded);

  if (!active.length) {
    errors.push("No products to import. Scan a folder and ensure images are present.");
  }

  if (!(common?.description || "").trim()) {
    warnings.push("Common product description is empty.");
  }
  if (!(common?.material || "").trim()) {
    warnings.push("Material is empty.");
  }

  const unmapped = (mappings || []).filter(
    (m) => m.imageCount > 0 && (m.price == null || !Number.isFinite(Number(m.price)) || Number(m.price) <= 0)
  );
  unmapped.forEach((m) => {
    errors.push(`Folder "${m.folderName}" has ${m.imageCount} image(s) but no valid price.`);
  });

  const ids = new Set();
  const slugs = new Set();
  active.forEach((d, i) => {
    if (!d.imageFile && !d.image) {
      errors.push(`Product #${i + 1} (${d.name}) has no image file.`);
    }
    if (!d.name || !String(d.name).trim()) {
      errors.push(`Product #${i + 1} has an empty title.`);
    }
    if (d.price == null || !Number.isFinite(Number(d.price)) || Number(d.price) <= 0) {
      errors.push(`Product "${d.name}" has no valid price.`);
    }
    if (!d.folderName) {
      errors.push(`Product "${d.name}" has no folder reference.`);
    }
    if (ids.has(d.id)) {
      errors.push(`Duplicate product ID: ${d.id}`);
    }
    ids.add(d.id);
    if (slugs.has(d.slug)) {
      warnings.push(`Duplicate slug: ${d.slug}`);
    }
    slugs.add(d.slug);
  });

  const seen = new Map();
  active.forEach((d) => {
    const key = `${d.imageName}::${d.imageFile?.size || 0}`;
    if (seen.has(key)) {
      warnings.push(`Possible duplicate image: ${d.imageName}`);
    }
    seen.set(key, true);
  });

  return {
    ok: errors.length === 0,
    errors,
    warnings,
    productCount: active.length,
    excludedCount: (drafts || []).filter((d) => d.excluded).length,
  };
}

export function attachPreviewUrls(scan) {
  for (const folder of scan.folders || []) {
    for (const img of folder.images) {
      if (!img.previewUrl && img.file) {
        try {
          img.previewUrl = URL.createObjectURL(img.file);
        } catch {
          /* ignore */
        }
      }
    }
  }
  for (const img of scan.rootImages || []) {
    if (!img.previewUrl && img.file) {
      try {
        img.previewUrl = URL.createObjectURL(img.file);
      } catch {
        /* ignore */
      }
    }
  }
  return scan;
}

export function revokePreviewUrls(scan) {
  const all = [
    ...(scan?.rootImages || []),
    ...((scan?.folders || []).flatMap((f) => f.images) || []),
  ];
  for (const img of all) {
    if (img.previewUrl) {
      try {
        URL.revokeObjectURL(img.previewUrl);
      } catch {
        /* ignore */
      }
      img.previewUrl = null;
    }
  }
}

export const DEFAULT_COMMON = {
  description:
    "A handcrafted modern rug from the Vasanani collection. Each piece is unique in character while sharing the same quality of materials and weave.",
  care: "Vacuum regularly without beater bar. Blot spills immediately. Professional cleaning recommended. Avoid prolonged direct sunlight.",
  shipping:
    "Free shipping on orders above ₹25,000 within India. Carefully rolled and packaged. Delivery typically 5–12 business days depending on location.",
  additional: "Slight variations in colour and weave are natural to handmade rugs and are not defects.",
  material: "Wool",
  weave: "Hand Knotted",
  category: "Living Room",
  collection: "Modern",
  status: "draft",
  psft: "",
  sizeUnit: "cm",
};

/**
 * Format size for catalogue display (e.g. "170-240" + "cm" → "170×240 cm").
 */
export function formatSizeLabel(size, sizeUnit = "cm") {
  const s = String(size || "").trim();
  if (!s) return "";
  const unit = String(sizeUnit || "").trim().toLowerCase();
  if (!unit || s.toLowerCase().includes(unit)) return s.replace(/-/g, "×");
  return `${s.replace(/-/g, "×")} ${unit}`;
}

/**
 * Convert a validated draft (+ permanent image URL) into the catalogue product shape.
 */
export function draftToProduct(draft, imageUrl, sizeUnit = "cm") {
  const sizeLabel = formatSizeLabel(draft.size, sizeUnit);
  const price = Number(draft.price) || 0;
  const shape =
    draft.shape ||
    (String(sizeLabel).toLowerCase().includes("runner") ||
    /^2(\.5)?\s*[×x-]/.test(sizeLabel)
      ? "Runner"
      : "Rectangle");
  return {
    id: Number(draft.id) || Date.now(),
    name: String(draft.name || "").trim(),
    price,
    originalPrice: Number(draft.originalPrice) || price,
    category: draft.category || "Living Room",
    weave: draft.weave || "Hand Knotted",
    size: sizeLabel || draft.size || "",
    color: draft.color || "",
    badge: draft.badge || null,
    image: imageUrl,
    description: draft.description || "",
    material: draft.material || "Wool",
    family: draft.family || draft.color || "",
    style: draft.style || "Modern",
    pattern: draft.pattern || "",
    designer: draft.designer || "Vasanani",
    collection: draft.collection || "Modern",
    ready: draft.status === "ready" || !!draft.ready,
    shape,
    sampleAvailable: draft.sampleAvailable !== false,
    artisan: {
      name: draft.artisan?.name || "Vasanani atelier",
      village: draft.artisan?.village || "India",
      days: Number(draft.artisan?.days) || 21,
    },
  };
}

export const DRAFT_STORAGE_KEY = "vasnani-bulk-draft-v1";
