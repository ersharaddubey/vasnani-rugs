/**
 * Bulk Product Upload — Phase 1 + Phase 2
 * Folder scan → mapping → common info → preview → validate → Cloudinary import + catalogue write
 */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  DEFAULT_COMMON,
  DEFAULT_FOLDER_PRICE_MAP,
  DRAFT_STORAGE_KEY,
  attachPreviewUrls,
  buildFolderMappings,
  draftToProduct,
  formatInr,
  generateProductDrafts,
  revokePreviewUrls,
  scanDirectoryFiles,
  validateDrafts,
} from "../lib/bulkUpload";
import { products, saveProducts } from "../data/products";
import { uploadToCloudinary } from "../lib/cloudinaryUpload";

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
  const cancelImportRef = useRef(false);

  const [step, setStep] = useState("upload");
  const [scanning, setScanning] = useState(false);
  const [scan, setScan] = useState(null);
  const [priceMap] = useState(() => ({ ...DEFAULT_FOLDER_PRICE_MAP }));
  const [mappings, setMappings] = useState([]);
  const [common, setCommon] = useState(() => ({ ...DEFAULT_COMMON }));
  const [drafts, setDrafts] = useState([]);
  const [validation, setValidation] = useState(null);
  const [filterFolder, setFilterFolder] = useState("all");

  const [importing, setImporting] = useState(false);
  const [importProgress, setImportProgress] = useState({ done: 0, total: 0, current: "" });
  const [importResult, setImportResult] = useState(null);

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
      setImportResult(null);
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
        const imgLookup = new Map();
        raw.folders.forEach((f) =>
          f.images.forEach((img) => imgLookup.set(img.key, img.previewUrl))
        );
        generated.forEach((d) => {
          d.previewUrl = imgLookup.get(d.tempKey) || null;
        });
        setDrafts(generated);
        setValidation(null);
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

  const runValidate = () => {
    const report = validateDrafts(drafts, common, mappings);
    setValidation(report);
    setStep("validate");
    if (report.ok)
      flash(`Validation passed — ${report.productCount} products ready.`);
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
      };
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(payload));
      flash("Draft configuration saved in this browser.");
    } catch {
      flash("Could not save draft.", true);
    }
  };

  const startBulkImport = async () => {
    if (!validation?.ok) {
      flash("Fix validation errors before importing.", true);
      return;
    }
    const active = drafts.filter((d) => !d.excluded);
    if (!active.length) {
      flash("No products to import.", true);
      return;
    }
    if (
      !window.confirm(
        `Upload ${active.length} image(s) to Cloudinary and add them to the catalogue? This can take a few minutes.`
      )
    ) {
      return;
    }

    cancelImportRef.current = false;
    setImporting(true);
    setImportResult(null);
    setImportProgress({ done: 0, total: active.length, current: "" });

    const created = [];
    const failed = [];
    let stopReason = "";
    const sizeUnit = common.sizeUnit || "cm";

    try {
      for (let i = 0; i < active.length; i++) {
        if (cancelImportRef.current) {
          flash("Import cancelled.", true);
          break;
        }
        const d = active[i];
        setImportProgress({
          done: i,
          total: active.length,
          current: d.name || d.imageName || `Product ${i + 1}`,
        });

        try {
          if (!d.imageFile) {
            throw new Error("Missing image file");
          }
          const url = await uploadToCloudinary(d.imageFile, () => {});
          const product = draftToProduct(d, url, sizeUnit);
          created.push(product);
        } catch (err) {
          failed.push({
            name: d.name || d.imageName,
            error: err?.message || "Upload failed",
          });
          // Key or config problem: stop instead of failing every remaining file.
          if (err?.fatal) {
            stopReason = err.message;
            break;
          }
        }

        setImportProgress({
          done: i + 1,
          total: active.length,
          current: d.name || d.imageName || `Product ${i + 1}`,
        });
      }

      if (created.length > 0) {
        const existingIds = new Set(products.map((p) => Number(p.id)));
        const toAdd = created.map((p) => {
          let id = Number(p.id);
          while (existingIds.has(id)) id += 1;
          existingIds.add(id);
          return { ...p, id };
        });
        const next = [...products, ...toAdd];
        saveProducts(next);
      }

      const result = {
        ok: failed.length === 0 && !stopReason,
        created: created.length,
        failed: failed.length,
        failures: failed,
      };
      setImportResult(result);

      if (stopReason) {
        flash(`Import stopped (${created.length} added): ${stopReason}`, true);
      } else if (failed.length === 0) {
        flash(
          `Bulk import complete — ${created.length} product(s) added to catalogue.`
        );
      } else if (created.length > 0) {
        flash(
          `Partial import: ${created.length} added, ${failed.length} failed.`,
          true
        );
      } else {
        flash(`Import failed for all ${failed.length} product(s).`, true);
      }
    } catch (err) {
      flash(err?.message || "Bulk import failed.", true);
      setImportResult({
        ok: false,
        created: created.length,
        failed: active.length - created.length,
        failures: failed,
      });
    } finally {
      setImporting(false);
    }
  };

  const cancelImport = () => {
    cancelImportRef.current = true;
  };

  const visibleDrafts = useMemo(() => {
    if (filterFolder === "all") return drafts;
    if (filterFolder === "excluded") return drafts.filter((d) => d.excluded);
    return drafts.filter((d) => d.folderName === filterFolder && !d.excluded);
  }, [drafts, filterFolder]);

  const canImport = validation?.ok && totalReady > 0 && !importing;

  return (
    <div className="bulk-root">
      <div className="bulk-banner">
        <strong>Bulk Product Upload</strong>
        <span>
          Scan folder → map prices → preview → validate → import to Cloudinary &
          catalogue.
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

      {step === "upload" && (
        <div className="admin-card bulk-card">
          <h2 className="bulk-h2">Parent folder upload</h2>
          <p className="admin-muted">
            Select the complete <code>modern/</code> parent folder. Nested child
            folders are scanned automatically. One image = one product.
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
              disabled={scanning || importing}
              onClick={() => dirRef.current?.click()}
            >
              {scanning ? "Scanning…" : "Select modern/ folder"}
            </button>
            {scan && (
              <button
                type="button"
                className="admin-btn"
                disabled={scanning || importing}
                onClick={() => dirRef.current?.click()}
              >
                Rescan
              </button>
            )}
            <button type="button" className="admin-btn" onClick={saveDraftConfig}>
              Save draft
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
                      <td>
                        <div className="bulk-thumbs">
                          {f.images.slice(0, 4).map((img) =>
                            img.previewUrl ? (
                              <img key={img.key} src={img.previewUrl} alt="" />
                            ) : null
                          )}
                          {f.images.length > 4 && (
                            <span className="bulk-more">
                              +{f.images.length - 4}
                            </span>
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
              <button
                type="button"
                className="admin-btn primary"
                onClick={() => setStep("mapping")}
              >
                Continue to mapping →
              </button>
            </div>
          )}
        </div>
      )}

      {step === "mapping" && (
        <div className="admin-card bulk-card">
          <h2 className="bulk-h2">Folder price & size mapping</h2>
          <p className="admin-muted">
            Prices come from folder names. Edit before import.
          </p>
          <div className="bulk-unit-row">
            <label>
              Size unit
              <select
                value={common.sizeUnit}
                onChange={(e) =>
                  setCommon((c) => ({ ...c, sizeUnit: e.target.value }))
                }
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
                <th>Size</th>
                <th>Price (₹)</th>
                <th>Images</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {mappings.map((m) => (
                <tr
                  key={m.folderName}
                  className={m.status !== "mapped" ? "needs-review" : ""}
                >
                  <td>
                    <code>{m.folderName}</code>
                  </td>
                  <td>
                    <input
                      className="bulk-input"
                      value={m.size}
                      onChange={(e) =>
                        updateMapping(m.folderName, { size: e.target.value })
                      }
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
                          price:
                            e.target.value === ""
                              ? null
                              : Number(e.target.value),
                        })
                      }
                      placeholder="50000"
                    />
                    <div className="bulk-price-hint">{formatInr(m.price)}</div>
                  </td>
                  <td>{m.imageCount}</td>
                  <td>
                    <span className={`bulk-badge ${m.status}`}>
                      {m.status === "mapped" ? "Mapped" : "Needs review"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="bulk-actions">
            <button
              type="button"
              className="admin-btn"
              onClick={() => setStep("upload")}
            >
              ← Back
            </button>
            <button
              type="button"
              className="admin-btn primary"
              onClick={() => setStep("common")}
            >
              Continue to common info →
            </button>
          </div>
        </div>
      )}

      {step === "common" && (
        <div className="admin-card bulk-card">
          <h2 className="bulk-h2">Common product information</h2>
          <p className="admin-muted">
            Applied to every product. Titles, prices and sizes stay editable in
            preview.
          </p>
          <div className="bulk-common-grid">
            <label className="bulk-span-2">
              Product description
              <textarea
                rows={3}
                value={common.description}
                onChange={(e) =>
                  setCommon((c) => ({ ...c, description: e.target.value }))
                }
              />
            </label>
            <label>
              Material
              <input
                value={common.material}
                onChange={(e) =>
                  setCommon((c) => ({ ...c, material: e.target.value }))
                }
              />
            </label>
            <label>
              Weave
              <input
                value={common.weave}
                onChange={(e) =>
                  setCommon((c) => ({ ...c, weave: e.target.value }))
                }
              />
            </label>
            <label>
              Category
              <input
                value={common.category}
                onChange={(e) =>
                  setCommon((c) => ({ ...c, category: e.target.value }))
                }
              />
            </label>
            <label>
              Collection
              <input
                value={common.collection}
                onChange={(e) =>
                  setCommon((c) => ({ ...c, collection: e.target.value }))
                }
              />
            </label>
            <label>
              Status
              <select
                value={common.status}
                onChange={(e) =>
                  setCommon((c) => ({ ...c, status: e.target.value }))
                }
              >
                <option value="draft">Draft</option>
                <option value="ready">Ready (live)</option>
              </select>
            </label>
            <label className="bulk-span-2">
              Care
              <textarea
                rows={2}
                value={common.care}
                onChange={(e) =>
                  setCommon((c) => ({ ...c, care: e.target.value }))
                }
              />
            </label>
            <label className="bulk-span-2">
              Shipping
              <textarea
                rows={2}
                value={common.shipping}
                onChange={(e) =>
                  setCommon((c) => ({ ...c, shipping: e.target.value }))
                }
              />
            </label>
          </div>
          <div className="bulk-actions">
            <button
              type="button"
              className="admin-btn"
              onClick={() => setStep("mapping")}
            >
              ← Back
            </button>
            <button
              type="button"
              className="admin-btn"
              onClick={applyCommonToDrafts}
            >
              Apply to all drafts
            </button>
            <button
              type="button"
              className="admin-btn primary"
              onClick={() => {
                applyCommonToDrafts();
                setStep("preview");
              }}
            >
              Continue to preview →
            </button>
          </div>
        </div>
      )}

      {step === "preview" && (
        <div className="admin-card bulk-card">
          <h2 className="bulk-h2">Preview — {totalReady} products</h2>
          <div className="bulk-actions" style={{ marginBottom: 12 }}>
            <select
              value={filterFolder}
              onChange={(e) => setFilterFolder(e.target.value)}
            >
              <option value="all">All folders</option>
              <option value="excluded">Excluded only</option>
              {(scan?.folders || []).map((f) => (
                <option key={f.name} value={f.name}>
                  {f.name}
                </option>
              ))}
            </select>
          </div>
          <div className="bulk-preview-grid">
            {visibleDrafts.map((d) => (
              <div
                key={d.tempKey}
                className={`bulk-preview-card ${d.excluded ? "excluded" : ""}`}
              >
                {d.previewUrl && (
                  <img src={d.previewUrl} alt="" className="bulk-preview-img" />
                )}
                <input
                  className="bulk-input"
                  value={d.name}
                  onChange={(e) => updateDraft(d.tempKey, { name: e.target.value })}
                />
                <div className="bulk-preview-meta">
                  <span>{d.size || "—"}</span>
                  <span>{formatInr(d.price)}</span>
                </div>
                <button
                  type="button"
                  className="admin-btn"
                  onClick={() => toggleExclude(d.tempKey)}
                >
                  {d.excluded ? "Include" : "Exclude"}
                </button>
              </div>
            ))}
          </div>
          <div className="bulk-actions">
            <button
              type="button"
              className="admin-btn"
              onClick={() => setStep("common")}
            >
              ← Back
            </button>
            <button
              type="button"
              className="admin-btn primary"
              onClick={runValidate}
            >
              Validate →
            </button>
          </div>
        </div>
      )}

      {step === "validate" && (
        <div className="admin-card bulk-card">
          <h2 className="bulk-h2">Validation & Import</h2>
          {validation && (
            <>
              <p>
                Status:{" "}
                <strong>{validation.ok ? "Passed" : "Failed"}</strong> —{" "}
                {validation.productCount} products ready
                {validation.excludedCount
                  ? `, ${validation.excludedCount} excluded`
                  : ""}
              </p>
              {validation.errors?.length > 0 && (
                <ul className="bulk-errors">
                  {validation.errors.map((e, i) => (
                    <li key={i}>{e}</li>
                  ))}
                </ul>
              )}
              {validation.warnings?.length > 0 && (
                <ul className="bulk-warnings">
                  {validation.warnings.map((w, i) => (
                    <li key={i}>{w}</li>
                  ))}
                </ul>
              )}
            </>
          )}

          {importing && (
            <div className="bulk-import-progress" style={{ margin: "16px 0" }}>
              <p>
                Uploading…{" "}
                <strong>
                  {importProgress.done}/{importProgress.total}
                </strong>
                {importProgress.current ? (
                  <span className="admin-muted"> — {importProgress.current}</span>
                ) : null}
              </p>
              <div className="admin-bar">
                <i
                  style={{
                    width:
                      importProgress.total > 0
                        ? `${Math.round(
                            (importProgress.done / importProgress.total) * 100
                          )}%`
                        : "0%",
                  }}
                />
              </div>
              <button
                type="button"
                className="admin-btn"
                onClick={cancelImport}
                style={{ marginTop: 8 }}
              >
                Cancel import
              </button>
            </div>
          )}

          {importResult && !importing && (
            <div
              className={`admin-toast ${importResult.ok ? "" : "error"}`}
              style={{ margin: "12px 0" }}
            >
              {importResult.ok
                ? `Success — ${importResult.created} product(s) added.`
                : `Done with errors — ${importResult.created} added, ${importResult.failed} failed.`}
              {importResult.failures?.length > 0 && (
                <ul className="bulk-errors" style={{ marginTop: 8 }}>
                  {importResult.failures.slice(0, 8).map((f, i) => (
                    <li key={i}>
                      {f.name}: {f.error}
                    </li>
                  ))}
                  {importResult.failures.length > 8 && (
                    <li>…and {importResult.failures.length - 8} more</li>
                  )}
                </ul>
              )}
            </div>
          )}

          <div className="bulk-actions">
            <button
              type="button"
              className="admin-btn"
              onClick={() => setStep("preview")}
              disabled={importing}
            >
              ← Back to preview
            </button>
            <button
              type="button"
              className="admin-btn"
              onClick={saveDraftConfig}
              disabled={importing}
            >
              Save draft
            </button>
            <button
              type="button"
              className="admin-btn primary"
              disabled={!canImport}
              onClick={startBulkImport}
              title={
                !validation?.ok
                  ? "Fix validation errors first"
                  : importing
                    ? "Import in progress"
                    : "Upload images to Cloudinary and add products to catalogue"
              }
            >
              {importing
                ? `Importing ${importProgress.done}/${importProgress.total}…`
                : "Start bulk import"}
            </button>
          </div>
          <p className="admin-note">
            Phase 2 uploads each image to Cloudinary (needs VITE_API_URL + Cloudinary
            env on the API server), then writes products into this browser's
            catalogue (localStorage). Other visitors still see the built-in catalogue
            until you publish a shared data store.
          </p>
        </div>
      )}
    </div>
  );
}
