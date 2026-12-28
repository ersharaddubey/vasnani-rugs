import { useState } from "react";
import { defaultSlides } from "../data/slides";

const pages = ["/", "/shop", "/collections", "/about", "/contact", "/custom-rugs", "/gallery", "/wholesale", "/faqs", "/projects", "/testimonials", "/team", "/careers", "/journal", "/locations", "/size-guide", "/care-instructions", "/shipping-returns"];

export default function SlideEditor({ content, setContent, onSave }) {
  const [page, setPage] = useState("/");
  const slides = content.slides?.[page] || defaultSlides[page] || [];
  const set = (next) => {
    const all = { ...content.slides };
    if (next.length) all[page] = next; else delete all[page];
    setContent({ ...content, slides: all });
  };
  const change = (i, key, value) => set(slides.map((s, n) => (n === i ? { ...s, [key]: value } : s)));
  return (
    <div className="admin-card admin-fields-stack">
      <label>Page<select value={page} onChange={(e) => setPage(e.target.value)}>{pages.map((p) => <option key={p} value={p}>{p === "/" ? "Home" : p.slice(1)}</option>)}</select></label>
      {slides.map((s, i) => (
        <fieldset key={i} className="admin-slide">
          <legend>Slide {i + 1}</legend>
          {s.image && <img src={s.image} alt="" />}
          <label>Image URL<input value={s.image} onChange={(e) => change(i, "image", e.target.value)} /></label>
          <label>Title<input value={s.title} onChange={(e) => change(i, "title", e.target.value)} /></label>
          <label>Text<input value={s.text} onChange={(e) => change(i, "text", e.target.value)} /></label>
          <button type="button" className="admin-btn" onClick={() => set(slides.filter((_, n) => n !== i))}>Remove slide</button>
        </fieldset>
      ))}
      <div className="admin-tools">
        <button type="button" className="admin-btn" onClick={() => set([...slides, { image: "", title: "", text: "" }])}>Add slide</button>
        <button type="button" className="admin-btn primary" onClick={onSave}>Save sliders</button>
      </div>
    </div>
  );
}
