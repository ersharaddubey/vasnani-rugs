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
        else reject(new Error(json.error?.message || "Upload failed."));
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

/** Signed upload via your API server (ADMIN_KEY + Cloudinary secret on server). */
async function uploadSigned(file, onProgress) {
  const key =
    sessionStorage.getItem("vasnani-upload-key") ||
    window.prompt("Upload key (server ADMIN_KEY):") ||
    "";
  const sigRes = await fetch(`${API}/api/upload/signature`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-admin-key": key },
    body: JSON.stringify({ folder: "vasnani-rugs/products" }),
  });
  const sig = await sigRes.json();
  if (sigRes.ok) sessionStorage.setItem("vasnani-upload-key", key);
  else sessionStorage.removeItem("vasnani-upload-key");
  if (!sigRes.ok) throw new Error(sig.error || "Could not get upload signature.");

  const body = new FormData();
  body.append("file", file);
  body.append("api_key", sig.apiKey);
  body.append("timestamp", String(sig.timestamp));
  body.append("signature", sig.signature);
  body.append("folder", sig.folder);

  const url = `https://api.cloudinary.com/v1_1/${sig.cloudName}/image/upload`;
  const data = await xhrUpload(url, body, onProgress);
  return data.secure_url || data.url;
}

/**
 * Upload an image to Cloudinary.
 * Prefers signed API when VITE_API_URL is set; otherwise unsigned preset.
 */
export async function uploadToCloudinary(file, onProgress) {
  if (API) {
    try {
      return await uploadSigned(file, onProgress);
    } catch (err) {
      // Fall through to unsigned if API is misconfigured
      const msg = err?.message || "";
      if (!/not configured|not set|ADMIN_KEY|signature/i.test(msg)) throw err;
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
