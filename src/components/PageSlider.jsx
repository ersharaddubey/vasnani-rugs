import { useEffect, useState } from "react";
import { getSiteContent } from "../lib/siteContent";
import { defaultSlides, fallbackImages } from "../data/slides";

const titleFrom = (path) => path.slice(1).split("/")[0].replace(/-/g, " ").replace(/^./, (c) => c.toUpperCase());

export default function PageSlider({ path }) {
  const home = path === "/";
  const content = getSiteContent();
  const hash = [...path].reduce((n, c) => n + c.charCodeAt(0), 0);
  const slides = content.slides?.[path] || defaultSlides[path] || [{ image: fallbackImages[hash % fallbackImages.length], title: titleFrom(path), text: "" }];
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = (n) => setIndex((n + slides.length) % slides.length);

  useEffect(() => {
    if (paused || slides.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % slides.length), 6000);
    return () => clearTimeout(timer);
  }, [index, paused, slides.length]);

    return (
    <section className={`slider ${home ? "slider-home" : ""}`} aria-roledescription="carousel" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      {slides.map((s, i) => (
        <div className={`slide ${i === index ? "on" : ""}`} key={i} inert={i !== index}>
          <img src={s.image} alt="" loading={i ? "lazy" : "eager"} />
          <div className="slide-text">
            {home && i === 0 ? <h1>{s.title}</h1> : <h2>{s.title}</h2>}
            {s.text && <p>{s.text}</p>}
            {home && <p><a className="slide-btn" href="/shop">{content.home.heroCtaPrimary || "Shop rugs"}</a> <a className="slide-btn light" href="/custom-rugs">{content.home.heroCtaSecondary || "Custom enquiry"}</a></p>}
          </div>
        </div>
      ))}
      {slides.length > 1 && (
        <div className="slider-nav">
          <button type="button" aria-label="Previous slide" onClick={() => go(index - 1)}>‹</button>
          {slides.map((_, i) => <button type="button" key={i} className={`dot ${i === index ? "on" : ""}`} aria-label={`Slide ${i + 1}`} aria-current={i === index} onClick={() => go(i)} />)}
          <button type="button" aria-label="Next slide" onClick={() => go(index + 1)}>›</button>
        </div>
      )}
    </section>
  );
}
