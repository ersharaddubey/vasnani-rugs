import { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";
import { products, rooms, weaves, banners } from "../data/products";

export default function Home() {
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setSlide((s) => (s + 1) % banners.length), 5500);
    return () => clearTimeout(t);
  }, [slide, paused]);

  const bestsellers = products.filter((p) => p.badge === "Bestseller");
  const newArrivals = products.filter((p) => p.badge === "New" || p.badge === "Premium");
  const saleItems = products.filter((p) => p.badge === "Sale");

  const heroTitles = [
    { title: "Timeless Handcrafted Rugs", subtitle: "Woven with generations of skill", cta: "Shop Collection" },
    { title: "Colour for Every Floor", subtitle: "From soft neutrals to bold statements", cta: "Explore Colours" },
    { title: "Made to Your Measure", subtitle: "Custom sizes & colours available", cta: "Start Custom" },
  ];

  return (
    <main>
      {/* HERO */}
      <section
        className="hero"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {banners.map((src, i) => (
          <div
            key={i}
            className={`hero-slide ${i === slide ? "active" : ""}`}
            style={{ backgroundImage: `url(${src})` }}
          />
        ))}
        <div className="hero-overlay">
          <div className="hero-content">
            <p className="hero-eyebrow">Vasnani Rugs</p>
            <h1>{heroTitles[slide].title}</h1>
            <p className="hero-sub">{heroTitles[slide].subtitle}</p>
            <a href="/shop" className="btn-primary">
              {heroTitles[slide].cta}
            </a>
          </div>
        </div>
        <div className="hero-dots">
          {banners.map((_, i) => (
            <button
              key={i}
              className={i === slide ? "active" : ""}
              onClick={() => setSlide(i)}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="trust-bar">
        <div className="trust-item">
          <span className="trust-icon">✦</span>
          <div>
            <strong>Explore the collection</strong>
            <span>Rugs for different spaces</span>
          </div>
        </div>
        <div className="trust-item">
          <span className="trust-icon">◆</span>
          <div>
            <strong>Product information</strong>
            <span>Sizes, colours and weave details</span>
          </div>
        </div>
        <div className="trust-item">
          <span className="trust-icon">◇</span>
          <div>
            <strong>Personal assistance</strong>
            <span>Get help with your selection</span>
          </div>
        </div>
        <div className="trust-item">
          <span className="trust-icon">○</span>
          <div>
            <strong>Custom enquiries</strong>
            <span>Discuss your requirements</span>
          </div>
        </div>
      </section>

      {/* SHOP BY ROOM */}
      <section className="section rooms-section" id="rooms">
        <div className="section-header">
          <p className="eyebrow">Explore</p>
          <h2>Shop by Room</h2>
        </div>
        <div className="rooms-grid">
          {rooms.map((room) => (
            <a key={room.name} href={`/shop?room=${encodeURIComponent(room.name)}`} className="room-card">
              <img src={room.image} alt={room.name} loading="lazy" />
              <div className="room-info">
                <h3>{room.name}</h3>
                <span>{room.count} designs</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* BESTSELLERS */}
      <section className="section" id="bestsellers">
        <div className="section-header">
          <p className="eyebrow">Most Loved</p>
          <h2>Bestsellers</h2>
        </div>
        <div className="products-grid">
          {bestsellers.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* STORY BAND */}
      <section className="story-band" id="about">
        <div className="story-content">
          <p className="eyebrow">Our Story</p>
          <h2>Some rugs cover the floor.<br />Ours tell a story.</h2>
          <p>
            Vasnani Rugs is rooted in the rich weaving traditions of India.
            Every carpet is handcrafted by skilled artisans who have perfected
            their craft over generations. We believe a rug is more than décor —
            it is the foundation of a home.
          </p>
          <a href="/about" className="btn-outline">Discover the Craft</a>
        </div>
      </section>

      {/* NEW ARRIVALS */}
      <section className="section" id="new">
        <div className="section-header">
          <p className="eyebrow">Just In</p>
          <h2>New Arrivals</h2>
        </div>
        <div className="products-grid">
          {newArrivals.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* THE CRAFT */}
      <section className="section craft-section" id="craft">
        <div className="section-header">
          <p className="eyebrow">Technique</p>
          <h2>The Craft Behind Every Rug</h2>
        </div>
        <div className="craft-grid">
          {weaves.map((w) => (
            <div key={w.name} className="craft-card">
              <h3>{w.name}</h3>
              <p>{w.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SALE */}
      <section className="section" id="sale">
        <div className="section-header">
          <p className="eyebrow">Limited Time</p>
          <h2>On Sale</h2>
        </div>
        <div className="products-grid">
          {saleItems.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* ALL PRODUCTS */}
      <section className="section" id="shop">
        <div className="section-header">
          <p className="eyebrow">Collection</p>
          <h2>All Rugs</h2>
        </div>
        <div className="products-grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* SHOWROOM */}
      <section className="showroom-section" id="showroom">
        <div className="showroom-content">
          <p className="eyebrow">Visit Us</p>
          <h2>Experience the Texture</h2>
          <p>
            Explore our rug collection and contact the team to discuss product details,
            custom requirements or arranging a visit. We will confirm the relevant
            information with you before you make plans.
          </p>
          <a className="btn-outline" href="/locations">Location information</a>
          <a className="btn-primary showroom-contact-cta" href="/contact">Contact our team</a>
        </div>
      </section>

      <section className="section home-discovery-section" id="design-library">
        <div className="section-header"><p className="eyebrow">A considered choice</p><h2>Find the right rug for your life</h2><p className="section-intro">A beautiful rug begins with the right balance of size, fibre, construction and the way you use your space.</p></div>
        <div className="home-discovery-grid">
          <a className="home-discovery-card" href="/rug-buying-guide"><span>01 / THE STARTING POINT</span><h3>The complete buying guide</h3><p>Work through the details that matter before choosing a rug.</p><b>Make a confident choice ↗</b></a>
          <a className="home-discovery-card" href="/rug-materials"><span>02 / THE MATERIAL</span><h3>Understand every fibre</h3><p>Compare wool, cotton, silk, natural fibres and practical alternatives.</p><b>Explore materials ↗</b></a>
          <a className="home-discovery-card" href="/rug-placement"><span>03 / THE ROOM</span><h3>Get the proportions right</h3><p>Plan placement around furniture, movement and the feeling you want.</p><b>Find your layout ↗</b></a>
        </div>
      </section>
      <section className="home-craft-story">
        <div className="home-craft-copy"><p className="eyebrow">Made with intention</p><h2>Every weave has its own character.</h2><p>From the rhythm of a hand knot to the clean structure of a flat weave, construction shapes how a rug looks, feels and lives with you.</p><a className="btn-outline" href="/weaving-techniques">Discover the techniques</a></div>
        <div className="home-craft-steps">
          <a href="/weaving-techniques"><span>01</span><b>Hand knotted</b><small>Patiently tied, richly detailed.</small></a>
          <a href="/weaving-techniques"><span>02</span><b>Hand tufted</b><small>Comfort with expressive texture.</small></a>
          <a href="/weaving-techniques"><span>03</span><b>Hand loom</b><small>Structured, refined character.</small></a>
          <a href="/weaving-techniques"><span>04</span><b>Flat weave</b><small>Light, versatile and reversible.</small></a>
        </div>
      </section>
      <section className="section home-journal-section">
        <div className="section-header"><p className="eyebrow">Notes for thoughtful spaces</p><h2>From the rug journal</h2></div>
        <div className="home-journal-grid">
          <a href="/rug-styles"><span>STYLE NOTES / 01</span><h3>Patterns that shape a room</h3><p>Explore traditional, geometric, abstract and understated designs.</p><b>Explore styles ↗</b></a>
          <a href="/care-instructions"><span>CARE NOTES / 02</span><h3>Keep the beauty going</h3><p>Simple care habits to help protect texture, colour and finish.</p><b>Read care advice ↗</b></a>
          <a href="/interior-design-guide"><span>DESIGN NOTES / 03</span><h3>Specify with confidence</h3><p>A practical checklist for designers, architects and project teams.</p><b>Open design guide ↗</b></a>
        </div>
      </section>
    </main>
  );
}
