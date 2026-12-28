/**
 * Bulk Product Upload — Phase 1 UI
 * Folder scan, mapping, common info, preview, validation.
 * Actual product publish is disabled until Phase 2 approval.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  DEFAULT_COMMON,
  DEFAULT_FOLDER_PRICE_MAP,
  DRAFT_STORAGE_KEY,
  attachPreviewUrls,
  buildFolderMappings,
  formatInr,
  generateProductDrafts,
  revokePreviewUrls,
  scanDirectoryFiles,
  validateDrafts,
} from "../lib/bulkUpload";
import { products } from "../data/products";

const STEPS = [
  { id: "upload", label: "1. Folder" },
  { id: "mapping", label: "2. Mapping" },
  { id: "common", label: "3. Common info" },
  { id: "preview", label: "4. Preview" },
  { id: "validate", label: "5. Validate" },
];

export default function BulkUploadPanel({ onFlash }) {
  const flash = onFlash || (() => {});
  const dirRef = useRef(null);
  const scanRef = useRef(null);

  const [step, setStep] = useState("upload");
  const [scanning, setScanning] = useState(false);
  const [scan, setScan] = useState(null);
  const [priceMap, setPriceMap] = useState(() => ({ ...DEFAULT_FOLDER_PRICE_MAP }));
  const [mappings, setMappings] = useState([]);
  const [common, setCommon] = useState(() => ({ ...DEFAULT_COMMON }));
  const [drafts, setDrafts] = useState([]);
  const [validation, setValidation] = useState(null);
  const [filterFolder, setFilterFolder] = useState("all");
  const [selectedKeys, setSelectedKeys] = useState(new Set());
  const [bulkEdit, setBulkEdit] = useState({ price: "", size: "" });

  // Cleanup object URLs on unmount / rescan
  useEffect(() => {
    return () => {
      if (scanRef.current) revokePreviewUrls(scanRef.current);
    };
  }, []);

  const totalReady = useMemo(
    () => drafts.filter((d) => !d.excluded).length,
    [drafts]
  );

  const runScan = useCallback(
    async (fileList) => {
      if (!fileList?.length) {
        flash("No files selected.", true);
        return;
      }
      setScanning(true);
      try {
        if (scanRef.current) revokePreviewUrls(scanRef.current);
        const raw = scanDirectoryFiles(fileList, "modern");
        attachPreviewUrls(raw);
        scanRef.current = raw;
        setScan(raw);

        const maps = buildFolderMappings(raw, priceMap);
        setMappings(maps);

        const idStart =
          products.reduce((m, p) => Math.max(m, Number(p.id) || 0), 0) + 1;
        const generated = generateProductDrafts({
          scan: raw,
          mappings: maps,
          common,
          collectionName: common.collection || "Modern",
          idStart,
        });
        // Attach preview URLs onto drafts
        const imgLookup = new Map();
        raw.folders.forEach((f) =>
          f.images.forEach((img) => imgLookup.set(img.key, img.previewUrl))
        );
        generated.forEach((d) => {
          d.previewUrl = imgLookup.get(d.tempKey) || null;
        });
        setDrafts(generated);
        setValidation(null);
        setSelectedKeys(new Set());
        setStep("mapping");
        flash(
          `Scanned ${raw.totalImages} image(s) across ${raw.folders.length} folder(s).`
        );
      } catch (err) {
        flash(err.message || "Scan failed.", true);
      } finally {
        setScanning(false);
      }
    },
    [priceMap, common, flash]
  );

  const onDirChange = (e) => {
    const files = e.target.files;
    if (files?.length) runScan(files);
    e.target.value = "";
  };

  const updateMapping = (folderName, patch) => {
    setMappings((prev) => {
      const next = prev.map((m) =>
        m.folderName === folderName
          ? {
              ...m,
              ...patch,
              status:
                patch.price != null && Number(patch.price) > 0
                  ? "mapped"
                  : m.status,
            }
          : m
      );
      // Rebuild drafts with new prices/sizes
      if (scan) {
        const idStart = drafts[0]?.id || 10000;
        const generated = generateProductDrafts({
          scan,
          mappings: next,
          common,
          collectionName: common.collection || "Modern",
          idStart,
        });
        const prevByKey = new Map(drafts.map((d) => [d.tempKey, d]));
        generated.forEach((d) => {
          const old = prevByKey.get(d.tempKey);
          if (old) {
            d.excluded = old.excluded;
            d.name = old.name;
            d.previewUrl = old.previewUrl;
            d.selected = old.selected;
          }
        });
        setDrafts(generated);
      }
      return next;
    });
  };

  const applyCommonToDrafts = () => {
    setDrafts((prev) =>
      prev.map((d) => ({
        ...d,
        description: common.description,
        care: common.care,
        shipping: common.shipping,
        additional: common.additional,
        material: common.material,
        weave: common.weave,
        category: common.category,
        collection: common.collection,
        status: common.status,
        ready: common.status === "ready",
      }))
    );
    flash("Common information applied to all product drafts.");
  };

  const updateDraft = (tempKey, patch) => {
    setDrafts((prev) =>
      prev.map((d) => (d.tempKey === tempKey ? { ...d, ...patch } : d))
    );
  };

  const toggleExclude = (tempKey) => {
    setDrafts((prev) =>
      prev.map((d) =>
        d.tempKey === tempKey ? { ...d, excluded: !d.excluded } : d
      )
    );
  };

  const toggleSelect = (tempKey) => {
    setSelectedKeys((prev) => {
      const n = new Set(prev);
      if (n.has(tempKey)) n.delete(tempKey);
      else n.add(tempKey);
      return n;
    });
  };

  const selectAllVisible = () => {
    const visible = visibleDrafts.map((d) => d.tempKey);
    setSelectedKeys(new Set(visible));
  };

  const applyBulkEdit = () => {
    if (!selectedKeys.size) {
      flash("Select products first.", true);
      return;
    }
    setDrafts((prev) =>
      prev.map((d) => {
        if (!selectedKeys.has(d.tempKey)) return d;
        const patch = {};
        if (bulkEdit.price !== "" && Number.isFinite(Number(bulkEdit.price))) {
          patch.price = Number(bulkEdit.price);
          patch.originalPrice = Number(bulkEdit.price);
        }
        if (bulkEdit.size.trim()) patch.size = bulkEdit.size.trim();
        return { ...d, ...patch };
      })
    );
    flash(`Updated ${selectedKeys.size} product(s).`);
  };

  const runValidate = () => {
    const report = validateDrafts(drafts, common, mappings);
    setValidation(report);
    setStep("validate");
    if (report.ok) flash(`Validation passed — ${report.productCount} products ready.`);
    else flash(`Validation found ${report.errors.length} error(s).`, true);
  };

  const saveDraftConfig = () => {
    try {
      const payload = {
        savedAt: new Date().toISOString(),
        priceMap,
        mappings: mappings.map(({ folderName, size, price, status }) => ({
          folderName,
          size,
          price,
          status,
        })),
        common,
        // Do not persist File objects
        draftMeta: drafts.map((d) => ({
          tempKey: d.tempKey,
          id: d.id,
          name: d.name,
          folderName: d.folderName,
          size: d.size,
          price: d.price,
          excluded: d.excluded,
          imageName: d.imageName,
        })),
        folderSummary: (scan?.folders || []).map((f) => ({
          name: f.name,
          imageCount: f.images.length,
        })),
      };
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(payload));
      flash("Draft configuration saved in this browser.");
    } catch {
      flash("Could not save draft (storage full or blocked).", true);
    }
  };

  const loadDraftConfig = () => {
    try {
      const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
      if (!raw) {
        flash("No saved draft found.", true);
        return;
      }
      const data = JSON.parse(raw);
      if (data.priceMap) setPriceMap(data.priceMap);
      if (data.common) setCommon({ ...DEFAULT_COMMON, ...data.common });
      if (Array.isArray(data.mappings) && mappings.length) {
        setMappings((prev) =>
          prev.map((m) => {
            const saved = data.mappings.find((s) => s.folderName === m.folderName);
            return saved
              ? { ...m, size: saved.size, price: saved.price, status: saved.status || m.status }
              : m;
          })
        );
      }
      flash(`Draft loaded (saved ${data.savedAt || "earlier"}). Re-scan folder to restore images.`);
    } catch {
      flash("Could not load draft.", true);
    }
  };

  const visibleDrafts = useMemo(() => {
    if (filterFolder === "all") return drafts;
    if (filterFolder === "excluded") return drafts.filter((d) => d.excluded);
    return drafts.filter((d) => d.folderName === filterFolder && !d.excluded);
  }, [drafts, filterFolder]);

  const folderCounts = useMemo(() => {
    const c = {};
    drafts.forEach((d) => {
      if (!d.excluded) c[d.folderName] = (c[d.folderName] || 0) + 1;
    });
    return c;
  }, [drafts]);

  return (
    <div className="bulk-root">
      <div className="bulk-banner">
        <strong>Phase 1 — Interface only</strong>
        <span>
          Scan, map, preview and validate. Actual bulk import / Cloudinary upload of the full collection is disabled until Phase 2 is authorized.
        </span>
      </div>

      <nav className="bulk-steps">
        {STEPS.map((s) => (
          <button
            key={s.id}
            type="button"
            className={step === s.id ? "active" : ""}
            onClick={() => setStep(s.id)}
            disabled={s.id !== "upload" && !scan}
          >
            {s.label}
          </button>
        ))}
      </nav>

      {/* —— STEP: UPLOAD —— */}
      {step === "upload" && (
        <div className="admin-card bulk-card">
          <h2 className="bulk-h2">Parent folder upload</h2>
          <p className="admin-muted">
            Select the complete <code>modern/</code> parent folder. Nested child folders (e.g.{" "}
            <code>170-240 50k</code>) are scanned automatically. One image = one product.
          </p>

          <input
            ref={dirRef}
            type="file"
            webkitdirectory=""
            directory=""
            multiple
            accept="image/*"
            hidden
            onChange={onDirChange}
          />

          <div className="bulk-actions">
            <button
              type="button"
              className="admin-btn primary"
              disabled={scanning}
              onClick={() => dirRef.current?.click()}
            >
              {scanning ? "Scanning…" : "Select modern/ folder"}
            </button>
            {scan && (
              <button
                type="button"
                className="admin-btn"
                disabled={scanning}
                onClick={() => dirRef.current?.click()}
              >
                Rescan
              </button>
            )}
            <button type="button" className="admin-btn" onClick={loadDraftConfig}>
              Load saved draft
            </button>
          </div>

          {scan && (
            <div className="bulk-scan-summary">
              <div className="bulk-stat">
                <strong>{scan.totalImages}</strong>
                <span>Images</span>
              </div>
              <div className="bulk-stat">
                <strong>{scan.folders.length}</strong>
                <span>Child folders</span>
              </div>
              <div className="bulk-stat">
                <strong>{scan.totalUnsupported}</strong>
                <span>Skipped files</span>
              </div>
              <div className="bulk-stat">
                <strong>{totalReady}</strong>
                <span>Product drafts</span>
              </div>
            </div>
          )}

          {scan?.folders?.length > 0 && (
            <div className="bulk-folder-list">
              <h3>Detected folders</h3>
              <table className="bulk-table">
                <thead>
                  <tr>
                    <th>Folder</th>
                    <th>Images</th>
                    <th>Unsupported</th>
                    <th>Preview</th>
                  </tr>
                </thead>
                <tbody>
                  {scan.folders.map((f) => (
                    <tr key={f.name}>
                      <td>
                        <code>{f.name}</code>
                      </td>
                      <td>{f.images.length}</td>
                      <td>{f.unsupported.length || "—"}</td>
                      <td>
                        <div className="bulk-thumbs">
                          {f.images.slice(0, 4).map((img) =>
                            img.previewUrl ? (
                              <img key={img.key} src={img.previewUrl} alt="" />
                            ) : null
                          )}
                          {f.images.length > 4 && (
                            <span className="bulk-more">+{f.images.length - 4}</span>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {scan && (
            <div className="bulk-actions">
              <button type="button" className="admin-btn primary" onClick={() => setStep("mapping")}>
                Continue to mapping →
              </button>
            </div>
          )}
        </div>
      )}

      {/* —— STEP: MAPPING —— */}
      {step === "mapping" && (
        <div className="admin-card bulk-card">
          <h2 className="bulk-h2">Folder price & size mapping</h2>
          <p className="admin-muted">
            Prices come from folder names (admin-supplied). Edit before import. Do not calculate from area or PSFT.
            Size unit is configurable — confirm before Phase 2 import.
          </p>

          <div className="bulk-unit-row">
            <label>
              Size unit (admin confirmation required)
              <select
                value={common.sizeUnit}
                onChange={(e) => setCommon((c) => ({ ...c, sizeUnit: e.target.value }))}
              >
                <option value="cm">Centimetres (cm)</option>
                <option value="in">Inches (in)</option>
                <option value="ft">Feet (ft)</option>
              </select>
            </label>
          </div>

          <table className="bulk-table">
            <thead>
              <tr>
                <th>Folder name</th>
                <th>Detected / edit size</th>
                <th>Detected / edit price (₹)</th>
                <th>Currency</th>
                <th>Images</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {mappings.map((m) => (
                <tr key={m.folderName} className={m.status !== "mapped" ? "needs-review" : ""}>
                  <td>
                    <code>{m.folderName}</code>
                  </td>
                  <td>
                    <input
                      className="bulk-input"
                      value={m.size}
                      onChange={(e) => updateMapping(m.folderName, { size: e.target.value })}
                      placeholder="e.g. 170-240"
                    />
                  </td>
                  <td>
                    <input
                      className="bulk-input"
                      type="number"
                      min="0"
                      step="1000"
                      value={m.price ?? ""}
                      onChange={(e) =>
                        updateMapping(m.folderName, {
                          price: e.target.value === "" ? null : Number(e.target.value),
                        })
                      }
                      placeholder="50000"
                    />
                    <div className="bulk-price-hint">{formatInr(m.price)}</div>
                  </td>
                  <td>INR</td>
                  <td>{m.imageCount}</td>
                  <td>
                    <span className={`bulk-badge ${m.status}`}>
                      {m.status === "mapped" ? "Mapped" : "Needs review"}
                    </span>
                    {m.notes?.length > 0 && (
                      <div className="bulk-note">{m.notes.join("; ")}</div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="bulk-actions">
            <button type="button" className="admin-btn" onClick={() => setStep("upload")}>
              ← Back
            </button>
            <button type="button" className="admin-btn primary" onClick={() => setStep("common")}>
              Continue to common info →
            </button>
          </div>
        </div>
      )}

      {/* —— STEP: COMMON —— */}
      {step === "common" && (
        <div className="admin-card bulk-card">
          <h2 className="bulk-h2">Common product information</h2>
          <p className="admin-muted">
            Entered once and applied to every product from this collection. Individual titles, prices and sizes remain editable in preview.
          </p>

          <div className="bulk-common-grid">
            <label className="bulk-span-2">
              Product description
              <textarea
                rows={4}
                value={common.description}
                onChange={(e) => setCommon((c) => ({ ...c, description: e.target.value }))}
              />
            </label>
            <label className="bulk-span-2">
              Rug care & maintenance
              <textarea
                rows={3}
                value={common.care}
                onChange={(e) => setCommon((c) => ({ ...c, care: e.target.value }))}
              />
            </label>
            <label className="bulk-span-2">
              Shipping details
              <textarea
                rows={3}
                value={common.shipping}
                onChange={(e) => setCommon((c) => ({ ...c, shipping: e.target.value }))}
              />
            </label>
            <label className="bulk-span-2">
              Additional information
              <textarea
                rows={2}
                value={common.additional}
                onChange={(e) => setCommon((c) => ({ ...c, additional: e.target.value }))}
              />
            </label>
            <label>
              Material
              <input
                value={common.material}
                onChange={(e) => setCommon((c) => ({ ...c, material: e.target.value }))}
              />
            </label>
            <label>
              Weaving
              <select
                value={common.weave}
                onChange={(e) => setCommon((c) => ({ ...c, weave: e.target.value }))}
              >
                <option>Hand Knotted</option>
                <option>Hand Tufted</option>
                <option>Hand Loom</option>
                <option>Flat Weave</option>
              </select>
            </label>
            <label>
              Collection category
              <select
                value={common.category}
                onChange={(e) => setCommon((c) => ({ ...c, category: e.target.value }))}
              >
                <option>Living Room</option>
                <option>Dining Room</option>
                <option>Bedroom</option>
                <option>Hallway</option>
                <option>Kids Room</option>
              </select>
            </label>
            <label>
              Collection name
              <input
                value={common.collection}
                onChange={(e) => setCommon((c) => ({ ...c, collection: e.target.value }))}
              />
            </label>
            <label>
              Product status
              <select
                value={common.status}
                onChange={(e) => setCommon((c) => ({ ...c, status: e.target.value }))}
              >
                <option value="draft">Draft</option>
                <option value="ready">Ready</option>
                <option value="hidden">Hidden</option>
              </select>
            </label>
            <label>
              PSFT (independent field — not used for price)
              <input
                value={common.psft}
                onChange={(e) => setCommon((c) => ({ ...c, psft: e.target.value }))}
                placeholder="Optional reference only"
              />
            </label>
          </div>

          <div className="bulk-actions">
            <button type="button" className="admin-btn" onClick={() => setStep("mapping")}>
              ← Back
            </button>
            <button type="button" className="admin-btn" onClick={applyCommonToDrafts}>
              Apply to all drafts
            </button>
            <button type="button" className="admin-btn primary" onClick={() => setStep("preview")}>
              Continue to preview →
            </button>
          </div>
        </div>
      )}

      {/* —— STEP: PREVIEW —— */}
      {step === "preview" && (
        <div className="admin-card bulk-card">
          <h2 className="bulk-h2">Product preview</h2>
          <p className="admin-muted">
            {totalReady} products · one image = one product. Edit titles, prices, sizes or exclude images before validation.
          </p>

          <div className="bulk-preview-toolbar">
            <select value={filterFolder} onChange={(e) => setFilterFolder(e.target.value)}>
              <option value="all">All folders ({totalReady})</option>
              {Object.entries(folderCounts).map(([name, count]) => (
                <option key={name} value={name}>
                  {name} ({count})
                </option>
              ))}
              <option value="excluded">Excluded only</option>
            </select>
            <button type="button" className="admin-btn" onClick={selectAllVisible}>
              Select visible
            </button>
            <button type="button" className="admin-btn" onClick={() => setSelectedKeys(new Set())}>
              Clear selection
            </button>
            <span className="admin-muted">{selectedKeys.size} selected</span>
          </div>

          <div className="bulk-bulk-edit">
            <input
              className="bulk-input"
              placeholder="Bulk price ₹"
              value={bulkEdit.price}
              onChange={(e) => setBulkEdit((b) => ({ ...b, price: e.target.value }))}
            />
            <input
              className="bulk-input"
              placeholder="Bulk size"
              value={bulkEdit.size}
              onChange={(e) => setBulkEdit((b) => ({ ...b, size: e.target.value }))}
            />
            <button type="button" className="admin-btn" onClick={applyBulkEdit}>
              Apply to selected
            </button>
          </div>

          <div className="bulk-preview-grid">
            {visibleDrafts.map((d) => (
              <article
                key={d.tempKey}
                className={`bulk-preview-card ${d.excluded ? "excluded" : ""} ${
                  selectedKeys.has(d.tempKey) ? "selected" : ""
                }`}
              >
                <label className="bulk-check">
                  <input
                    type="checkbox"
                    checked={selectedKeys.has(d.tempKey)}
                    onChange={() => toggleSelect(d.tempKey)}
                  />
                </label>
                <div className="bulk-preview-img">
                  {d.previewUrl ? (
                    <img src={d.previewUrl} alt={d.name} />
                  ) : (
                    <div className="bulk-no-img">No preview</div>
                  )}
                </div>
                <div className="bulk-preview-body">
                  <input
                    className="bulk-title-input"
                    value={d.name}
                    onChange={(e) => updateDraft(d.tempKey, { name: e.target.value })}
                    disabled={d.excluded}
                  />
                  <div className="bulk-meta">
                    <span>
                      <code>{d.folderName}</code>
                    </span>
                    <span>ID {d.id}</span>
                  </div>
                  <div className="bulk-edit-row">
                    <label>
                      Size
                      <input
                        value={d.size}
                        onChange={(e) => updateDraft(d.tempKey, { size: e.target.value })}
                        disabled={d.excluded}
                      />
                    </label>
                    <label>
                      Price ₹
                      <input
                        type="number"
                        value={d.price ?? ""}
                        onChange={(e) =>
                          updateDraft(d.tempKey, {
                            price: e.target.value === "" ? null : Number(e.target.value),
                            originalPrice:
                              e.target.value === "" ? null : Number(e.target.value),
                          })
                        }
                        disabled={d.excluded}
                      />
                    </label>
                  </div>
                  <div className="bulk-card-actions">
                    <button
                      type="button"
                      className="admin-btn"
                      onClick={() => toggleExclude(d.tempKey)}
                    >
                      {d.excluded ? "Include" : "Exclude"}
                    </button>
                    <span className="bulk-price-tag">{formatInr(d.price)}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {!visibleDrafts.length && (
            <p className="admin-muted">No products in this filter.</p>
          )}

          <div className="bulk-actions">
            <button type="button" className="admin-btn" onClick={() => setStep("common")}>
              ← Back
            </button>
            <button type="button" className="admin-btn" onClick={saveDraftConfig}>
              Save draft configuration
            </button>
            <button type="button" className="admin-btn primary" onClick={runValidate}>
              Validate products →
            </button>
          </div>
        </div>
      )}

      {/* —— STEP: VALIDATE —— */}
      {step === "validate" && (
        <div className="admin-card bulk-card">
          <h2 className="bulk-h2">Validation report</h2>

          {!validation && (
            <p className="admin-muted">Run validation from the preview step.</p>
          )}

          {validation && (
            <>
              <div className={`bulk-val-status ${validation.ok ? "ok" : "fail"}`}>
                {validation.ok
                  ? `Ready — ${validation.productCount} products validated`
                  : `${validation.errors.length} error(s), ${validation.warnings.length} warning(s)`}
              </div>

              {validation.errors.length > 0 && (
                <div className="bulk-val-block errors">
                  <h3>Errors (must fix)</h3>
                  <ul>
                    {validation.errors.map((e, i) => (
                      <li key={i}>{e}</li>
                    ))}
                  </ul>
                </div>
              )}

              {validation.warnings.length > 0 && (
                <div className="bulk-val-block warnings">
                  <h3>Warnings</h3>
                  <ul>
                    {validation.warnings.map((w, i) => (
                      <li key={i}>{w}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="bulk-scan-summary">
                <div className="bulk-stat">
                  <strong>{validation.productCount}</strong>
                  <span>To import</span>
                </div>
                <div className="bulk-stat">
                  <strong>{validation.excludedCount}</strong>
                  <span>Excluded</span>
                </div>
                <div className="bulk-stat">
                  <strong>{common.sizeUnit}</strong>
                  <span>Size unit</span>
                </div>
                <div className="bulk-stat">
                  <strong>{common.collection}</strong>
                  <span>Collection</span>
                </div>
              </div>
            </>
          )}

          <div className="bulk-import-gate">
            <h3>Import controls</h3>
            <div className="bulk-actions">
              <button type="button" className="admin-btn" onClick={() => setStep("preview")}>
                ← Back to preview
              </button>
              <button type="button" className="admin-btn" onClick={saveDraftConfig}>
                Save draft configuration
              </button>
              <button type="button" className="admin-btn" onClick={runValidate}>
                Re-validate
              </button>
              <button
                type="button"
                className="admin-btn primary"
                disabled
                title="Phase 2 required"
              >
                Start bulk import (disabled — Phase 1)
              </button>
            </div>
            <p className="admin-note">
              Phase 1 complete when this interface has been reviewed. Actual image upload to Cloudinary
              and writing products into the catalogue will be enabled only after admin approval of Phase 2.
              No live collection images are published from this screen.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
