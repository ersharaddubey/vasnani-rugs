import { useEffect, useState } from "react";
import { products, photos, saveProducts, resetProducts } from "../data/products";
import { money } from "../lib/store";

const ADMIN_KEY = "vasnani-admin-session";
const ADMIN_PASS = "vasanani2026";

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

export default function AdminPage() {
  const [authed, setAuthed] = useState(() => {
    try { return sessionStorage.getItem(ADMIN_KEY) === "1"; } catch { return false; }
  });
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");
  const [list, setList] = useState(() => [...products]);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => { document.title = "Admin | Vasanani Rugs"; }, []);
  useEffect(() => {
    const sync = () => setList([...products]);
    window.addEventListener("products-change", sync);
    return () => window.removeEventListener("products-change", sync);
  }, []);

  const login = (e) => {
    e.preventDefault();
    if (pass === ADMIN_PASS) {
      try { sessionStorage.setItem(ADMIN_KEY, "1"); } catch {}
      setAuthed(true); setErr("");
    } else setErr("Incorrect password.");
  };
  const logout = () => {
    try { sessionStorage.removeItem(ADMIN_KEY); } catch {}
    setAuthed(false); setPass("");
  };
  const setField = (key, value) => setForm((f) => ({ ...f, [key]: value }));
  const startAdd = () => {
    const nextId = list.reduce((m, p) => Math.max(m, p.id), 0) + 1;
    setForm({ ...emptyForm(), id: nextId }); setEditing(true); setMsg("");
  };
  const startEdit = (p) => {
    setForm(fromProduct(p)); setEditing(true); setMsg("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const cancelEdit = () => { setEditing(false); setForm(emptyForm()); };
  const saveForm = (e) => {
    e.preventDefault();
    if (!String(form.name).trim()) { setMsg("Name is required."); return; }
    const item = toProduct(form);
    const exists = list.some((p) => p.id === item.id);
    const next = exists ? list.map((p) => (p.id === item.id ? item : p)) : [...list, item];
    saveProducts(next); setList([...products]); setEditing(false); setForm(emptyForm());
    setMsg(exists ? "Updated " + item.name : "Added " + item.name);
  };
  const remove = (id) => {
    const p = list.find((x) => x.id === id);
    if (!p || !confirm("Delete " + p.name + "?")) return;
    saveProducts(list.filter((x) => x.id !== id)); setList([...products]);
    setMsg("Deleted " + p.name); if (form.id === id) cancelEdit();
  };
  const doReset = () => {
    if (!confirm("Reset all products to the built-in catalogue?")) return;
    resetProducts();
  };

  if (!authed) {
    return (
      <main className="store-page admin-page">
        <div className="store-heading">
          <p className="eyebrow">VASANANI - ADMIN</p>
          <h1>Sign in</h1>
          <p>Manage the product catalogue for this demo storefront.</p>
        </div>
        <form className="admin-login" onSubmit={login}>
          <label>Password
            <input type="password" value={pass} onChange={(e) => setPass(e.target.value)} autoFocus autoComplete="current-password" />
          </label>
          {err && <p className="admin-msg error">{err}</p>}
          <button type="submit" className="btn-primary">Enter admin</button>
          <p className="admin-hint">Demo password: <code>vasanani2026</code></p>
        </form>
      </main>
    );
  }

  return (
    <main className="store-page admin-page">
      <div className="store-heading admin-heading">
        <div>
          <p className="eyebrow">VASANANI - ADMIN</p>
          <h1>Product catalogue</h1>
          <p>{list.length} rugs - changes save in this browser (localStorage).</p>
        </div>
        <div className="admin-actions">
          <button type="button" className="btn-primary" onClick={startAdd}>Add product</button>
          <button type="button" className="btn-outline" onClick={doReset}>Reset defaults</button>
          <button type="button" className="btn-outline" onClick={logout}>Sign out</button>
        </div>
      </div>
      {msg && <p className="admin-msg">{msg}</p>}
      {editing && (
        <form className="admin-form" onSubmit={saveForm}>
          <h2>{list.some((p) => p.id === Number(form.id)) ? "Edit product" : "New product"}</h2>
          <div className="admin-grid">
            <label>ID<input value={form.id} readOnly /></label>
            <label>Name<input value={form.name} onChange={(e) => setField("name", e.target.value)} required /></label>
            <label>Price (INR)<input type="number" min="0" value={form.price} onChange={(e) => setField("price", e.target.value)} /></label>
            <label>Original price<input type="number" min="0" value={form.originalPrice} onChange={(e) => setField("originalPrice", e.target.value)} /></label>
            <label>Category
              <select value={form.category} onChange={(e) => setField("category", e.target.value)}>
                {["Living Room", "Bedroom", "Dining Room", "Hallway", "Bathroom", "Stairs"].map((c) => <option key={c}>{c}</option>)}
              </select>
            </label>
            <label>Weave
              <select value={form.weave} onChange={(e) => setField("weave", e.target.value)}>
                {["Hand Knotted", "Hand Tufted", "Hand Loom", "Flat Weave"].map((w) => <option key={w}>{w}</option>)}
              </select>
            </label>
            <label>Size<input value={form.size} onChange={(e) => setField("size", e.target.value)} /></label>
            <label>Colour<input value={form.color} onChange={(e) => setField("color", e.target.value)} /></label>
            <label>Badge
              <select value={form.badge || ""} onChange={(e) => setField("badge", e.target.value)}>
                <option value="">None</option>
                <option>Bestseller</option>
                <option>New</option>
                <option>Sale</option>
              </select>
            </label>
            <label>Material<input value={form.material} onChange={(e) => setField("material", e.target.value)} /></label>
            <label>Style
              <select value={form.style} onChange={(e) => setField("style", e.target.value)}>
                {["Traditional", "Modern", "Transitional"].map((s) => <option key={s}>{s}</option>)}
              </select>
            </label>
            <label>Shape
              <select value={form.shape} onChange={(e) => setField("shape", e.target.value)}>
                {["Rectangle", "Runner", "Round", "Square"].map((s) => <option key={s}>{s}</option>)}
              </select>
            </label>
            <label>Image
              <select value={form.image} onChange={(e) => setField("image", e.target.value)}>
                {photos.map((url, i) => <option key={url} value={url}>Photo {i + 1}</option>)}
              </select>
            </label>
            <label className="admin-span2">Description
              <textarea rows={3} value={form.description} onChange={(e) => setField("description", e.target.value)} />
            </label>
            <label>Artisan name<input value={form.artisanName} onChange={(e) => setField("artisanName", e.target.value)} /></label>
            <label>Artisan village<input value={form.artisanVillage} onChange={(e) => setField("artisanVillage", e.target.value)} /></label>
            <label>Weaving days<input type="number" min="1" value={form.artisanDays} onChange={(e) => setField("artisanDays", e.target.value)} /></label>
            <label className="admin-check"><input type="checkbox" checked={form.ready} onChange={(e) => setField("ready", e.target.checked)} /> Ready / in stock</label>
            <label className="admin-check"><input type="checkbox" checked={form.sampleAvailable} onChange={(e) => setField("sampleAvailable", e.target.checked)} /> Sample available</label>
          </div>
          <div className="admin-form-actions">
            <button type="submit" className="btn-primary">Save product</button>
            <button type="button" className="btn-outline" onClick={cancelEdit}>Cancel</button>
          </div>
        </form>
      )}
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th></th><th>Name</th><th>Category</th><th>Weave</th><th>Price</th><th>Badge</th><th>Stock</th><th></th>
            </tr>
          </thead>
          <tbody>
            {list.map((p) => (
              <tr key={p.id}>
                <td><img src={p.image} alt="" width={48} height={48} style={{ objectFit: "cover", borderRadius: 4 }} /></td>
                <td><b>{p.name}</b><div className="admin-sub">#{p.id}</div></td>
                <td>{p.category}</td>
                <td>{p.weave}</td>
                <td>{money(p.price)}</td>
                <td>{p.badge || "-"}</td>
                <td>{p.ready ? "Ready" : "Made to order"}</td>
                <td className="admin-row-actions">
                  <button type="button" onClick={() => startEdit(p)}>Edit</button>
                  <button type="button" className="danger" onClick={() => remove(p.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
