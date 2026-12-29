import { useState } from "react";
import { products, saveProducts } from "../data/products";
import { AREA, RUNNERS, ownSize, priceFor, sizeGroups, sizeLabel } from "../data/sizes";
import { DETAIL_FIELDS, applyBulk } from "../lib/bulkEdit";
import { money } from "../lib/store";

export default function BulkEditPanel() {
  const [list, setList] = useState(() => [...products]);
  const [ids, setIds] = useState(() => new Set());
  const [find, setFind] = useState("");
  const [sizeFilter, setSizeFilter] = useState("");
  const [price, setPrice] = useState({ mode: "size", size: "5×8", value: "" });
  const [details, setDetails] = useState({});
  const [before, setBefore] = useState(null);
  const [msg, setMsg] = useState("");

  const ownSizes = [...new Set(list.map(ownSize))];
  const allSizes = [...new Set([...ownSizes, ...AREA, ...RUNNERS])];
  const shown = list.filter((p) =>
    (!sizeFilter || ownSize(p) === sizeFilter) &&
    [p.name, p.category, p.weave, p.material, p.collection].join(" ").toLowerCase().includes(find.trim().toLowerCase())
  );
  const allShown = shown.length > 0 && shown.every((p) => ids.has(p.id));
  const preview = applyBulk(list, ids, price, details);
  const sample = preview.find((p) => ids.has(p.id));

  const toggle = (id) => {
    const next = new Set(ids);
    if (!next.delete(id)) next.add(id);
    setIds(next);
  };
  const toggleShown = () => {
    const next = new Set(ids);
    shown.forEach((p) => (allShown ? next.delete(p.id) : next.add(p.id)));
    setIds(next);
  };
  const commit = (next) => {
    saveProducts(next);
    setList([...products]);
  };
  const apply = () => {
    if (!ids.size) return setMsg("Select at least one product.");
    if (!confirm(`Update ${ids.size} product(s)?`)) return;
    setBefore(list);
    commit(preview);
    setPrice({ ...price, value: "" });
    setDetails({});
    setMsg(`${ids.size} product(s) updated.`);
  };
  const undo = () => {
    commit(before);
    setBefore(null);
    setMsg("Last update undone.");
  };

  return (
    <div className="admin-section">
      {msg && <p className="admin-toast">{msg}</p>}

      <div className="admin-card">
        <div className="admin-card-head"><h2>1. Price</h2></div>
        <p className="admin-note">Change the price once. All other sizes are calculated from it by area.</p>
        <div className="admin-fields">
          <label>Method
            <select value={price.mode} onChange={(e) => setPrice({ ...price, mode: e.target.value, value: "" })}>
              <option value="size">Price of one size</option>
              <option value="rate">Rate per sq ft</option>
              <option value="percent">Increase / decrease %</option>
            </select>
          </label>
          {price.mode === "size" && (
            <label>Size
              <select value={price.size} onChange={(e) => setPrice({ ...price, size: e.target.value })}>
                {allSizes.map((s) => <option key={s} value={s}>{sizeLabel(s)}</option>)}
              </select>
            </label>
          )}
          <label>{price.mode === "percent" ? "Percent (-10 = 10% less)" : price.mode === "rate" ? "₹ per sq ft" : "New price ₹"}
            <input type="number" value={price.value} placeholder="Leave empty to keep" onChange={(e) => setPrice({ ...price, value: e.target.value })} />
          </label>
        </div>
      </div>

      <div className="admin-card">
        <div className="admin-card-head"><h2>2. Details</h2></div>
        <p className="admin-note">Empty fields are not changed.</p>
        <div className="admin-fields">
          {DETAIL_FIELDS.map(([key, label, options]) => (
            <label key={key}>{label}
              {options ? (
                <select value={details[key] || ""} onChange={(e) => setDetails({ ...details, [key]: e.target.value })}>
                  <option value="">No change</option>
                  {options.map((o) => <option key={o}>{o}</option>)}
                </select>
              ) : (
                <input value={details[key] || ""} placeholder="No change" onChange={(e) => setDetails({ ...details, [key]: e.target.value })} />
              )}
            </label>
          ))}
        </div>
      </div>

      <div className="admin-card">
        <div className="admin-card-head">
          <h2>3. Products ({ids.size} selected)</h2>
          <div>
            {before && <button type="button" className="admin-btn" onClick={undo}>Undo last</button>}{" "}
            <button type="button" className="admin-btn primary" disabled={!ids.size} onClick={apply}>Update {ids.size} product(s)</button>
          </div>
        </div>
        <div className="admin-tools">
          <input type="search" aria-label="Search products" placeholder="Search name, room, weave, collection" value={find} onChange={(e) => setFind(e.target.value)} />
          <select aria-label="Filter by listed size" value={sizeFilter} onChange={(e) => setSizeFilter(e.target.value)}>
            <option value="">All sizes</option>
            {ownSizes.map((s) => <option key={s} value={s}>{sizeLabel(s)}</option>)}
          </select>
        </div>
        {sample && (
          <p className="admin-note">
            <b>{sample.name}, all sizes after update:</b>{" "}
            {sizeGroups(sample).flatMap(([, sizes]) => sizes).map((s) => `${sizeLabel(s)} ${money(priceFor(sample, s))}`).join(" · ")}
          </p>
        )}
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th><input type="checkbox" aria-label="Select all shown" checked={allShown} onChange={toggleShown} /></th>
                <th></th><th>Name</th><th>Listed size</th><th>Price now</th><th>New price</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((p) => {
                const next = preview.find((x) => x.id === p.id);
                return (
                  <tr key={p.id}>
                    <td><input type="checkbox" aria-label={`Select ${p.name}`} checked={ids.has(p.id)} onChange={() => toggle(p.id)} /></td>
                    <td><img className="admin-thumb" src={p.image} alt="" loading="lazy" /></td>
                    <td><b>{p.name}</b><div className="admin-sub">#{p.id}</div></td>
                    <td>{sizeLabel(ownSize(p))}</td>
                    <td>{money(p.price)}</td>
                    <td>{next.price === p.price ? "—" : <b>{money(next.price)}</b>}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
