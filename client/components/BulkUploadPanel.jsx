/**
 * Bulk Product Upload panel — restored minimal shell so production build works.
 * Full Phase 1+2 UI will be re-applied after host is live.
 */
import { useState } from "react";

export default function BulkUploadPanel({ onFlash }) {
  const flash = onFlash || (() => {});
  const [msg] = useState(
    "Bulk upload panel is loading. Full folder scan UI will return after deploy is stable."
  );

  return (
    <div className="bulk-root">
      <div className="bulk-banner">
        <strong>Bulk Product Upload</strong>
        <span>{msg}</span>
      </div>
      <div className="admin-card bulk-card">
        <h2 className="bulk-h2">Temporarily simplified</h2>
        <p className="admin-muted">
          The full Phase 1 interface (folder scan → mapping → validate → Phase 2
          Cloudinary import) is being restored. Catalogue CRUD above still works.
        </p>
        <button
          type="button"
          className="admin-btn primary"
          onClick={() => flash("Full bulk UI restore is in progress.")}
        >
          OK
        </button>
      </div>
    </div>
  );
}
