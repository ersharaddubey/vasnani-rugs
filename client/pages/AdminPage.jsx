import SlideEditor from "../components/SlideEditor";
import BulkEditPanel from "../components/BulkEditPanel";
import AutoTagPanel from "../components/AutoTagPanel";
import BulkUploadPanel from "../components/BulkUploadPanel";
import { useEffect, useRef, useState } from "react";
import { products, photos, saveProducts, resetProducts } from "../data/products";
import { money, API } from "../lib/store";
import { uploadToCloudinary } from "../lib/cloudinaryUpload";
import { getSiteContent, saveSiteContent, resetSiteContent } from "../lib/siteContent";

const ADMIN_KEY = "vasnani-admin-session";
const ADMIN_PASS = "vasanani2026";

const NAV = [
  { id: "sliders", label: "Sliders", icon: "▣" },
  { id: "dashboard", label: "Dashboard", icon: "▣" },
  { id: "products", label: "Products", icon: "▦" },
  { id: "bulk-upload", label: "Bulk Product Upload", icon: "⬆" },
  { id: "bulk-edit", label: "Bulk Price & Details", icon: "✎" },
  { id: "auto-tag", label: "Auto Name & Tags", icon: "✦" },
  { id: "home", label: "Home page", icon: "⌂" },
  { id: "announcement", label: "Announcement", icon: "☰" },
  { id: "about", label: "About", icon: "※" },
  { id: "contact", label: "Contact", icon: "☎" },
  { id: "media", label: "Media / upload", icon: "▤" },
  { id: "settings", label: "Settings", icon: "⚙" },
];

const emptyForm = () => ({
  id: "", name: "", price: "", originalPrice: "", category: "Living Room",
  weave: "Hand Knotted", size: "5x8 ft", color: "", badge: "",
  image: photos[0] || "", description: "", material: "Wool", family: "",
  style: "Traditional", pattern: "", designer: "Vasanani", collection: "Classic",
  ready: false, shape: "Rectangle", sampleAvailable: true,
  artisanName: "", artisanVillage: "", artisanDays: "",
});

function fromProduct(p) {
  return {
    id: p.id, name: p.name || "", price: p.price ?? "", originalPrice: p.originalPrice ?? "",
    category: p.category || "Living Room", weave: p.weave || "Hand Knotted", size: p.size || "5x8 ft",
    color: p.color || "", badge: p.badge || "", image: p.image || photos[0] || "",
    description: p.description || "", material: p.material || "Wool", family: p.family || "",
    style: p.style || "Traditional", pattern: p.pattern || "", designer: p.designer || "Vasanani",
    collection: p.collection || "Classic", ready: !!p.ready, shape: p.shape || "Rectangle",
    sampleAvailable: p.sampleAvailable !== false, artisanName: p.artisan?.name || "",
    artisanVillage: p.artisan?.village || "", artisanDays: p.artisan?.days ?? "",
  };
}

function toProduct(f) {
  const id = Number(f.id) || Date.now();
  return {
    id, name: String(f.name).trim(), price: Number(f.price) || 0,
    originalPrice: Number(f.originalPrice) || Number(f.price) || 0,
    category: f.category, weave: f.weave, size: f.size, color: String(f.color).trim(),
    badge: f.badge || null, image: f.image, description: String(f.description).trim(),
    material: f.material, family: String(f.family).trim() || f.color, style: f.style,
    pattern: String(f.pattern).trim(), designer: f.designer || "Vasanani",
    collection: f.collection || "Classic", ready: !!f.ready, shape: f.shape,
    sampleAvailable: !!f.sampleAvailable,
    artisan: {
      name: String(f.artisanName).trim() || "Vasanani atelier",
      village: String(f.artisanVillage).trim() || "India",
      days: Number(f.artisanDays) || 21,
    },
  };
}

export default function AdminPage({ initialSection } = {}) {
  const [authed, setAuthed] = useState(() => {
    try { return sessionStorage.getItem(ADMIN_KEY) === "1"; } catch { return false; }
  });
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");
  const [section, setSection] = useState(
    initialSection && NAV.some((n) => n.id === initialSection) ? initialSection : "dashboard"
  );
  const [list, setList] = useState(() => [...products]);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(false);
  const [msg, setMsg] = useState("");
  const [msgError, setMsgError] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadPct, setUploadPct] = useState(0);
  const [cloudOk, setCloudOk] = useState(null);
  const [content, setContent] = useState(() => getSiteContent());
  const [find, setFind] = useState("");
  const [mediaUrl, setMediaUrl] = useState("");
  const fileRef = useRef(null);
  const mediaRef = useRef(null);

  useEffect(() => { document.title = "Admin | Vasanani Rugs"; }, []);
  useEffect(() => {
    const sync = () => setList([...products]);
    window.addEventListener("products-change", sync);
    return () => window.removeEventListener("products-change", sync);
  }, []);
  useEffect(() => {
    if (!API) { setCloudOk(false); return; }
    fetch(`${API}/api/upload/status`)
      .then((r) => r.json())
      .then((d) => setCloudOk(!!d.configured))
      .catch(() => setCloudOk(false));
  }, []);

  const flash = (text, isError = false) => { setMsg(text); setMsgError(isError); };
  const login = (e) => {
    e.preventDefault();
    if (pass === ADMIN_PASS) {
      try { sessionStorage.setItem(ADMIN_KEY, "1"); } catch {}
      setAuthed(true); setErr("");
    } else setErr("Incorrect password.");
  };
  const logout = () => {
    try { sessionStorage.removeItem(ADMIN_KEY); sessionStorage.removeItem("vasnani-upload-key"); } catch {}
    setAuthed(false); setPass("");
  };
  const setField = (key, value) => setForm((f) => ({ ...f, [key]: value }));
  const setHome = (key, value) => setContent((c) => ({ ...c, home: { ...c.home, [key]: value } }));
  const setContact = (key, value) => setContent((c) => ({ ...c, contact: { ...c.contact, [key]: value } }));
  const setAbout = (key, value) => setContent((c) => ({ ...c, about: { ...c.about, [key]: value } }));

  const startAdd = () => {
    const nextId = list.reduce((m, p) => Math.max(m, p.id), 0) + 1;
    setForm({ ...emptyForm(), id: nextId }); setEditing(true); flash(""); setSection("products");
  };
  const startEdit = (p) => {
    setForm(fromProduct(p)); setEditing(true); flash(""); setSection("products");
  };
  const cancelEdit = () => { setEditing(false); setForm(emptyForm()); };
  const saveForm = (e) => {
    e.preventDefault();
    if (!String(form.name).trim()) return flash("Name is required.", true);
    if (!String(form.image).trim()) return flash("Image is required.", true);
    const old = list.find((p) => p.id === Number(form.id));
    const item = { ...old, ...toProduct(form) };
    if (old && old.color !== item.color) { delete item.colors; item.family = item.color; }
    const exists = list.some((p) => p.id === item.id);
    const next = exists ? list.map((p) => (p.id === item.id ? item : p)) : [...list, item];
    saveProducts(next); setList([...products]); setEditing(false); setForm(emptyForm());
    flash(exists ? "Product saved." : "Product added.");
  };
  const remove = (id) => {
    const p = list.find((x) => x.id === id);
    if (!p || !confirm("Delete " + p.name + "?")) return;
    saveProducts(list.filter((x) => x.id !== id)); setList([...products]);
    flash("Deleted " + p.name + "."); if (form.id === id) cancelEdit();
  };
  const doResetProducts = () => {
    if (!confirm("Reset all products to the built-in catalogue?")) return;
    resetProducts(); setList([...products]); flash("Products reset.");
  };
  const saveContent = () => {
    saveSiteContent(content); flash("Site content saved. Open the storefront to see changes.");
  };
  const doResetContent = () => {
    if (!confirm("Reset all text content to defaults?")) return;
    resetSiteContent(); setContent(getSiteContent()); flash("Content reset to defaults.");
  };

  const shown = list.filter((p) => [p.name, p.weave, p.category, p.material, p.badge].join(" ").toLowerCase().includes(find.trim().toLowerCase()));
  const exportBackup = () => {
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([JSON.stringify({ products: list, content }, null, 2)], { type: "application/json" }));
    link.download = "vasanani-backup.json";
    link.click();
    URL.revokeObjectURL(link.href);
  };
  const importBackup = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      const ok = Array.isArray(data.products) && data.products.every((p) => Number.isInteger(p?.id) && typeof p.name === "string" && typeof p.size === "string" && Number.isFinite(p.price));
      if (!ok || !data.content) throw new Error();
      if (!confirm("Replace products and text with this backup?")) return;
      saveProducts(data.products); saveSiteContent(data.content);
      setList([...products]); setContent(getSiteContent()); flash("Backup restored.");
    } catch {
      flash("This is not a valid backup file.", true);
    }
  };

  const onPickFile = async (e, target = "product") => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) return flash("Choose an image file.", true);
    if (file.size > 8 * 1024 * 1024) return flash("Image must be under 8 MB.", true);
    setUploading(true); setUploadPct(0); flash("Uploading…");
    try {
      const url = await uploadToCloudinary(file, setUploadPct);
      if (target === "product") setField("image", url);
      else setMediaUrl(url);
      flash("Upload complete. Save the product or copy the URL.");
    } catch (err) {
      flash(err.message || "Upload failed.", true);
    } finally {
      setUploading(false); setUploadPct(0);
    }
  };

  if (!authed) {
    return (
      <main className="admin-root admin-login-only">
        <form className="admin-login-card" onSubmit={login}>
          <p className="admin-eyebrow">VASANANI</p>
          <h1>Admin panel</h1>
          <p className="admin-muted">Manage products, homepage copy, contact details and images.</p>
          <label>Password
            <input type="password" value={pass} onChange={(e) => setPass(e.target.value)} autoFocus autoComplete="current-password" />
          </label>
          {err && <p className="admin-toast error">{err}</p>}
          <button type="submit" className="admin-btn primary block">Sign in</button>
        </form>
      </main>
    );
  }

  return (
    <div className="admin-root">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <strong>Vasanani</strong>
          <span>Admin</span>
        </div>
        <nav className="admin-nav">
          {NAV.map((item) => (
            <button key={item.id} type="button" className={section === item.id ? "active" : ""} onClick={() => setSection(item.id)}>
              <span className="admin-nav-icon">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>
        <div className="admin-sidebar-foot">
          <a href="/">← View website</a>
          <button type="button" onClick={logout}>Log out</button>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <div>
            <h1>{NAV.find((n) => n.id === section)?.label || "Admin"}</h1>
            <p className="admin-muted">
              {cloudOk === true ? "Cloudinary connected" : cloudOk === false ? "Upload API offline — paste image URLs" : "Checking upload…"}
              {" · "}{list.length} products
            </p>
          </div>
          {section === "products" && (
            <button type="button" className="admin-btn primary" onClick={startAdd}>+ Add product</button>
          )}
        </header>

        {msg && <p className={`admin-toast ${msgError ? "error" : ""}`}>{msg}</p>}

        {section === "dashboard" && (
          <div className="admin-dash">
            <div className="admin-stat"><span>Products</span><b>{list.length}</b></div>
            <div className="admin-stat"><span>Ready to ship</span><b>{list.filter((p) => p.ready).length}</b></div>
            <div className="admin-stat"><span>On sale</span><b>{list.filter((p) => p.badge === "Sale").length}</b></div>
            <div className="admin-stat"><span>Cloudinary</span><b>{cloudOk ? "On" : "Off"}</b></div>
            <div className="admin-stat"><span>API</span><b>{API ? "Set" : "Missing"}</b></div>
            <div className="admin-dash-actions">
              <button type="button" className="admin-btn primary" onClick={() => setSection("products")}>Manage products</button>
              <button type="button" className="admin-btn" onClick={() => setSection("home")}>Edit home page</button>
              <button type="button" className="admin-btn" onClick={() => setSection("media")}>Upload image</button>
            </div>
            <p className="admin-note">
              Changes save in this browser (localStorage). Product images uploaded to Cloudinary get a permanent URL.
              Set <code>VITE_API_URL</code> and Cloudinary env vars on the API server for uploads.
            </p>
          </div>
        )}

        {section === "products" && (
          <div className="admin-section">
            {editing && (
              <form className="admin-card admin-product-form" onSubmit={saveForm}>
                <div className="admin-card-head">
                  <h2>{list.some((p) => p.id === Number(form.id)) ? "Edit product" : "New product"}</h2>
                  <button type="button" className="admin-btn" onClick={cancelEdit}>Cancel</button>
                </div>
                <div className="admin-product-grid">
                  <div className="admin-image-col">
                    <div className="admin-preview">{form.image ? <img src={form.image} alt="" /> : <span>No image</span>}</div>
                    <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => onPickFile(e, "product")} />
                    <button type="button" className="admin-btn primary block" disabled={uploading || cloudOk === false} onClick={() => fileRef.current?.click()}>
                      {uploading ? `Uploading ${uploadPct}%` : "Upload image"}
                    </button>
                    {uploading && <div className="admin-bar"><i style={{ width: uploadPct + "%" }} /></div>}
                    <label>Image URL<input value={form.image} onChange={(e) => setField("image", e.target.value)} /></label>
                  </div>
                  <div className="admin-fields">
                    <label>Name *<input value={form.name} onChange={(e) => setField("name", e.target.value)} required /></label>
                    <label>Price ₹ *<input type="number" min="0" value={form.price} onChange={(e) => setField("price", e.target.value)} required /></label>
                    <label>Original ₹<input type="number" min="0" value={form.originalPrice} onChange={(e) => setField("originalPrice", e.target.value)} /></label>
                    <label>Badge
                      <select value={form.badge} onChange={(e) => setField("badge", e.target.value)}>
                        <option value="">None</option>
                        <option>Bestseller</option><option>New</option><option>Sale</option><option>Premium</option>
                      </select>
                    </label>
                    <label>Category
                      <select value={form.category} onChange={(e) => setField("category", e.target.value)}>
                        {["Living Room","Bedroom","Dining Room","Hall","Kitchen","Entry & Passage","Study Room","Kids Room"].map((x) => <option key={x}>{x}</option>)}
                      </select>
                    </label>
                    <label>Weave
                      <select value={form.weave} onChange={(e) => setField("weave", e.target.value)}>
                        {["Hand Knotted","Hand Tufted","Flat Weave","Hand Loom"].map((x) => <option key={x}>{x}</option>)}
                      </select>
                    </label>
                    <label>Material
                      <select value={form.material} onChange={(e) => setField("material", e.target.value)}>
                        {["Wool","Wool and silk","Silk","Cotton","Jute","Viscose"].map((x) => <option key={x}>{x}</option>)}
                      </select>
                    </label>
                    <label>Size<input value={form.size} onChange={(e) => setField("size", e.target.value)} /></label>
                    <label>Color<input value={form.color} onChange={(e) => setField("color", e.target.value)} /></label>
                    <label>Style
                      <select value={form.style} onChange={(e) => setField("style", e.target.value)}>
                        {["Traditional","Modern","Transitional","Tribal","Contemporary"].map((x) => <option key={x}>{x}</option>)}
                      </select>
                    </label>
                    <label className="span2">Description<textarea rows={3} value={form.description} onChange={(e) => setField("description", e.target.value)} /></label>
                    <label className="check"><input type="checkbox" checked={form.ready} onChange={(e) => setField("ready", e.target.checked)} /> Ready to ship</label>
                  </div>
                </div>
                <div className="admin-form-actions">
                  <button type="submit" className="admin-btn primary" disabled={uploading}>Save product</button>
                  <button type="button" className="admin-btn" onClick={cancelEdit}>Cancel</button>
                </div>
              </form>
            )}

            <div className="admin-card">
              <div className="admin-card-head">
                <h2>All products</h2>
                <button type="button" className="admin-btn" onClick={doResetProducts}>Reset defaults</button>
              </div>
              <div className="admin-tools">
                <input type="search" aria-label="Search products" placeholder="Search by name, weave, room or badge" value={find} onChange={(e) => setFind(e.target.value)} />
                <button type="button" className="admin-btn" onClick={exportBackup}>Download backup</button>
                <label className="admin-btn">Restore backup<input type="file" accept="application/json" hidden onChange={importBackup} /></label>
              </div>
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr><th></th><th>Name</th><th>Price</th><th>Weave</th><th>Room</th><th></th></tr>
                  </thead>
                  <tbody>
                    {shown.map((p) => (
                      <tr key={p.id}>
                        <td><img className="admin-thumb" src={p.image} alt="" /></td>
                        <td><b>{p.name}</b><div className="admin-sub">#{p.id}{p.badge ? ` · ${p.badge}` : ""}</div></td>
                        <td>{money(p.price)}</td>
                        <td>{p.weave}</td>
                        <td>{p.category}</td>
                        <td className="admin-row-btns">
                          <button type="button" onClick={() => startEdit(p)}>Edit</button>
                          <button type="button" className="danger" onClick={() => remove(p.id)}>Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {section === "bulk-upload" && (
          <BulkUploadPanel onFlash={flash} />
        )}

        {section === "bulk-edit" && <BulkEditPanel />}

        {section === "auto-tag" && <AutoTagPanel />}

        {section === "sliders" && <SlideEditor content={content} setContent={setContent} onSave={saveContent} />}

        {section === "home" && (
          <div className="admin-card admin-fields-stack">
            <p className="admin-note">These fields update the homepage text in this browser.</p>
            <label>Hero title<textarea rows={2} value={content.home.heroTitle} onChange={(e) => setHome("heroTitle", e.target.value)} /></label>
            <label>Hero paragraph<textarea rows={4} value={content.home.heroText} onChange={(e) => setHome("heroText", e.target.value)} /></label>
            <div className="admin-two">
              <label>Primary button<input value={content.home.heroCtaPrimary} onChange={(e) => setHome("heroCtaPrimary", e.target.value)} /></label>
              <label>Secondary button<input value={content.home.heroCtaSecondary} onChange={(e) => setHome("heroCtaSecondary", e.target.value)} /></label>
            </div>
            <label>Collection heading<input value={content.home.collectionTitle} onChange={(e) => setHome("collectionTitle", e.target.value)} /></label>
            <label>Collection subtext<textarea rows={2} value={content.home.collectionSub} onChange={(e) => setHome("collectionSub", e.target.value)} /></label>
            <label>Rooms heading<input value={content.home.roomsTitle} onChange={(e) => setHome("roomsTitle", e.target.value)} /></label>
            <label>Rooms subtext<textarea rows={2} value={content.home.roomsSub} onChange={(e) => setHome("roomsSub", e.target.value)} /></label>
            <label>Help title<input value={content.home.helpTitle} onChange={(e) => setHome("helpTitle", e.target.value)} /></label>
            <label>Help text<textarea rows={2} value={content.home.helpText} onChange={(e) => setHome("helpText", e.target.value)} /></label>
            <div className="admin-form-actions">
              <button type="button" className="admin-btn primary" onClick={saveContent}>Save home content</button>
            </div>
          </div>
        )}

        {section === "announcement" && (
          <div className="admin-card admin-fields-stack">
            <label>Top announcement bar
              <textarea rows={3} value={content.announcement} onChange={(e) => setContent((c) => ({ ...c, announcement: e.target.value }))} />
            </label>
            <button type="button" className="admin-btn primary" onClick={saveContent}>Save announcement</button>
          </div>
        )}

        {section === "about" && (
          <div className="admin-card admin-fields-stack">
            <label>About title<input value={content.about.title} onChange={(e) => setAbout("title", e.target.value)} /></label>
            <label>About body<textarea rows={6} value={content.about.body} onChange={(e) => setAbout("body", e.target.value)} /></label>
            <button type="button" className="admin-btn primary" onClick={saveContent}>Save about</button>
          </div>
        )}

        {section === "contact" && (
          <div className="admin-card admin-fields-stack">
            <label>Phone 1<input value={content.contact.phone1} onChange={(e) => setContact("phone1", e.target.value)} /></label>
            <label>Phone 2<input value={content.contact.phone2} onChange={(e) => setContact("phone2", e.target.value)} /></label>
            <label>Email<input value={content.contact.email} onChange={(e) => setContact("email", e.target.value)} /></label>
            <label>Contact page intro<textarea rows={3} value={content.contact.intro} onChange={(e) => setContact("intro", e.target.value)} /></label>
            <button type="button" className="admin-btn primary" onClick={saveContent}>Save contact</button>
          </div>
        )}

        {section === "media" && (
          <div className="admin-card admin-fields-stack">
            <p className="admin-note">Upload any image to Cloudinary and copy the URL into a product or page field.</p>
            <input ref={mediaRef} type="file" accept="image/*" hidden onChange={(e) => onPickFile(e, "media")} />
            <button type="button" className="admin-btn primary" disabled={uploading || cloudOk === false} onClick={() => mediaRef.current?.click()}>
              {uploading ? `Uploading ${uploadPct}%` : "Choose image to upload"}
            </button>
            {uploading && <div className="admin-bar"><i style={{ width: uploadPct + "%" }} /></div>}
            {mediaUrl && (
              <div className="admin-media-result">
                <img src={mediaUrl} alt="Uploaded" />
                <label>Cloudinary URL
                  <input readOnly value={mediaUrl} onFocus={(e) => e.target.select()} />
                </label>
                <button type="button" className="admin-btn" onClick={() => { navigator.clipboard?.writeText(mediaUrl); flash("URL copied."); }}>Copy URL</button>
              </div>
            )}
          </div>
        )}

        {section === "settings" && (
          <div className="admin-card admin-fields-stack">
            <p className="admin-note">API base: <code>{API || "(not set — uploads disabled)"}</code></p>
            <button type="button" className="admin-btn" onClick={doResetContent}>Reset all text content</button>
            <button type="button" className="admin-btn" onClick={doResetProducts}>Reset product catalogue</button>
            <button type="button" className="admin-btn danger" onClick={logout}>Log out</button>
          </div>
        )}
      </div>
    </div>
  );
}
