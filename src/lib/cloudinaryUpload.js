import { API } from "./store";

export async function uploadToCloudinary(file, onProgress) {
  if (!API) {
    throw new Error("VITE_API_URL is not set. Host the API server and point the site to it.");
  }
  // Upload key code mein nahi rakhi jaati; server ke ADMIN_KEY se match hoti hai.
  const key = sessionStorage.getItem("vasnani-upload-key") || window.prompt("Upload key (server ADMIN_KEY):") || "";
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
  const data = await new Promise((resolve, reject) => {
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
  return data.secure_url || data.url;
}
