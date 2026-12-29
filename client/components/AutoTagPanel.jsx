import { useState } from "react";
import { products, saveProducts } from "../data/products";
import { PATTERNS, analyzeImage, buildDescription, buildName, uniqueWord } from "../lib/autoTag";

const isModern = (p) => p.collection === "Modern" || /\bmodern\b/i.test(p.name);

export default function AutoTagPanel() {
  const [rows, setRows] = useState([]);
  const [tufted, setTufted] = useState(true);
  const [busy, setBusy] = useState("");
  const [before, setBefore] = useState(null);
  const [msg, setMsg] = useState("");
  const targets = products.filter(isModern);

  const scan = async () => {
    setMsg("");
    const ids = new Set(targets.map((p) => p.id));
    const used = new Set(products.filter((p) => !ids.has(p.id)).map((p) => p.name.split(" ")[0]));
    const out = [];
    let failed = 0;
    for (let i = 0; i < targets.length; i++) {
      const p = targets[i];
      setBusy(`Scanning ${i + 1}/${targets.length}…`);
      try {
        const { colors, tone } = await analyzeImage(p.image);
        const word = uniqueWord(used, i);
        const pattern = p.pattern || "";
        out.push({ id: p.id, image: p.image, old: p.name, word, colors, tone, pattern, name: buildName(word, colors, pattern) });
      } catch {
        failed++;
      }
    }
    setRows(out);
    setBusy("");
    if (failed) setMsg(`${failed} image(s) could not be read and will not be changed.`);
  };

  const edit = (id, patch) => setRows((list) => list.map((r) => {
    if (r.id !== id) return r;
    const next = { ...r, ...patch };
    return "pattern" in patch ? { ...next, name: buildName(r.word, r.colors, patch.pattern) } : next;
  }));

  const apply = () => {
    const names = rows.map((r) => r.name.trim().toLowerCase());
    if (names.some((n) => !n) || new Set(names).size !== names.length) return setMsg("Every product needs its own unique name.");
    if (!confirm(`Update ${rows.length} product(s)?`)) return;
    const byId = new Map(rows.map((r) => [r.id, r]));
    setBefore([...products]);
    saveProducts(products.map((p) => {
      const r = byId.get(p.id);
      if (!r) return p;
      const next = {
        ...p, name: r.name.trim(), color: r.colors.join(" & "), colors: r.colors, family: r.colors[0],
        tone: r.tone, pattern: r.pattern, style: "Modern", collection: "Modern",
        weave: tufted ? "Hand Tufted" : p.weave,
      };
      return { ...next, description: buildDescription(next) };
    }));
    setMsg(`${rows.length} product(s) updated.`);
    setRows([]);
  };

  const undo = () => {
    saveProducts(before);
    setBefore(null);
    setMsg("Last update undone.");
  };

  return (
    <div className="admin-section">
      {msg && <p className="admin-toast">{msg}</p>}
      <div className="admin-card">
        <div className="admin-card-head">
          <h2>{targets.length} Modern rugs</h2>
          <div>
            {before && <button type="button" className="admin-btn" onClick={undo}>Undo last</button>}{" "}
            <button type="button" className="admin-btn primary" disabled={!!busy || !targets.length} onClick={scan}>{busy || "Scan photos"}</button>{" "}
            {rows.length > 0 && <button type="button" className="admin-btn primary" onClick={apply}>Update {rows.length}</button>}
          </div>
        </div>
        <p className="admin-note">Colours are read from each photo. Check them, pick a pattern, and edit any name before updating.</p>
        <label className="admin-note"><input type="checkbox" checked={tufted} onChange={(e) => setTufted(e.target.checked)} /> Set weave to Hand Tufted</label>
        {rows.length > 0 && (
          <>
            <label className="admin-note">Pattern for all scanned{" "}
              <select defaultValue="" onChange={(e) => rows.forEach((r) => edit(r.id, { pattern: e.target.value }))}>
                <option value="">None</option>
                {PATTERNS.map((x) => <option key={x}>{x}</option>)}
              </select>
            </label>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead><tr><th></th><th>Old name</th><th>New name</th><th>Colours</th><th>Pattern</th></tr></thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.id}>
                      <td><img className="admin-thumb" src={r.image} alt="" loading="lazy" /></td>
                      <td>{r.old}</td>
                      <td><input aria-label="New name" size={38} value={r.name} onChange={(e) => edit(r.id, { name: e.target.value })} /></td>
                      <td>{r.colors.join(", ")}</td>
                      <td>
                        <select aria-label="Pattern" value={r.pattern} onChange={(e) => edit(r.id, { pattern: e.target.value })}>
                          <option value="">None</option>
                          {PATTERNS.map((x) => <option key={x}>{x}</option>)}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
