import { API } from "./store";

const CFG_KEY = "vasnani-cloudinary-cfg";

/** Read Cloudinary config: env first, then admin localStorage. */
export function getCloudinaryConfig() {
  let cloudName =
    (import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || "").trim() || "";
  let uploadPreset =
    (import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || "").trim() || "";
  try {
    const raw = localStorage.getItem(CFG_KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      if (!cloudName && saved.cloudName) cloudName = String(saved.cloudName).trim();
      if (!uploadPreset && saved.uploadPreset)
        uploadPreset = String(saved.uploadPreset).trim();
    }
  } catch {
    /* ignore */
  }
  return { cloudName, uploadPreset };
}

export function saveCloudinaryConfig({ cloudName, uploadPreset }) {
  const cfg = {
    cloudName: String(cloudName || "").trim(),
    uploadPreset: String(uploadPreset || "").trim(),
  };
  try {
    localStorage.setItem(CFG_KEY, JSON.stringify(cfg));
  } catch {
    /* storage blocked */
  }
  return cfg;
}

function xhrUpload(url, body, onProgress) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", url);
    xhr.onload = () => {
      try {
        const json = JSON.parse(xhr.responseText);
        if (xhr.status >= 200 && xhr.status < 300) resolve(json);
        else {
          const err = new Error(`Cloudinary: ${json.error?.message || "Upload failed."}`);
          // Wrong API key/secret/preset: every other file will fail the same way.
          err.fatal = xhr.status === 401;
          reject(err);
        }
      } catch {
        reject(new Error("Invalid upload response."));
      }
    };
    xhr.onerror = () => reject(new Error("Network error during upload."));
    if (xhr.upload && onProgress) {
      xhr.upload.onprogress = (e) => {
        if (e.lengthComputable) onProgress(Math.round((e.loaded / e.total) * 100));
      };
    }
    xhr.send(body);
  });
}

/** Unsigned upload — needs cloud name + unsigned upload preset (no API secret). */
async function uploadUnsigned(file, onProgress) {
  const { cloudName, uploadPreset } = getCloudinaryConfig();
  if (!cloudName || !uploadPreset) {
    throw new Error(
      "Cloudinary not configured. Open Admin → Settings and set Cloud name + unsigned Upload preset, or set VITE_API_URL / VITE_CLOUDINARY_* for the build."
    );
  }
  const body = new FormData();
  body.append("file", file);
  body.append("upload_preset", uploadPreset);
  body.append("folder", "vasnani-rugs/products");
  const url = `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`;
  const data = await xhrUpload(url, body, onProgress);
  return data.secure_url || data.url;
}

const KEY_STORE = "vasnani-upload-key";
const FOLDER = "vasnani-rugs/products";
// Cloudinary accepts a signature for 1 hour, so one is reused for a whole bulk import.
const SIG_TTL = 45 * 60 * 1000;
let cached = null; // { key, sig, at }

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const fatal = (message, status) => Object.assign(new Error(message), { fatal: true, status });

/** Ask for the upload key once per tab session. */
function getUploadKey() {
  let key = sessionStorage.getItem(KEY_STORE);
  if (key) return key;
  key = (window.prompt("Upload key (server ADMIN_KEY):") || "").trim();
  if (!key) throw fatal("Upload key not entered.");
  sessionStorage.setItem(KEY_STORE, key);
  return key;
}

async function getSignature() {
  const key = getUploadKey();
  if (cached && cached.key === key && Date.now() - cached.at < SIG_TTL) return cached.sig;

  for (let attempt = 1; ; attempt++) {
    let res;
    try {
      res = await fetch(`${API}/api/upload/signature`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-admin-key": key },
        body: JSON.stringify({ folder: FOLDER }),
        signal: AbortSignal.timeout(20000),
      });
    } catch {
      if (attempt >= 3) throw fatal("Upload server is not reachable. Try again.");
      await sleep(2000 * attempt);
      continue;
    }
    if (res.status === 429) {
      if (attempt >= 3) throw fatal("Too many requests. Try again in a minute.");
      await sleep(61000);
      continue;
    }
    const sig = await res.json().catch(() => ({}));
    if (res.ok) {
      cached = { key, sig, at: Date.now() };
      return sig;
    }
    // Only a rejected key is forgotten; other errors keep it.
    if (res.status === 401) sessionStorage.removeItem(KEY_STORE);
    throw fatal(sig.error || "Could not get upload signature.", res.status);
  }
}

/** Signed upload via your API server (ADMIN_KEY + Cloudinary secret on server). */
async function uploadSigned(file, onProgress) {
  const sig = await getSignature();
  const body = new FormData();
  body.append("file", file);
  body.append("api_key", sig.apiKey);
  body.append("timestamp", String(sig.timestamp));
  body.append("signature", sig.signature);
  body.append("folder", sig.folder);

  const url = `https://api.cloudinary.com/v1_1/${sig.cloudName}/image/upload`;
  try {
    const data = await xhrUpload(url, body, onProgress);
    return data.secure_url || data.url;
  } catch (err) {
    cached = null;
    throw err;
  }
}

/**
 * Upload an image to Cloudinary.
 * Uses the signed API when VITE_API_URL is set; otherwise the unsigned preset.
 */
export async function uploadToCloudinary(file, onProgress) {
  if (API) {
    try {
      return await uploadSigned(file, onProgress);
    } catch (err) {
      // Fall back only when the server has no Cloudinary config and a preset exists.
      const { cloudName, uploadPreset } = getCloudinaryConfig();
      if (err.status !== 503 || !cloudName || !uploadPreset) throw err;
    }
  }
  return uploadUnsigned(file, onProgress);
}

/** True if either signed API or unsigned preset can work. */
export function isUploadConfigured() {
  if (API) return true;
  const { cloudName, uploadPreset } = getCloudinaryConfig();
  return !!(cloudName && uploadPreset);
}
